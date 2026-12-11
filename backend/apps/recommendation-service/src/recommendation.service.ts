import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Entity, RecommendationRequest } from '@app/contracts';
import researchers from '../../../data/mock/researchers.json';
import publications from '../../../data/mock/publications.json';
import universities from '../../../data/mock/universities.json';
import areas from '../../../data/mock/researchAreas.json';
@Injectable()
export class RecommendationService {
 list(q:RecommendationRequest){
  const area=areas.find(a=>a.id===q.researchAreaId);if(!area)throw new RpcException({code:'NOT_FOUND',message:'Research area not found'});
  const relevant=researchers.filter(r=>r.areaIds.includes(area.id));
  let records:Entity[];let explanation:string;
  if(q.type==='researchers'){records=relevant;explanation='This sample researcher has an explicit association with the selected research area.';}
  else if(q.type==='universities'){const ids=new Set(relevant.map(r=>r.universityId));records=universities.filter(u=>ids.has(u.id));explanation='This sample university has a researcher associated with the selected research area.';}
  else {records=publications.filter(p=>p.areaId===area.id);explanation='This sample publication is assigned to the selected research area.';}
  // The baseline uses no inferred weights; sorting by name and id is deterministic, not a quality ranking.
  const seen=new Set<string>();const unique=records.filter(r=>{if(seen.has(r.id))return false;seen.add(r.id);return true;}).sort((a,b)=>String(a.name||a.title||'').localeCompare(String(b.name||b.title||''))||a.id.localeCompare(b.id));
  const page=q.page||1,limit=q.limit||20,total=unique.length;
  return {source:'mock',methodology:'provisional-area-association-v1',scope:'illustrative fixture records',area:{id:area.id,name:area.name},data:unique.slice((page-1)*limit,page*limit).map(entity=>({entity,explanation})),pagination:{page,limit,total,totalPages:Math.ceil(total/limit)}};
 }
}
