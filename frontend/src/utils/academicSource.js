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
