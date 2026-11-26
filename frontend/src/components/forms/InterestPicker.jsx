import Icon from "../common/Icon";
import { useCatalog } from "../../hooks/useCatalog";
import { usePage } from "../../hooks/PageContext";
import EmptyState from "../common/EmptyState";
import { filterRecords } from "../../utils/discovery";

export default function InterestPicker({
  savedOnly = false,
  chipsOnly = false,
}) {
  const areas = useCatalog("researchAreas");
  const page = usePage();
  const selected = areas.filter((area) => page.interests.includes(area.id));
  if (chipsOnly)
    return (
      <div className="flex flex-wrap gap-2">
        {selected.map((area) => (
          <span
            key={area.id}
            className="inline-flex items-center gap-2 rounded-full bg-secondary/10 text-secondary px-3 py-1 text-label-md"
          >
            {area.name}
            <button
              type="button"
              aria-label={`Remove ${area.name}`}
              onClick={() => page.toggleInterest(area.id)}
            >
              <Icon name="close" className="text-sm" />
            </button>
          </span>
        ))}
        <span className="text-body-sm text-outline">
          {selected.length} selected
        </span>
      </div>
    );
  const visible = savedOnly
    ? selected
    : filterRecords(areas, {
        query: page.values.q || "",
        sort: page.values.sort || "name",
        selected: page.values.selected || "",
        selectedIds: page.interests,
      });
  return (
    <div
      className={`grid grid-cols-1 ${savedOnly ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-3"} gap-4`}
    >
      {visible.map((area) => {
        const active = page.interests.includes(area.id);
        return (
          <button
            type="button"
            key={area.id}
            aria-pressed={active}
            onClick={() => page.toggleInterest(area.id)}
            className={`text-left rounded-xl bg-surface-container-lowest border-2 p-space-lg transition-all hover:shadow-md ${active ? "border-secondary bg-secondary/5" : "border-transparent hover:border-outline-variant"}`}
          >
            <span className="flex justify-between gap-3">
              <Icon
                name={area.icon || "category"}
                className="text-secondary text-3xl"
              />
              <Icon
                name={active ? "check_circle" : "add_circle_outline"}
                className={active ? "text-secondary" : "text-outline"}
              />
            </span>
            <h3 className="text-title-md font-semibold text-primary mt-3">
              {area.name}
            </h3>
            <p className="text-body-sm text-on-surface-variant mt-2">
              {area.scholars || 0} associated sample scholars ·{" "}
              {active ? "Selected" : "Select interest"}
            </p>
          </button>
        );
      })}
      {!visible.length && (
        <EmptyState
          title={
            savedOnly ? "No interests selected" : "No matching research areas"
          }
          message="Choose a discipline below or adjust the search."
        />
      )}
    </div>
  );
}
