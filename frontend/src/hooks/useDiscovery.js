import { useSearchParams } from "react-router-dom";
import { filterRecords, paginate } from "../utils/discovery";

export const urlFields = [
  "q",
  "area",
  "university",
  "researcher",
  "sort",
  "page",
  "pageSize",
  "selected",
  "yearMin", "yearMax", "includeUnknownYear", "includeUnknownCitations", "hasCitations", "venue",
  "citationsMin", "citationsMax", "hIndexMin", "hIndexMax", "publicationsMin", "publicationsMax",
];

export function useDiscovery() {
  const [params, setParams] = useSearchParams();
  const values = Object.fromEntries(params);
  function setField(key, value) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value === "" || value === false || value == null) next.delete(key);
        else next.set(key, String(value));
        if (key !== "page") next.delete("page");
        return next;
      },
      { replace: key === "q" },
    );
  }
  function reset() {
    setParams({});
  }
  function select(records, local = {}, interests = []) {
    const merged = { ...local, ...values };
    const universities = Object.entries(merged)
      .filter(([key, value]) => key.startsWith("university:") && value)
      .map(([key]) => key.split(":")[1]);
    const areas = Object.entries(merged)
      .filter(([key, value]) => key.startsWith("area:") && value)
      .map(([key]) => key.split(":")[1]);
    let filtered = filterRecords(records, {
      ...merged,
      query: merged.q || "",
      selectedIds: interests,
    });
    if (universities.length)
      filtered = filtered.filter((record) =>
        universities.includes(record.universityId),
      );
    if (areas.length)
      filtered = filtered.filter((record) =>
        areas.some(
          (area) => record.areaIds?.includes(area) || record.areaId === area,
        ),
      );
    const statuses = Object.entries(merged)
      .filter(([key, value]) => key.startsWith("status:") && value)
      .map(([key]) => key.split(":")[1]);
    if (statuses.length)
      filtered = filtered.filter((record) => statuses.includes(record.status));
    if (merged.yearMin || merged.yearMax)
      filtered = filtered.filter((record) =>
        record.year == null
          ? merged.includeUnknownYear
          : (!merged.yearMin || record.year >= Number(merged.yearMin)) &&
            (!merged.yearMax || record.year <= Number(merged.yearMax)),
      );
    if (merged.venue)
      filtered = filtered.filter((record) =>
        record.venue?.toLowerCase().includes(merged.venue.toLowerCase()),
      );
    if (merged.hasCitations)
      filtered = filtered.filter((record) => record.citations > 0);
    if (merged.areaSubset === "with-scholars")
      filtered = filtered.filter((record) => record.scholars > 0);
    if (merged.areaSubset === "unmapped")
      filtered = filtered.filter((record) => !record.scholars);
    if (merged.areaSubset === "classified")
      filtered = filtered.filter((record) => record.publications > 0);
    if (merged.areaSubset === "flagged")
      filtered = filtered.filter((record) => record.flagged);
    for (const metric of ["hIndex", "citations", "publications"]) {
      if (merged[`${metric}Min`] !== undefined && merged[`${metric}Min`] !== "")
        filtered = filtered.filter((record) =>
          record[metric] == null
            ? metric === "citations" && merged.includeUnknownCitations
            : record[metric] >= Number(merged[`${metric}Min`]),
        );
      if (merged[`${metric}Max`] !== undefined && merged[`${metric}Max`] !== "")
        filtered = filtered.filter((record) =>
          record[metric] == null
            ? metric === "citations" && merged.includeUnknownCitations
            : record[metric] <= Number(merged[`${metric}Max`]),
        );
    }
    return paginate(
      filtered,
      Number(values.page || 1),
      Number(values.pageSize || 10),
    );
  }
  return { values, setField, reset, select };
}
