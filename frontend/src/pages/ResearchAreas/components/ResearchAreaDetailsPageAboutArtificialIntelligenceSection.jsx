import Icon from "../../../components/common/Icon";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import { usePage } from "../../../hooks/PageContext";

export default function AboutArtificialIntelligenceSection() {
  const page = usePage();
  return (
    <div className="space-y-space-lg">
      <div
        id="tab-overview"
        className="tab-content grid grid-cols-1 lg:grid-cols-12 gap-gutter"
        hidden={page.tab !== "tab-overview"}
      >
        <div className="lg:col-span-8 flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
            <div className="flex items-center justify-between mb-space-md">
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {page.entityText("About Artificial Intelligence")}
              </h3>
              <span className="font-label-sm text-label-sm uppercase font-semibold text-outline">
                {page.entityText("Domain Intelligence")}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface mb-space-md leading-relaxed">
              {page.entityText(
                " Artificial Intelligence (AI) encompasses research into the theory and development of computer systems capable of executing cognitive tasks typically requiring human intelligence. This encompasses visual perception, natural language semantics, hierarchical representation learning, heuristic decision-making, and robotic autonomy. ",
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mb-space-md">
              <div className="bg-surface-container-low rounded-lg p-space-md">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold block mb-1">
                  {page.entityText("Taxonomic Sub-Disciplines")}
                </span>
                <ul className="space-y-1 font-body-sm text-body-sm text-on-surface">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span>
                      {page.entityText("Deep Learning & Neural Architectures")}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span>
                      {page.entityText(
                        "Natural Language Processing & Semantics",
                      )}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span>
                      {page.entityText("Reinforcement Learning & Planning")}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span>
                      {page.entityText("Explainable & Trustworthy AI (XAI)")}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold block mb-1">
                    {page.entityText("Classification Status")}
                  </span>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-title-md text-title-md text-primary font-bold">
                      {page.entityText("0 / 178 Verified Papers")}
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      {page.entityText("0% Indexed")}
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden mb-2">
                    <div className="bg-secondary-container h-full rounded-full transition-all duration-500 w-[4%]"></div>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    " 178 potential scholarly preprints and conference records currently queued for entity-relationship parsing. ",
                  )}
                </p>
              </div>
            </div>
            <div className="p-space-md rounded-lg bg-surface-container flex items-start gap-space-sm text-on-surface">
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px] text-secondary flex-shrink-0 mt-0.5"
              />
              <div className="font-body-sm text-body-sm leading-relaxed">
                <strong>
                  {page.entityText("Dataset Calibration Notice:")}
                </strong>
                {page.entityText(
                  " This research area profile reflects raw ingestion telemetry from the primary scholarly index. Cross-faculty citation matrices, h-index partitions, and publication topic tags will self-populate once the classification sequence completes batch validation. ",
                )}
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
            <div className="flex items-center justify-between mb-space-md">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("Research Activity Over Time")}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {page.entityText(
                    "Annual publication velocity and citation momentum",
                  )}
                </p>
              </div>
              <button
                data-switch-to="tab-trends"
                className="tab-switch-trigger text-secondary hover:text-primary font-label-md text-label-md inline-flex items-center gap-1 transition-colors"
                type="button"
                onClick={() => page.setTab("tab-trends")}
                aria-pressed={page.tab === "tab-trends"}
                data-page-tab="true"
              >
                <span>{page.entityText("View Research Trends")}</span>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-[16px]"
                />
              </button>
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-xl flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-15 flex items-end justify-between px-8 pb-4 pointer-events-none">
                <div className="w-12 h-16 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-28 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-20 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-44 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-36 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-56 bg-outline-variant rounded-t"></div>
                <div className="w-12 h-64 bg-outline-variant rounded-t"></div>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary mb-3 shadow-sm z-10">
                <Icon
                  name="query_stats"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <span className="font-title-md text-title-md text-primary mb-1 z-10">
                {page.entityText("Activity Timeline Generating")}
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-space-md z-10">
                {page.entityText(
                  " Research activity trends will be available after publications have been classified and analyzed against the chronological publication graph. ",
                )}
              </p>
              <button
                data-switch-to="tab-trends"
                className="tab-switch-trigger inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm z-10"
                type="button"
                onClick={() => page.setTab("tab-trends")}
                aria-pressed={page.tab === "tab-trends"}
                data-page-tab="true"
              >
                <Icon
                  name="trending_up"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{page.entityText("Open Trend Model")}</span>
              </button>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
            <div className="flex items-center justify-between mb-space-md">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("Associated Scholars Preview")}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {page.entityText(
                    "Leading researchers affiliated with this knowledge node",
                  )}
                </p>
              </div>
              <button
                data-switch-to="tab-scholars"
                className="tab-switch-trigger text-secondary hover:text-primary font-label-md text-label-md inline-flex items-center gap-1 transition-colors"
                type="button"
                onClick={() => page.setTab("tab-scholars")}
                aria-pressed={page.tab === "tab-scholars"}
                data-page-tab="true"
              >
                <span>{page.entityText("View All Scholars")}</span>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-[16px]"
                />
              </button>
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md">
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary flex-shrink-0">
                  <Icon
                    name="hub"
                    className="material-symbols-outlined text-[24px]"
                  />
                </div>
                <div>
                  <span className="font-title-md text-title-md text-primary">
                    {page.entityText("Relationship Mapping in Progress")}
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {page.entityText(
                      " Associated scholars will be displayed using the selected research area's database relationships once semantic author tags are cross-referenced. ",
                    )}
                  </p>
                </div>
              </div>
              <button
                data-switch-to="tab-scholars"
                className="tab-switch-trigger px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm whitespace-nowrap"
                type="button"
                onClick={() => page.setTab("tab-scholars")}
                aria-pressed={page.tab === "tab-scholars"}
                data-page-tab="true"
              >
                {page.entityText(" Preview Schema ")}
              </button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-secondary-container/10 flex items-center justify-center text-secondary">
                  <Icon
                    name="bookmark"
                    className="material-symbols-outlined text-[18px]"
                  />
                </div>
                <h4 className="font-title-md text-title-md text-primary">
                  {page.entityText("Research Interests")}
                </h4>
              </div>
              <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
                {page.entityText("Active")}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-space-sm mb-space-md">
              <div className="flex items-start gap-2">
                <Icon
                  name="check_circle"
                  className="material-symbols-outlined text-[18px] text-secondary mt-0.5"
                />
                <p className="font-body-sm text-body-sm text-on-surface">
                  {page.entityText(
                    " Saved in your research interests. Recommendations engine factors this area into daily scholarly feeds. ",
                  )}
                </p>
              </div>
            </div>
            <button
              className="w-full py-2 px-3 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              type="button"
              onClick={() => page.go("/interests")}
            >
              <Icon
                name="tune"
                className="material-symbols-outlined text-[16px]"
              />
              <span>{page.entityText("Manage Interests")}</span>
            </button>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center justify-between mb-space-sm">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-tertiary-fixed-dim/20 flex items-center justify-center text-on-tertiary-container">
                  <Icon
                    name="explore"
                    className="material-symbols-outlined text-[18px]"
                  />
                </div>
                <h4 className="font-title-md text-title-md text-primary">
                  {page.entityText("Discovery Shortcuts")}
                </h4>
              </div>
              <span className="font-label-sm text-label-sm text-outline">
                {page.entityText("Quick Launch")}
              </span>
            </div>
            <div className="space-y-2 mb-space-md">
              <button
                type="button"
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                onClick={() =>
                  page.act("demo", {
                    label:
                      "person_search Recommended Scholars Top minds in AI & ML chevron_right",
                  })
                }
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary">
                    <Icon
                      name="person_search"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </div>
                  <div>
                    <span className="font-label-md text-label-md text-on-surface font-semibold block leading-tight">
                      {page.entityText("Recommended Scholars")}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {page.entityText("Top minds in AI & ML")}
                    </span>
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[18px] text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                />
              </button>
              <button
                type="button"
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                onClick={() =>
                  page.act("demo", {
                    label:
                      "article Recommended Publications Influential foundational papers chevron_right",
                  })
                }
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary">
                    <Icon
                      name="article"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </div>
                  <div>
                    <span className="font-label-md text-label-md text-on-surface font-semibold block leading-tight">
                      {page.entityText("Recommended Publications")}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {page.entityText("Influential foundational papers")}
                    </span>
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[18px] text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                />
              </button>
              <button
                type="button"
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                onClick={() =>
                  page.act("demo", {
                    label:
                      "corporate_fare Recommended Universities Leading doctoral labs chevron_right",
                  })
                }
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary">
                    <Icon
                      name="corporate_fare"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </div>
                  <div>
                    <span className="font-label-md text-label-md text-on-surface font-semibold block leading-tight">
                      {page.entityText("Recommended Universities")}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {page.entityText("Leading doctoral labs")}
                    </span>
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[18px] text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                />
              </button>
            </div>
            <button
              className="w-full py-2.5 px-3 rounded-lg bg-secondary text-on-secondary hover:bg-secondary/90 font-label-md text-label-md transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              type="button"
              onClick={() => page.go("/recommendations")}
            >
              <Icon
                name="auto_awesome"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{page.entityText("Get Recommendations")}</span>
            </button>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center gap-2 mb-space-sm">
              <div className="w-7 h-7 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface">
                <Icon
                  name="dataset"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <h4 className="font-title-md text-title-md text-primary">
                {page.entityText("Research Data Info")}
              </h4>
            </div>
            <div className="space-y-space-sm font-body-sm text-body-sm">
              <div className="flex justify-between py-1.5 border-b border-surface-container-high">
                <span className="text-on-surface-variant">
                  {page.entityText("Primary Source:")}
                </span>
                <span className="font-semibold text-on-surface">
                  {page.entityText("Google Scholar")}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-surface-container-high">
                <span className="text-on-surface-variant">
                  {page.entityText("Publication Pipeline:")}
                </span>
                <span className="font-semibold text-secondary">
                  {page.entityText("Pending Review")}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-surface-container-high">
                <span className="text-on-surface-variant">
                  {page.entityText("Internal Schema:")}
                </span>
                <span className="font-mono text-[11px] bg-surface-container-low px-1.5 py-0.5 rounded text-on-surface">
                  {page.entityText("RESEARCH_COMPANION")}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-surface-container-high">
                <span className="text-on-surface-variant">
                  {page.entityText("Area Index Depth:")}
                </span>
                <span className="font-semibold text-on-surface">
                  {page.entityText("Level 1 Subject Domain")}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-on-surface-variant">
                  {page.entityText("Last Pipeline Sync:")}
                </span>
                <span className="font-semibold text-on-surface">
                  {page.entityText("Today, 04:30 UTC")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="tab-scholars"
        className="tab-content flex flex-col gap-space-lg"
        hidden={page.tab !== "tab-scholars"}
      >
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-md">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("Scholars in Artificial Intelligence")}
                </h3>
                <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant font-medium">
                  {page.entityText("Schema Blueprint")}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {page.entityText(
                  " Note: Area-specific metrics differentiate total lifetime citations from verified AI discipline-specific outputs. ",
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Icon
                  name="search"
                  className="material-symbols-outlined absolute left-3 top-2.5 text-outline text-[18px]"
                />
                <input
                  placeholder="Filter scholars..."
                  type="text"
                  className="pl-9 pr-3 py-1.5 rounded-lg bg-surface-container-low text-body-sm font-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest transition-colors w-48 lg:w-64"
                  value={page.values["q"] ?? ""}
                  onChange={(event) => page.setField("q", event.target.value)}
                  aria-label="Filter scholars..."
                  name="q"
                />
              </div>
              <button
                title="Export Scholars CSV"
                className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant transition-colors"
                type="button"
                onClick={() => page.act("export")}
              >
                <Icon
                  name="download"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto rounded-lg">
            <RelatedRecords type="researchers" />
          </div>
          <div className="mt-space-md p-space-sm rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm flex items-center gap-2">
            <Icon
              name="info"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span>
              {page.entityText(
                "*Area-specific metrics calculation awaits final paper classification assignment.",
              )}
            </span>
          </div>
        </div>
      </div>
      <div
        id="tab-publications"
        className="tab-content flex flex-col gap-space-lg"
        hidden={page.tab !== "tab-publications"}
      >
        <div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary mb-space-md">
            <Icon
              name="auto_stories"
              className="material-symbols-outlined text-[32px]"
            />
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">
            {page.entityText("No Classified Publications Available Yet")}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mb-space-lg">
            {page.entityText(
              " Publication research-area assignment is still pending for this area node. Once completed, you will be able to filter by open-access availability, citation count, and publication year. ",
            )}
          </p>
          <div className="bg-surface-container-low rounded-xl p-space-md max-w-md w-full text-left mb-space-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-md text-label-md text-primary font-semibold">
                {page.entityText("Pending Corpus Pool")}
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-bold">
                {page.entityText("178 Records Staged")}
              </span>
            </div>
            <div className="space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span>
                  {page.entityText("Metadata extraction: Completed (100%)")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span>
                  {page.entityText("Semantic topic inference: In queue")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-outline"></span>
                <span>
                  {page.entityText(
                    "Citation matrix link: Awaiting index job #4102",
                  )}
                </span>
              </div>
            </div>
          </div>
          <button
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors shadow-sm"
            type="button"
            onClick={() =>
              page.act("demo", { label: "refresh Check Classification Queue" })
            }
          >
            <Icon
              name="refresh"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Check Classification Queue")}</span>
          </button>
        </div>
      </div>
      <div
        id="tab-universities"
        className="tab-content flex flex-col gap-space-lg"
        hidden={page.tab !== "tab-universities"}
      >
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-md">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {page.entityText("Represented Universities")}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {page.entityText(
                  "Top institutions publishing within the Artificial Intelligence discipline",
                )}
              </p>
            </div>
            <span className="font-label-sm text-label-sm px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-medium self-start sm:self-auto">
              {page.entityText(" Institutional Graph Alpha ")}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-3 shadow-sm">
                  <Icon
                    name="apartment"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <h4 className="font-title-md text-title-md text-primary mb-1">
                  {page.entityText("Stanford University")}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText("Stanford AI Lab (SAIL), HAI Institute")}
                </p>
              </div>
              <div className="mt-space-md pt-space-sm border-t border-surface-container-high flex justify-between font-label-sm text-label-sm">
                <span className="text-on-surface-variant">
                  {page.entityText("Pending Attribution")}
                </span>
                <span className="font-semibold text-secondary">
                  {page.entityText("Awaiting Review")}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-3 shadow-sm">
                  <Icon
                    name="apartment"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <h4 className="font-title-md text-title-md text-primary mb-1">
                  {page.entityText("Carnegie Mellon University")}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText("School of Computer Science & Robotics")}
                </p>
              </div>
              <div className="mt-space-md pt-space-sm border-t border-surface-container-high flex justify-between font-label-sm text-label-sm">
                <span className="text-on-surface-variant">
                  {page.entityText("Pending Attribution")}
                </span>
                <span className="font-semibold text-secondary">
                  {page.entityText("Awaiting Review")}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-3 shadow-sm">
                  <Icon
                    name="apartment"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <h4 className="font-title-md text-title-md text-primary mb-1">
                  {page.entityText("MIT")}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    "Computer Science and AI Laboratory (CSAIL)",
                  )}
                </p>
              </div>
              <div className="mt-space-md pt-space-sm border-t border-surface-container-high flex justify-between font-label-sm text-label-sm">
                <span className="text-on-surface-variant">
                  {page.entityText("Pending Attribution")}
                </span>
                <span className="font-semibold text-secondary">
                  {page.entityText("Awaiting Review")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="tab-trends"
        className="tab-content flex flex-col gap-space-lg"
        hidden={page.tab !== "tab-trends"}
      >
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {page.entityText("Research Trends Model")}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {page.entityText(
                  "Projected scholarly output velocity and sub-field cluster shifts",
                )}
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
              {page.entityText(" Predictive Model v2.4 ")}
            </span>
          </div>
          <div className="bg-surface-container-low rounded-xl p-space-lg mb-space-md">
            <div className="flex items-center justify-between mb-4">
              <span className="font-title-md text-title-md text-primary">
                {page.entityText("Sub-Field Momentum Indices")}
              </span>
              <div className="flex items-center gap-3 font-label-sm text-label-sm text-on-surface-variant">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span>{page.entityText("Generative Diffusion")}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span>
                  <span>{page.entityText("Neuro-Symbolic Reasoning")}</span>
                </span>
              </div>
            </div>
            <div className="h-44 w-full flex items-end">
              <svg
                preserveAspectRatio="none"
                viewBox="0 0 700 160"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="grad-blue"
                    x1="0%"
                    x2="0%"
                    y1="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#0051d5"
                      stopOpacity="0.3"
                    ></stop>
                    <stop
                      offset="100%"
                      stopColor="#0051d5"
                      stopOpacity="0.0"
                    ></stop>
                  </linearGradient>
                </defs>
                <path
                  d="M0,130 C120,110 240,140 360,70 C480,20 600,40 700,10 L700,160 L0,160 Z"
                  fill="url(#grad-blue)"
                ></path>
                <path
                  d="M0,130 C120,110 240,140 360,70 C480,20 600,40 700,10"
                  fill="none"
                  stroke="#0051d5"
                  strokeWidth="3"
                ></path>
                <path
                  d="M0,145 C150,130 300,120 450,100 C550,85 620,70 700,55"
                  fill="none"
                  stroke="#316bf3"
                  strokeDasharray="4 4"
                  strokeWidth="2"
                ></path>
              </svg>
            </div>
            <div className="flex justify-between text-on-surface-variant font-label-sm text-label-sm mt-2 pt-2 border-t border-surface-container-high">
              <span>{page.entityText("2020")}</span>
              <span>{page.entityText("2021")}</span>
              <span>{page.entityText("2022")}</span>
              <span>{page.entityText("2023")}</span>
              <span>{page.entityText("2024 (Forecast)")}</span>
            </div>
          </div>
          <div className="p-space-md rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant">
            {page.entityText(
              " Complete bibliometric trend mapping will update synchronously once the classified publication corpus surpasses 100 verified entries. ",
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
