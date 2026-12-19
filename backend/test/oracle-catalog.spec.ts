import { OracleCatalogRepository } from '../apps/academic-service/src/oracle-catalog.repository';
import { OracleService } from '../libs/database/src';
import { ConfigService } from '@nestjs/config';
import { CatalogController } from '../apps/academic-service/src/catalog.controller';
import { CatalogService } from '../apps/academic-service/src/catalog.service';

describe('Logical Design V2 Oracle academic catalog (driver mocked)',()=>{
 it('keeps legacy related requests bounded and propagates Oracle errors without fixture fallback', async () => {
  const mock = new CatalogService();
  const related = jest.spyOn(mock, 'related');
  const relatedPage = jest.fn().mockRejectedValue(new Error('Oracle unavailable'));
  const repository = { relatedPage } as unknown as OracleCatalogRepository;
  const controller = new CatalogController(mock, new ConfigService({ DATA_MODE:'oracle' }), repository);
  const request = { type:'researchers', id:'1', related:'publications' } as const;
  await expect(controller.related(request)).rejects.toThrow('Oracle unavailable');
  expect(relatedPage).toHaveBeenCalledWith({ ...request, limit:100 });
  expect(related).not.toHaveBeenCalled();
 });
 it('uses bound paging and researcher filters, maps large ids as strings, and batches area links',async()=>{
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:1}]).mockResolvedValueOnce([{ID:'9007199254740993123',NAME:'A',UNIVERSITY_ID:null,UNIVERSITY_NAME:null,H_INDEX:null,PUBLICATIONS:2,CITATIONS:null,STATUS:'BEGINNER',SOURCE_URL:null}]).mockResolvedValueOnce([{SCHOLAR_ID:'9007199254740993123',AREA_ID:'12',AREA_NAME:'AI'}]);
  const repo=new OracleCatalogRepository({query} as unknown as OracleService);
  const result=await repo.list({type:'researchers',q:'A%_',researchAreaId:'12',page:2,limit:10});
  expect(result.pagination).toEqual({page:2,limit:10,total:1,totalPages:1});
  expect(result.data[0]).toMatchObject({id:'9007199254740993123',citations:null,areaIds:['12'],areaNames:['AI']});
  expect(query).toHaveBeenCalledTimes(3);
  expect(query.mock.calls[0][0]).toContain('SCHOLAR_RESEARCH_AREAS');
  expect(query.mock.calls[0][0]).not.toContain('PASSWORD_HASH');
  expect(query.mock.calls[0][1]).toEqual({text:'%a\\%\\_%',area:'12'});
  expect(query.mock.calls[1][1]).toMatchObject({offset:10,limit:10});
 });
 it('uses the authorship relation for publication filtering and does not interpolate identifiers',async()=>{
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:0}]).mockResolvedValueOnce([]);
  const repo=new OracleCatalogRepository({query} as unknown as OracleService);
  await repo.list({type:'publications',researcherId:'123'});
  expect(query.mock.calls[0][0]).toContain('SCHOLAR_PUBLICATIONS');
  expect(query.mock.calls[0][0]).not.toContain('123');
  expect(query.mock.calls[0][1]).toMatchObject({researcher:'123'});
  await expect(repo.list({type:'publications',researcherId:'1 OR 1=1'})).rejects.toBeDefined();
 });
 it('rejects unsupported sorts and filters and sanitizes database failures',async()=>{
  const repo=new OracleCatalogRepository({query:jest.fn().mockRejectedValue(new Error('sensitive SQL'))} as unknown as OracleService);
  await expect(repo.list({type:'universities',sortBy:'hIndex'})).rejects.toBeDefined();
  await expect(repo.list({type:'universities',venue:'x'})).rejects.toThrow('Publication filter unavailable');
  await expect(repo.list({type:'universities'})).rejects.toThrow('Oracle academic data unavailable or incompatible');
 });
 it('binds publication filters and groups unknown values with their own metric bounds',async()=>{
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:0}]).mockResolvedValueOnce([]);
  const repo=new OracleCatalogRepository({query} as unknown as OracleService);
  await repo.list({type:'publications',universityIds:'7,12',venue:'A%_B',yearFrom:2020,
   yearTo:2025,includeUnknownYear:'true',citationsMin:5,includeUnknownCitations:'true',hasCitations:'true'});
  const [sql,binds]=query.mock.calls[0];
  expect(sql).toContain('sr.HEI_ID IN (TO_NUMBER(:uni0), TO_NUMBER(:uni1))');
  expect(sql).toContain('p.CITATION_COUNT > 0');
  expect(sql).toContain('((p.PUBLICATION_YEAR >= :YEARMin AND p.PUBLICATION_YEAR <= :YEARMax) OR p.PUBLICATION_YEAR IS NULL)');
  expect(binds).toEqual({uni0:'7',uni1:'12',venue:'%a\\%\\_b%',YEARMin:2020,YEARMax:2025,CITATIONSMin:5});
 });
 it('handles novice labels without embedding user-supplied statuses in SQL',async()=>{
  const query=jest.fn().mockResolvedValueOnce([{TOTAL:0}]).mockResolvedValueOnce([]);
  const repo=new OracleCatalogRepository({query} as unknown as OracleService);
  await repo.list({type:'researchers',statuses:'Novice,Senior'});
  expect(query.mock.calls[0][0]).toContain("WHEN 'BEGINNER' THEN 'NOVICE'");
  expect(query.mock.calls[0][1]).toEqual({status0:'NOVICE',status1:'SENIOR'});
  await expect(repo.list({type:'researchers',statuses:'constructor'})).rejects.toThrow('Invalid status');
  expect(query).toHaveBeenCalledTimes(2);
 });
});
