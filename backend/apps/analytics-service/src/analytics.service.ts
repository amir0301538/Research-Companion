import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { AreaActivityQuery, ComparisonRequest, Entity, MetricRequest, RankingRequest } from '@app/contracts';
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
 areaActivity(q:AreaActivityQuery){
 const yearTo=q.yearTo??new Date().getFullYear(),yearFrom=q.yearFrom??yearTo-5;
 if(yearFrom<1000||yearTo>2100||yearTo<yearFrom||yearTo-yearFrom>5)return bad('Choose a year interval of at most five years');
 const data=areas.filter(a=>!q.researchAreaId||a.id===q.researchAreaId).map(a=>{const records=ps.filter(p=>p.areaId===a.id&&typeof p.year==='number'&&p.year>=yearFrom&&p.year<=yearTo);return {id:a.id,name:a.name,count:records.length,years:years(records)};}).filter(a=>a.count>0).sort((a,b)=>b.count-a.count);
 return {source:'mock',yearFrom,yearTo,data};
 }
 researchFocus(q:MetricRequest){
 const records=ps.filter(p=>q.type==='researchers'?p.researcherId===q.id:p.universityId===q.id);
 const data=areas.flatMap(a=>years(records.filter(p=>p.areaId===a.id&&typeof p.year==='number'&&p.year<=new Date().getFullYear())).map(y=>({id:a.id,name:a.name,...y}))).sort((a,b)=>b.year-a.year||b.count-a.count);
 if(q.type!=='researchers')return {source:'mock',latestYear:data[0]?.year??null,data};
 const ownAreas=new Set(records.map(p=>p.areaId).filter(Boolean));
 const relatedScholars=rs.filter(r=>r.id!==q.id).flatMap(r=>{const matched=ps.filter(p=>p.researcherId===r.id&&ownAreas.has(p.areaId));if(!matched.length)return [];return [{id:r.id,name:r.name,universityName:us.find(u=>u.id===r.universityId)?.name??null,sharedAreas:new Set(matched.map(p=>p.areaId)).size,matchedPublications:new Set(matched.map(p=>p.id)).size}]}).sort((a,b)=>b.sharedAreas-a.sharedAreas||b.matchedPublications-a.matchedPublications).slice(0,5);
 const citationsByPublicationYear=years(records.filter(p=>typeof p.year==='number'&&p.year<=new Date().getFullYear())).map(y=>{const papers=records.filter(p=>p.year===y.year),c=citations(papers);return {year:y.year,value:c.knownTotal,papers:papers.length,known:c.knownCount}});
 return {source:'mock',latestYear:data[0]?.year??null,data,citationsByPublicationYear,relatedScholars};
 }
 dashboard(){return {source:'mock',scope:'illustrative fixture records',researchers:rs.length,publications:ps.length,universities:us.length,researchAreas:areas.length,citations:citations(ps),publicationsByYear:years(ps),unknownPublicationYear:ps.filter(p=>p.year==null).length};}
 trends(){return {source:'mock',scope:'recorded publication years only',publicationsByYear:years(ps),unknownYear:ps.filter(p=>p.year==null).length,historicalCitationSeries:null};}
 metrics(q:MetricRequest){const entity=(q.type==='researchers'?rs:us).find(x=>x.id===q.id);if(!entity)return notFound();const related=q.type==='researchers'?ps.filter(x=>x.researcherId===q.id):ps.filter(x=>x.universityId===q.id);const linked=q.type==='universities'?rs.filter(x=>x.universityId===q.id):[];return {source:'mock',scope:'illustrative fixture records',entity,recordedResearcherMetrics:q.type==='researchers'?{citations:entity.citations??null,hIndex:entity.hIndex??null,publications:entity.publications??null}:null,collectedResearcherCount:q.type==='universities'?linked.length:null,uniquePublicationCount:new Set(related.map(x=>x.id)).size,publicationCitations:citations(related),publicationsByYear:years(related)};}
 ranking(q:RankingRequest){const metric=q.metric || (q.type==='researchers'?'citations':'publications');if(q.type==='researchers' && !['citations','hIndex','publications'].includes(metric))return bad('Unsupported researcher metric');if(q.type==='universities' && !['publications','researchers','citations'].includes(metric))return bad('Unsupported university metric');if(q.type==='universities' && q.universityId)return bad('University filter unavailable');
 if(q.researchAreaId && metric!=='hIndex'){
 const related=ps.filter(p=>p.areaId===q.researchAreaId);
 const entries=(q.type==='researchers'?rs:us).filter(e=>!q.universityId||e.universityId===q.universityId).flatMap(entity=>{
 const records=related.filter(p=>q.type==='researchers'?p.researcherId===entity.id:p.universityId===entity.id);
 if(!records.length)return [];
 const value=metric==='citations'?citations(records).knownTotal:metric==='researchers'?new Set(records.map(p=>p.researcherId)).size:new Set(records.map(p=>p.id)).size;
 return [{entity,value}];
 }).sort((a,b)=>a.value===null?1:b.value===null?-1:b.value-a.value||a.entity.id.localeCompare(b.entity.id));
 let previous:number|null|undefined,rank=0;const ranked=entries.map((e,i)=>{if(e.value!==previous)rank=i+1;previous=e.value;return {...e,rank:e.value===null?null:rank};});
 const page=q.page||1,limit=q.limit||20;return {source:'mock',scope:'classified fixture papers in selected area',metric,tieMethod:'competition',data:ranked.slice((page-1)*limit,page*limit),pagination:{page,limit,total:ranked.length,totalPages:Math.ceil(ranked.length/limit)}};
 }
 const data=(q.type==='researchers'?rs:us).filter(x=>!q.universityId || x.universityId===q.universityId).filter(x=>!q.researchAreaId || (q.type==='researchers'?x.areaIds?.includes(q.researchAreaId):rs.some(r=>r.universityId===x.id&&r.areaIds?.includes(q.researchAreaId || ''))));
 const entries=data.map(entity=>{let value:number|null=null;if(q.type==='researchers')value=typeof entity[metric]==='number'?Number(entity[metric]):null;else if(metric==='researchers')value=rs.filter(r=>r.universityId===entity.id && (!q.researchAreaId||r.areaIds?.includes(q.researchAreaId || ''))).length;else {const records=ps.filter(p=>p.universityId===entity.id);value=metric==='publications'?new Set(records.map(p=>p.id)).size:citations(records).knownTotal;}return {entity,value};});
 entries.sort((a,b)=>a.value===null?b.value===null?a.entity.id.localeCompare(b.entity.id):1:b.value===null?-1:b.value-a.value || a.entity.id.localeCompare(b.entity.id));let previous:number|null|undefined=undefined,rank=0;const ranked=entries.map((e,i)=>{if(e.value!==previous)rank=i+1;previous=e.value;return {...e,rank:e.value===null?null:rank};});const page=q.page||1,limit=q.limit||20;return {source:'mock',scope:q.researchAreaId?'area membership filter; researcher metrics remain global':'illustrative fixture records',metric,tieMethod:'competition',data:ranked.slice((page-1)*limit,page*limit),pagination:{page,limit,total:ranked.length,totalPages:Math.ceil(ranked.length/limit)}};
 }
 compare(q:ComparisonRequest){const ids=q.ids.split(',');if(new Set(ids).size!==ids.length)return bad('Duplicate IDs');return {source:'mock',scope:'illustrative fixture records',items:ids.map(id=>this.metrics({type:q.type,id}))};}
}

