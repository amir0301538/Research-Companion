const fs = require('node:fs');
const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

async function fetchAll(conn, sql) {
  const result = await conn.execute(sql, {}, {
    outFormat: oracledb.OUT_FORMAT_OBJECT,
    fetchArraySize: 1000,
  });
  return result.rows ?? [];
}

async function columnExists(conn, table, column) {
  const rows = await fetchAll(
    conn,
    `SELECT COUNT(*) AS N FROM USER_TAB_COLUMNS WHERE TABLE_NAME = '${table}' AND COLUMN_NAME = '${column}'`,
  );
  return Number(rows[0]?.N || 0) > 0;
}

async function main() {
  const outDir = process.argv[2];
  if (!outDir) throw new Error('Output directory is required');
  fs.mkdirSync(outDir, { recursive: true });

  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });

  try {
    await conn.execute('SET TRANSACTION READ ONLY');
    const hasSource = await columnExists(conn, 'RESEARCH_AREAS', 'SOURCE');
    const scholars = await fetchAll(
      conn,
      'SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID, SCHOLAR_NAME FROM SCHOLARS ORDER BY SCHOLAR_ID',
    );
    const scholarAreas = await fetchAll(
      conn,
      `SELECT TO_CHAR(sra.SCHOLAR_ID) AS SCHOLAR_ID,
              TO_CHAR(a.RESEARCH_AREA_ID) AS RESEARCH_AREA_ID,
              a.AREA_NAME,
              ${hasSource ? 'a.SOURCE' : "'GOOGLE_SCHOLAR'"} AS SOURCE
         FROM SCHOLAR_RESEARCH_AREAS sra
         JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID = sra.RESEARCH_AREA_ID
        ORDER BY sra.SCHOLAR_ID, a.RESEARCH_AREA_ID`,
    );
    const publications = await fetchAll(
      conn,
      `SELECT TO_CHAR(PUBLICATION_ID) AS PUBLICATION_ID,
              TITLE,
              TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID
         FROM PUBLICATIONS
        ORDER BY PUBLICATION_ID`,
    );
    const links = await fetchAll(
      conn,
      `SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID,
              TO_CHAR(PUBLICATION_ID) AS PUBLICATION_ID
         FROM SCHOLAR_PUBLICATIONS
        ORDER BY PUBLICATION_ID, SCHOLAR_ID`,
    );
    const areas = await fetchAll(
      conn,
      `SELECT TO_CHAR(RESEARCH_AREA_ID) AS RESEARCH_AREA_ID, AREA_NAME,
              ${hasSource ? 'SOURCE' : "'GOOGLE_SCHOLAR'"} AS SOURCE
         FROM RESEARCH_AREAS
        ORDER BY RESEARCH_AREA_ID`,
    );
    const fingerprint = await fetchAll(
      conn,
      `SELECT COUNT(*) AS TOTAL,
              SUM(PUBLICATION_ID) AS ID_SUM,
              SUM(NVL(PUBLICATION_YEAR, 0)) AS YEAR_SUM,
              SUM(NVL(CITATION_COUNT, 0)) AS CITATION_SUM,
              SUM(NVL(IMPACT_FACTOR, 0)) AS IMPACT_SUM,
              SUM(CASE WHEN RESEARCH_AREA_ID IS NULL THEN 1 ELSE 0 END) AS UNCLASSIFIED
         FROM PUBLICATIONS`,
    );

    const payload = {
      exportedAt: new Date().toISOString(),
      scholars,
      scholarAreas,
      publications,
      links,
      areas,
      fingerprint: fingerprint[0],
    };
    const outFile = path.join(outDir, 'oracle-classification-input.json');
    fs.writeFileSync(outFile, JSON.stringify(payload));
    console.log(JSON.stringify({
      outFile,
      scholars: scholars.length,
      scholarAreas: scholarAreas.length,
      modelAreas: areas.filter((row) => row.SOURCE === 'MODEL').length,
      publications: publications.length,
      links: links.length,
      areas: areas.length,
      fingerprint: fingerprint[0],
    }));
  } finally {
    try { await conn.rollback(); } catch {}
    await conn.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
