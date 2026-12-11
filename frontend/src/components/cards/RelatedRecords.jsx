import AcademicSourceLink from "../common/AcademicSourceLink";
import ResearchAreaIcon from "../common/ResearchAreaIcon";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { useCatalog } from "../../hooks/useCatalog";
import { usePage } from "../../hooks/PageContext";
import { formatNumber } from "../../utils/format";
import PublicationArea from "../common/PublicationArea";
import ScholarAvatar from "../common/ScholarAvatar";
import EmptyState from "../common/EmptyState";
import FavouriteButton from "../ui/FavouriteButton";
import { exportCSV } from "../../utils/csv";

export default function RelatedRecords({
  type,
  query = "",
  exportPage = false,
}) {
  const records = useCatalog(
    type,
    import.meta.env.VITE_DATA_SOURCE === "frontend-demo",
  );
  const page = usePage();
  const entity = page.entity;
  const source = {
    scholar_profile_details: "researchers",
    university_profile_details: "universities",
    research_area_details: "research-areas",
    publication_details: "publications",
  }[page.name];
  const remote =
    Boolean(source && entity) &&
    import.meta.env.VITE_DATA_SOURCE !== "frontend-demo";
  const target = type === "researchAreas" ? "research-areas" : type;
  const key = `${source}:${entity?.id}:${target}`;
  const [request, setRequest] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [paging, setPaging] = useState({ key: "", current: 1 });
  const current = paging.key === key ? paging.current : 1;
  const setCurrent = (next) => setPaging({ key, current: next(current) });
  useEffect(() => {
    if (!remote) return;
    const controller = new AbortController();
    api
      .get(
        `/catalog/${source}/${encodeURIComponent(entity.id)}/${target}/page`,
        { params: { page: current, limit: 10 }, signal: controller.signal },
      )
      .then(({ data }) => setRequest({ key, data }))
      .catch(() => {
        if (!controller.signal.aborted) setRequest({ key, error: true });
      });
    return () => controller.abort();
  }, [remote, source, entity?.id, target, key, attempt, current]);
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
  if (remote && request.key !== key)
    return <p role="status">Loading related records…</p>;
  if (remote && request.error)
    return (
      <p role="alert">
        Related records are unavailable.{" "}
        <button
          type="button"
          onClick={() => {
            setRequest({});
            setAttempt((n) => n + 1);
          }}
        >
          Retry
        </button>
      </p>
    );
  if (remote) visible = request.data.data;
  if (!visible.length)
    return (
      <EmptyState
        title="No linked records"
        message="The dataset has no matching records for this relationship."
      />
    );
  const filter = query.trim().toLowerCase();
  if (filter)
    visible = visible.filter((record) =>
      [record.name, record.title, record.universityName].some((value) =>
        value?.toLowerCase().includes(filter),
      ),
    );
  return (
    <div className="divide-y divide-outline-variant/30">
      {exportPage && (
        <button
          type="button"
          className="rc-button secondary my-2"
          disabled={!visible.length}
          onClick={() => exportCSV(`${target}-page-${current}`, visible)}
        >
          Export this page as CSV
        </button>
      )}
      {!visible.length && <p>No records on this page match the search.</p>}
      {visible.map((record) => (
        <article
          key={record.id}
          className={`py-4 flex flex-wrap items-center justify-between gap-3 ${type === "publications" ? "rc-publication-row" : ""}`}
        >
          {type === "researchAreas" && <ResearchAreaIcon name={record.name} />}
          {type === "researchers" && (
            <ScholarAvatar record={record} size="sm" />
          )}
          <div className="min-w-0 flex-1">
            <h3 className="text-title-md font-semibold text-primary">
              {record.title || record.name}
            </h3>
            {type === "publications" && <PublicationArea record={record} />}
            <p className="text-body-sm text-on-surface-variant mt-1">
              {type === "publications"
                ? `${record.year ?? "Year unavailable"} · ${record.venue ?? "Venue unavailable"} · ${formatNumber(record.citations)} citations`
                : record.universityName ||
                  record.description ||
                  "Affiliation unavailable"}
            </p>
          </div>
          <div className="rc-record-actions">
          <Link
            className="text-secondary text-label-md font-semibold hover:underline"
            to={`${type === "researchAreas" ? "/research-areas" : `/${type}`}/${record.id}`}
          >
            View {type === "publications" ? "details" : "profile"} →
          </Link>
          {["researchers", "publications"].includes(type) && (
            <AcademicSourceLink
              record={record}
              scholar={type === "researchers"}
            />
          )}
          {["researchers", "publications"].includes(type) && (
            <FavouriteButton
              type={type}
              id={record.id}
              className="rc-button secondary"
            />
          )}
          </div>
        </article>
      ))}
      {remote && (
        <nav aria-label="Related records pagination">
          <button
            type="button"
            disabled={current <= 1}
            onClick={() => {
              setRequest({});
              setCurrent((n) => n - 1);
            }}
          >
            Previous
          </button>{" "}
          Page {current}{" "}
          <button
            type="button"
            disabled={current >= request.data.pagination.totalPages}
            onClick={() => {
              setRequest({});
              setCurrent((n) => n + 1);
            }}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
