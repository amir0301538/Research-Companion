import { ArrowDown, Database, Globe2, MonitorSmartphone, ScanSearch } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export function ResearchCompanion() {
  const projectUrl = import.meta.env.VITE_RESEARCH_COMPANION_URL;
  return <section className="section project-section" id="project">
    <SectionHeading eyebrow="Flagship FYP" title="Research Companion" copy="Research Companion – A Recommender System for Novice Research Scholars. Our team connects data acquisition, database engineering, NLP, web development, and mobile integration." />
    {projectUrl ? <a className="button project-link" href={projectUrl} target="_blank" rel="noreferrer">Visit Research Companion</a> : <p className="project-link">Project application link will be available when its deployment URL is configured.</p>}
    <div className="project-layout">
      <article className="project-story"><span className="status-pill">In academic development</span><h3>From scattered academic information to a more connected research journey.</h3><p>The team is building the project around distinct, documented contributions. The implementation repository was not supplied in this workspace, so unverified features, metrics, and deployment claims are intentionally excluded.</p><div className="project-tags"><span>Recommender system</span><span>Novice scholars</span><span>Research data</span></div></article>
      <div className="architecture" aria-label="Verified Research Companion workstream architecture">
        <div className="arch-node"><Globe2/><span>Data acquisition</span><small>Abdullah Ahmed</small></div><ArrowDown/>
        <div className="arch-node"><Database/><span>Database & NLP</span><small>Muhammad Aamir</small></div><ArrowDown/>
        <div className="arch-split"><div className="arch-node"><ScanSearch/><span>Research experience</span><small>Shared outcome</small></div><div className="arch-node"><MonitorSmartphone/><span>Web & mobile</span><small>Syed + Abdullah</small></div></div>
      </div>
    </div>
  </section>;
}
