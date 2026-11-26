import { createContext, useContext } from "react";
export const CatalogContext = createContext(null);
export function useApiCatalog() { return useContext(CatalogContext); }
