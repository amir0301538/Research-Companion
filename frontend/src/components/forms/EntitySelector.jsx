import "../ui/data-charts.css";
import { useEffect, useState, useRef, useId } from "react";
import { api } from "../../services/api";
function PagedEntitySelector({type,value,onChange,label,unassigned=false}) {
 const [q,setQ]=useState('');const [page,setPage]=useState(1);const [state,setState]=useState({});const [attempt,setAttempt]=useState(0);const [selected,setSelected]=useState(null);const [active,setActive]=useState(Boolean(value));
 useEffect(()=>{if(!active&&!value)return;const c=new AbortController();const timer=setTimeout(()=>api.get(`/catalog/${type}`,{params:{q,page,limit:10},signal:c.signal}).then(({data})=>setState({data})).catch(()=>{if(!c.signal.aborted)setState({error:true});}),200);return()=>{clearTimeout(timer);c.abort();};},[type,q,page,attempt,active,value]);
 useEffect(()=>{if(!value||value==='unassigned'){return;}const c=new AbortController();api.get(`/catalog/${type}/${encodeURIComponent(value)}`,{signal:c.signal}).then(({data})=>setSelected(data)).catch(()=>{if(!c.signal.aborted)setSelected(null);});return()=>c.abort();},[type,value]);
 if(!active&&!value)return <button type="button" onClick={()=>setActive(true)}>Choose {label}</button>;
 return <div><label>Find {label}<input type="search" value={q} onChange={e=>{setQ(e.target.value);setPage(1);setState({});}} /></label>{state.error?<p role="alert">Choices unavailable. <button type="button" onClick={()=>{setState({});setAttempt(n=>n+1);}}>Retry</button></p>:!state.data?<p role="status">Loading choices…</p>:<><select aria-label={label} value={value||''} onChange={e=>onChange(e.target.value)}><option value="">All</option>{unassigned&&<option value="unassigned">Not assigned</option>}{value&&value!=='unassigned'&&!state.data.data.some(x=>x.id===value)&&<option value={value}>{selected?.name||value}</option>}{state.data.data.map(x=><option key={x.id} value={x.id}>{x.name||x.title}</option>)}</select><nav aria-label={`${label} choices pagination`}><button type="button" disabled={page<=1} onClick={()=>{setState({});setPage(n=>n-1);}}>Previous</button> {page} <button type="button" disabled={page>=state.data.pagination.totalPages} onClick={()=>{setState({});setPage(n=>n+1);}}>Next</button></nav></>}</div>;
}


function SearchableEntitySelect({type,value,onChange,label,unassigned=false,excludeIds=[],placeholder,disabled=false,hideAll=false,hideLabel=false}) {
 const [state,setState]=useState({loading:true}),[attempt,setAttempt]=useState(0);
 const [open,setOpen]=useState(false),[search,setSearch]=useState(""),[active,setActive]=useState(0);
 const host=useRef(null),trigger=useRef(null),input=useRef(null),id=useId();
 useEffect(()=>{
  const controller=new AbortController();
  async function load(){
   const rows=[];let page=1,totalPages=1;
   do {
    const {data}=await api.get(`/catalog/${type}`,{params:{page,limit:100,sortBy:'name',sortOrder:'asc'},signal:controller.signal});
    rows.push(...data.data); totalPages=data.pagination.totalPages;page++;
   }while(page<=totalPages&&!controller.signal.aborted);
   if(!controller.signal.aborted)setState({rows:[...new Map(rows.map(r=>[String(r.id),r])).values()]});
  }
  load().catch(()=>{if(!controller.signal.aborted)setState({error:true})});
  return()=>controller.abort();
 },[attempt,type]);
 useEffect(()=>{if(!open)return;input.current?.focus();const dismiss=e=>{if(!host.current?.contains(e.target))setOpen(false)};document.addEventListener("pointerdown",dismiss);return()=>document.removeEventListener("pointerdown",dismiss)},[open]);
 const noun=type==="research-areas"?"research areas":type==="researchers"?"scholars":"HEIs";
 const options=[...(!hideAll?[{id:"",name:placeholder??"All "+noun}]:[]),...(unassigned?[{id:"assigned",name:"Classified publications"},{id:"unassigned",name:"Unclassified publications"}]:[]),...(state.rows??[]).filter(r=>!excludeIds.map(String).includes(String(r.id)))];
 const visible=options.filter(r=>r.name.toLowerCase().includes(search.trim().toLowerCase()));
 const selected=options.find(r=>String(r.id)===String(value??""));
 function choose(r){onChange(String(r.id));setOpen(false);trigger.current?.focus()}
 function keyDown(e){if(e.key==="Escape"){e.preventDefault();setOpen(false);trigger.current?.focus()}else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const next=Math.max(0,Math.min(visible.length-1,active+(e.key==="ArrowDown"?1:-1)));setActive(next);document.getElementById(id+"-"+next)?.scrollIntoView({block:"nearest"})}else if(e.key==="Enter"){e.preventDefault();if(visible[active])choose(visible[active])}}
 return <div className="rc-area-select rc-searchable-select" ref={host} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
 <span id={id+"-label"} className={hideLabel?"rc-select-label sr-only":"rc-select-label"}>{label}</span>
 <button ref={trigger} type="button" className="rc-select-trigger" aria-labelledby={id+"-label "+id+"-value"} aria-expanded={open} aria-haspopup="listbox" disabled={disabled||state.loading||state.error} onClick={()=>{setSearch("");setActive(0);setOpen(v=>!v)}}><span id={id+"-value"}>{state.loading?`Loading ${noun}…`:state.error?`Unable to load ${noun}`:selected?.name??placeholder??`Choose ${noun}`}</span><span aria-hidden="true">⌄</span></button>
 {open&&<div className="rc-select-popover"><input ref={input} type="search" role="combobox" aria-label={`Search ${noun}`} aria-expanded="true" aria-controls={id+"-list"} aria-activedescendant={visible.length?id+"-"+active:undefined} placeholder={`Search ${noun}…`} value={search} onChange={e=>{setSearch(e.target.value);setActive(0)}} onKeyDown={keyDown}/>
 <div id={id+"-list"} role="listbox" aria-labelledby={id+"-label"} className="rc-select-options">{visible.length?visible.map((r,i)=><button id={id+"-"+i} key={r.id} type="button" role="option" aria-selected={String(r.id)===String(value??"")} className={i===active?"is-active":""} onMouseEnter={()=>setActive(i)} onClick={()=>choose(r)}>{r.name}{String(r.id)===String(value??"")&&<span aria-hidden="true">✓</span>}</button>):<p>No matching {noun}.</p>}</div></div>}
 {state.error&&<button type="button" onClick={()=>{setState({loading:true});setAttempt(a=>a+1)}}>Retry</button>}</div>
}
export default function EntitySelector(props){
 return ['research-areas','researchers','universities'].includes(props.type)?<SearchableEntitySelect {...props}/>:<PagedEntitySelector {...props}/>;
}
