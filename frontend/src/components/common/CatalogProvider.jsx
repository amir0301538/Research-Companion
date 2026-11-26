import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CatalogContext } from "../../hooks/CatalogContext";
import { api } from "../../services/api";
import LoadingSpinner from "./LoadingSpinner";

const types = { researchers:"researchers", publications:"publications", universities:"universities", researchAreas:"research-areas" };
const supported = /^\/(dashboard|researchers|publications|universities|research-areas|rankings|analytics|trends|search)(\/|$)/;
export default function CatalogProvider({children}) {
  const {pathname}=useLocation();
  const active = supported.test(pathname) && import.meta.env.VITE_DATA_SOURCE !== "frontend-demo";
  const [state,setState]=useState({status:"idle",data:null});
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    if(!active) return;
    const controller=new AbortController();
    Promise.all(Object.entries(types).map(async ([key,path])=>{
      const response=await api.get(`/catalog/${path}`,{params:{limit:100},signal:controller.signal});
      if(response.data.pagination.totalPages>1) throw new Error("Dataset exceeds the current frontend integration limit");
      return [key,response.data.data];
    })).then(entries=>setState({status:"ready",data:Object.fromEntries(entries)})).catch(error=>{if(!controller.signal.aborted)setState({status:"error",data:null,error:error.message});});
    return ()=>controller.abort();
  },[active,attempt]);
  if(active && (state.status==="idle" || state.status==="loading")) return <LoadingSpinner/>;
  if(active && state.status==="error") return <main className="p-10" role="alert"><h1>Academic data is unavailable</h1><p>Check the backend services and try again. No local data was substituted.</p><button type="button" onClick={()=>{setState({status:"loading",data:null});setAttempt(x=>x+1);}}>Retry</button></main>;
  return <CatalogContext.Provider value={active ? state.data : null}>{children}</CatalogContext.Provider>;
}
