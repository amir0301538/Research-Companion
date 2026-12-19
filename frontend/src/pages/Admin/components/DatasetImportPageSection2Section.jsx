export default function Section2Section() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-lg">
      <div className="import-stepper flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-md text-label-md font-bold flex-shrink-0 shadow-sm">
            {" 1 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
              {"Step 1"}
            </span>
            <span className="font-title-md text-title-md text-primary font-semibold truncate leading-tight">
              {"Select Dataset"}
            </span>
          </div>
        </div>
        <div className="hidden lg:block w-8 h-px bg-outline-variant/60"></div>
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-label-md text-label-md font-bold flex-shrink-0">
            {" 2 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Step 2"}
            </span>
            <span className="font-body-md text-body-md text-on-surface font-medium truncate leading-tight">
              {"Upload CSV Files"}
            </span>
          </div>
        </div>
        <div className="hidden lg:block w-8 h-px bg-outline-variant/60"></div>
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md font-semibold flex-shrink-0">
            {" 3 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Step 3"}
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant truncate leading-tight">
              {"Validate Records"}
            </span>
          </div>
        </div>
        <div className="hidden lg:block w-8 h-px bg-outline-variant/60"></div>
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md font-semibold flex-shrink-0">
            {" 4 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Step 4"}
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant truncate leading-tight">
              {"Review Issues"}
            </span>
          </div>
        </div>
        <div className="hidden lg:block w-8 h-px bg-outline-variant/60"></div>
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md font-semibold flex-shrink-0">
            {" 5 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Step 5"}
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant truncate leading-tight">
              {"Confirm Import"}
            </span>
          </div>
        </div>
        <div className="hidden lg:block w-8 h-px bg-outline-variant/60"></div>
        <div className="flex items-center gap-space-sm flex-1">
          <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-md text-label-md font-semibold flex-shrink-0">
            {" 6 "}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Step 6"}
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant truncate leading-tight">
              {"Import Results"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
