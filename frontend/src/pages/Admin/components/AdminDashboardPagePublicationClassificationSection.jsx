import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationClassificationSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md mb-space-xl">
      <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Publication Classification"}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
              {" Action Required "}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {
              " Publication research-area assignment is pending approved algorithmic or manual categorization. "
            }
          </p>
          <div className="bg-surface-container-low rounded-xl p-space-md mb-space-md space-y-space-md">
            <div>
              <div className="flex justify-between items-center mb-1 font-label-md text-label-md">
                <span className="text-on-surface">
                  {"Classification Progress"}
                </span>
                <span className="font-bold text-error">
                  {"0% Complete (0/178)"}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-error rounded-full"
                  style={{ width: "2%" }}
                ></div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-space-sm pt-2">
              <div className="p-2.5 rounded-lg bg-surface-container-lowest">
                <div className="font-label-sm text-label-sm text-on-surface-variant">
                  {"Total Papers"}
                </div>
                <div className="font-headline-sm text-headline-sm text-primary">
                  {"178"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-lowest">
                <div className="font-label-sm text-label-sm text-on-surface-variant">
                  {"Categorized"}
                </div>
                <div className="font-headline-sm text-headline-sm text-on-surface-variant">
                  {"0"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-lowest">
                <div className="font-label-sm text-label-sm text-error">
                  {"Awaiting"}
                </div>
                <div className="font-headline-sm text-headline-sm text-error">
                  {"178"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <button
            className="w-full inline-flex items-center justify-center gap-space-xs py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary/90 transition-all"
            type="button"
            onClick={() =>
              page.act("demo", {
                label: "rule Review Unclassified Publications",
              })
            }
          >
            <Icon
              name="rule"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Review Unclassified Publications"}</span>
          </button>
        </div>
      </div>
      <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Data Quality Audit"}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "5 critical validation anomalies identified requiring reviewer remediation"
                }
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-error-container text-on-error-container flex items-center justify-center">
              <Icon
                name="warning"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="overflow-x-auto mt-space-sm">
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label="Scrollable data table"
            >
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
                    <th className="py-2.5 px-3 rounded-l-lg">
                      {"Verified Issue Type"}
                    </th>
                    <th className="py-2.5 px-3">{"Affected Volume"}</th>
                    <th className="py-2.5 px-3">{"Resolution Priority"}</th>
                    <th className="py-2.5 px-3 text-right rounded-r-lg">
                      {"Action"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-transparent font-body-sm text-body-sm">
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 font-title-md text-on-surface">
                      {"Missing Citation Counts"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-primary">
                      {"42 records"}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container-high text-primary">
                        {"Moderate"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        className="font-label-md text-label-md text-secondary hover:underline"
                        type="button"
                        onClick={() => page.act("demo", { label: "Review" })}
                      >
                        {"Review"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 font-title-md text-on-surface">
                      {"Missing Publication Venues"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-primary">
                      {"8 records"}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container-high text-primary">
                        {"Moderate"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        className="font-label-md text-label-md text-secondary hover:underline"
                        type="button"
                        onClick={() => page.act("demo", { label: "Review" })}
                      >
                        {"Review"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 font-title-md text-on-surface">
                      {"Missing Publication Year"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-primary">
                      {"1 record"}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-error-container text-on-error-container">
                        {"Critical"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        className="font-label-md text-label-md text-secondary hover:underline"
                        type="button"
                        onClick={() => page.act("demo", { label: "Review" })}
                      >
                        {"Review"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 font-title-md text-on-surface">
                      {"Years Requiring Review (2027 Future)"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-primary">
                      {"4 records"}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-error-container text-on-error-container">
                        {"Critical"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        className="font-label-md text-label-md text-secondary hover:underline"
                        type="button"
                        onClick={() => page.act("demo", { label: "Review" })}
                      >
                        {"Review"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 font-title-md text-on-surface">
                      {"Research Area Naming (Combined Strings)"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-primary">
                      {"1 record"}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container-high text-primary">
                        {"Data Hygiene"}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        className="font-label-md text-label-md text-secondary hover:underline"
                        type="button"
                        onClick={() => page.act("demo", { label: "Review" })}
                      >
                        {"Review"}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="mt-space-md pt-3 flex justify-end">
          <button
            className="inline-flex items-center gap-space-xs px-4 py-2 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors"
            type="button"
            onClick={() =>
              page.act("demo", {
                label: "verified_user Open Data Quality Review",
              })
            }
          >
            <Icon
              name="verified_user"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Open Data Quality Review"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
