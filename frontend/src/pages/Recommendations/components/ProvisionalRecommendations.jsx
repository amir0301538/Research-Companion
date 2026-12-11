import AcademicSourceLink from "../../../components/common/AcademicSourceLink";
import ResearchAreaIcon from "../../../components/common/ResearchAreaIcon";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../../../services/api";
import PublicationArea from "../../../components/common/PublicationArea";
import ScholarAvatar from "../../../components/common/ScholarAvatar";
import FavouriteButton from "../../../components/ui/FavouriteButton";
import { usePage } from "../../../hooks/PageContext";
import { useEntitiesById } from "../../../hooks/useEntitiesById";
import SaveRecommendation from "./SaveRecommendation";

const labels = {
  researchers: "Researchers",
  publications: "Publications",
  universities: "Universities",
};

export default function ProvisionalRecommendations() {
  const [params, setParams] = useSearchParams();
  const rawArea = params.get("area") ?? "";
  const area = /^[a-zA-Z0-9_-]{1,80}$/.test(rawArea) ? rawArea : "";
  const kind = Object.hasOwn(labels, params.get("kind"))
    ? params.get("kind")
    : "researchers";
  const [term, setTerm] = useState("");
  const [areaPage, setAreaPage] = useState(1);
  const [resultPage, setResultPage] = useState({ key: "", page: 1 });
  const [areas, setAreas] = useState({});
  const [result, setResult] = useState({});
  const [attempt, setAttempt] = useState(0);
  const { savedInterests } = usePage();
  const interestAreas = useEntitiesById("research-areas", savedInterests);
  const areaKey = JSON.stringify([term, areaPage, attempt]);
  const selectionKey = JSON.stringify([area, kind]);
  const page = selectionKey === resultPage.key ? resultPage.page : 1;
  const resultKey = JSON.stringify([selectionKey, page, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      api
        .get("/catalog/research-areas", {
          params: { q: term, page: areaPage, limit: 10 },
          signal: controller.signal,
        })
        .then(({ data }) => {
          if (!controller.signal.aborted) setAreas({ key: areaKey, data });
        })
        .catch(() => {
          if (!controller.signal.aborted)
            setAreas({ key: areaKey, error: true });
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term, areaPage, areaKey]);

  useEffect(() => {
    if (!area) return;
    const controller = new AbortController();
    api
      .get(`/recommendations/${kind}`, {
        params: { researchAreaId: area, page, limit: 10 },
        signal: controller.signal,
      })
      .then(({ data }) => {
        if (!controller.signal.aborted) setResult({ key: resultKey, data });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult({ key: resultKey, error: true });
      });
    return () => controller.abort();
  }, [area, kind, page, resultKey]);

  function select(key, value) {
    setResultPage({ key: "", page: 1 });
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  }

  const resolved = useEntitiesById(
    kind,
    kind === "universities"
      ? []
      : (result.key === resultKey ? result.data?.data || [] : []).map(
          (item) => item.entity.id,
        ),
  );
  const areaList = areas.key === areaKey ? areas.data : null;
  const matches = result.key === resultKey ? result.data : null;
  const choices = new Map(
    [...(interestAreas.data ?? []), ...(areaList?.data ?? [])].map((item) => [
      item.id,
      item.name,
    ]),
  );
  if (area && !choices.has(area)) choices.set(area, area);
  const retry = () => setAttempt((value) => value + 1);

  return (
    <section
      id="recommendation-results"
      className="rc-recommend-panel rounded-xl bg-surface-container-lowest p-space-lg my-5"
    >
      <h2 className="rc-panel-heading font-headline-sm text-primary">
        Explore research recommendations
      </h2>
      <Link className="rc-button secondary" to="/recommendations/history">
        View recommendation history
      </Link>
      <p className="text-body-sm text-on-surface-variant">
        {areaList?.source === "mock" ? "Sample dataset. " : ""}Candidates are
        linked to the selected area and ordered by name.
      </p>
      <label className="rc-field">
        Find a research area
        <input
          placeholder="Search research areas by name…" maxLength={120}
          value={term}
          onChange={(event) => {
            setTerm(event.target.value);
            setAreaPage(1);
          }}
        />
      </label>
      {areas.key === areaKey && areas.error ? (
        <p role="alert">
          Areas unavailable.{" "}
          <button type="button" onClick={retry}>
            Retry
          </button>
        </p>
      ) : !areaList ? (
        <p role="status">Loading areas.</p>
      ) : (
        <>
          <label className="rc-field">
            Research area{" "}
            <select
              value={area}
              onChange={(event) => select("area", event.target.value)}
            >
              <option value="">Choose an area</option>
              {Array.from(choices, ([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <div className="rc-modern-pagination">
            <button
              type="button"
              disabled={areaPage <= 1}
              onClick={() => setAreaPage((value) => value - 1)}
            >
              Previous areas
            </button>{" "}
            <span>Page {areaPage}</span>{" "}
            <button
              type="button"
              disabled={areaPage >= areaList.pagination.totalPages}
              onClick={() => setAreaPage((value) => value + 1)}
            >
              Next areas
            </button>
          </div>
        </>
      )}
      <label className="rc-field">
        Category{" "}
        <select
          aria-label="Recommendation category"
          value={kind}
          onChange={(event) => select("kind", event.target.value)}
        >
          {Object.entries(labels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {area && (
        <span className="inline-flex ml-3">
          <ResearchAreaIcon name={choices.get(area)} />
        </span>
      )}
      {area && (
        <Link className="text-secondary ml-3" to={`/research-areas/${area}`}>
          Explore selected research area
        </Link>
      )}
      {area &&
        (result.key === resultKey && result.error ? (
          <p role="alert">
            Recommendations unavailable.{" "}
            <button type="button" onClick={retry}>
              Retry
            </button>
          </p>
        ) : !matches ? (
          <p role="status">Loading recommendations.</p>
        ) : (
          <>
            <p>
              {matches.pagination.total}{" "}
              {matches.source === "mock" ? "sample " : ""}matches
            </p>
            {matches.data.length ? (
              <ul>
                {matches.data.map(({ entity, explanation }) => (
                  <li
                    key={JSON.stringify([area, kind, entity.id])}
                    className="py-3 border-b"
                  >
                    <Link
                      className="inline-flex items-center gap-2 text-secondary"
                      to={`/${kind}/${entity.id}`}
                    >
                      {kind === "researchers" && (
                        <ScholarAvatar record={entity} size="sm" />
                      )}
                      {entity.title || entity.name}
                    </Link>
                    {kind === "publications" && (
                      <PublicationArea
                        record={{
                          areaId: entity.areaId ?? matches.area?.id,
                          areaName: entity.areaName ?? matches.area?.name,
                        }}
                      />
                    )}
                    <p>{explanation}</p>
                    <div className="flex flex-wrap gap-3 my-2">
                      {kind !== "universities" && (
                        <FavouriteButton
                          type={kind}
                          id={entity.id}
                          className="rc-button secondary"
                        />
                      )}
                      {kind !== "universities" && (
                        <AcademicSourceLink
                          record={
                            resolved.data?.find(
                              (item) => item.id === entity.id,
                            ) || entity
                          }
                          scholar={kind === "researchers"}
                        />
                      )}
                      <SaveRecommendation
                        kind={kind}
                        areaId={area}
                        entityId={entity.id}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                No explicit area associations are available in this dataset.
              </p>
            )}
            <nav className="rc-modern-pagination" aria-label="Recommendation pages">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setResultPage({ key: selectionKey, page: page - 1 })
                }
              >
                Previous
              </button>{" "}
              Page {page}{" "}
              <button
                type="button"
                disabled={page >= matches.pagination.totalPages}
                onClick={() =>
                  setResultPage({ key: selectionKey, page: page + 1 })
                }
              >
                Next
              </button>
            </nav>
          </>
        ))}
    </section>
  );
}
