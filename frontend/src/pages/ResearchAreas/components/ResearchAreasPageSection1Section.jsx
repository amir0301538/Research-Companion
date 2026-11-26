import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-space-xl">
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
        <div className="space-y-1">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Taxonomy Scope"}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"10"}
            </span>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium">
              {"Fields Indexed"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Available Research Areas"}
          </p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
          <Icon
            name="category"
            className="material-symbols-outlined text-[26px]"
          />
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
        <div className="space-y-1">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Academic Density"}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-headline-xl text-headline-xl text-secondary font-bold">
              {"4"}
            </span>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium">
              {"Active Leads"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Scholar Profiles Linked"}
          </p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-secondary-fixed/50 flex items-center justify-center text-secondary">
          <Icon
            name="groups"
            className="material-symbols-outlined text-[26px]"
          />
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
        <div className="space-y-1">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Ingestion Pipeline"}
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"0"}
            </span>
            <span className="font-body-md text-body-md text-outline">
              {"/ 178"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Publications Classified"}
          </p>
        </div>
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg viewBox="0 0 36 36" className="w-12 h-12 transform -rotate-90">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-surface-container-highest"
            ></path>
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray="2, 100"
              strokeLinecap="round"
              strokeWidth="3"
              className="text-secondary stroke-dasharray-[0,100]"
            ></path>
          </svg>
          <Icon
            name="hourglass_empty"
            className="absolute material-symbols-outlined text-[18px] text-outline"
          />
        </div>
      </div>
    </div>
  );
}
