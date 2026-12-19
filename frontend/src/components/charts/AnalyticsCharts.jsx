import { useEffect, useState } from "react";
import ScholarAvatar from "../common/ScholarAvatar";
import { api } from "../../services/api";
import { formatNumber } from "../../utils/format";
export default function AnalyticsCharts({type="researchers",metric="publications"}) {
 const supported=type==='universities'?{publications:'publications',citations:'citations',scholars:'researchers'}:{publications:'publications',citations:'citations',hIndex:'hIndex'};
 const metricName=supported[metric];const [state,setState]=useState({});const [attempt,setAttempt]=useState(0);const key=`${type}:${metricName}`;
 useEffect(()=>{if(!metricName)return;const controller=new AbortController();api.get(`/rankings/${type}`,{params:{metric:metricName,page:1,limit:10},signal:controller.signal}).then(({data})=>setState({key,data})).catch(()=>{if(!controller.signal.aborted)setState({key,error:true});});return()=>controller.abort();},[type,metricName,key,attempt]);
 if(!metricName)return <p role="status">This metric is unavailable for these institutions.</p>;
 if(state.key!==key)return <div className="rc-chart-loading" role="status">Updating research metrics…</div>;
 if(state.error)return <p role="alert">Chart data unavailable. <button type="button" onClick={()=>{setState({});setAttempt(n=>n+1);}}>Retry</button></p>;
 const rows=state.data.data;const maximum=Math.max(1,...rows.map(row=>typeof row.value==='number'?row.value:0));
 return <div key={key} className="rc-chart-result space-y-4 py-4" aria-label={`${metric} chart`}><p>Top {rows.length} records in this dataset.</p>{rows.map(({entity,value})=><div key={entity.id}><div className="flex justify-between gap-3 text-body-sm mb-1"><span className="inline-flex min-w-0 items-center gap-2">{type === "researchers" && <ScholarAvatar record={entity} size="sm" />}<span className="truncate">{entity.name}</span></span><span className="font-semibold">{value==null?'Unavailable':formatNumber(value)}</span></div><div className="h-3 rounded-full bg-surface-container"><div className="rc-chart-bar h-full rounded-full bg-secondary" style={{width:`${value==null?0:(value/maximum)*100}%`}} /></div></div>)}{!rows.length&&<p>No records available.</p>}</div>;
}
