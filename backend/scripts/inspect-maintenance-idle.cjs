// Reviewed SELECTs only. Never calls a classifier, mutates application data, or changes schema.
'use strict';
const path = require('node:path');
const fs = require('node:fs');
const db = require('oracledb');
require('dotenv').config({ path: path.join(__dirname, '../.env'), quiet: true });
const sessionsSql = `SELECT SID, SERIAL# AS SERIAL_NUMBER, STATUS,
 CASE WHEN TADDR IS NULL THEN 0 ELSE 1 END AS HAS_TRANSACTION
 FROM V$SESSION WHERE USERNAME = SYS_CONTEXT('USERENV','SESSION_USER')
 AND SID <> TO_NUMBER(SYS_CONTEXT('USERENV','SID'))
 AND (STATUS = 'ACTIVE' OR TADDR IS NOT NULL)`;
const jobsSql = 'SELECT JOB_NAME, SESSION_ID FROM USER_SCHEDULER_RUNNING_JOBS';
async function main() {
  const report = { observedAt: new Date().toISOString(), mode: 'read-only Oracle idle observation', status: 'blocked', stage: 'configuration and connection', activeSessions: [], schedulerJobs: [] };
  let connection;
  try {
    if (process.env.DATA_MODE !== 'oracle') throw new Error('ORACLE_MODE_REQUIRED');
    connection = await db.getConnection({ user: process.env.ORACLE_USER, password: process.env.ORACLE_PASSWORD, connectString: process.env.ORACLE_CONNECT_STRING });
    connection.callTimeout = 10000;
    report.stage = 'active schema sessions and transactions (V$SESSION)';
    report.activeSessions = (await connection.execute(sessionsSql, {}, { outFormat: db.OUT_FORMAT_OBJECT })).rows;
    report.stage = 'schema scheduler jobs (USER_SCHEDULER_RUNNING_JOBS)';
    report.schedulerJobs = (await connection.execute(jobsSql, {}, { outFormat: db.OUT_FORMAT_OBJECT })).rows;
    report.stage = 'complete';
    report.status = report.activeSessions.length || report.schedulerJobs.length ? 'busy' : 'idle observation';
  } catch (error) {
    report.codes = [...new Set(`${error.code || ''} ${error.cause?.code || ''} ${error.message || ''}`.match(/(?:ORA|NJS)-\d+|EACCES|ECONNREFUSED/g) || [])];
    report.reason = 'Oracle idle visibility unavailable. Do not assume zero active jobs or grant privileges automatically.';
  } finally { if (connection) await connection.close(); }
  const json = JSON.stringify(report, null, 2);
  if (process.argv[2]) fs.writeFileSync(process.argv[2], json);
  console.log(json);
  process.exitCode = report.status === 'idle observation' ? 0 : 1;
}
if (require.main === module) main().catch(() => { console.error('Read-only idle inspection failed; no database changes attempted.'); process.exitCode = 1; });
module.exports = { sessionsSql, jobsSql };
