const { join } = require('node:path');
const dotenv = require('dotenv');
const oracle = require('oracledb');

dotenv.config({ path: join(__dirname, '../.env'), quiet: true });
const tables = "'PUBLICATIONS','RESEARCH_AREAS','SCHOLAR_PUBLICATIONS','SCHOLAR_RESEARCH_AREAS','SCHOLARS','RESEARCH_TREND','AREA_HEIS_RANKING'";

async function main() {
  const { DATA_MODE, ORACLE_USER, ORACLE_PASSWORD, ORACLE_CONNECT_STRING } = process.env;
  if (DATA_MODE !== 'oracle') throw Object.assign(new Error(), { code: 'ORACLE_MODE_REQUIRED' });
  const connection = await oracle.getConnection({ user: ORACLE_USER, password: ORACLE_PASSWORD, connectString: ORACLE_CONNECT_STRING });
  try {
    const select = async sql => (await connection.execute(sql, [], { outFormat: oracle.OUT_FORMAT_OBJECT })).rows;
    const [identity] = await select("SELECT SYS_CONTEXT('USERENV','CURRENT_SCHEMA') AS SCHEMA_NAME FROM DUAL");
    const columns = await select(`SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, NULLABLE FROM USER_TAB_COLUMNS
      WHERE TABLE_NAME IN (${tables}) ORDER BY TABLE_NAME, COLUMN_ID`);
    const foreignKeys = await select(`SELECT c.CONSTRAINT_NAME, c.STATUS, source.COLUMN_NAME, target.TABLE_NAME AS TARGET_TABLE,
      target.COLUMN_NAME AS TARGET_COLUMN FROM USER_CONSTRAINTS c JOIN USER_CONS_COLUMNS source
      ON source.CONSTRAINT_NAME=c.CONSTRAINT_NAME JOIN ALL_CONS_COLUMNS target
      ON target.OWNER=c.R_OWNER AND target.CONSTRAINT_NAME=c.R_CONSTRAINT_NAME AND target.POSITION=source.POSITION
      WHERE c.TABLE_NAME='PUBLICATIONS' AND c.CONSTRAINT_TYPE='R' AND source.COLUMN_NAME='RESEARCH_AREA_ID'`);
    const [counts] = await select(`SELECT COUNT(*) AS TOTAL, COUNT(RESEARCH_AREA_ID) AS CLASSIFIED,
      COUNT(*) - COUNT(RESEARCH_AREA_ID) AS UNCLASSIFIED, COUNT(TRIM(TITLE)) AS TITLES,
      SUM(CASE WHEN TRIM(TITLE) IS NULL THEN 1 ELSE 0 END) AS MISSING_TITLES FROM PUBLICATIONS`);
    const textCounts = {};
    for (const name of ['ABSTRACT', 'DESCRIPTION']) {
      const column = columns.find(row => row.TABLE_NAME === 'PUBLICATIONS' && row.COLUMN_NAME === name);
      if (!column) continue;
      const expression = ['CLOB', 'NCLOB'].includes(column.DATA_TYPE) ? `DBMS_LOB.SUBSTR(${name}, 4000, 1)` : name;
      const [count] = await select(`SELECT COUNT(TRIM(${expression})) AS PRESENT FROM PUBLICATIONS`);
      textCounts[name] = count.PRESENT;
    }
    const distribution = await select(`SELECT TO_CHAR(a.RESEARCH_AREA_ID) AS AREA_ID, a.AREA_NAME, a.AREA_CATEGORY,
      COUNT(p.PUBLICATION_ID) AS PUBLICATIONS FROM RESEARCH_AREAS a LEFT JOIN PUBLICATIONS p ON p.RESEARCH_AREA_ID=a.RESEARCH_AREA_ID
      GROUP BY a.RESEARCH_AREA_ID, a.AREA_NAME, a.AREA_CATEGORY ORDER BY a.AREA_NAME, a.RESEARCH_AREA_ID`);
    const [orphans] = await select(`SELECT COUNT(*) AS ORPHANED_ASSIGNMENTS FROM PUBLICATIONS p
      WHERE p.RESEARCH_AREA_ID IS NOT NULL AND NOT EXISTS (SELECT 1 FROM RESEARCH_AREAS a WHERE a.RESEARCH_AREA_ID=p.RESEARCH_AREA_ID)`);
    console.log(JSON.stringify({ identity, columns, foreignKeys, counts, textCounts, distribution, orphans }, null, 2));
  } finally { await connection.close(); }
}

main().catch(error => {
  const diagnostic = `${error.code ?? ''} ${error.cause?.code ?? ''} ${error.message ?? ''}`;
  const codes = [...new Set(diagnostic.match(/(?:ORA|NJS|DPI)-\d+|EACCES|ECONNREFUSED|ETIMEDOUT|ENOTFOUND|ORACLE_MODE_REQUIRED/g) ?? ['UNAVAILABLE'])];
  console.error(`Read-only Oracle publication audit failed: ${codes.join(', ')}`);
  process.exitCode = 1;
});
