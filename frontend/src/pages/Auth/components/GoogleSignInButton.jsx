import { useEffect, useRef, useState } from "react";
import { usePage } from "../../../hooks/PageContext";
import { api } from "../../../services/api";
import "./GoogleSignInButton.css";

const rawClientId=String(import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
const clientId=/^[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(rawClientId)&&!/^YOUR_/i.test(rawClientId)?rawClientId:"";
let googleScript;
function loadGoogle(){
  if(window.google?.accounts?.id)return Promise.resolve(window.google.accounts.id);
  if(!googleScript)googleScript=new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src="https://accounts.google.com/gsi/client";script.async=true;
    script.onload=()=>window.google?.accounts?.id?resolve(window.google.accounts.id):reject(new Error("Google sign-in unavailable"));
    script.onerror=()=>{script.remove();reject(new Error("Google sign-in could not load"));};
    document.head.appendChild(script);
  }).catch(error=>{googleScript=undefined;throw error;});
  return googleScript;
}

export default function GoogleSignInButton({mode="login"}){
  const page=usePage();
  const node=useRef(null);
  const latest=useRef(page);
  const [error,setError]=useState("");
  const [ready,setReady]=useState(false);
  const [version,setVersion]=useState(0);
  const [pending,setPending]=useState(false);
  latest.current=page;
  useEffect(()=>{
    if(!clientId)return;
    let active=true, observer, apiId, nonce;
    const host=node.current;
    let lastWidth=0;
    setReady(false);
    function render(){
      if(!active||!apiId||!host)return;
      const width=Math.min(400,Math.max(200,Math.floor(host.clientWidth)));
      if(width===lastWidth)return;
      lastWidth=width;
      host.replaceChildren();
      apiId.renderButton(host,{type:"standard",theme:"outline",size:"large",text:mode==="signup"?"signup_with":"signin_with",shape:"rectangular",logo_alignment:"left",width});
      setReady(true);
    }
    Promise.all([loadGoogle(),api.post("/auth/google/challenge",{})]).then(([id,{data}])=>{
      if(!active)return;
      nonce=data?.nonce;
      if(!/^[a-f0-9]{64}$/.test(nonce||""))throw new Error("Google challenge unavailable");
      apiId=id;
      id.initialize({client_id:clientId,nonce,ux_mode:"popup",auto_select:false,callback:async response=>{
        if(!active||!response?.credential||latest.current.busy)return;
        setError("");setPending(true);
        try{await latest.current.authenticateGoogle(response.credential,nonce);}
        catch(err){
          if(!active)return;
          const code=err.response?.data?.code;
          if(code==="GOOGLE_LINK_REQUIRED"){setError("Google sign-in requires an updated backend. Restart the server after installing the update.");}
          else if(code==="GOOGLE_EMAIL_UNSUPPORTED"){setError("Use a Gmail or Google Workspace account.");}
          else if(code==="GOOGLE_NOT_CONFIGURED"){setError("Google login is not configured on the backend.");}
          else if(err.response?.status===409){setError("This Google account cannot be linked. Use your existing login.");}
          else if(err.response?.status===401){setError("Google verification expired or failed. Please try again.");}
          else{setError("Google sign-in unavailable. Please try again.");}
          setVersion(n=>n+1);
        }finally{if(active)setPending(false);}
      }});
      render();
      if(typeof ResizeObserver!=="undefined"){observer=new ResizeObserver(render);observer.observe(host);}
    }).catch(err=>{
      if(!active)return;
      setReady(false);setError(err.response?.data?.code==="GOOGLE_NOT_CONFIGURED"?"Google sign-in needs backend setup.":"Google sign-in could not load. Try again.");
    });
    return()=>{active=false;observer?.disconnect();host?.replaceChildren();};
  },[mode,version]);
  const blocked=page.busy||pending;
  return <div className="rc-google-auth">
    <div className="rc-google-or"><span/>or<span/></div>
    {mode==="signup"&&<p className="rc-google-note">Continuing with Google creates your account and stores your account details and saved preferences.</p>}
    <div className="rc-google-button-wrap" data-blocked={blocked} aria-busy={pending}>
      <div ref={node} className="rc-google-button-host" inert={blocked?true:undefined}/>
      {!ready&&<button type="button" className="rc-google-placeholder" disabled={!clientId||!error||pending} onClick={()=>setVersion(n=>n+1)}>{clientId&&error?"Retry Google sign-in":mode==="signup"?"Sign up with Google":"Sign in with Google"}</button>}
    </div>
    {!clientId&&<p className="rc-google-note">Google sign-in requires configuration.</p>}
    {error&&<p className="rc-google-error" role="alert">{error}</p>}
  </div>;
}
