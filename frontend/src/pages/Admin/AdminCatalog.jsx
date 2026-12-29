import {useEffect,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import Icon from '../../components/common/Icon';
import ScholarAvatar from '../../components/common/ScholarAvatar';
import UniversityInitials from '../../components/common/UniversityInitials';
import ResearchAreaIcon from '../../components/common/ResearchAreaIcon';
import PublicationArea from '../../components/common/PublicationArea';
import {academicSource,academicSourceDestination} from '../../utils/academicSource';
import {AdminTitle,AdminPanel,AdminLink,AdminRefresh,AdminEmpty,useAdminData,fmt} from './AdminUI';
import {DataMetadata} from './AdminReadOnly';

const definitions={
 researchers:{icon:'school',noun:'scholars',headings:['Scholar','University','Publications','Citations','h-index','Status','Actions'],sort:[['name','Name A–Z'],['citations','Most cited'],['publications','Most publications'],['hIndex','Highest h-index']]},
 publications:{icon:'menu_book',noun:'publications',headings:['Publication','Research area','Year','Citations','Actions'],sort:[['year','Most recent'],['name','Title A–Z'],['citations','Most cited']]},
 universities:{icon:'account_balance',noun:'universities',headings:['University','City / location','Scholars','Publications','Citations','Actions'],sort:[['name','Name A–Z'],['scholars','Most scholars'],['publications','Most publications'],['citations','Most cited']]},
 'research-areas':{icon:'category',noun:'research areas',headings:['Research area','Scholars','Publications','HEIs','Citations','Actions'],sort:[['name','Name A–Z'],['scholars','Most scholars'],['publications','Most publications']]},
};
const detail=(type,r)=>'/'+type+'/'+encodeURIComponent(r.id);
function RecordRow({record:r,type}){
 const label=r.title||r.name||'Unnamed record';
 const profile=type==='researchers'&&academicSource(r,true);
 const source=type==='publications'&&academicSourceDestination(r);
 const avatar=type==='researchers'?<ScholarAvatar record={r} size="sm"/>:type==='universities'?<UniversityInitials name={r.name}/>:type==='research-areas'?<ResearchAreaIcon name={r.name}/>:<span className="rc-admin-record-icon"><Icon name="description"/></span>;
 return <tr><td><Link className="rc-admin-table-name" to={detail(type,r)}>{avatar}<div><strong>{label}</strong><small>{type==='publications'?(r.venue||'Venue not recorded'):(type==='research-areas'&&r.category?r.category+' · '+r.id:type==='universities'&&r.shortName?r.shortName+' · '+r.id:r.id||'')}</small></div></Link></td>
 {type==='researchers'?<><td>{r.universityName||'Not recorded'}</td><td className="numeric">{fmt(r.publications)}</td><td className="numeric">{fmt(r.citations)}</td><td className="numeric">{fmt(r.hIndex)}</td><td>{r.status||'—'}</td></>:type==='publications'?<><td><PublicationArea record={r}/></td><td className="numeric">{r.year??'—'}</td><td className="numeric">{fmt(r.citations)}</td></>:type==='universities'?<><td>{r.city||r.location||'Not recorded'}</td><td className="numeric">{fmt(r.scholars)}</td><td className="numeric">{fmt(r.publications)}</td><td className="numeric">{fmt(r.citations)}</td></>:<><td className="numeric">{fmt(r.scholars)}</td><td className="numeric">{fmt(r.publications)}</td><td className="numeric">{fmt(r.universities)}</td><td className="numeric">{fmt(r.citations)}</td></>}
 <td><div className="rc-admin-row-actions"><Link to={detail(type,r)} title="View details"><Icon name="open_in_new"/>Details</Link>{profile&&<Link to={'/admin/acquisition?profile='+encodeURIComponent(profile)}><Icon name="manage_search"/>Manage profile</Link>}{source&&<a href={source.url} target="_blank" rel="noreferrer"><Icon name="link"/>{source.kind==='search'?'Find source':'Source'}</a>}</div></td></tr>;
}
export default function AdminCatalog({title,type,issuesOnly}){
 const config=definitions[type];
 const [url,setUrl]=useSearchParams();
 const q=url.get('q')||'',sort=config.sort.some(([s])=>s===url.get('sort'))?url.get('sort'):config.sort[0][0];
 const limit=[10,20,50].includes(Number(url.get('limit')))?Number(url.get('limit')):20;
 const page=Math.max(1,parseInt(url.get('page'),10)||1);
 const [input,setInput]=useState(q),[refresh,setRefresh]=useState(0);
 useEffect(()=>setInput(q),[q]);
 function change(next){const params={q,sort,limit,page:1,...next};setUrl(Object.fromEntries(Object.entries(params).filter(([,v])=>v!=='')));}
 const state=useAdminData({records:['/admin/catalog/'+type,{q,page,limit,sortBy:sort,sortOrder:sort==='name'?'asc':'desc',...(issuesOnly?{researchAreaId:'unassigned'}:{})}],...(issuesOnly?{overview:['/admin/overview'],unassigned:['/admin/catalog/publications',{limit:1,researchAreaId:'unassigned'}]}:{})},refresh);
 const result=state.records?.data,pagination=result?.pagination;
 const total=pagination?.total, pages=Math.max(1,pagination?.totalPages||1);
 const retry=()=>setRefresh(n=>n+1);
 return <main className="rc-admin-page">
 <AdminTitle title={title} icon={config.icon} description={issuesOnly?'Review publications awaiting research-area assignment.':'Search and inspect '+config.noun+' in the current academic dataset.'}>
 <AdminRefresh onClick={retry} disabled={state.records?.loading}/>{type==='researchers'&&<AdminLink primary to="/admin/acquisition" icon="add">Collect scholar</AdminLink>}{issuesOnly&&<AdminLink primary to="/admin/classification">Classification</AdminLink>}
 </AdminTitle>
 {issuesOnly&&<AdminPanel title="Dataset quality"><DataMetadata data={state.overview?.data} unassigned={state.unassigned?.data?.pagination?.total}/></AdminPanel>}
 <section className="rc-admin-panel rc-admin-catalog">
 <form className="rc-admin-filterbar" onSubmit={e=>{e.preventDefault();change({q:input.trim()});}}>
 <label className="rc-admin-search"><Icon name="search"/><input aria-label={'Search '+config.noun} placeholder={'Search '+config.noun+'…'} value={input} maxLength={120} onChange={e=>setInput(e.target.value)}/></label>
 <button className="rc-admin-button primary" type="submit">Search</button><button className="rc-admin-button" type="button" onClick={()=>{setInput('');change({q:'',sort:config.sort[0][0],limit:20});}}>Clear</button>
 <label className="rc-admin-sort">Sort <select className="rc-admin-select" value={sort} onChange={e=>change({sort:e.target.value})}>{config.sort.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 </form>
 <div className="rc-admin-catalog-summary"><h2>{issuesOnly?'Unclassified publications':config.noun[0].toUpperCase()+config.noun.slice(1)}</h2><span>{typeof total==='number'?fmt(total)+' matching records':state.records?.error?'Records unavailable':'Loading records…'}</span></div>
 {state.records?.error?<AdminEmpty error onRetry={retry}/>:!result?<AdminEmpty/>:!result.data?.length?<AdminEmpty text="No matching records."/>:<div className="rc-admin-table-scroll"><table className="rc-admin-table"><thead><tr>{config.headings.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{result.data.map(r=><RecordRow record={r} type={type} key={r.id}/>)}</tbody></table></div>}
 {result&&<nav className="rc-admin-pagination" aria-label="Record pagination"><span>{total?fmt((page-1)*limit+1)+'–'+fmt(Math.min(page*limit,total))+' of '+fmt(total):'0 records'}</span><button type="button" className="rc-admin-button" disabled={page<=1} onClick={()=>change({page:page-1})}><Icon name="chevron_left"/>Previous</button><span>Page {page} of {pages}</span><button type="button" className="rc-admin-button" disabled={page>=pages} onClick={()=>change({page:page+1})}>Next<Icon name="chevron_right"/></button><label>Per page <select className="rc-admin-select" value={limit} onChange={e=>change({limit:Number(e.target.value)})}>{[10,20,50].map(n=><option key={n}>{n}</option>)}</select></label></nav>}
 </section>
 </main>;
}
