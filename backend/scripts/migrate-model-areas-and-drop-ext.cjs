const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

const EXT_TABLES = [
  'HEIS_EXT',
  'PUBLICATIONS_EXT',
  'RESEARCH_AREAS_EXT',
  'SCHOLARS_EXT',
  'SCHOLAR_PUBLICATIONS_EXT',
  'SCHOLAR_RESEARCH_AREAS_EXT',
];

async function q(conn, sql, binds = {}) {
  const result = await conn.execute(sql, binds, { outFormat: oracledb.OUT_FORMAT_OBJECT });
  return result.rows ?? [];
}

async function tableExists(conn, name) {
  const rows = await q(conn, `SELECT COUNT(*) AS N FROM USER_TABLES WHERE TABLE_NAME = :name`, { name });
  return Number(rows[0].N) > 0;
}

async function columnExists(conn, table, column) {
  const rows = await q(
    conn,
    `SELECT COUNT(*) AS N FROM USER_TAB_COLUMNS WHERE TABLE_NAME = :tableName AND COLUMN_NAME = :columnName`,
    { tableName: table, columnName: column },
  );
  return Number(rows[0].N) > 0;
}

async function main() {
  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });

  try {
    const originalLinks = await q(
      conn,
      `SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID, TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID
         FROM SCHOLAR_RESEARCH_AREAS`,
    );
    const originalKeys = new Set(originalLinks.map((row) => `${row.SCHOLAR_ID}:${row.RESEARCH_AREA_ID}`));

    if (!(await columnExists(conn, 'RESEARCH_AREAS', 'SOURCE'))) {
      await conn.execute(`ALTER TABLE RESEARCH_AREAS ADD SOURCE VARCHAR2(40) DEFAULT 'GOOGLE_SCHOLAR' NOT NULL`);
    }
    await conn.execute(`UPDATE RESEARCH_AREAS SET SOURCE = 'GOOGLE_SCHOLAR' WHERE SOURCE IS NULL OR SOURCE <> 'MODEL'`);

    let migrated = 0;
    let createdAreas = 0;
    if (await tableExists(conn, 'MODEL_SUGGESTED_AREAS')) {
      const suggestions = await q(
        conn,
        `SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID,
                TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID,
                AREA_NAME,
                CANONICAL_NAME
           FROM MODEL_SUGGESTED_AREAS`,
      );
      for (const row of suggestions) {
        let areaId = row.RESEARCH_AREA_ID;
        let areaName = row.AREA_NAME;
        if (areaId) {
          const found = await q(
            conn,
            `SELECT TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID, AREA_NAME
               FROM RESEARCH_AREAS WHERE RESEARCH_AREA_ID = TO_NUMBER(:areaId)`,
            { areaId },
          );
          if (!found[0]) areaId = null;
          else areaName = found[0].AREA_NAME;
        }
        if (!areaId) {
          const found = await q(
            conn,
            `SELECT TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID, AREA_NAME
               FROM RESEARCH_AREAS
              WHERE UPPER(AREA_NAME) = UPPER(:areaName)`,
            { areaName: row.AREA_NAME || row.CANONICAL_NAME },
          );
          if (found[0]) {
            areaId = found[0].RESEARCH_AREA_ID;
            areaName = found[0].AREA_NAME;
          } else {
            const inserted = await conn.execute(
              `INSERT INTO RESEARCH_AREAS (AREA_NAME, SOURCE)
               VALUES (:areaName, 'MODEL')
               RETURNING RESEARCH_AREA_ID INTO :id`,
              {
                areaName: row.AREA_NAME || row.CANONICAL_NAME,
                id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
              },
            );
            areaId = String(inserted.outBinds.id[0]);
            createdAreas += 1;
          }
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
          { scholarId: row.SCHOLAR_ID, areaId, areaName },
        );
        if (Number(link.rowsAffected || 0) > 0) migrated += 1;
      }
    }

    const afterLinks = await q(
      conn,
      `SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID, TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID
         FROM SCHOLAR_RESEARCH_AREAS`,
    );
    const afterKeys = new Set(afterLinks.map((row) => `${row.SCHOLAR_ID}:${row.RESEARCH_AREA_ID}`));
    const missingOriginal = [...originalKeys].filter((key) => !afterKeys.has(key));
    if (missingOriginal.length) {
      throw new Error(`Original scholar areas missing after migration: ${missingOriginal.length}`);
    }

    if (await tableExists(conn, 'MODEL_SUGGESTED_AREAS')) {
      await conn.execute('DROP TABLE MODEL_SUGGESTED_AREAS CASCADE CONSTRAINTS PURGE');
    }

    const dropped = [];
    const missing = [];
    for (const table of EXT_TABLES) {
      if (await tableExists(conn, table)) {
        await conn.execute(`DROP TABLE ${table} CASCADE CONSTRAINTS PURGE`);
        dropped.push(table);
      } else {
        missing.push(table);
      }
    }

    const remainingExt = await q(conn, `SELECT TABLE_NAME FROM USER_TABLES WHERE TABLE_NAME LIKE '%\\_EXT' ESCAPE '\\' ORDER BY TABLE_NAME`);
    const remainingSuggested = await tableExists(conn, 'MODEL_SUGGESTED_AREAS');
    const counts = await q(
      conn,
      `SELECT
          (SELECT COUNT(*) FROM RESEARCH_AREAS) AS AREAS,
          (SELECT COUNT(*) FROM RESEARCH_AREAS WHERE SOURCE = 'MODEL') AS MODEL_AREAS,
          (SELECT COUNT(*) FROM SCHOLAR_RESEARCH_AREAS) AS SCHOLAR_AREAS,
          (SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NOT NULL) AS CLASSIFIED,
          (SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NULL) AS UNCLASSIFIED
         FROM DUAL`,
    );
    await conn.commit();
    console.log(JSON.stringify({
      sourceColumn: 'RESEARCH_AREAS.SOURCE',
      originalScholarAreasPreserved: originalKeys.size,
      migratedLinks: migrated,
      createdAreas,
      droppedModelSuggestedAreas: !remainingSuggested,
      droppedExtTables: dropped,
      alreadyAbsentExtTables: missing,
      remainingExtTables: remainingExt.map((row) => row.TABLE_NAME),
      counts: counts[0],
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
