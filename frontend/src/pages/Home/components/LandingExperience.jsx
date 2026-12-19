import CinematicVideoPlayer from './CinematicVideoPlayer';
import ResearchToolBanner from '../../../components/common/ResearchToolBanner';
import { useCrystalTheme } from '../../../components/common/CrystalUI';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon';
import ScholarAvatar from '../../../components/common/ScholarAvatar';
import { api } from '../../../services/api';
import { features } from './features';
export const steps = [
 ['Choose a Research Area','Explore organized academic disciplines and identify a topic that fits your interests.','category','/research-areas'],
 ['Discover Scholars & Publications','Explore scholar profiles, their publications and citation information to find relevant work.','manage_search','/researchers'],
 ['Understand Research Performance','Compare publication activity, citation indicators and university research performance.','analytics','/analytics'],
 ['Receive Relevant Recommendations','Use your selected research areas to discover relevant scholars, publications and universities.','recommend','/recommendations']
];
const workflowPhotos = [
 ['https://images.pexels.com/photos/16420237/pexels-photo-16420237.jpeg?auto=compress&cs=tinysrgb&w=1000','/landing/trends-preview.webp','Student studying academic literature in a library'],
 ['https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1000','/landing/scholars-preview.webp','Academic collaboration and discussion'],
 ['https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=1000','/landing/heis-preview.webp','Research data and analytics'],
 ['https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1000','/landing/scholars-preview.webp','Collaborative research planning']
];
function WorkflowPhoto({step}){const [src,fallback,alt]=workflowPhotos[step];return <img className="rc-slide-art rc-slide-photo" src={src} alt={alt} draggable={false} referrerPolicy="no-referrer" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='true';e.currentTarget.src=fallback;e.currentTarget.alt='Research Companion interface preview'}}}/>}
// Replace these URLs with the Research Companion social pages when available.
const socialLinks = [
 {name:'Instagram',url:'https://www.instagram.com/',brand:'instagram',path:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6-1h.01'},
 {name:'Facebook',url:'https://www.facebook.com/',brand:'facebook',path:'M14 22v-9h3l.5-4H14V7c0-1 .3-2 2-2h2V2h-3c-4 0-6 2-6 6v1H6v4h3v9Z'},
 {name:'LinkedIn',url:'https://www.linkedin.com/',brand:'linkedin',path:'M3 9h4v13H3zM5 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM10 9h4v2c1-2 3-2 4-2 4 0 4 3 4 6v7h-4v-7c0-2-1-3-2-3s-2 1-2 3v7h-4z'},
 {name:'YouTube',url:'https://www.youtube.com/',brand:'youtube',path:'M22 7c-.3-2-1-3-3-3H5C3 4 2 5 2 7v10c0 2 1 3 3 3h14c2 0 3-1 3-3ZM10 8l7 4-7 4Z'},
 {name:'X',url:'https://x.com/',brand:'x',path:'M3 2h5l13 20h-5L3 2Zm18 0L3 22'}
];
function CarouselSocial(){
 const [open,setOpen]=useState(false);const ref=useRef(null);const trigger=useRef(null);
 useEffect(()=>{function outside(e){if(!ref.current?.contains(e.target))setOpen(false)}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 return <div ref={ref} className={`rc-social-rail ${open?'is-open':''}`} onPointerEnter={e=>{if(e.pointerType==='mouse')setOpen(true)}} onPointerLeave={e=>{if(e.pointerType==='mouse'&&!ref.current?.contains(document.activeElement))setOpen(false)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}}}>
 <button ref={trigger} type="button" className="rc-social-trigger" aria-label="Social media links" aria-expanded={open} aria-controls="rc-carousel-social-links" onClick={e=>setOpen(v=>e.detail>0&&window.matchMedia('(hover:hover) and (pointer:fine)').matches?true:!v)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m8 11 8-5M8 13l8 5" stroke="currentColor" strokeWidth="2.4"/><circle cx="5" cy="12" r="3" fill="#fff"/><circle cx="19" cy="4" r="3" fill="#fff"/><circle cx="19" cy="20" r="3" fill="#fff"/></svg></button>
 <div id="rc-carousel-social-links" className="rc-social-links" aria-hidden={!open}>{socialLinks.map((item,i)=><a key={item.brand} className={`rc-social-link rc-social-${item.brand}`} style={{'--rc-social-delay':`${i*35}ms`}} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name} title={item.name} tabIndex={open?0:-1}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.path} fill={item.brand==='instagram'||item.brand==='x'?'none':'currentColor'} stroke={item.brand==='instagram'||item.brand==='x'?'currentColor':'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fillRule="evenodd"/></svg></a>)}</div></div>
}

export function WorkflowCarousel(){
 const [index,setIndex]=useState(1); const [moving,setMoving]=useState(false); const [snap,setSnap]=useState(false); const touch=useRef(null); const suppress=useRef(false);
 const slides=[steps[3],...steps,steps[0]]; const active=(index+3)%4;
 function move(n){if(moving || snap || n<0 || n>5 || n===index)return;setMoving(true);setIndex(n)}
 useEffect(()=>{if(moving || snap || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setTimeout(()=>move(index+1),1800);return()=>clearTimeout(t)},[index,moving,snap]);
 useEffect(()=>{if(!moving)return;const t=setTimeout(()=>{if(index===0 || index===5){setSnap(true);setIndex(index===0?4:1)}setMoving(false)},560);return()=>clearTimeout(t)},[index,moving]);
 useEffect(()=>{if(!snap)return;const t=setTimeout(()=>setSnap(false),60);return()=>clearTimeout(t)},[snap]);
 return <section className="rc-wrap rc-carousel" id="overview" aria-label="Research workflow carousel">
 <CarouselSocial/>
 <div className="rc-slide-window" onPointerDown={e=>{touch.current=e.clientX;suppress.current=false}} onPointerUp={e=>{if(touch.current!==null && Math.abs(e.clientX-touch.current)>45){suppress.current=true;move(index+(e.clientX<touch.current?1:-1))}touch.current=null}} onPointerCancel={()=>{touch.current=null}} onDragStart={e=>e.preventDefault()}>
 <div className={`rc-slide-track ${snap?'rc-slide-snap':''}`} style={{transform:`translate3d(-${index*100}%,0,0)`}}>{slides.map((step,i)=><Link key={i} tabIndex={i===index?0:-1} aria-hidden={i!==index} className="rc-slide" to="/workflow" onClick={e=>{if(suppress.current){e.preventDefault();suppress.current=false}}}><div className="rc-slide-copy"><div className="rc-step-title"><span className="rc-step-number"><small>STEP</small><strong>{String(steps.indexOf(step)+1).padStart(2,"0")}</strong></span><h1>{step[0]}</h1></div><p>{step[1]}</p><span className="rc-cta">Explore the four steps <Icon name="arrow_forward"/></span></div><WorkflowPhoto step={steps.indexOf(step)}/></Link>)}</div></div>
 <button type="button" className="rc-carousel-arrow rc-carousel-prev" aria-label="Previous slide" onClick={()=>move(index-1)}><Icon name="chevron_left"/></button><button type="button" className="rc-carousel-arrow rc-carousel-next" aria-label="Next slide" onClick={()=>move(index+1)}><Icon name="chevron_right"/></button><div className="rc-carousel-dots" aria-label="Select slide">{steps.map((step,i)=><button type="button" key={step[0]} className={i===active?'active':''} aria-label={`Slide ${i+1}`} aria-current={i===active?'true':undefined} onClick={()=>move(i+1)}/>)}</div></section>
}
function FeatureCard({f}){return <Link className="rc-service" to={f.to}><span className="rc-service-icon"><img src={`/landing/icon-${f.icon}.svg`} alt=""/></span><h3>{f.title}</h3><p>{f.description}</p><span className="rc-card-link">{f.label} <Icon name="arrow_forward"/></span></Link>}
export function ServiceCards(){const track=useRef(null);const [edges,setEdges]=useState([true,false]);function sync(){const el=track.current;if(el)setEdges([el.scrollLeft<2,el.scrollLeft+el.clientWidth>=el.scrollWidth-2])}useEffect(()=>{const el=track.current;const observer=new ResizeObserver(sync);observer.observe(el);sync();return()=>observer.disconnect()},[]);function move(dir){const el=track.current;const width=el.firstElementChild.getBoundingClientRect().width+18;el.scrollBy({left:dir*width,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}return <section id="services" className="rc-wrap rc-section rc-services-panel"><div className="rc-services-heading"><span aria-hidden="true" className="rc-services-heading-icon"><Icon name="auto_stories"/></span><h2>Our Services</h2><p>Explore the tools that support every stage of your research.</p></div><div className="rc-service-slider"><button className="rc-slider-arrow" disabled={edges[0]} aria-label="Previous services" onClick={()=>move(-1)}><Icon name="chevron_left"/></button><div className="rc-service-track" ref={track} onScroll={sync}>{features.map(f=><FeatureCard key={f.title} f={f}/>)}</div><button className="rc-slider-arrow" disabled={edges[1]} aria-label="Next services" onClick={()=>move(1)}><Icon name="chevron_right"/></button></div><p className="rc-slider-hint">Swipe or use the arrows to explore more services</p></section>}
const discoveryHighlights=[
 {title:'Trending Research Areas',to:'/trends',image:'trends-preview',icon:'trending_up',description:'Discover emerging research directions and publication trends.'},
 {title:'Influential Research Scholars',to:'/rankings/researchers',image:'scholars-preview',icon:'school',description:'Explore scholar rankings by citations, publications and h-index.'},
 {title:'Influential HEIs',to:'/rankings/universities',image:'heis-preview',icon:'account_balance',description:'Compare universities and explore institutional research performance.'}
];
function HighlightData({kind}) {
 const [state,setState]=useState({loading:true});
 useEffect(()=>{const controller=new AbortController();
 const endpoint=kind==='trends'?'/analytics/research-trends':`/rankings/${kind}`;
 const params=kind==='trends'?{}:{metric:kind==='researchers'?'citations':'publications',page:1,limit:3};
 api.get(endpoint,{params,signal:controller.signal}).then(({data})=>{if(!controller.signal.aborted)setState({data})}).catch(()=>{if(!controller.signal.aborted)setState({error:true})});
 return ()=>controller.abort();},[kind]);
 const trends=kind==='trends';
 const rows=trends?[...(state.data?.publicationsByYear??[])].filter(r=>r.year!=null).sort((a,b)=>Number(b.year)-Number(a.year)).slice(0,3):(state.data?.data??[]).slice(0,3);
 const max=Math.max(1,...rows.map(r=>Number(trends?r.count:r.value)||0));
 return <div className="rc-live-preview"><div className="rc-live-label"><span className="rc-live-dot"/>{trends?'Recent publication activity':kind==='researchers'?'Top scholars · citations':'Top HEIs · collected publications'}</div>
 {state.data?.source==='mock'&&<small>Sample dataset</small>}
 {state.loading?<p role="status">Loading research data…</p>:state.error?<p>Data temporarily unavailable. Explore the full section.</p>:!rows.length?<p>No recorded results yet.</p>:<div className="rc-live-rows">{rows.map((row,i)=>{const value=trends?row.count:row.value;return <div className="rc-live-row" key={trends?row.year:row.entity.id}><div className="rc-live-row-top">{!trends&&<span className="rc-live-rank">{row.rank??i+1}</span>}{kind==='researchers'&&<ScholarAvatar record={row.entity} size="sm"/>}<span className="rc-live-name">{trends?row.year:row.entity.name}</span><strong>{value==null?'Not recorded':Number(value).toLocaleString()}</strong></div>{value!=null&&<div className="rc-live-meter"><span style={{width:`${Math.max(0,Number(value))/max*100}%`}}/></div>}</div>})}</div>}
 {trends&&<small>Dataset-wide counts; not area-specific rankings.</small>}</div>;
}
export function ExploreCards(){return <section className="rc-wrap rc-section rc-discovery-highlights"><h2>Research Highlights</h2><div className="rc-highlight-grid">{discoveryHighlights.map((item,i)=><Link key={item.to} className="rc-highlight-card" to={item.to}><div className="rc-highlight-copy"><span className="rc-highlight-icon"><Icon name={item.icon}/></span><h3>{item.title}</h3><p>{item.description}</p><HighlightData kind={['trends','researchers','universities'][i]}/><span className="rc-highlight-link">Explore <Icon name="arrow_forward"/></span></div></Link>)}</div></section>}
export function IntroVideo(){return <section className="rc-wrap rc-intro"><div><span className="rc-eyebrow">ACADEMIC DISCOVERY</span><h2>How to use Research Companion?</h2><p>Follow the guided walkthrough to find scholars, explore publications, review research trends and discover recommendations.</p><Link className="rc-cta" to="/register">Start your research journey</Link></div><div><CinematicVideoPlayer /></div></section>}
const defaultUniversity = "Riphah International University, Islamabad, Pakistan";
const universityQuery = u => [u.name, u.city, 'Pakistan'].filter(Boolean).join(', ');
const mapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
let mapsPromise;
function loadGoogleMaps(){
 if(window.google?.maps?.Map) return Promise.resolve(window.google.maps);
 if(!mapsPromise) mapsPromise = new Promise((resolve,reject)=>{
  const callback = '__rcGoogleMapsReady';
  const script = document.createElement('script');
  window[callback] = ()=>{delete window[callback];resolve(window.google.maps)};
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapsKey)}&loading=async&callback=${callback}`;
  script.async = true;
  script.onerror = ()=>{delete window[callback];script.remove();mapsPromise=undefined;reject(new Error('Google Maps could not load'))};
  document.head.appendChild(script);
 });
 return mapsPromise;
}
function MultiUniversityMap({records,location,selected,onFailure}){
 const host=useRef(null), instance=useRef(null), positions=useRef(new Map()), userMarker=useRef(null), selectedRef=useRef(selected), [ready,setReady]=useState(false);
 selectedRef.current=selected;
 useEffect(()=>{let active=true;let markers=[];let map;
  loadGoogleMaps().then(async maps=>{
   if(!active)return;
   map=new maps.Map(host.current,{center:{lat:30.3753,lng:69.3451},zoom:5,mapTypeControl:false,streetViewControl:false});
   instance.current=map;positions.current=new Map();setReady(true);
   const geocoder=new maps.Geocoder(),bounds=new maps.LatLngBounds();
   await Promise.all(records.map(async u=>{try{
    const query=universityQuery(u), result=await geocoder.geocode({address:query});
    if(!active||!result.results.length)return;
    const point=result.results[0].geometry.location;
    positions.current.set(query,point);bounds.extend(point);
    const marker=new maps.Marker({map,position:point,title:u.name});markers.push(marker);
    const content=document.createElement('div');content.textContent=u.name;const info=new maps.InfoWindow({content});
    marker.addListener('click',()=>info.open({map,anchor:marker}));
   }catch{/* A failed geocode must not prevent remaining institutions from rendering. */}}));
   if(active&&positions.current.size){const target=positions.current.get(selectedRef.current);if(target){map.setCenter(target);map.setZoom(14)}else{map.fitBounds(bounds);if(positions.current.size===1)map.setZoom(14)}}
   if(active&&records.length&&!positions.current.size)onFailure();
  }).catch(()=>{if(active)onFailure()});
  return()=>{active=false;markers.forEach(m=>m.setMap(null));userMarker.current?.setMap(null);userMarker.current=null;instance.current=null;};
 },[records,onFailure]);
 useEffect(()=>{if(!ready||!instance.current||!location||!window.google?.maps)return;
  const [lat,lng]=location.split(',').map(Number);const maps=window.google.maps;
  userMarker.current?.setMap(null);userMarker.current=new maps.Marker({map:instance.current,position:{lat,lng},title:'Your current location',icon:{path:maps.SymbolPath.CIRCLE,scale:9,fillColor:'#5546bc',fillOpacity:1,strokeColor:'#fff',strokeWeight:3}});
  return()=>{userMarker.current?.setMap(null);userMarker.current=null};
 },[ready,location,records]);
 useEffect(()=>{if(!ready||!instance.current)return;const point=selected===location&&location?{lat:Number(location.split(',')[0]),lng:Number(location.split(',')[1])}:positions.current.get(selected);if(point){instance.current.panTo(point);instance.current.setZoom(14)}},[selected,location,ready]);
 return <div className="rc-map-canvas" ref={host} aria-label="Google Maps showing university locations"/>;
}
export function UniversityMap(){const [records,setRecords]=useState([]);const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);const [source,setSource]=useState('');const [loaded,setLoaded]=useState(false);const [selected,setSelected]=useState(defaultUniversity);const [location,setLocation]=useState(null);const [status,setStatus]=useState('');const [mapFailed,setMapFailed]=useState(false);
 const onFailure=useRef(()=>setMapFailed(true)).current;
 useEffect(()=>{const c=new AbortController();
  setError('');setLoaded(false);setMapFailed(false);
  async function fetchRecords(){
   try { const {data:result}=await api.get('/map/universities',{signal:c.signal});
    if(!Array.isArray(result?.data))throw new Error('Invalid university map response');
    return result;
   } catch(e) {
    if(c.signal.aborted||e.response?.status!==404)throw e;
    // Older gateway versions retain the original catalog API.
    let page=1,all=[],result;
    do {const {data}=await api.get('/catalog/universities',{params:{page,limit:10,sortBy:'name',sortOrder:'asc'},signal:c.signal});
     result=data;if(!Array.isArray(result?.data)||!Number.isInteger(result?.pagination?.totalPages))throw new Error('Invalid university catalog response');
     all.push(...result.data);page++;
    }while(page<=result.pagination.totalPages);
    return {data:all,source:result.source};
   }
  }
  (async()=>{try{
   let result;
   for(let tries=0;tries<2;tries++){
    try {result=await fetchRecords();break;} catch(e){if(c.signal.aborted||tries===1||[400,401,403].includes(e.response?.status))throw e;}
   }
   if(c.signal.aborted)return;
   const all=result.data.filter(u=>u&&u.id!=null&&typeof u.name==='string'&&u.name.trim());
   const riphah=all.find(u=>/riphah international university/i.test(u.name)&&/islamabad/i.test(u.city||u.name))||all.find(u=>/riphah international university/i.test(u.name));
   setRecords(riphah?[riphah,...all.filter(u=>u!==riphah)]:all);
   setSource(result.source||'');
   if(riphah)setSelected(previous=>previous===defaultUniversity?universityQuery(riphah):previous);
   setLoaded(true);
  }catch(e){if(!c.signal.aborted){const code=e.response?.status;setError(code?`University data unavailable (HTTP ${code}).`:'Could not reach the university service.');setLoaded(true);console.error('University map request failed',code||e.code||e.message);}}})();
  return()=>c.abort();
 },[attempt]);
 function locate(){if(!navigator.geolocation){setStatus('Location is not available in this browser.');return}setStatus('Requesting location…');navigator.geolocation.getCurrentPosition(p=>{const value=`${p.coords.latitude},${p.coords.longitude}`;setLocation(value);setSelected(value);setStatus('Your location is selected on the map.')},()=>setStatus('Location permission denied or unavailable.'),{timeout:12000})}
 const multi=Boolean(mapsKey&&!mapFailed&&loaded&&records.length);
 return <section id="universities-map" className="rc-wrap rc-section"><span className="rc-eyebrow">ACADEMIC NETWORK</span><h2>Explore universities on the map</h2><div className="rc-map-grid"><div className="rc-map-list"><button className="rc-cta" onClick={locate}><Icon name="my_location"/> Use my location</button>{location&&<button onClick={()=>setSelected(location)}>Show my location</button>}<p role="status">{status}</p>{error&&<div role="alert"><p>{error} {records.length?'Showing previously loaded locations.':'Check the backend and Oracle connection.'}</p><button type="button" onClick={()=>setAttempt(n=>n+1)}>Retry university list</button></div>}{source==='mock'&&<p>Sample university locations (demo data).</p>}{!loaded?<p>Loading universities…</p>:!records.length?(error?null:<p>No universities found in the dataset.</p>):records.map(u=><button key={u.id} className={selected===universityQuery(u)?'selected':''} onClick={()=>setSelected(universityQuery(u))}><Icon name="account_balance"/> {u.name}{u.city?` · ${u.city}`:''}</button>)}</div>{multi?<MultiUniversityMap records={records} location={location} selected={selected} onFailure={onFailure}/>:<iframe title="Google Maps university location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(selected)}&output=embed`}/>}</div><p className="rc-note">{multi?'Select a university marker or use your location to explore the academic network.':'Select a university or your location to display it on Google Maps.'}</p></section>}
const stepDetails=[['Browse the research area catalog','Identify a field aligned with your interests','Explore related academic work'],['Browse all scholar profiles','Review publication and citation records','Explore relevant publications'],['Review publication activity and citation indicators','Explore research trends across areas','Compare university research performance'],['Select your research interests','Explore relevant scholars and publications','Review suggested universities']];
export function WorkflowPage(){const {theme}=useCrystalTheme();return <main className="rc-landing rc-workflow"><section className="rc-wrap rc-section"><div className="rc-workflow-heading"><Link to="/" className="rc-back">← Back to home</Link><span className="rc-eyebrow">THE RESEARCH COMPANION METHOD</span><h1>From curiosity to research direction.</h1><p>Four connected steps to help novice researchers discover and evaluate academic work.</p><div className="rc-step-nav">{steps.map((s,i)=><a key={s[0]} href={`#workflow-${i+1}`}><b>0{i+1}</b> {s[0]}</a>)}</div></div><div className="rc-workflow-list">{steps.map((s,i)=><article id={`workflow-${i+1}`} className="rc-workflow-step" key={s[0]}><img src={`/landing/step-${i+1}-${theme}.svg`} alt=""/><div><span className="rc-eyebrow">STEP 0{i+1}</span><h2>{s[0]}</h2><p>{s[1]}</p><ul>{stepDetails[i].map(t=><li key={t}><Icon name="check_circle"/> {t}</li>)}</ul><Link className="rc-cta" to={s[3]}>Explore this step <Icon name="arrow_forward"/></Link></div></article>)}</div></section></main>}
export function ScraperPage(){
  const frame = useRef(null);
  const [height,setHeight] = useState(720);
  const [online,setOnline] = useState(false);
  const origin = 'http://127.0.0.1:8770';
  useEffect(()=>{
    function receive(e){
      if(e.origin !== origin || e.source !== frame.current?.contentWindow) return;
      if(e.data?.type === 'rc-scraper-height' && Number.isFinite(e.data.height)){
        setHeight(Math.min(20000,Math.max(120,Math.ceil(e.data.height))));
        setOnline(true);
      }
    }
    window.addEventListener('message',receive);
    return ()=>window.removeEventListener('message',receive);
  },[]);
  return <main className="rc-tool-page rc-scraper-page"><ResearchToolBanner icon="manage_search" label="Data acquisition" title="Google Scholar Scraper" description="Collect researcher profiles, publications and citation data in one organized workspace."/><section className="rc-scraper-workspace">
    {!online && <p role="status">Start the local website scraper service (START_WEBSITE_SCRAPER.bat) if the workspace below does not load. <button type="button" onClick={()=>{if(frame.current)frame.current.src=origin+'/scraper';}}>Retry connection</button></p>}
    <iframe ref={frame} title="Google Scholar Scraper" src={origin+'/scraper'} style={{width:'100%',height,border:0,display:'block'}} />
  </section></main>;
}
