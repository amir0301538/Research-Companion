import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import Icon from '../../components/common/Icon';
import {api} from '../../services/api';
import {formatNumber} from '../../utils/format';

export const fmt=value=>typeof value==='number'&&Number.isFinite(value)?formatNumber(value):'—';
export const known=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0;
export function useAdminData(requests,refresh=0){
 const [state,setState]=useState({});
 const key=JSON.stringify(requests);
 const requestKey=key+":"+refresh;
 useEffect(()=>{
  const controller=new AbortController();
  const entries=Object.entries(JSON.parse(key));
  setState({key:requestKey,entries:Object.fromEntries(entries.map(([name])=>[name,{loading:true}]))});
  for(const [name,[url,params]] of entries){
   api.get(url,{params,signal:controller.signal,timeout:20000}).then(({data})=>{
    if(!controller.signal.aborted)setState(old=>old.key===requestKey?{...old,entries:{...old.entries,[name]:{data,at:Date.now()}}}:old);
   }).catch(()=>{if(!controller.signal.aborted)setState(old=>old.key===requestKey?{...old,entries:{...old.entries,[name]:{error:true}}}:old);});
  }
  return()=>controller.abort();
 },[key,refresh]);
 return state.key===requestKey?state.entries:Object.fromEntries(Object.keys(requests).map(name=>[name,{loading:true}]));
}
export function AdminTitle({title,description,children,icon='admin_panel_settings'}){
 return <header className="rc-admin-title"><div className="rc-admin-title-copy"><span className="rc-admin-title-symbol"><Icon name={icon}/></span><div><h1>{title}</h1>{description&&<p>{description}</p>}</div></div>{children&&<div className="rc-admin-title-actions">{children}</div>}</header>;
}
export function AdminPanel({title,description,action,children,className=''}){
 return <section className={'rc-admin-panel '+className}><header className="rc-admin-panel-heading"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action}</header>{children}</section>;
}
export function AdminLink({to,children,primary=false,icon='arrow_forward'}){
 return <Link className={'rc-admin-button '+(primary?'primary':'')} to={to}>{children}<Icon name={icon}/></Link>;
}
export function AdminRefresh({onClick,disabled,children='Refresh'}){
 return <button className="rc-admin-button" type="button" disabled={disabled} onClick={onClick}><Icon name="refresh"/>{children}</button>;
}
export function AdminEmpty({error=false,onRetry,text}){
 return <div className="rc-admin-empty" role={error?'alert':'status'}><Icon name={error?'error_outline':'hourglass_empty'}/><p>{text||(error?'Unable to load this information.':'Loading live information…')}</p>{error&&onRetry&&<AdminRefresh onClick={onRetry}>Retry</AdminRefresh>}</div>;
}
export function CountValue({value}){
 const [shown,setShown]=useState(value);
 useEffect(()=>{
  if(!known(value)){setShown(null);return;}
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setShown(value);return;}
  let frame, start=performance.now();
  function tick(now){const p=Math.min(1,(now-start)/650);setShown(Math.round(value*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(tick);}
  frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
 },[value]);
 return <span aria-label={fmt(value)}>{known(value)?fmt(shown??value):'—'}</span>;
}
export function MetricCard({label,value,icon,to,detail}){
 const contents=<><div className="rc-admin-metric-top"><span className="rc-admin-metric-icon"><Icon name={icon}/></span>{to&&<Icon name="arrow_outward" className="rc-admin-metric-arrow"/>}</div><strong><CountValue value={value}/></strong><span className="rc-admin-metric-label">{label}</span>{detail&&<small>{detail}</small>}</>;
 return to?<Link className="rc-admin-metric" to={to}>{contents}</Link>:<article className="rc-admin-metric">{contents}</article>;
}
export function classificationCounts(total,unassigned){
 return known(total)&&known(unassigned)&&unassigned<=total?{classified:total-unassigned,unassigned,total,percentage:total?Math.round((total-unassigned)*1000/total)/10:0}:null;
}
