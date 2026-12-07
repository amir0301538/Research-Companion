import { useEffect, useState } from 'react';
import { Download, Eye, Mail, Printer, Share2 } from 'lucide-react';
import type { CvMetadata, TeamMember } from '../types';
import { api } from '../services/api';
import { SectionHeading } from './SectionHeading';

export function CvCentre({ team, onView, onEmail, notify }: { team: TeamMember[]; onView: (m: TeamMember) => void; onEmail: (m: TeamMember) => void; notify: (text:string,type?:'success'|'error'|'info')=>void }) {
  const [metadata, setMetadata] = useState<Record<string,CvMetadata>>({});
  useEffect(() => { let active=true; void Promise.all(team.map(member => api.cvMetadata(member.id))).then(items=>{if(active)setMetadata(Object.fromEntries(items.map(item=>[item.memberId,item])));}).catch(()=>notify('Document information is unavailable. Please check the API connection.','error')); return()=>{active=false;}; }, [team]); // eslint-disable-line react-hooks/exhaustive-deps
  async function share(member: TeamMember) {
    const url = `${location.origin}${location.pathname}#team-${member.id}`;
    try {
      if (navigator.share) await navigator.share({ title: `${member.name} | AAA Nexus`, text: member.summary, url });
      else { await navigator.clipboard.writeText(url); notify('Profile link copied to the clipboard.'); }
    } catch (error) { if (!(error instanceof DOMException && error.name==='AbortError')) notify('Sharing is unavailable in this browser.','error'); }
  }
  return <section className="section cv-section" id="cvs">
    <SectionHeading eyebrow="Professional CV & profile centre" title="Meet the people behind the build." copy="Explore Abdullah and Aamir’s supplied CVs through privacy-conscious viewing copies. Syed’s professional profile covers his documented FYP role while his original CV is awaited." />
    <div className="cv-grid">{team.map(member => { const meta=metadata[member.id]; const label=meta?.label??(member.id==='syed-agha-shah-hussain'?'Professional Profile':'Professional CV'); return <article className="cv-card" key={member.id}>
      <div className="document-preview"><span>AAA NEXUS</span><img src={member.image} alt=""/><div><b>{member.name}</b><small>{label}</small></div></div>
      <p className="role">{member.fypRole}</p><h3>{member.name}</h3><div className="meta-row"><span>PDF</span><span>{meta?`${Math.round(meta.fileSize/1024)} KB`:'Loading size…'}</span><span>{label}</span></div>
      <div className="chip-row">{member.expertise.slice(0,2).map(x=><span className="chip" key={x}>{x}</span>)}</div>
      <div className="cv-actions"><button onClick={() => onView(member)}><Eye/> View</button><a href={api.cvDownloadUrl(member.id)} download><Download/> Download</a><button onClick={() => onView(member)}><Printer/> Print options</button><button onClick={() => onEmail(member)}><Mail/> Email</button><button aria-label={`Share ${member.name}`} onClick={() => share(member)}><Share2/> Share</button></div>
    </article>; })}</div>
  </section>;
}
