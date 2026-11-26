import { Link } from "react-router-dom";
import { useCatalog } from "../../hooks/useCatalog";
import { usePage } from "../../hooks/PageContext";
import { formatNumber } from "../../utils/format";
import EmptyState from "../common/EmptyState";

export default function RelatedRecords({ type }) {
  const records = useCatalog(type);
  const page = usePage();
  const entity = page.entity;
  let visible = records;
  if (entity && page.name === "scholar_profile_details")
    visible = records.filter((record) =>
      type === "publications"
        ? record.researcherId === entity.id
        : type === "researchAreas"
          ? entity.areaIds.includes(record.id)
          : record.id === entity.universityId,
    );
  if (entity && page.name === "university_profile_details")
    visible = records.filter((record) =>
      type === "researchAreas"
        ? entity.areaIds.includes(record.id)
        : record.universityId === entity.id,
    );
  if (entity && page.name === "research_area_details")
    visible = records.filter(
      (record) =>
        record.areaIds?.includes(entity.id) || record.areaId === entity.id,
    );
  if (entity && page.name === "publication_details")
    visible = records.filter((record) => record.id === entity.researcherId);
  if (!visible.length)
    return (
      <EmptyState
        title="No linked sample records"
        message="No corresponding record is included in the local preview. Source coverage totals may be larger."
      />
    );
  return (
    <div className="divide-y divide-outline-variant/30">
      {visible.map((record) => (
        <article
          key={record.id}
          className="py-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="min-w-0 flex-1">
            <h3 className="text-title-md font-semibold text-primary">
              {record.title || record.name}
            </h3>
            <p className="text-body-sm text-on-surface-variant mt-1">
              {type === "publications"
                ? `${record.year ?? "Year unavailable"} · ${record.venue ?? "Venue unavailable"} · ${formatNumber(record.citations)} citations`
                : record.universityName ||
                  record.description ||
                  "Sample institution"}
            </p>
          </div>
          <Link
            className="text-secondary text-label-md font-semibold hover:underline"
            to={`${type === "researchAreas" ? "/research-areas" : `/${type}`}/${record.id}`}
          >
            View {type === "publications" ? "details" : "profile"} →
          </Link>
        </article>
      ))}
    </div>
  );
}
