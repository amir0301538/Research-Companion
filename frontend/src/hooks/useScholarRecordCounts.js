import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useCatalog } from "./useCatalog";

export default function useScholarRecordCounts(entity) {
  const demo = import.meta.env.VITE_DATA_SOURCE === "frontend-demo";
  const publications = useCatalog("publications", demo);
  const areas = useCatalog("researchAreas", demo);
  const id = entity?.id;
  const [counts, setCounts] = useState({});
  useEffect(() => {
    if (demo || id == null) return;
    const controller = new AbortController();
    const config = { signal: controller.signal, params: { page: 1, limit: 1 } };
    const requests = [
      ["publications", "/catalog/publications", { ...config, params: { ...config.params, researcherId: id, sortBy: "year", sortOrder: "desc" } }],
      ["areas", `/catalog/researchers/${encodeURIComponent(id)}/research-areas/page`, config],
    ];
    requests.forEach(([field, path, options]) => {
      api.get(path, options).then(({ data }) => {
        const total = data?.pagination?.total;
        if (!controller.signal.aborted && Number.isSafeInteger(total) && total >= 0) {
          setCounts(previous => ({ ...(previous.id === id ? previous : { id }), [field]: total }));
        }
      }).catch(() => {});
    });
    return () => controller.abort();
  }, [id, demo]);
  const ids = new Set((entity?.areaIds ?? []).map(String));
  if (demo) return {
    publications: publications.filter(record => String(record.researcherId) === String(id)).length,
    areas: areas.filter(record => ids.has(String(record.id))).length,
  };
  const current = counts.id === id ? counts : {};
  return { publications: current.publications ?? null, areas: current.areas ?? ids.size };
}
