import { academicSourceDestination } from "../../utils/academicSource";
import Icon from "./Icon";

export default function AcademicSourceLink({
  record,
  scholar = false,
  className = "",
  children,
  hideUnavailable = false,
}) {
  const destination = academicSourceDestination(record, scholar);
  const url = destination?.url;
  if (!url && hideUnavailable) return null;
  if (!url)
    return (
      <span
        className={`text-sm text-slate-500 ${className}`}
        title="This record has no verified source link."
      >
        Academic source unavailable
      </span>
    );
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-secondary hover:underline ${className}`}
      title={destination.kind === "search" ? "Search the exact publication title on Google Scholar; a direct link is not stored." : undefined}
    >
      <Icon name={destination.kind === "search" ? "search" : "open_in_new"} className="text-lg" />
      {destination.kind === "search" ? destination.label : children || destination.label}
    </a>
  );
}
