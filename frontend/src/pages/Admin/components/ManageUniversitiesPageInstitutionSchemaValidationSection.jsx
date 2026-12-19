import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function InstitutionSchemaValidationSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                <Icon
                  name="domain_add"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {"Institution Schema & Validation"}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Real-time validation criteria for HEI ingestion"}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container font-mono text-[11px] text-on-surface-variant font-medium">
              {"SCHEMA::v2.4"}
            </span>
          </div>
          <div className="space-y-space-md">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                {"Official University Full Name"}
              </label>
              <div className="relative">
                <input
                  readOnly
                  type="text"
                  className="w-full h-10 px-3.5 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface outline-none cursor-default"
                  value={
                    page.values["field-3"] ??
                    "National University of Sciences and Technology"
                  }
                  onChange={(event) =>
                    page.setField("field-3", event.target.value)
                  }
                  aria-label="Field 3"
                  name="field-3"
                />
                <Icon
                  name="check_circle"
                  className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-tertiary-container text-[18px]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-space-md">
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                  {"Campus Territory / Country"}
                </label>
                <input
                  readOnly
                  type="text"
                  className="w-full h-10 px-3.5 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface outline-none"
                  value={page.values["field-4"] ?? "Pakistan"}
                  onChange={(event) =>
                    page.setField("field-4", event.target.value)
                  }
                  aria-label="Field 4"
                  name="field-4"
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                  {"System Assigned HEI ID"}
                </label>
                <input
                  readOnly
                  type="text"
                  className="w-full h-10 px-3.5 rounded-lg bg-surface-container-high font-mono text-body-md text-primary font-bold outline-none"
                  value={page.values["field-5"] ?? "HEI-0105"}
                  onChange={(event) =>
                    page.setField("field-5", event.target.value)
                  }
                  aria-label="Field 5"
                  name="field-5"
                />
              </div>
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                {"Verified Institutional Domain"}
              </label>
              <div className="flex rounded-lg bg-surface-container-low overflow-hidden">
                <span className="px-3 flex items-center font-mono text-body-sm text-on-surface-variant bg-surface-container">
                  {"https://"}
                </span>
                <input
                  readOnly
                  type="text"
                  className="flex-1 h-10 px-2 bg-transparent font-body-md text-body-md text-on-surface outline-none"
                  value={page.values["field-6"] ?? "nust.edu.pk"}
                  onChange={(event) =>
                    page.setField("field-6", event.target.value)
                  }
                  aria-label="Field 6"
                  name="field-6"
                />
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container flex items-start gap-space-sm">
              <Icon
                name="verified_user"
                className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
              />
              <div className="text-on-surface font-body-sm text-body-sm">
                <strong className="font-title-md">
                  {"Uniqueness Index Enforcement:"}
                </strong>
                {
                  " A university with matching canonical abbreviation or geographic registration cannot be added twice. Ingestion requires clearance through the Higher Education Data Hub. "
                }
              </div>
            </div>
          </div>
        </div>
        <div className="mt-space-lg pt-space-md flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
          <span>{"Required Fields: 4 of 4 Completed"}</span>
          <span className="text-secondary font-medium cursor-pointer hover:underline">
            {"View JSON Spec →"}
          </span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-error-container flex items-center justify-center text-error">
                <Icon
                  name="lock"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {"Foreign-Key Deletion Safeguard"}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Relational integrity constraints for SCHOLARS & HEIS"}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-error-container font-mono text-[11px] text-error font-bold tracking-wide">
              {"BLOCKED_STATE"}
            </span>
          </div>
          <div className="space-y-space-sm">
            <div className="p-space-md rounded-xl bg-surface-container-low">
              <div className="flex items-center justify-between mb-2">
                <span className="font-title-md text-title-md text-primary">
                  {"Constraint Enforcement Protocol"}
                </span>
                <Icon
                  name="error"
                  className="material-symbols-outlined text-error text-[18px]"
                />
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-3">
                {
                  " Direct institutional deletion is permanently restricted when active references reside in child entities. Removing an institution requires cascading resolution or scholar reassignment. "
                }
              </p>
              <div className="space-y-2 font-mono text-body-sm bg-surface-container-lowest p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    {"• TABLE: `scholars.institution_id`"}
                  </span>
                  <span className="text-error font-bold">
                    {"4 RESTRICTED REFS"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    {"• TABLE: `publications.author_affiliation`"}
                  </span>
                  <span className="text-error font-bold">
                    {"178 RESTRICTED REFS"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    {"• TABLE: `heis_ranking.ranking_record`"}
                  </span>
                  <span className="text-on-tertiary-container font-bold">
                    {"0 DEPENDENCIES"}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container flex items-center gap-space-sm">
              <Icon
                name="rule"
                className="material-symbols-outlined text-secondary text-[22px] shrink-0"
              />
              <div className="text-on-surface font-body-sm text-body-sm">
                <strong>{"Decommissioning Workflow:"}</strong>
                {
                  " To archive an institution, navigate to individual scholar dossiers, migrate institutional affiliations to alternative HEI records, and trigger automated integrity re-checks. "
                }
              </div>
            </div>
          </div>
        </div>
        <div className="mt-space-lg pt-space-md flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {"Protection Mode: STRICT_RESTRICT"}
          </span>
          <button
            className="px-space-md py-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-all"
            type="button"
            onClick={() => page.act("demo", { label: "Audit Reference Logs" })}
          >
            {" Audit Reference Logs "}
          </button>
        </div>
      </div>
    </div>
  );
}
