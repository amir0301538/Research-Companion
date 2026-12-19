import Icon from "../../../components/common/Icon";

export default function AcademicDataFlowProcessingLifecycleSection() {
  return (
    <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-space-md">
        <div>
          <h3 className="font-title-md text-title-md text-primary">
            {"Academic Data Flow & Processing Lifecycle"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Deterministic progression from raw bibliographic extraction to student advisory synthesis"
            }
          </p>
        </div>
        <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
          {"FLOW-SPEC v2.4"}
        </span>
      </div>
      <div className="relative py-2">
        <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-surface-container-high -translate-y-1/2 z-0"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-space-sm relative z-10">
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0D9488] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Icon
                name="done"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-[#0D9488] font-bold">
                {"Stage 1"}
              </span>
              <span className="font-title-md text-sm text-primary font-semibold">
                {"Ingest Data"}
              </span>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                {"Scholar Profiles (385)"}
              </span>
            </div>
          </div>
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0D9488] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Icon
                name="done"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-[#0D9488] font-bold">
                {"Stage 2"}
              </span>
              <span className="font-title-md text-sm text-primary font-semibold">
                {"Dataset Import"}
              </span>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                {"Publications (178)"}
              </span>
            </div>
          </div>
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-error-container text-error flex items-center justify-center shadow-sm flex-shrink-0 ring-4 ring-error-container/30">
              <Icon
                name="crisis_alert"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-error font-bold">
                {"Stage 3"}
              </span>
              <span className="font-title-md text-sm text-primary font-semibold">
                {"Area Assignment"}
              </span>
              <span className="font-body-sm text-[11px] text-error font-semibold">
                {"Classification Blocker"}
              </span>
            </div>
          </div>
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-surface-container-high text-secondary flex items-center justify-center shadow-sm flex-shrink-0">
              <Icon
                name="analytics"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-on-surface-variant font-bold">
                {"Stage 4"}
              </span>
              <span className="font-title-md text-sm text-primary font-semibold">
                {"Research Analytics"}
              </span>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                {"Baseline Ready"}
              </span>
            </div>
          </div>
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant/60 flex items-center justify-center shadow-sm flex-shrink-0">
              <Icon
                name="leaderboard"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/60 font-bold">
                {"Stage 5"}
              </span>
              <span className="font-title-md text-sm text-on-surface-variant font-semibold">
                {"Influence Rankings"}
              </span>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                {"Methodology Locked"}
              </span>
            </div>
          </div>
          <div className="p-3 bg-surface-container-lowest rounded-lg flex lg:flex-col items-center lg:items-center text-left lg:text-center gap-3">
            <div className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant/60 flex items-center justify-center shadow-sm flex-shrink-0">
              <Icon
                name="psychology"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/60 font-bold">
                {"Stage 6"}
              </span>
              <span className="font-title-md text-sm text-on-surface-variant font-semibold">
                {"Recommendations"}
              </span>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                {"Downstream Final"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
