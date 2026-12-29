import {useState} from "react";
import {Link} from "react-router-dom";
import useResearchFocus from "../../hooks/useResearchFocus";
import {ResearchFocusChart} from "./DataCharts";
import "./live-area-analytics.css";
export default function ResearchFocus({type,id,result,compact=false}){
 const local=useResearchFocus(type,id,!result);const state=result??local;
 const [year,setYear]=useState("");
 const rows=state.data?.data??[],latest=state.data?.latestYear,focus=rows.filter(r=>r.year===latest);
 const years=[...new Set(rows.map(r=>r.year))].sort((a,b)=>b-a),chosen=years.includes(Number(year))?Number(year):latest;
 const max=Math.max(0,...focus.map(r=>r.count));const leaders=focus.filter(r=>r.count===max);
 return <section className={`rc-live-analytics rc-focus rc-focus-layout ${compact?"rc-focus-compact":""}`}>
  <div className="rc-focus-heading"><div><h2>{type==="researchers"?"Research Interest Evolution":"HEI Research Focus"}</h2><p>Research areas inferred from classified publications.</p></div></div>
  {state.loading?<p role="status">Calculating research focus…</p>:state.error?<p role="alert">Research focus unavailable. <button type="button" onClick={state.retry}>Retry</button></p>:!rows.length?<p>No dated, classified publications are available yet.</p>:<>
   <div className="rc-focus-current"><div><small>Current research focus · {latest}</small><strong>{leaders.map(r=>r.name).join(", ")}</strong></div><div className="rc-focus-tags">{focus.filter(r=>r.count!==max).map(r=><Link key={r.id} to={`/research-areas/${r.id}`}>{r.name}</Link>)}</div></div>
   <div className="rc-focus-heading"><h3>Research focus in {chosen}</h3><label className="rc-year-selector">Publication year <select value={chosen??""} onChange={e=>setYear(e.target.value)}>{years.map(y=><option key={y} value={y}>{y}</option>)}</select></label></div>
   <ResearchFocusChart rows={rows} year={chosen}/>
  </>}
  <p className="rc-analytics-note">Only classified papers in the selected year are shown. Current focus uses the latest classified publication year.</p>
 </section>
}
