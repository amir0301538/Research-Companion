import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { OracleService, queryWithScholarIdentity, ScholarIdentityQuery, scholarIdProjection, universityMetricColumns } from '@app/database';
import { RecommendationRequest, scholarImageIdentity } from '@app/contracts';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
type Row=Record<string,unknown>;
/** Logical Design V2 area-association baseline — live Oracle execution pending. */
@Injectable()
export class OracleRecommendationRepository {
 constructor(private readonly oracle:OracleService){}
 available() { return this.oracle.ping(); }
 private async query(sql:ScholarIdentityQuery,binds:Record<string,string|number>){try{return await queryWithScholarIdentity<Row>(this.oracle,sql,binds);}catch{throw new RpcException({code:'UNAVAILABLE',message:'Oracle recommendation data unavailable or incompatible'});}}
 async list(q:RecommendationRequest){
  if(!/^[1-9][0-9]{0,37}$/.test(q.researchAreaId))throw new RpcException({code:'BAD_REQUEST',message:'Invalid research area ID'});
  const binds={area:q.researchAreaId};const areas=await this.query('SELECT TO_CHAR(RESEARCH_AREA_ID) AS ID, AREA_NAME AS NAME, AREA_CATEGORY AS CATEGORY FROM RESEARCH_AREAS WHERE RESEARCH_AREA_ID = TO_NUMBER(:area)',binds);
  if(!areas.length)throw new RpcException({code:'NOT_FOUND',message:'Research area not found'});
  if (q.type === 'publications') {
   const text = await readFile(resolve('../nlp/computing-policy.json'), 'utf8')
    .catch(() => { throw new RpcException({code:'UNAVAILABLE',message:'Computing recommendation policy is unavailable'}); });
   const {areas: policy} = JSON.parse(text.replace(/^\uFEFF/, '')) as {areas:{id:string;name:string;category:string|null;scope:string;review:string}[]};
   if (!policy.some(area => area.id === q.researchAreaId && area.name === areas[0].NAME && area.category === (areas[0].CATEGORY ?? null)
    && area.scope === 'COMPUTING' && area.review === 'SCOPE_CHECKED_PROVISIONAL')) {
    return {source:'oracle',methodology:'saved-computing-area-associations',scope:'Computing research areas',
     area:{id:areas[0].ID,name:areas[0].NAME},data:[],pagination:{page:q.page || 1,limit:q.limit || 20,total:0,totalPages:0}};
   }
  }
  const definition={researchers:{table:'SCHOLARS s',id:'s.SCHOLAR_ID',name:'s.SCHOLAR_NAME',select:'TO_CHAR(s.SCHOLAR_ID) AS ID, s.SCHOLAR_NAME AS NAME, s.SCHOLAR_PROFILE_URL',where:'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa WHERE sa.SCHOLAR_ID = s.SCHOLAR_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:area)) AND (s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID))',explanation:'This researcher has an explicit association with the selected research area.'},publications:{table:'PUBLICATIONS p',id:'p.PUBLICATION_ID',name:'p.TITLE',select:'TO_CHAR(p.PUBLICATION_ID) AS ID, p.TITLE AS NAME',where:'p.RESEARCH_AREA_ID = TO_NUMBER(:area)',explanation:'This publication is assigned to the selected research area.'},universities:{table:'HEIS h',id:'h.HEI_ID',name:'h.HEI_NAME',select:`TO_CHAR(h.HEI_ID) AS ID, h.HEI_NAME AS NAME, ${universityMetricColumns}`,where:'EXISTS (SELECT 1 FROM SCHOLARS s JOIN SCHOLAR_RESEARCH_AREAS sa ON sa.SCHOLAR_ID = s.SCHOLAR_ID WHERE s.HEI_ID = h.HEI_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:area) AND (s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID)))',explanation:'This university has a researcher associated with the selected research area.'}}[q.type];
  const counts=await this.query(`SELECT COUNT(*) AS TOTAL FROM ${definition.table} WHERE ${definition.where}`,binds);const total=Number(counts[0]?.TOTAL);if(!Number.isSafeInteger(total)||total<0)throw new RpcException({code:'UNAVAILABLE',message:'Unsupported result count'});
  const page=q.page||1,limit=q.limit||20;
  const selectPage = (columns: string) => `SELECT ${columns} FROM ${definition.table} WHERE ${definition.where} ORDER BY ${definition.name} ASC, ${definition.id} ASC OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`;
  const sql: ScholarIdentityQuery = q.type === 'researchers'
   ? hasColumn => selectPage(`${definition.select}, ${scholarIdProjection(hasColumn, 's')}`)
   : selectPage(definition.select);
  const rows=await this.query(sql,{...binds,offset:(page-1)*limit,limit});
  return {source:'oracle',methodology:'provisional-area-association-v1',scope:'database associations; not validated relevance',area:{id:areas[0].ID,name:areas[0].NAME},data:rows.map(row=>({entity:{id:row.ID,name:row.NAME,...(q.type==='researchers' ? scholarImageIdentity(row.GOOGLE_SCHOLAR_ID, row.SCHOLAR_PROFILE_URL) : {}),...(q.type==='universities'?{scholars:row.SCHOLARS,publications:row.PUBLICATIONS,citations:row.CITATIONS,averageScholarHIndex:row.AVERAGE_SCHOLAR_H_INDEX}:{}),...(q.type==='publications'?{title:row.NAME,areaId:areas[0].ID,areaName:areas[0].NAME}:{})},explanation:definition.explanation})),pagination:{page,limit,total,totalPages:Math.ceil(total/limit)}};
 }
}
