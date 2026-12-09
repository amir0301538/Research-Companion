import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { TeamMember } from '../types';
import { SectionHeading } from './SectionHeading';

export function Team({ team, onSelect }: { team: TeamMember[]; onSelect: (member: TeamMember) => void }) {
  return <section className="section" id="team">
    <SectionHeading eyebrow="Founding team" title="Three roles. One research companion." copy="Our responsibilities are presented exactly from the supplied project profiles, with no transferred or invented contributions." />
    <div className="team-grid">{team.map((member,index) => <motion.article className="team-card" key={member.id} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:index*.08}}>
      <div className="portrait-wrap"><img src={member.image} alt={member.name}/><span>{member.designation}</span></div>
      <div className="team-card-body"><p className="role">{member.fypRole}</p><h3>{member.name}</h3><p>{member.summary}</p><div className="chip-row">{member.expertise.map(x=><span className="chip" key={x}>{x}</span>)}</div><button className="profile-button" onClick={() => onSelect(member)}>View full profile <ChevronRight/></button></div>
    </motion.article>)}</div>
  </section>;
}
