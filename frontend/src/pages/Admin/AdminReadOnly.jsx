import {useState} from 'react';
import {Link} from 'react-router-dom';
import Icon from '../../components/common/Icon';
import ScholarAvatar from '../../components/common/ScholarAvatar';
import {AdminTitle,AdminPanel,AdminLink,AdminRefresh,AdminEmpty,MetricCard,useAdminData,classificationCounts,fmt,known} from './AdminUI';

const requests={
 overview:['/admin/overview'],
 unassigned:['/admin/catalog/publications',{limit:1,researchAreaId:'unassigned'}],
 recent:['/admin/catalog/publications',{limit:5,sortBy:'year',sortOrder:'desc'}],
 scholars:['/admin/catalog/researchers',{limit:5,sortBy:'citations',sortOrder:'desc'}],
 academic:['/health/academic'], analytics:['/health/analytics'], recommendations:['/health/recommendation'],
};
const tools=[
 ['travel_explore','Google Scholar Data','Collect target-university profiles','/admin/acquisition'],
 ['cloud_upload','Dataset Import','Load generated records into Oracle','/admin/import'],
 ['verified','Data Quality Review','Review unclassified records and missing metadata','/admin/quality'],
 ['category','Publication Classification','Review and run classification jobs','/admin/classification'],
];
export function Coverage({counts,loading=false}){
 if(!counts)return <AdminEmpty text={loading?'Loading classification coverage…':'Classification coverage unavailable.'} error={!loading}/>;
 const {percentage,classified,unassigned,total}=counts;
 return <div className="rc-admin-coverage"><div className="rc-admin-donut" role="img" aria-label={total?percentage+' percent classified':'No publications'} style={{'--coverage':percentage+'%'}}><div><strong>{total?percentage+'%':'—'}</strong><span>Classified</span></div></div><div className="rc-admin-coverage-legend"><div><i className="classified"/><span>Classified</span><b>{fmt(classified)}</b></div><div><i/><span>Unclassified</span><b>{fmt(unassigned)}</b></div><div className="total"><span>Total publications</span><b>{fmt(total)}</b></div></div></div>;
}
export function YearChart({series,unknown,loading=false}){
 const [range,setRange]=useState('8');
 const rows=Array.isArray(series)?series.filter(r=>known(r.year)&&known(r.count)).sort((a,b)=>a.year-b.year):[];
 const selected=range==='all'?rows:rows.slice(-Number(range));
 const maximum=Math.max(1,...selected.map(r=>r.count));
 return <AdminPanel title="Publication activity" description="Publications grouped by recorded publication year" action={<select aria-label="Publication activity range" className="rc-admin-select" value={range} onChange={e=>setRange(e.target.value)}><option value="8">Latest 8 recorded years</option><option value="all">All years</option></select>}>
 {selected.length?<div className="rc-admin-chart-scroll"><div className="rc-admin-chart" style={{minWidth:Math.max(0,selected.length*46)+'px'}}>{selected.map(r=><div className="rc-admin-chart-column" key={r.year} title={r.year+': '+fmt(r.count)+' publications'}><div className="rc-admin-bar-track"><span>{fmt(r.count)}</span><i style={{height:(r.count/maximum*100)+'%'}}/></div><b>{r.year}</b></div>)}</div></div>:<AdminEmpty error={!loading} text={loading?"Loading publication activity…":"Publication year data unavailable."}/>}
 <div className="rc-admin-chart-foot"><span><i/> Publications</span><span>Year not recorded: <b>{fmt(unknown)}</b></span></div></AdminPanel>;
}
export function DataMetadata({data,unassigned}){
 return <div className="rc-admin-info-list">{[
  ['Available citation total',data?.citations?.knownTotal],['Publications with recorded citations',data?.citations?.knownCount],['Publications without citation records',data?.citations?.unknownCount],['Publications without a recorded year',data?.unknownPublicationYear],['Unclassified publications',unassigned],
 ].map(([label,value])=><div key={label}><span>{label}</span><b>{fmt(value)}</b></div>)}</div>;
}
function ServiceStatus({name,entry}){
 const value=entry?.data;
 const ready=value?.ready===true;
 const text=entry?.error?'Unavailable':entry?.loading||!entry?'Checking…':ready?'Ready':value?.ready===false?'Not ready':'Unknown';
 return <div className="rc-admin-service"><span>{name}</span><span className={'rc-admin-status '+(ready?'good':entry?.error||value?.ready===false?'bad':'')}><i/>{text}</span></div>;
}
export function WorkflowLinks(){return <div className="rc-admin-workflows">{tools.map(([icon,label,desc,to])=><Link key={to} to={to}><span className="rc-admin-metric-icon"><Icon name={icon}/></span><strong>{label}</strong><small>{desc}</small><Icon name="arrow_forward" className="rc-admin-workflow-arrow"/></Link>)}</div>;}
function RecentRecords({records,scholars=false,onRetry,error}){
 if(!records)return <AdminEmpty error={error} onRetry={onRetry}/>;
 if(!records.length)return <AdminEmpty text="No records found."/>;
 return <div className="rc-admin-record-list">{records.map(r=><Link key={r.id} to={'/'+(scholars?'researchers':'publications')+'/'+encodeURIComponent(r.id)}>
 {scholars?<ScholarAvatar record={r} size="sm"/>:<span className="rc-admin-record-icon"><Icon name="description"/></span>}
 <div><strong>{r.title||r.name||'Unnamed record'}</strong><small>{scholars?(r.universityName||'Affiliation unavailable'):(r.venue||'Venue unavailable')}</small></div><span className="rc-admin-record-value">{scholars?fmt(r.citations):r.year??'—'}{scholars&&<small>Citations</small>}</span></Link>)}</div>;
}
export default function AdminReadOnly(){
 const [refresh,setRefresh]=useState(0);
 const state=useAdminData(requests,refresh);
 const data=state.overview?.data,unassigned=state.unassigned?.data?.pagination?.total;
 const counts=classificationCounts(data?.publications,unassigned);
 const retry=()=>setRefresh(n=>n+1);
 return <main className="rc-admin-page rc-admin-dashboard">
 <AdminTitle icon="dashboard" title="Admin Dashboard" description="Monitor the academic dataset and manage research workflows."><AdminRefresh onClick={retry} disabled={state.overview?.loading}/><AdminLink to="/admin/acquisition" primary icon="add">Collect data</AdminLink></AdminTitle>
 <div className="rc-admin-snapshot"><span className={'rc-admin-status '+(data?.source==='oracle'?'good':'')}><i/>{data?.source==='oracle'?'Oracle dataset':data?.source==='mock'?'Sample dataset':state.overview?.error?'Dataset unavailable':'Connecting…'}</span>{state.overview?.at&&<span>Updated {new Date(state.overview.at).toLocaleTimeString()}</span>}</div>
 {(state.overview?.error||state.unassigned?.error)&&<div className="rc-admin-alert" role="alert"><Icon name="error_outline"/> Some metrics could not load. Available data is shown below. <AdminRefresh onClick={retry}>Retry</AdminRefresh></div>}
 <div className="rc-admin-metrics">
 <MetricCard label="Scholars" value={data?.researchers} icon="school" to="/admin/researchers"/>
 <MetricCard label="Publications" value={data?.publications} icon="menu_book" to="/admin/publications"/>
 <MetricCard label="Universities" value={data?.universities} icon="account_balance" to="/admin/universities"/>
 <MetricCard label="Research areas" value={data?.researchAreas} icon="category" to="/admin/research-areas"/>
 <MetricCard label="Classified publications" value={counts?.classified} icon="check_circle" to="/admin/classification"/>
 <MetricCard label="Unclassified publications" value={unassigned} icon="pending_actions" to="/admin/quality"/>
 </div>
 <div className="rc-admin-chart-grid"><YearChart series={data?.publicationsByYear} unknown={data?.unknownPublicationYear} loading={state.overview?.loading}/><AdminPanel title="Classification coverage" description="Current research-area assignments" action={<AdminLink to="/admin/quality">Review</AdminLink>}><Coverage counts={counts} loading={state.overview?.loading||state.unassigned?.loading}/></AdminPanel></div>
 <div className="rc-admin-two-col"><AdminPanel title="Dataset quality" action={<AdminLink to="/admin/quality">Review quality</AdminLink>}><DataMetadata data={data} unassigned={unassigned}/></AdminPanel><AdminPanel title="Service status" action={<AdminRefresh onClick={retry}/>}><ServiceStatus name="Academic data" entry={state.academic}/><ServiceStatus name="Research analytics" entry={state.analytics}/><ServiceStatus name="Recommendations" entry={state.recommendations}/><Link className="rc-admin-inline-link" to="/admin/acquisition">Open scraper connection monitor <Icon name="arrow_forward"/></Link></AdminPanel></div>
 <AdminPanel title="Research workflows"><WorkflowLinks/></AdminPanel>
 <div className="rc-admin-two-col"><AdminPanel title="Recent publication years" action={<AdminLink to="/admin/publications">View all</AdminLink>}><RecentRecords records={state.recent?.data?.data} error={state.recent?.error} onRetry={retry}/></AdminPanel><AdminPanel title="Most cited scholars" action={<AdminLink to="/admin/researchers">View all</AdminLink>}><RecentRecords scholars records={state.scholars?.data?.data} error={state.scholars?.error} onRetry={retry}/></AdminPanel></div>
 </main>;
}
