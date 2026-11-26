import Icon from "../../../components/common/Icon";

export default function AcademicExtractionPipelineSequenceSection() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
        <div>
          <h3 className="font-title-md text-title-md text-primary">
            {"Academic Extraction Pipeline Sequence"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Step-by-step lifecycle from public URL parse to Oracle Database Staging"
            }
          </p>
        </div>
        <div className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
          <Icon
            name="pending"
            className="material-symbols-outlined text-[16px] text-secondary"
          />
          <span>{"Status: Standalone Execution Mode"}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm pt-space-xs">
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"1"}
            </span>
            <Icon
              name="check"
              className="material-symbols-outlined text-[18px] text-secondary"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Validate Profile"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Pattern check ok"}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"2"}
            </span>
            <Icon
              name="hourglass_empty"
              className="material-symbols-outlined text-[18px] text-outline"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Scholar Info"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Awaiting fetch"}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"3"}
            </span>
            <Icon
              name="hourglass_empty"
              className="material-symbols-outlined text-[18px] text-outline"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Publications"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Pagination crawl"}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"4"}
            </span>
            <Icon
              name="rule"
              className="material-symbols-outlined text-[18px] text-outline"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Data Validation"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Sanity checks"}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"5"}
            </span>
            <Icon
              name="rate_review"
              className="material-symbols-outlined text-[18px] text-outline"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Review Records"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Anomaly filter"}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-surface-container-low">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center justify-center font-bold">
              {"6"}
            </span>
            <Icon
              name="publish"
              className="material-symbols-outlined text-[18px] text-outline"
            />
          </div>
          <span className="font-title-md text-body-md text-primary leading-tight font-semibold">
            {"Prepare Import"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Oracle persistence"}
          </span>
        </div>
      </div>
    </div>
  );
}
