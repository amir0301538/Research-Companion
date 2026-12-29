import {useEffect,useState} from "react";
import {api} from "../services/api";

// Existing catalog routes are also usable with an older analytics service.
// Fetch complete pages, then calculate from actual records; do not invent metrics.
async function fetchAll(path,signal,params={}){
 const records=new Map();let page=1,totalPages=1;
 do {
  const {data}=await api.get(path,{params:{...params,page,limit:100},signal});
  if(!Array.isArray(data.data)||!data.pagination)throw new Error("Invalid catalog response");
  for(const record of data.data)records.set(String(record.id??record.entity?.id),record);
  totalPages=data.pagination.totalPages;page++;
 }while(page<=totalPages&&!signal.aborted);
 return [...records.values()];
}
export function citationYears(records,currentYear=new Date().getFullYear()){
 const years=new Map();
 for(const r of records){
  if(r.year==null||!Number.isInteger(Number(r.year))||Number(r.year)>currentYear||Number(r.year)<1000)continue;
  const year=Number(r.year),entry=years.get(year)??{year,value:null,papers:0,known:0};
  entry.papers++;
  if(r.citations!=null&&r.citations!==""&&Number.isFinite(Number(r.citations))&&Number(r.citations)>=0){entry.known++;entry.value=(entry.value??0)+Number(r.citations)}
  years.set(year,entry);
 }
 return [...years.values()].sort((a,b)=>a.year-b.year);
}
async function classifiedMatches(id,focusRows,signal){
 const ids=[...new Set(focusRows.map(r=>r.id))],matches=new Map();
 for(const area of ids){
  const ranked=await fetchAll("/rankings/researchers",signal,{researchAreaId:area,metric:"publications"});
  for(const r of ranked){
   const scholar=r.entity;if(!scholar||String(scholar.id)===String(id)||!(r.value>0))continue;
   const entry=matches.get(String(scholar.id))??{...scholar,sharedAreas:0,matchedPublications:0};
   entry.sharedAreas++;entry.matchedPublications+=r.value;matches.set(String(scholar.id),entry);
  }
 }
 const top=[...matches.values()].sort((a,b)=>b.sharedAreas-a.sharedAreas||b.matchedPublications-a.matchedPublications||a.name.localeCompare(b.name)).slice(0,5);
 return Promise.all(top.map(async r=>{try{const {data}=await api.get(`/catalog/researchers/${encodeURIComponent(r.id)}`,{signal});return {...r,...data}}catch{return r}}));
}
async function linkedInterestMatches(id,signal){
 const areas=await fetchAll(`/catalog/researchers/${encodeURIComponent(id)}/research-areas/page`,signal);
 const matches=new Map();
 for(const area of areas){
  const scholars=await fetchAll("/catalog/researchers",signal,{researchAreaId:area.id,sortBy:"name"});
  for(const scholar of scholars){
   if(String(scholar.id)===String(id))continue;
   const row=matches.get(String(scholar.id))??{...scholar,sharedAreas:0};
   row.sharedAreas++;matches.set(String(scholar.id),row);
  }
 }
 return [...matches.values()].sort((a,b)=>b.sharedAreas-a.sharedAreas||a.name.localeCompare(b.name)||String(a.id).localeCompare(String(b.id))).slice(0,5);
}
export default function useResearchFocus(type,id,enabled=true){
 const [state,setState]=useState({loading:true});const [attempt,setAttempt]=useState(0);
 useEffect(()=>{
  if(!enabled||!id)return;
  const c=new AbortController();const signal=c.signal;
  const update=patch=>{if(!signal.aborted)setState(prev=>({...((prev.id===id)?prev:{id}),...patch}))};
  async function load(){
   let base;
   try{base=(await api.get(`/analytics/${type}/${encodeURIComponent(id)}/research-focus`,{signal})).data}
   catch{if(signal.aborted)return;update({id,loading:false,error:true});if(type!=="researchers")return;base={};}
   if(signal.aborted)return;
   const needsCitations=type==="researchers"&&!Array.isArray(base.citationsByPublicationYear);
   const needsRelated=type==="researchers"&&(!Array.isArray(base.relatedScholars)||!base.relatedScholars.length);
   update({id,loading:false,data:base,citationLoading:needsCitations,relatedLoading:needsRelated});
   const merge=(fields,flags)=>{if(!signal.aborted)setState(prev=>prev.id===id?{...prev,...flags,data:{...prev.data,...fields}}:prev)};
   if(needsCitations)fetchAll("/catalog/publications",signal,{researcherId:id,sortBy:"year"}).then(records=>merge({citationsByPublicationYear:citationYears(records)},{citationLoading:false})).catch(()=>merge({citationsByPublicationYear:null},{citationLoading:false}));
   if(needsRelated)(async()=>{
    try{
     if(!Array.isArray(base.relatedScholars)&&base.data?.length){
      try{const rows=await classifiedMatches(id,base.data,signal);if(rows.length){merge({relatedScholars:rows,relatedMatchBasis:"dated-classified"},{relatedLoading:false});return}}catch{if(signal.aborted)return;}
     }
     const rows=await linkedInterestMatches(id,signal);
     merge({relatedScholars:rows,relatedMatchBasis:"linked-interests"},{relatedLoading:false});
    }catch{merge({relatedScholars:base.relatedScholars??null},{relatedLoading:false})}
   })();
  }
  load();return()=>c.abort();
 },[type,id,attempt,enabled]);
 return {...(state.id===id?state:{loading:true}),retry:()=>{setState({loading:true});setAttempt(a=>a+1)}};
}
