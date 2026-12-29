import Icon from "../common/Icon";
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
  pageSize = 10,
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
  const universityPublications = source === "universities" && type === "publications";
  const scholarPublications = source === "researchers" && type === "publications";
  const scope = `${source}:${entity?.id}:${target}:${pageSize}`;
  const [search, setSearch] = useState({ scope: "", text: "" });
  const searchText = search.scope === scope ? search.text : "";
  const filter = (scholarPublications ? searchText : query).trim();
  const key = JSON.stringify([scope, scholarPublications ? filter : ""]);
  const [request, setRequest] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [paging, setPaging] = useState({ key: "", current: 1 });
  const current = paging.key === key ? paging.current : 1;
  const setCurrent = (next) => setPaging({ key, current: next(current) });
  const requestKey = JSON.stringify([key, current, attempt]);
  useEffect(() => {
    if (!remote) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      const path = scholarPublications ? "/catalog/publications" : `/catalog/${source}/${encodeURIComponent(entity.id)}/${target}/page`;
      const params = scholarPublications
        ? { page: current, limit: pageSize, researcherId: entity.id, sortBy: "year", sortOrder: "desc", ...(filter ? {q:filter} : {}) }
        : { page: current, limit: pageSize };
      api.get(path, { params, signal: controller.signal })
        .then(({ data }) => { if (!controller.signal.aborted) setRequest({ key: requestKey, data }); })
        .catch(() => { if (!controller.signal.aborted) setRequest({ key: requestKey, error: true }); });
    }, scholarPublications && filter ? 250 : 0);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [remote, source, entity?.id, target, requestKey, current, pageSize, scholarPublications, scholarPublications ? filter : ""]);
  let visible = records;
  if (entity && page.name === "scholar_profile_details")
    visible = records.filter((record) =>
      type === "publications"
        ? String(record.researcherId) === String(entity.id)
        : type === "researchAreas"
          ? (entity.areaIds ?? []).map(String).includes(String(record.id))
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
  const pending = remote && request.key !== requestKey;
  const failed = remote && !pending && request.error;
  if (remote) visible = !pending && !failed ? request.data.data : [];
  if (filter && (!remote || !scholarPublications)) {
    const term = filter.toLowerCase();
    visible = visible.filter(record => [record.name, record.title, record.universityName].some(value => typeof value === "string" && value.toLowerCase().includes(term)));
  }
  if (!remote && scholarPublications) visible = [...visible].sort((a,b) => (b.year ?? -Infinity) - (a.year ?? -Infinity));
  const total = remote ? (!pending && !failed ? request.data.pagination.total : null) : visible.length;
  const totalPages = remote ? (!pending && !failed ? request.data.pagination.totalPages : 0) : Math.ceil(visible.length / pageSize);
  if (!remote && scholarPublications) visible = visible.slice((current-1)*pageSize, current*pageSize);
  return (
    <div className={`rc-related-records ${universityPublications?"rc-related-publication-grid":""}`} aria-busy={pending}>
      {scholarPublications && <div className="rc-related-search">
        <label className="rc-related-search-field"><Icon name="search" /><input type="search" aria-label="Search this scholar's publications by title" placeholder="Search this scholar’s publications by title…" value={searchText} maxLength={120} onChange={event => {setSearch({scope, text:event.target.value});setPaging({key:"",current:1});}} /></label>
        {searchText && <button type="button" className="rc-scholar-action" onClick={() => {setSearch({scope,text:""});setPaging({key:"",current:1});}}>Clear</button>}
      </div>}
      {pending && <p className="rc-related-status" role="status">Loading related records…</p>}
      {failed && <p className="rc-related-status" role="alert">Related records are unavailable. <button type="button" className="rc-scholar-action" onClick={() => setAttempt(n => n+1)}>Retry</button></p>}
      {!pending && !failed && <>
      {scholarPublications && total != null && <p className="rc-related-status" role="status">{total === 0 ? "0" : `${(current-1)*pageSize+1}–${Math.min(current*pageSize,total)} of ${total}`} {filter ? "matching publications" : "linked publications"}</p>}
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
      {!visible.length && <EmptyState title={filter ? "No matching records" : "No linked records"} message={filter ? "Try a different search title." : "The dataset has no matching records for this relationship."} />}
      {visible.map((record) => (
        <article
          key={record.id}
          className={`rc-related-row py-4 flex flex-wrap items-center justify-between gap-3 ${type === "publications" ? "rc-publication-row" : ""}`}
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
            {universityPublications && <div className="rc-publication-meta"><div><small>Year</small><strong>{record.year??"Not recorded"}</strong></div><div><small>Venue</small><strong>{record.venue??"Not recorded"}</strong></div><div><small>Citations</small><strong>{formatNumber(record.citations)}</strong></div></div>}
            {!universityPublications && (type !== "researchAreas" || record.description || record.category) && <p className="text-body-sm text-on-surface-variant mt-1">
              {type === "publications"
                ? `${record.year ?? "Year unavailable"} · ${record.venue ?? "Venue unavailable"} · ${formatNumber(record.citations)} citations`
                : type === "researchAreas" ? (record.description || record.category) : record.universityName || record.description || "Affiliation unavailable"}
            </p>}
          </div>
          <div className="rc-record-actions">
          <Link
            className="rc-scholar-action"
            to={`${type === "researchAreas" ? "/research-areas" : `/${type}`}/${record.id}`}
          >
            <Icon name={type === "publications" ? "description" : "arrow_forward"} /> View {type === "publications" ? "details" : type === "researchAreas" ? "area" : "profile"}
          </Link>
          {["researchers", "publications"].includes(type) && (
            <AcademicSourceLink
              record={record}
              scholar={type === "researchers"}
              hideUnavailable={universityPublications}
              className="rc-scholar-action rc-related-source"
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
      {(remote || scholarPublications) && totalPages > 1 && (
        <nav className="rc-related-pagination" aria-label="Related records pagination">
          <button className="rc-scholar-action" type="button" disabled={current <= 1} onClick={() => setCurrent(n => n-1)}><Icon name="chevron_left" /> Previous</button>
          <span>Page {current} of {totalPages}</span>
          <button className="rc-scholar-action" type="button" disabled={current >= totalPages} onClick={() => setCurrent(n => n+1)}>Next <Icon name="chevron_right" /></button>
        </nav>
      )}
      </>}
    </div>
  );
}
