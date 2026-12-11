import DetailReturn from "../../components/common/DetailReturn";
import { Link, useSearchParams } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import AcademicMetrics from "../../components/common/AcademicMetrics";
import { useState } from "react";
import { campusProfile } from "./campusProfiles";
import RelatedRecords from "../../components/cards/RelatedRecords";
import UniversityMetricsNotice from "../../components/common/UniversityMetricsNotice";
export default function UniversityDetailsPage() {
  const { entity } = usePage();
  const profile = campusProfile(entity?.name);
  const [failedPhoto, setFailedPhoto] = useState("");
  const [params, setParams] = useSearchParams();
  const tab = ["scholars", "publications", "areas"].includes(params.get("tab"))
    ? params.get("tab")
    : "publications";
  return (
    <main className="rc-detail-main px-4 sm:px-8 pb-10 min-w-0">
      <DetailReturn to="/universities" label="Back to Universities" />
      <section className="rc-detail-hero rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        {profile?.photo && failedPhoto !== profile.photo ? (
          <figure className="rc-campus-figure">
            <img className="rc-campus-photo" src={profile.photo} alt={`${entity.name} campus`} referrerPolicy="no-referrer" onError={() => setFailedPhoto(profile.photo)} />
            <figcaption>Campus photograph · <a className="rc-campus-source" href={profile.photo} target="_blank" rel="noreferrer">Image source</a></figcaption>
          </figure>
        ) : null}
        <div className="rc-campus-heading">
          <img className="rc-campus-illustration" src="/landing/campus-illustration.svg" alt="Academic campus illustration" />
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-blue-700 mb-2">
              Higher Education Institution
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-primary break-words">
              {entity.name}
            </h1>
            <p className="text-slate-500 mt-2">
              {[entity.city, entity.location].filter(Boolean).join(" · ") ||
                "Location not available"}
            </p>
          </div>
        </div>
        {profile && <div className="rc-campus-intro">
          <h2 className="text-xl font-semibold text-primary mb-2">About the university</h2>
          <p><strong>Established:</strong> {profile.year} · <strong>Founded by:</strong> {profile.founder}</p>
          <p className="mt-2">{profile.description}</p>
          <a className="rc-campus-source" href={profile.source} target="_blank" rel="noreferrer">University history and official information</a>
        </div>}
        <div className="flex flex-wrap gap-3 mt-6">
          <Link
            className="rc-button primary"
            to={"/researchers?university=" + entity.id}
          >
            View Scholars
          </Link>
          <Link
            className="rc-button secondary"
            to={"/publications?university=" + entity.id}
          >
            View Publications
          </Link>
          <Link className="rc-button secondary" to="/rankings/universities">
            View Rankings
          </Link>
        </div>
      </section>
      <UniversityMetricsNotice record={entity} />
      <AcademicMetrics
        items={[
          ["Associated scholars", entity.scholars, "group"],
          [
            "Unique linked publications",
            entity.publications,
            "menu_book",
            "Shared publications count once",
          ],
          [
            "Available publication citations",
            entity.citations,
            "format_quote",
            "Sum of known linked publication citations",
          ],
          [
            "Average Scholar H-index",
            entity.averageScholarHIndex,
            "query_stats",
            "Average of available scholar h-index values",
          ],
        ]}
      />
      <p className="text-sm text-slate-500 mb-6">
        Metrics describe records currently indexed in Research Companion. They
        do not represent the university’s complete research output.
      </p>
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7">
        <nav
          aria-label="University information"
          className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 mb-4"
        >
          {[
            ["scholars", "Scholars"],
            ["publications", "Publications"],
            ["areas", "Research Areas"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              className={"rc-button " + (tab === id ? "primary" : "secondary")}
              onClick={() => setParams({ tab: id })}
            >
              {label}
            </button>
          ))}
        </nav>
        <h2 className="text-xl font-semibold text-primary mb-3">
          {tab === "areas"
            ? "Associated research areas"
            : tab === "scholars"
              ? "Affiliated scholars"
              : "Linked publications"}
        </h2>
        <RelatedRecords
          key={tab}
          type={
            {
              scholars: "researchers",
              publications: "publications",
              areas: "researchAreas",
            }[tab]
          }
        />
      </section>
    </main>
  );
}
