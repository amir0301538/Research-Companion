const fs=require('node:fs');
const path=require('node:path');
const design=require('../data/logical-design-v2.json');
function compare(metadata){
 const issues=[];
 for(const table of design.tables){
  const actual=metadata.columns.filter(c=>c.TABLE_NAME===table.name);
  if(!actual.length){issues.push({table:table.name,issue:'missing table or no visible columns'});continue;}
  for(const expected of table.columns){
   const column=actual.find(c=>c.COLUMN_NAME===expected.name);
   if(!column){issues.push({table:table.name,column:expected.name,issue:'missing column'});continue;}
   const type=/^([A-Z0-9]+)(?:\((\d+)(?:,(\d+))?\))?/.exec(expected.type);
   const expectedType = type?.[1] === 'TIMESTAMP' && type[2] ? `TIMESTAMP(${type[2]})` : type?.[1];
   if(expectedType && column.DATA_TYPE!==expectedType)issues.push({table:table.name,column:expected.name,issue:`type differs: ${column.DATA_TYPE} vs ${expected.type}`});
   if(type?.[2] && type[1]==='VARCHAR2' && Number(column.CHAR_LENGTH)!==Number(type[2]))issues.push({table:table.name,column:expected.name,issue:`length differs from ${expected.type}`});
   if(type?.[2] && type[1]==='NUMBER' && (Number(column.DATA_PRECISION)!==Number(type[2]) || (type[3] && Number(column.DATA_SCALE)!==Number(type[3]))))issues.push({table:table.name,column:expected.name,issue:`precision or scale differs from ${expected.type}`});
   if(/Not Null/i.test(expected.constraints)&&column.NULLABLE!=='N')issues.push({table:table.name,column:expected.name,issue:'expected NOT NULL'});
   if(/Identity/i.test(expected.constraints)&&column.IDENTITY_COLUMN!=='YES')issues.push({table:table.name,column:expected.name,issue:'expected identity column'});
   if(/Virtual \/ Generated/i.test(expected.constraints)&&column.VIRTUAL_COLUMN!=='YES')issues.push({table:table.name,column:expected.name,issue:'expected virtual/generated column; inspect implementation'});
   if(/Unique/i.test(expected.constraints)&&!metadata.constraints.some(c=>c.TABLE_NAME===table.name&&c.CONSTRAINT_TYPE==='U'&&c.COLUMNS===expected.name))issues.push({table:table.name,column:expected.name,issue:'expected single-column unique constraint'});
   const fk=/FK\s*->\s*([A-Z_]+)/i.exec(expected.constraints);
   if(fk&&!metadata.foreignKeys.some(f=>f.TABLE_NAME===table.name&&f.COLUMN_NAME===expected.name&&f.REFERENCED_TABLE===fk[1].toUpperCase()))issues.push({table:table.name,column:expected.name,issue:`expected foreign key to ${fk[1]}`});
  }
  const pk=table.columns.filter(c=>/\bPK\b/.test(c.constraints)).map(c=>c.name).sort().join(',');
  if(pk&&!metadata.constraints.some(c=>c.TABLE_NAME===table.name&&c.CONSTRAINT_TYPE==='P'&&c.COLUMNS.split(',').sort().join(',')===pk))issues.push({table:table.name,issue:`primary key differs; expected ${pk}`});
 }
 return {source:'Logical Design V2',checkedTables:design.tables.length,compatible:issues.length===0,issues,notes:['Metadata comparison is preliminary; verify FK target columns, timestamp precision, check constraints, privileges, and application SQL manually.','Only the current account schema is inspected.']};
}
async function main(){
 const i=process.argv.indexOf('--fixture');let metadata;
 if(i>=0){if(!process.argv[i+1])throw new Error('Fixture path required');metadata=JSON.parse(fs.readFileSync(path.resolve(process.argv[i+1]),'utf8'));}
 else {
  const config = require('dotenv').parse(fs.readFileSync(path.join(__dirname, '../.env')));
  const db = require('oracledb');
  const missing = ['ORACLE_USER', 'ORACLE_PASSWORD', 'ORACLE_CONNECT_STRING'].filter(key => !config[key]);
  if (missing.length) {
   console.error(`Missing private .env settings: ${missing.join(', ')}.`);
   process.exitCode = 1;
   return;
  }
  if (config.ORACLE_CONNECT_STRING.includes('@')) throw new Error('Use a credential-free connect string');
  const pool = await db.createPool({
   user: config.ORACLE_USER, password: config.ORACLE_PASSWORD, connectString: config.ORACLE_CONNECT_STRING,
   poolMin: 0, poolMax: 1, queueTimeout: 10000,
  });
  try{
   const connection = await pool.getConnection();
   try {
    connection.callTimeout = 10000;
    metadata = await inspectSchema(connection, db.OUT_FORMAT_OBJECT, process.argv.includes('--physical'));
    metadata.connection = { ...metadata.connection, version: connection.oracleServerVersionString, thin: connection.thin };
   } finally { await connection.close(); }
  } finally { await pool.close(10); }
 }
 const comparison = compare(metadata);
 console.log(JSON.stringify(process.argv.includes('--physical') ? { ...metadata, comparison } : comparison, null, 2));
}
async function inspectSchema(connection, outFormat, includeCounts) {
 const select = async sql => (await connection.execute(sql, {}, { outFormat })).rows;
 const [identity] = await select("SELECT 1 AS CONNECTION_OK, USER AS SESSION_USER, SYS_CONTEXT('USERENV','CURRENT_SCHEMA') AS SCHEMA_NAME, SYS_CONTEXT('USERENV','SERVICE_NAME') AS SERVICE_NAME, SYS_CONTEXT('USERENV','CON_NAME') AS CONTAINER_NAME FROM DUAL");
 if (identity.SESSION_USER !== 'RESEARCH_COMPANION' || identity.SCHEMA_NAME !== 'RESEARCH_COMPANION') {
  throw new Error('Inspection requires the RESEARCH_COMPANION schema owner session');
 }
 const columns = await select('SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, CHAR_LENGTH, DATA_PRECISION, DATA_SCALE, NULLABLE, IDENTITY_COLUMN, VIRTUAL_COLUMN FROM USER_TAB_COLS WHERE HIDDEN_COLUMN = \'NO\' ORDER BY TABLE_NAME, COLUMN_ID');
 const constraints = await select("SELECT c.TABLE_NAME, c.CONSTRAINT_NAME, c.CONSTRAINT_TYPE, c.STATUS, c.VALIDATED, LISTAGG(cc.COLUMN_NAME, ',') WITHIN GROUP (ORDER BY cc.POSITION) AS COLUMNS FROM USER_CONSTRAINTS c LEFT JOIN USER_CONS_COLUMNS cc ON cc.CONSTRAINT_NAME = c.CONSTRAINT_NAME WHERE c.CONSTRAINT_TYPE IN ('P','U','R','C') GROUP BY c.TABLE_NAME, c.CONSTRAINT_NAME, c.CONSTRAINT_TYPE, c.STATUS, c.VALIDATED ORDER BY c.TABLE_NAME, c.CONSTRAINT_NAME");
 const foreignKeys = await select("SELECT c.TABLE_NAME, c.CONSTRAINT_NAME, cc.COLUMN_NAME, cc.POSITION, c.R_OWNER AS REFERENCED_OWNER, rc.TABLE_NAME AS REFERENCED_TABLE, parent_col.COLUMN_NAME AS REFERENCED_COLUMN, c.DELETE_RULE FROM USER_CONSTRAINTS c JOIN USER_CONS_COLUMNS cc ON cc.CONSTRAINT_NAME = c.CONSTRAINT_NAME JOIN ALL_CONSTRAINTS rc ON rc.OWNER = c.R_OWNER AND rc.CONSTRAINT_NAME = c.R_CONSTRAINT_NAME JOIN ALL_CONS_COLUMNS parent_col ON parent_col.OWNER = rc.OWNER AND parent_col.CONSTRAINT_NAME = rc.CONSTRAINT_NAME AND parent_col.POSITION = cc.POSITION WHERE c.CONSTRAINT_TYPE = 'R' ORDER BY c.TABLE_NAME, c.CONSTRAINT_NAME, cc.POSITION");
 const tables = await select('SELECT TABLE_NAME FROM USER_TABLES ORDER BY TABLE_NAME');
 const counts = {};
 if (includeCounts) {
  const present = new Set(tables.map(row => row.TABLE_NAME));
  for (const { name } of design.tables) {
   if (!present.has(name)) continue;
   const [row] = await select(`SELECT COUNT(*) AS ROW_COUNT FROM ${name}`);
   counts[name] = row.ROW_COUNT;
  }
 }
 return {
  connection: identity, columns, constraints, foreignKeys,
  tables, counts,
  indexes: await select('SELECT i.TABLE_NAME, i.INDEX_NAME, i.UNIQUENESS, c.COLUMN_NAME, c.COLUMN_POSITION FROM USER_INDEXES i JOIN USER_IND_COLUMNS c ON c.INDEX_NAME = i.INDEX_NAME ORDER BY i.TABLE_NAME, i.INDEX_NAME, c.COLUMN_POSITION'),
  identities: await select('SELECT TABLE_NAME, COLUMN_NAME, GENERATION_TYPE FROM USER_TAB_IDENTITY_COLS ORDER BY TABLE_NAME, COLUMN_NAME'),
  views: await select('SELECT VIEW_NAME FROM USER_VIEWS ORDER BY VIEW_NAME'),
  procedures: await select('SELECT OBJECT_NAME, PROCEDURE_NAME, OBJECT_TYPE FROM USER_PROCEDURES ORDER BY OBJECT_NAME, PROCEDURE_NAME'),
  sessionPrivileges: await select('SELECT PRIVILEGE FROM SESSION_PRIVS ORDER BY PRIVILEGE'),
 };
}
if (require.main === module) main().catch(error => {
 const candidates = `${error.code || ''} ${error.message || ''}`;
 const codes = [...new Set(candidates.match(/\b(?:(?:ORA|NJS|DPI)-\d+|EACCES)\b/g) || [])];
 console.error('Schema check failed' + (codes.length ? ` (${codes.join(', ')})` : '') + '. Verify private Oracle configuration, connectivity and metadata privileges.');
 process.exitCode = 1;
});
module.exports={compare};
