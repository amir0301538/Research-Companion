import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { ComparisonRequest, Entity, MetricRequest, RankingRequest } from '@app/contracts';
import researchers from '../../../data/mock/researchers.json';
import publications from '../../../data/mock/publications.json';
import universities from '../../../data/mock/universities.json';
import areas from '../../../data/mock/researchAreas.json';
const rs:Entity[]=researchers, ps:Entity[]=publications, us:Entity[]=universities;
function bad(message:string):never {throw new RpcException({code:'BAD_REQUEST',message});}
function notFound():never {throw new RpcException({code:'NOT_FOUND',message:'Record not found'});}
function citations(records:Entity[]){const known=records.filter(p=>typeof p.citations==='number');return {knownTotal:known.length?known.reduce((sum,p)=>sum+Number(p.citations),0):null,knownCount:known.length,unknownCount:records.length-known.length};}
function years(records:Entity[]){const counts=new Map<number,number>();for(const r of records)if(typeof r.year==='number')counts.set(r.year,(counts.get(r.year)||0)+1);return [...counts].sort(([a],[b])=>a-b).map(([year,count])=>({year,count}));}
@Injectable()
export class AnalyticsService {
 dashboard(){return {source:'mock',scope:'illustrative fixture records',researchers:rs.length,publications:ps.length,universities:us.length,researchAreas:areas.length,citations:citations(ps),publicationsByYear:years(ps),unknownPublicationYear:ps.filter(p=>p.year==null).length};}
 trends(){return {source:'mock',scope:'recorded publication years only',publicationsByYear:years(ps),unknownYear:ps.filter(p=>p.year==null).length,historicalCitationSeries:null};}
 metrics(q:MetricRequest){const entity=(q.type==='researchers'?rs:us).find(x=>x.id===q.id);if(!entity)return notFound();const related=q.type==='researchers'?ps.filter(x=>x.researcherId===q.id):ps.filter(x=>x.universityId===q.id);const linked=q.type==='universities'?rs.filter(x=>x.universityId===q.id):[];return {source:'mock',scope:'illustrative fixture records',entity,recordedResearcherMetrics:q.type==='researchers'?{citations:entity.citations??null,hIndex:entity.hIndex??null,publications:entity.publications??null}:null,collectedResearcherCount:q.type==='universities'?linked.length:null,uniquePublicationCount:new Set(related.map(x=>x.id)).size,publicationCitations:citations(related),publicationsByYear:years(related)};}
 ranking(q:RankingRequest){const metric=q.metric || (q.type==='researchers'?'citations':'publications');if(q.type==='researchers' && !['citations','hIndex','publications'].includes(metric))return bad('Unsupported researcher metric');if(q.type==='universities' && !['publications','researchers','citations'].includes(metric))return bad('Unsupported university metric');if(q.type==='universities' && q.universityId)return bad('University filter unavailable');if(q.type==='universities' && q.researchAreaId && metric!=='researchers')return bad('Area-specific publication metrics unavailable');
 const data=(q.type==='researchers'?rs:us).filter(x=>!q.universityId || x.universityId===q.universityId).filter(x=>!q.researchAreaId || (q.type==='researchers'?x.areaIds?.includes(q.researchAreaId):rs.some(r=>r.universityId===x.id&&r.areaIds?.includes(q.researchAreaId || ''))));
 const entries=data.map(entity=>{let value:number|null=null;if(q.type==='researchers')value=typeof entity[metric]==='number'?Number(entity[metric]):null;else if(metric==='researchers')value=rs.filter(r=>r.universityId===entity.id && (!q.researchAreaId||r.areaIds?.includes(q.researchAreaId || ''))).length;else {const records=ps.filter(p=>p.universityId===entity.id);value=metric==='publications'?new Set(records.map(p=>p.id)).size:citations(records).knownTotal;}return {entity,value};});
 entries.sort((a,b)=>a.value===null?b.value===null?a.entity.id.localeCompare(b.entity.id):1:b.value===null?-1:b.value-a.value || a.entity.id.localeCompare(b.entity.id));let previous:number|null|undefined=undefined,rank=0;const ranked=entries.map((e,i)=>{if(e.value!==previous)rank=i+1;previous=e.value;return {...e,rank:e.value===null?null:rank};});const page=q.page||1,limit=q.limit||20;return {source:'mock',scope:q.researchAreaId?'area membership filter; researcher metrics remain global':'illustrative fixture records',metric,tieMethod:'competition',data:ranked.slice((page-1)*limit,page*limit),pagination:{page,limit,total:ranked.length,totalPages:Math.ceil(ranked.length/limit)}};
 }
 compare(q:ComparisonRequest){const ids=q.ids.split(',');if(new Set(ids).size!==ids.length)return bad('Duplicate IDs');return {source:'mock',scope:'illustrative fixture records',items:ids.map(id=>this.metrics({type:q.type,id}))};}
}

