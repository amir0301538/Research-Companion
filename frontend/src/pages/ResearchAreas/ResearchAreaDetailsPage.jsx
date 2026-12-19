import DetailReturn from "../../components/common/DetailReturn";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import ResearchAreaIcon from "../../components/common/ResearchAreaIcon";
import AcademicMetrics from "../../components/common/AcademicMetrics";
import RelatedRecords from "../../components/cards/RelatedRecords";
import RecordedAreaSeries from "../../components/ui/RecordedAreaSeries";
export default function ResearchAreaDetailsPage() {
  const page = usePage(),
    entity = page.entity,
    tab = page.tab.replace("tab-", "");
  return (
    <main className="rc-detail-main px-4 sm:px-8 pb-10 min-w-0">
      <DetailReturn to="/research-areas" label="Back to Research Areas" />
      <section className="rc-detail-hero bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <ResearchAreaIcon name={entity.name} className="w-16 h-16 text-3xl" />
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-blue-700 mb-2">
              Research area
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-primary break-words">
              {entity.name}
            </h1>
            <p className="text-slate-500 mt-2">
              {entity.description ||
                "Explore declared scholar associations and publications assigned to this research area."}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            type="button"
            aria-pressed={page.interests.includes(entity.id)}
            className="rc-button secondary"
            onClick={() => page.toggleInterest(entity.id)}
          >
            {page.interests.includes(entity.id)
              ? "Added to My Interests"
              : "Add to My Interests"}
          </button>
          <Link
            className="rc-button primary"
            to={"/recommendations?area=" + entity.id}
          >
            View Recommendations
          </Link>
        </div>
      </section>
      <AcademicMetrics
        items={[
          [
            "Associated scholars",
            entity.scholars,
            "group",
            "Declared scholar research areas",
          ],
          [
            "Classified publications",
            entity.publications,
            "menu_book",
            "Existing Oracle publication assignments",
          ],
          [
            "Represented universities",
            entity.universities,
            "account_balance",
            "Affiliations of associated scholars",
          ],
          [
            "Available publication citations",
            entity.citations,
            "format_quote",
            "Known citations for assigned publications",
          ],
        ]}
      />
      <p className="text-sm text-slate-500 mb-6">
        Scholar interests and publication classifications are separate
        relationships. Stored growth rates are shown only when an existing trend record is available.
      </p>
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
        <nav
          aria-label="Research area information"
          className="flex flex-wrap gap-2 mb-5"
        >
          {[
            ["overview", "Overview"],
            ["scholars", "Scholars"],
            ["publications", "Publications"],
            ["universities", "Universities"],
            ["trends", "Research Trends"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              className={"rc-button " + (tab === id ? "primary" : "secondary")}
              onClick={() => page.setTab("tab-" + id)}
            >
              {label}
            </button>
          ))}
        </nav>
        {tab === "trends" ? (
          <RecordedAreaSeries initialResearchAreaId={entity.id} />
        ) : tab === "overview" ? (
          <>
            <h2 className="text-xl font-semibold mb-4 text-primary">
              Publications in {entity.name}
            </h2>
            <RelatedRecords type="publications" />
          </>
        ) : (
          <RelatedRecords
            key={tab}
            type={
              {
                scholars: "researchers",
                publications: "publications",
                universities: "universities",
              }[tab] || "publications"
            }
          />
        )}
      </section>
    </main>
  );
}
