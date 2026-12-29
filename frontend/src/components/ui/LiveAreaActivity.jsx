import AcademicMetrics from "../common/AcademicMetrics";
import Icon from "../common/Icon";
import ResearchAreaIcon from "../common/ResearchAreaIcon";
import {usePublicationCount} from "../../hooks/usePublicationCount";
import {ColumnChart} from "./DataCharts";
import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import EntitySelector from "../forms/EntitySelector";
import {api} from "../../services/api";
import "./live-area-analytics.css";

const currentYear=new Date().getFullYear();
const validRange=(a,b)=>a!==""&&b!==""&&Number.isInteger(Number(a))&&Number.isInteger(Number(b))&&Number(a)>=1000&&Number(b)<=2100&&Number(b)>=Number(a)&&Number(b)-Number(a)<=5;
export default function LiveAreaActivity({initialResearchAreaId=""}){
 const [from,setFrom]=useState(String(currentYear-5)),[to,setTo]=useState(String(currentYear)),[area,setArea]=useState(initialResearchAreaId);
 const [query,setQuery]=useState({yearFrom:currentYear-5,yearTo:currentYear,researchAreaId:initialResearchAreaId});
 const totalPublications=usePublicationCount({yearFrom:query.yearFrom,yearTo:query.yearTo});
 const [state,setState]=useState({loading:true});
 const [page,setPage]=useState(1);
 useEffect(()=>{const c=new AbortController();api.get("/analytics/area-activity",{params:{yearFrom:query.yearFrom,yearTo:query.yearTo,...(query.researchAreaId?{researchAreaId:query.researchAreaId}:{})},signal:c.signal}).then(({data})=>{if(!c.signal.aborted)setState({data})}).catch(()=>{if(!c.signal.aborted)setState({error:true})});return()=>c.abort()},[query]);
 function apply(e){e.preventDefault();if(!validRange(from,to))return;setPage(1);setState({loading:true});setQuery({yearFrom:Number(from),yearTo:Number(to),researchAreaId:area})}
 const rows=state.data?.data??[],max=Math.max(1,...rows.map(r=>r.count)),years=Array.from({length:query.yearTo-query.yearFrom+1},(_,i)=>query.yearFrom+i);
 return <section className="rc-live-analytics">
  <AcademicMetrics items={[
    ["Total Publications",totalPublications,"library_books",`All areas, including unclassified papers, published during ${query.yearFrom}–${query.yearTo}.`],
    ["Classified Publications",state.data?rows.reduce((a,r)=>a+r.count,0):null,"menu_book",`Classified papers ${query.researchAreaId?"in the selected area":"across all areas"} during ${query.yearFrom}–${query.yearTo}.`],
    ["Research Areas",state.data?rows.length:null,"category","Areas with classified publications in this period."]
  ]}/>
  <div className="rc-analytics-head"><div><h2>Most Published Research Areas</h2><p>Ranked by classified papers published within the selected years.</p></div></div>
  <form className="rc-area-filters" onSubmit={apply}>
   <label>From year<input type="number" min="1000" max="2100" required value={from} onChange={e=>setFrom(e.target.value)}/></label>
   <label>To year<input type="number" min="1000" max="2100" required value={to} onChange={e=>setTo(e.target.value)}/></label>
   <EntitySelector type="research-areas" value={area} label="Research area" onChange={setArea}/>
   <button className="rc-button primary" disabled={!validRange(from,to)} type="submit">Apply filters</button>
  </form>
  <p className="rc-analytics-note">{!validRange(from,to)?"Enter a valid interval of up to five years (e.g. 2015–2020).":"A five-year interval includes both endpoint years."}</p>
  {state.loading?<p role="status">Calculating research area activity…</p>:state.error?<p role="alert">Research area activity unavailable. <button type="button" onClick={()=>{setState({loading:true});setQuery({...query})}}>Retry</button></p>:!rows.length?<p>No classified publications found for this selection.</p>:<>
   {state.data.source==="mock"&&<p>Sample dataset</p>}
   <section className="rc-trend-panel rc-ranked-areas"><header className="rc-trend-panel-heading"><span className="rc-trend-panel-icon"><Icon name="leaderboard"/></span><div><h3>Leading research areas</h3><p>Publication counts for the selected period</p></div></header><div className="rc-area-bars">{rows.slice(0,10).map((r,i)=><div key={r.id}><div className="rc-area-bar-label"><Link to={`/research-areas/${r.id}`}>{i+1}. {r.name}</Link><strong>{r.count.toLocaleString()}</strong></div><div className="rc-area-bar"><span style={{width:`${r.count/max*100}%`}}/></div></div>)}</div>
   </section>
   <section className="rc-trend-panel rc-yearly-activity"><header className="rc-trend-panel-heading"><span className="rc-trend-panel-icon"><Icon name="bar_chart"/></span><div><h3>Year-wise publication activity</h3></div></header><ColumnChart rows={years.map(year=>({year,value:rows.reduce((sum,r)=>sum+(r.years.find(x=>x.year===year)?.count??0),0)}))} label="Classified publications" showValues /></section>
   <div className="rc-area-detail-heading"><h3>Research area breakdown</h3><span>{query.yearFrom}–{query.yearTo}</span></div>
   <div className="rc-area-detail-grid">{rows.slice((page-1)*10,page*10).map((r,i)=>{
      const maxYear=Math.max(1,...r.years.map(x=>x.count));
      return <article className="rc-area-detail-card" key={r.id}><header><ResearchAreaIcon name={r.name} className="rc-area-detail-icon"/><div><small className="rc-area-rank-badge">#{(page-1)*10+i+1}</small><Link to={`/research-areas/${r.id}`}>{r.name}</Link></div><div className="rc-area-detail-total"><strong>{r.count.toLocaleString()}</strong><small>Publications</small></div></header><div className="rc-area-mini-years" role="group" aria-label={`Yearly publications for ${r.name}`}>{years.map(y=>{const c=r.years.find(x=>x.year===y)?.count??0;return <div key={y} className="rc-area-mini-column" aria-label={`${y}: ${c} publications`}><div className="rc-mini-track"><span style={{height:`${c/maxYear*100}%`}}/><strong style={{bottom:`calc(${c/maxYear*100}% + 4px)`}}>{c}</strong></div><small>{y}</small></div>})}</div></article>
   })}</div>
   <nav className="rc-pagination"><button type="button" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page} of {Math.ceil(rows.length/10)}</span><button type="button" disabled={page>=Math.ceil(rows.length/10)} onClick={()=>setPage(p=>p+1)}>Next</button></nav>
  </>}
  <p className="rc-analytics-note">Only papers with a classified research area and a recorded publication year are counted. Results reflect current database records. Counts measure research activity, not publication quality.</p>
 </section>
}
