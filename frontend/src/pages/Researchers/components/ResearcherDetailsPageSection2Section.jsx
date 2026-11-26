import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";
import { formatNumber } from "../../../utils/format";

export default function Section2Section() {
  const page = usePage();
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between gap-space-xs mb-3">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Linked Publications")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            {page.entity?.publications}
          </div>
          <p className="font-body-sm text-body-sm text-outline mt-1">
            {page.entityText("Publication records linked to this scholar.")}
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between gap-space-xs mb-3">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Overall Citations")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="format_quote"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            {formatNumber(page.entity?.citations)}
          </div>
          <p className="font-body-sm text-body-sm text-outline mt-1">
            {page.entityText("Available overall citation count.")}
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between relative group/hindex">
        <div className="flex items-center justify-between gap-space-xs mb-3">
          <div className="flex items-center gap-1.5">
            <span className="font-label-md text-label-md text-on-surface-variant font-medium">
              {page.entityText("H-index")}
            </span>
            <Icon
              name="info"
              className="material-symbols-outlined text-[15px] text-outline cursor-help"
            />
          </div>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-on-tertiary-container">
            <Icon
              name="leaderboard"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="absolute left-4 right-4 bottom-full mb-2 hidden group-hover/hindex:block p-3 bg-inverse-surface text-inverse-on-surface rounded-lg font-body-sm text-body-sm shadow-xl z-30">
          {page.entityText(
            " An H-index of 28 means at least 28 publications have received at least 28 citations each. ",
          )}
          <div className="absolute top-full left-12 -mt-1 border-4 border-transparent border-t-inverse-surface"></div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            {page.entity?.hIndex}
          </div>
          <p className="font-body-sm text-body-sm text-outline mt-1">
            {page.entityText("Academic citation-impact indicator")}
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between gap-space-xs mb-3">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Associated Areas")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon
              name="layers"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            {page.entity?.areaIds.length ?? 0}
          </div>
          <p className="font-body-sm text-body-sm text-outline mt-1">
            {page.entityText("Research fields associated with this scholar.")}
          </p>
        </div>
      </div>
    </section>
  );
}
