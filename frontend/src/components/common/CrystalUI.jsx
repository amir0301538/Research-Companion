import {useEffect,useMemo,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../../services/api';
import Icon from './Icon';
import {themes,normalizeTheme,nextTheme,themeAssets} from './themeRegistry';
const THEME_STORAGE_KEY='rc-crystal-theme';
export function getStoredCrystalTheme(){try{return normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY))}catch{return 'glacier'}}
export function applyTheme(value){
 const theme=normalizeTheme(value); const assets=themeAssets(theme);
 document.documentElement.dataset.crystal=theme;
 try{localStorage.setItem(THEME_STORAGE_KEY,theme)}catch{}
 const favicon=document.querySelector('link[rel="icon"]');if(favicon)favicon.href=assets.iconSrc;
 window.dispatchEvent(new CustomEvent('rc-theme-change',{detail:assets}));
}
export function useCrystalTheme(){
 const [theme,setTheme]=useState(getStoredCrystalTheme);
 useEffect(()=>{const sync=e=>setTheme(normalizeTheme(e?.detail?.theme||getStoredCrystalTheme()));const storage=e=>{if(e.key===THEME_STORAGE_KEY||e.key===null){const next=getStoredCrystalTheme();document.documentElement.dataset.crystal=next;const icon=document.querySelector('link[rel="icon"]');if(icon)icon.href=themeAssets(next).iconSrc;setTheme(next)}};window.addEventListener('rc-theme-change',sync);window.addEventListener('storage',storage);sync();return()=>{window.removeEventListener('rc-theme-change',sync);window.removeEventListener('storage',storage)}},[]);
 return useMemo(()=>themeAssets(theme),[theme]);
}
const switchIcons=[
<><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10l4-1-1-4M20.5 14l-4 1 1 4M3.5 14l4 1-1 4M20.5 10l-4-1 1-4"/></>,
<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
<><path d="M2 17Q8 2 13 10T22 5M2 21Q8 8 13 15T22 10M2 12Q7 0 13 5T22 1"/></>,
<><path fill="currentColor" stroke="none" d="M19 15A9 9 0 0 1 9 3a9 9 0 1 0 10 12Z"/><path d="M19 2v6m-3-3h6"/></>,
<><path d="m12 2 8 6-3 12H7L4 8Zm0 0L8 8l4 12 4-12-4-6ZM4 8h16"/></>,
<><path d="M5 19C0 7 11 4 21 3c-1 13-8 19-16 16Zm0 0L17 7M9 15l-1-5m5 1 5 1"/></>];
const particlePoints=[[-5, -8, 12, -5, -8], [13, -13, 14, 1, -6], [32, -8, 10, -3, -9], [53, -14, 13, 2, -8], [74, -9, 10, 4, -8], [94, -12, 13, 4, -8], [103, 27, 9, 7, 0], [-4, 77, 11, -5, 7], [16, 97, 13, -3, 8], [39, 91, 10, 0, 7], [62, 98, 14, 3, 9], [85, 93, 10, 4, 8], [96, 75, 8, 6, 5]];
export function CrystalToggle(){
 const {theme}=useCrystalTheme();const index=themes.findIndex(t=>t.id===theme);const current=themes[index];const [open,setOpen]=useState(false);const host=useRef(null);const picker=useRef(null);
 useEffect(()=>{applyTheme(getStoredCrystalTheme())},[]);
 useEffect(()=>{const close=e=>{if(!host.current?.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[]);
 const choose=id=>{applyTheme(id);setOpen(false);picker.current?.focus()};
 return <div className="rc-theme-control" ref={host} onKeyDown={e=>{if(e.key==='Escape'&&open){e.stopPropagation();setOpen(false);picker.current?.focus()}}}>
 <button type="button" className={`rcfx-sw rcfx-${theme}${index%2?' rcfx-alt':''}`} aria-label={`Switch theme: ${current.name}. Next: ${themes[(index+1)%themes.length].name}`} title={`${current.name} — click for next theme`} onClick={()=>{setOpen(false);applyTheme(nextTheme(theme))}} style={{'--rim':current.rim,'--accent':current.accent,'--glow':current.glow,'--deep':current.deep}} onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',`${(e.clientX-r.left-r.width/2)/8}deg`)}} onPointerLeave={e=>e.currentTarget.style.setProperty('--tilt','0deg')}>
 <span className="rcfx-crest" aria-hidden="true"/><span className="rcfx-outside" aria-hidden="true">{particlePoints.map(([x,y,s,dx,dy],j)=><i key={j} className="rcfx-particle" style={{'--x':`${x}%`,'--y':y<0?`${y}px`:`${y}%`,'--size':`${s}px`,'--dx':`${dx}px`,'--dy':`${dy}px`,'--rot':`${j*37}deg`,'--time':`${2.2+j%4*.4}s`,'--delay':`${-j*.29}s`}}/>)}</span>
 <span className="rcfx-chamber" aria-hidden="true"><i className="rcfx-beam"/><svg className="rcfx-mesh" viewBox="0 0 130 45" preserveAspectRatio="none"><path d="M0 6 25 20 45 0 72 25 98 4 130 21M0 45 25 20 36 45 72 25 89 45 98 4M45 0 36 45M72 25 58 0 25 20" fill="none" stroke="currentColor" strokeWidth=".8"/></svg></span>
 <span className="rcfx-orb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{switchIcons[index]}</svg></span></button>
 <button ref={picker} type="button" className="rc-theme-picker-toggle" aria-label="Choose theme" aria-expanded={open} title="Choose any theme" onClick={()=>setOpen(v=>!v)}><Icon name="expand_more"/></button>
 <span className="rc-theme-current" role="status">{current.name} theme</span>
 {open&&<div className="rc-theme-picker" aria-label="Available themes"><p>Choose your theme</p>{themes.map(t=><button key={t.id} type="button" aria-pressed={theme===t.id} onClick={()=>choose(t.id)}><span className="rc-theme-dot" style={{background:`linear-gradient(135deg,${t.rim},${t.accent},${t.deep})`}}/><span className="rc-theme-option-name">{t.name}</span>{theme===t.id&&<Icon name="check"/>}</button>)}</div>}
 </div>;
}
export function LiveResults({query,category}){const [result,setResult]=useState({});const q=query?.trim()||'';const types={'Research Areas':'research-areas',Scholars:'researchers',Publications:'publications',Universities:'universities'};const type=types[category];const key=q+'|'+(type||'');useEffect(()=>{if(q.length<2)return;const c=new AbortController();const t=setTimeout(()=>api.get('/search',{params:{q,limit:3,page:1,...(type?{type}:{})},signal:c.signal}).then(({data})=>{if(!c.signal.aborted)setResult({key,data})}).catch(()=>{if(!c.signal.aborted)setResult({key,error:true})}),250);return()=>{clearTimeout(t);c.abort()}},[q,type,key]);if(q.length<2)return null;return <div className="crystal-results" aria-live="polite">{result.key!==key?<p>Searching academic records…</p>:result.error?<p>Live search unavailable. Use the search button to retry.</p>:<>{Object.entries(result.data||{}).flatMap(([group,value])=>(value.data||[]).map(r=><Link key={group+r.id} to={`/${group}/${r.id}`}><Icon name="search"/><span>{r.title||r.name}<small>{group}</small></span><Icon name="arrow_forward"/></Link>))}{!Object.values(result.data||{}).some(v=>v.data?.length)&&<p>No matching records.</p>}</>}</div>}
export function LiquidFeedback(){const [rating,setRating]=useState(()=>Number(localStorage.getItem('rc-local-rating'))||0);const [hover,setHover]=useState(0);const [reaction,setReaction]=useState(()=>localStorage.getItem('rc-local-reaction')||'');return <section className="crystal-feedback"><h2>How useful is this research experience?</h2><p>Your feedback is stored on this device.</p><div className="crystal-rating" onMouseLeave={()=>setHover(0)}>{[1,2,3,4,5].map(n=><button key={n} type="button" aria-label={`Rate ${n} out of 5`} aria-pressed={rating===n} onMouseEnter={()=>setHover(n)} onClick={()=>{setRating(n);localStorage.setItem('rc-local-rating',String(n))}} className={n<=(hover||rating)?'lit':''}><Icon name="star" filled={n<=(hover||rating)}/></button>)}</div><div className="crystal-dock">{[['favorite','Useful'],['local_fire_department','Relevant'],['bolt','Fast'],['auto_awesome','Insightful'],['star','Excellent']].map(([icon,label])=><button key={label} type="button" title={label} aria-label={label} aria-pressed={reaction===label} onClick={()=>{const next=reaction===label?'':label;setReaction(next);localStorage.setItem('rc-local-reaction',next)}}><Icon name={icon}/><small>{label}</small></button>)}</div></section>}
