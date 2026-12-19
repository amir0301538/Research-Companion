import { Link } from 'react-router-dom';
import { useCrystalTheme } from '../../../components/common/CrystalUI';
import './aaa-nexus-footer.css';

// Set VITE_AAA_NEXUS_URL in the existing frontend .env to the company website.
const configuredUrl = import.meta.env.VITE_AAA_NEXUS_URL?.trim();
function companyWebsiteUrl() {
  const value = configuredUrl || (import.meta.env.DEV ? 'http://localhost:4173/' : '');
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
function NexusCredit() {
  const url = companyWebsiteUrl();
  const content = <><span className="rc-nexus-caption">Powered by</span><span className="rc-nexus-name">AAA Nexus <span>Technologies</span></span>{url && <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>}</>;
  return url ? <a className="rc-nexus-credit" href={url} target="_blank" rel="noopener noreferrer" aria-label="Powered by AAA Nexus Technologies (opens in a new tab)">{content}</a> : <span className="rc-nexus-credit">{content}</span>;
}
const groups=[['Platform',[['/researchers','Scholars'],['/research-areas','Research areas'],['/publications','Publications']]],['Insights',[['/trends','Trending areas'],['/analytics','Analytics'],['/recommendations','Recommendations']]],['Explore',[['/universities','Universities'],['/rankings/researchers','Scholar rankings'],['/rankings/universities','University performance']]]];
export default function Section6Section(){const {brandSrc}=useCrystalTheme();return <footer className="rc-footer"><div className="rc-wrap"><div className="rc-footer-grid"><div><Link to="/" className="rc-footer-brand rc-footer-brand-transparent" style={{"--rc-footer-logo-image": `url("${brandSrc}")`}}><img className="rc-original-logo" src={brandSrc} alt="Research Companion"/></Link><p>A research discovery platform for novice scholars. Find academic work, explore research trends and make informed research decisions.</p></div>{groups.map(([title,links])=><div key={title}><h3>{title}</h3>{links.map(([url,label])=><Link key={url} to={url}>{label}</Link>)}</div>)}</div><div className="rc-footer-bottom"><span>© 2026 Research Companion.</span><NexusCredit/><button type="button" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Back to top ↑</button></div></div></footer>}
