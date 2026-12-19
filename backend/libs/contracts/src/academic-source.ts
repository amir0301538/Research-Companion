import { scholarImageIdentity } from './scholar-image';

export function safeAcademicUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim() || [...value].some(character => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)) return null;
  const url = URL.parse(value.trim());
  return url && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
}

export function scholarSourceUrl(profile: unknown, identifier: unknown): string | null {
  const stored = safeAcademicUrl(profile);
  if (stored && scholarImageIdentity(null, stored).googleScholarId) return stored;
  const { googleScholarId } = scholarImageIdentity(identifier);
  return googleScholarId ? `https://scholar.google.com/citations?user=${encodeURIComponent(googleScholarId)}` : null;
}

export function publicationSource(values: Record<string, unknown>) {
  const googleScholarUrl = [values.GOOGLE_SCHOLAR_URL, values.GOOGLE_SCHOLAR_PUBLICATION_URL, values.SCHOLAR_PUBLICATION_URL, values.SCHOLAR_URL].map(safeAcademicUrl)
    .find(value => value && new URL(value).hostname === 'scholar.google.com') ?? null;
  const publisherUrl = safeAcademicUrl(values.PUBLISHER_URL);
  const sourceUrl = [values.SOURCE_URL, values.PUBLICATION_SOURCE_URL, values.PUBLICATION_URL, values.PUBLICATION_LINK, values.ARTICLE_URL, values.PAPER_URL, values.PUB_URL, values.URL, values.LINK].map(safeAcademicUrl).find(Boolean) ?? null;
  const rawDoi = typeof values.DOI === 'string' ? values.DOI.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '') : '';
  const doiUrl = /^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(rawDoi) ? `https://doi.org/${rawDoi.split('/').map(encodeURIComponent).join('/')}` : null;
  const selected = googleScholarUrl || sourceUrl || publisherUrl || doiUrl;
  return { sourceUrl: selected, googleScholarUrl, publisherUrl, doiUrl,
    sourceLabel: selected === googleScholarUrl && selected ? 'Google Scholar publication' : selected === doiUrl && selected ? 'DOI' : selected === publisherUrl && selected ? 'Publisher publication' : 'Original publication' };
}
