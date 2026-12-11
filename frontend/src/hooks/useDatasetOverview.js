import { useEffect, useState } from "react";
import { api } from "../services/api";

export function useDatasetOverview() {
  const [overview, setOverview] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    api.get("/dashboard/overview", { signal:controller.signal })
      .then(({data}) => { if (!controller.signal.aborted) setOverview(data); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return overview;
}
