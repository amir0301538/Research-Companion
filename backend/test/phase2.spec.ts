import { CatalogService, mockData } from '../apps/academic-service/src/catalog.service';
import { AnalyticsService } from '../apps/analytics-service/src/analytics.service';

describe('mock academic catalog',()=>{
 const service=new CatalogService();
 it('filters, pages and sorts deterministically',()=>{const result=service.list({type:'researchers',universityId:'hamdard',limit:1});expect(result.pagination.total).toBe(1);expect(result.data[0].id).toBe('umar-khan');});
 it('joins researchers to their existing publications and areas',()=>{expect(service.related({type:'researchers',id:'umar-khan',related:'publications'})).toHaveLength(2);expect(service.related({type:'researchers',id:'umar-khan',related:'research-areas'}).length).toBe(5);});
 it('rejects unsupported filtering and missing records',()=>{expect(()=>service.list({type:'universities',yearFrom:2020})).toThrow();expect(()=>service.detail({type:'researchers',id:'missing'})).toThrow();});
 it('filters by university membership, metric bounds and handles empty pages',()=>{expect(service.list({type:'researchers',universityIds:'hamdard,air',citationsMin:200}).pagination.total).toBe(2);expect(service.list({type:'researchers',q:'no such person'}).pagination.totalPages).toBe(0);expect(service.list({type:'researchers',page:99,limit:2}).data).toEqual([]);});
 it('sorts and pages with stable identifiers and rejects reversed ranges',()=>{const first=service.list({type:'publications',sortBy:'citations',sortOrder:'desc',limit:2,page:1});const second=service.list({type:'publications',sortBy:'citations',sortOrder:'desc',limit:2,page:2});expect(first.data[0].citations).toBe(28);expect(new Set([...first.data,...second.data].map(x=>x.id)).size).toBe(4);expect(()=>service.list({type:'researchers',citationsMin:10,citationsMax:1})).toThrow();});
 it('keeps missing years or citations only when requested',()=>{expect(service.list({type:'publications',yearFrom:2022}).pagination.total).toBe(2);expect(service.list({type:'publications',yearFrom:2022,includeUnknownYear:'true'}).pagination.total).toBe(3);});
 it('searches one selected entity type and applies pagination',()=>{const result=service.search({q:'university',type:'universities',limit:2,page:2});expect(Object.keys(result)).toEqual(['universities']);expect(result.universities.pagination).toMatchObject({total:4,page:2,limit:2});expect(result.universities.data).toHaveLength(2);});
 it('discovers records beyond the first hundred using bounded pages',()=>{const original=mockData.researchers.length;try{for(let i=0;i<105;i++)mockData.researchers.push({id:`synthetic-${String(i).padStart(3,'0')}`,name:`Synthetic ${String(i).padStart(3,'0')}`});const page=service.list({type:'researchers',q:'Synthetic',page:6,limit:20});expect(page.pagination.total).toBe(105);expect(page.data).toHaveLength(5);expect(page.data[4].id).toBe('synthetic-104');expect(service.detail({type:'researchers',id:'synthetic-104'}).id).toBe('synthetic-104');}finally{mockData.researchers.splice(original);}});
});
describe('fixture analytics',()=>{
 const service=new AnalyticsService();
 it('counts unique fixture publications and preserves missing citations',()=>{const overview=service.dashboard();expect(overview.publications).toBe(4);expect(overview.citations).toEqual({knownTotal:47,knownCount:3,unknownCount:1});expect(overview.unknownPublicationYear).toBe(1);});
 it('ranks recorded citations with competition ranking and stable pagination',()=>{const ranking=service.ranking({type:'researchers',metric:'citations',page:1,limit:1});expect(ranking.data[0].entity.id).toBe('umar-khan');expect(ranking.data[0].rank).toBe(1);expect(ranking.pagination.total).toBe(4);});
 it('compares actual linked records and rejects duplicate selections',()=>{const result=service.compare({type:'researchers',ids:'umar-khan,takreem-haider'});expect(result.items[0].uniquePublicationCount).toBe(2);expect(()=>service.compare({type:'researchers',ids:'umar-khan,umar-khan'})).toThrow();});
 it('preserves competition ties across pages',()=>{const ranked=service.ranking({type:'universities',metric:'researchers',limit:2,page:2});expect(ranked.data.map(x=>x.rank)).toEqual([1,1]);});
});
