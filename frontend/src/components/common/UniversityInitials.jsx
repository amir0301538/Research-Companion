export function universityInitials(name) {
  const words = String(name ?? "").trim().split(/[\s&(),-]+/).filter(Boolean);
  if (!words.length) return "HEI";
  const significant = words.filter(word => !/^(of|the|and|for|at|in)$/i.test(word));
  if (significant.length === 1) return significant[0].slice(0,4).toUpperCase();
  return (significant.length ? significant : words).map(word => word[0]).join("").slice(0,4).toUpperCase();
}
export default function UniversityInitials({name, className=""}) {
  return <span className={`rc-university-initials ${className}`} aria-hidden="true">{universityInitials(name)}</span>;
}
