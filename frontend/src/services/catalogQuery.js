const sortValues = {
  name: ["name", "asc"],
  "name-desc": ["name", "desc"],
  "h-index": ["hIndex", "desc"],
  citations: ["citations", "desc"],
  publications: ["publications", "desc"],
  scholars: ["scholars", "desc"],
  recent: ["year", "desc"],
  oldest: ["year", "asc"],
};
export const isCheckedFilter = (value) =>
  Boolean(value) && value !== "false" && value !== "0";

export function selectedCatalogFilters(values, prefix) {
  return Object.entries(values)
    .filter(([key, value]) => key.startsWith(prefix) && isCheckedFilter(value))
    .map(([key]) => key.slice(prefix.length));
}

export function scholarFilterLabels(values) {
  const statuses = selectedCatalogFilters(values, "status:");
  const universities = selectedCatalogFilters(values, "university:");
  const labels = [];
  if (values.q?.trim()) labels.push(`Search: ${values.q.trim()}`);
  if (values.area) labels.push("Research area selected");
  if (statuses.length) labels.push(`Status: ${statuses.join(", ")}`);
  if (universities.length)
    labels.push(`Universities: ${universities.length} selected`);
  for (const [key, title] of [
    ["hIndex", "H-index"],
    ["citations", "Citations"],
    ["publications", "Publications"],
  ]) {
    const min = values[`${key}Min`];
    const max = values[`${key}Max`];
    const hasMin = min != null && min !== "";
    const hasMax = max != null && max !== "";
    if (hasMin && hasMax) labels.push(`${title}: ${min}–${max}`);
    else if (hasMin) labels.push(`${title} ≥ ${min}`);
    else if (hasMax) labels.push(`${title} ≤ ${max}`);
  }
  if (isCheckedFilter(values.includeUnknownCitations))
    labels.push("Include unknown citations");
  if (isCheckedFilter(values.hasCitations)) labels.push("Cited scholars only");
  return labels;
}

export function catalogParams(type, values) {
  const defaults = {
    researchers: "h-index",
    publications: "recent",
    universities: "name",
    researchAreas: "name",
  };
  const sort = sortValues[values.sort || defaults[type]];
  if (!sort) throw new Error("This sort option is not supported by the API.");
  if (type === "researchAreas" && values.area)
    throw new Error(
      "Interest-based area filtering is not yet available through the API.",
    );
  const ranges = type === "publications" ? [["year", "Publication year", 1000, 2100], ["citations", "Citation count", 0, Infinity]]
    : type === "researchers" ? [["hIndex","H-index",0,Infinity],["publications","Publication count",0,Infinity],["citations","Citation count",0,Infinity]] : [];
  for (const [field, title, floor, ceiling] of ranges) {
    const [low, high] = [values[field+"Min"], values[field+"Max"]];
    const present = v => v !== undefined && v !== null && v !== "";
    if ([low, high].some(v => present(v) && (!Number.isInteger(Number(v)) || Number(v) < floor || Number(v) > ceiling)))
      throw new Error(`${title}: enter a valid whole number.`);
    if (present(low) && present(high) && Number(low) > Number(high))
      throw new Error(`${title}: minimum must not exceed maximum.`);
  }
  const params = {
    page: Math.max(1, parseInt(values.page, 10) || 1),
    limit: Math.min(100, Math.max(1, parseInt(values.pageSize, 10) || 10)),
    sortBy: sort[0],
    sortOrder: sort[1],
  };
  if (values.q?.trim()) params.q = values.q.trim();
  if (values.area && type !== "researchAreas")
    params.researchAreaId = values.area;
  if (type === "publications" && values.researcher)
    params.researcherId = values.researcher;
  if (["researchers", "publications"].includes(type)) {
    const universities = selectedCatalogFilters(values, "university:");
    if (values.university && !universities.includes(values.university))
      universities.push(values.university);
    if (universities.length) params.universityIds = universities.join(",");
  }
  if (type === "researchers") {
    const statuses = selectedCatalogFilters(values, "status:");
    if (statuses.length) params.statuses = statuses.join(",");
    for (const key of [
      "hIndexMin",
      "hIndexMax",
      "publicationsMin",
      "publicationsMax",
    ])
      if (values[key] !== undefined && values[key] !== "")
        params[key] = values[key];
  }
  if (["researchers", "publications"].includes(type)) {
    for (const key of ["citationsMin", "citationsMax"])
      if (values[key] !== undefined && values[key] !== "")
        params[key] = values[key];
    for (const key of ["includeUnknownCitations", "hasCitations"])
      if (isCheckedFilter(values[key])) params[key] = "true";
  }
  if (type === "publications") {
    for (const [from, to] of [
      ["yearMin", "yearFrom"],
      ["yearMax", "yearTo"],
      ["venue", "venue"],
    ])
      if (values[from] !== undefined && values[from] !== "")
        params[to] = values[from];
  }
  if (type === "publications" && isCheckedFilter(values.includeUnknownYear)) params.includeUnknownYear = "true";
  return params;
}
