const path = require('node:path');
const { createInterface } = require('node:readline/promises');
const { Writable } = require('node:stream');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const oracle = require('oracledb');

async function provision() {
  dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });
  const { DATA_MODE, ORACLE_WRITES_ENABLED, ORACLE_USER, ORACLE_PASSWORD, ORACLE_CONNECT_STRING } = process.env;
  if (DATA_MODE !== 'oracle' || ORACLE_WRITES_ENABLED !== 'true') {
    console.error('Provisioning requires Oracle mode and explicit write enablement.');
    return 1;
  }
  if (!process.stdin.isTTY || !process.stdout.isTTY || process.argv.length !== 2) {
    console.error('Run this script in an interactive terminal with no arguments.');
    return 1;
  }
  const rounds = Number(process.env.BCRYPT_ROUNDS || '12');
  if (ORACLE_USER?.trim().toUpperCase() !== 'RESEARCH_COMPANION' || !ORACLE_PASSWORD ||
      !ORACLE_CONNECT_STRING || ORACLE_CONNECT_STRING.includes('@') ||
      !Number.isInteger(rounds) || rounds < 12 || rounds > 15) {
    console.error('Check the local Oracle configuration and use bcrypt rounds between 12 and 15.');
    return 1;
  }
  let hidden = false;
  const terminal = new Writable({
    write(chunk, encoding, done) {
      if (!hidden) process.stdout.write(chunk);
      done();
    },
  });
  const reader = createInterface({ input: process.stdin, output: terminal, terminal: true });
  reader.on('SIGINT', () => reader.close());
  async function readPassword(prompt) {
    process.stdout.write(prompt);
    hidden = true;
    try {
      return await reader.question('');
    } finally {
      hidden = false;
      process.stdout.write('\n');
    }
  }
  let name;
  let email;
  let passwordHash;
  try {
    name = (await reader.question('Administrator display name: ')).trim();
    email = (await reader.question('Administrator email: ')).trim().toLowerCase();
    if (!name || Buffer.byteLength(name) > 200 || !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
        Buffer.byteLength(email) > 254) {
      console.error('Enter a valid display name and email.');
      return 1;
    }
    const password = await readPassword('Password: ');
    const confirmation = await readPassword('Repeat password: ');
    if (password !== confirmation || password.length < 12 || Buffer.byteLength(password) > 72 || !/\S/.test(password)) {
      console.error('Passwords must match and use at least 12 characters within 72 UTF-8 bytes.');
      return 1;
    }
    if (await reader.question('Type PROVISION to confirm account creation: ') !== 'PROVISION') {
      console.log('Provisioning cancelled.');
      return 1;
    }
    passwordHash = await bcrypt.hash(password, rounds);
  } finally {
    reader.close();
  }

  const created = await insertAdministrator({
    user: ORACLE_USER.trim(), password: ORACLE_PASSWORD, connectString: ORACLE_CONNECT_STRING,
  }, { name, email, passwordHash });
  if (!created) {
    console.error('An administrator already uses this email.');
    return 1;
  }
  console.log('Administrator account provisioned.');
  return 0;
}

async function insertAdministrator(options, { name, email, passwordHash }) {
  if (process.env.DATA_MODE !== 'oracle' || process.env.ORACLE_WRITES_ENABLED !== 'true' ||
      options.user?.trim().toUpperCase() !== 'RESEARCH_COMPANION') throw new Error('Oracle provisioning is disabled');
  const connection = await oracle.getConnection(options);
  try {
    const existing = await connection.execute('SELECT 1 FROM ADMIN WHERE LOWER(EMAIL) = :email FETCH FIRST 1 ROW ONLY', { email });
    if (existing.rows.length) return false;
    await connection.execute(
      'INSERT INTO ADMIN (ADMIN_NAME, EMAIL, PASSWORD_HASH, CREATED_AT) VALUES (:name, :email, :passwordHash, SYSTIMESTAMP)',
      { name, email, passwordHash },
      { autoCommit: false },
    );
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    if (error.errorNum === 1) return false;
    throw error;
  } finally {
    await connection.close();
  }
}

module.exports = { insertAdministrator };
if (require.main === module) provision().then(code => { process.exitCode = code; }).catch(() => {
  console.error('Administrator provisioning could not finish. Check local configuration and existing records before retrying.');
  process.exitCode = 1;
});
