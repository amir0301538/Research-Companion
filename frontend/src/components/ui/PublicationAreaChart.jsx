import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {api} from "../../services/api";
import {HorizontalChart} from "./DataCharts";
export default function PublicationAreaChart(){
 const [state,setState]=useState({loading:true}),[attempt,setAttempt]=useState(0);
 useEffect(()=>{const c=new AbortController();api.get('/catalog/research-areas',{params:{page:1,limit:10,sortBy:'publications',sortOrder:'desc'},signal:c.signal}).then(({data})=>{if(!c.signal.aborted)setState({data})}).catch(()=>{if(!c.signal.aborted)setState({error:true})});return()=>c.abort()},[attempt]);
 const rows=(state.data?.data??[]).filter(r=>typeof r.publications==='number'&&r.publications>0).map(r=>({id:r.id,name:r.name,count:r.publications,href:`/research-areas/${r.id}`})).sort((a,b)=>b.count-a.count);
 return <div>{state.loading?<p role="status">Loading research areas…</p>:state.error?<p role="alert">Area statistics unavailable. <button type="button" onClick={()=>{setState({loading:true});setAttempt(v=>v+1)}}>Retry</button></p>:<><HorizontalChart rows={rows} label="Classified publications"/><div className="rc-chart-footer"><span>Top research areas · all recorded years{state.data?.source==="mock"?" · sample dataset":""}</span><Link to="/trends">View trends</Link></div></>}</div>
}
