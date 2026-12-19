import type { BindParameters } from 'oracledb';
import type { OracleService } from './oracle.service';

export type ScholarIdentityQuery = string | ((hasGoogleScholarId: boolean) => string);

const unavailableUntil = new WeakMap<OracleService, number>();
const extensionUntil = new WeakMap<OracleService, number>();

function extensionProjection(sql: string) {
  return sql.replace(/\b(?:(s|e)\.)?GOOGLE_SCHOLAR_ID AS GOOGLE_SCHOLAR_ID/g, (_match, alias: string | undefined) =>
    `(SELECT CASE WHEN COUNT(DISTINCT sx.GOOGLE_SCHOLAR_ID)=1 THEN MIN(sx.GOOGLE_SCHOLAR_ID) END FROM SCHOLARS_EXT sx WHERE sx.SCHOLAR_ID=${alias || 'SCHOLARS'}.SCHOLAR_ID) AS GOOGLE_SCHOLAR_ID`);
}

export function scholarIdProjection(hasColumn: boolean, alias?: 's' | 'e') {
  const qualifiedColumn = alias ? `${alias}.GOOGLE_SCHOLAR_ID` : 'GOOGLE_SCHOLAR_ID';
  return `${hasColumn ? qualifiedColumn : 'CAST(NULL AS VARCHAR2(255))'} AS GOOGLE_SCHOLAR_ID`;
}

export async function queryWithScholarIdentity<T>(oracle: OracleService, sql: ScholarIdentityQuery, binds: BindParameters = {}) {
  if (typeof sql === 'string') return oracle.query<T>(sql, binds);
  if ((extensionUntil.get(oracle) ?? 0) > Date.now()) return oracle.query<T>(extensionProjection(sql(true)), binds);
  if ((unavailableUntil.get(oracle) ?? 0) > Date.now()) return oracle.query<T>(sql(false), binds);

  try {
    return await oracle.query<T>(sql(true), binds);
  } catch (error) {
    if (!(error instanceof Error) || !/\bORA-00904\b/.test(error.message) || !/"GOOGLE_SCHOLAR_ID"\s*:/.test(error.message)) {
      throw error;
    }
    // Inspect metadata before referencing extension fields. Never guess a missing physical column.
    const columns = await oracle.query<{ COLUMN_NAME: string }>(
      "SELECT COLUMN_NAME FROM USER_TAB_COLUMNS WHERE TABLE_NAME='SCHOLARS_EXT' AND COLUMN_NAME IN ('SCHOLAR_ID','GOOGLE_SCHOLAR_ID')",
    );
    if (['SCHOLAR_ID', 'GOOGLE_SCHOLAR_ID'].every(name => columns.some(column => column.COLUMN_NAME === name))) {
      extensionUntil.set(oracle, Date.now() + 60_000);
      return oracle.query<T>(extensionProjection(sql(true)), binds);
    }
    // Retry only the optional projection. Preserve filters, binds, and ordering.
    unavailableUntil.set(oracle, Date.now() + 60_000);
    return oracle.query<T>(sql(false), binds);
  }
}
