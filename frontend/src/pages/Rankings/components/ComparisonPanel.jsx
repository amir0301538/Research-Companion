import "./ranking.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../../services/api";
import {
  toggleComparison,
  clearComparison,
} from "../../../redux/slices/comparisonSlice";
import ScholarAvatar from "../../../components/common/ScholarAvatar";
import Button from "../../../components/ui/Button";
import { formatNumber } from "../../../utils/format";
export default function ComparisonPanel({ type = "researchers" }) {
  const ids = useSelector((s) => s.comparison[type]);
  const dispatch = useDispatch();
  const key = ids.join(",");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [choices, setChoices] = useState({});
  const [selected, setSelected] = useState({});
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    const timer = setTimeout(
      () =>
        api
          .get(`/catalog/${type}`, {
            params: { q: search, page, limit: 10 },
            signal: c.signal,
          })
          .then((r) => setChoices({ data: r.data }))
          .catch(() => {
            if (!c.signal.aborted) setChoices({ error: true });
          }),
      200,
    );
    return () => {
      clearTimeout(timer);
      c.abort();
    };
  }, [type, search, page, attempt]);
  useEffect(() => {
    if (!key) return;
    const c = new AbortController();
    Promise.all(
      key
        .split(",")
        .map((id) =>
          api.get(`/catalog/${type}/${encodeURIComponent(id)}`, {
            signal: c.signal,
          }),
        ),
    )
      .then((r) => setSelected({ key, data: r.map((x) => x.data) }))
      .catch(() => {
        if (!c.signal.aborted) setSelected({ key, error: true });
      });
    return () => c.abort();
  }, [type, key, attempt]);
  useEffect(() => {
    if (ids.length < 2) return;
    const c = new AbortController();
    api
      .get(`/compare/${type}`, { params: { ids: key }, signal: c.signal })
      .then((r) => setState({ key, data: r.data }))
      .catch(() => {
        if (!c.signal.aborted) setState({ key, error: true });
      });
    return () => c.abort();
  }, [type, key, attempt, ids.length]);
  function toggle(id) {
    if (ids.length >= 3 && !ids.includes(id)) return;
    dispatch(toggleComparison({ type, id }));
  }
  return (
    <section className="rc-ranking-panel rc-comparison">
      <h2 className="text-headline-md font-semibold text-primary">
        Compare {type === "researchers" ? "scholars" : "universities"}
      </h2>
      <p>Select any two or three records from the entire dataset. Compare publication and citation metrics side by side.</p>
      <label className="rc-search">
        Search {type === "researchers" ? "scholars" : "universities"} by name
        <input
          type="search"
          placeholder={type === "researchers" ? "Search any scholar by name…" : "Search any university by name…"}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
            setChoices({});
          }}
        />
      </label>
      <p className="rc-selection-count">{ids.length} of 3 selected · Selections stay when you search or change pages.</p>
      {choices.error ? (
        <p role="alert">
          Selection list unavailable.{" "}
          <button
            type="button"
            onClick={() => {
              setChoices({});
              setAttempt((n) => n + 1);
            }}
          >
            Retry
          </button>
        </p>
      ) : !choices.data ? (
        <p role="status">Loading choices…</p>
      ) : (
        <>
          <div className="rc-choice-grid">
            {choices.data.data.length === 0 && <p>No matching records. Try another name.</p>}
            {choices.data.data.map((record) => (
              <label key={record.id} className={`rc-choice ${ids.includes(record.id) ? "is-selected" : ""}`}>
                <input
                  type="checkbox"
                  checked={ids.includes(record.id)}
                  disabled={ids.length >= 3 && !ids.includes(record.id)}
                  onChange={() => toggle(record.id)}
                />
                {type === "researchers" && (
                  <ScholarAvatar record={record} size="sm" />
                )}
                {record.name}
              </label>
            ))}
          </div>
          <nav aria-label="Comparison selection pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                setChoices({});
                setPage((n) => n - 1);
              }}
            >
              Previous
            </button>{" "}
            Page {page}{" "}
            <button
              type="button"
              disabled={page >= choices.data.pagination.totalPages}
              onClick={() => {
                setChoices({});
                setPage((n) => n + 1);
              }}
            >
              Next
            </button>
          </nav>
        </>
      )}
      {key && (
        <div className="rc-selected">
          <h3>Selected records</h3>
          {selected.key !== key ? (
            <p role="status">Loading selections…</p>
          ) : selected.error ? (
            <p role="alert">Selected records are unavailable.</p>
          ) : (
            selected.data.map((record) => (
              <button
                type="button"
                key={record.id}
                className="inline-flex items-center gap-2"
                onClick={() => toggle(record.id)}
              >
                {type === "researchers" && (
                  <ScholarAvatar record={record} size="sm" />
                )}
                Remove {record.name}
              </button>
            ))
          )}
        </div>
      )}
      {ids.length >= 2 &&
        (state.key !== key ? (
          <p role="status">Loading comparison…</p>
        ) : state.error ? (
          <p role="alert">
            Comparison unavailable.{" "}
            <button type="button" onClick={() => setAttempt((n) => n + 1)}>
              Retry
            </button>
          </p>
        ) : (
          <div className="rc-results">
            <h3>Comparison results</h3><p>Highlighted cells indicate the highest available value for each metric. Ties are highlighted equally.</p>
            <div className="table-scroll">
            <table className="w-full text-left text-body-sm">
              <thead>
                <tr>
                  <th>Metric</th>
                  {state.data.items.map((item) => (
                    <th key={item.entity.id}>
                      <span className="inline-flex items-center gap-2">
                        {type === "researchers" && (
                          <ScholarAvatar record={item.entity} size="sm" />
                        )}
                        {item.entity.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Collected publications</th>
                  {state.data.items.map((item) => (
                    <MetricCell key={item.entity.id} value={item.uniquePublicationCount} values={state.data.items.map(x => x.uniquePublicationCount)} />
                  ))}
                </tr>
                <tr>
                  <th>Known publication citations</th>
                  {state.data.items.map((item) => (
                    <MetricCell key={item.entity.id} value={item.publicationCitations?.knownTotal} values={state.data.items.map(x => x.publicationCitations?.knownTotal)} />
                  ))}
                </tr>
                {type === "universities" && (
                  <>
                    <tr>
                      <th>Associated scholars</th>
                      {state.data.items.map((item) => (
                        <MetricCell key={item.entity.id} value={item.collectedResearcherCount} values={state.data.items.map(x => x.collectedResearcherCount)} />
                      ))}
                    </tr>
                    <tr>
                      <th>Average Scholar H-index</th>
                      {state.data.items.map((item) => (
                        <MetricCell key={item.entity.id} value={item.averageScholarHIndex} values={state.data.items.map(x => x.averageScholarHIndex)} />
                      ))}
                    </tr>
                  </>
                )}
                {type === "researchers" && (
                  <tr>
                    <th>Recorded h-index</th>
                    {state.data.items.map((item) => (
                      <MetricCell key={item.entity.id} value={item.recordedResearcherMetrics?.hIndex} values={state.data.items.map(x => x.recordedResearcherMetrics?.hIndex)} />
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
            </div>
          </div>
        ))}
      <Button
        variant="secondary"
        className="mt-3"
        onClick={() => dispatch(clearComparison(type))}
      >
        Clear comparison
      </Button>
    </section>
  );
}

function MetricCell({value, values}) {
  const valid = values.filter(v => v !== null && v !== undefined && v !== "" && Number.isFinite(Number(v))).map(Number);
  const available = value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
  const leader = available && valid.length >= 2 && Number(value) === Math.max(...valid);
  return <td className={leader ? "rc-metric-leader" : ""}>{available ? formatNumber(value) : "Not available"}{leader && <span className="rc-leader-label">{valid.filter(v => v === Number(value)).length > 1 ? "Joint highest" : "Highest"}</span>}</td>;
}
