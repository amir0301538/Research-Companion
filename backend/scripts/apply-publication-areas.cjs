const fs = require('node:fs');
const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

async function fingerprint(conn) {
  const result = await conn.execute(
    `SELECT COUNT(*) AS TOTAL,
            SUM(PUBLICATION_ID) AS ID_SUM,
            SUM(NVL(PUBLICATION_YEAR, 0)) AS YEAR_SUM,
            SUM(NVL(CITATION_COUNT, 0)) AS CITATION_SUM,
            SUM(NVL(IMPACT_FACTOR, 0)) AS IMPACT_SUM,
            SUM(CASE WHEN RESEARCH_AREA_ID IS NULL THEN 1 ELSE 0 END) AS UNCLASSIFIED,
            SUM(CASE WHEN RESEARCH_AREA_ID IS NOT NULL THEN 1 ELSE 0 END) AS CLASSIFIED
       FROM PUBLICATIONS`,
    {},
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );
  const others = await conn.execute(
    `SELECT
        (SELECT COUNT(*) FROM SCHOLARS) AS SCHOLARS,
        (SELECT COUNT(*) FROM RESEARCH_AREAS) AS AREAS,
        (SELECT COUNT(*) FROM SCHOLAR_RESEARCH_AREAS) AS SCHOLAR_AREAS,
        (SELECT COUNT(*) FROM SCHOLAR_PUBLICATIONS) AS LINKS
       FROM DUAL`,
    {},
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );
  return { publications: result.rows[0], others: others.rows[0] };
}

async function main() {
  const assignmentsFile = process.argv[2];
  if (!assignmentsFile) throw new Error('Assignments JSON path is required');
  const payload = JSON.parse(fs.readFileSync(assignmentsFile, 'utf8'));
  const updates = payload.assignments.filter((row) => row.researchAreaId);

  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });

  try {
    const before = await fingerprint(conn);
    const validAreas = new Set(
      (
        await conn.execute(
          'SELECT TO_CHAR(RESEARCH_AREA_ID) AS ID FROM RESEARCH_AREAS',
          {},
          { outFormat: oracledb.OUT_FORMAT_OBJECT },
        )
      ).rows.map((row) => row.ID),
    );

    for (const row of updates) {
      if (!validAreas.has(String(row.researchAreaId))) {
        throw new Error(`Unknown research area id ${row.researchAreaId}`);
      }
    }

    const sql = `UPDATE PUBLICATIONS
                    SET RESEARCH_AREA_ID = TO_NUMBER(:areaId)
                  WHERE PUBLICATION_ID = TO_NUMBER(:publicationId)
                    AND RESEARCH_AREA_ID IS NULL`;
    let updated = 0;
    const batchSize = 200;
    for (let i = 0; i < updates.length; i += batchSize) {
      const batch = updates.slice(i, i + batchSize).map((row) => ({
        areaId: String(row.researchAreaId),
        publicationId: String(row.publicationId),
      }));
      const result = await conn.executeMany(sql, batch, {
        autoCommit: false,
        dmlRowCounts: true,
        bindDefs: {
          areaId: { type: oracledb.STRING, maxSize: 38 },
          publicationId: { type: oracledb.STRING, maxSize: 38 },
        },
      });
      const counts = Array.isArray(result.dmlRowCounts)
        ? result.dmlRowCounts
        : result.dmlRowCounts
          ? Array.from(result.dmlRowCounts)
          : [];
      if (counts.length) updated += counts.reduce((sum, n) => sum + Number(n || 0), 0);
      else updated += Number(result.rowsAffected || 0);
    }

    if (updated !== updates.length) {
      await conn.rollback();
      throw new Error(`Expected ${updates.length} RESEARCH_AREA_ID updates, applied ${updated}. Rolled back.`);
    }

    await conn.commit();
    const after = await fingerprint(conn);

    const unchanged =
      String(before.publications.TOTAL) === String(after.publications.TOTAL) &&
      String(before.publications.ID_SUM) === String(after.publications.ID_SUM) &&
      String(before.publications.YEAR_SUM) === String(after.publications.YEAR_SUM) &&
      String(before.publications.CITATION_SUM) === String(after.publications.CITATION_SUM) &&
      String(before.publications.IMPACT_SUM) === String(after.publications.IMPACT_SUM) &&
      JSON.stringify(before.others) === JSON.stringify(after.others);

    console.log(JSON.stringify({
      requestedUpdates: updates.length,
      updated,
      before,
      after,
      otherPublicationColumnsUnchanged: unchanged,
    }, null, 2));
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
