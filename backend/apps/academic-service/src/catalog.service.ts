import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { SearchQuery, CatalogRequest, DetailRequest, Entity, EntityType, RelatedRequest } from '@app/contracts';
import researchers from '../../../data/mock/researchers.json';
import publications from '../../../data/mock/publications.json';
import universities from '../../../data/mock/universities.json';
import areas from '../../../data/mock/researchAreas.json';
export const mockData: Record<EntityType, Entity[]> = {researchers, publications, universities, 'research-areas':areas};
function bad(message:string):never { throw new RpcException({code:'BAD_REQUEST',message}); }
@Injectable()
export class CatalogService {
 private all(type:EntityType):Entity[] { return mockData[type]; }
 private validate(query:CatalogRequest) {
   if(query.yearFrom && query.yearTo && query.yearFrom>query.yearTo) bad('Invalid year range');
   if((query.yearFrom || query.yearTo || query.researcherId || query.venue || query.includeUnknownYear) && query.type !== 'publications') bad('Filter unavailable for entity');
   if(query.universityId && !['researchers','publications'].includes(query.type)) bad('Filter unavailable for entity');
   if(query.universityIds && !['researchers','publications'].includes(query.type)) bad('Filter unavailable for entity');
   if(query.researchAreaId && !['researchers','publications','universities'].includes(query.type)) bad('Filter unavailable for entity');
   if(query.statuses && query.type !== 'researchers') bad('Filter unavailable for entity');
   if((query.hIndexMin !== undefined || query.hIndexMax !== undefined || query.publicationsMin !== undefined || query.publicationsMax !== undefined) && query.type !== 'researchers') bad('Filter unavailable for entity');
   if((query.citationsMin !== undefined || query.citationsMax !== undefined || query.hasCitations || query.includeUnknownCitations) && !['researchers','publications'].includes(query.type)) bad('Filter unavailable for entity');
   for (const [min,max] of [[query.citationsMin,query.citationsMax],[query.hIndexMin,query.hIndexMax],[query.publicationsMin,query.publicationsMax]]) if(min !== undefined && max !== undefined && min > max) bad('Invalid metric range');
   if(query.statuses && query.statuses.split(',').some(s=>!['Novice','Senior','Expert'].includes(s))) bad('Invalid status');
   const allowed:Record<EntityType,string[]> = {researchers:['name','citations','hIndex','publications'], publications:['name','citations','year'],universities:['name','scholars','publications','citations'], 'research-areas':['name','publications','scholars']};
   if(query.sortBy && !allowed[query.type].includes(query.sortBy)) bad('Sort unavailable for entity');
 }
 list(query:CatalogRequest) {
  this.validate(query); const text=(query.q||'').toLowerCase().trim();
  const items=this.all(query.type).filter(r => {
    const searchable=[r.name,r.title,r.description,r.venue].filter(v=>typeof v==='string').join(' ').toLowerCase();
    const inRange=(value:unknown,min?:number,max?:number,includeUnknown=false)=>min===undefined && max===undefined ? true : typeof value==='number' ? (min===undefined || value>=min) && (max===undefined || value<=max) : includeUnknown;
    const hasYearBounds=query.yearFrom!==undefined || query.yearTo!==undefined;
    return (!text || searchable.includes(text)) && (!query.universityId || r.universityId===query.universityId) && (!query.universityIds || query.universityIds.split(',').includes(String(r.universityId))) && (!query.statuses || query.statuses.split(',').includes(String(r.status))) && (!query.researcherId || r.researcherId===query.researcherId) && (!query.researchAreaId || (query.researchAreaId==='unassigned' && query.type==='publications' ? r.areaId==null : query.researchAreaId==='assigned' && query.type==='publications' ? r.areaId!=null : r.areaId===query.researchAreaId || r.areaIds?.includes(query.researchAreaId))) && (!query.venue || String(r.venue||'').toLowerCase().includes(query.venue.toLowerCase())) && (!hasYearBounds || inRange(r.year,query.yearFrom,query.yearTo,query.includeUnknownYear==='true')) && inRange(r.citations,query.citationsMin,query.citationsMax,query.includeUnknownCitations==='true') && inRange(r.hIndex,query.hIndexMin,query.hIndexMax) && inRange(r.publications,query.publicationsMin,query.publicationsMax) && (query.hasCitations!=='true' || (typeof r.citations==='number' && r.citations>0));
  });
  const sort=query.sortBy||'name'; const dir=query.sortOrder==='desc'?-1:1;
  items.sort((a,b)=>{const x=sort==='name'?(a.name||a.title||''):a[sort];const y=sort==='name'?(b.name||b.title||''):b[sort];if(x==null && y!=null)return 1;if(y==null && x!=null)return -1; const c=typeof x==='number' && typeof y==='number'?x-y:String(x??'').localeCompare(String(y??''));return c*dir || a.id.localeCompare(b.id);});
  const page=query.page||1,limit=query.limit||20,total=items.length;
  return {data:items.slice((page-1)*limit,page*limit),pagination:{page,limit,total,totalPages:Math.ceil(total/limit)},source:'mock' as const};
 }
 detail(query:DetailRequest):Entity { const r=this.all(query.type).find(x=>x.id===query.id); if(!r) throw new RpcException({code:'NOT_FOUND',message:'Record not found'}); return r; }
 related(query:RelatedRequest):Entity[] {
  const item=this.detail(query); const other=this.all(query.related);
  if(query.type==='researchers' && query.related==='publications')return other.filter(x=>x.researcherId===item.id);
  if(query.type==='researchers' && query.related==='research-areas')return other.filter(x=>item.areaIds?.includes(x.id));
  if(query.type==='researchers' && query.related==='universities')return other.filter(x=>x.id===item.universityId);
  if(query.type==='universities' && query.related==='researchers')return other.filter(x=>x.universityId===item.id);
  if(query.type==='universities' && query.related==='publications')return other.filter(x=>x.universityId===item.id);
  if(query.type==='universities' && query.related==='research-areas') {const ids=new Set(this.all('researchers').filter(x=>x.universityId===item.id).flatMap(x=>x.areaIds||[])); return other.filter(x=>ids.has(x.id));}
  if(query.type==='research-areas' && query.related==='researchers')return other.filter(x=>x.areaIds?.includes(item.id));
  if(query.type==='research-areas' && query.related==='publications')return other.filter(x=>x.areaId===item.id);
  if(query.type==='research-areas' && query.related==='universities') {const ids=new Set(this.all('researchers').filter(x=>x.areaIds?.includes(item.id)).map(x=>x.universityId));return other.filter(x=>ids.has(x.id));}
  if(query.type==='publications' && query.related==='researchers')return other.filter(x=>x.id===item.researcherId);
  if(query.type==='publications' && query.related==='research-areas')return other.filter(x=>x.id===item.areaId);
  return bad('Unsupported relationship');
 }
 search(query:SearchQuery) {const types:EntityType[]=query.type?[query.type]:['researchers','publications','universities','research-areas'];return Object.fromEntries(types.map(type=>[type,this.list({q:query.q,page:query.page,limit:query.limit,type})]));}
}
