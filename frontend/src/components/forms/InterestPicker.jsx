import { useEffect, useState } from "react";
import ResearchAreaIcon from "../common/ResearchAreaIcon";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { usePage } from "../../hooks/PageContext";
import { useEntitiesById } from "../../hooks/useEntitiesById";
import { api } from "../../services/api";

export default function InterestPicker({
  savedOnly = false,
  chipsOnly = false,
}) {
  const context = usePage();
  const wanted = savedOnly ? context.savedInterests : context.interests;
  const selected = useEntitiesById("research-areas", wanted);
  const [paging, setPaging] = useState({ key: "", current: 1 });
  const [request, setRequest] = useState({});
  const [attempt, setAttempt] = useState(0);
  const query = context.values.q || "";
  const sort = context.values.sort === "name-desc" ? "desc" : "asc";
  const selectedOnly =
    savedOnly || chipsOnly || context.values.selected === "selected";
  const unselected =
    !savedOnly && !chipsOnly && context.values.selected === "unselected";
  const filterKey = JSON.stringify([query, sort, unselected]);
  const current = paging.key === filterKey ? paging.current : 1;
  const setCurrent = (next) =>
    setPaging({ key: filterKey, current: next(current) });
  const key = JSON.stringify([query, sort, current]);
  useEffect(() => {
    if (selectedOnly) return;
    const controller = new AbortController();
    const timer = setTimeout(
      () =>
        api
          .get("/catalog/research-areas", {
            params: {
              q: query,
              sortBy: "name",
              sortOrder: sort,
              page: current,
              limit: 10,
            },
            signal: controller.signal,
          })
          .then(({ data }) => {
            if (!controller.signal.aborted) setRequest({ key, data });
          })
          .catch(() => {
            if (!controller.signal.aborted) setRequest({ key, error: true });
          }),
      200,
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [selectedOnly, query, sort, current, key, attempt]);
  const result = selectedOnly
    ? selected
    : request.key === key
      ? request
      : { loading: true };
  if (result.loading) return <p role="status">Loading research areas...</p>;
  if (result.error)
    return (
      <p role="alert">
        Research areas are unavailable.{" "}
        <button
          type="button"
          onClick={() => {
            setRequest({});
            setAttempt((n) => n + 1);
            selected.retry?.();
          }}
        >
          Retry
        </button>
      </p>
    );
  const chosen = selected.data || [];
  const visible = selectedOnly
    ? chosen
        .filter((area) => area.name.toLowerCase().includes(query.toLowerCase()))
        .toSorted(
          (a, b) => (sort === "desc" ? -1 : 1) * a.name.localeCompare(b.name),
        )
    : result.data.data.filter(
        (area) => !unselected || !context.interests.includes(area.id),
      );
  if (chipsOnly)
    return (
      <div className="flex flex-wrap gap-2">
        {chosen.map((area) => (
          <span
            key={area.id}
            className="inline-flex items-center gap-2 rounded-full bg-secondary/10 text-secondary px-3 py-1 text-label-md"
          >
            <ResearchAreaIcon name={area.name} />
            {area.name}
            <button
              type="button"
              aria-label={`Remove ${area.name}`}
              onClick={() => context.toggleInterest(area.id)}
            >
              <Icon name="close" className="text-sm" />
            </button>
          </span>
        ))}
        <span className="text-body-sm text-outline">
          {chosen.length} selected
        </span>
      </div>
    );
  return (
    <div>
      <div
        className={`grid grid-cols-1 ${savedOnly ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-3"} gap-4`}
      >
        {visible.map((area) => {
          const active = context.interests.includes(area.id);
          return (
            <button
              type="button"
              key={area.id}
              aria-pressed={active}
              onClick={() => context.toggleInterest(area.id)}
              className={`text-left rounded-xl bg-surface-container-lowest border-2 p-space-lg transition-all hover:shadow-md ${active ? "border-secondary bg-secondary/5" : "border-transparent hover:border-outline-variant"}`}
            >
              <span className="flex justify-between gap-3">
                <ResearchAreaIcon name={area.name} />
                <Icon
                  name={active ? "check_circle" : "add_circle_outline"}
                  className={active ? "text-secondary" : "text-outline"}
                />
              </span>
              <h3 className="text-title-md font-semibold text-primary mt-3">
                {area.name}
              </h3>
              <p className="text-body-sm text-on-surface-variant mt-2">
                {area.scholars ?? "Unavailable"} associated scholars ·{" "}
                {active ? "Selected" : "Select interest"}
              </p>
            </button>
          );
        })}
        {!visible.length && (
          <EmptyState
            title={
              savedOnly
                ? "No interests saved"
                : unselected
                  ? "No unselected areas on this page"
                  : "No matching research areas"
            }
            message="Choose a discipline or adjust the search."
          />
        )}
      </div>
      {!selectedOnly && (
        <nav
          aria-label="Research interest pagination"
          className="mt-4 flex gap-3"
        >
          <button
            type="button"
            disabled={current <= 1}
            onClick={() => setCurrent((n) => n - 1)}
          >
            Previous
          </button>
          <span>
            Page {current} of {Math.max(1, result.data.pagination.totalPages)}
          </span>
          <button
            type="button"
            disabled={current >= result.data.pagination.totalPages}
            onClick={() => setCurrent((n) => n + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
