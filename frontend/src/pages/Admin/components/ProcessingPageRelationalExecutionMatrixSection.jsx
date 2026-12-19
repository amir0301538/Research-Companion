import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function RelationalExecutionMatrixSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-xl">
      <div className="p-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
        <div>
          <h3 className="font-title-md text-title-md text-primary">
            {"Relational Execution Matrix"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Module prerequisite dependencies and schema assignment targets"}
          </p>
        </div>
        <div className="flex items-center gap-space-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-error"></span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {"Calculations Locked (Prerequisite Deficit)"}
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                <th className="py-3 px-space-lg">{"Module & Designation"}</th>
                <th className="py-3 px-space-md">{"Target Table"}</th>
                <th className="py-3 px-space-md">{"Prerequisites"}</th>
                <th className="py-3 px-space-md">{"Status"}</th>
                <th className="py-3 px-space-md">{"Last Calculated"}</th>
                <th className="py-3 px-space-lg text-right">{"Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y-0 text-on-surface font-body-sm text-body-sm">
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Area Publication Counts"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"Macro aggregate"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"AREA_PUBLICATION_COUNT"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-error font-medium">
                    <Icon
                      name="warning"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Publications Categorized "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Awaiting Area Links"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("explain", { label: "Spec" })}
                    >
                      {"Spec"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Requires publication classification in Stage 3"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors bg-surface-container-low/30">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Research Trends"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"YoY Growth / Trajectory"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"RESEARCH_TREND"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-error font-medium">
                    <Icon
                      name="warning"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" AREA_PUBLICATION_COUNT "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Awaiting Area Links"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("explain", { label: "Spec" })}
                    >
                      {"Spec"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Requires publication classification in Stage 3"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Scholar Research Focus"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"36-Month Recency Index"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"NOT CONFIGURED"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-error font-medium">
                    <Icon
                      name="warning"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Publication Dates & Areas "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Awaiting Area Links"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("explain", { label: "Spec" })}
                    >
                      {"Spec"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Requires publication classification in Stage 3"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors bg-surface-container-low/30">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Influential Scholars"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"Citation Authority Score"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"SCHOLAR_RESEARCH_AREAS"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant font-medium">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Ranking Formula Approval "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Formula Unapproved"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("explain", { label: "Formula" })}
                    >
                      {"Formula"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Formula pending methodology sign-off"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Influential Universities"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"HEI Disciplinary Standing"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"HEIS_RANKING"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant font-medium">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Scholar Influence Outputs "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Model Pending"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("explain", { label: "Formula" })}
                    >
                      {"Formula"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Requires Scholar Rankings calculation"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors bg-surface-container-low/30">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Recommended Scholars"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"Mentorship Matchmaker"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"RECOMMENDED_SCHOLARS"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant font-medium">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" HEIS & Scholar Ranks "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Not Configured"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Pipeline" })}
                    >
                      {"Pipeline"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Pipeline unconfigured"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Recommended Publications"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"Landmark Literature Index"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"RECOMMENDED_PUBLICATIONS"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant font-medium">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Area Trends & Citations "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Not Configured"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Pipeline" })}
                    >
                      {"Pipeline"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Pipeline unconfigured"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors bg-surface-container-low/30">
                <td className="py-3.5 px-space-lg">
                  <div className="font-title-md text-sm text-primary font-semibold">
                    {"Recommended Universities"}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {"Doctoral Destination Advisor"}
                  </div>
                </td>
                <td className="py-3.5 px-space-md font-mono text-[11px] text-secondary">
                  {"RECOMMENDED_HEIS"}
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant font-medium">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" HEIS Rankings Output "}
                  </span>
                </td>
                <td className="py-3.5 px-space-md">
                  <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-medium">
                    {"Not Configured"}
                  </span>
                </td>
                <td className="py-3.5 px-space-md text-on-surface-variant">
                  {"Never (Initial Baseline)"}
                </td>
                <td className="py-3.5 px-space-lg text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="text-secondary hover:underline font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Pipeline" })}
                    >
                      {"Pipeline"}
                    </button>
                    <button
                      disabled
                      title="Blocked: Pipeline unconfigured"
                      className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant/40 cursor-not-allowed font-label-sm text-label-sm"
                      type="button"
                      onClick={() => page.act("demo", { label: "Run Calc" })}
                    >
                      {" Run Calc "}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
