import {AdminTitle} from "./AdminUI";
import { useEffect, useState } from "react";
import { api } from "../../services/api";

const base = "/admin/classification";
const initialFilters = { page: 1, q: "", area: "", topic: "", review: "", method: "", minScore: "", sort: "similarity", outcome: "", domain: "" };
const complete = status => status === "COMPLETED" || status === "APPLIED";
const score = value => Number.isFinite(value) ? value.toFixed(3) : "—";
const outcomes = { CLASSIFIED: "Supported computing", OUT_OF_DOMAIN: "Out of domain", REVIEW_REQUIRED: "Review required" };

function Counts({ values, label }) {
  const maximum = Math.max(1, ...values.map(item => item.count));
  return <section aria-label={label} className="rounded-xl bg-surface-container-lowest p-4">
    <h3 className="font-semibold text-primary">{label}</h3>
    <ul className="mt-2 space-y-2">{values.map(item => <li key={item.id}>
      <div className="flex justify-between gap-2"><span>{item.name}</span><strong>{item.count}</strong></div>
      <div aria-hidden="true" className="h-1.5 rounded bg-surface-container-high"><div className="h-full rounded bg-secondary" style={{ width: `${item.count / maximum * 100}%` }} /></div>
    </li>)}</ul>
  </section>;
}

function Results({ run, topics }) {
  const [filters, setFilters] = useState(initialFilters);
  const [state, setState] = useState({ loading: true });
  const [refresh, setRefresh] = useState(0);
  const query = JSON.stringify(Object.fromEntries(Object.entries({ ...filters, limit: 25 }).filter(([, value]) => value !== "")));
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      api.get(`${base}/runs/${run.id}/results`, { params: JSON.parse(query), signal: controller.signal })
        .then(({ data }) => setState({ data, query }))
        .catch(() => { if (!controller.signal.aborted) setState({ error: true, query }); });
    }, 200);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [run.id, query, refresh]);
  const change = ({ target }) => setFilters(previous => ({ ...previous, [target.name]: target.value, page: 1 }));
  const { data } = state;
  const areaNames = new Map((data?.areas ?? []).map(area => [area.id, area.name]));
  return <section id="classification-results" className="rounded-xl bg-surface-container-lowest p-4 scroll-mt-24">
    <h2 className="text-title-md font-semibold text-primary">Proposed assignments</h2>
    <div className="mt-3 grid gap-3 md:grid-cols-3">
      <label className="rc-field">Publication title<input name="q" value={filters.q} onChange={change} maxLength={150} /></label>
      <label className="rc-field">Proposed area<select name="area" value={filters.area} onChange={change}><option value="">All areas</option>{data?.areas.map(area => <option key={area.id} value={area.id}>{area.name}</option>)}</select></label>
      {!run.historical && <><label className="rc-field">Processing outcome<select name="outcome" value={filters.outcome} onChange={change}><option value="">All outcomes</option>{Object.entries(outcomes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label className="rc-field">Domain<select name="domain" value={filters.domain} onChange={change}><option value="">All domains</option><option value="IN_DOMAIN">Computing</option><option value="OUT_OF_DOMAIN">Non-computing</option><option value="UNCERTAIN">Uncertain domain</option></select></label></>}
      <label className="rc-field">Discovered topic<select name="topic" value={filters.topic} onChange={change}><option value="">All topics</option><option value="-1">Outliers</option>{topics.map(topic => <option key={topic.topicId} value={topic.topicId}>{topic.topicId} · {topic.label}</option>)}</select></label>
      <label className="rc-field">Review<select aria-label="Assignment review" name="review" value={filters.review} onChange={change}><option value="">All</option><option value="true">Review required</option><option value="false">Review not required</option></select></label>
      <label className="rc-field">Method<select name="method" value={filters.method} onChange={change}><option value="">All methods</option><option value="topic-aware">Topic-aware</option><option value="semantic-only">Document only</option><option value="unusable-text">Unusable text</option></select></label>
      <label className="rc-field">Minimum similarity<input type="number" min="-1" max="1" step="0.01" name="minScore" value={filters.minScore} onChange={change} /></label>
      <label className="rc-field">Sort by<select name="sort" value={filters.sort} onChange={change}><option value="similarity">Highest similarity</option><option value="title">Publication title</option></select></label>
    </div>
    {state.query !== query ? <p role="status">Loading assignments…</p> : state.error ? <p role="alert">Could not load assignments. <button type="button" onClick={() => setRefresh(value => value + 1)}>Retry</button></p> : <>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-body-sm">
          <thead><tr>{["Publication", "Previous area", "Proposed area", "Topic", "Similarity", "Margin", "Method", "Review", "Status"].map(label => <th className="p-2" key={label}>{label}</th>)}</tr></thead>
          <tbody>{data.data.map(row => <tr className="border-t border-outline-variant" key={row.publicationId}>
            <td className="p-2">{row.publicationTitle ?? `Publication ${row.publicationId}`}</td><td className="p-2">{areaNames.get(row.previousResearchAreaId) ?? "—"}</td>
            <td className="p-2">{row.assignedResearchAreaName ?? "—"}</td><td className="p-2">{row.discoveredTopicId === -1 ? "Outlier" : row.topicLabel ?? "—"}</td>
            <td className="p-2">{score(row.finalSimilarityScore)}</td><td className="p-2">{score(row.scoreMargin)}</td><td className="p-2">{row.assignmentMethod}</td>
            <td className="p-2">{row.reviewReason ?? "-"}</td><td className="p-2">{row.previousResearchAreaId ? "Existing assignment preserved" : outcomes[row.outcome] ?? (row.assignedResearchAreaId ? "Historical proposal" : "Exception")}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-3"><span>{data.total} matching publications</span>
        <button type="button" disabled={data.page <= 1} onClick={() => setFilters(previous => ({ ...previous, page: previous.page - 1 }))}>Previous</button>
        <span>Page {data.page}</span><button type="button" disabled={data.page * data.limit >= data.total} onClick={() => setFilters(previous => ({ ...previous, page: previous.page + 1 }))}>Next</button>
      </div>
    </>}
  </section>;
}

export default function PublicationClassification() {
  const [status, setStatus] = useState(null);
  const [selected, setSelected] = useState("");
  const [topics, setTopics] = useState({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const run = status?.runs.find(item => item.id === selected) ?? status?.latest;
  const result = run && complete(run.status);
  useEffect(() => {
    const controller = new AbortController();
    let timer;
    const poll = async () => {
      try {
        const { data } = await api.get(`${base}/status`, { signal: controller.signal });
        if (!controller.signal.aborted) { setStatus(data); timer = setTimeout(poll, data.activeRunId ? 2000 : 15000); }
      } catch { if (!controller.signal.aborted) setError("Could not load Oracle classification status."); }
    };
    void poll();
    return () => { controller.abort(); clearTimeout(timer); };
  }, [refresh]);
  useEffect(() => {
    if (!result) return undefined;
    const controller = new AbortController();
    api.get(`${base}/runs/${run.id}/topics`, { signal: controller.signal }).then(({ data }) => setTopics({ id: run.id, data }))
      .catch(() => { if (!controller.signal.aborted) setTopics({ id: run.id, error: true }); });
    return () => controller.abort();
  }, [run?.id, result]);
  const topicRows = topics.id === run?.id ? topics.data ?? [] : [];

  async function action(kind, option) {
    setPending(true);
    setError("");
    setNotice("");
    try {
      if (kind === "start") {
        const { data } = await api.post(`${base}/runs`, {});
        setSelected(data.id);
      } else if (kind === "pending" || kind === "retry") {
        const { data } = await api.post(`${base}/${kind}`, {});
        if (data.id) setSelected(data.id);
        else setNotice(data.reason === "UP_TO_DATE" ? "No publications are queued for this operation." : data.reason.replaceAll("_", " "));
      } else if (kind === "automation") {
        await api.post(`${base}/automation`, { paused: !status.automatic.paused });
      } else if (kind === "apply") {
        await api.post(`${base}/runs/${run.id}/apply`, { digest: run.digest });
        setConfirm(false);
      } else {
        const { data } = await api.get(`${base}/runs/${run.id}/export.csv`, { responseType: "blob", params: option ? { kind: option } : {} });
        const url = URL.createObjectURL(data);
        const link = document.createElement("a");
        link.href = url; link.download = `publication-classification-${option || "results"}-${run.id}.csv`; link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      if (kind !== "export") setRefresh(value => value + 1);
    } catch (failure) {
      setError(failure.response?.data?.message ?? "Classification request failed. Please retry.");
    } finally { setPending(false); }
  }

  return <main className="rc-admin-page rc-admin-classification">
    <AdminTitle title="Publication Classification" icon="category" description="Monitor classification coverage, review results and apply authorized assignments."/>
    {error && <p role="alert">{error} <button type="button" onClick={() => { setError(""); setRefresh(value => value + 1); }}>Refresh</button></p>}
    {notice && <p role="status">{notice}</p>}
    {!status && !error && <p role="status">Loading Oracle classification status…</p>}
    {status && <>
      <dl className="rc-admin-classification-metrics">
        {[["Publications", status.total], ["Classified", status.classified], ["Unclassified", status.unclassified],
          ["Computing candidates", status.candidates], ["Computing saved", status.classifiedComputing ?? 0],
          ["Overall coverage", status.total ? `${(status.classified * 100 / status.total).toFixed(1)}%` : "-"],
          ["Computing coverage", status.knownComputing ? `${((status.classifiedComputing ?? 0) * 100 / status.knownComputing).toFixed(1)}%` : "-"],
          ["Out of domain", status.processing?.outside ?? "-"], ["Review required", status.processing?.review ?? "-"],
          ["Unprocessed", status.processing?.pending ?? "-"], ["Processing failures", status.processing?.failed ?? "-"]].map(([label, value]) =>
          <div className="rounded-xl bg-surface-container-lowest p-4" key={label}><dt>{label}</dt><dd className="text-title-md font-bold text-primary">{value}</dd></div>)}
      </dl>
      <section className="rounded-xl bg-surface-container-lowest p-4 space-y-3">
        <div><strong>{status.model}</strong><p>Computer Science and Computing. Applying an authorized preview fills supported assignments that are still empty.</p></div>
        {status.automatic && <div>
          <p>Automatic classification <strong>{status.automatic.state.replaceAll("_", " ")}</strong> · {status.automatic.writeAuthorized ? "Limited writes authorized" : "Preview only"}</p>
          <button className="rc-button secondary" type="button" disabled={pending || !status.automatic.enabled} onClick={() => action("automation")}>{status.automatic.paused ? "Resume automation" : "Pause automation"}</button>
        </div>}
        <p>Data source <strong>{status.source}</strong></p>
        {run?.preflight && <p>Oracle snapshot {new Date(run.preflight.extractedAt).toLocaleString()} · {run.preflight.uniquePublications} unique publications · {run.preflight.uniqueAreas} candidate areas</p>}
        {result && <p>{run.summary.validPublications} publications scored · {run.summary.topics} discovered topics · {run.summary.outliers} outliers · {run.summary.unusableText} unusable texts</p>}
        <p>Last completed preview {status.lastCompleted ? new Date(status.lastCompleted).toLocaleString() : "—"}</p>
        {status.runs.length > 0 && <label className="rc-field">Review run<select value={run?.id ?? ""} onChange={event => { setSelected(event.target.value); setConfirm(false); }}>
          {status.runs.map(item => <option key={item.id} value={item.id}>{new Date(item.createdAt).toLocaleString()} · {item.status}</option>)}
        </select></label>}
        {run && <p role="status">{run.status}{run.stage ? ` · ${run.stage}` : ""}{run.error ? ` · ${run.error}` : ""}</p>}
        {run?.digest && <p className="break-all text-body-sm">Preview SHA-256 <code>{run.digest}</code></p>}
        {run?.historical && <p>Historical V1 baseline. Applying this run is disabled.</p>}
        <div className="flex flex-wrap gap-3">
          <button className="rc-button primary" type="button" disabled={pending || !!status.activeRunId} onClick={() => action("start")}>Run Classification Preview</button>
          <button className="rc-button secondary" type="button" disabled={pending || !!status.activeRunId} onClick={() => action("pending")}>Process Pending Publications</button>
          <button className="rc-button secondary" type="button" disabled={pending || !!status.activeRunId || !status.processing?.failed} onClick={() => action("retry")}>Retry Failed Publications</button>
          {result && <><a className="rc-button secondary" href="#classification-results">View Results</a><button className="rc-button secondary" type="button" disabled={pending} onClick={() => action("export")}>Export CSV</button></>}
          {result && !run.historical && <><button className="rc-button secondary" type="button" disabled={pending} onClick={() => action("export", "outside")}>Export Out-of-Domain Publications</button><button className="rc-button secondary" type="button" disabled={pending} onClick={() => action("export", "review")}>Export Review-Required Publications</button><button className="rc-button secondary" type="button" disabled={pending} onClick={() => action("export", "taxonomy")}>Export Computing Taxonomy Audit</button></>}
          {run?.status === "COMPLETED" && <button className="rc-button secondary" type="button" disabled={pending || !run.applyAllowed || !!status.activeRunId} onClick={() => setConfirm(true)}>Apply Classification</button>}
        </div>
        {run?.status === "COMPLETED" && !run.applyAllowed && <p>Applying requires authorization for this exact preview.</p>}
        {confirm && run?.applyAllowed && <div role="alertdialog" aria-label="Confirm publication classification" className="border border-outline-variant rounded p-3 space-y-2">
          <p>Update <code>PUBLICATIONS.RESEARCH_AREA_ID</code> for {run.summary.proposedUpdates} pending publications? Existing assignments will be preserved. Of the pending updates, {run.summary.proposedReviewRequired ?? "—"} require review.</p>
          <button className="rc-button primary" type="button" disabled={pending} onClick={() => action("apply")}>Confirm database update</button>{" "}
          <button type="button" disabled={pending} onClick={() => setConfirm(false)}>Cancel</button>
        </div>}
      </section>
      {result && <>
        <Results key={run.id} run={run} topics={topicRows} />
        <div className="grid gap-3 lg:grid-cols-2">
          <Counts label="Proposed updates by research area" values={(run.summary.proposedDistribution ?? run.summary.distribution).filter(item => item.count > 0)} />
          <Counts label="Publications per discovered topic" values={topicRows.map(topic => ({ id: topic.topicId, name: topic.label || `Topic ${topic.topicId}`, count: topic.publicationCount }))} />
        </div>
        <section className="rounded-xl bg-surface-container-lowest p-4"><h2 className="text-title-md text-primary">Topic evidence</h2>
          {topics.id === run.id && topics.error && <p role="alert">Topic evidence is unavailable.</p>}
          {topicRows.map(topic => <details className="border-b border-outline-variant py-2" key={topic.topicId}>
            <summary>{topic.topicId} · {topic.label || "Unnamed topic"} · {topic.publicationCount} publications</summary>
            <p>Closest canonical areas</p><ul>{topic.areas.map(area => <li key={area.id}>{area.name} · {score(area.similarity)}</li>)}</ul>
            <p>Representative publications</p><ul>{topic.representatives.map(publication => <li key={publication.id}>{publication.title ?? publication.id}</li>)}</ul>
          </details>)}
        </section>
      </>}
    </>}
  </main>;
}
