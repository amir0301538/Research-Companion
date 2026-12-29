import {Link} from "react-router-dom";
import Icon from "../common/Icon";
import ScholarAvatar from "../common/ScholarAvatar";
import {ColumnChart,chartNumber} from "./DataCharts";
function Feedback({state,field,noData}){
 if(!state||state.loading||(field==="relatedScholars"?state.relatedLoading:state.citationLoading))return <p role="status">Loading…</p>;
 if(state.data?.[field]==null)return <p role="alert">Unable to load records. <button className="rc-button secondary" type="button" onClick={state.retry}>Retry</button></p>;
 if(!state.data[field].length)return <p>{noData}</p>;
 return null;
}
export function RelatedScholars({state}){
 const rows=state?.data?.relatedScholars;
 return <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
  <div className="rc-chart-card-title flex items-center gap-2"><Icon name="group_work" className="text-secondary"/><h3 className="font-title-md text-title-md text-on-surface font-semibold">Explore Related Scholars</h3></div>
  <Feedback state={state} field="relatedScholars" noData="No matching scholars were found in the recorded research areas."/>
  {rows?.length>0&&<><p className="rc-analytics-note">{state.data?.relatedMatchBasis==="linked-interests"?"Matched by shared recorded research interests.":state.data?.relatedMatchBasis==="dated-classified"?"Matched by areas in this scholar’s dated classified papers.":"Matched by shared classified research areas."}</p><div className="rc-related-scholars">{rows.map(r=><Link className="rc-related-scholar" key={r.id} to={`/researchers/${r.id}`}><ScholarAvatar record={r} size="md"/><div><strong>{r.name}</strong>{r.universityName&&<small>{r.universityName}</small>}</div><span className="rc-related-match">{r.sharedAreas} shared<br/>area{r.sharedAreas===1?'':'s'}</span><Icon name="chevron_right"/></Link>)}</div></>}
  <Link to="/researchers" className="rc-button secondary mt-3 rc-analytics-banner-action"> <span>Discover Scholars</span> <Icon name="arrow_forward"/></Link>
 </section>
}
export function CitationPublicationChart({state}){
 const rows=state?.data?.citationsByPublicationYear;
 const known=rows?.filter(r=>r.value!=null)??[];
 return <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm min-w-0">
  <div className="rc-chart-card-title"><h3 className="font-title-md text-title-md text-on-surface font-semibold">Citations by Publication Year</h3><p className="text-body-sm text-on-surface-variant">Recorded citations grouped by the year papers were published</p></div>
  <Feedback state={state} field="citationsByPublicationYear" noData="No dated publication records available."/>
  {rows?.length>0&&(known.length?<><ColumnChart rows={rows} label="Known citations" initialYears={6}/><p className="rc-analytics-note">{chartNumber(rows.reduce((s,r)=>s+r.known,0))} of {chartNumber(rows.reduce((s,r)=>s+r.papers,0))} dated papers have recorded citations.</p></>:<p>No recorded citation counts for dated publications.</p>)}
  <p className="rc-analytics-note">These are current citation totals for papers from each publication year, not citations received during that year.</p>
 </section>
}
