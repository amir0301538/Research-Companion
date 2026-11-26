import { useCatalog } from "../../hooks/useCatalog";
import { usePage } from "../../hooks/PageContext";
import ResearcherCard from "./ResearcherCard";
import PublicationCard from "./PublicationCard";
import UniversityCard from "./UniversityCard";
import ResearchAreaCard from "./ResearchAreaCard";
import Pagination from "../ui/Pagination";
import EmptyState from "../common/EmptyState";

const cards = {
  researchers: ResearcherCard,
  publications: PublicationCard,
  universities: UniversityCard,
  researchAreas: ResearchAreaCard,
};
export default function CatalogCollection({ type, className = "" }) {
  const records = useCatalog(type);
  const page = usePage();
  const result = page.select(records);
  const Card = cards[type];
  return (
    <div className="min-w-0">
      <p className="text-body-sm text-on-surface-variant mb-3" role="status">
        {result.total} available sample{" "}
        {type === "researchAreas" ? "research areas" : type}. Source coverage
        totals are illustrative and may include records outside this preview.
      </p>
      <div
        className={page.view === "list" ? "grid grid-cols-1 gap-4" : className}
      >
        {result.records.map((record) => (
          <Card key={record.id} record={record} />
        ))}
        {!result.total && <EmptyState onReset={page.reset} />}
      </div>
      <Pagination
        {...result}
        onChange={(value) => page.setField("page", value)}
      />
    </div>
  );
}
