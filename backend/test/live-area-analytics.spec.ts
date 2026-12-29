import { OracleAnalyticsRepository } from '../apps/analytics-service/src/oracle-analytics.repository';
import { OracleService } from '../libs/database/src';

const repoWith=(query:jest.Mock)=>new OracleAnalyticsRepository({query} as unknown as OracleService);
it('calculates area totals from classified publications and sorts highest first, using an inclusive custom range',async()=>{
 const query=jest.fn().mockResolvedValue([{ID:'1',NAME:'AI',YEAR:2015,COUNT:2},{ID:'2',NAME:'Networks',YEAR:2020,COUNT:3},{ID:'1',NAME:'AI',YEAR:2020,COUNT:5}]);
 const result=await repoWith(query).areaActivity({yearFrom:2015,yearTo:2020});
 expect(result.data.map(x=>[x.name,x.count])).toEqual([['AI',7],['Networks',3]]);
 expect(query.mock.calls[0][0]).toContain('p.RESEARCH_AREA_ID');
 expect(query.mock.calls[0][1]).toEqual({yearFrom:2015,yearTo:2020});
 await expect(repoWith(query).areaActivity({yearFrom:2014,yearTo:2020})).rejects.toBeDefined();
});
it('gets latest classified focus from linked papers and returns yearly counts',async()=>{
 const query=jest.fn().mockResolvedValue([{ID:'2',NAME:'Networks',YEAR:2025,COUNT:3},{ID:'1',NAME:'AI',YEAR:2024,COUNT:5}]);
 const result=await repoWith(query).researchFocus({type:'researchers',id:'7'});
 expect(result.latestYear).toBe(2025);
 expect(result.data[0]).toEqual({id:'2',name:'Networks',year:2025,count:3});
 expect(query.mock.calls[0][0]).toContain('SCHOLAR_PUBLICATIONS');
});
it('ranks HEIs using distinct classified publications with pagination and ties',async()=>{
 const query=jest.fn().mockResolvedValueOnce([{TOTAL:2}]).mockResolvedValueOnce([{ID:'7',NAME:'HEI',METRIC_VALUE:9,POSITION:1}]);
 const result=await repoWith(query).ranking({type:'universities',researchAreaId:'1',metric:'publications',page:1,limit:10});
 expect(result.data[0]).toMatchObject({value:9,rank:1});
 expect(query.mock.calls[1][0]).toContain('SELECT DISTINCT s.HEI_ID AS ENTITY_ID,p.PUBLICATION_ID');
 expect(query.mock.calls.every(([sql])=>/^\s*SELECT\b/i.test(sql))).toBe(true);
 expect(query.mock.calls[1][1]).toEqual({area:'1',offset:0,limit:10});
});
it('calculates actual citations by publication year and lists related classified scholars, excluding the subject',async()=>{
 const query=jest.fn().mockImplementation(async (sql:string,binds:any)=>{
  expect(binds).toEqual({id:'7'});
  if(sql.includes('AS SHARED_AREAS'))return [{ID:'9',NAME:'Related Scholar',UNIVERSITY_NAME:'HEI',SHARED_AREAS:2,MATCHED_PAPERS:6,GOOGLE_SCHOLAR_ID:null,SCHOLAR_PROFILE_URL:null}];
  if(sql.includes('SUM(p.CITATION_COUNT)'))return [{YEAR:2024,CITATIONS:23,PAPERS:4,KNOWN:3},{YEAR:2025,CITATIONS:null,PAPERS:1,KNOWN:0}];
  return [{ID:'1',NAME:'AI',YEAR:2025,COUNT:1}];
 });
 const result=await repoWith(query).researchFocus({type:'researchers',id:'7'});
 expect(result).toMatchObject({citationsByPublicationYear:[{year:2024,value:23,papers:4,known:3},{year:2025,value:null,papers:1,known:0}],relatedScholars:[{id:'9',name:'Related Scholar',sharedAreas:2,matchedPublications:6}]});
 const sql=query.mock.calls.find(([s])=>s.includes('AS SHARED_AREAS'))![0];
 expect(sql).toContain('sp.SCHOLAR_ID<>TO_NUMBER(:id)');
 expect(sql).toContain('COUNT(DISTINCT p.RESEARCH_AREA_ID)');
 expect(sql).toContain('COUNT(DISTINCT p.PUBLICATION_ID)');
});
it('preserves real research focus when an independent insights panel is unavailable',async()=>{
 const query=jest.fn().mockImplementation(async (sql:string)=>{
  if(sql.includes('AS SHARED_AREAS'))throw new Error('Unavailable');
  if(sql.includes('SUM(p.CITATION_COUNT)'))return [];
  return [{ID:'1',NAME:'AI',YEAR:2025,COUNT:1}];
 });
 const result=await repoWith(query).researchFocus({type:'researchers',id:'7'});
 expect(result).toMatchObject({latestYear:2025,data:[{name:'AI',count:1}],relatedScholars:null,citationsByPublicationYear:[]});
});
