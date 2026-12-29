import {useEffect,useRef,useState} from 'react';
import {useSelector} from 'react-redux';
import {Link} from 'react-router-dom';
import {api} from '../../services/api';
import Icon from '../../components/common/Icon';
import ResearchToolBanner from '../../components/common/ResearchToolBanner';
import './scraper.css';

const initial={status:'Connecting…',progress_pct:0,running:false,events:[],metrics:{},operation:''};
const message=e=>e.response?.data?.message||'Could not connect to the scraper. Check the backend and Python setup.';
function Workspace({user,mode="collect",initialUrl=""}){
 const admin=user.role==='ADMIN';
 const [url,setUrl]=useState(initialUrl),[format,setFormat]=useState('CSV'),[manual,setManual]=useState(false);
 const [state,setState]=useState(initial),[exports,setExports]=useState([]),[error,setError]=useState(''),[ready,setReady]=useState(false),[pending,setPending]=useState(false),[dialog,setDialog]=useState(null);
 const wasRunning=useRef(null),alive=useRef(true),log=useRef(null);
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight;},[state.events]);
 useEffect(()=>{if(!dialog)return;const close=e=>{if(e.key==='Escape')setDialog(null);};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[dialog]);
 async function refreshExports(){const {data}=await api.get('/scraper/exports',{timeout:35000});if(alive.current)setExports(Array.isArray(data)?data:[]);}
 async function poll(){
  try{const {data}=await api.get('/scraper/state',{timeout:35000});if(!alive.current)return;setState(data);setReady(true);if(wasRunning.current===null||(wasRunning.current&&!data.running)){await refreshExports();}wasRunning.current=data.running;}
  catch(e){if(alive.current){setReady(false);setError(message(e));}}
 }
 useEffect(()=>{alive.current=true;let active=true,timer;async function tick(){if(!active)return;await poll();if(active)timer=setTimeout(tick,1300);}tick();return()=>{active=false;alive.current=false;clearTimeout(timer);};},[]);
 const locked=state.running||pending||!ready;
 async function start(operation,confirmed=false,confirmedUrl=url.trim()){
  setError('');setPending(true);
  try{await api.post('/scraper/start',{operation,url:confirmedUrl,format,manual:admin&&manual,confirm:confirmed},{timeout:35000});setState(s=>({...s,running:true,status:'Starting…',progress_pct:0,events:[],metrics:{},operation}));wasRunning.current=true;await poll();}
  catch(e){setError(message(e));}finally{setPending(false);}
 }
 async function requestDelete(){
  setError('');setPending(true);
  try{const {data}=await api.post('/scraper/delete-preview',{url:url.trim()},{timeout:35000});setDialog({operation:'delete',profile:data,url:url.trim()});}
  catch(e){setError(message(e));}finally{setPending(false);}
 }
 async function stop(){setPending(true);try{await api.post('/scraper/cancel',{});await poll();}catch(e){setError(message(e));}finally{setPending(false);}}
 async function download(path){
  try{const [folder,name]=path.split('/');const response=await api.get('/scraper/download/'+encodeURIComponent(folder)+'/'+encodeURIComponent(name),{responseType:'blob',timeout:35000});const href=URL.createObjectURL(response.data),a=document.createElement('a');a.href=href;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);}
  catch{setError('Could not download this export. Try again.');}
 }
 const metrics=state.metrics||{};
 return <>
 <div className={"rc-scraper-grid "+(mode==="import"?"rc-admin-import-monitor":"")}>
  {mode!=="import"&&<section className="rc-scraper-panel">
   <div className="rc-scraper-heading"><span className="rc-scraper-icon"><Icon name="person_search"/></span><div><h2>Collect a scholar profile</h2><p>{admin?"Collect profiles affiliated with the configured target universities.":"Collect any public Google Scholar profile, regardless of affiliation."}</p></div></div>
   <form className="rc-scraper-form" onSubmit={e=>{e.preventDefault();start('scrape');}}>
    <label>Google Scholar profile URL<input type="url" required value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://scholar.google.com/citations?user=…" disabled={locked}/></label>
    <div className="rc-scraper-fields"><label>Export format<select value={format} onChange={e=>setFormat(e.target.value)} disabled={locked}><option>CSV</option><option>JSON</option></select></label>
    {admin&&<label>Collection mode<select value={manual?'manual':'auto'} onChange={e=>setManual(e.target.value==='manual')} disabled={locked}><option value="auto">Automatic</option><option value="manual">Manual verification</option></select></label>}</div>
    {admin&&manual&&<p className="rc-scraper-note">Verification opens a browser on the backend computer. Complete the verification there if requested.</p>}
    <button type="submit" className="rc-scraper-primary" disabled={locked||!url.trim()}><Icon name="play_arrow"/> Start profile scraping</button>
   </form>
   {admin&&<div className="rc-scraper-admin-actions"><button disabled={locked} onClick={()=>setDialog({operation:'refresh'})}><Icon name="refresh"/> Refresh stored scholars</button><button className="rc-scraper-danger" disabled={locked||!url.trim()||!state.writes_enabled} onClick={requestDelete}><Icon name="delete"/> Delete scholar</button></div>}
  </section>}
  <section className="rc-scraper-panel">
   <div className="rc-scraper-heading"><span className="rc-scraper-icon"><Icon name="monitoring"/></span><div><h2>Extraction monitor</h2><p>Follow the live progress of the collection.</p></div></div>
   <div className="rc-scraper-status"><span role="status"><i className={state.running?'running':''}/>{state.status}</span><b>{Math.round(state.progress_pct||0)}%</b></div>
   <progress value={state.progress_pct||0} max="100" aria-label="Extraction progress"/>
   <div className="rc-scraper-metrics">{[['Researcher',metrics.researcher_name],['Publications found',metrics.publications_found],['Processed',metrics.publications_processed],['Operation',state.operation||'Idle']].map(([label,value])=><div key={label}><small>{label}</small><strong>{value??'—'}</strong></div>)}</div>
   <div className="rc-scraper-log-title"><h3>Activity log</h3><button disabled={!state.can_cancel||pending} onClick={stop}>Request stop</button></div>
   <pre ref={log} className="rc-scraper-log" aria-live="polite">{(state.events||[]).join('\n')||'Waiting for an operation…'}</pre>
  </section>
 </div>
 {error&&<div className="rc-scraper-error" role="alert"><Icon name="error_outline"/>{error}<button onClick={()=>{setError('');poll();}}>Retry connection</button></div>}
 <section className="rc-scraper-panel">
  <div className="rc-scraper-heading"><span className="rc-scraper-icon"><Icon name="folder_open"/></span><div><h2>Dataset exports</h2><p>{admin?"Download the target-university staging files.":"Download your own research exports."}</p></div></div>
  <div className="rc-scraper-exports">{exports.length?exports.map(path=><button key={path} onClick={()=>download(path)}><Icon name="description"/><span>{path.split('/').pop()}</span><Icon name="download"/></button>):<p className="rc-scraper-note">No exports yet.</p>}</div>
 </section>
 {admin&&<section className="rc-scraper-panel rc-scraper-dbsync"><div className="rc-scraper-heading"><span className="rc-scraper-icon"><Icon name="database"/></span><div><h2>Oracle database sync</h2><p>Import the generated CSV records into the website's Oracle database.</p>{ready&&!state.writes_enabled&&<p role="status">Oracle writes are disabled in the backend configuration.</p>}</div></div><button className="rc-scraper-primary" disabled={locked||!state.writes_enabled} onClick={()=>setDialog({operation:'database'})}><Icon name="cloud_upload"/> Load to Database</button></section>}
 {dialog&&<div className="rc-scraper-dialog-backdrop" onClick={()=>setDialog(null)}><section role="dialog" aria-modal="true" aria-labelledby="rc-scraper-dialog-title" className="rc-scraper-dialog" onClick={e=>e.stopPropagation()}>
  <h2 id="rc-scraper-dialog-title">{dialog.operation==='delete'?'Permanently delete scholar?':dialog.operation==='database'?'Load records to Oracle?':'Refresh all stored scholars?'}</h2>
  {dialog.operation==='delete'?<><p><b>{dialog.profile.scholar_name}</b> will be removed from Oracle and the active scraper dataset. The website will no longer list the scholar. Shared papers remain; exclusively linked papers and related preferences will be removed.</p><dl><div><dt>Staged publications</dt><dd>{dialog.profile.staged_publications}</dd></div><div><dt>Database publications</dt><dd>{dialog.profile.database_publications}</dd></div><div><dt>Exclusive publications to delete</dt><dd>{dialog.profile.exclusive_publications}</dd></div></dl><p>This cannot be undone from this screen.</p></>:<p>{dialog.operation==='database'?'Existing matching records may be updated. Confirm the import into your live database.':'Existing staged profile records will be refreshed.'}</p>}
  <div className="rc-scraper-dialog-actions"><button autoFocus onClick={()=>setDialog(null)}>Cancel</button><button className={dialog.operation==='delete'?'rc-scraper-danger':'rc-scraper-primary'} disabled={locked} onClick={()=>{const operation=dialog.operation,profileUrl=dialog.url||url.trim();setDialog(null);start(operation,true,profileUrl);}}>{dialog.operation==='delete'?'Delete permanently':'Confirm'}</button></div>
 </section></div>}
 </>;
}
export default function ScraperWorkspace({embedded=false,mode="collect",initialUrl=""}){
 const user=useSelector(s=>s.auth.user);
 if(embedded)return user?.role==="ADMIN"?<div className="rc-scraper-native"><Workspace key={user.id+":"+mode+":"+initialUrl} user={user} mode={mode} initialUrl={initialUrl}/></div>:null;
 return <main className="rc-tool-page rc-scraper-page"><ResearchToolBanner icon="manage_search" label="Data acquisition" title="Google Scholar Scraper" description="Collect researcher profiles, publications and citation data in one organized workspace."/>
 <div className="rc-scraper-native">{user?<Workspace key={user.id+':'+user.role} user={user}/>:<section className="rc-scraper-panel rc-scraper-signin"><Icon name="manage_search"/><h2>Start collecting research data</h2><p>Sign in to run the scraper and download your exports.</p><Link className="rc-scraper-primary" to="/login" state={{from:'/scraper'}}>Log in <Icon name="arrow_forward"/></Link></section>}</div></main>;
}
