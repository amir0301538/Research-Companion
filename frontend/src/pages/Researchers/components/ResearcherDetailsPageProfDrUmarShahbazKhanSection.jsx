import FavouriteButton from "../../../components/ui/FavouriteButton";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ProfDrUmarShahbazKhanSection() {
  const page = usePage();
  return (
    <section className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg overflow-hidden">
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-surface-container-low rounded-full opacity-60 pointer-events-none blur-2xl"></div>
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md min-w-0">
          <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-md text-headline-md font-semibold tracking-tight shadow-md flex-shrink-0 select-none">
            {page.entity?.initials}
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-space-xs mb-1">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                {page.entityText("Academic Scholar")}
              </span>
              <span className="text-outline-variant leading-none">
                {page.entityText("•")}
              </span>
              <div className="relative group/status flex items-center">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high font-label-sm text-label-sm text-primary font-semibold cursor-help">
                  <Icon
                    name="verified"
                    className="material-symbols-outlined text-[13px] text-secondary"
                  />
                  {page.entityText(" Expert ")}
                  <Icon
                    name="help_outline"
                    className="material-symbols-outlined text-[13px] text-outline"
                  />
                </span>
                <div className="absolute left-0 bottom-full mb-2 hidden group-hover/status:block w-72 p-3 bg-inverse-surface text-inverse-on-surface rounded-lg font-body-sm text-body-sm shadow-xl z-30 transition-opacity">
                  {page.entityText(
                    " Scholar status is based on total publication count and does not represent research quality or area-specific influence. ",
                  )}
                  <div className="absolute top-full left-6 -mt-1 border-4 border-transparent border-t-inverse-surface"></div>
                </div>
              </div>
              <span className="text-outline-variant leading-none">
                {page.entityText("•")}
              </span>
              <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant font-medium">
                <Icon
                  name="account_tree"
                  className="material-symbols-outlined text-[14px] text-outline"
                />
                {`${page.entity?.areaIds.length ?? 0} Associated Research Areas`}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold truncate">
              {page.entity?.name}
            </h1>
            <div className="flex items-center gap-2 mt-1 font-body-md text-body-md text-on-surface-variant">
              <Icon
                name="domain"
                className="material-symbols-outlined text-[18px] text-outline"
              />
              <span className="font-medium text-on-surface">
                {page.entity?.universityName}
              </span>
              <span className="text-outline-variant font-label-sm">
                {page.entityText("|")}
              </span>
              <span className="text-outline font-label-md">
                {page.entityText("Higher Education Sector")}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-space-xs">
          <FavouriteButton
            type="researchers"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors shadow-sm cursor-pointer"
          />
          <button
            type="button"
            onClick={() => page.act("source")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary font-label-md text-label-md transition-colors shadow-sm"
          >
            <Icon
              name="open_in_new"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View Google Scholar")}</span>
          </button>
          <Link
            to={"/universities/" + page.entity.universityId}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm"
          >
            <Icon
              name="apartment"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View University")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
