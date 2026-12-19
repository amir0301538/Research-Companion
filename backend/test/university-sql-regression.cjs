// Oracle SQL unit fixtures using CTEs only. These never insert records and are NOT live dataset acceptance.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const oracle = require('oracledb');
const { productionColumns } = require('../scripts/verify-university-metrics.cjs');
const fixture = `WITH HEIS AS (SELECT 1 HEI_ID FROM DUAL UNION ALL SELECT 2 FROM DUAL UNION ALL SELECT 3 FROM DUAL),
 SCHOLARS AS (SELECT 10 SCHOLAR_ID,1 HEI_ID,10 H_INDEX,'A' SCHOLAR_NAME FROM DUAL
  UNION ALL SELECT 11,1,NULL,'B' FROM DUAL UNION ALL SELECT 12,3,NULL,'C' FROM DUAL),
 PUBLICATIONS AS (SELECT 100 PUBLICATION_ID,7 CITATION_COUNT FROM DUAL
  UNION ALL SELECT 101,NULL FROM DUAL UNION ALL SELECT 102,0 FROM DUAL),
 SCHOLAR_PUBLICATIONS AS (SELECT 10 SCHOLAR_ID,100 PUBLICATION_ID FROM DUAL
  UNION ALL SELECT 11,100 FROM DUAL UNION ALL SELECT 11,101 FROM DUAL
  UNION ALL SELECT 10,102 FROM DUAL UNION ALL SELECT 12,101 FROM DUAL)
 SELECT h.HEI_ID, `;
async function main() {
  const config = require('dotenv').parse(fs.readFileSync(path.resolve(__dirname, '../.env')));
  const output = path.resolve(process.argv[2] || path.resolve(__dirname, '../../output/university-metrics-20261206'));
  fs.mkdirSync(output, { recursive: true });
  const report = { mode: 'READ-ONLY SQL UNIT FIXTURES; no persisted records; not actual university metrics', checks: [], status: 'failed' };
  let connection;
  try {
    connection = await oracle.getConnection({ user: config.ORACLE_USER, password: config.ORACLE_PASSWORD, connectString: config.ORACLE_CONNECT_STRING });
    connection.callTimeout = 15000;
    report.sql = fixture + productionColumns() + ' FROM HEIS h ORDER BY h.HEI_ID';
    const rows = (await connection.execute(report.sql, {}, { outFormat: oracle.OUT_FORMAT_OBJECT })).rows;
    for (const [index, expected] of [[0, { SCHOLARS: 2, PUBLICATIONS: 3, CITATIONS: 7, KNOWN_CITATIONS: 2, AVERAGE_SCHOLAR_H_INDEX: 10 }], [1, { SCHOLARS: 0, PUBLICATIONS: 0, CITATIONS: null, AVERAGE_SCHOLAR_H_INDEX: null }], [2, { SCHOLARS: 1, PUBLICATIONS: 1, CITATIONS: null, AVERAGE_SCHOLAR_H_INDEX: null }]]) {
      for (const [field, value] of Object.entries(expected)) {
        assert.equal(rows[index][field], value, `SQL unit fixture ${index + 1} ${field}`);
        report.checks.push({ fixture: index + 1, field, status: 'passed' });
      }
    }
    report.status = 'passed';
  } catch (error) { report.code = error.code; report.reason = 'Read-only SQL regression failed; raw Oracle error excluded.'; }
  finally {
    if (connection) await connection.close();
    fs.writeFileSync(path.join(output, 'sql-regressions.json'), JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify({ status: report.status, checks: report.checks.length, mode: report.mode }));
  process.exitCode = report.status === 'passed' ? 0 : 1;
}
main().catch(() => { console.error('Read-only SQL unit regression could not complete.'); process.exitCode = 1; });
