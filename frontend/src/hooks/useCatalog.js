import { useSelector } from "react-redux";
import { getRecords } from "../services/catalogService";
import { useApiCatalog } from "./CatalogContext";

export function useCatalog(type) {
  const changes = useSelector((state) => state.records);
  const data = useApiCatalog();
  return data ? (data[type] || []) : getRecords(type, changes);
}
