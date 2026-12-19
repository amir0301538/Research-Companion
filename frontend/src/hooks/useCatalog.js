import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getRecords } from "../services/catalogService";
import { api } from "../services/api";

export function useCatalog(type, enabled = true, limit) {
  const changes = useSelector((state) => state.records);
  const demo = import.meta.env.VITE_DATA_SOURCE === "frontend-demo";
  const [state, setState] = useState({});
  useEffect(() => {
    if (demo || !enabled) return;
    const controller = new AbortController();
    const path = type === "researchAreas" ? "research-areas" : type;
    api.get(`/catalog/${path}`, { params: { page: 1, limit: limit ?? 20 }, signal: controller.signal })
      .then(({data}) => setState({type, records:data.data}))
      .catch(() => { if (!controller.signal.aborted) { setState({type, records:[]}); if (typeof window !== "undefined") window.dispatchEvent(new Event("research-companion:catalog-unavailable")); } });
    return () => controller.abort();
  }, [type, enabled, demo, limit]);
  return demo ? getRecords(type, changes).slice(0, limit) : enabled && state.type === type ? state.records : [];
}
