import Icon from "../../../components/common/Icon";

export default function Section2Section() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Imported Publications"}
          </span>
          <span className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon
              name="library_books"
              className="material-symbols-outlined text-[18px]"
            />
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-primary font-bold">
            {"178"}
          </div>
          <div className="flex items-center gap-1 mt-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="text-[#0D9488] font-semibold">
              {"100% Ingested"}
            </span>
            {" across 10 disciplines "}
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Classified Publications"}
          </span>
          <span className="w-8 h-8 rounded-lg bg-error-container/40 flex items-center justify-center text-error">
            <Icon
              name="rule"
              className="material-symbols-outlined text-[18px]"
            />
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-error font-bold">
            {"0"}
          </div>
          <div className="flex items-center gap-1 mt-1 text-error font-body-sm text-body-sm">
            <span>{"0.0% Coverage"}</span>
            {" — Critical blocker "}
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Configured Pipelines"}
          </span>
          <span className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
            <Icon
              name="account_tree"
              className="material-symbols-outlined text-[18px]"
            />
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-primary font-bold">
            {"2 "}
            <span className="font-headline-md text-headline-md text-on-surface-variant font-normal">
              {"/ 8"}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-1 text-on-surface-variant font-body-sm text-body-sm">
            <span>{"Ingestion & Schema Active"}</span>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Execution State"}
          </span>
          <span className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
            <Icon
              name="schedule"
              className="material-symbols-outlined text-[18px]"
            />
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-md text-headline-md text-on-surface font-semibold leading-tight">
            {"Pending Approval"}
          </div>
          <div className="flex items-center gap-1 mt-1 text-on-surface-variant font-body-sm text-body-sm">
            <span>{"Methodology locked"}</span>
            {" by schema "}
          </div>
        </div>
      </div>
    </div>
  );
}
