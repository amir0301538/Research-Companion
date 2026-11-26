import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section1Section() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter mb-space-lg">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Associated Scholars")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icon
              name="group"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-headline-md text-headline-md text-on-surface">
              {page.entityText("Not available")}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-on-surface-variant font-body-sm text-body-sm">
            <Icon
              name="schedule"
              className="material-symbols-outlined text-[15px] text-outline"
            />
            <span>{page.entityText("Relationship pipeline pending")}</span>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Classified Publications")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-headline-md text-headline-md text-primary font-bold">
              {page.entityText("0")}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {page.entityText("of 178 indexed")}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {page.entityText(" Classification pending for 178 publications ")}
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Represented Universities")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <span className="font-headline-sm text-headline-sm text-on-surface">
            {page.entityText("Pending")}
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {page.entityText(
              " Institutional attribution awaits paper grouping ",
            )}
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-md text-label-md text-on-surface-variant font-medium">
            {page.entityText("Area-Specific Citations")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icon
              name="format_quote"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div>
          <span className="font-headline-sm text-headline-sm text-on-surface">
            {page.entityText("Not calculated")}
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">
            {page.entityText(" Requires completed corpus assignment ")}
          </p>
        </div>
      </div>
    </div>
  );
}
