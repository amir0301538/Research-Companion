import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { usePage } from "../../hooks/PageContext";
import { useCatalog } from "../../hooks/useCatalog";
import { api } from "../../services/api";
import { catalogParams } from "../../services/catalogQuery";
import ResearcherCard from "./ResearcherCard";
import PublicationCard from "./PublicationCard";
import UniversityCard from "./UniversityCard";
import ResearchAreaCard from "./ResearchAreaCard";
import Pagination from "../ui/Pagination";
import EmptyState from "../common/EmptyState";
const cards={researchers:ResearcherCard,publications:PublicationCard,universities:UniversityCard,researchAreas:ResearchAreaCard};
export default function CatalogCollection({type,className="",researchAreaId,hideSummary=false}) {
 const page=usePage();const centered=type==="researchAreas"||type==="publications";const demo=import.meta.env.VITE_DATA_SOURCE==='frontend-demo';const localRecords=useCatalog(type,demo);const {setField}=page;const Card=cards[type];const [state,setState]=useState({loading:true});const [attempt,setAttempt]=useState(0);
 const query=useMemo(()=>{try{return {params:catalogParams(type,researchAreaId ? { ...page.values, area: researchAreaId } : page.values)};}catch(e){return {error:e.message};}},[type,page.values,researchAreaId]);
 const key=JSON.stringify(query); const apiType=type==='researchAreas'?'research-areas':type;
 const correctPage = useEffectEvent(pageNumber => setField("page", pageNumber));
 useEffect(()=>{const c=new AbortController();const parsed=JSON.parse(key);if(demo || parsed.error){return ()=>c.abort();}
 const timer=setTimeout(()=>{api.get(`/catalog/${apiType}`,{params:parsed.params,signal:c.signal}).then(({data})=>{if(c.signal.aborted)return;const max=Math.max(1,data.pagination.totalPages);if(data.pagination.page>max){correctPage(max);return;}setState({data,key});}).catch(()=>{if(!c.signal.aborted)setState({error:true,key});});},200);
 return ()=>{clearTimeout(timer);c.abort();};
 },[apiType,key,attempt,demo]);
 if(demo){const result=page.select(researchAreaId ? localRecords.filter(record => record.areaId === researchAreaId) : localRecords);return <div className="min-w-0"><div className={page.view==='list'?'grid grid-cols-1 gap-4':className}>{result.records.map(record=><Card key={record.id} record={record}/>)}{!result.total&&<EmptyState onReset={page.reset}/>}</div><Pagination centered={centered} {...result} onChange={value=>page.setField('page',value)}/></div>;}
 if(query.error)return <div role="alert">{query.error} <button type="button" onClick={page.reset}>Clear filters</button></div>;
 if(state.key!==key || state.loading)return <div role="status">Loading records…</div>;
 if(state.error)return <div role="alert">Academic records are unavailable. <button type="button" onClick={()=>{setState({loading:true,key});setAttempt(n=>n+1);}}>Retry</button></div>;
 const {data,pagination,source}=state.data;const sample=source!=="oracle";const current=pagination.page,count=Math.max(1,pagination.totalPages),total=pagination.total;
 return <div id="catalog-results" className="min-w-0 scroll-mt-24"><p className={hideSummary?"sr-only":"text-body-sm text-on-surface-variant mb-3"} role="status">{total} matching {sample ? "sample " : ""}records.</p><div className={page.view==='list'?'grid grid-cols-1 gap-4':className}>{data.map(record=><Card key={record.id} record={record}/>)}{!total&&<EmptyState onReset={page.reset}/>}</div><Pagination centered={centered} current={current} count={count} total={total} sample={sample} onChange={value=>page.setField('page',value)}/></div>;
}
