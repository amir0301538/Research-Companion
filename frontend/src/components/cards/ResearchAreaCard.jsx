import ResearchAreaIcon from "../common/ResearchAreaIcon";
import { formatNumber } from "../../utils/format";
import Icon from "../common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ResearchAreaCard({ record }) {
 const page=usePage();
 const saved=page.interests.includes(record.id);
 return <article className="rc-area-directory-card">
  <header>
   <ResearchAreaIcon name={record.name} className="rc-area-directory-icon"/>
   <h3>{record.name}</h3>
   <button type="button" className="rc-area-interest" aria-pressed={saved}
     aria-label={saved?`Remove ${record.name} from interests`:`Add ${record.name} to interests`}
     onClick={()=>page.toggleInterest(record.id)}><Icon name={saved?"check_circle":"add"}/><span>{saved?"Added to Interests":"Add to Interests"}</span></button>
  </header>
  {record.description&&<p className="rc-area-directory-description">{record.description}</p>}
  <div className="rc-area-directory-metrics">
   {[["group","Scholars",record.scholars],["menu_book","Publications",record.publications],["account_balance","HEIs",record.universities]].map(([icon,label,value])=>
     <div key={label} aria-label={`${label}: ${formatNumber(value)}`}><Icon name={icon}/><strong>{formatNumber(value)}</strong><span>{label}</span></div>)}
  </div>
  <button type="button" className="rc-button primary rc-area-explore" onClick={()=>page.go("/research-areas/"+record.id)}>Explore Area <Icon name="arrow_forward"/></button>
 </article>;
}
