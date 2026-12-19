import { usePage } from "../../hooks/PageContext";
import RelatedRecords from "./RelatedRecords";
import EmptyState from "../common/EmptyState";

export default function DetailTabPanel({ children }) {
  const page = usePage();
  const tab = page.tab.replace("tab-", "");
  if (tab === "overview") return children;
  const type = {
    publications: "publications",
    scholars: "researchers",
    areas: "researchAreas",
  }[tab];
  return (
    <section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
      <h2 className="text-headline-md font-semibold text-primary capitalize mb-4">
        {tab === "areas" ? "Research areas" : tab}
      </h2>
      {type ? (
        <RelatedRecords type={type} />
      ) : (
        <EmptyState
          title={
            tab === "rankings"
              ? "Area-specific rankings are not available yet"
              : "Research analytics have not been calculated"
          }
          message="Validated area assignments and a future backend analysis are required. No live metrics were computed."
        />
      )}
    </section>
  );
}
