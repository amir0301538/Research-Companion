const fs = require('node:fs');
const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

async function findArea(conn, row) {
  if (row.researchAreaId) {
    const byId = await conn.execute(
      `SELECT TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID, AREA_NAME, SOURCE
         FROM RESEARCH_AREAS
        WHERE RESEARCH_AREA_ID = TO_NUMBER(:areaId)`,
      { areaId: String(row.researchAreaId) },
      { outFormat: oracledb.OUT_FORMAT_OBJECT },
    );
    if (byId.rows[0]) return byId.rows[0];
  }
  const name = String(row.areaName || row.canonicalName || '').trim();
  if (!name) return null;
  const byName = await conn.execute(
    `SELECT TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID, AREA_NAME, SOURCE
       FROM RESEARCH_AREAS
      WHERE UPPER(AREA_NAME) = UPPER(:areaName)
         OR UPPER(AREA_NAME) = UPPER(:canonicalName)`,
    { areaName: name, canonicalName: String(row.canonicalName || name) },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );
  return byName.rows[0] || null;
}

async function main() {
  const suggestionsFile = process.argv[2];
  if (!suggestionsFile) throw new Error('Suggestions JSON path is required');
  const payload = JSON.parse(fs.readFileSync(suggestionsFile, 'utf8'));
  const suggestions = payload.suggestions || [];

  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });

  try {
    let createdAreas = 0;
    let linked = 0;
    let skipped = 0;
    for (const row of suggestions) {
      let area = await findArea(conn, row);
      if (!area) {
        const areaName = String(row.areaName || row.canonicalName || '').trim();
        if (!areaName) {
          skipped += 1;
          continue;
        }
        const inserted = await conn.execute(
          `INSERT INTO RESEARCH_AREAS (AREA_NAME, SOURCE)
           VALUES (:areaName, 'MODEL')
           RETURNING RESEARCH_AREA_ID, AREA_NAME, SOURCE INTO :id, :savedName, :savedSource`,
          {
            areaName,
            id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
            savedName: { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 300 },
            savedSource: { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 40 },
          },
          { autoCommit: false },
        );
        area = {
          RESEARCH_AREA_ID: String(inserted.outBinds.id[0]),
          AREA_NAME: inserted.outBinds.savedName[0],
          SOURCE: inserted.outBinds.savedSource[0],
        };
        createdAreas += 1;
      }

      const link = await conn.execute(
        `INSERT INTO SCHOLAR_RESEARCH_AREAS (SCHOLAR_ID, RESEARCH_AREA_ID, AREA_NAME)
         SELECT TO_NUMBER(:scholarId), TO_NUMBER(:areaId), :areaName
           FROM DUAL
          WHERE NOT EXISTS (
            SELECT 1 FROM SCHOLAR_RESEARCH_AREAS
             WHERE SCHOLAR_ID = TO_NUMBER(:scholarId)
               AND RESEARCH_AREA_ID = TO_NUMBER(:areaId)
          )`,
        {
          scholarId: String(row.scholarId),
          areaId: String(area.RESEARCH_AREA_ID),
          areaName: String(area.AREA_NAME),
        },
        { autoCommit: false },
      );
      if (Number(link.rowsAffected || 0) > 0) linked += 1;
      else skipped += 1;
    }
    await conn.commit();
    const counts = await conn.execute(
      `SELECT
          (SELECT COUNT(*) FROM RESEARCH_AREAS WHERE SOURCE = 'MODEL') AS MODEL_AREAS,
          (SELECT COUNT(*) FROM SCHOLAR_RESEARCH_AREAS) AS SCHOLAR_AREAS,
          (SELECT COUNT(*) FROM SCHOLAR_RESEARCH_AREAS s
             JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID = s.RESEARCH_AREA_ID
            WHERE a.SOURCE = 'MODEL') AS MODEL_LINKS
         FROM DUAL`,
      {},
      { outFormat: oracledb.OUT_FORMAT_OBJECT },
    );
    console.log(JSON.stringify({
      requested: suggestions.length,
      createdAreas,
      inserted: linked,
      skipped,
      stored: counts.rows[0],
    }));
  } catch (error) {
    try { await conn.rollback(); } catch {}
    throw error;
  } finally {
    await conn.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
