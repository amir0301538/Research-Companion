export function safeSourceUrl(value) {
  if (
    typeof value !== "string" ||
    [...value].some(
      (character) =>
        character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
    )
  )
    return null;
  try {
    const url = new URL(value.trim());
    return ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}
export function academicSource(record = {}, scholar = false) {
  const stored = safeSourceUrl(record.sourceUrl);
  if (!scholar) return stored;
  if (stored) {
    const url = new URL(stored),
      ids = url.searchParams.getAll("user");
    if (
      url.hostname === "scholar.google.com" &&
      url.pathname === "/citations" &&
      !url.port &&
      ids.length === 1 &&
      /^[\w-]{12}$/.test(ids[0])
    )
      return stored;
  }
  return /^[\w-]{12}$/.test(record.googleScholarId || "")
    ? `https://scholar.google.com/citations?user=${encodeURIComponent(record.googleScholarId)}`
    : null;
}

// A missing publication URL is not evidence that the paper is unavailable.
// Offer a bibliographic search without claiming that its results are a verified source.
export function academicSourceDestination(record = {}, scholar = false) {
  if (!record) return null;
  if (scholar) {
    const url = academicSource(record, true);
    return url ? { url, label: "View Google Scholar", kind: "direct" } : null;
  }
  const candidates = [
    [record.sourceUrl, record.sourceLabel || "Original publication"],
    [record.publisherUrl, "Publisher publication"],
    [record.doiUrl, "DOI"],
    [record.googleScholarUrl, "Google Scholar publication"],
  ];
  for (const [value, label] of candidates) {
    const url = safeSourceUrl(value);
    if (url) return { url, label, kind: "direct" };
  }
  // Some API records expose a DOI identifier rather than its resolved URL.
  const doi = typeof record.doi === "string" ? record.doi.trim().replace(/^doi:\s*/i, "").replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "") : "";
  if (/^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(doi)) {
    return { url: "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/"), label: "DOI", kind: "direct" };
  }
  const title = [record.title, record.name].find(value => typeof value === "string" && value.trim());
  if (!title) return null;
  const query = title.replace(/["“”]/g, " ").replace(/\s+/g, " ").trim();
  if (!query) return null;
  const search = new URL("https://scholar.google.com/scholar");
  search.searchParams.set("q", `"${query}"`);
  return { url: search.href, label: "Find on Google Scholar", kind: "search" };
}
