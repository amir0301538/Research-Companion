import {useState} from "react";
import {Link} from "react-router-dom";
import "./data-charts.css";
export const chartNumber=n=>Number(n).toLocaleString();
const palette=['var(--rc-accent)','#477cb2','#8a62a8','#a46b24','#397f6f','#69778c','#b15f76','#587e39'];
function niceStep(max){const rough=Math.max(1,max/5),power=10**Math.floor(Math.log10(rough));return Math.max(1,Math.ceil(([1,2,2.5,5,10].find(v=>v*power>=rough)??10)*power));}
function Bars({rows,label,category=false,showValues=false}){
 const max=Math.max(1,...rows.map(r=>r.value??0));const step=niceStep(max),ticks=Math.max(1,Math.ceil(max/step)),scale=step*ticks;
 const axis=Array.from({length:ticks+1},(_,i)=>ticks-i);
 if(!rows.length)return <p>No dated records available.</p>;
 return <div className={`rc-data-chart ${showValues?"rc-chart-show-values":""}`}><div className="rc-chart-scroll"><div className={`rc-col-chart ${category?"rc-category-chart":""}`} style={{minWidth:Math.max(245,rows.length*(category?105:46)+48)}} role="group" aria-label={label}>
  <div className="rc-chart-axis">{axis.map(n=><span key={n}>{chartNumber(n*step)}</span>)}</div>
  <div className="rc-col-plot"><div className="rc-chart-grid" aria-hidden="true">{axis.map(i=><span key={i}/>)}</div><div className="rc-chart-columns">{rows.map(r=><div key={r.id??r.year} className="rc-chart-column" style={{"--bar-color":r.color??"var(--rc-accent)"}}>
   <div className="rc-chart-track" tabIndex={0} aria-label={r.value==null?`${r.name??r.year}: unavailable`:`${r.name??r.year}: ${chartNumber(r.value)} ${label.toLowerCase()}`}>
    {r.value==null?<span className="rc-chart-unknown">—</span>:<span className="rc-chart-column-fill" style={{height:`${r.value/scale*100}%`}}><span className={showValues?"rc-chart-value":"rc-chart-tooltip"}>{category ? <>{r.name}: </> : null}{chartNumber(r.value)}</span></span>}
   </div><small>{r.href?<Link to={r.href}>{r.name}</Link>:r.name??r.year}</small></div>)}</div></div>
 </div></div></div>
}
export function ColumnChart({rows,label="Publications",initialYears=10,showValues=false}){
 const [expanded,setExpanded]=useState(false);
 const ordered=[...rows].sort((a,b)=>Number(a.year)-Number(b.year)),shown=expanded?ordered:ordered.slice(-initialYears);
 if(!shown.length)return <p>No dated records available.</p>;
 return <><Bars rows={shown} label={label} showValues={showValues}/><div className="rc-chart-footer"><span>{shown[0].year}–{shown.at(-1).year} · {label}</span>{ordered.length>initialYears&&<button type="button" onClick={()=>setExpanded(v=>!v)}>{expanded?'Recent years':'All years'}</button>}</div></>
}
export function HorizontalChart({rows,label="Publications"}){
 const max=Math.max(1,...rows.map(r=>r.count));if(!rows.length)return <p>No classified publications found.</p>;
 return <div className="rc-horizontal-chart" role="group" aria-label={label}>{rows.map(r=><div key={r.id} className="rc-horizontal-row"><div>{r.href?<Link to={r.href}>{r.name}</Link>:<span>{r.name}</span>}<strong>{chartNumber(r.count)}</strong></div><div className="rc-horizontal-track" title={`${r.name}: ${r.count} ${label.toLowerCase()}`}><span style={{width:`${r.count/max*100}%`}}/></div></div>)}</div>
}
export function ResearchFocusChart({rows,year}){
 const ids=[...new Set(rows.map(r=>r.id))].sort();
 const selected=rows.filter(r=>r.year===year).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name));
 return <Bars category label="Classified publications" rows={selected.map(r=>({...r,value:r.count,color:palette[ids.indexOf(r.id)%palette.length],href:`/research-areas/${r.id}`}))}/>;
}
