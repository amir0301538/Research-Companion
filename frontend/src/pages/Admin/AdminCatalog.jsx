import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PublicationArea from "../../components/common/PublicationArea";
import ScholarAvatar from "../../components/common/ScholarAvatar";
import { api } from "../../services/api";

export default function AdminCatalog({ title, type, issuesOnly }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState({ page: 1, q: "" });
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    api.get(`/admin/catalog/${type}`, {
      params: { ...query, limit: 20, ...(issuesOnly ? { researchAreaId: "unassigned" } : {}) },
      signal: controller.signal,
    }).then(({data}) => { if (!controller.signal.aborted) setState({ data }); })
      .catch(() => { if (!controller.signal.aborted) setState({ error:true }); });
    return () => controller.abort();
  }, [type, issuesOnly, query, attempt]);

  function load(next) {
    setState({});
    setQuery(next);
  }

  return <main className="pt-24 px-space-lg pb-space-xl">
    <section className="rounded-xl bg-surface-container-lowest p-space-lg">
      <h1 className="font-headline-lg text-primary">{title}</h1>
      <p>{issuesOnly ? "Publications awaiting research area assignment." : "Browse records in the academic dataset."}</p>
      <form className="flex flex-wrap gap-3 items-end my-4" onSubmit={event => { event.preventDefault(); load({ page:1, q:input.trim() }); }}>
        <label className="rc-field">Search records<input value={input} maxLength={120} onChange={event => setInput(event.target.value)} /></label>
        <button type="submit" className="rc-button primary">Search</button>
        <button type="button" className="rc-button secondary" onClick={() => { setInput(""); load({ page:1, q:"" }); }}>Reset</button>
      </form>
      {state.error ? <p role="alert">Records unavailable. <button type="button" onClick={() => { setState({}); setAttempt(value => value + 1); }}>Retry</button></p> :
        !state.data ? <p role="status">Loading records.</p> : <>
          <p>{state.data.pagination.total} records</p>
          <ul className="my-3">
            {state.data.data.map(record => <li key={record.id} className="py-3 border-b">
              <Link className="inline-flex items-center gap-2 text-secondary" to={`/${type}/${record.id}`}>{type === "researchers" && <ScholarAvatar record={record} size="sm" />}{record.title ?? record.name}</Link>{type === "publications" && <div className="mt-1"><PublicationArea record={record} /></div>}
            </li>)}
          </ul>
          <nav className="flex gap-4" aria-label="Record pages">
            <button type="button" disabled={query.page <= 1} onClick={() => load({ ...query, page:query.page - 1 })}>Previous</button>
            <span>Page {query.page}</span>
            <button type="button" disabled={query.page >= state.data.pagination.totalPages} onClick={() => load({ ...query, page:query.page + 1 })}>Next</button>
          </nav>
        </>}
    </section>
  </main>;
}
