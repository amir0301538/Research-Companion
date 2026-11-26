import FavouriteButton from "../../../components/ui/FavouriteButton";
import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationTitleFromDatabaseSection() {
  const page = usePage();
  return (
    <div className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg overflow-hidden">
      <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none"></div>
      <div className="absolute -left-12 -bottom-12 w-64 h-64 rounded-full bg-secondary-container/5 blur-2xl pointer-events-none"></div>
      <div className="relative flex flex-col gap-space-md">
        <div className="flex items-center gap-space-xs text-secondary">
          <Icon
            name="description"
            className="material-symbols-outlined text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          />
          <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
            {page.entityText("Academic Publication")}
          </span>
        </div>
        <div className="space-y-space-xs">
          <h1 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
            {page.entity?.title}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-space-xs">
            <Icon
              name="group"
              className="material-symbols-outlined text-[18px] text-outline"
            />
            <span>
              {page.entityText(
                "Associated scholar information will be loaded from the database.",
              )}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md">
            <Icon
              name="calendar_today"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span className="text-on-surface-variant font-normal">
              {page.entityText("Year:")}
            </span>
            <span className="text-outline italic">
              {page.entity?.year ?? "Not available"}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md">
            <Icon
              name="domain"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span className="text-on-surface-variant font-normal">
              {page.entityText("Venue:")}
            </span>
            <span className="text-outline italic">
              {page.entity?.venue ?? "Not available"}
            </span>
          </div>
          <div className="group relative inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md cursor-help">
            <Icon
              name="format_quote"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span className="text-on-surface-variant font-normal">
              {page.entityText("Citations:")}
            </span>
            <span className="text-outline italic">
              {page.entity?.citations ?? "Not available"}
            </span>
            <Icon
              name="info"
              className="material-symbols-outlined text-[14px] text-outline"
            />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-56 p-2 bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm rounded-lg shadow-xl z-20 pointer-events-none text-center">
              {page.entityText(
                " Explicitly missing data from citation tracking index. ",
              )}
            </div>
          </div>
          <div className="group relative inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md cursor-help">
            <Icon
              name="label_off"
              className="material-symbols-outlined text-[16px] text-secondary"
            />
            <span className="text-on-surface-variant font-normal">
              {page.entityText("Research Area:")}
            </span>
            <span className="text-secondary font-medium">
              {page.entityText("Not assigned")}
            </span>
            <Icon
              name="help"
              className="material-symbols-outlined text-[14px] text-secondary"
            />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-60 p-2.5 bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm rounded-lg shadow-xl z-20 pointer-events-none text-center">
              {page.entityText(
                " Awaiting taxonomy & research-area algorithmic classification. ",
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-sm border-t border-surface-container-high/40 mt-space-xs">
          <div className="flex flex-wrap items-center gap-space-sm">
            <FavouriteButton
              type="publications"
              className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary transition-all"
            />
            <button
              type="button"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md shadow-sm hover:opacity-95 transition-all"
              onClick={() => page.act("source")}
            >
              <Icon
                name="open_in_new"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{page.entityText("View Original Publication")}</span>
            </button>
          </div>
          <button
            type="button"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors py-1"
            onClick={() => page.act("source")}
          >
            <span>{page.entityText("View Google Scholar Source")}</span>
            <Icon
              name="arrow_outward"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
