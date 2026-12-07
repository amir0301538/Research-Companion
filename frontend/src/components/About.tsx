import { Lightbulb, Network, ShieldCheck, Telescope } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const values = [
  [Lightbulb, 'Research-driven', 'We turn academic problems into thoughtful software workstreams.'],
  [Network, 'Built together', 'Three complementary responsibilities connect into one shared system.'],
  [ShieldCheck, 'Engineering integrity', 'We present verified work honestly and build with secure boundaries.'],
  [Telescope, 'Always learning', 'Our academic foundation keeps experimentation grounded in purpose.'],
] as const;

export function About() {
  return <section className="section" id="about">
    <SectionHeading eyebrow="About AAA Nexus" title="A focused team at the intersection of software and research." copy="AAA stands for Abdullah, Agha, and Aamir — three Computer Science students collaborating to engineer Research Companion and develop a shared professional practice." />
    <div className="about-grid">
      <article className="mission-card"><span>Our mission</span><h3>Make complex research workflows more approachable through purposeful software.</h3><p>We combine application development, data engineering, NLP, acquisition, and integration work around a clear academic objective.</p><span>Our vision</span><p>A connected research journey where new scholars can discover, understand, and build on academic knowledge.</p></article>
      <div className="values-grid">{values.map(([Icon,title,copy]) => <article className="value-card" key={title}><Icon/><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div>
  </section>;
}
