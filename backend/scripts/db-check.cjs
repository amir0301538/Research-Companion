const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

const descriptions = {
  'NJS-511': 'The network connection was refused.',
  'NJS-518': 'The requested service is not registered with the listener.',
  'NJS-116': 'The account password verifier is incompatible with Thin mode.',
  'ORA-01017': 'Oracle rejected the credentials.',
  'ORA-12514': 'The listener does not recognize the requested service.',
  'ORA-12541': 'Oracle could not reach a listener.',
  'ORA-28000': 'The Oracle account is locked.',
  EACCES: 'The process was denied network access.',
  ECONNREFUSED: 'The network connection was refused.',
  ETIMEDOUT: 'The network connection timed out.',
  ENOTFOUND: 'The listener hostname could not be resolved.',
};

function diagnostic(error) {
  const text = `${error?.code ?? ''} ${error?.cause?.code ?? ''} ${error?.message ?? ''}`;
  const codes = [...new Set(text.match(/\b(?:(?:ORA|NJS|DPI)-\d+|EACCES|ECONNREFUSED|ETIMEDOUT|ENOTFOUND)\b/g) ?? [])];
  const detail = codes.map(code => descriptions[code]).find(Boolean);
  return `${codes.length ? `[${codes.join(', ')}] ` : ''}${detail ?? 'The operation failed. Check the named stage and local Oracle configuration.'}`;
}

async function check() {
  const direct = process.argv.includes('--direct');
  const mode = oracledb.thin ? 'Thin' : 'Thick';
  let stage = 'environment loading';
  let pool;
  let connection;
  let failed = false;
  console.log(`Oracle diagnostic using node-oracledb ${oracledb.versionString} (${mode}, ${direct ? 'direct' : 'pooled'}).`);
  try {
    const loaded = dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });
    if (loaded.error) throw loaded.error;
    const env = process.env;
    const missing = ['ORACLE_USER', 'ORACLE_PASSWORD', 'ORACLE_CONNECT_STRING'].filter(key => !env[key]);
    if (env.DATA_MODE !== 'oracle' || missing.length || env.ORACLE_CONNECT_STRING.includes('@')) {
      console.error(`Oracle configuration invalid. Require DATA_MODE=oracle and separate credentials.${missing.length ? ` Missing: ${missing.join(', ')}.` : ''}`);
      return 1;
    }

    const options = { user: env.ORACLE_USER.trim(), password: env.ORACLE_PASSWORD, connectString: env.ORACLE_CONNECT_STRING.trim() };
    if (direct) {
      stage = 'direct connection';
      connection = await oracledb.getConnection(options);
    } else {
      stage = 'pool initialization';
      pool = await oracledb.createPool({
        ...options,
        poolMin: Number(env.ORACLE_POOL_MIN ?? 1),
        poolMax: Number(env.ORACLE_POOL_MAX ?? 4),
        poolIncrement: Number(env.ORACLE_POOL_INCREMENT ?? 1),
      });
      stage = 'pool acquisition';
      connection = await pool.getConnection();
    }

    stage = 'read-only DUAL and schema query';
    const result = await connection.execute(
      "SELECT 1 AS CONNECTION_OK, SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA') AS CURRENT_SCHEMA FROM DUAL",
      {}, { outFormat: oracledb.OUT_FORMAT_OBJECT },
    );
    const row = result.rows?.[0];
    if (row?.CONNECTION_OK !== 1 || row.CURRENT_SCHEMA !== options.user.toUpperCase()) {
      console.error('The current Oracle schema did not match the configured owner.');
      failed = true;
    } else {
      console.log(`DUAL returned 1. Current schema matches the configured owner. Server version ${connection.oracleServerVersionString}.`);
    }
  } catch (error) {
    console.error(`Oracle diagnostic failed during ${stage}. ${diagnostic(error)}`);
    failed = true;
  } finally {
    for (const [resource, label] of [[connection, 'connection release'], [pool, 'pool shutdown']]) {
      if (!resource) continue;
      try {
        await resource.close();
        console.log(`Oracle ${label} completed.`);
      } catch (error) {
        console.error(`Oracle diagnostic failed during ${label}. ${diagnostic(error)}`);
        failed = true;
      }
    }
  }
  return failed ? 1 : 0;
}

void check().then(code => { process.exitCode = code; });
