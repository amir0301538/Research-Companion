import RelationalTargetPicker from "./RelationalTargetPicker";
import Icon from "../../../components/common/Icon";
import DatasetWorkflow from "../../../pages/Admin/components/DatasetWorkflow";
import { usePage } from "../../../hooks/PageContext";

export default function Content1ChooseRelationalTargetEntitySection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-lg">
      <div className="lg:col-span-8 flex flex-col gap-space-lg">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-primary">
                {"1. Choose Relational Target Entity"}
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Select a demo target entity for this local staging preview"}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm">
              {" Target: "}
              <code className="font-mono text-secondary font-bold">
                {page.values.entity || "PUBLICATIONS"}
              </code>
            </span>
          </div>
          <RelationalTargetPicker />
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <DatasetWorkflow />
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center gap-2 mb-space-sm">
            <div className="w-7 h-7 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
              <Icon
                name="account_tree"
                className="material-symbols-outlined text-[16px]"
              />
            </div>
            <div>
              <h3 className="font-title-md text-title-md text-primary font-semibold">
                {"Strict Relational Import Order"}
              </h3>
              <p className="font-body-sm text-[11px] text-on-surface-variant">
                {"Foreign key constraints enforced by Oracle DB"}
              </p>
            </div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {" To prevent parent key integrity violations ("}
            <code className="text-error font-mono text-[11px]">
              {"ORA-02291"}
            </code>
            {
              "), batch operations must strictly respect relational dependencies: "
            }
          </p>
          <div className="flex flex-col gap-2">
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-space-sm">
              <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-[11px] flex items-center justify-center font-bold">
                {"1"}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-xs text-primary font-semibold truncate">
                  {"HEIS & RESEARCH_AREAS"}
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  {"Root reference entities"}
                </span>
              </div>
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[16px] text-on-tertiary-container ml-auto"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-space-sm">
              <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-[11px] flex items-center justify-center font-bold">
                {"2"}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-xs text-primary font-semibold truncate">
                  {"SCHOLARS"}
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  {"Depends on HEIS (HEI_ID)"}
                </span>
              </div>
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[16px] text-on-tertiary-container ml-auto"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-primary-container text-on-primary flex items-center gap-space-sm shadow-sm">
              <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px] flex items-center justify-center font-bold">
                {"3"}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-xs text-on-primary font-semibold truncate">
                  {page.values.entity || "PUBLICATIONS"}
                </span>
                <span className="font-body-sm text-[11px] text-on-primary-container">
                  {"Independent paper record entities"}
                </span>
              </div>
              <Icon
                name="pending"
                className="material-symbols-outlined text-[16px] text-secondary-fixed ml-auto"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-space-sm opacity-70">
              <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-[11px] flex items-center justify-center font-bold">
                {"4"}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-xs text-primary font-semibold truncate">
                  {"SCHOLAR_PUBLICATIONS"}
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  {"Links SCHOLAR_ID + PUB_ID"}
                </span>
              </div>
              <Icon
                name="lock"
                className="material-symbols-outlined text-[16px] text-on-surface-variant ml-auto"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center gap-space-sm opacity-70">
              <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-[11px] flex items-center justify-center font-bold">
                {"5"}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-xs text-primary font-semibold truncate">
                  {"SCHOLAR_RESEARCH_AREAS"}
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  {"Links SCHOLAR_ID + AREA_ID"}
                </span>
              </div>
              <Icon
                name="lock"
                className="material-symbols-outlined text-[16px] text-on-surface-variant ml-auto"
              />
            </div>
          </div>
          <div className="mt-space-md p-2.5 rounded-lg bg-surface-container flex items-start gap-2">
            <Icon
              name="info"
              className="material-symbols-outlined text-[16px] text-secondary mt-0.5"
            />
            <p className="font-body-sm text-[11px] text-on-surface leading-tight">
              {" Current target "}
              <strong>{page.values.entity || "PUBLICATIONS"}</strong>
              {
                " has all prerequisite parent schemas pre-populated. Proceeding with validation. "
              }
            </p>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-2">
            {"Encoding & Formatting Spec"}
          </h3>
          <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
            <li className="flex items-start gap-2">
              <Icon
                name="check"
                className="material-symbols-outlined text-[16px] text-on-tertiary-container mt-0.5"
              />
              <span>
                {"Character set: "}
                <code>{"AL32UTF8"}</code>
                {" (Supports international diacritics)"}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Icon
                name="check"
                className="material-symbols-outlined text-[16px] text-on-tertiary-container mt-0.5"
              />
              <span>
                {"Date format: "}
                <code>{"YYYY"}</code>
                {" or "}
                <code>{"YYYY-MM-DD"}</code>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Icon
                name="check"
                className="material-symbols-outlined text-[16px] text-on-tertiary-container mt-0.5"
              />
              <span>
                {"Missing citation fields remain unavailable; example value: "}
                <code>{"0"}</code>
                {" citations"}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
