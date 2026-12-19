import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

const entities = [
  ["HEIS", "Universities", "account_balance", 1],
  ["RESEARCH_AREAS", "Research Areas", "category", 1],
  ["SCHOLARS", "Scholars", "school", 2],
  ["PUBLICATIONS", "Publications", "menu_book", 3],
  ["SCHOLAR_RESEARCH_AREAS", "Scholar–Area Links", "hub", 4],
  ["SCHOLAR_PUBLICATIONS", "Authorship Links", "link", 4],
];
export default function RelationalTargetPicker() {
  const page = usePage();
  const target = page.values.entity || "PUBLICATIONS";
  return (
    <div
      id="category-cards"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-space-sm"
    >
      {entities.map(([id, label, icon, order]) => (
        <button
          key={id}
          type="button"
          aria-pressed={target === id}
          onClick={() => page.setField("entity", id)}
          className={`text-left p-space-sm rounded-lg transition-all flex flex-col justify-between h-28 border-2 ${target === id ? "bg-secondary/5 border-secondary" : "bg-surface hover:bg-surface-container-high border-transparent"}`}
        >
          <span className="flex items-start justify-between">
            <Icon name={icon} className="text-[20px] text-secondary" />
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
              Order #{order}
            </span>
          </span>
          <span>
            <span className="block text-sm font-semibold text-primary">
              {label}
            </span>
            <code className="text-[10px] text-on-surface-variant break-all">
              {id}
            </code>
          </span>
        </button>
      ))}
    </div>
  );
}
