import { Injectable } from '@nestjs/common';
import { CLASSIFICATION_SOURCE, ClassificationArea, ClassificationPublication, ClassificationSnapshot } from '@app/contracts';
import { OracleService } from '@app/database';
import { Connection, DB_TYPE_CLOB, DB_TYPE_NCLOB, DB_TYPE_VARCHAR, ExecuteOptions, OUT_FORMAT_OBJECT, STRING } from 'oracledb';
import { classificationError, classificationId, reconcile } from './classification-preflight';

const areaTable = 'RESEARCH_AREAS';
const publicationTable = 'PUBLICATIONS';
const pageSize = 1000;
const contentOptions: ExecuteOptions = { outFormat: OUT_FORMAT_OBJECT, fetchArraySize: pageSize, resultSet: true,
 fetchTypeHandler: ({ dbType }) => dbType === DB_TYPE_CLOB || dbType === DB_TYPE_NCLOB ? { type: DB_TYPE_VARCHAR } : undefined };
const countsSql = `SELECT (SELECT COUNT(*) FROM PUBLICATIONS) AS "total",
 (SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NOT NULL) AS "classified",
 (SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NULL) AS "unclassified",
 (SELECT COUNT(*) FROM RESEARCH_AREAS) AS "areas",
 (SELECT COUNT(*) FROM SCHOLARS s WHERE s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS
  (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID)) AS "eligibleScholars",
 (SELECT COUNT(DISTINCT sp.SCHOLAR_ID) FROM SCHOLAR_PUBLICATIONS sp JOIN PUBLICATIONS p
  ON p.PUBLICATION_ID = sp.PUBLICATION_ID) AS "associatedScholars" FROM DUAL`;

@Injectable()
export class ClassificationRepository {
 constructor(private readonly oracle: OracleService) {}

 async counts(connection?: Connection) {
  type Counts = import('@app/contracts').ClassificationCounts;
  const rows = connection ? (await connection.execute<Counts>(countsSql, [], { outFormat: OUT_FORMAT_OBJECT })).rows
   : await this.oracle.query<Counts>(countsSql);
  if (!rows?.[0]) throw classificationError('UNAVAILABLE', 'Oracle classification counts are unavailable');
  return rows[0];
 }

 private async projections(connection: Connection) {
  const sql = `SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE FROM USER_TAB_COLUMNS
   WHERE TABLE_NAME IN ('PUBLICATIONS','RESEARCH_AREAS') AND COLUMN_NAME IN ('ABSTRACT','DESCRIPTION','AREA_CATEGORY')`;
  type Column = { TABLE_NAME: string; COLUMN_NAME: string; DATA_TYPE: string };
  const { rows: columns = [] } = await connection.execute<Column>(sql, [], { outFormat: OUT_FORMAT_OBJECT });
  const field = (table: string, column: 'ABSTRACT' | 'DESCRIPTION' | 'AREA_CATEGORY') => {
   const meta = columns.find(row => row.TABLE_NAME === table && row.COLUMN_NAME === column);
   if (meta && ['CLOB', 'NCLOB', 'VARCHAR2', 'NVARCHAR2', 'CHAR', 'NCHAR'].includes(meta.DATA_TYPE)) return column;
   return 'NULL';
  };
  return {
   publications: `TO_CHAR(PUBLICATION_ID) AS "id", TITLE AS "title", TO_CHAR(RESEARCH_AREA_ID) AS "areaId",
    ${field(publicationTable, 'ABSTRACT')} AS "abstract", ${field(publicationTable, 'DESCRIPTION')} AS "description"`,
   areas: `TO_CHAR(RESEARCH_AREA_ID) AS "id", AREA_NAME AS "name", ${field(areaTable, 'AREA_CATEGORY')} AS "category",
    ${field(areaTable, 'DESCRIPTION')} AS "description"`,
  };
 }

 snapshot(): Promise<ClassificationSnapshot> {
  return this.oracle.readOnlyTransaction(connection => this.extract(connection));
 }

 async savedComputing(ids: string[]) {
  if (ids.length === 0) return 0;
  const bind = Object.fromEntries(ids.map((id, index) => ['area' + index, id]));
  const placeholders = Object.keys(bind).map(key => 'TO_NUMBER(:' + key + ')').join(',');
  const [row] = await this.oracle.query<{ TOTAL: number }>('SELECT COUNT(*) AS TOTAL FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IN (' + placeholders + ')', bind);
  return row.TOTAL;
 }

 private async extract(connection: Connection): Promise<ClassificationSnapshot> {
  const extractedAt = new Date().toISOString();
  const counts = await this.counts(connection);
  const select = await this.projections(connection);
  const areas = await this.readRows<ClassificationArea>(connection, `SELECT ${select.areas} FROM RESEARCH_AREAS ORDER BY RESEARCH_AREA_ID`);
  const publications = await this.readRows<ClassificationPublication>(connection, `SELECT ${select.publications} FROM PUBLICATIONS ORDER BY PUBLICATION_ID`);
  return { source: CLASSIFICATION_SOURCE, preflight: reconcile(counts, publications, areas, extractedAt), publications, areas };
 }

 private async readRows<T>(connection: Connection, sql: string): Promise<T[]> {
  const { resultSet } = await connection.execute<T>(sql, [], contentOptions);
  if (!resultSet) throw classificationError('UNAVAILABLE', 'Oracle did not return a corpus cursor');
  const rows: T[] = [];
  try {
   for (;;) {
    const page = await resultSet.getRows(pageSize);
    if (!page.length) return rows;
    for (const row of page) rows.push(row);
   }
  } finally { await resultSet.close(); }
 }

 async isAdmin(subject: string) {
  const match = /^admin:([1-9][0-9]{0,37})$/.exec(subject);
  if (!match) return false;
  const admins = await this.oracle.query(`SELECT ADMIN_ID FROM ADMIN WHERE ADMIN_ID = TO_NUMBER(:id)
    AND EMAIL IS NOT NULL AND PASSWORD_HASH IS NOT NULL`, { id: match[1] });
  return admins.length === 1;
 }

 async apply(snapshot: ClassificationSnapshot, assignments: { id: string; areaId: string }[], backup: (rows: ClassificationPublication[]) => Promise<void>) {
  const expected = new Map(snapshot.publications.map(row => [row.id, row]));
  const canonical = new Set(snapshot.areas.map(row => row.id));
  if (!assignments.length || new Set(assignments.map(row => row.id)).size !== assignments.length || assignments.some(row =>
   !classificationId.test(row.id) || !classificationId.test(row.areaId) || !canonical.has(row.areaId) || expected.get(row.id)?.areaId !== null)) {
   throw classificationError('BAD_REQUEST', 'Invalid or duplicate publication assignments');
  }
  return this.oracle.transaction(async connection => {
   await connection.execute('LOCK TABLE RESEARCH_AREAS IN SHARE MODE NOWAIT');
   await connection.execute('LOCK TABLE PUBLICATIONS IN SHARE ROW EXCLUSIVE MODE NOWAIT');
   const current = await this.extract(connection);
   if (current.preflight.taxonomyDigest !== snapshot.preflight.taxonomyDigest) throw classificationError('CLASSIFICATION_CONFLICT', 'Research area taxonomy changed since preview');
   if (current.preflight.corpusDigest !== snapshot.preflight.corpusDigest) throw classificationError('CLASSIFICATION_CONFLICT', 'Publication corpus or existing assignments changed since preview');
   await backup(current.publications);
   for (let i = 0; i < assignments.length; i += 250) {
    const batch = assignments.slice(i, i + 250);
    const result = await connection.executeMany(`UPDATE PUBLICATIONS SET RESEARCH_AREA_ID = TO_NUMBER(:areaId)
     WHERE PUBLICATION_ID = TO_NUMBER(:id) AND RESEARCH_AREA_ID IS NULL`, batch, {
      autoCommit: false, dmlRowCounts: true, bindDefs: { id: { type: STRING, maxSize: 38 }, areaId: { type: STRING, maxSize: 38 } },
     });
    if (result.rowsAffected !== batch.length || result.dmlRowCounts?.some(count => count !== 1)) {
     throw classificationError('CLASSIFICATION_CONFLICT', 'The update did not match the reviewed preview');
    }
   }
   return assignments.length;
  });
 }
}
