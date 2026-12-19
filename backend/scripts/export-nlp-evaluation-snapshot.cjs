'use strict';

const { writeFile } = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const oracle = require('oracledb');
require('dotenv').config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const digest = rows => createHash('sha256').update(JSON.stringify(rows)).digest('hex');

async function exportSnapshot(destination) {
  if (!destination || process.env.DATA_MODE !== 'oracle') throw new Error('Specify a new snapshot path in Oracle mode');
  const connection = await oracle.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });
  const options = {
    outFormat: oracle.OUT_FORMAT_OBJECT,
    fetchTypeHandler: ({ dbType }) =>
      [oracle.DB_TYPE_CLOB, oracle.DB_TYPE_NCLOB].includes(dbType) ? { type: oracle.DB_TYPE_VARCHAR } : undefined,
  };
  const query = async sql => (await connection.execute(sql, [], options)).rows;
  try {
    await connection.execute('SET TRANSACTION READ ONLY');
    const columns = await query("SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE FROM USER_TAB_COLUMNS WHERE TABLE_NAME IN ('PUBLICATIONS','RESEARCH_AREAS')");
    for (const [table, names] of Object.entries({ PUBLICATIONS: ['PUBLICATION_ID','TITLE','RESEARCH_AREA_ID'], RESEARCH_AREAS: ['RESEARCH_AREA_ID','AREA_NAME'] })) {
      if (names.some(name => !columns.some(c => c.TABLE_NAME === table && c.COLUMN_NAME === name))) throw new Error('Physical schema mismatch');
    }
    const optional = (table, name) => columns.some(c => c.TABLE_NAME === table && c.COLUMN_NAME === name &&
      ['VARCHAR2','NVARCHAR2','CHAR','NCHAR','CLOB','NCLOB'].includes(c.DATA_TYPE)) ? name : 'NULL';
    const areas = await query('SELECT TO_CHAR(RESEARCH_AREA_ID) AS "id", AREA_NAME AS "name", ' +
      optional('RESEARCH_AREAS','AREA_CATEGORY') + ' AS "category", ' + optional('RESEARCH_AREAS','DESCRIPTION') +
      ' AS "description" FROM RESEARCH_AREAS ORDER BY RESEARCH_AREA_ID');
    const publications = await query('SELECT TO_CHAR(PUBLICATION_ID) AS "id", TITLE AS "title", ' +
      optional('PUBLICATIONS','ABSTRACT') + ' AS "abstract", ' + optional('PUBLICATIONS','DESCRIPTION') +
      ' AS "description", TO_CHAR(RESEARCH_AREA_ID) AS "areaId" FROM PUBLICATIONS ORDER BY PUBLICATION_ID');
    const constraints = await query("SELECT c.CONSTRAINT_NAME, c.CONSTRAINT_TYPE, c.TABLE_NAME, c.STATUS, r.TABLE_NAME AS REFERENCED_TABLE FROM USER_CONSTRAINTS c LEFT JOIN USER_CONSTRAINTS r ON c.R_CONSTRAINT_NAME=r.CONSTRAINT_NAME AND c.R_OWNER=r.OWNER WHERE c.TABLE_NAME IN ('PUBLICATIONS','RESEARCH_AREAS') AND c.CONSTRAINT_TYPE IN ('P','R','U')");
    const [counts] = await query('SELECT (SELECT COUNT(*) FROM PUBLICATIONS) AS "total", (SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NOT NULL) AS "classified", (SELECT COUNT(*) FROM RESEARCH_AREAS) AS "areas" FROM DUAL');
    const preflight = { ...counts, version: 1, extractedAt: new Date().toISOString(), unclassified: counts.total - counts.classified,
      extractedPublications: publications.length, uniquePublications: new Set(publications.map(p => p.id)).size,
      extractedAreas: areas.length, uniqueAreas: new Set(areas.map(a => a.id)).size,
      corpusDigest: digest(publications.map(p => [p.id,p.title,p.abstract,p.description,p.areaId])),
      taxonomyDigest: digest(areas.map(a => [a.id,a.name,a.category,a.description])) };
    await writeFile(destination, JSON.stringify({source: 'LIVE_ORACLE', preflight, publications, areas, constraints}), {flag: 'wx'});
    console.log('Read-only snapshot saved', counts);
  } finally {
    await connection.rollback();
    await connection.close();
  }
}

exportSnapshot(process.argv[2]).catch(error => {
  console.error('Read-only snapshot export failed.', error.code || error.name);
  process.exitCode = 1;
});
