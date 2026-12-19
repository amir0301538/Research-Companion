import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Total Imported"}
            </span>
            <div className="font-headline-lg text-headline-lg text-primary mt-1">
              {"4"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="badge"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div className="mt-space-md flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
          <Icon
            name="sync"
            className="material-symbols-outlined text-on-tertiary-container text-[16px]"
          />
          <span>{"Sync updated 14m ago"}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary"></div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                {"Expert Status"}
              </span>
              <Icon
                name="info"
                title="Categories are publication-count based rules and do not denote research quality or influence."
                className="material-symbols-outlined text-outline text-[14px] cursor-help"
              />
            </div>
            <div className="flex items-baseline gap-space-xs mt-1">
              <span className="font-headline-lg text-headline-lg text-primary">
                {"1"}
              </span>
              <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold bg-tertiary-fixed/30 px-1.5 py-0.5 rounded">
                {"50+ Pubs"}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-tertiary-fixed/20 flex items-center justify-center text-on-tertiary-container">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div className="mt-space-md font-body-sm text-body-sm text-on-surface truncate">
          {" Prof. Dr. Umar Shahbaz Khan "}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-tertiary-fixed-dim"></div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                {"Senior Status"}
              </span>
              <Icon
                name="info"
                title="Categories are publication-count based rules and do not denote research quality or influence."
                className="material-symbols-outlined text-outline text-[14px] cursor-help"
              />
            </div>
            <div className="flex items-baseline gap-space-xs mt-1">
              <span className="font-headline-lg text-headline-lg text-primary">
                {"2"}
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-semibold bg-secondary-fixed/50 px-1.5 py-0.5 rounded">
                {"10–49 Pubs"}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-secondary-fixed/30 flex items-center justify-center text-secondary">
            <Icon
              name="workspace_premium"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div className="mt-space-md font-body-sm text-body-sm text-on-surface truncate">
          {" Takreem Haider, Dr Mansoor A. "}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary-container"></div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                {"Novice Status"}
              </span>
              <Icon
                name="info"
                title="Categories are publication-count based rules and do not denote research quality or influence."
                className="material-symbols-outlined text-outline text-[14px] cursor-help"
              />
            </div>
            <div className="flex items-baseline gap-space-xs mt-1">
              <span className="font-headline-lg text-headline-lg text-primary">
                {"1"}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold bg-surface-container-high px-1.5 py-0.5 rounded">
                {"0–9 Pubs"}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
            <Icon
              name="psychology"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div className="mt-space-md font-body-sm text-body-sm text-on-surface truncate">
          {" Dr. Muhammad Sajid Qureshi "}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-outline-variant"></div>
      </div>
    </div>
  );
}
