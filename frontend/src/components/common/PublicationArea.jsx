import ResearchAreaIcon from "./ResearchAreaIcon";
import { Link } from "react-router-dom";

export default function PublicationArea({ record, link = true }) {
  const style =
    "inline-flex items-center rounded-full bg-surface-container-high px-2 py-0.5 text-label-sm font-semibold text-primary";
  const label =
    record.areaName ||
    (record.areaId ? "Research area assigned" : "Unclassified");
  return record.areaId && link ? (
    <Link
      className={style}
      to={`/research-areas/${encodeURIComponent(record.areaId)}`}
    >
      <ResearchAreaIcon
        name={record.areaName}
        className="!p-0.5 mr-1 text-sm"
      />
      {label}
    </Link>
  ) : (
    <span className={style}>{label}</span>
  );
}
