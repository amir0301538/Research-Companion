import {useEffect,useState} from "react";
import {api} from "../services/api";

// Query only the pagination total; do not download or count a partial page.
export function usePublicationCount({classified=false,yearFrom,yearTo}={}) {
  const key=JSON.stringify({classified,yearFrom,yearTo});
  const [state,setState]=useState({});
  useEffect(()=>{
    const controller=new AbortController();
    api.get("/catalog/publications",{
      params:{limit:1,...(classified?{researchAreaId:"assigned"}:{}),...(yearFrom!=null?{yearFrom}:{}),...(yearTo!=null?{yearTo}:{})},
      signal:controller.signal
    }).then(({data})=>{
      if(!controller.signal.aborted) setState({key,total:data.pagination.total});
    }).catch(()=>{if(!controller.signal.aborted)setState({key,total:null})});
    return()=>controller.abort();
  },[key,classified,yearFrom,yearTo]);
  return state.key===key?state.total:null;
}
