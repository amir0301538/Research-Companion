import { useEffect, useState } from "react";
import { api } from "../services/api";
export function useEntitiesById(type, ids) {
 const key=ids.join(','); const [state,setState]=useState({key:'',data:[]});const [attempt,setAttempt]=useState(0);
 useEffect(()=>{if(!key)return;const c=new AbortController();Promise.all(key.split(',').map(id=>api.get(`/catalog/${type}/${encodeURIComponent(id)}`,{signal:c.signal}))).then(values=>setState({key,data:values.map(v=>v.data)})).catch(()=>{if(!c.signal.aborted)setState({key,error:true});});return()=>c.abort();},[type,key,attempt]);
 return !key ? {data:[]} : state.key!==key?{loading:true}: {...state,retry:()=>{setState({});setAttempt(n=>n+1);}};
}
