import { Injectable, Logger } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { OracleService, queryWithScholarIdentity, ScholarIdentityQuery, scholarIdProjection } from '@app/database';
import { AreaActivityQuery, AreaSeriesQuery, ComparisonRequest, MetricRequest, RankingRequest, scholarImageIdentity } from '@app/contracts';
type Row=Record<string,number|null>;
type NamedRow = { ID: string; NAME: string; GOOGLE_SCHOLAR_ID?: string | null; SCHOLAR_PROFILE_URL?: string | null; CITATIONS: number | null; H_INDEX: number | null; PUBLICATIONS: number | null };
const eligible = '(s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID))';
const universityOutput = 'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS s ON s.SCHOLAR_ID = sp.SCHOLAR_ID WHERE s.HEI_ID = h.HEI_ID AND sp.PUBLICATION_ID = p.PUBLICATION_ID)';
const unavailable = () => new RpcException({ code: 'UNAVAILABLE', message: 'Oracle analytics unavailable or incompatible' });
function numericId(value: string) {
 if (!/^[1-9][0-9]{0,37}$/.test(value)) throw new RpcException({ code:'BAD_REQUEST', message:'Invalid Oracle identifier' });
 return value;
}
@Injectable()
export class OracleAnalyticsRepository {
 private readonly logger=new Logger(OracleAnalyticsRepository.name);
 constructor(private readonly oracle:OracleService){}
 available() { return this.oracle.ping(); }
 private async query<T = Row>(sql: ScholarIdentityQuery, binds: Record<string, string | number> = {}) {
  try { return await queryWithScholarIdentity<T>(this.oracle, sql, binds); } catch { throw unavailable(); }
 }
 private count(value:number|null|undefined){if(typeof value!=='number'||!Number.isSafeInteger(value)||value<0)throw new RpcException({code:'UNAVAILABLE',message:'Analytics value outside supported range'});return value;}
 private async years(){const rows=await this.query('SELECT PUBLICATION_YEAR AS YEAR, COUNT(*) AS COUNT FROM PUBLICATIONS WHERE PUBLICATION_YEAR IS NOT NULL GROUP BY PUBLICATION_YEAR ORDER BY PUBLICATION_YEAR');return rows.map(row=>({year:this.count(row.YEAR),count:this.count(row.COUNT)}));}
 async dashboard(){
  const rows=await this.query('SELECT (SELECT COUNT(*) FROM SCHOLARS s WHERE s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID)) AS RESEARCHERS, (SELECT COUNT(*) FROM PUBLICATIONS) AS PUBLICATIONS, (SELECT COUNT(*) FROM HEIS) AS UNIVERSITIES, (SELECT COUNT(*) FROM RESEARCH_AREAS) AS RESEARCH_AREAS, (SELECT SUM(CITATION_COUNT) FROM PUBLICATIONS) AS CITATIONS, (SELECT COUNT(CITATION_COUNT) FROM PUBLICATIONS) AS KNOWN_CITATIONS, (SELECT COUNT(*) FROM PUBLICATIONS WHERE CITATION_COUNT IS NULL) AS UNKNOWN_CITATIONS, (SELECT COUNT(*) FROM PUBLICATIONS WHERE PUBLICATION_YEAR IS NULL) AS UNKNOWN_YEAR FROM DUAL');
  const row=rows[0];if(!row)throw new RpcException({code:'UNAVAILABLE',message:'Analytics unavailable'});
  return {source:'oracle',scope:'database dataset; publication citation totals and scholar profile eligibility',researchers:this.count(row.RESEARCHERS),publications:this.count(row.PUBLICATIONS),universities:this.count(row.UNIVERSITIES),researchAreas:this.count(row.RESEARCH_AREAS),citations:{knownTotal:row.CITATIONS==null?null:this.count(row.CITATIONS),knownCount:this.count(row.KNOWN_CITATIONS),unknownCount:this.count(row.UNKNOWN_CITATIONS)},publicationsByYear:await this.years(),unknownPublicationYear:this.count(row.UNKNOWN_YEAR)};
 }
 async trends(){const rows=await this.query('SELECT COUNT(*) AS UNKNOWN_YEAR FROM PUBLICATIONS WHERE PUBLICATION_YEAR IS NULL');return {source:'oracle',scope:'recorded publication years only',publicationsByYear:await this.years(),unknownYear:this.count(rows[0]?.UNKNOWN_YEAR),historicalCitationSeries:null};}
 async metrics(request: MetricRequest) {
  const id = numericId(request.id);
  const scholar = request.type === 'researchers';
  const definition: ScholarIdentityQuery = scholar
   ? hasColumn => `SELECT TO_CHAR(s.SCHOLAR_ID) AS ID, s.SCHOLAR_NAME AS NAME, ${scholarIdProjection(hasColumn, 's')}, s.SCHOLAR_PROFILE_URL, s.CITATION_COUNT AS CITATIONS,
      s.H_INDEX AS H_INDEX, s.PUBLICATION_COUNT AS PUBLICATIONS FROM SCHOLARS s
      WHERE s.SCHOLAR_ID = TO_NUMBER(:id) AND ${eligible}`
   : 'SELECT TO_CHAR(HEI_ID) AS ID, HEI_NAME AS NAME FROM HEIS WHERE HEI_ID = TO_NUMBER(:id)';
  const [entity] = await this.query<NamedRow>(definition, { id });
  if (!entity) throw new RpcException({ code:'NOT_FOUND', message:'Record not found' });
  const related = scholar
   ? 'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sp.SCHOLAR_ID = TO_NUMBER(:id))'
   : 'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS s ON s.SCHOLAR_ID = sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND s.HEI_ID = TO_NUMBER(:id))';
  const [coverage] = await this.query(`SELECT COUNT(*) AS PUBLICATIONS, SUM(p.CITATION_COUNT) AS CITATIONS,
    COUNT(p.CITATION_COUNT) AS KNOWN FROM PUBLICATIONS p WHERE ${related}`, { id });
  const years = await this.query(`SELECT p.PUBLICATION_YEAR AS YEAR, COUNT(*) AS COUNT FROM PUBLICATIONS p
    WHERE p.PUBLICATION_YEAR IS NOT NULL AND ${related} GROUP BY p.PUBLICATION_YEAR ORDER BY p.PUBLICATION_YEAR`, { id });
  const count = this.count(coverage.PUBLICATIONS);
  const known = this.count(coverage.KNOWN);
  const researchers = scholar ? null : this.count((await this.query(`SELECT COUNT(*) AS TOTAL FROM SCHOLARS s
   WHERE s.HEI_ID = TO_NUMBER(:id)`, { id }))[0]?.TOTAL);
  const averageScholarHIndex = scholar ? null : (await this.query('SELECT AVG(H_INDEX) AS AVERAGE_H_INDEX FROM SCHOLARS WHERE HEI_ID=TO_NUMBER(:id)', {id}))[0]?.AVERAGE_H_INDEX ?? null;
  return {
   averageScholarHIndex,
   source: 'oracle', scope: 'database dataset; coauthored publications count once per entity',
   entity: { id: entity.ID, name: entity.NAME, ...(scholar ? scholarImageIdentity(entity.GOOGLE_SCHOLAR_ID, entity.SCHOLAR_PROFILE_URL) : {}) },
   recordedResearcherMetrics: scholar ? { citations: entity.CITATIONS, hIndex: entity.H_INDEX, publications: entity.PUBLICATIONS } : null,
   collectedResearcherCount: researchers, uniquePublicationCount: count,
   publicationCitations: { knownTotal: coverage.CITATIONS == null ? null : this.count(coverage.CITATIONS), knownCount: known, unknownCount: count - known },
   publicationsByYear: years.map(row => ({ year: this.count(row.YEAR), count: this.count(row.COUNT) })),
  };
 }
 async compare(request: ComparisonRequest) {
  const ids = request.ids.split(',');
  if (new Set(ids).size !== ids.length) throw new RpcException({ code:'BAD_REQUEST', message:'Duplicate IDs' });
  return { source: 'oracle', scope: 'database dataset', items: await Promise.all(ids.map(id => this.metrics({ type:request.type, id }))) };
 }
 async ranking(request: RankingRequest) {
  const scholar = request.type === 'researchers';
  const metric = request.metric ?? (scholar ? 'citations' : 'publications');
  const scholarMetrics = { citations:'s.CITATION_COUNT', hIndex:'s.H_INDEX', publications:'s.PUBLICATION_COUNT' };
  const area = request.researchAreaId;
  const affiliation = request.universityId;
  if (scholar ? !Object.hasOwn(scholarMetrics, metric) : !['publications','citations','researchers'].includes(metric) || !!affiliation) {
   throw new RpcException({ code:'BAD_REQUEST', message:'Ranking metric or filter unavailable' });
  }
  if (area && !(scholar && metric === 'hIndex')) return this.liveAreaRanking(request, metric);
  const binds: Record<string, string | number> = {};
  if (area) binds.area = numericId(area);
  if (affiliation) binds.affiliation = numericId(affiliation);
  const membership = area ? ' AND EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS r WHERE r.SCHOLAR_ID = s.SCHOLAR_ID AND r.RESEARCH_AREA_ID = TO_NUMBER(:area))' : '';
  const universityMembers = `FROM SCHOLARS s WHERE s.HEI_ID = h.HEI_ID${membership}`;
  const universityMetrics = {
   publications: `(SELECT COUNT(*) FROM PUBLICATIONS p WHERE ${universityOutput})`,
   citations: `(SELECT SUM(p.CITATION_COUNT) FROM PUBLICATIONS p WHERE ${universityOutput})`,
   researchers: `(SELECT COUNT(*) ${universityMembers})`,
  };
  const value = scholar ? scholarMetrics[metric as keyof typeof scholarMetrics] : universityMetrics[metric as keyof typeof universityMetrics];
  const id = scholar ? 's.SCHOLAR_ID' : 'h.HEI_ID';
  const name = scholar ? 's.SCHOLAR_NAME' : 'h.HEI_NAME';
  const from = scholar
   ? `FROM SCHOLARS s WHERE ${eligible}${membership}${affiliation ? ' AND s.HEI_ID = TO_NUMBER(:affiliation)' : ''}`
   : `FROM HEIS h${area ? ` WHERE EXISTS (SELECT 1 ${universityMembers})` : ''}`;
  const [totalRow] = await this.query(`SELECT COUNT(*) AS TOTAL ${from}`, binds);
  const total = this.count(totalRow.TOTAL);
  const page = request.page ?? 1, limit = request.limit ?? 20;
  const selectRanking = (hasColumn: boolean) =>
   `SELECT TO_CHAR(ENTITY_ID) AS ID, ENTITY_NAME AS NAME${scholar ? ', GOOGLE_SCHOLAR_ID, SCHOLAR_PROFILE_URL' : ''}, METRIC_VALUE, RANK() OVER (ORDER BY METRIC_VALUE DESC NULLS LAST) AS POSITION
    FROM (SELECT ${id} AS ENTITY_ID, ${name} AS ENTITY_NAME${scholar ? `, ${scholarIdProjection(hasColumn, 's')}, s.SCHOLAR_PROFILE_URL` : ''}, ${value} AS METRIC_VALUE ${from})
    ORDER BY METRIC_VALUE DESC NULLS LAST, ENTITY_ID OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`;
  const rows = await this.query<{ ID:string; NAME:string; GOOGLE_SCHOLAR_ID?:string | null; SCHOLAR_PROFILE_URL?:string | null; METRIC_VALUE:number|null; POSITION:number }>(
   scholar ? selectRanking : selectRanking(false),
   { ...binds, offset:(page - 1) * limit, limit },
  );
  return { source:'oracle', scope:area ? 'area membership filter; overall h-index' : 'database dataset', metric, tieMethod:'competition',
   data: rows.map(row => ({ entity:{id:row.ID,name:row.NAME,...(scholar ? scholarImageIdentity(row.GOOGLE_SCHOLAR_ID, row.SCHOLAR_PROFILE_URL) : {})}, value:row.METRIC_VALUE, rank:row.METRIC_VALUE === null ? null : this.count(row.POSITION) })),
   pagination:{page,limit,total,totalPages:Math.ceil(total / limit)},
  };
 }
 // All live area analytics use the same classification FK as the publication catalogue.
 async areaActivity(request: AreaActivityQuery) {
  const yearTo = request.yearTo ?? new Date().getFullYear();
  const yearFrom = request.yearFrom ?? yearTo - 5;
  if (yearFrom < 1000 || yearTo > 2100 || yearTo < yearFrom || yearTo - yearFrom > 5)
   throw new RpcException({code:'BAD_REQUEST',message:'Choose a year interval of at most five years'});
  const binds:Record<string,string|number>={yearFrom,yearTo};
  const areaFilter=request.researchAreaId?' AND p.RESEARCH_AREA_ID=TO_NUMBER(:area)':'';
  if(request.researchAreaId) binds.area=numericId(request.researchAreaId);
  const rows=await this.query<{ID:string;NAME:string;YEAR:number;COUNT:number}>(
   `SELECT TO_CHAR(a.RESEARCH_AREA_ID) AS ID,a.AREA_NAME AS NAME,p.PUBLICATION_YEAR AS YEAR,COUNT(DISTINCT p.PUBLICATION_ID) AS COUNT
     FROM PUBLICATIONS p JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID=p.RESEARCH_AREA_ID
     WHERE p.PUBLICATION_YEAR BETWEEN :yearFrom AND :yearTo${areaFilter}
     GROUP BY a.RESEARCH_AREA_ID,a.AREA_NAME,p.PUBLICATION_YEAR ORDER BY a.RESEARCH_AREA_ID,p.PUBLICATION_YEAR`,binds);
  const data=new Map<string,{id:string;name:string;count:number;years:{year:number;count:number}[]}>();
  for(const row of rows){let item=data.get(row.ID);if(!item){item={id:row.ID,name:row.NAME,count:0,years:[]};data.set(row.ID,item);}
   const count=this.count(row.COUNT);item.count+=count;item.years.push({year:this.count(row.YEAR),count});}
  return {source:'oracle',yearFrom,yearTo,data:[...data.values()].sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name)||a.id.localeCompare(b.id))};
 }
 async researchFocus(request: MetricRequest) {
  const id=numericId(request.id);
  const related=request.type==='researchers'
   ?'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID=p.PUBLICATION_ID AND sp.SCHOLAR_ID=TO_NUMBER(:id))'
   :'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS s ON s.SCHOLAR_ID=sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID=p.PUBLICATION_ID AND s.HEI_ID=TO_NUMBER(:id))';
  const rows=await this.query<{ID:string;NAME:string;YEAR:number;COUNT:number}>(
   `SELECT TO_CHAR(a.RESEARCH_AREA_ID) AS ID,a.AREA_NAME AS NAME,p.PUBLICATION_YEAR AS YEAR,COUNT(DISTINCT p.PUBLICATION_ID) AS COUNT
     FROM PUBLICATIONS p JOIN RESEARCH_AREAS a ON a.RESEARCH_AREA_ID=p.RESEARCH_AREA_ID
     WHERE p.PUBLICATION_YEAR IS NOT NULL AND p.PUBLICATION_YEAR<=EXTRACT(YEAR FROM SYSDATE) AND ${related}
     GROUP BY a.RESEARCH_AREA_ID,a.AREA_NAME,p.PUBLICATION_YEAR ORDER BY p.PUBLICATION_YEAR DESC,COUNT(DISTINCT p.PUBLICATION_ID) DESC,a.AREA_NAME,a.RESEARCH_AREA_ID`,{id});
  const data=rows.map(r=>({id:r.ID,name:r.NAME,year:this.count(r.YEAR),count:this.count(r.COUNT)}));
  if(request.type!=='researchers')return {source:'oracle',latestYear:data[0]?.year??null,data};
  // Independent panels must not prevent the core research focus from loading.
  const [citation,relatedScholars]=await Promise.allSettled([this.citationByPublicationYear(id),this.relatedClassifiedScholars(id)]);
  if(citation.status==='rejected')this.logger.warn('Scholar citation-year query unavailable; catalog fallback may be used.');
  if(relatedScholars.status==='rejected')this.logger.warn('Scholar shared-area query unavailable; catalog fallback may be used.');
  return {source:'oracle',insightsVersion:2,latestYear:data[0]?.year??null,data,
   citationsByPublicationYear:citation.status==='fulfilled'?citation.value:null,
   relatedScholars:relatedScholars.status==='fulfilled'?relatedScholars.value:null};

 }
 private async citationByPublicationYear(id:string){
  const rows=await this.query<{YEAR:number;CITATIONS:number|null;PAPERS:number;KNOWN:number}>(`
   SELECT p.PUBLICATION_YEAR AS YEAR,SUM(p.CITATION_COUNT) AS CITATIONS,COUNT(*) AS PAPERS,COUNT(p.CITATION_COUNT) AS KNOWN
   FROM PUBLICATIONS p WHERE p.PUBLICATION_YEAR IS NOT NULL AND p.PUBLICATION_YEAR<=EXTRACT(YEAR FROM SYSDATE)
   AND EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID=p.PUBLICATION_ID AND sp.SCHOLAR_ID=TO_NUMBER(:id))
   GROUP BY p.PUBLICATION_YEAR ORDER BY p.PUBLICATION_YEAR`,{id});
  return rows.map(r=>({year:this.count(r.YEAR),value:r.CITATIONS==null?null:this.count(r.CITATIONS),papers:this.count(r.PAPERS),known:this.count(r.KNOWN)}));
 }
 private async relatedClassifiedScholars(id:string){
  const sql=(hasColumn:boolean)=>`SELECT TO_CHAR(s.SCHOLAR_ID) AS ID,s.SCHOLAR_NAME AS NAME,h.HEI_NAME AS UNIVERSITY_NAME,
   ${scholarIdProjection(hasColumn,'s')},s.SCHOLAR_PROFILE_URL,m.SHARED_AREAS,m.MATCHED_PAPERS
   FROM (SELECT sp.SCHOLAR_ID,COUNT(DISTINCT p.RESEARCH_AREA_ID) AS SHARED_AREAS,COUNT(DISTINCT p.PUBLICATION_ID) AS MATCHED_PAPERS
   FROM SCHOLAR_PUBLICATIONS sp JOIN PUBLICATIONS p ON p.PUBLICATION_ID=sp.PUBLICATION_ID
   WHERE sp.SCHOLAR_ID<>TO_NUMBER(:id) AND p.RESEARCH_AREA_ID IN (
      SELECT DISTINCT own.RESEARCH_AREA_ID FROM PUBLICATIONS own JOIN SCHOLAR_PUBLICATIONS osp ON osp.PUBLICATION_ID=own.PUBLICATION_ID
      WHERE osp.SCHOLAR_ID=TO_NUMBER(:id) AND own.RESEARCH_AREA_ID IS NOT NULL)
   GROUP BY sp.SCHOLAR_ID) m JOIN SCHOLARS s ON s.SCHOLAR_ID=m.SCHOLAR_ID LEFT JOIN HEIS h ON h.HEI_ID=s.HEI_ID
   ORDER BY m.SHARED_AREAS DESC,m.MATCHED_PAPERS DESC,s.SCHOLAR_ID FETCH FIRST 5 ROWS ONLY`;
  const rows=await this.query<{ID:string;NAME:string;UNIVERSITY_NAME:string|null;GOOGLE_SCHOLAR_ID?:string|null;SCHOLAR_PROFILE_URL?:string|null;SHARED_AREAS:number;MATCHED_PAPERS:number}>(sql,{id});
  return rows.map(r=>({id:r.ID,name:r.NAME,universityName:r.UNIVERSITY_NAME,sharedAreas:this.count(r.SHARED_AREAS),matchedPublications:this.count(r.MATCHED_PAPERS),...scholarImageIdentity(r.GOOGLE_SCHOLAR_ID,r.SCHOLAR_PROFILE_URL)}));
 }
 private async liveAreaRanking(request:RankingRequest,metric:string){
  const scholar=request.type==='researchers',area=numericId(request.researchAreaId!);
  const binds:Record<string,string|number>={area};
  if(request.universityId)binds.affiliation=numericId(request.universityId);
  // Group unique papers per scholar/HEI before summing citations; coauthorship does not multiply HEI totals.
  const owner=scholar?'s.SCHOLAR_ID':'s.HEI_ID';
  const stats=`(SELECT ENTITY_ID,COUNT(*) AS PUBLICATIONS,SUM(CITATION_COUNT) AS CITATIONS FROM (
    SELECT DISTINCT ${owner} AS ENTITY_ID,p.PUBLICATION_ID,p.CITATION_COUNT
    FROM PUBLICATIONS p JOIN SCHOLAR_PUBLICATIONS sp ON sp.PUBLICATION_ID=p.PUBLICATION_ID
    JOIN SCHOLARS s ON s.SCHOLAR_ID=sp.SCHOLAR_ID
    WHERE p.RESEARCH_AREA_ID=TO_NUMBER(:area) AND ${owner} IS NOT NULL${request.universityId?' AND s.HEI_ID=TO_NUMBER(:affiliation)':''}
   ) GROUP BY ENTITY_ID)`;
  const metricValue=metric==='citations'?'m.CITATIONS':metric==='researchers'
   ?'(SELECT COUNT(DISTINCT sc.SCHOLAR_ID) FROM SCHOLARS sc JOIN SCHOLAR_PUBLICATIONS sp ON sp.SCHOLAR_ID=sc.SCHOLAR_ID JOIN PUBLICATIONS p ON p.PUBLICATION_ID=sp.PUBLICATION_ID WHERE sc.HEI_ID=m.ENTITY_ID AND p.RESEARCH_AREA_ID=TO_NUMBER(:area))':'m.PUBLICATIONS';
  const page=request.page??1,limit=request.limit??20;
  const [totalRow]=await this.query(`SELECT COUNT(*) AS TOTAL FROM ${stats}`,binds);
  const total=this.count(totalRow.TOTAL);
  const sql=(hasColumn:boolean)=>`SELECT TO_CHAR(ENTITY_ID) AS ID,ENTITY_NAME AS NAME${scholar?', GOOGLE_SCHOLAR_ID, SCHOLAR_PROFILE_URL':''},METRIC_VALUE,RANK() OVER (ORDER BY METRIC_VALUE DESC NULLS LAST) AS POSITION FROM (
   SELECT m.ENTITY_ID,${scholar?'s.SCHOLAR_NAME':'h.HEI_NAME'} AS ENTITY_NAME,${metricValue} AS METRIC_VALUE${scholar?`, ${scholarIdProjection(hasColumn,'s')},s.SCHOLAR_PROFILE_URL`:''}
   FROM ${stats} m ${scholar?'JOIN SCHOLARS s ON s.SCHOLAR_ID=m.ENTITY_ID':'JOIN HEIS h ON h.HEI_ID=m.ENTITY_ID'})
   ORDER BY METRIC_VALUE DESC NULLS LAST,ENTITY_ID OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`;
  const rows=await this.query<{ID:string;NAME:string;GOOGLE_SCHOLAR_ID?:string|null;SCHOLAR_PROFILE_URL?:string|null;METRIC_VALUE:number|null;POSITION:number}>(scholar?sql:sql(false),{...binds,offset:(page-1)*limit,limit});
  return {source:'oracle',scope:'classified papers in selected research area',metric,tieMethod:'competition',
   data:rows.map(r=>({entity:{id:r.ID,name:r.NAME,...(scholar?scholarImageIdentity(r.GOOGLE_SCHOLAR_ID,r.SCHOLAR_PROFILE_URL):{})},value:r.METRIC_VALUE,rank:r.METRIC_VALUE===null?null:this.count(r.POSITION)})),
   pagination:{page,limit,total,totalPages:Math.ceil(total/limit)}};
 }
 async areaSeries(kind: 'trends' | 'rankings', request: AreaSeriesQuery) {
  const area = numericId(request.researchAreaId);
  const page = request.page ?? 1, limit = request.limit ?? 20;
  const [record] = await this.query<{ NAME: string }>(
   'SELECT AREA_NAME AS NAME FROM RESEARCH_AREAS WHERE RESEARCH_AREA_ID = TO_NUMBER(:area)', { area },
  );
  if (!record) throw new RpcException({ code:'NOT_FOUND', message:'Research area not found' });
  const ranking = kind === 'rankings';
  const from = ranking ? 'AREA_HEIS_RANKING m JOIN HEIS h ON h.HEI_ID = m.HEI_ID' : 'RESEARCH_TREND m';
  const where = 'WHERE m.RESEARCH_AREA_ID = TO_NUMBER(:area)';
  const [countRow] = await this.query(`SELECT COUNT(*) AS TOTAL FROM ${from} ${where}`, { area });
  const total = this.count(countRow.TOTAL);
  const columns = ranking
   ? 'm.RANK_YEAR_MONTH AS PERIOD, TO_CHAR(h.HEI_ID) AS UNIVERSITY_ID, h.HEI_NAME AS UNIVERSITY_NAME, m.RANK_POSITION AS POSITION, m.INFLUENCE_SCORE AS INFLUENCE'
   : 'm.TREND_YEAR_MONTH AS PERIOD, m.PUBLICATION_COUNT AS PUBLICATIONS, m.GROWTH_RATE AS GROWTH';
  const sort = ranking ? 'm.RANK_YEAR_MONTH DESC, m.RANK_POSITION ASC NULLS LAST, m.HEI_ID ASC' : 'm.TREND_YEAR_MONTH DESC';
  const rows = await this.query<Record<string, string | number | null>>(
   `SELECT ${columns}, TO_CHAR(m.LAST_CALCULATED_AT, 'YYYY-MM-DD HH24:MI:SS') AS CALCULATED
     FROM ${from} ${where} ORDER BY ${sort} OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`,
   { area,offset:(page - 1) * limit,limit },
  );
  const data = rows.map(row => ({
   period:row.PERIOD, lastCalculatedAt:row.CALCULATED,
   ...(ranking ? { universityId:row.UNIVERSITY_ID, universityName:row.UNIVERSITY_NAME, position:row.POSITION, influence:row.INFLUENCE }
    : { publications:row.PUBLICATIONS, growth:row.GROWTH }),
  }));
  return { source:'oracle',researchArea:{id:area,name:record.NAME},data,
   pagination:{page,limit,total,totalPages:Math.ceil(total / limit)} };
 }
}
