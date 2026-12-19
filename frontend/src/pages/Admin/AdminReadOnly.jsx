import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { Link } from "react-router-dom";

const metrics = { researchers: "Researchers", publications: "Publications", universities: "Universities", researchAreas: "Research areas" };

export default function AdminReadOnly() {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      api.get("/admin/overview", { signal: controller.signal }),
      api.get("/admin/catalog/publications", { params:{ researchAreaId:"unassigned", limit:1 }, signal:controller.signal }),
    ])
      .then(([overview, unassigned]) => {
        if (!controller.signal.aborted) setState({ data:overview.data, unassigned:unassigned.data.pagination.total });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ error: true });
      });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({});
    setAttempt(value => value + 1);
  }

  const sample = state.data?.source === "mock";
  return (
    <main className="pt-24 px-space-lg">
      <section className="rounded-xl bg-surface-container-lowest p-space-lg">
        <h1 className="font-headline-lg text-primary">{sample ? "Development administration" : "Dataset administration"}</h1>
        <p>{sample ? "Read-only overview of illustrative records." : "Read-only dataset overview."} Data modification and pipeline operations are unavailable.</p>
        {state.error ? (
          <p role="alert">Overview unavailable. <button type="button" onClick={retry}>Retry</button></p>
        ) : state.data ? (
          <dl>
            {Object.entries(metrics).map(([key, label]) => (
              <div key={key}><dt>{label}</dt><dd>{state.data[key] ?? "Unavailable"}</dd></div>
            ))}
            <div><dt><Link className="text-secondary" to="/admin/quality">Unclassified publications</Link></dt><dd>{state.unassigned}</dd></div>
          </dl>
        ) : <p role="status">Loading overview.</p>}
      </section>
    </main>
  );
}
