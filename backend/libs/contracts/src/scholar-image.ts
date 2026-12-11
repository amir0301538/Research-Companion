const googleScholarIdFormat = /^[A-Za-z0-9_-]{12}$/;

export function isGoogleScholarId(value: unknown): value is string {
  return typeof value === 'string' && value.length === 12 && googleScholarIdFormat.test(value);
}

export function scholarImageIdentity(value: unknown, scholarProfileUrl?: unknown) {
  if (isGoogleScholarId(value)) return { googleScholarId: value };
  const profile = typeof scholarProfileUrl === 'string' ? URL.parse(scholarProfileUrl) : null;
  // The importer uses the `user` parameter of this stored profile URL as the scholar identity.
  if (!profile || !['http:', 'https:'].includes(profile.protocol) || profile.hostname !== 'scholar.google.com'
    || profile.username || profile.password || profile.port || profile.pathname !== '/citations') {
    return { googleScholarId: null };
  }
  const [id, ...duplicates] = profile.searchParams.getAll('user');
  return { googleScholarId: !duplicates.length && isGoogleScholarId(id) ? id : null };
}
