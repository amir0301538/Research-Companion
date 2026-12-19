import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm mb-space-xl">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
      <div className="p-space-lg lg:p-space-xl flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
        <div className="flex items-start gap-space-md max-w-4xl">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
            <Icon
              name="verified_user"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                {"Corpus Integrity Charter"}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {"Non-Destructive Metadata Protocol"}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface leading-relaxed">
              {
                " ScholarSphere uses verified academic metadata to support scholarly discovery and ranking models. Missing or inconsistent attributes must be inspected and preserved transparently rather than replaced with fabricated numbers or zero values. "
              }
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 lg:gap-3 bg-surface-container-low px-space-md py-space-sm rounded-xl">
          <div className="flex items-center gap-2 px-2.5 py-1">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px] text-secondary"
            />
            <div className="flex flex-col">
              <span className="font-label-sm text-[11px] text-on-surface-variant leading-none">
                {"Corpus Baseline"}
              </span>
              <span className="font-title-md text-title-md text-primary font-bold leading-tight">
                {"178 "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {"Publications"}
                </span>
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-outline-variant/60"></div>
          <div className="flex items-center gap-2 px-2.5 py-1">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
            <div className="flex flex-col">
              <span className="font-label-sm text-[11px] text-on-surface-variant leading-none">
                {"Institutions"}
              </span>
              <span className="font-title-md text-title-md text-primary font-bold leading-tight">
                {"4 "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {"HEIs"}
                </span>
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-outline-variant/60"></div>
          <div className="flex items-center gap-2 px-2.5 py-1">
            <Icon
              name="school"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
            <div className="flex flex-col">
              <span className="font-label-sm text-[11px] text-on-surface-variant leading-none">
                {"Cohort"}
              </span>
              <span className="font-title-md text-title-md text-primary font-bold leading-tight">
                {"4 "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {"Scholars"}
                </span>
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-outline-variant/60"></div>
          <div className="flex items-center gap-2 px-2.5 py-1">
            <Icon
              name="pending_actions"
              className="material-symbols-outlined text-[18px] text-error"
            />
            <div className="flex flex-col">
              <span className="font-label-sm text-[11px] text-on-surface-variant leading-none">
                {"Classification"}
              </span>
              <span className="font-title-md text-title-md text-error font-bold leading-tight">
                {"0 "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {"Classified"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
