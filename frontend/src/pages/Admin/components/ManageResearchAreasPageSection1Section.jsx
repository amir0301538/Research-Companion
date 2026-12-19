import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            {"Taxonomy Nodes"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="layers"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary leading-none tracking-tight">
            {"10"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 flex items-center gap-1">
            <span className="text-secondary font-semibold">
              {"Disciplines"}
            </span>
            {" across broad natural & applied sciences "}
          </div>
        </div>
        <div className="w-full bg-surface-container-high h-1 rounded-full mt-space-md overflow-hidden">
          <div className="bg-secondary h-full rounded-full w-full"></div>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            {"Active Affiliations"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon
              name="hub"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-primary leading-none tracking-tight">
            {"11"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-1.5">
            {" Cross-disciplinary scholar-area links "}
          </div>
        </div>
        <div className="w-full bg-surface-container-high h-1 rounded-full mt-space-md overflow-hidden">
          <div className="bg-primary-container h-full rounded-full w-[70%]"></div>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            {"Classified Works"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-outline">
            <Icon
              name="check_circle"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-headline-xl text-headline-xl text-primary leading-none tracking-tight">
              {"0"}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant font-medium">
              {"/ 178 total"}
            </span>
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-1.5">
            {" Domain clustering pending ingestion pass "}
          </div>
        </div>
        <div className="w-full bg-surface-container-high h-1 rounded-full mt-space-md overflow-hidden">
          <div className="bg-outline h-full rounded-full w-[4%]"></div>
        </div>
      </div>
      <div className="bg-amber-50/70 rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-amber-900 font-semibold">
            {"Naming Flag"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
            <Icon
              name="warning"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-xl text-headline-xl text-amber-900 leading-none tracking-tight">
            {"1"}
          </div>
          <div className="font-body-sm text-body-sm text-amber-800 mt-1.5">
            {" Combined multi-topic string detected "}
          </div>
        </div>
        <div className="w-full bg-amber-200/60 h-1 rounded-full mt-space-md overflow-hidden">
          <div className="bg-amber-600 h-full rounded-full w-full"></div>
        </div>
      </div>
    </div>
  );
}
