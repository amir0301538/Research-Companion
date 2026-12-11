import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntitySelector from "../forms/EntitySelector";
import { api } from "../../services/api";

export default function RecordedAreaSeries({
  ranking = false,
  initialResearchAreaId = "",
}) {
  const [researchAreaId, setResearchAreaId] = useState(initialResearchAreaId);
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({});
  const endpoint = ranking
    ? "/rankings/area-universities"
    : "/analytics/area-trends";

  useEffect(() => {
    if (!researchAreaId) return;
    const controller = new AbortController();
    api
      .get(endpoint, {
        params: { researchAreaId, page, limit: 10 },
        signal: controller.signal,
      })
      .then(({ data }) => {
        if (!controller.signal.aborted) setState({ data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ error: true });
      });
    return () => controller.abort();
  }, [endpoint, researchAreaId, page, attempt]);

  function goToPage(nextPage) {
    setState({});
    setPage(nextPage);
  }

  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg space-y-4">
      <h2 className="font-headline-sm text-headline-sm text-primary">
        {ranking
          ? "Area-Specific University Rankings"
          : "Research Area Growth Analysis"}
      </h2>
      <EntitySelector
        type="research-areas"
        label="Research area"
        value={researchAreaId}
        onChange={(id) => {
          if (id === researchAreaId) return;
          goToPage(1);
          setResearchAreaId(id);
        }}
      />
      {!researchAreaId ? (
        <p>Select a research area to see recorded periods.</p>
      ) : state.error ? (
        <p role="alert">
          Stored records unavailable.{" "}
          <button
            type="button"
            onClick={() => {
              setState({});
              setAttempt((value) => value + 1);
            }}
          >
            Retry
          </button>
        </p>
      ) : !state.data ? (
        <p role="status">Loading recorded periods.</p>
      ) : !state.data.data.length ? (
        <p>
          No {ranking ? "rankings" : "trends"} are stored for this research
          area.
        </p>
      ) : (
        <>
          <div className="table-scroll">
            <table className="w-full text-left text-body-sm">
              <thead>
                <tr>
                  <th>Reporting period</th>
                  {ranking ? (
                    <>
                      <th>University</th>
                      <th>Rank</th>
                      <th>Influence score</th>
                    </>
                  ) : (
                    <>
                      <th>Publications</th>
                      <th>Stored growth rate</th>
                    </>
                  )}
                  <th>Last calculated</th>
                </tr>
              </thead>
              <tbody>
                {state.data.data.map((record) => (
                  <tr
                    key={
                      ranking
                        ? `${record.period}:${record.universityId}`
                        : record.period
                    }
                  >
                    <td>{record.period}</td>
                    {ranking ? (
                      <>
                        <td>
                          <Link
                            className="text-secondary"
                            to={`/universities/${record.universityId}`}
                          >
                            {record.universityName}
                          </Link>
                        </td>
                        <td>{record.position ?? "Unavailable"}</td>
                        <td>{record.influence ?? "Unavailable"}</td>
                      </>
                    ) : (
                      <>
                        <td>{record.publications ?? "Unavailable"}</td>
                        <td>{record.growth ?? "Unavailable"}</td>
                      </>
                    )}
                    <td>{record.lastCalculatedAt ?? "Unavailable"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav
            aria-label="Recorded periods pagination"
            className="flex flex-wrap gap-4"
          >
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of {state.data.pagination.totalPages}
            </span>
            <button
              type="button"
              disabled={page >= state.data.pagination.totalPages}
              onClick={() => goToPage(page + 1)}
            >
              Next
            </button>
          </nav>
        </>
      )}
    </section>
  );
}
