import ResearchAreaIcon from "../../../components/common/ResearchAreaIcon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";
import { useEntitiesById } from "../../../hooks/useEntitiesById";
import Icon from "../../../components/common/Icon";

export default function SavedInterests() {
  const page = usePage();
  const request = useEntitiesById("research-areas", page.interests);
  const selected = request.data || [];
  if (request.loading) return <p role="status">Loading interests...</p>;
  if (request.error)
    return (
      <p role="alert">
        Interests unavailable.{" "}
        <button type="button" onClick={request.retry}>
          Retry
        </button>
      </p>
    );
  return (
    <div className="space-y-space-sm">
      {selected.map((area) => (
        <Link
          to={"/research-areas/" + area.id}
          key={area.id}
          className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-space-sm">
            <ResearchAreaIcon name={area.name} />
            <span>
              <span className="font-semibold block text-primary">
                {area.name}
              </span>
              <span className="text-body-sm text-on-surface-variant line-clamp-1">
                {area.description}
              </span>
            </span>
          </span>
          <Icon name="arrow_forward" className="text-[18px] text-secondary" />
        </Link>
      ))}
      {!selected.length && (
        <p className="text-body-sm text-outline py-4">
          No research interests saved yet. Choose your interests to personalize
          discovery.
        </p>
      )}
    </div>
  );
}
