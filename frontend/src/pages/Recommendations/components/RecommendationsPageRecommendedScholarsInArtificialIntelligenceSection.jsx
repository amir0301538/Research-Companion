import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function RecommendedScholarsInArtificialIntelligenceSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm mb-space-lg overflow-hidden">
      <div className="flex border-b-2 border-surface-container px-space-md overflow-x-auto">
        <button
          data-target="tab-scholars"
          className="tab-button active flex items-center gap-2 py-4 px-4 font-title-md text-title-md text-primary border-b-2 border-primary -mb-[2px] transition-colors"
          type="button"
          onClick={() => page.setTab("tab-scholars")}
          aria-pressed={page.tab === "tab-scholars"}
          data-page-tab="true"
        >
          <Icon
            name="group"
            className="material-symbols-outlined text-[20px] text-secondary"
          />
          <span>{"Recommended Scholars"}</span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
            {"0 Available"}
          </span>
        </button>
        <button
          data-target="tab-pubs"
          className="tab-button flex items-center gap-2 py-4 px-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface border-b-2 border-transparent -mb-[2px] transition-colors"
          type="button"
          onClick={() => page.setTab("tab-pubs")}
          aria-pressed={page.tab === "tab-pubs"}
          data-page-tab="true"
        >
          <Icon
            name="menu_book"
            className="material-symbols-outlined text-[20px]"
          />
          <span>{"Recommended Publications"}</span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container text-outline font-label-sm text-label-sm">
            {"0 Available"}
          </span>
        </button>
        <button
          data-target="tab-unis"
          className="tab-button flex items-center gap-2 py-4 px-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface border-b-2 border-transparent -mb-[2px] transition-colors"
          type="button"
          onClick={() => page.setTab("tab-unis")}
          aria-pressed={page.tab === "tab-unis"}
          data-page-tab="true"
        >
          <Icon
            name="account_balance"
            className="material-symbols-outlined text-[20px]"
          />
          <span>{"Recommended Universities"}</span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container text-outline font-label-sm text-label-sm">
            {"0 Available"}
          </span>
        </button>
      </div>
      <div
        id="tab-scholars"
        className="p-space-lg space-y-space-lg"
        hidden={page.tab !== "tab-scholars"}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Recommended Scholars in " +
                (page.areaName(page.values.area || "artificial-intelligence") ||
                  "the selected research area")}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                "Scholars prioritized by research volume velocity and domain citation normalized impact."
              }
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-outline pointer-events-none">
                <Icon
                  name="search"
                  className="material-symbols-outlined text-[18px]"
                />
              </span>
              <input
                disabled
                placeholder="Filter candidates..."
                type="text"
                className="w-44 pl-8 pr-3 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline opacity-60 cursor-not-allowed"
                value={page.values["q"] ?? ""}
                onChange={(event) => page.setField("q", event.target.value)}
                aria-label="Filter candidates..."
                name="q"
              />
            </div>
            <select
              disabled
              className="px-3 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface-variant opacity-60 cursor-not-allowed"
              value={page.values["field-1"] ?? "Sort: Recommendation Rank"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="Sort: Recommendation Rank">
                {"Sort: Recommendation Rank"}
              </option>
              <option value="Sort: Area Publications">
                {"Sort: Area Publications"}
              </option>
              <option value="Sort: Area Citations">
                {"Sort: Area Citations"}
              </option>
            </select>
            <div className="flex items-center bg-surface-container-low rounded-lg p-0.5 opacity-60">
              <button aria-pressed={page.view === "grid"}
                className="rc-view-mode p-1 rounded bg-surface-container-lowest text-primary shadow-xs"
                type="button"
                onClick={() => page.setView("grid")}
                aria-label="grid view"
              >
                <Icon
                  name="grid_view"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
              <button aria-pressed={page.view === "list"}
                className="rc-view-mode p-1 rounded text-outline"
                type="button"
                onClick={() => page.setView("list")}
                aria-label="view list"
              >
                <Icon
                  name="view_list"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-xl flex flex-col items-center text-center max-w-3xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest text-secondary flex items-center justify-center mb-space-md shadow-sm relative">
            <Icon
              name="shield_lock"
              className="material-symbols-outlined text-[36px]"
            />
            <Icon
              name="target"
              className="material-symbols-outlined text-[18px] text-primary absolute -bottom-1 -right-1 bg-surface-container-high rounded-full p-0.5"
            />
          </div>
          <h4 className="font-headline-md text-headline-md text-primary mb-2">
            {"Scholar Recommendations Are Not Available Yet"}
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-space-md">
            {
              " Research Companion will recommend scholars after the selected research area's publication data has been classified and the approved recommendation scoring pipeline has executed. "
            }
          </p>
          <div className="w-full max-w-lg bg-surface-container-lowest rounded-xl p-3.5 mb-space-lg text-left flex items-start gap-3 shadow-xs">
            <Icon
              name="fact_check"
              className="material-symbols-outlined text-secondary text-[22px] flex-shrink-0 mt-0.5"
            />
            <div>
              <span className="block font-title-md text-title-md text-primary font-semibold mb-0.5">
                {"Dataset Integrity Principle"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {" The active corpus contains "}
                <strong>{"4 verified scholar profiles"}</strong>
                {" and "}
                <strong>{"178 publications"}</strong>
                {
                  " currently awaiting automated domain tagging. To preserve strict scholarly integrity, no speculative or synthetic scores are fabricated. "
                }
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-sm">
            <Link
              to="/researchers"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container shadow-sm font-title-md text-title-md transition-all"
            >
              {" Discover All Scholars "}
            </Link>
            <button
              type="button"
              className="px-5 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high text-primary font-title-md text-title-md shadow-sm transition-all"
              onClick={() =>
                page.act("demo", { label: "Explore Influential Scholars" })
              }
            >
              {" Explore Influential Scholars "}
            </button>
          </div>
        </div>
        <div className="pt-space-md">
          <div className="flex items-center gap-2 mb-space-md">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <h4 className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">
              {"Recommendation Format Blueprint"}
            </h4>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {"— Visual specification of generated card structure"}
            </span>
          </div>
          <div className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container font-label-sm text-label-sm text-primary font-bold">
              <Icon
                name="workspace_premium"
                className="material-symbols-outlined text-[14px] text-secondary"
              />
              <span>{"RANK #1 IN ARTIFICIAL INTELLIGENCE"}</span>
            </div>
            <div className="pt-8 flex flex-col md:flex-row items-start justify-between gap-space-lg">
              <div className="flex items-start gap-space-md">
                <div className="w-16 h-16 rounded-xl bg-surface-container-high flex items-center justify-center text-primary font-headline-sm text-headline-sm font-bold flex-shrink-0">
                  {" DR "}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h5 className="font-headline-sm text-headline-sm text-primary">
                      {"Dr. Eleanor Vance"}
                    </h5>
                    <Icon
                      name="verified"
                      title="Peer-reviewed Verified Profile"
                      className="material-symbols-outlined text-secondary text-[20px]"
                    />
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
                    <Icon
                      name="account_balance"
                      className="material-symbols-outlined text-[18px] text-outline"
                    />
                    {
                      " Department of Computer Science, Turing Institute of Advanced Computing "
                    }
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="px-2.5 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface">
                      {"Deep Learning Architectures"}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface">
                      {"Neural Program Synthesis"}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface">
                      {"Cognitive Modeling"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-row md:flex-col items-end gap-3 flex-shrink-0 w-full md:w-auto justify-between md:justify-start">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low">
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                    {"Recommendation Score:"}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    {"96.4"}
                    <span className="text-body-sm font-normal text-outline">
                      {"/100"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="block font-label-sm text-label-sm text-outline">
                      {"Area Pubs"}
                    </span>
                    <span className="font-title-md text-title-md text-primary font-bold">
                      {"42"}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-label-sm text-outline">
                      {"Area Citations"}
                    </span>
                    <span className="font-title-md text-title-md text-primary font-bold">
                      {"3,890"}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-label-sm text-outline">
                      {"H-Index"}
                    </span>
                    <span className="font-title-md text-title-md text-primary font-bold">
                      {"29"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-space-lg pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md bg-surface-container-low rounded-lg p-3">
              <button
                className="inline-flex items-center gap-1.5 text-secondary hover:text-primary font-label-md text-label-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("explain", {
                    label:
                      "psychology_alt Why Recommended? (High Area Citation Density & Recent Publication Surge)",
                  })
                }
              >
                <Icon
                  name="psychology_alt"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>
                  {
                    "Why Recommended? (High Area Citation Density & Recent Publication Surge)"
                  }
                </span>
              </button>
              <div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
                <button
                  title="Save to Favourites"
                  className="p-2 rounded-lg bg-surface-container-lowest hover:bg-surface text-on-surface-variant hover:text-error transition-colors shadow-xs"
                  type="button"
                  onClick={() =>
                    page.favourite("researchers", "artificial-intelligence")
                  }
                >
                  <Icon
                    name="favorite"
                    className="material-symbols-outlined text-[20px]"
                  />
                </button>
                <button
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md transition-colors shadow-xs"
                  type="button"
                  onClick={() => page.go("/researchers/umar-khan")}
                >
                  {" View Profile "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="tab-pubs"
        className="p-space-lg space-y-space-lg"
        hidden={page.tab !== "tab-pubs"}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Recommended Publications in " +
                (page.areaName(page.values.area || "artificial-intelligence") ||
                  "the selected research area")}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                "Classified peer-reviewed literature indexed for methodology match and citation momentum."
              }
            </p>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-xl flex flex-col items-center text-center max-w-3xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest text-secondary flex items-center justify-center mb-space-md shadow-sm">
            <Icon
              name="auto_stories"
              className="material-symbols-outlined text-[36px]"
            />
          </div>
          <h4 className="font-headline-md text-headline-md text-primary mb-2">
            {"0 of 178 Publications Classified in AI"}
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-space-md">
            {
              " The publication ingest pipeline has loaded 178 canonical works. Once natural language subject-classification maps these manuscripts to Artificial Intelligence, this feed will rank foundational papers and breakthrough articles. "
            }
          </p>
          <div className="flex gap-space-sm">
            <Link
              to="/publications"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md shadow-sm transition-all"
            >
              {" Browse All Publications "}
            </Link>
          </div>
        </div>
      </div>
      <div
        id="tab-unis"
        className="p-space-lg space-y-space-lg"
        hidden={page.tab !== "tab-unis"}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Recommended Universities in " +
                (page.areaName(page.values.area || "artificial-intelligence") ||
                  "the selected research area")}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                "Higher Education Institutions evaluated by discipline-specific faculty output and citation depth."
              }
            </p>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-xl flex flex-col items-center text-center max-w-3xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest text-secondary flex items-center justify-center mb-space-md shadow-sm">
            <Icon
              name="domain"
              className="material-symbols-outlined text-[36px]"
            />
          </div>
          <h4 className="font-headline-md text-headline-md text-primary mb-2">
            {"Institutional Discipline Evaluation Pending"}
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-space-md">
            {
              " Rather than relying solely on global university prestige or general enrollments, Research Companion isolates faculty publications explicitly tagged with Artificial Intelligence. Currently 4 HEIs are awaiting disciplinary aggregation. "
            }
          </p>
          <div className="flex gap-space-sm">
            <button
              type="button"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md shadow-sm transition-all"
              onClick={() =>
                page.act("demo", { label: "View All HEIs" })
              }
            >
              {" View All HEIs "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
