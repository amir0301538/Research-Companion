export const normalize = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function filterRecords(
  records,
  {
    query = "",
    area = "",
    university = "",
    researcher = "",
    minimum = "",
    maximum = "",
    sort = "name",
    selectedIds,
    selected = "",
  } = {},
) {
  let result = records.filter((record) => {
    const haystack = normalize(
      [
        record.name,
        record.title,
        record.description,
        record.venue,
        record.universityName,
        ...(record.keywords || []),
        ...(record.areaNames || []),
        record.researcherName,
      ].join(" "),
    );
    return (
      (!query ||
        normalize(query)
          .split(" ")
          .every((word) => haystack.includes(word))) &&
      (!area ||
        (area === "unassigned"
          ? record.areaId == null
          : record.areaId === area || record.areaIds?.includes(area))) &&
      (!university || record.universityId === university) &&
      (!researcher || record.researcherId === researcher) &&
      (minimum === "" ||
        Number(record.publications ?? record.citations ?? 0) >=
          Number(minimum)) &&
      (maximum === "" ||
        Number(record.publications ?? record.citations ?? 0) <=
          Number(maximum)) &&
      (!selected ||
        selected === "all" ||
        (selected === "selected"
          ? selectedIds?.includes(record.id)
          : !selectedIds?.includes(record.id)))
    );
  });
  result = [...result].sort((a, b) => {
    if (sort.includes("citations"))
      return (b.citations ?? -1) - (a.citations ?? -1);
    if (sort.includes("h-index")) return (b.hIndex ?? -1) - (a.hIndex ?? -1);
    if (sort.includes("scholar")) return (b.scholars ?? 0) - (a.scholars ?? 0);
    if (sort.includes("publication") || sort.includes("pubs"))
      return (b.publications ?? 0) - (a.publications ?? 0);
    if (sort === "recent") return (b.year ?? 0) - (a.year ?? 0);
    if (sort === "oldest") return (a.year ?? 9999) - (b.year ?? 9999);
    return (
      String(a.name || a.title).localeCompare(String(b.name || b.title)) *
      (sort === "name-desc" ? -1 : 1)
    );
  });
  return result;
}

export function paginate(records, page = 1, size = 10) {
  const count = Math.max(1, Math.ceil(records.length / size));
  const current = Math.max(1, Math.min(Number(page) || 1, count));
  return {
    records: records.slice((current - 1) * size, current * size),
    current,
    count,
    total: records.length,
  };
}
