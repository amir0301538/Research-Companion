// Missing properties indicate a broken response contract; explicit null means unavailable data.
export function universityMetricIssues(record) {
  return ["scholars", "publications", "citations", "averageScholarHIndex"].filter(
    (field) => {
      const value = record?.[field];
      if ((field === "citations" || field === "averageScholarHIndex") && value === null)
        return false;
      return (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        (field !== "averageScholarHIndex" && !Number.isSafeInteger(value))
      );
    },
  );
}

export function reportUniversityMetricResponse(endpoint, payload) {
  const route = endpoint?.split("?")[0];
  if (!/^\/catalog\/universities(?:\/[^/]+)?$/.test(route || "")) return;
  const records = Array.isArray(payload?.data) ? payload.data : [payload];
  for (const record of records) {
    const fields = universityMetricIssues(record);
    if (fields.length)
      console.error("University summary metrics response is incomplete.", {
        endpoint: route,
        universityId: record?.id,
        fields,
      });
  }
}
