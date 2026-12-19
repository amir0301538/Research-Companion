import { OracleAnalyticsRepository } from '../apps/analytics-service/src/oracle-analytics.repository';
import { OracleService } from '../libs/database/src';
it('maps distinct dataset totals and known versus unknown citation data from controlled Oracle responses',async()=>{const query=jest.fn().mockResolvedValueOnce([{RESEARCHERS:1,PUBLICATIONS:2,UNIVERSITIES:1,RESEARCH_AREAS:1,CITATIONS:5,KNOWN_CITATIONS:1,UNKNOWN_CITATIONS:1,UNKNOWN_YEAR:1}]).mockResolvedValueOnce([{YEAR:2020,COUNT:1}]);const repo=new OracleAnalyticsRepository({query} as unknown as OracleService);const result=await repo.dashboard();expect(result.citations).toEqual({knownTotal:5,knownCount:1,unknownCount:1});expect(result.publicationsByYear).toEqual([{year:2020,count:1}]);expect(query.mock.calls[0][0]).toContain('SCHOLAR_PUBLICATIONS');expect(query.mock.calls[0][0]).not.toContain('SUM(s.CITATION_COUNT)');});
it('counts coauthored publication rows once and retains unknown citation totals',async()=>{
 const query=jest.fn()
  .mockResolvedValueOnce([{ID:'8',NAME:'University'}])
  .mockResolvedValueOnce([{PUBLICATIONS:2,CITATIONS:null,KNOWN:0}])
  .mockResolvedValueOnce([{YEAR:2026,COUNT:1}])
  .mockResolvedValueOnce([{TOTAL:3}]).mockResolvedValueOnce([{AVERAGE_H_INDEX:8}]);
 const repo=new OracleAnalyticsRepository({query} as unknown as OracleService);
 await expect(repo.metrics({type:'universities',id:'8'})).resolves.toMatchObject({
  uniquePublicationCount:2,collectedResearcherCount:3,averageScholarHIndex:8,publicationCitations:{knownTotal:null,knownCount:0,unknownCount:2},
 });
 expect(query.mock.calls[1][0]).toContain('FROM PUBLICATIONS p WHERE EXISTS');
 expect(query.mock.calls[1][1]).toEqual({id:'8'});
});
it('preserves global competition ranks, bound pagination and unranked nulls',async()=>{
 const query=jest.fn().mockResolvedValueOnce([{TOTAL:18}]).mockResolvedValueOnce([
  {ID:'7',NAME:'Scholar',METRIC_VALUE:null,POSITION:13},
 ]);
 const repo=new OracleAnalyticsRepository({query} as unknown as OracleService);
 await expect(repo.ranking({type:'researchers',metric:'hIndex',researchAreaId:'8',page:3,limit:6})).resolves.toMatchObject({
  data:[{rank:null,value:null}],pagination:{page:3,total:18,totalPages:3},
 });
 expect(query.mock.calls[1][0]).toContain('RANK() OVER (ORDER BY METRIC_VALUE DESC NULLS LAST)');
 expect(query.mock.calls[1][1]).toEqual({area:'8',offset:12,limit:6});
});
it('returns only recorded area rankings and preserves unavailable values', async () => {
 const query=jest.fn().mockResolvedValueOnce([{NAME:'Area'}]).mockResolvedValueOnce([{TOTAL:1}])
  .mockResolvedValueOnce([{PERIOD:'2026-11',UNIVERSITY_ID:'1',UNIVERSITY_NAME:'University',POSITION:2,INFLUENCE:null,CALCULATED:'2026-11-27 10:00:00'}]);
 const repo=new OracleAnalyticsRepository({query} as unknown as OracleService);
 await expect(repo.areaSeries('rankings',{researchAreaId:'8',page:1,limit:5})).resolves.toMatchObject({
  data:[{period:'2026-11',universityId:'1',position:2,influence:null}],pagination:{total:1,totalPages:1},
 });
 expect(query.mock.calls[2][0]).toContain('FROM AREA_HEIS_RANKING');
 expect(query.mock.calls[2][1]).toEqual({area:'8',offset:0,limit:5});
});
