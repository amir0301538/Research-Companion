import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function PublicationYearTrend() {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api.get("/analytics/research-trends", { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) setState({ data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ error: true });
      });
    return () => controller.abort();
  }, [attempt]);

  if (state.error) {
    return <p role="alert">Trends unavailable. <button type="button" onClick={() => {
      setState({});
      setAttempt(value => value + 1);
    }}>Retry</button></p>;
  }
  if (!state.data) return <p role="status">Loading publication counts.</p>;

  const { publicationsByYear, unknownYear } = state.data;
  return (
    <div aria-label="Publication counts by year">
      {publicationsByYear.length ? (
        <ul className="max-h-56 overflow-y-auto space-y-2 mt-4 pr-1">
          {[...publicationsByYear].sort((a,b)=>Number(b.year)-Number(a.year)).map(({ year, count }) => (
            <li key={year} className="flex justify-between gap-3">
              <span>{year}</span><span>{count} {count === 1 ? "publication" : "publications"}</span>
            </li>
          ))}
        </ul>
      ) : <p>No publication years are available.</p>}
      <p className="mt-3 text-body-sm text-outline">Unknown publication year: {unknownYear}.</p>
    </div>
  );
}

