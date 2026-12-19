import DetailReturn from "../../components/common/DetailReturn";
import Icon from "../../components/common/Icon";
import { Link, useSearchParams } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import AcademicMetrics from "../../components/common/AcademicMetrics";
import UniversityCover from "./UniversityCover";
import { campusProfile } from "./campusProfiles";
import RelatedRecords from "../../components/cards/RelatedRecords";
import UniversityMetricsNotice from "../../components/common/UniversityMetricsNotice";

// Use the same Google Maps query approach as the homepage university map.
function UniversityLocation({ record }) {
  const name = String(record?.name ?? "").trim();
  const city = String(record?.city || record?.location || "").trim();
  if (!name) return null;
  const query = [name, city, "Pakistan"]
    .filter(Boolean)
    .filter((part, index, all) => all.findIndex(value => value.toLowerCase() === part.toLowerCase()) === index)
    .join(", ");
  const encodedQuery = encodeURIComponent(query);
  return (
    <section
      aria-labelledby="university-location-heading"
      className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 mt-6"
      style={{ borderColor: "var(--rc-edge)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center justify-center rounded-xl p-3" style={{ background: "var(--rc-soft)", color: "var(--rc-accent-strong)" }}>
            <Icon name="location_on" />
          </span>
          <div className="min-w-0">
            <h2 id="university-location-heading" className="text-xl font-semibold text-primary">University Location</h2>
            <p className="text-sm mt-1" style={{ color: "var(--rc-muted)" }}>{name}{city ? ` · ${city}` : ""}</p>
          </div>
        </div>
        <a
          className="rc-button primary inline-flex items-center gap-2"
          href={`https://www.google.com/maps/search/?api=1&query=${encodedQuery}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="map" /> Open in Google Maps <Icon name="open_in_new" />
        </a>
      </div>
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--rc-edge)", background: "var(--rc-soft)" }}>
        <iframe
          key={query}
          title={`Google Maps location of ${name}`}
          src={`https://maps.google.com/maps?q=${encodedQuery}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          style={{ display: "block", width: "100%", height: "clamp(320px, 38vw, 460px)", border: 0 }}
        />
      </div>
      <p className="text-sm mt-3" style={{ color: "var(--rc-muted)" }}>
        Map results are based on the university name and recorded location. Use Google Maps to confirm the campus and get directions.
      </p>
    </section>
  );
}

export default function UniversityDetailsPage() {
  const { entity } = usePage();
  const profile = campusProfile(entity?.name);
  const [params, setParams] = useSearchParams();
  const tab = ["scholars", "publications", "areas"].includes(params.get("tab"))
    ? params.get("tab")
    : "publications";
  return (
    <main className="rc-detail-main px-4 sm:px-8 pb-10 min-w-0">
      <DetailReturn to="/universities" label="Back to Universities" />
      <section className="rc-detail-hero rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <UniversityCover key={entity.id + ":" + (profile?.photo || "none")} record={entity} profile={profile} />
        <div className="rc-campus-intro">
          <h2 className="text-xl font-semibold text-primary mb-2">About the university</h2>
          {profile ? <>
            <div className="rc-university-history"><span><strong>Established</strong>{profile.year}</span><span><strong>Founded by</strong>{profile.founder}</span></div>
            <p className="mt-3">{profile.description}</p>
          </> : <p>A local university introduction has not yet been added.</p>}
        </div>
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
      {profile?.slug && (
        <div className="mt-4 text-right text-xs" style={{ color: "var(--rc-muted)" }}>
          <a className="underline" href={`${import.meta.env.BASE_URL}uploads/universities/PHOTO-CREDITS.txt`} target="_blank" rel="noreferrer">Image sources and licenses</a>
        </div>
      )}
      <UniversityLocation record={entity} />
    </main>
  );
}
