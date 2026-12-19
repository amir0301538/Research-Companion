import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ExtractedRecordsStagingPreviewSection() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-xs">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Extracted Records Staging Preview"}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Verify parsed profile schema, metadata completeness, and staging validity before persistence"
            }
          </p>
        </div>
        <div className="flex items-center gap-space-xs">
          <button
            id="btn-discard"
            className="px-space-md py-2 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-label-md text-label-md transition-colors"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Discard Staging Preview" })
            }
          >
            {" Discard Staging Preview "}
          </button>
          <button
            disabled
            id="btn-review-import"
            className="px-space-md py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-label-md text-label-md cursor-not-allowed opacity-75 flex items-center gap-1 font-semibold"
            type="button"
            onClick={() =>
              page.act("demo", {
                label: "sync_saved_locally Review and Prepare Import",
              })
            }
          >
            <Icon
              name="sync_saved_locally"
              className="material-symbols-outlined text-[16px]"
            />
            <span>{"Review and Prepare Import"}</span>
          </button>
        </div>
      </div>
      <div id="staging-view-container" className="space-y-space-lg">
        <div
          id="empty-staging-card"
          className="rounded-xl bg-surface-container-low/60 p-12 flex flex-col items-center justify-center text-center space-y-space-md"
        >
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
            <Icon
              name="folder_open"
              className="material-symbols-outlined text-[36px]"
            />
          </div>
          <div className="max-w-md space-y-space-xs">
            <h3 className="font-title-md text-title-md text-primary">
              {"No Active Collection In Progress"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Start a configured data-acquisition workflow or load a local scraper JSON extract to inspect scholar profiles and publication previews before database persistence. "
              }
            </p>
          </div>
          <button
            id="btn-simulate-staging"
            className="px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-secondary shadow-sm hover:bg-surface-container font-label-md text-label-md flex items-center gap-space-xs transition-colors"
            type="button"
            onClick={() => page.togglePassword("password")}
          >
            <Icon
              name="visibility"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Preview Sample Extracted Profile"}</span>
          </button>
        </div>
        <div id="populated-staging-card" className="hidden space-y-space-lg">
          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row justify-between gap-space-lg">
            <div className="flex items-start gap-space-md">
              <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-[22px] font-bold shrink-0">
                {" JM "}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-space-xs flex-wrap">
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {"Dr. Jane Mercer"}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-surface-container text-on-surface font-label-sm text-label-sm px-2 py-0.5 rounded font-semibold">
                    <Icon
                      name="verified"
                      className="material-symbols-outlined text-[12px] text-secondary"
                    />
                    {" Parsed Profile Valid "}
                  </span>
                </div>
                <div className="font-body-md text-body-md text-on-surface-variant">
                  {
                    " Associate Professor, Dept. of Computing & Informatics — Riphah International University "
                  }
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-md pt-1 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Icon
                      name="mail"
                      className="material-symbols-outlined text-[16px]"
                    />
                    {" verified-academic@riphah.edu.pk"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon
                      name="link"
                      className="material-symbols-outlined text-[16px]"
                    />
                    {" scholar.google.com/citations?user=k7Xk9_wAAAAJ"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-space-lg self-start lg:self-center bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <div className="text-center px-space-xs">
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"Citations"}
                </div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  {"1,842"}
                </div>
              </div>
              <div className="w-px h-8 bg-surface-container"></div>
              <div className="text-center px-space-xs">
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"h-index"}
                </div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  {"24"}
                </div>
              </div>
              <div className="w-px h-8 bg-surface-container"></div>
              <div className="text-center px-space-xs">
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"Publications"}
                </div>
                <div className="font-headline-sm text-headline-sm text-secondary font-bold">
                  {"42"}
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-title-md text-title-md text-primary">
                {"Staged Publications Sample (Top 3 of 42)"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {"Extracted from DOM in 1.4s"}
              </span>
            </div>
            <div className="overflow-x-auto rounded-lg bg-surface-container-low">
              <div
                className="table-scroll"
                tabIndex={0}
                role="region"
                aria-label="Scrollable data table"
              >
                <table className="w-full text-left font-body-sm text-body-sm">
                  <thead className="bg-surface-container text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
                    <tr>
                      <th className="p-3">{"Paper Title & Source"}</th>
                      <th className="p-3">{"Authors"}</th>
                      <th className="p-3">{"Venue"}</th>
                      <th className="p-3 text-center">{"Year"}</th>
                      <th className="p-3 text-right">{"Citations"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container text-on-surface">
                    <tr className="hover:bg-surface-container-lowest transition-colors">
                      <td className="p-3">
                        <div className="font-title-md text-body-md font-semibold text-primary">
                          {
                            "Federated Learning in Healthcare: Privacy-Preserving Neural Architectures"
                          }
                        </div>
                        <div className="text-on-surface-variant text-[11px]">
                          {"DOI: 10.1109/TKDE.2023.3298102"}
                        </div>
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"J. Mercer, A. Khan, K. Rashid"}
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"IEEE Trans. Knowledge & Data Eng."}
                      </td>
                      <td className="p-3 text-center font-semibold">
                        {"2023"}
                      </td>
                      <td className="p-3 text-right font-bold text-secondary">
                        {"318"}
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-lowest transition-colors">
                      <td className="p-3">
                        <div className="font-title-md text-body-md font-semibold text-primary">
                          {
                            "Graph Attention Networks for Knowledge Discovery in Bibliographic Repositories"
                          }
                        </div>
                        <div className="text-on-surface-variant text-[11px]">
                          {"DOI: 10.1016/j.eswa.2022.118942"}
                        </div>
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"J. Mercer, M. Tariq"}
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"Expert Systems with Applications"}
                      </td>
                      <td className="p-3 text-center font-semibold">
                        {"2022"}
                      </td>
                      <td className="p-3 text-right font-bold text-secondary">
                        {"194"}
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-lowest transition-colors">
                      <td className="p-3">
                        <div className="font-title-md text-body-md font-semibold text-primary">
                          {
                            "Self-Supervised Representation Learning for High-Density Citation Graphs"
                          }
                        </div>
                        <div className="text-on-surface-variant text-[11px]">
                          {"DOI: 10.1145/3459637.3482390"}
                        </div>
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"J. Mercer, S. Bilquis, R. Farooq"}
                      </td>
                      <td className="p-3 text-on-surface-variant">
                        {"ACM CIKM Conference Proceedings"}
                      </td>
                      <td className="p-3 text-center font-semibold">
                        {"2021"}
                      </td>
                      <td className="p-3 text-right font-bold text-secondary">
                        {"142"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-low p-space-md space-y-space-sm">
          <div className="flex items-center justify-between">
            <span className="font-title-md text-title-md text-primary">
              {"Oracle Database Ingestion Readiness Checklist"}
            </span>
            <span className="font-label-sm text-label-sm text-secondary font-semibold">
              {"5 / 5 Rules Passing"}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-sm pt-space-xs">
            <div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span className="font-body-sm text-body-sm text-on-surface">
                {"Required Academic Metadata"}
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span className="font-body-sm text-body-sm text-on-surface">
                {"Duplicate Scholar Detection"}
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span className="font-body-sm text-body-sm text-on-surface">
                {"Foreign Key (Univ ID) OK"}
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span className="font-body-sm text-body-sm text-on-surface">
                {"Citation Count Validated"}
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span className="font-body-sm text-body-sm text-on-surface">
                {"Year Sanity Checks Passed"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
