import { OracleCatalogRepository } from '../apps/academic-service/src/oracle-catalog.repository';
import { OracleService, queryWithScholarIdentity, scholarIdProjection } from '../libs/database/src';
import { publicationSource, safeAcademicUrl, scholarSourceUrl } from '../libs/contracts/src';

describe('academic regression fixes (controlled driver)', () => {
 it('maps university counts independently of the linked areas and keeps unknown metrics null', async () => {
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:1}]).mockResolvedValueOnce([{ID:'9',NAME:'University',SCHOLARS:3,PUBLICATIONS:4,CITATIONS:null,AVERAGE_SCHOLAR_H_INDEX:6.5,RESEARCHER_ID:'12',RESEARCHER_NAME:'Scholar'}]).mockResolvedValueOnce([{UNIVERSITY_ID:'9',AREA_ID:'7',AREA_NAME:'Networks'}]);
  const result=await new OracleCatalogRepository({query} as unknown as OracleService).detail({type:'universities',id:'9'});
  expect(result).toMatchObject({scholars:3,publications:4,citations:null,averageScholarHIndex:6.5,researcherName:'Scholar',areaIds:['7']});
  expect(query.mock.calls[1][0]).toContain('SELECT DISTINCT s.HEI_ID, sp.PUBLICATION_ID');
  expect(query.mock.calls[1][0]).toContain('AVG(us.H_INDEX)');
  expect(query.mock.calls[1][1]).toMatchObject({entityId:'9',offset:0,limit:1});
 });
 it('uses live distinct associations rather than nullable research-area rollups', async () => {
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:1}]).mockResolvedValueOnce([{ID:'4',NAME:'AI',SCHOLARS:0,PUBLICATIONS:0,UNIVERSITIES:0}]).mockResolvedValueOnce([]);
  const result=await new OracleCatalogRepository({query} as unknown as OracleService).list({type:'research-areas',sortBy:'scholars'});
  expect(result.data[0]).toMatchObject({scholars:0,publications:0,universities:0,velocity:null});
  expect(query.mock.calls[1][0]).toContain('COUNT(DISTINCT sa.SCHOLAR_ID)');
  expect(query.mock.calls[1][0]).not.toContain('TOTAL_SCHOLARS');
 });
 it('does not hide affiliated scholars using global discovery eligibility', async () => {
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:0}]).mockResolvedValueOnce([]);
  await new OracleCatalogRepository({query} as unknown as OracleService).list({type:'researchers',universityId:'9'});
  expect(query.mock.calls[0][0]).toContain('s.HEI_ID = TO_NUMBER(:university)');
  expect(query.mock.calls[0][0]).not.toContain('s.SCHOLAR_PROFILE_URL IS NOT NULL');
 });
 it('preserves genuine zero growth from the latest stored trend without calculating a replacement', async () => {
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:1}]).mockResolvedValueOnce([{ID:'4',NAME:'AI',SCHOLARS:0,PUBLICATIONS:0,UNIVERSITIES:0}])
   .mockResolvedValueOnce(['RESEARCH_AREA_ID','TREND_YEAR_MONTH','GROWTH_RATE'].map(COLUMN_NAME=>({COLUMN_NAME})))
   .mockResolvedValueOnce([{ID:'4',PERIOD:'2026-11',GROWTH:0}]);
  const result=await new OracleCatalogRepository({query} as unknown as OracleService).list({type:'research-areas'});
  expect(result.data[0]).toMatchObject({storedGrowthRate:0,growthPeriod:'2026-11'});
  expect(query.mock.calls[3][0]).toContain('ORDER BY TREND_YEAR_MONTH DESC');
  expect(query.mock.calls[3][1]).toEqual({a0:'4'});
 });
 it('falls back when SCHOLARS has no Google Scholar ID column and preserves binding and caching', async () => {
  const query=jest.fn().mockRejectedValueOnce(new Error('ORA-00904: "S"."GOOGLE_SCHOLAR_ID": invalid identifier'))
   .mockResolvedValue([{GOOGLE_SCHOLAR_ID:null}]);
  const oracle={query} as unknown as OracleService;
  const sql=(has:boolean)=>`SELECT ${scholarIdProjection(has,'s')} FROM SCHOLARS s WHERE s.SCHOLAR_ID=:id`;
  await queryWithScholarIdentity(oracle,sql,{id:'6'});await queryWithScholarIdentity(oracle,sql,{id:'7'});
  expect(query).toHaveBeenCalledTimes(3);
  expect(query.mock.calls[1][0]).toContain('CAST(NULL AS VARCHAR2(255)) AS GOOGLE_SCHOLAR_ID');
  expect(query.mock.calls[2][1]).toEqual({id:'7'});
 });
 it('reads publication sources from verified PUBLICATIONS columns', async () => {
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:1}]).mockResolvedValueOnce([{ID:'2',TITLE:'Paper'}])
   .mockResolvedValueOnce([{TABLE_NAME:'PUBLICATIONS',COLUMN_NAME:'PUBLICATION_ID'},{TABLE_NAME:'PUBLICATIONS',COLUMN_NAME:'SOURCE_URL'},{TABLE_NAME:'PUBLICATIONS',COLUMN_NAME:'PASSWORD_HASH'}])
   .mockResolvedValueOnce([{ID:'2',SOURCE_0:'https://publisher.example/paper/2'}])
   .mockResolvedValueOnce([]);
  const result=await new OracleCatalogRepository({query} as unknown as OracleService).detail({type:'publications',id:'2'});
  expect(result.sourceUrl).toBe('https://publisher.example/paper/2');
  expect(query.mock.calls[2][0]).toContain("TABLE_NAME = 'PUBLICATIONS'");
  expect(query.mock.calls[3][0]).toContain('p.SOURCE_URL');
  expect(query.mock.calls[3][0]).not.toContain('PASSWORD_HASH');
  expect(query.mock.calls[3][0]).not.toContain('PUBLICATIONS_EXT');
  expect(query.mock.calls[4][0]).toContain('SCHOLAR_PUBLICATIONS');
 });
 it('constructs only verified Google Scholar identities and preserves stored profile URLs', () => {
  expect(scholarSourceUrl(null,'ePtc8qbpdVQC')).toBe('https://scholar.google.com/citations?user=ePtc8qbpdVQC');
  expect(scholarSourceUrl('https://scholar.google.com/citations?user=hLo8OiYAAAAJ&hl=en','ePtc8qbpdVQC')).toContain('user=hLo8OiYAAAAJ');
  expect(scholarSourceUrl(null,'6')).toBeNull();
  expect(scholarSourceUrl('https://example.test/?user=ePtc8qbpdVQC',null)).toBeNull();
 });
 it('preserves distinct source meanings and rejects unsafe URLs and invalid DOI values', () => {
  expect(publicationSource({PUBLISHER_URL:'https://publisher.example/paper/2'})).toMatchObject({sourceUrl:'https://publisher.example/paper/2',sourceLabel:'Publisher publication',googleScholarUrl:null});
  expect(publicationSource({DOI:'10.1234/paper.12'})).toMatchObject({doiUrl:'https://doi.org/10.1234/paper.12',sourceLabel:'DOI'});
  for(const value of ['javascript:alert(1)','data:text/html,unsafe','file:///C:/secret','https://u:p@example.test','https://example.test/\nunsafe',null])expect(safeAcademicUrl(value)).toBeNull();
  expect(publicationSource({DOI:'guess',SOURCE_URL:'javascript:alert(1)'}).sourceUrl).toBeNull();
 });
});
