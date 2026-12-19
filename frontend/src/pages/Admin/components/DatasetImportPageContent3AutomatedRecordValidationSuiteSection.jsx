import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Content3AutomatedRecordValidationSuiteSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-md">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"3. Planned Validation Suite — Demo Checklist"}
            </h2>
            <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[11px]">
              {"12 planned rules"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {
              " Evaluating file payload for structural anomalies, primary key conflicts, schema constraints, and sanity thresholds. "
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm flex-shrink-0">
          <button
            className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "Clear Selection" })}
          >
            {" Clear Selection "}
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary-container transition-colors font-label-md text-label-md shadow-sm flex items-center gap-2"
            type="button"
            onClick={() => page.act("demo", { label: "rule Validate Dataset" })}
          >
            <Icon
              name="rule"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Validate Dataset"}</span>
          </button>
        </div>
      </div>
      <div className="py-space-md">
        <div className="text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider mb-2">
          {"Automated Check Suite Status"}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"1. CSV Structure & Delimiters"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"2. Required Column Headers"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">
              {"3. Non-Null Primary Identifiers"}
            </span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">
              {"4. HEI Foreign Key Verification"}
            </span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"5. Scholar Relational Keys"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">
              {"6. Duplicate DOI Identification"}
            </span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"7. Future Date Sanity (>2026)"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="help"
              className="material-symbols-outlined text-[16px] text-secondary"
            />
            <span className="truncate">{"8. Missing Citation Counts (4)"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="help"
              className="material-symbols-outlined text-[16px] text-secondary"
            />
            <span className="truncate">{"9. Missing Journal Venue (2)"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"10. Author String Parsing"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"11. Abstract Character Limits"}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-surface text-on-surface font-label-sm text-label-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            <span className="truncate">{"12. Character Set UTF-8 Match"}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-space-sm pt-space-md">
        <div className="p-space-sm rounded-lg bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {"Total Rows"}
          </span>
          <div className="font-headline-md text-headline-md text-primary font-bold mt-1">
            {"45"}
          </div>
          <span className="font-body-sm text-[11px] text-on-surface-variant">
            {"Parsed records"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-on-tertiary-container">
            {"Valid Rows"}
          </span>
          <div className="font-headline-md text-headline-md text-on-tertiary-container font-bold mt-1">
            {"39"}
          </div>
          <span className="font-body-sm text-[11px] text-on-tertiary-container">
            {"Ready for insert"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-error">
            {"Invalid Rows"}
          </span>
          <div className="font-headline-md text-headline-md text-error font-bold mt-1">
            {"0"}
          </div>
          <span className="font-body-sm text-[11px] text-on-surface-variant">
            {"Zero fatal errors"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-secondary">
            {"Review Needed"}
          </span>
          <div className="font-headline-md text-headline-md text-secondary font-bold mt-1">
            {"6"}
          </div>
          <span className="font-body-sm text-[11px] text-on-surface-variant">
            {"Non-fatal warnings"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {"Duplicates"}
          </span>
          <div className="font-headline-md text-headline-md text-primary font-bold mt-1">
            {"0"}
          </div>
          <span className="font-body-sm text-[11px] text-on-tertiary-container">
            {"Unique identifiers"}
          </span>
        </div>
      </div>
    </div>
  );
}
