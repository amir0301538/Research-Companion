import profiles from "./universityProfiles.json";

// Local editorial metadata only. Oracle remains the source of academic metrics.
export function campusProfile(name = '') {
  const normalized = String(name).toLowerCase().replace(/[–—]/g, '-').trim();
  const profile = profiles.find(p => p.aliases.some(alias => normalized.includes(alias)));
  return profile ? { ...profile, photo: `/uploads/universities/${profile.slug}.jpg` } : null;
}
