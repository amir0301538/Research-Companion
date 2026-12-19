import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ExploreUniversityResearchPerformanceSection() {
  const page = usePage();
  return (
    <section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <Icon
              name="tune"
              className="material-symbols-outlined text-secondary text-[22px]"
            />
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"Explore University Research Performance"}
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant pl-7">
            {
              " Choose a research area to discover institutions with relevant academic research activity and calculated influence. "
            }
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-md">
          <div className="flex flex-col min-w-[240px]">
            <label className="font-label-sm text-label-sm text-on-surface-variant mb-1 font-semibold uppercase tracking-wider">
              {"Research Area"}
            </label>
            <div className="relative">
              <select
                className="w-full h-11 pl-3.5 pr-10 rounded-lg bg-surface-container-low text-primary font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:outline-none appearance-none cursor-pointer"
                value={page.values["field-1"] ?? "ai"}
                onChange={(event) =>
                  page.setField("field-1", event.target.value)
                }
                aria-label="Field 1"
                name="field-1"
              >
                <option value="ai">{"Artificial Intelligence"}</option>
                <option value="ml">
                  {"Machine Learning & Neural Systems"}
                </option>
                <option value="nlp">{"Natural Language Processing"}</option>
                <option value="bme">{"Biomedical Informatics"}</option>
                <option value="cs">
                  {"Cybersecurity & Distributed Systems"}
                </option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined absolute right-3 top-3 text-outline pointer-events-none text-[20px]"
              />
            </div>
          </div>
          <div className="flex flex-col min-w-[130px]">
            <label className="font-label-sm text-label-sm text-on-surface-variant mb-1 font-semibold uppercase tracking-wider">
              {"Scope Limit"}
            </label>
            <div className="relative">
              <select
                className="w-full h-11 pl-3.5 pr-8 rounded-lg bg-surface-container-low text-primary font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:outline-none appearance-none cursor-pointer"
                value={page.values["field-2"] ?? "10"}
                onChange={(event) =>
                  page.setField("field-2", event.target.value)
                }
                aria-label="Field 2"
                name="field-2"
              >
                <option value="5">{"Top 5"}</option>
                <option value="10">{"Top 10"}</option>
                <option value="all">{"All Available"}</option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined absolute right-2.5 top-3 text-outline pointer-events-none text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-center gap-space-sm pt-5">
            <button
              className="h-11 px-5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary-container transition-colors shadow-sm flex items-center gap-2"
              type="button"
              onClick={() => page.go("/rankings/universities")}
            >
              <Icon
                name="search_insights"
                className="material-symbols-outlined text-[18px]"
              />
              {" View University Rankings "}
            </button>
            <button
              className="h-11 px-4 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-label-md hover:bg-surface-container hover:text-on-surface transition-colors"
              type="button"
              onClick={() => page.reset()}
            >
              {" Reset Filters "}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
