import { X } from 'lucide-react';
import type { TeamMember } from '../../types';
import { useModal } from '../../hooks/useModal';

export function ProfileModal({ member, onClose }: { member: TeamMember; onClose:()=>void }) {
  useModal(onClose);
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}><div className="modal profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title"><button className="close-button" onClick={onClose} aria-label="Close"><X/></button><div className="profile-hero"><img src={member.image} alt={member.name}/><div><span className="eyebrow">{member.designation}</span><h2 id="profile-title">{member.name}</h2><p>{member.fypRole}</p></div></div><div className="profile-content"><section><h3>Professional focus</h3><p>{member.summary}</p></section><section><h3>Verified responsibilities</h3><ul>{member.responsibilities.map(x=><li key={x}>{x}</li>)}</ul></section><section><h3>Academic foundation</h3><p>{member.education}</p></section><div className="chip-row">{member.expertise.map(x=><span className="chip" key={x}>{x}</span>)}</div></div></div></div>;
}
