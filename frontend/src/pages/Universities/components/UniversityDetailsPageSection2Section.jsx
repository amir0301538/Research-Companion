import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";
import { formatNumber } from "../../../utils/format";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-lg">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-20 h-20 bg-secondary-fixed/30 rounded-full blur-xl group-hover:scale-125 transition-transform pointer-events-none"></div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {page.entityText("Scholars")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="person"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {page.entityText("1")}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-1">
            {page.entityText("Scholars in Current Dataset")}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {page.entityText(
              "Academic scholars currently represented for this university.",
            )}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-secondary font-medium">
          <span>{page.entityText("Verified Profile")}</span>
          <Icon
            name="check_circle"
            className="material-symbols-outlined text-[14px]"
          />
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-20 h-20 bg-secondary-fixed/30 rounded-full blur-xl group-hover:scale-125 transition-transform pointer-events-none"></div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {page.entityText("Publications")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="article"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {page.entity?.publications}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-1">
            {page.entityText("Linked Publication Records")}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {page.entityText(
              "Publications linked to the university's associated scholar records.",
            )}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
          <Icon
            name="update"
            className="material-symbols-outlined text-[14px] text-secondary"
          />
          <span>{page.entityText("Indexed Papers")}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-20 h-20 bg-secondary-fixed/30 rounded-full blur-xl group-hover:scale-125 transition-transform pointer-events-none"></div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {page.entityText("Citations")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="format_quote"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {formatNumber(page.entity?.citations)}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-1">
            {page.entityText("Overall Citation Summary")}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {page.entityText(
              "Available overall citation count of associated scholar records.",
            )}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-on-tertiary-container font-medium">
          <Icon
            name="trending_up"
            className="material-symbols-outlined text-[14px]"
          />
          <span>{page.entityText("High Citation Velocity")}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-20 h-20 bg-secondary-fixed/30 rounded-full blur-xl group-hover:scale-125 transition-transform pointer-events-none"></div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {page.entityText("Research Areas")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="hub"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {page.entityText("5")}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-1">
            {page.entityText("Associated Research Areas")}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {page.entityText(
              "Research-area associations available through the currently represented scholar.",
            )}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
          <Icon
            name="category"
            className="material-symbols-outlined text-[14px] text-secondary"
          />
          <span>{page.entityText("Domain Categories")}</span>
        </div>
      </div>
    </div>
  );
}
