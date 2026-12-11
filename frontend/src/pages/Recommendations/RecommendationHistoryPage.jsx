import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PublicationArea from "../../components/common/PublicationArea";
import ScholarAvatar from "../../components/common/ScholarAvatar";
import { api } from "../../services/api";

export default function RecommendationHistoryPage() {
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [request, setRequest] = useState({});
  useEffect(() => {
    const controller = new AbortController();
    api.get("/users/me/recommendation-history", { params: { page, limit: 10 }, signal: controller.signal })
      .then(({data}) => { if (!controller.signal.aborted) setRequest({ data }); })
      .catch(() => { if (!controller.signal.aborted) setRequest({ error:true }); });
    return () => controller.abort();
  }, [page, attempt]);
  function go(target) {
    setRequest({});
    setPage(target);
  }
  return <main className="pt-24 px-space-lg pb-space-xl">
    <section className="rounded-xl bg-surface-container-lowest p-space-lg">
      <h1 className="font-headline-lg text-primary">Recommendation history</h1>
      <Link className="text-secondary" to="/recommendations">Browse recommendations</Link>
      {request.error ? <p role="alert">History is unavailable. <button type="button" onClick={() => { setRequest({}); setAttempt(value => value + 1); }}>Retry</button></p> :
        !request.data ? <p role="status">Loading history.</p> : <>
          {request.data.data.length ? <ul className="my-4">{request.data.data.map(item => <li key={JSON.stringify([item.kind, item.areaId, item.entityId, item.savedAt])} className="py-3 border-b">
            <Link className="inline-flex items-center gap-2 text-secondary" to={`/${item.kind}/${item.entityId}`}>{item.kind === "researchers" && <ScholarAvatar record={{ name: item.entityName, googleScholarId: item.googleScholarId }} size="sm" />}{item.entityName}</Link>
            {item.kind === "publications" && <div><PublicationArea record={{ areaId: item.areaId, areaName: item.areaName }} /></div>}
            <p>{item.areaName} · <time dateTime={item.savedAt}>{new Date(item.savedAt).toLocaleString()}</time></p>
          </li>)}</ul> : <p>Save a recommendation to add it to your history.</p>}
          <nav aria-label="History pages" className="flex gap-4">
            <button type="button" disabled={page <= 1} onClick={() => go(page - 1)}>Previous</button>
            <span>Page {page}</span>
            <button type="button" disabled={page >= request.data.pagination.totalPages} onClick={() => go(page + 1)}>Next</button>
          </nav>
        </>}
    </section>
  </main>;
}
