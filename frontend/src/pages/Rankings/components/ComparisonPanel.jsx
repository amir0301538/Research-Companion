import "./ranking.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../../services/api";
import {
  toggleComparison,
  clearComparison,
} from "../../../redux/slices/comparisonSlice";
import Icon from "../../../components/common/Icon";
import UniversityInitials from "../../../components/common/UniversityInitials";
import ScholarAvatar from "../../../components/common/ScholarAvatar";
import Button from "../../../components/ui/Button";
import { formatNumber } from "../../../utils/format";
export default function ComparisonPanel({ type = "researchers" }) {
  const ids = useSelector((s) => s.comparison[type]);
  const dispatch = useDispatch();
  const key = ids.join(",");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(true);
  const [choices, setChoices] = useState({});
  const [choiceAttempt, setChoiceAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const records = [];
      let page = 1, totalPages = 1;
      do {
        const {data} = await api.get(`/catalog/${type}`, {
          params: {page, limit: 100, sortBy: "name", sortOrder: "asc"},
          signal: controller.signal
        });
        records.push(...data.data);
        totalPages = data.pagination.totalPages;
        page++;
      } while (page <= totalPages && !controller.signal.aborted);
      if (!controller.signal.aborted) setChoices({type, records: [...new Map(records.map(r => [String(r.id), r])).values()].sort((a,b)=>a.name.localeCompare(b.name))});
    }
    load().catch(() => {if (!controller.signal.aborted) setChoices({type,error:true});});
    return () => controller.abort();
  }, [type, choiceAttempt]);
  const results = choices.type === type ? choices.records?.filter(r => r.name.toLowerCase().includes(search.trim().toLowerCase())) : undefined;
  const [selected, setSelected] = useState({});
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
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
    if (!id) return;
    if (ids.length >= 3 && !ids.includes(id)) return;
    dispatch(toggleComparison({ type, id }));
  }
  return (
    <section className="rc-ranking-panel rc-comparison">
      <h2 className="text-headline-md font-semibold text-primary">
        Compare {type === "researchers" ? "scholars" : "HEIs"}
      </h2>
      <p>Select any two or three records from the entire dataset. Compare publication and citation metrics side by side.</p>
      <div className="rc-comparison-choices">
        <div className="rc-comparison-choice-heading">
          <label htmlFor={`rc-compare-search-${type}`}>Select {type === "researchers" ? "scholars" : "HEIs"}</label>
          <span className="rc-selection-count" role="status">{ids.length} of 3 selected</span>
        </div>
        <div className="rc-comparison-search">
          <Icon name="search" />
          <input id={`rc-compare-search-${type}`} type="search"
            placeholder={type === "researchers" ? "Search or browse scholars…" : "Search or browse HEIs…"}
            value={search} onFocus={()=>setOpen(true)} onChange={e=>{setSearch(e.target.value);setOpen(true)}} />
          <button type="button" aria-label={open?"Collapse choices":"Browse choices"} aria-expanded={open}
            aria-controls={`rc-compare-choices-${type}`} onClick={()=>setOpen(v=>!v)}>
            <Icon name={open?"expand_less":"expand_more"} />
          </button>
        </div>
        {open && <div id={`rc-compare-choices-${type}`} className="rc-comparison-choice-list">
          {choices.type===type && choices.error ? <p role="alert">Selection list unavailable. <button type="button" onClick={()=>{setChoices({});setChoiceAttempt(n=>n+1)}}>Retry</button></p> :
            !results ? <p role="status">Loading choices…</p> : !results.length ? <p>No matching records. Try another name.</p> :
            <div className="rc-choice-grid">
              {results.map(record=>{
                const checked=ids.includes(record.id);
                return <label key={record.id} className={`rc-choice ${checked?"is-selected":""}`}>
                  <input type="checkbox" checked={checked} disabled={ids.length>=3&&!checked} onChange={()=>toggle(record.id)} />
                  {type==="researchers"?<ScholarAvatar record={record} size="sm"/>:<span className="rc-choice-hei-icon"><Icon name="account_balance"/></span>}
                  <span>{record.name}</span>
                </label>
              })}
            </div>}
        </div>}
      </div>
      {key && (
        <div className="rc-selected">
          <h3>Selected records</h3>
          {selected.key !== key ? (
            <p role="status">Loading selections…</p>
          ) : selected.error ? (
            <p role="alert">Selected records are unavailable.</p>
          ) : (
            <div className="rc-selected-records">{selected.data.map((record) => (
              <button
                type="button"
                key={record.id}
                className="rc-selected-record"
                onClick={() => toggle(record.id)}
                aria-label={`Remove ${record.name}`}
              >
                {type === "researchers" ? <ScholarAvatar record={record} size="sm" /> : <UniversityInitials name={record.name}/>}
                <span>{record.name}</span><Icon name="close"/>
              </button>
            ))}</div>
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
