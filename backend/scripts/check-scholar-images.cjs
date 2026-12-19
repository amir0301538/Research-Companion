const { readdir } = require('node:fs/promises');
const { extname, join, resolve } = require('node:path');
const dotenv = require('dotenv');
const oracle = require('oracledb');

const backend = join(__dirname, '..');
dotenv.config({ path: join(backend, '.env'), quiet: true });
const settings = process.env;

function validId(id) {
  return typeof id === 'string' && id.length === 12 && /^[a-zA-Z0-9_-]+$/.test(id);
}

function duplicates(values) {
  return values.length - new Set(values).size;
}

function scholarId(row) {
  if (validId(row.GOOGLE_SCHOLAR_ID)) return row.GOOGLE_SCHOLAR_ID;
  const profile = typeof row.SCHOLAR_PROFILE_URL === 'string' ? URL.parse(row.SCHOLAR_PROFILE_URL) : null;
  if (!profile || !['http:', 'https:'].includes(profile.protocol) || profile.hostname !== 'scholar.google.com'
    || profile.username || profile.password || profile.port || profile.pathname !== '/citations') return null;
  const ids = profile.searchParams.getAll('user');
  return ids.length === 1 && validId(ids[0]) ? ids[0] : null;
}

async function check() {
  const directory = settings.SCHOLAR_PROFILE_IMAGES_DIR;
  if (settings.DATA_MODE !== 'oracle') throw Object.assign(new Error(), { code: 'ORACLE_MODE_REQUIRED' });
  let entries;
  if (directory) entries = await readdir(resolve(backend, directory), { withFileTypes: true }).catch(() => undefined);
  const imageDirectoryStatus = !directory ? 'unconfigured' : entries ? 'readable' : 'unavailable';
  entries ??= [];
  const rasters = entries.filter(entry => entry.isFile() && ['.jpg', '.jpeg', '.png', '.webp'].includes(extname(entry.name).toLowerCase()));
  const imageIds = rasters.map(entry => entry.name.slice(0, -extname(entry.name).length));
  const validImageIds = imageIds.filter(validId);
  const exactNames = new Set(validImageIds);
  const pool = await oracle.createPool({
    user: settings.ORACLE_USER,
    password: settings.ORACLE_PASSWORD,
    connectString: settings.ORACLE_CONNECT_STRING,
    poolMin: Number(settings.ORACLE_POOL_MIN ?? 1),
    poolMax: Number(settings.ORACLE_POOL_MAX ?? 4),
    poolIncrement: Number(settings.ORACLE_POOL_INCREMENT ?? 1),
  });
  try {
    const connection = await pool.getConnection();
    try {
      const select = async sql => (await connection.execute(sql, [], {outFormat: oracle.OUT_FORMAT_OBJECT})).rows;
      const [connectionInfo] = await select("SELECT 1 AS TEST_VALUE, SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA') AS ACTIVE_SCHEMA FROM DUAL");
      const objects = await select(`SELECT OBJECT_NAME, OBJECT_TYPE FROM USER_OBJECTS
        WHERE OBJECT_NAME IN ('SCHOLARS', 'SCHOLARS_EXT') AND OBJECT_TYPE IN ('TABLE','VIEW','SYNONYM')`);
      const columns = await select(`SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, NULLABLE FROM USER_TAB_COLUMNS
        WHERE TABLE_NAME IN ('SCHOLARS', 'SCHOLARS_EXT') ORDER BY TABLE_NAME, COLUMN_ID`);
      const keys = await select(`SELECT c.TABLE_NAME, c.CONSTRAINT_NAME, c.CONSTRAINT_TYPE, c.STATUS, cc.COLUMN_NAME,
          r.OWNER AS REFERENCED_OWNER, r.TABLE_NAME AS REFERENCED_TABLE, rc.COLUMN_NAME AS REFERENCED_COLUMN
        FROM USER_CONSTRAINTS c JOIN USER_CONS_COLUMNS cc ON cc.CONSTRAINT_NAME = c.CONSTRAINT_NAME
        LEFT JOIN ALL_CONSTRAINTS r ON c.R_OWNER = r.OWNER AND c.R_CONSTRAINT_NAME = r.CONSTRAINT_NAME
        LEFT JOIN ALL_CONS_COLUMNS rc ON rc.OWNER = r.OWNER AND rc.CONSTRAINT_NAME = r.CONSTRAINT_NAME AND rc.POSITION = cc.POSITION
        WHERE c.TABLE_NAME IN ('SCHOLARS', 'SCHOLARS_EXT') AND c.CONSTRAINT_TYPE IN ('P','U','R')
        ORDER BY c.TABLE_NAME, c.CONSTRAINT_NAME, cc.POSITION`);
      const direct = columns.some(row => row.TABLE_NAME === 'SCHOLARS' && row.COLUMN_NAME === 'GOOGLE_SCHOLAR_ID');
      const eligibility = `s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID)`;
      const rows = await select(`SELECT s.SCHOLAR_PROFILE_URL, ${direct ? 's.GOOGLE_SCHOLAR_ID' : 'NULL AS GOOGLE_SCHOLAR_ID'},
          CASE WHEN ${eligibility} THEN 1 ELSE 0 END AS ELIGIBLE FROM SCHOLARS s`);
      const eligible = rows.filter(row => row.ELIGIBLE === 1);
      const nonNullIds = rows.map(scholarId).filter(Boolean);
      const databaseIds = new Set(nonNullIds);
      const eligibleIds = eligible.map(scholarId).filter(Boolean);
      const matches = nonNullIds.filter(id => exactNames.has(id)).length;
      const eligibleMatches = eligibleIds.filter(id => exactNames.has(id)).length;
      console.log(JSON.stringify({
        connectionInfo, objects, columns, keys,
        scholars: rows.length,
        eligibleScholars: eligible.length,
        scholarsWithId: nonNullIds.length,
        scholarsWithoutId: rows.length - nonNullIds.length,
        imageDirectoryStatus,
        supportedImageFiles: rasters.length,
        scholarsWithExactFilename: imageDirectoryStatus === 'readable' ? matches : null,
        scholarsWithoutExactFilename: imageDirectoryStatus === 'readable' ? rows.length - matches : null,
        eligibleScholarsWithExactFilename: imageDirectoryStatus === 'readable' ? eligibleMatches : null,
        eligibleScholarsWithoutExactFilename: imageDirectoryStatus === 'readable' ? eligible.length - eligibleMatches : null,
        unmatchedImageFiles: imageDirectoryStatus === 'readable' ? imageIds.filter(id => !databaseIds.has(id)).length : null,
        duplicateDatabaseIds: duplicates(nonNullIds),
        duplicateFilenameIds: duplicates(validImageIds),
        filenamesWithInvalidIds: imageIds.length - validImageIds.length,
        defaultFilePresent: entries.some(entry => entry.isFile() && entry.name === 'default-scholar.svg'),
      }, null, 2));
    } finally {
      await connection.close();
    }
  } finally {
    await pool.close();
  }
}

check().catch(error => {
  const code = error.code ?? 'UNKNOWN';
  const cause = error.cause?.code ? `, ${error.cause.code}` : '';
  console.error(`Read-only scholar image audit failed (${code}${cause}).`);
  process.exitCode = 1;
});
