import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function ResearchAtAGlanceSection() {
  const [state,setState]=useState({loading:true});
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{const c=new AbortController();api.get("/dashboard/overview",{signal:c.signal}).then(r=>setState({data:r.data})).catch(()=>{if(!c.signal.aborted)setState({error:true});});return ()=>c.abort();},[attempt]);
  if(state.loading)return <section role="status">Loading dashboard statistics…</section>;
  if(state.error)return <section role="alert">Dashboard statistics are unavailable. <button type="button" onClick={()=>{setState({loading:true});setAttempt(x=>x+1);}}>Retry</button></section>;
  const items=[["Scholar Profiles","researchers","group","/researchers"],["Publications","publications","auto_stories","/publications"],["Universities","universities","apartment","/universities"],["Research Areas","researchAreas","explore","/research-areas"]];
  return <section className="flex flex-col gap-space-md"><div><h2 className="font-headline-sm text-headline-sm text-primary">Research at a Glance</h2><p className="font-body-md text-on-surface-variant">Illustrative records represented in the current dataset.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">{items.map(([label,key,icon,url])=><div key={key} className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm"><div className="flex justify-between"><span className="font-label-sm uppercase text-outline">{label}</span><Icon name={icon}/></div><div className="mt-space-sm font-headline-xl text-primary font-bold">{state.data[key]}</div><Link className="text-secondary" to={url}>Explore</Link></div>)}</div></section>;
}
