import Icon from "./Icon";
import { getResearchAreaIcon } from "../../utils/researchAreaIcon";

export default function ResearchAreaIcon({ name, className = "" }) {
  return (
    <span
      data-research-area-icon
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 p-2 transition-transform group-hover:scale-105 ${className}`}
    >
      <Icon name={getResearchAreaIcon(name)} />
    </span>
  );
}
