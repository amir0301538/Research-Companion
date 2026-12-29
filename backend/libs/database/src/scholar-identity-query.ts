import type { BindParameters } from 'oracledb';
import type { OracleService } from './oracle.service';

export type ScholarIdentityQuery = string | ((hasGoogleScholarId: boolean) => string);

const unavailableUntil = new WeakMap<OracleService, number>();

export function scholarIdProjection(hasColumn: boolean, alias?: 's' | 'e') {
  const qualifiedColumn = alias ? `${alias}.GOOGLE_SCHOLAR_ID` : 'GOOGLE_SCHOLAR_ID';
  return `${hasColumn ? qualifiedColumn : 'CAST(NULL AS VARCHAR2(255))'} AS GOOGLE_SCHOLAR_ID`;
}

export async function queryWithScholarIdentity<T>(oracle: OracleService, sql: ScholarIdentityQuery, binds: BindParameters = {}) {
  if (typeof sql === 'string') return oracle.query<T>(sql, binds);
  if ((unavailableUntil.get(oracle) ?? 0) > Date.now()) return oracle.query<T>(sql(false), binds);

  try {
    return await oracle.query<T>(sql(true), binds);
  } catch (error) {
    if (!(error instanceof Error) || !/\bORA-00904\b/.test(error.message) || !/"GOOGLE_SCHOLAR_ID"\s*:/.test(error.message)) {
      throw error;
    }
    // SCHOLARS has no GOOGLE_SCHOLAR_ID column. Fall back to the profile URL identity.
    unavailableUntil.set(oracle, Date.now() + 60_000);
    return oracle.query<T>(sql(false), binds);
  }
}
