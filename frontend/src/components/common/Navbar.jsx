import {CrystalToggle,useCrystalTheme} from './CrystalUI';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signOutDemo } from '../../redux/slices/authSlice';
import { clearPreferences } from '../../redux/slices/preferencesSlice';
import { clearAccessToken } from '../../services/api';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import Icon from './Icon';
import './navigation-and-highlights-polish.css';
export const publicLinks=[['/','Home'],['/scraper','Data scraper'],['/workflow','How it works'],['/trends','Trending areas'],['/researchers','Scholars'],['/rankings/researchers','Influential scholars'],['/publications','Publications'],['/universities','Universities'],['/rankings/universities','University performance'],['/analytics','Analytics'],['/recommendations','Recommendations']];
const personalLinks=[['/research-areas','Research areas'],['/favourites','Favourites'],['/interests','My research interests'],['/recommendations/history','Recommendation history'],['/profile','My profile']];
const navigation = [
 {label:'Home',icon:'home',to:'/'},
 {label:'Data scraper',icon:'manage_search',to:'/scraper'},
 {label:'Research discovery',shortLabel:'Discover',icon:'travel_explore',links:[['/trends','Trending research areas','trending_up'],['/research-areas','All research areas','category'],['/publications','Publications','auto_stories']]},
 {label:'Scholars',icon:'school',links:[['/researchers','All scholars','school'],['/rankings/researchers','Influential scholars','emoji_events']]},
 {label:'Universities',icon:'account_balance',links:[['/universities','All universities','account_balance'],['/rankings/universities','University performance','leaderboard']]},
 {label:'Research tools',shortLabel:'Tools',icon:'analytics',links:[['/analytics','Research analytics','analytics'],['/recommendations','Recommendations','recommend']]},
 {label:'How it works',icon:'route',to:'/workflow'}
];
function matches(path,to){return to==='/'?path==='/':path===to||path.startsWith(to+'/')}
function MainNavigation(){
 const {pathname}=useLocation();const [expanded,setExpanded]=useState(null);const ref=useRef(null);
 useEffect(()=>{setExpanded(null)},[pathname]);
 useEffect(()=>{const close=e=>{if(!ref.current?.contains(e.target))setExpanded(null)};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[]);
 useEffect(()=>{const nav=ref.current;if(!nav)return;const update=()=>{const active=nav.querySelector(':scope > .rc-nav-active, :scope > .rc-nav-group > .rc-nav-active');if(!active){nav.style.setProperty('--lens-opacity','0');return}const a=active.getBoundingClientRect(),b=nav.getBoundingClientRect();nav.style.setProperty('--lens-x',`${a.left-b.left}px`);nav.style.setProperty('--lens-y',`${a.top-b.top}px`);nav.style.setProperty('--lens-w',`${a.width}px`);nav.style.setProperty('--lens-h',`${a.height}px`);nav.style.setProperty('--lens-opacity','1')};update();const observer=new ResizeObserver(update);observer.observe(nav);return()=>observer.disconnect()},[pathname]);
 const items=navigation;
 return <nav ref={ref} className="rc-top-nav rc-grouped-nav" aria-label="Main navigation" onKeyDown={e=>{if(e.key==='Escape'){setExpanded(null);e.target.closest('.rc-nav-group')?.querySelector('button')?.focus()}}}>{items.map(item=>item.to?<NavLink key={item.label} end={item.to==='/'} to={item.to} className={({isActive})=>isActive?'rc-nav-active':''}><Icon name={item.icon}/><span>{item.label}</span></NavLink>:<div className="rc-nav-group" key={item.label}><button type="button" className={item.links.some(([to])=>matches(pathname,to))?'rc-nav-active':''} aria-expanded={expanded===item.label} aria-label={item.label} title={item.shortLabel?item.label:undefined} onClick={()=>setExpanded(v=>v===item.label?null:item.label)}><Icon name={item.icon}/><span className="rc-nav-label">{item.shortLabel?<><span className="rc-nav-label-full">{item.label}</span><span className="rc-nav-label-compact" aria-hidden="true">{item.shortLabel}</span></>:item.label}</span><Icon name="expand_more" className="rc-nav-chevron"/></button>{expanded===item.label&&<div className="rc-nav-dropdown">{item.links.map(([to,label,icon])=><NavLink key={to} to={to} onClick={()=>setExpanded(null)} className={({isActive})=>isActive?'rc-nav-active':''}><Icon name={icon}/><span>{label}</span></NavLink>)}</div>}</div>)}</nav>
}
export default function Navbar(){
 const {brandSrc}=useCrystalTheme();
 const user=useSelector(state=>state.auth.user); const dispatch=useDispatch(); const navigate=useNavigate(); const location=useLocation();
 const [navOpen,setNavOpen]=useState(false);
 useEffect(()=>setNavOpen(false),[location.pathname]);
 const [menu,setMenu]=useState(null); const open=menu===location.key; const accountRef=useRef(null);
 useEffect(()=>{const close=e=>{if(!accountRef.current?.contains(e.target))setMenu(null)};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[]);
 const initials=(user?.name||'Research Scholar').trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join('');
 function logout(){clearAccessToken();dispatch(signOutDemo());dispatch(clearPreferences());setMenu(null);navigate('/login',{replace:true});}
 return <header className={`rc-public-header rc-unified-header ${user?"rc-member-header":""} ${navOpen?"rc-mobile-open":""}`}><div className="rc-header-row"><Link to="/" className="rc-brand"><img className="rc-original-logo" src={brandSrc} alt="Research Companion"/></Link><MainNavigation/><div className="rc-account"><CrystalToggle/>{user ? <><div className="rc-member-account" ref={accountRef} onKeyDown={e=>{if(e.key==='Escape'){setMenu(null);accountRef.current?.querySelector('button')?.focus()}}}><button type="button" className="rc-avatar-trigger" aria-label="Account menu" title={user.name||'My account'} aria-expanded={open} onClick={()=>setMenu(open?null:location.key)}><span className="rc-avatar-initials" aria-hidden="true">{initials||<Icon name="person"/>}</span><span className="rc-avatar-dot" aria-hidden="true"/></button>{open&&<div className="rc-member-menu"><div className="rc-account-summary"><strong>{user.name||'My account'}</strong><small>{user.role==='ADMIN'?'Administrator':'Research scholar'}</small></div>{(user.role==='ADMIN'?[['/admin','Administrator dashboard']]:personalLinks).map(([to,label])=><Link key={to} to={to} onClick={()=>setMenu(null)}>{label}</Link>)}<button type="button" onClick={logout}>Sign out</button></div>}</div></>:<><Link to="/login">Log in</Link><Link className="rc-cta" to="/register">Sign up</Link></>}<button type="button" className="rc-mobile-nav-toggle" aria-expanded={navOpen} aria-label="Toggle navigation" onClick={()=>setNavOpen(v=>!v)}><Icon name={navOpen?"close":"menu"}/></button></div></div></header>
}
