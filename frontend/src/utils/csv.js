import Papa from "papaparse";

export function parseCSV(text) {
  const parsed = Papa.parse(text.replace(/^\uFEFF/, ""), {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) => header.trim(),
  });
  const fields = parsed.meta.fields || [];
  const errors = parsed.errors.map(
    (error) => `Row ${(error.row ?? 0) + 2}: ${error.message}`,
  );
  if (!fields.length || fields.some((field) => !field))
    errors.push("Every column must have a non-empty header.");
  if (parsed.meta.renamedHeaders)
    errors.push("Duplicate column headers are not allowed.");
  if (!parsed.data.length) errors.push("The file has no data rows.");
  return { fields, rows: parsed.data, errors };
}

export function exportCSV(name, records) {
  const safe = records.map((record) =>
    Object.fromEntries(
      Object.entries(record).map(([key, value]) => {
        const text = Array.isArray(value)
          ? value.join("; ")
          : value == null
            ? ""
            : String(value);
        return [key, /^[=+\-@\t\r]/.test(text) ? `'${text}` : text];
      }),
    ),
  );
  const blob = new Blob(["\uFEFF", Papa.unparse(safe)], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `research-companion-demo-${name}.csv`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
