import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CvCentre } from './components/CvCentre';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { NavBar } from './components/NavBar';
import { ResearchCompanion } from './components/ResearchCompanion';
import { Team } from './components/Team';
import { ToastStack } from './components/ToastStack';
import { EmailCvModal } from './components/modals/EmailCvModal';
import { ProfileModal } from './components/modals/ProfileModal';
import { fallbackTeam } from './data/content';
import { api } from './services/api';
import type { TeamMember, ToastMessage } from './types';

const CvViewerModal = lazy(() =>
  import('./components/modals/CvViewerModal').then((module) => ({ default: module.CvViewerModal })),
);

export default function App() {
  const [team,setTeam]=useState(fallbackTeam); const [profile,setProfile]=useState<TeamMember|null>(null); const [viewer,setViewer]=useState<TeamMember|null>(null); const [email,setEmail]=useState<TeamMember|null>(null); const [toasts,setToasts]=useState<ToastMessage[]>([]); const [progress,setProgress]=useState(0); const [showTop,setShowTop]=useState(false);
  function notify(text:string,type:'success'|'error'|'info'='success'){const id=Date.now();setToasts(x=>[...x,{id,text,type}]);window.setTimeout(()=>setToasts(x=>x.filter(t=>t.id!==id)),5500)}
  useEffect(()=>{api.team().then(setTeam).catch(()=>notify('Using verified local profile data while the API starts.','info'));},[]);
  useEffect(() => {
    function openSharedProfile() {
      const id = location.hash.replace('#team-', '');
      if (location.hash.startsWith('#team-')) setProfile(team.find(member => member.id === id) ?? null);
    }
    openSharedProfile();
    addEventListener('hashchange', openSharedProfile);
    return () => removeEventListener('hashchange', openSharedProfile);
  }, [team]);
  useEffect(()=>{const onScroll=()=>{const h=document.documentElement;setProgress((h.scrollTop/(h.scrollHeight-h.clientHeight))*100);setShowTop(h.scrollTop>700)};addEventListener('scroll',onScroll,{passive:true});return()=>removeEventListener('scroll',onScroll)},[]);
  useEffect(()=>{document.body.style.overflow=profile||viewer||email?'hidden':'';return()=>{document.body.style.overflow=''}},[profile,viewer,email]);
  return <><div className="scroll-progress" style={{width:`${progress}%`}}/><NavBar/><main><Hero/><About/><Expertise/><Team team={team} onSelect={setProfile}/><CvCentre team={team} onView={setViewer} onEmail={setEmail} notify={notify}/><ResearchCompanion/><Contact notify={notify}/></main><Footer/>{showTop&&<button className="scroll-top" onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Scroll to top"><ArrowUp/></button>}{profile&&<ProfileModal member={profile} onClose={()=>setProfile(null)}/>} {viewer&&<Suspense fallback={<div className="modal-backdrop"><div className="pdf-state">Loading document viewer…</div></div>}><CvViewerModal member={viewer} onClose={()=>setViewer(null)} onEmail={()=>{setEmail(viewer);setViewer(null)}}/></Suspense>}{email&&<EmailCvModal member={email} onClose={()=>setEmail(null)} notify={notify}/>}<ToastStack toasts={toasts} dismiss={id=>setToasts(x=>x.filter(t=>t.id!==id))}/></>;
}
