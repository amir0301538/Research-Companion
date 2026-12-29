const path = require('node:path');
const dotenv = require('dotenv');
const oracledb = require('oracledb');

dotenv.config({ path: path.join(__dirname, '..', '.env'), quiet: true });

async function columnExists(conn, table, column) {
  const result = await conn.execute(
    `SELECT COUNT(*) AS N FROM USER_TAB_COLUMNS WHERE TABLE_NAME = :tableName AND COLUMN_NAME = :columnName`,
    { tableName: table, columnName: column },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );
  return Number(result.rows[0].N) > 0;
}

async function main() {
  const conn = await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });
  try {
    const existed = await columnExists(conn, 'RESEARCH_AREAS', 'SOURCE');
    if (!existed) {
      await conn.execute(`ALTER TABLE RESEARCH_AREAS ADD SOURCE VARCHAR2(40) DEFAULT 'GOOGLE_SCHOLAR' NOT NULL`);
    }
    await conn.execute(`UPDATE RESEARCH_AREAS SET SOURCE = 'GOOGLE_SCHOLAR' WHERE SOURCE IS NULL`);
    await conn.commit();
    console.log(JSON.stringify({ column: 'RESEARCH_AREAS.SOURCE', added: !existed }));
  } finally {
    await conn.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
