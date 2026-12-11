import {useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../../services/api';
import Icon from './Icon';

const THEME_STORAGE_KEY='rc-crystal-theme';
export function getStoredCrystalTheme(){
  try{return localStorage.getItem(THEME_STORAGE_KEY)==='solar'?'solar':'glacier'}catch{return 'glacier'}
}
function resolveThemeAssets(theme){
  return {
    theme,
    solar: theme==='solar',
    brandSrc: theme==='solar'?'/landing/crystal-brand-solar.svg':'/landing/crystal-brand.svg',
    iconSrc: theme==='solar'?'/landing/crystal-icon-solar.svg':'/landing/crystal-icon.svg',
    authArtSrc: theme==='solar'?'/landing/step-3-solar.svg':'/landing/step-3-glacier.svg',
  };
}
function applyTheme(theme){
  const next=theme==='solar'?'solar':'glacier';
  document.documentElement.dataset.crystal=next;
  try{localStorage.setItem(THEME_STORAGE_KEY,next)}catch{}
  const favicon=document.querySelector('link[rel="icon"]');
  if(favicon)favicon.href=next==='solar'?'/landing/crystal-icon-solar.svg':'/landing/crystal-icon.svg';
  window.dispatchEvent(new CustomEvent('rc-theme-change',{detail:resolveThemeAssets(next)}));
}
export function useCrystalTheme(){
  const [theme,setTheme]=useState(getStoredCrystalTheme);
  useEffect(()=>{
    const sync=(event)=>setTheme(event?.detail?.theme||getStoredCrystalTheme());
    window.addEventListener('rc-theme-change',sync);
    window.addEventListener('storage',sync);
    sync();
    return ()=>{
      window.removeEventListener('rc-theme-change',sync);
      window.removeEventListener('storage',sync);
    };
  },[]);
  return useMemo(()=>resolveThemeAssets(theme),[theme]);
}
export function CrystalToggle(){
  const [solar,setSolar]=useState(()=>getStoredCrystalTheme()==='solar');
  useEffect(()=>{applyTheme(solar?'solar':'glacier')},[solar]);
  return <button type="button" className="crystal-switch" aria-label="Toggle Glacier and Solar theme" aria-pressed={solar} title={solar?'Switch to Glacier':'Switch to Solar'} onClick={()=>setSolar(s=>!s)} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',`${(e.clientX-r.left-r.width/2)/9}deg`)}} onPointerLeave={e=>e.currentTarget.style.setProperty('--tilt','0deg')}><span className="crystal-chamber"><svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8L25 21L46 4L70 27L98 5L120 22M0 44L25 21L37 43L70 27L87 44L98 5M46 4L37 43M70 27L57 0" fill="none" stroke="currentColor" strokeWidth=".7"/></svg><span className="crystal-rays"/></span>{Array.from({length:8},(_,i)=><span key={i} aria-hidden="true" className="crystal-spark" style={{'--i':i,'--x':`${10+i*11}%`}}>✦</span>)}<span className="crystal-orb"><Icon name={solar?'wb_sunny':'ac_unit'}/></span></button>
}
export function LiveResults({query,category}){const [result,setResult]=useState({});const q=query?.trim()||'';const types={'Research Areas':'research-areas',Scholars:'researchers',Publications:'publications',Universities:'universities'};const type=types[category];const key=q+'|'+(type||'');useEffect(()=>{if(q.length<2)return;const c=new AbortController();const t=setTimeout(()=>api.get('/search',{params:{q,limit:3,page:1,...(type?{type}:{})},signal:c.signal}).then(({data})=>{if(!c.signal.aborted)setResult({key,data})}).catch(()=>{if(!c.signal.aborted)setResult({key,error:true})}),250);return()=>{clearTimeout(t);c.abort()}},[q,type,key]);if(q.length<2)return null;return <div className="crystal-results" aria-live="polite">{result.key!==key?<p>Searching academic records…</p>:result.error?<p>Live search unavailable. Use the search button to retry.</p>:<>{Object.entries(result.data||{}).flatMap(([group,value])=>(value.data||[]).map(r=><Link key={group+r.id} to={`/${group}/${r.id}`}><Icon name="search"/><span>{r.title||r.name}<small>{group}</small></span><Icon name="arrow_forward"/></Link>))}{!Object.values(result.data||{}).some(v=>v.data?.length)&&<p>No matching records.</p>}</>}</div>}
export function LiquidFeedback(){const [rating,setRating]=useState(()=>Number(localStorage.getItem('rc-local-rating'))||0);const [hover,setHover]=useState(0);const [reaction,setReaction]=useState(()=>localStorage.getItem('rc-local-reaction')||'');return <section className="crystal-feedback"><h2>How useful is this research experience?</h2><p>Your feedback is stored on this device.</p><div className="crystal-rating" onMouseLeave={()=>setHover(0)}>{[1,2,3,4,5].map(n=><button key={n} type="button" aria-label={`Rate ${n} out of 5`} aria-pressed={rating===n} onMouseEnter={()=>setHover(n)} onClick={()=>{setRating(n);localStorage.setItem('rc-local-rating',String(n))}} className={n<=(hover||rating)?'lit':''}><Icon name="star" filled={n<=(hover||rating)}/></button>)}</div><div className="crystal-dock">{[['favorite','Useful'],['local_fire_department','Relevant'],['bolt','Fast'],['auto_awesome','Insightful'],['star','Excellent']].map(([icon,label])=><button key={label} type="button" title={label} aria-label={label} aria-pressed={reaction===label} onClick={()=>{const next=reaction===label?'':label;setReaction(next);localStorage.setItem('rc-local-reaction',next)}}><Icon name={icon}/><small>{label}</small></button>)}</div></section>}
