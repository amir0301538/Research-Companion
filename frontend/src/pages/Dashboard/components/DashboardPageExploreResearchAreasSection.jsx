import ResearchAreaIcon from "../../../components/common/ResearchAreaIcon";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";
import { useCatalog } from "../../../hooks/useCatalog";

export default function ExploreResearchAreasSection() {
  const page = usePage();
  const areas = useCatalog("researchAreas", true, 4);
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <h2 className="font-headline-sm text-headline-sm text-primary">
          Explore Research Areas
        </h2>
        <Link
          to="/research-areas"
          className="font-label-md text-secondary inline-flex items-center gap-1"
        >
          View all areas <Icon name="arrow_forward" className="text-[16px]" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        {areas.map((area) => {
          const selected = page.interests.includes(area.id);
          return (
            <article
              key={area.id}
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <ResearchAreaIcon name={area.name} />
                </div>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={`Save research interest: ${area.name}`}
                  onClick={() => page.toggleInterest(area.id)}
                  className="p-1 rounded-md text-secondary hover:bg-surface-container"
                >
                  <Icon
                    name={selected ? "bookmark" : "bookmark_add"}
                    className="text-[20px]"
                    filled={selected}
                  />
                </button>
              </div>
              <h3 className="font-title-md text-primary mb-1">
                <Link to={`/research-areas/${area.id}`}>{area.name}</Link>
              </h3>
              {area.description && (
                <p className="text-body-sm text-on-surface-variant line-clamp-2">
                  {area.description}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
