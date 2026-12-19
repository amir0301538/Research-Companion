import Section1Section from "./components/ResearchAreasPageSection1Section";
import Section2Section from "./components/ResearchAreasPageSection2Section";
import Icon from "../../components/common/Icon";
import CatalogCollection from "../../components/cards/CatalogCollection";
import { usePage } from "../../hooks/PageContext";

export default function ResearchAreasPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="relative w-full">
          <div className="absolute -top-12 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none -z-10"></div>
          <div className="absolute top-48 right-10 w-80 h-80 rounded-full bg-tertiary-fixed/20 blur-3xl pointer-events-none -z-10"></div>
        </div>
        <div className="rc-page-banner flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div className="max-w-3xl space-y-1">
            <div className="flex items-center gap-space-xs text-secondary font-label-sm uppercase tracking-widest font-semibold">
              <Icon
                name="travel_explore"
                className="material-symbols-outlined text-[16px]"
              />
              <span>{"Taxonomy & Knowledge Discovery"}</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              {" Explore Research Areas "}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {
                " Discover academic disciplines, explore global research communities, and pinpoint foundational fields tailored to your investigative hypotheses. "
              }
            </p>
          </div>
          <div className="flex items-center gap-space-sm flex-shrink-0">
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-lowest text-primary shadow-sm hover:shadow-md hover:bg-surface-container-low transition-all font-title-md text-title-md"
              type="button"
              onClick={() => page.go("/interests")}
            >
              <Icon
                name="sell"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
              <span>{"My Research Interests"}</span>
              <span className="ml-1 px-1.5 py-0.5 rounded-md bg-secondary/10 text-secondary font-label-sm text-label-sm font-semibold">
                {page.savedInterests.length}
              </span>
            </button>
          </div>
        </div>
        <Section1Section />
        <Section2Section />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm mb-space-md">
          <div className="flex items-center gap-space-sm">
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"Available Research Areas"}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-primary-container font-label-sm text-label-sm font-semibold">
              {"Research-area catalogue"}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant">
            <span>{"Order:"}</span>
            <span className="font-semibold text-primary">{"Name A–Z"}</span>
          </div>
        </div>
        <div className="mb-space-lg px-4 py-2.5 rounded-xl bg-surface-container-low flex items-center gap-2.5 text-on-surface-variant">
          <Icon
            name="info"
            className="material-symbols-outlined text-secondary text-[20px]"
          />
          <span className="font-body-sm text-body-sm">
            <strong className="font-medium text-primary">
              {"Current research taxonomy:"}
            </strong>
            {
              " Scholar counts reflect declared associations. Publication counts reflect saved research-area assignments. "
            }
          </span>
        </div>
        <CatalogCollection
          type="researchAreas"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-space-xl"
        />
        <div className="relative overflow-hidden rounded-xl bg-primary-container text-on-primary p-space-lg mb-space-xl shadow-md">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-secondary/20 blur-2xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <div className="flex items-start gap-space-md max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-surface-container-lowest/10 backdrop-blur-md flex items-center justify-center text-tertiary-fixed flex-shrink-0">
                <Icon
                  name="lightbulb"
                  className="material-symbols-outlined text-[28px]"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-headline-sm text-headline-sm text-on-secondary-container">
                  {"Not sure where to begin?"}
                </h4>
                <p className="font-body-md text-body-md text-on-primary-container">
                  {
                    " Start by exploring an academic area that interests you. You can discover associated scholars, research publications, and available research analytics before deciding your research direction. "
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <button
                className="px-5 py-2.5 rounded-xl bg-secondary text-on-secondary font-title-md text-title-md hover:bg-secondary-container transition-colors shadow-sm flex items-center gap-2"
                type="button"
                onClick={() => page.go("/researchers")}
              >
                <Icon
                  name="person_search"
                  className="material-symbols-outlined text-[20px]"
                />
                <span>{"Browse Scholars"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
