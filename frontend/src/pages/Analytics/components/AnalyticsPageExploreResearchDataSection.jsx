import { Link } from "react-router-dom";
import { useCatalog } from "../../../hooks/useCatalog";
import { usePage } from "../../../hooks/PageContext";

const tabs = {
  scholars: { label: "Scholars", path: "researchers", type: "researchers" },
  universities: { label: "Universities", path: "universities", type: "universities" },
  areas: { label: "Research areas", path: "research-areas", type: "researchAreas" },
};

export default function ExploreResearchDataSection() {
  const page = usePage();
  const tab = tabs[page.tab.replace("tab-panel-","")] ?? tabs.scholars;
  const records = useCatalog(tab.type, true, 4);
  return <section className="rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm mb-space-xl">
    <h2 className="font-headline-sm text-primary">Explore research data</h2>
    <div className="flex flex-wrap gap-2 my-3" aria-label="Dataset categories">
      {Object.entries(tabs).map(([value, item]) => <button type="button" className="rc-button secondary" key={value}
        aria-pressed={tab === item} onClick={() => page.setTab(`tab-panel-${value}`)}>{item.label}</button>)}
    </div>
    <ul>{records.map(record => <li key={record.id} className="py-2 border-b"><Link className="text-secondary" to={`/${tab.path}/${record.id}`}>{record.name}</Link></li>)}</ul>
    <Link className="inline-block text-secondary mt-3" to={`/${tab.path}`}>Browse all {tab.label.toLowerCase()}</Link>
  </section>;
}
