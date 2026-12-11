import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../../services/api";

export default function PublicationResearchAreaCoverageSection() {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const query = params => api.get("/catalog/publications", { params:{limit:1,...params}, signal:controller.signal });
    Promise.all([query({}), query({researchAreaId:"unassigned"})]).then(([all, pending]) => {
      if (!controller.signal.aborted) setState({ total:all.data.pagination.total, pending:pending.data.pagination.total });
    }).catch(() => { if (!controller.signal.aborted) setState({error:true}); });
    return () => controller.abort();
  }, [attempt]);
  const assigned = state.total - state.pending;
  const percent = state.total ? Math.round(assigned / state.total * 100) : 0;
  return <section className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-xl">
    <h2 className="font-headline-sm text-primary">Publication research-area coverage</h2>
    {state.error ? <p role="alert">Coverage unavailable. <button type="button" onClick={() => { setState({}); setAttempt(value => value + 1); }}>Retry</button></p> :
      state.total === undefined ? <p role="status">Loading coverage.</p> : <>
        <p>{assigned} of {state.total} publications have an assigned research area.</p>
        <progress className="w-full" value={percent} max="100" aria-label="Percentage of publications assigned to a research area" />
        <Link className="text-secondary" to="/publications?area=unassigned">Browse {state.pending} unclassified publications</Link>
      </>}
  </section>;
}
