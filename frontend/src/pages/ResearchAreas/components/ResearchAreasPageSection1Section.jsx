import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import AcademicMetrics from "../../../components/common/AcademicMetrics";
export default function Section1Section() {
  const [state, setState] = useState({}),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    Promise.all([
      api.get("/dashboard/overview", { signal: c.signal }),
      api.get("/catalog/publications", {
        params: { researchAreaId: "assigned", limit: 1 },
        signal: c.signal,
      }),
    ])
      .then(([overview, classified]) => {
        if (!c.signal.aborted)
          setState({
            overview: overview.data,
            classified: classified.data.pagination.total,
          });
      })
      .catch(() => {
        if (!c.signal.aborted) setState({ error: true });
      });
    return () => c.abort();
  }, [attempt]);
  if (state.error)
    return (
      <p role="alert" className="my-4">
        Dataset totals unavailable.{" "}
        <button
          onClick={() => {
            setState({});
            setAttempt((n) => n + 1);
          }}
        >
          Retry totals
        </button>
      </p>
    );
  if (!state.overview)
    return (
      <p role="status" className="my-4">
        Loading dataset totals.
      </p>
    );
  return (
    <AcademicMetrics
      items={[
        ["Research areas", state.overview.researchAreas, "category"],
        ["Indexed scholars", state.overview.researchers, "group"],
        ["Classified publications", state.classified, "menu_book"],
        ["Indexed publications", state.overview.publications, "library_books"],
      ]}
    />
  );
}
