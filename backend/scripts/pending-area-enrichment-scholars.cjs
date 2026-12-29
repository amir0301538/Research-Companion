const fs = require('node:fs');
const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

const MIN_AREAS = 4;

async function fetchAll(conn, sql) {
  const result = await conn.execute(sql, {}, { outFormat: oracledb.OUT_FORMAT_OBJECT, fetchArraySize: 1000 });
  return result.rows ?? [];
}

async function main() {
  const processedPath = path.join(__dirname, '..', '.classification-runs', 'area-enrichment', 'processed-scholars.json');
  const processed = new Set(
    fs.existsSync(processedPath)
      ? (JSON.parse(fs.readFileSync(processedPath, 'utf8')).scholarIds || []).map(String)
      : [],
  );

  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });

  try {
    await conn.execute('SET TRANSACTION READ ONLY');
    const scholars = await fetchAll(conn, 'SELECT TO_CHAR(SCHOLAR_ID) AS SCHOLAR_ID, SCHOLAR_NAME FROM SCHOLARS ORDER BY SCHOLAR_ID');
    const areas = await fetchAll(
      conn,
      `SELECT TO_CHAR(sra.SCHOLAR_ID) AS SCHOLAR_ID, a.AREA_NAME, a.SOURCE
         FROM SCHOLAR_RESEARCH_AREAS sra
         JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID = sra.RESEARCH_AREA_ID`,
    );
    const pubs = await fetchAll(
      conn,
      `SELECT TO_CHAR(sp.SCHOLAR_ID) AS SCHOLAR_ID,
              SUM(CASE WHEN p.TITLE IS NOT NULL THEN 1 ELSE 0 END) AS TITLED,
              SUM(CASE WHEN p.RESEARCH_AREA_ID IS NULL THEN 1 ELSE 0 END) AS UNCLASSIFIED
         FROM SCHOLAR_PUBLICATIONS sp
         JOIN PUBLICATIONS p ON p.PUBLICATION_ID = sp.PUBLICATION_ID
        GROUP BY sp.SCHOLAR_ID`,
    );

    const areaCount = new Map();
    const modelAreas = new Map();
    for (const row of areas) {
      areaCount.set(row.SCHOLAR_ID, (areaCount.get(row.SCHOLAR_ID) || 0) + 1);
      if (String(row.SOURCE || '').toUpperCase() === 'MODEL') {
        modelAreas.set(row.SCHOLAR_ID, (modelAreas.get(row.SCHOLAR_ID) || 0) + 1);
      }
    }
    const pubsBy = new Map(pubs.map((row) => [String(row.SCHOLAR_ID), row]));

    const pending = [];
    for (const scholar of scholars) {
      const titled = Number(pubsBy.get(scholar.SCHOLAR_ID)?.TITLED || 0);
      const unclassified = Number(pubsBy.get(scholar.SCHOLAR_ID)?.UNCLASSIFIED || 0);
      const areasForScholar = areaCount.get(scholar.SCHOLAR_ID) || 0;
      const needs = areasForScholar < MIN_AREAS || unclassified > 0;
      if (!titled || !needs) continue;
      if (processed.has(scholar.SCHOLAR_ID) || (modelAreas.get(scholar.SCHOLAR_ID) || 0) > 0) continue;
      pending.push({
        scholarId: scholar.SCHOLAR_ID,
        name: scholar.SCHOLAR_NAME,
        areas: areasForScholar,
        unclassified,
      });
    }

    console.log(JSON.stringify({ pending: pending.length, scholars: pending }));
  } finally {
    try { await conn.rollback(); } catch {}
    await conn.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
