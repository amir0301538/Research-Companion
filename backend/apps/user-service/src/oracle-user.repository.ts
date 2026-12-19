import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { OracleService, queryWithScholarIdentity, scholarIdProjection } from '@app/database';
import { RecordRecommendationDto, scholarImageIdentity } from '@app/contracts';
import { Connection, OUT_FORMAT_OBJECT } from 'oracledb';
type AccountRow={ID:string;NAME:string;EMAIL:string;GOOGLE_SCHOLAR_ID?:string | null;SCHOLAR_PROFILE_URL?:string | null;PASSWORD_HASH:string|null};
export type OracleAccount={id:string;name:string;email:string;passwordHash:string|null;googleScholarId?:string | null;role:'USER'|'ADMIN'};
const preferenceTargets = {
 interests: { table: 'RESEARCH_INTERESTS', column: 'RESEARCH_AREA_ID', targetTable: 'RESEARCH_AREAS', targetId: 'RESEARCH_AREA_ID' },
 researchers: { table: 'FAVOURITE_SCHOLARS', column: 'FAVOURITE_SCHOLAR_ID', targetTable: 'SCHOLARS', targetId: 'SCHOLAR_ID' },
 publications: { table: 'FAVOURITE_PUBLICATIONS', column: 'PUBLICATION_ID', targetTable: 'PUBLICATIONS', targetId: 'PUBLICATION_ID' },
} as const;
type PreferenceKind = keyof typeof preferenceTargets;
const academicEvidence = (alias: string) => `(${alias}.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (
 SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = ${alias}.SCHOLAR_ID))`;
const historyDefinitions = {
 researchers: {
  table:'RECOMMENDED_SCHOLARS', id:'RECOMMENDED_SCHOLAR_ID', entity:'SCHOLARS', entityId:'SCHOLAR_ID', title:'SCHOLAR_NAME',
  eligible:`${academicEvidence('e')} AND EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa WHERE sa.SCHOLAR_ID=e.SCHOLAR_ID AND sa.RESEARCH_AREA_ID=TO_NUMBER(:area))`,
 },
 publications: {
  table:'RECOMMENDED_PUBLICATIONS', id:'RECOMMENDED_PUBLICATION_ID', entity:'PUBLICATIONS', entityId:'PUBLICATION_ID', title:'TITLE',
  eligible:'e.RESEARCH_AREA_ID=TO_NUMBER(:area)',
 },
 universities: {
  table:'RECOMMENDED_HEIS', id:'HEI_ID', entity:'HEIS', entityId:'HEI_ID', title:'HEI_NAME',
  eligible:`EXISTS (SELECT 1 FROM SCHOLARS s JOIN SCHOLAR_RESEARCH_AREAS sa ON sa.SCHOLAR_ID=s.SCHOLAR_ID
   WHERE s.HEI_ID=e.HEI_ID AND sa.RESEARCH_AREA_ID=TO_NUMBER(:area) AND ${academicEvidence('s')})`,
 },
} as const;
const unavailable = () => new RpcException({ code: 'UNAVAILABLE', message: 'Oracle account operation unavailable' });
const duplicate = () => new RpcException({ code: 'CONFLICT', message: 'Account cannot be created' });
function isUniqueViolation(error: unknown) {
 return error instanceof Error && 'errorNum' in error && error.errorNum === 1;
}

@Injectable()
export class OracleUserRepository {
 constructor(private readonly oracle:OracleService){}
 available() { return this.oracle.ping(); }
 private async lockScholar(connection: Connection, owner: string) {
  const result = await connection.execute(
   'SELECT SCHOLAR_ID FROM SCHOLARS WHERE SCHOLAR_ID=TO_NUMBER(:owner) AND PASSWORD_HASH IS NOT NULL FOR UPDATE',
   { owner },
  );
  if (!result.rows?.length) throw new RpcException({ code:'UNAUTHORIZED', message:'Scholar session required' });
 }
 private checkId(id: string) {
  if (!/^[1-9][0-9]{0,37}$/.test(id)) throw new RpcException({ code:'BAD_REQUEST', message:'Invalid Oracle identifier' });
 }
 private accountTransaction<T>(owner: string, run: (connection: Connection) => Promise<T>) {
  return this.oracle.transaction(async connection => {
   await this.lockScholar(connection, owner);
   return run(connection);
  }).catch((error: unknown) => {
   if (error instanceof RpcException) throw error;
   throw unavailable();
  });
 }
 async updateProfile(owner: string, name: string) {
  return this.accountTransaction(owner, async connection => {
   const updated = await connection.execute(
    `UPDATE SCHOLARS s SET SCHOLAR_NAME=:name WHERE s.SCHOLAR_ID=TO_NUMBER(:owner) AND NOT ${academicEvidence('s')}`,
    { name, owner }, { autoCommit:false },
   );
   if (!updated.rowsAffected) throw new RpcException({ code:'FORBIDDEN', message:'Academic profiles are managed separately' });
   const { rows } = await connection.execute<{ EMAIL:string }>(
    'SELECT EMAIL FROM SCHOLARS WHERE SCHOLAR_ID=TO_NUMBER(:owner)', { owner }, { outFormat:OUT_FORMAT_OBJECT },
   );
   if (!rows?.[0]?.EMAIL) throw unavailable();
   return { id:`scholar:${owner}`, name, email:rows[0].EMAIL, role:'USER' as const };
  });
 }
 async replaceInterests(owner: string, areaIds: string[]) {
  areaIds.forEach(id => this.checkId(id));
  const areaBinds = Object.fromEntries(areaIds.map((id, index) => [`a${index}`, id]));
  const inList = Object.keys(areaBinds).map(key => `TO_NUMBER(:${key})`).join(', ');
  await this.accountTransaction(owner, async connection => {
   if (areaIds.length) {
    const result = await connection.execute(
     `SELECT RESEARCH_AREA_ID FROM RESEARCH_AREAS WHERE RESEARCH_AREA_ID IN (${inList})`, areaBinds,
    );
    if (result.rows?.length !== areaIds.length) throw new RpcException({ code:'NOT_FOUND', message:'Research area not found' });
   }
   await connection.execute(
    `DELETE FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID=TO_NUMBER(:owner)${areaIds.length ? ` AND RESEARCH_AREA_ID NOT IN (${inList})` : ''}`,
    { owner, ...areaBinds }, { autoCommit:false },
   );
   if (areaIds.length) await connection.execute(
    `INSERT INTO RESEARCH_INTERESTS (SCHOLAR_ID, RESEARCH_AREA_ID)
     SELECT TO_NUMBER(:owner), a.RESEARCH_AREA_ID FROM RESEARCH_AREAS a WHERE a.RESEARCH_AREA_ID IN (${inList})
     AND NOT EXISTS (SELECT 1 FROM RESEARCH_INTERESTS i WHERE i.SCHOLAR_ID=TO_NUMBER(:owner) AND i.RESEARCH_AREA_ID=a.RESEARCH_AREA_ID)`,
    { owner, ...areaBinds }, { autoCommit:false },
   );
  });
  return this.preferences(owner);
 }
 async recommendationHistory(owner: string, page: number, limit: number) {
  const union = (hasColumn?: boolean) => Object.entries(historyDefinitions).map(([kind,d]) =>
   `SELECT '${kind}' KIND, a.AREA_NAME, TO_CHAR(h.RESEARCH_AREA_ID) AREA_ID,
    TO_CHAR(h.${d.id}) ENTITY_ID, e.${d.title} ENTITY_NAME, h.RECOMMENDED_AT${hasColumn === undefined ? '' : `,
    ${scholarIdProjection(kind === 'researchers' && hasColumn, 'e')},
    ${kind === 'researchers' ? 'e.SCHOLAR_PROFILE_URL' : 'CAST(NULL AS VARCHAR2(2000))'} AS SCHOLAR_PROFILE_URL`}
    FROM ${d.table} h JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID=h.RESEARCH_AREA_ID
    JOIN ${d.entity} e ON e.${d.entityId}=h.${d.id}
    WHERE h.SCHOLAR_ID=TO_NUMBER(:owner)`).join(' UNION ALL ');
  try {
   const [{ TOTAL: total }] = await this.oracle.query<{ TOTAL:number }>(`SELECT COUNT(*) TOTAL FROM (${union()})`, { owner });
   const rows = await queryWithScholarIdentity<{ KIND:string; AREA_ID:string; AREA_NAME:string; ENTITY_ID:string; ENTITY_NAME:string; GOOGLE_SCHOLAR_ID:string | null; SCHOLAR_PROFILE_URL:string | null; SAVED_AT:string }>(
    this.oracle, hasColumn => `SELECT KIND, AREA_ID, AREA_NAME, ENTITY_ID, ENTITY_NAME, GOOGLE_SCHOLAR_ID, SCHOLAR_PROFILE_URL,
      TO_CHAR(RECOMMENDED_AT, 'YYYY-MM-DD"T"HH24:MI:SS.FF3"Z"') SAVED_AT
      FROM (${union(hasColumn)}) ORDER BY RECOMMENDED_AT DESC, KIND, AREA_ID, ENTITY_ID
      OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`,
    { owner, offset:(page-1)*limit, limit },
   );
   return { data:rows.map(row => ({ kind:row.KIND, areaId:row.AREA_ID, areaName:row.AREA_NAME,
    entityId:row.ENTITY_ID, entityName:row.ENTITY_NAME, savedAt:row.SAVED_AT,
    ...(row.KIND==='researchers' ? scholarImageIdentity(row.GOOGLE_SCHOLAR_ID, row.SCHOLAR_PROFILE_URL) : {}) })),
    pagination:{ page, limit, total, totalPages:Math.ceil(total/limit) } };
  } catch { throw unavailable(); }
 }
 async recordRecommendation(owner: string, request: RecordRecommendationDto) {
  const { kind, areaId:area, entityId:target } = request;
  this.checkId(area);
  this.checkId(target);
  const d = historyDefinitions[kind];
  return this.accountTransaction(owner, async connection => {
   const eligible = await connection.execute(
    `SELECT 1 FROM ${d.entity} e JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID=TO_NUMBER(:area)
     WHERE e.${d.entityId}=TO_NUMBER(:target) AND ${d.eligible}`, { area, target },
   );
   if (!eligible.rows?.length) throw new RpcException({ code:'NOT_FOUND', message:'Recommendation is unavailable for this area' });
   const saved = await connection.execute(
    `INSERT INTO ${d.table} (SCHOLAR_ID, RESEARCH_AREA_ID, ${d.id}, RECOMMENDED_AT)
     SELECT TO_NUMBER(:owner), TO_NUMBER(:area), TO_NUMBER(:target), SYS_EXTRACT_UTC(SYSTIMESTAMP) FROM DUAL
     WHERE NOT EXISTS (SELECT 1 FROM ${d.table} WHERE SCHOLAR_ID=TO_NUMBER(:owner)
      AND RESEARCH_AREA_ID=TO_NUMBER(:area) AND ${d.id}=TO_NUMBER(:target))`,
    { owner, area, target }, { autoCommit:false },
   );
   return { recorded:saved.rowsAffected === 1 };
  });
 }
 private async lookup(kind:'scholar'|'admin',field:'email'|'id',value:string):Promise<OracleAccount|null>{
  const table=kind==='scholar'?'SCHOLARS':'ADMIN';const id=kind==='scholar'?'SCHOLAR_ID':'ADMIN_ID';const name=kind==='scholar'?'SCHOLAR_NAME':'ADMIN_NAME';
  if(field==='id'&&!/^[1-9][0-9]{0,37}$/.test(value))return null;
  const predicate=field==='email'?'LOWER(EMAIL) = :value':`${id} = TO_NUMBER(:value)`;
  const selectAccount = (hasColumn: boolean) => `SELECT TO_CHAR(${id}) AS ID, ${name} AS NAME, EMAIL, PASSWORD_HASH${kind==='scholar' ? `, ${scholarIdProjection(hasColumn)}, SCHOLAR_PROFILE_URL` : ''} FROM ${table} WHERE ${predicate} FETCH FIRST 2 ROWS ONLY`;
  try {const rows=await queryWithScholarIdentity<AccountRow>(this.oracle,kind==='scholar' ? selectAccount : selectAccount(false),{value});if(rows.length!==1)return null;const row=rows[0];if(!row.EMAIL)return null;return {id:`${kind}:${row.ID}`,name:row.NAME,email:row.EMAIL,passwordHash:row.PASSWORD_HASH,...(kind==='scholar' ? scholarImageIdentity(row.GOOGLE_SCHOLAR_ID, row.SCHOLAR_PROFILE_URL) : {}),role:kind==='admin'?'ADMIN':'USER'};}
  catch {throw new RpcException({code:'UNAVAILABLE',message:'Account repository unavailable or incompatible'});}
 }
 async createScholar(name:string,email:string,passwordHash:string){
  try {
   const [existing] = await this.oracle.query<{ TOTAL: number }>('SELECT COUNT(*) AS TOTAL FROM SCHOLARS WHERE LOWER(EMAIL) = :email', { email });
   if (existing.TOTAL > 0) throw duplicate();
   await this.oracle.writeTransaction([{sql:'INSERT INTO SCHOLARS (SCHOLAR_NAME, EMAIL, PASSWORD_HASH) VALUES (:name, :email, :passwordHash)',binds:{name,email,passwordHash}}]);
  } catch (error) {
   if (error instanceof RpcException) throw error;
   if (isUniqueViolation(error)) throw duplicate();
   throw unavailable();
  }
  const account = await this.byEmail('scholar', email);
  if (!account) throw unavailable();
  const { id, role } = account;
  return { id, name: account.name, email: account.email, role };
 }
 // Google identity is stored separately from Google Scholar profile identity.
 async resolveGoogleAccount(identity:{sub:string;email:string;name:string}, newHash:string) {
  try {
   const result=await this.oracle.transaction(async connection=>{
    await connection.execute('LOCK TABLE SCHOLARS IN SHARE ROW EXCLUSIVE MODE WAIT 5');
    type GoogleRow={ID:string;EMAIL:string;PASSWORD_HASH:string|null;GOOGLE_AUTH_SUB:string|null};
    const rows=(await connection.execute<GoogleRow>(
     'SELECT TO_CHAR(SCHOLAR_ID) AS ID, EMAIL, PASSWORD_HASH, GOOGLE_AUTH_SUB FROM SCHOLARS WHERE GOOGLE_AUTH_SUB=:sub OR LOWER(EMAIL)=:email FETCH FIRST 3 ROWS ONLY',
     {sub:identity.sub,email:identity.email},{outFormat:OUT_FORMAT_OBJECT})).rows??[];
    if(rows.length>1)throw duplicate();
    if(rows.length===1){
     const row=rows[0];
     if(row.EMAIL?.toLowerCase()!==identity.email || !row.PASSWORD_HASH || (row.GOOGLE_AUTH_SUB && row.GOOGLE_AUTH_SUB!==identity.sub))throw duplicate();
     if(!row.GOOGLE_AUTH_SUB){
      // Google has verified authoritative email ownership. Rotate any unverified legacy password
      // so a prior registrant cannot retain access; the verified owner may reset it by email.
      const linked=await connection.execute('UPDATE SCHOLARS SET GOOGLE_AUTH_SUB=:sub, PASSWORD_HASH=:hash WHERE SCHOLAR_ID=TO_NUMBER(:id) AND GOOGLE_AUTH_SUB IS NULL AND PASSWORD_HASH=:previousHash',{sub:identity.sub,hash:newHash,id:row.ID,previousHash:row.PASSWORD_HASH},{autoCommit:false});
      if(linked.rowsAffected!==1)throw unavailable();
     }
     return {id:'scholar:'+row.ID,created:false};
    }
    await connection.execute('INSERT INTO SCHOLARS (SCHOLAR_NAME, EMAIL, PASSWORD_HASH, GOOGLE_AUTH_SUB) VALUES (:name,:email,:hash,:sub)',{name:identity.name,email:identity.email,hash:newHash,sub:identity.sub},{autoCommit:false});
    const inserted=(await connection.execute<{ID:string}>('SELECT TO_CHAR(SCHOLAR_ID) AS ID FROM SCHOLARS WHERE GOOGLE_AUTH_SUB=:sub',{sub:identity.sub},{outFormat:OUT_FORMAT_OBJECT})).rows??[];
    if(inserted.length!==1)throw unavailable();
    return {id:'scholar:'+inserted[0].ID,created:true};
   });
   const account=await this.bySubject(result.id);
   if(!account?.passwordHash || account.email.toLowerCase()!==identity.email)throw unavailable();
   return {account,created:result.created};
  }catch(error){if(error instanceof RpcException)throw error;if(isUniqueViolation(error))throw duplicate();throw unavailable();}
 }
 async resetScholarPassword(subject:string, email:string, previousHash:string, passwordHash:string) {
  const match=/^scholar:([1-9][0-9]{0,37})$/.exec(subject);
  if(!match) return false;
  return this.accountTransaction(match[1], async connection => {
   const result=await connection.execute(
    'UPDATE SCHOLARS SET PASSWORD_HASH=:passwordHash WHERE SCHOLAR_ID=TO_NUMBER(:owner) AND LOWER(EMAIL)=:email AND PASSWORD_HASH=:previousHash',
    {owner:match[1], email, previousHash, passwordHash}, {autoCommit:false}
   );
   return result.rowsAffected === 1;
  });
 }
 async preferences(owner: string) {
  type Row = { KIND: PreferenceKind; ID: string; ADDED_AT: Date | null; GOOGLE_SCHOLAR_ID?: string | null; SCHOLAR_PROFILE_URL?: string | null };
  const buckets: Record<PreferenceKind, { id: string; addedAt: string | null; googleScholarId?: string | null }[]> = { interests: [], researchers: [], publications: [] };
  try {
   const rows = await queryWithScholarIdentity<Row>(this.oracle, hasColumn => `SELECT 'interests' AS KIND, TO_CHAR(RESEARCH_AREA_ID) AS ID, CAST(NULL AS TIMESTAMP) AS ADDED_AT, CAST(NULL AS VARCHAR2(255)) AS GOOGLE_SCHOLAR_ID, CAST(NULL AS VARCHAR2(2000)) AS SCHOLAR_PROFILE_URL
     FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID = TO_NUMBER(:owner)
     UNION ALL SELECT 'researchers', TO_CHAR(f.FAVOURITE_SCHOLAR_ID), f.FAVOURITED_AT, ${scholarIdProjection(hasColumn, 's')}, s.SCHOLAR_PROFILE_URL
     FROM FAVOURITE_SCHOLARS f LEFT JOIN SCHOLARS s ON s.SCHOLAR_ID=f.FAVOURITE_SCHOLAR_ID
     WHERE f.SCHOLAR_ID = TO_NUMBER(:owner)
     UNION ALL SELECT 'publications', TO_CHAR(PUBLICATION_ID), FAVOURITED_AT, CAST(NULL AS VARCHAR2(255)), CAST(NULL AS VARCHAR2(2000))
     FROM FAVOURITE_PUBLICATIONS WHERE SCHOLAR_ID = TO_NUMBER(:owner)
     ORDER BY ADDED_AT DESC NULLS LAST, ID`, { owner });
   for (const row of rows) buckets[row.KIND].push({ id: row.ID, addedAt: row.ADDED_AT?.toISOString() ?? null,
     ...(row.KIND==='researchers' ? scholarImageIdentity(row.GOOGLE_SCHOLAR_ID, row.SCHOLAR_PROFILE_URL) : {}) });
   return buckets;
  } catch {
   throw unavailable();
  }
 }
 async changePreference(owner: string, kind: string, target: string, add: boolean) {
  if (!/^[1-9][0-9]{0,37}$/.test(target) || !Object.hasOwn(preferenceTargets, kind)) {
   throw new RpcException({ code: 'BAD_REQUEST', message: 'Invalid preference type or identifier' });
  }
  const { table, column, targetTable, targetId } = preferenceTargets[kind as PreferenceKind];
  const eligibility = kind === 'researchers'
   ? ' AND (t.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = t.SCHOLAR_ID))'
   : '';
  try {
   if (add) {
    const existing = await this.oracle.query(`SELECT 1 FROM ${targetTable} t WHERE t.${targetId} = TO_NUMBER(:target)${eligibility}`, { target });
    if (!existing.length) throw new RpcException({ code: 'NOT_FOUND', message: 'Record not found' });
   }
   const sql = add
    ? `INSERT INTO ${table} (SCHOLAR_ID, ${column}) SELECT TO_NUMBER(:owner), TO_NUMBER(:target) FROM DUAL
       WHERE NOT EXISTS (SELECT 1 FROM ${table} WHERE SCHOLAR_ID = TO_NUMBER(:owner) AND ${column} = TO_NUMBER(:target))`
    : `DELETE FROM ${table} WHERE SCHOLAR_ID = TO_NUMBER(:owner) AND ${column} = TO_NUMBER(:target)`;
   if (kind === 'interests') {
    await this.accountTransaction(owner, connection => connection.execute(sql, { owner, target }, { autoCommit:false }));
   } else await this.oracle.writeTransaction([{ sql, binds: { owner, target } }]);
  } catch (error) {
   if (error instanceof RpcException) throw error;
   if (!add || !isUniqueViolation(error)) throw unavailable();
  }
  return this.preferences(owner);
 }
 byEmail(kind:'scholar'|'admin',email:string){return this.lookup(kind,'email',email.trim().toLowerCase());}
 bySubject(subject:string){const match=/^(scholar|admin):([1-9][0-9]{0,37})$/.exec(subject);return match?this.lookup(match[1] as 'scholar'|'admin','id',match[2]):Promise.resolve(null);}
}
