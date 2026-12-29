import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { usePage } from "../../hooks/PageContext";
import { isCheckedFilter } from "../../services/catalogQuery";

export default function UniversityFilters() {
 const discovery=usePage();
 const [result,setResult]=useState(null);
 const [attempt,setAttempt]=useState(0);
 const [query,setQuery]=useState("");
 useEffect(()=>{
  const controller=new AbortController();
  async function load(){
   const rows=[];let page=1,totalPages=1;
   do{
    const {data}=await api.get("/catalog/universities",{params:{page,limit:100,sortBy:"name",sortOrder:"asc"},signal:controller.signal});
    rows.push(...data.data);totalPages=data.pagination.totalPages;page++;
   }while(page<=totalPages&&!controller.signal.aborted);
   if(!controller.signal.aborted)setResult({rows:[...new Map(rows.map(r=>[String(r.id),r])).values()]});
  }
  load().catch(()=>{if(!controller.signal.aborted)setResult({error:true})});
  return()=>controller.abort();
 },[attempt]);
 if(!result)return <p role="status">Loading universities…</p>;
 if(result.error)return <p role="alert">University choices unavailable. <button type="button" onClick={()=>{setResult(null);setAttempt(v=>v+1)}}>Retry</button></p>;
 const visible=result.rows.filter(r=>r.name.toLowerCase().includes(query.trim().toLowerCase()));
 return <div className="rc-university-filter-list">
  {result.rows.length>8&&<input type="search" aria-label="Find a university" placeholder="Find a university…" value={query} onChange={e=>setQuery(e.target.value)}/>}
  <div className="rc-university-filter-options">
   {visible.length?visible.map(university=>{
    const key="university:"+university.id;
    return <label key={key} className="rc-filter-checkbox"><input type="checkbox" name={key} checked={isCheckedFilter(discovery.values[key])} onChange={e=>discovery.setField(key,e.target.checked)}/><span>{university.name}</span></label>
   }):<p>No matching universities.</p>}
  </div>
 </div>;
}
