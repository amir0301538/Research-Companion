import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { OracleService, queryWithScholarIdentity, ScholarIdentityQuery, scholarIdProjection, areaScholarCount, areaUniversityCount } from '@app/database';
import { CatalogRequest, DetailRequest, EntityType, SearchQuery, scholarImageIdentity, scholarSourceUrl, publicationSource } from '@app/contracts';

type Row = Record<string, unknown>;
const definitions:Record<EntityType,{from:string; id:string; name:string; select:string; sorts:Record<string,string>}> = {
 researchers:{from:'SCHOLARS s LEFT JOIN HEIS h ON h.HEI_ID = s.HEI_ID',id:'s.SCHOLAR_ID',name:'s.SCHOLAR_NAME',select:'TO_CHAR(s.SCHOLAR_ID) AS ID, s.SCHOLAR_NAME AS NAME, TO_CHAR(s.HEI_ID) AS UNIVERSITY_ID, h.HEI_NAME AS UNIVERSITY_NAME, s.H_INDEX AS H_INDEX, s.PUBLICATION_COUNT AS PUBLICATIONS, s.CITATION_COUNT AS CITATIONS, s.STATUS AS STATUS, s.SCHOLAR_PROFILE_URL AS SOURCE_URL',sorts:{name:'s.SCHOLAR_NAME',citations:'s.CITATION_COUNT',hIndex:'s.H_INDEX',publications:'s.PUBLICATION_COUNT'}},
 publications:{from:'PUBLICATIONS p LEFT JOIN RESEARCH_AREAS pra ON pra.RESEARCH_AREA_ID = p.RESEARCH_AREA_ID',id:'p.PUBLICATION_ID',name:'p.TITLE',select:'TO_CHAR(p.PUBLICATION_ID) AS ID, p.TITLE AS TITLE, p.PUBLICATION_YEAR AS YEAR, p.CITATION_COUNT AS CITATIONS, p.VENUE AS VENUE, p.IMPACT_FACTOR AS IMPACT_FACTOR, TO_CHAR(p.RESEARCH_AREA_ID) AS AREA_ID, pra.AREA_NAME AS AREA_NAME',sorts:{name:'p.TITLE',citations:'p.CITATION_COUNT',year:'p.PUBLICATION_YEAR'}},
 universities:{from:`HEIS h LEFT JOIN (SELECT up.HEI_ID, COUNT(*) AS PUBLICATIONS, SUM(p.CITATION_COUNT) AS CITATIONS, COUNT(p.CITATION_COUNT) AS KNOWN_CITATIONS FROM (SELECT DISTINCT s.HEI_ID, sp.PUBLICATION_ID FROM SCHOLARS s JOIN SCHOLAR_PUBLICATIONS sp ON sp.SCHOLAR_ID = s.SCHOLAR_ID WHERE s.HEI_ID IS NOT NULL) up JOIN PUBLICATIONS p ON p.PUBLICATION_ID = up.PUBLICATION_ID GROUP BY up.HEI_ID) pm ON pm.HEI_ID = h.HEI_ID`,id:'h.HEI_ID',name:'h.HEI_NAME',select:`TO_CHAR(h.HEI_ID) AS ID, h.HEI_NAME AS NAME, h.SHORT_NAME AS SHORT_NAME, h.CITY AS CITY, h.LOCATION AS LOCATION, (SELECT COUNT(*) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID) AS SCHOLARS, NVL(pm.PUBLICATIONS, 0) AS PUBLICATIONS, pm.CITATIONS AS CITATIONS, NVL(pm.KNOWN_CITATIONS, 0) AS KNOWN_CITATIONS, (SELECT AVG(us.H_INDEX) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID) AS AVERAGE_SCHOLAR_H_INDEX, (SELECT TO_CHAR(us.SCHOLAR_ID) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID ORDER BY us.SCHOLAR_ID FETCH FIRST 1 ROW ONLY) AS RESEARCHER_ID, (SELECT us.SCHOLAR_NAME FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID ORDER BY us.SCHOLAR_ID FETCH FIRST 1 ROW ONLY) AS RESEARCHER_NAME`,sorts:{name:'h.HEI_NAME',scholars:'(SELECT COUNT(*) FROM SCHOLARS us WHERE us.HEI_ID=h.HEI_ID)',publications:'NVL(pm.PUBLICATIONS, 0)',citations:'pm.CITATIONS'}},
 'research-areas':{from:'RESEARCH_AREAS a',id:'a.RESEARCH_AREA_ID',name:'a.AREA_NAME',select:'TO_CHAR(a.RESEARCH_AREA_ID) AS ID, a.AREA_NAME AS NAME, a.AREA_CATEGORY AS CATEGORY, ' + areaScholarCount + ' AS SCHOLARS, (SELECT COUNT(*) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID) AS PUBLICATIONS, (SELECT SUM(parea.CITATION_COUNT) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID) AS CITATIONS, ' + areaUniversityCount + ' AS UNIVERSITIES',sorts:{name:'a.AREA_NAME',scholars:areaScholarCount,publications:'(SELECT COUNT(*) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID)'}}
};
function bad(message:string):never {throw new RpcException({code:'BAD_REQUEST',message});}
function id(value:string):string {if(!/^[1-9][0-9]{0,37}$/.test(value))return bad('Invalid Oracle identifier');return value;}
const statusNames: Record<string, string> = { Novice: 'NOVICE', Senior: 'SENIOR', Expert: 'EXPERT' };
function contains(value: string): string {
 return '%' + value.trim().toLowerCase().replace(/[\\%_]/g, '\\$&') + '%';
}
function map(type:EntityType, r:Row):Record<string,unknown> {
 const base={id:r.ID, name:r.NAME ?? r.TITLE};
 if(type==='researchers')return {...base,...scholarImageIdentity(r.GOOGLE_SCHOLAR_ID, r.SOURCE_URL),universityId:r.UNIVERSITY_ID,universityName:r.UNIVERSITY_NAME,hIndex:r.H_INDEX,publications:r.PUBLICATIONS,citations:r.CITATIONS,status:r.STATUS,sourceUrl:scholarSourceUrl(r.SOURCE_URL, r.GOOGLE_SCHOLAR_ID),areaIds:[],areaNames:[]};
 if(type==='publications')return {...base,title:r.TITLE,year:r.YEAR,citations:r.CITATIONS,venue:r.VENUE,impactFactor:r.IMPACT_FACTOR,areaId:r.AREA_ID,areaName:r.AREA_NAME ?? null,abstract:null,...publicationSource(r)};
 if(type==='universities')return {...base,shortName:r.SHORT_NAME,city:r.CITY,location:r.LOCATION,scholars:r.SCHOLARS,researchers:r.SCHOLARS,publications:r.PUBLICATIONS,citations:r.CITATIONS,knownCitationCount:r.KNOWN_CITATIONS,averageScholarHIndex:r.AVERAGE_SCHOLAR_H_INDEX,researcherId:r.RESEARCHER_ID,researcherName:r.RESEARCHER_NAME,areaIds:[],areaNames:[]};
 return {...base,category:r.CATEGORY,scholars:r.SCHOLARS,publications:r.PUBLICATIONS,universities:r.UNIVERSITIES,description:null,citations:r.CITATIONS ?? null,velocity:null,storedGrowthRate:null,growthPeriod:null};
}
/** IMPLEMENTED FROM LOGICAL DESIGN V2 — LIVE ORACLE EXECUTION PENDING. */
@Injectable()
export class OracleCatalogRepository {
 constructor(private readonly oracle:OracleService){}
 private async run<T>(sql:ScholarIdentityQuery,binds:Record<string,string|number>){try{return await queryWithScholarIdentity<T>(this.oracle,sql,binds);}catch {throw new RpcException({code:'UNAVAILABLE',message:'Oracle academic data unavailable or incompatible'});}}
 async list(q:CatalogRequest,entityId?:string,relation?:{sql:string; parent:string}){
  const d=definitions[q.type], conditions:string[]=[], binds:Record<string,string|number>={};
  // Registered accounts without a public Scholar profile or an authorship link are not discovery records.
  if(q.type==='researchers' && !q.universityId && !q.universityIds && !q.researchAreaId && !relation)conditions.push('(s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID))');
  if(relation){conditions.push(relation.sql);binds.parent=id(relation.parent);}
  if(entityId){conditions.push(`${d.id} = TO_NUMBER(:entityId)`);binds.entityId=id(entityId);}
  if(q.q){conditions.push(`LOWER(${d.name}) LIKE :text ESCAPE '\\'`);binds.text=contains(q.q);}
  const sort=d.sorts[q.sortBy||'name'];if(!sort)bad('Sort unavailable for entity');
  const area=q.researchAreaId;
  if(area){if(area==='unassigned'&&q.type==='publications')conditions.push('p.RESEARCH_AREA_ID IS NULL');else if(area==='assigned'&&q.type==='publications')conditions.push('p.RESEARCH_AREA_ID IS NOT NULL');else {binds.area=id(area);if(q.type==='publications')conditions.push('p.RESEARCH_AREA_ID = TO_NUMBER(:area)');else if(q.type==='researchers')conditions.push('EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sra WHERE sra.SCHOLAR_ID = s.SCHOLAR_ID AND sra.RESEARCH_AREA_ID = TO_NUMBER(:area))');else if(q.type==='universities')conditions.push('EXISTS (SELECT 1 FROM SCHOLARS sr JOIN SCHOLAR_RESEARCH_AREAS sra ON sra.SCHOLAR_ID = sr.SCHOLAR_ID WHERE sr.HEI_ID = h.HEI_ID AND sra.RESEARCH_AREA_ID = TO_NUMBER(:area))');else bad('Area filter unavailable');}}
  if(q.universityId){binds.university=id(q.universityId);if(q.type==='researchers')conditions.push('s.HEI_ID = TO_NUMBER(:university)');else if(q.type==='publications')conditions.push('EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sr.HEI_ID = TO_NUMBER(:university))');else bad('University filter unavailable');}
  if(q.researcherId){if(q.type!=='publications')bad('Researcher filter unavailable');binds.researcher=id(q.researcherId);conditions.push('EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sp.SCHOLAR_ID = TO_NUMBER(:researcher))');}
  if (q.universityIds) {
   if (q.type !== 'researchers' && q.type !== 'publications') bad('University filter unavailable');
   const universities = [...new Set(q.universityIds.split(','))].map((value, index) => {
    const key = `uni${index}`;
    binds[key] = id(value);
    return `TO_NUMBER(:${key})`;
   }).join(', ');
   conditions.push(q.type === 'researchers'
    ? `s.HEI_ID IN (${universities})`
    : `EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sr.HEI_ID IN (${universities}))`);
  }
  if (q.statuses) {
   if (q.type !== 'researchers') bad('Status filter unavailable');
   const statuses = [...new Set(q.statuses.split(','))].map((value, index) => {
    if (!Object.hasOwn(statusNames, value)) bad('Invalid status');
    const key = `status${index}`;
    binds[key] = statusNames[value];
    return `:${key}`;
   }).join(', ');
   conditions.push(`CASE UPPER(s.STATUS) WHEN 'BEGINNER' THEN 'NOVICE' ELSE UPPER(s.STATUS) END IN (${statuses})`);
  }
  if ((q.venue || q.includeUnknownYear) && q.type !== 'publications') bad('Publication filter unavailable');
  if (q.venue) {
   binds.venue = contains(q.venue);
   conditions.push("LOWER(p.VENUE) LIKE :venue ESCAPE '\\'");
  }
  if ((q.hasCitations || q.includeUnknownCitations) && q.type !== 'researchers' && q.type !== 'publications') {
   bad('Citation filter unavailable');
  }
  const ranges:[string,number|undefined,number|undefined,EntityType[],boolean?][]=[
   ['CITATIONS',q.citationsMin,q.citationsMax,['researchers','publications'],q.includeUnknownCitations==='true'],
   ['HINDEX',q.hIndexMin,q.hIndexMax,['researchers']],
   ['PUBLICATIONS',q.publicationsMin,q.publicationsMax,['researchers']],
   ['YEAR',q.yearFrom,q.yearTo,['publications'],q.includeUnknownYear==='true'],
  ];
  const expressions:Record<string,string>={CITATIONS:q.type==='researchers'?'s.CITATION_COUNT':'p.CITATION_COUNT',HINDEX:'s.H_INDEX',PUBLICATIONS:'s.PUBLICATION_COUNT',YEAR:'p.PUBLICATION_YEAR'};
  if (q.hasCitations === 'true') conditions.push(`${expressions.CITATIONS} > 0`);
  for (const [key, min, max, types, includeUnknown] of ranges) {
   if (min === undefined && max === undefined) continue;
   if (!types.includes(q.type) || (min !== undefined && max !== undefined && min > max)) bad('Invalid metric filter');
   const expression = expressions[key];
   const bounds: string[] = [];
   if (min !== undefined) {
    binds[key + 'Min'] = min;
    bounds.push(`${expression} >= :${key}Min`);
   }
   if (max !== undefined) {
    binds[key + 'Max'] = max;
    bounds.push(`${expression} <= :${key}Max`);
   }
   const bounded = bounds.join(' AND ');
   conditions.push(includeUnknown ? `((${bounded}) OR ${expression} IS NULL)` : bounded);
  }
  const where=conditions.length?' WHERE '+conditions.join(' AND '):'';
  const count=await this.run<Row>(`SELECT COUNT(*) AS TOTAL FROM ${d.from}${where}`,binds);
  const total=Number(count[0]?.TOTAL ?? 0);if(!Number.isSafeInteger(total))throw new RpcException({code:'UNAVAILABLE',message:'Catalog count exceeds supported range'});
  const page=q.page||1,limit=q.limit||20;
  const selectPage = (columns: string) => `SELECT ${columns} FROM ${d.from}${where} ORDER BY ${sort} ${q.sortOrder==='desc'?'DESC':'ASC'} NULLS LAST, ${d.id} ASC OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`;
  const sql: ScholarIdentityQuery = q.type === 'researchers'
   ? hasColumn => selectPage(`${d.select}, ${scholarIdProjection(hasColumn, 's')}`)
   : selectPage(d.select);
  const rows = await this.run<Row>(sql, {...binds,offset:(page-1)*limit,limit});
  const data=rows.map(r=>map(q.type,r));
  if(q.type==='publications' && data.length) { await this.attachPublicationSources(data); await this.attachPublicationScholars(data); }
  if(q.type==='research-areas' && data.length) await this.attachRecordedGrowth(data);
  if(q.type==='universities' && data.length) {
   const batch:Record<string,string|number>={}; const ids=data.map((record,i)=>{batch['u'+i]=String(record.id);return `TO_NUMBER(:u${i})`;});
   const links=await this.run<Row>(`SELECT DISTINCT TO_CHAR(sr.HEI_ID) AS UNIVERSITY_ID, TO_CHAR(a.RESEARCH_AREA_ID) AS AREA_ID, a.AREA_NAME AS AREA_NAME FROM SCHOLARS sr JOIN SCHOLAR_RESEARCH_AREAS sa ON sa.SCHOLAR_ID=sr.SCHOLAR_ID JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID=sa.RESEARCH_AREA_ID WHERE sr.HEI_ID IN (${ids.join(',')}) ORDER BY a.AREA_NAME`,batch);
   for(const record of data) {const own=links.filter(link=>link.UNIVERSITY_ID===record.id);record.areaIds=own.map(link=>link.AREA_ID);record.areaNames=own.map(link=>link.AREA_NAME);}
  }
  if(q.type==='researchers'&&data.length){const batch:Record<string,string|number>={};const placeholders=data.map((record,i)=>{batch['i'+i]=id(String(record.id));return `TO_NUMBER(:i${i})`;});const links=await this.run<Row>(`SELECT TO_CHAR(sra.SCHOLAR_ID) AS SCHOLAR_ID, TO_CHAR(a.RESEARCH_AREA_ID) AS AREA_ID, a.AREA_NAME AS AREA_NAME FROM SCHOLAR_RESEARCH_AREAS sra JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID = sra.RESEARCH_AREA_ID WHERE sra.SCHOLAR_ID IN (${placeholders.join(',')}) ORDER BY a.AREA_NAME, a.RESEARCH_AREA_ID`,batch);for(const record of data){const own=links.filter(link=>link.SCHOLAR_ID===record.id);record.areaIds=own.map(link=>link.AREA_ID);record.areaNames=own.map(link=>link.AREA_NAME);}}
  return {data,pagination:{page,limit,total,totalPages:Math.ceil(total/limit)},source:'oracle' as const};
 }

 private trendColumnsAvailable?: boolean;
 private async attachRecordedGrowth(data:Record<string,unknown>[]) {
  if(this.trendColumnsAvailable===undefined) {
   const columns=await this.run<{COLUMN_NAME:string}>("SELECT COLUMN_NAME FROM USER_TAB_COLUMNS WHERE TABLE_NAME='RESEARCH_TREND'",{});
   this.trendColumnsAvailable=['RESEARCH_AREA_ID','TREND_YEAR_MONTH','GROWTH_RATE'].every(name=>columns.some(c=>c.COLUMN_NAME===name));
  }
  if(!this.trendColumnsAvailable)return;
  const binds:Record<string,string|number>={};const ids=data.map((record,i)=>{binds['a'+i]=String(record.id);return `TO_NUMBER(:a${i})`;});
  const rows=await this.run<Row>(`SELECT TO_CHAR(RESEARCH_AREA_ID) AS ID, TREND_YEAR_MONTH AS PERIOD, GROWTH_RATE AS GROWTH FROM (SELECT RESEARCH_AREA_ID, TREND_YEAR_MONTH, GROWTH_RATE, ROW_NUMBER() OVER (PARTITION BY RESEARCH_AREA_ID ORDER BY TREND_YEAR_MONTH DESC) AS RN FROM RESEARCH_TREND WHERE RESEARCH_AREA_ID IN (${ids.join(',')})) WHERE RN=1`,binds);
  for(const record of data){const row=rows.find(r=>r.ID===record.id);record.storedGrowthRate=row?.GROWTH ?? null;record.growthPeriod=row?.PERIOD ?? null;}
 }
 private async attachPublicationScholars(data:Record<string,unknown>[]) {
  const binds:Record<string,string|number>={};
  const ids=data.map((record,i)=>{binds['ps'+i]=String(record.id);return `TO_NUMBER(:ps${i})`;});
  const rows=await this.run<Row>(`SELECT DISTINCT TO_CHAR(sp.PUBLICATION_ID) AS PUBLICATION_ID, TO_CHAR(s.SCHOLAR_ID) AS SCHOLAR_ID, s.SCHOLAR_NAME AS SCHOLAR_NAME FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS s ON s.SCHOLAR_ID=sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID IN (${ids.join(',')}) ORDER BY s.SCHOLAR_NAME, SCHOLAR_ID`,binds);
  for(const record of data){const linked=rows.filter(r=>r.PUBLICATION_ID===record.id).map(r=>({id:r.SCHOLAR_ID,name:r.SCHOLAR_NAME}));record.linkedScholars=linked;record.researcherName=linked.map(r=>r.name).join(', ')||null;}
 }
 private sourceColumns?: {table:string;column:string}[];
 private async attachPublicationSources(data:Record<string,unknown>[]) {
  if (!this.sourceColumns) this.sourceColumns = await this.run<{TABLE_NAME:string;COLUMN_NAME:string;DATA_TYPE?:string}>("SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'PUBLICATIONS' ORDER BY COLUMN_ID",{}).then(columns => {
   const allowed=['SOURCE_URL','PUBLICATION_SOURCE_URL','PUBLICATION_URL','PUBLICATION_LINK','ARTICLE_URL','PAPER_URL','PUB_URL','URL','LINK','GOOGLE_SCHOLAR_URL','GOOGLE_SCHOLAR_PUBLICATION_URL','SCHOLAR_PUBLICATION_URL','SCHOLAR_URL','PUBLISHER_URL','DOI'];
   return columns.filter(c=>allowed.includes(c.COLUMN_NAME) && !['CLOB','BLOB','NCLOB'].includes(c.DATA_TYPE || '')).map(c=>({table:c.TABLE_NAME,column:c.COLUMN_NAME}));
  });
  if (!this.sourceColumns.length) return;
  const binds:Record<string,string|number>={};const ids=data.map((r,i)=>{binds['p'+i]=String(r.id);return 'TO_NUMBER(:p'+i+')';});
  const columns=this.sourceColumns.map((c,i)=> 'p.'+c.column+' AS SOURCE_'+i);
  const rows=await this.run<Row>('SELECT TO_CHAR(p.PUBLICATION_ID) AS ID, '+columns.join(',')+' FROM PUBLICATIONS p WHERE p.PUBLICATION_ID IN ('+ids.join(',')+')',binds);
  for(const record of data) {const row=rows.find(r=>r.ID===record.id);if(!row)continue;const values:Row={};for(const [i,c] of this.sourceColumns.entries()) { const value=row['SOURCE_'+i]; if(value != null && values[c.column]==null)values[c.column]=value;}Object.assign(record,publicationSource(values));}
 }
 async detail(q:DetailRequest){const result=await this.list({type:q.type,page:1,limit:1},q.id);if(!result.data.length)throw new RpcException({code:'NOT_FOUND',message:'Record not found'});return result.data[0];}
 async relatedPage(q:{type:EntityType; id:string; related:EntityType; page?:number; limit?:number}){
  await this.detail({type:q.type,id:q.id});
  const key=`${q.type}:${q.related}`;
  const conditions:Record<string,string>={
   'researchers:publications':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sp.SCHOLAR_ID = TO_NUMBER(:parent))',
   'researchers:research-areas':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sr WHERE sr.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID AND sr.SCHOLAR_ID = TO_NUMBER(:parent))',
   'researchers:universities':'EXISTS (SELECT 1 FROM SCHOLARS sr WHERE sr.HEI_ID = h.HEI_ID AND sr.SCHOLAR_ID = TO_NUMBER(:parent))',
   'universities:researchers':'s.HEI_ID = TO_NUMBER(:parent)',
   'universities:publications':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sr.HEI_ID = TO_NUMBER(:parent))',
   'universities:research-areas':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sa.SCHOLAR_ID WHERE sa.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID AND sr.HEI_ID = TO_NUMBER(:parent))',
   'research-areas:researchers':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa WHERE sa.SCHOLAR_ID = s.SCHOLAR_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:parent))',
   'research-areas:publications':'p.RESEARCH_AREA_ID = TO_NUMBER(:parent)',
   'research-areas:universities':'EXISTS (SELECT 1 FROM SCHOLARS sr JOIN SCHOLAR_RESEARCH_AREAS sa ON sa.SCHOLAR_ID = sr.SCHOLAR_ID WHERE sr.HEI_ID = h.HEI_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:parent))',
   'publications:researchers':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID AND sp.PUBLICATION_ID = TO_NUMBER(:parent))',
   'publications:research-areas':'EXISTS (SELECT 1 FROM PUBLICATIONS pub WHERE pub.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID AND pub.PUBLICATION_ID = TO_NUMBER(:parent))'
  };
  const sql=conditions[key];if(!sql)return bad('Unsupported relationship');
  return this.list({type:q.related,page:q.page,limit:q.limit},undefined,{sql,parent:q.id});
 }
 async search(q:SearchQuery){const types:EntityType[]=q.type?[q.type]:['researchers','publications','universities','research-areas'];const result=await Promise.all(types.map(type=>this.list({type,q:q.q,page:q.page,limit:q.limit})));return Object.fromEntries(types.map((type,i)=>[type,result[i]]));}
}
