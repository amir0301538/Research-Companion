import { Braces, DatabaseZap, FileSearch, Layers3, Link2, Smartphone } from 'lucide-react';
import { expertise } from '../data/content';
import { SectionHeading } from './SectionHeading';

const icons = [Braces, Link2, DatabaseZap, FileSearch, Layers3, Smartphone];

export function Expertise() {
  return <section className="section panel-section" id="expertise">
    <SectionHeading eyebrow="Our expertise" title="Complementary capabilities, one connected outcome." copy="Every capability shown here is grounded in the responsibilities documented for the team." />
    <div className="expertise-grid">{expertise.map(([title,copy], index) => { const Icon = icons[index]; return <article className="expertise-card" key={title}><div className="icon-box"><Icon/></div><h3>{title}</h3><p>{copy}</p><span>Verified workstream</span></article>; })}</div>
  </section>;
}
