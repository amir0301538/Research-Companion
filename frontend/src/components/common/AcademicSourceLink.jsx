import { academicSource } from "../../utils/academicSource";
import Icon from "./Icon";

export default function AcademicSourceLink({
  record,
  scholar = false,
  className = "",
  children,
}) {
  const url = academicSource(record, scholar);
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
    >
      <Icon name="open_in_new" className="text-lg" />
      {children ||
        (scholar
          ? "View Google Scholar"
          : record.sourceLabel || "Original Source")}
    </a>
  );
}
