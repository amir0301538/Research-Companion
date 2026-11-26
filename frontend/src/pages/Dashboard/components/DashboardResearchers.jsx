import { Link } from "react-router-dom";
import { useCatalog } from "../../../hooks/useCatalog";
import { usePage } from "../../../hooks/PageContext";
import Icon from "../../../components/common/Icon";
import { formatNumber } from "../../../utils/format";

export default function DashboardResearchers() {
  const researchers = useCatalog("researchers");
  const page = usePage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
      {researchers.slice(0, 4).map((researcher) => (
        <article
          key={researcher.id}
          className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-space-sm mb-space-sm">
              <span className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-title-md font-bold shadow-sm">
                {researcher.initials}
              </span>
              <div className="flex items-center gap-1">
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary text-label-sm font-semibold">
                  {researcher.status}
                </span>
                <button
                  type="button"
                  aria-label={`Bookmark ${researcher.name}`}
                  aria-pressed={page.isFavourite("researchers", researcher.id)}
                  className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container"
                  onClick={() => page.favourite("researchers", researcher.id)}
                >
                  <Icon
                    name={
                      page.isFavourite("researchers", researcher.id)
                        ? "bookmark"
                        : "bookmark_border"
                    }
                    className="text-[18px]"
                  />
                </button>
              </div>
            </div>
            <h3 className="text-title-md font-semibold text-primary leading-tight mb-1">
              {researcher.name}
            </h3>
            <p className="text-body-sm text-on-surface-variant flex items-center gap-1 mb-space-md">
              <Icon name="apartment" className="text-[14px]" />
              <span className="truncate">{researcher.universityName}</span>
            </p>
            <div className="grid grid-cols-3 gap-1 p-2 rounded-lg bg-surface-container-low text-center mb-space-md">
              {[
                ["Pubs", researcher.publications],
                ["Cites", researcher.citations],
                ["h-index", researcher.hIndex],
              ].map(([label, value]) => (
                <div key={label}>
                  <span className="text-label-md text-primary font-bold block leading-none">
                    {formatNumber(value)}
                  </span>
                  <span className="text-label-sm text-outline">{label}</span>
                </div>
              ))}
            </div>
            <p className="text-body-sm text-on-surface-variant mb-space-md">
              {researcher.areaIds.length} Research Disciplines
            </p>
          </div>
          <Link
            to={"/researchers/" + researcher.id}
            className="w-full py-2 rounded-lg bg-primary text-on-primary text-label-md font-semibold text-center"
          >
            View Profile →
          </Link>
        </article>
      ))}
    </div>
  );
}
