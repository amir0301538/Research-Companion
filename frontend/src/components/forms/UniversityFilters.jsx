import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { usePage } from "../../hooks/PageContext";
import { isCheckedFilter } from "../../services/catalogQuery";

export default function UniversityFilters() {
  const discovery = usePage();
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      api.get("/catalog/universities", {
        params: { page, limit: 10, sortBy: "name" },
        signal: controller.signal,
      }).then(({data}) => {
        if (!controller.signal.aborted) setResult({ page, data });
      }).catch(() => {
        if (!controller.signal.aborted) setResult({ page, error: true });
      });
    }, 100);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [page, attempt]);

  if (result?.page !== page) return <p role="status">Loading universities.</p>;
  if (result.error) return <p role="alert">University choices unavailable. <button type="button" onClick={() => {
    setResult(null);
    setAttempt(value => value + 1);
  }}>Retry</button></p>;
  const {data, pagination} = result.data;
  return <div className="space-y-2 pt-1">
    {data.map(university => {
      const key = `university:${university.id}`;
      return <label key={key} className="flex items-center gap-2 cursor-pointer text-on-surface">
        <input type="checkbox" className="w-4 h-4 rounded accent-secondary"
          aria-label={`University:${university.name}`} name={key}
          checked={isCheckedFilter(discovery.values[key])}
          onChange={event => discovery.setField(key, event.target.checked)} />
        <span>{university.name}</span>
      </label>;
    })}
    {pagination.totalPages > 1 && <div aria-label="University choice pages" className="flex gap-2">
      <button type="button" disabled={page <= 1} onClick={() => setPage(value => value - 1)}>Previous</button>
      <button type="button" disabled={page >= pagination.totalPages} onClick={() => setPage(value => value + 1)}>Next</button>
    </div>}
  </div>;
}
