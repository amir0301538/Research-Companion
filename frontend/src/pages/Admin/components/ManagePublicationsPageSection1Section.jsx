import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-lg">
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Imported Publications"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon
              name="auto_stories"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-headline-xl text-headline-xl text-primary font-bold">
            {"178"}
          </span>
          <span className="text-xs font-label-md text-secondary flex items-center">
            <Icon
              name="sync"
              className="material-symbols-outlined text-[14px]"
            />
            {" Synced "}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {"Active database corpus records"}
        </p>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Research Area Assigned"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-headline-xl text-headline-xl text-primary font-bold">
            {"0"}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-label-md">
            {"0.0% coverage"}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {"Corpus pending domain taxonomy"}
        </p>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Awaiting Research Area"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary-container">
            <Icon
              name="label_off"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-headline-xl text-headline-xl text-secondary font-bold">
            {"178"}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-label-md">
            {"Action needed"}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {"Require semantic discipline tagging"}
        </p>
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Missing Citations"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-error-container flex items-center justify-center text-error">
            <Icon
              name="query_stats"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-headline-xl text-headline-xl text-error font-bold">
            {"42"}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-label-md font-semibold">
            {"23.5% incomplete"}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {"Distinct from confirmed zero citations"}
        </p>
      </div>
    </div>
  );
}
