import Section1Section from "./components/ResearchAreaDetailsPageSection1Section";
import AboutArtificialIntelligenceSection from "./components/ResearchAreaDetailsPageAboutArtificialIntelligenceSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function ResearchAreaDetailsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex items-center justify-between mb-space-md">
          <Link
            to="/research-areas"
            className="inline-flex items-center gap-space-xs font-label-md text-label-md text-secondary hover:text-primary transition-colors group"
          >
            <Icon
              name="arrow_back"
              className="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-1"
            />
            <span>{page.entityText("Back to Research Areas")}</span>
          </Link>
          <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
            <span>{page.entityText("Indexing Queue: Batch #4102")}</span>
          </div>
        </div>
        <div className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm overflow-hidden mb-space-lg">
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none"></div>
          <div className="absolute right-40 -bottom-20 w-64 h-64 rounded-full bg-tertiary-fixed/15 blur-2xl pointer-events-none"></div>
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
            <div className="flex items-start gap-space-md">
              <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-md flex-shrink-0">
                <Icon
                  name="psychology"
                  className="material-symbols-outlined text-[36px]"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-space-sm mb-1 flex-wrap">
                  <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    {page.entity?.name}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container text-on-surface-variant font-semibold">
                    {page.entityText(" Research Area ")}
                  </span>
                  <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-secondary font-medium">
                    {page.entityText(" Taxonomy ID: RA-0883 ")}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                  {page.entityText(
                    " Academic discipline focused on intelligent agents, machine learning, computational reasoning, and neural systems. Encompasses inductive statistical models, symbolic synthesis, and adaptive autonomous architectures. ",
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <button
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low text-primary font-label-md text-label-md hover:bg-surface-container transition-all shadow-sm"
                type="button"
                onClick={() => page.toggleInterest("artificial-intelligence")}
              >
                <Icon
                  name="check_circle"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                <span>{page.entityText("Added to My Interests")}</span>
              </button>
              <button
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all shadow-sm group"
                type="button"
                onClick={() => page.go("/recommendations")}
              >
                <Icon
                  name="auto_awesome"
                  className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim transition-transform group-hover:rotate-12"
                />
                <span>{page.entityText("View Recommendations")}</span>
              </button>
            </div>
          </div>
        </div>
        <Section1Section />
        <div className="bg-surface-container-lowest rounded-xl shadow-sm mb-space-lg px-space-md">
          <div
            id="area-tab-nav"
            className="flex items-center gap-space-lg overflow-x-auto"
          >
            <button
              data-tab-target="tab-overview"
              className="tab-button py-4 font-title-md text-title-md text-secondary relative whitespace-nowrap"
              type="button"
              onClick={() => page.setTab("tab-overview")}
              aria-pressed={page.tab === "tab-overview"}
              data-page-tab="true"
            >
              <span>{page.entityText("Overview")}</span>
              <span className="tab-indicator absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"></span>
            </button>
            <button
              data-tab-target="tab-scholars"
              className="tab-button py-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface relative whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("tab-scholars")}
              aria-pressed={page.tab === "tab-scholars"}
              data-page-tab="true"
            >
              <span>{page.entityText("Scholars")}</span>
              <span className="tab-indicator hidden absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"></span>
            </button>
            <button
              data-tab-target="tab-publications"
              className="tab-button py-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface relative whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("tab-publications")}
              aria-pressed={page.tab === "tab-publications"}
              data-page-tab="true"
            >
              <span>{page.entityText("Publications")}</span>
              <span className="tab-indicator hidden absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"></span>
            </button>
            <button
              data-tab-target="tab-universities"
              className="tab-button py-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface relative whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("tab-universities")}
              aria-pressed={page.tab === "tab-universities"}
              data-page-tab="true"
            >
              <span>{page.entityText("Universities")}</span>
              <span className="tab-indicator hidden absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"></span>
            </button>
            <button
              data-tab-target="tab-trends"
              className="tab-button py-4 font-title-md text-title-md text-on-surface-variant hover:text-on-surface relative whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("tab-trends")}
              aria-pressed={page.tab === "tab-trends"}
              data-page-tab="true"
            >
              <span>{page.entityText("Research Trends")}</span>
              <span className="tab-indicator hidden absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"></span>
            </button>
          </div>
        </div>
        <AboutArtificialIntelligenceSection />
      </div>
    </main>
  );
}
