import FilterScholarsSection from "./components/ResearchersPageFilterScholarsSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ResearchersPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary via-primary-container to-surface-container-highest p-space-lg text-on-primary shadow-md mb-space-lg">
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-secondary/15 blur-3xl pointer-events-none"></div>
          <div className="absolute right-32 -bottom-16 h-48 w-48 rounded-full bg-tertiary-fixed/10 blur-2xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-space-xs max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-container-highest/20 backdrop-blur-md text-on-primary text-label-sm font-label-sm uppercase tracking-wider">
                <Icon
                  name="hub"
                  className="material-symbols-outlined text-[15px] text-tertiary-fixed"
                />
                {" Faculty & Academic Index "}
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-primary tracking-tight">
                {"Discover Scholars"}
              </h1>
              <p className="font-body-md text-body-md text-on-primary-container">
                {
                  " Find academic researchers, explore their research interests, and understand their scholarly contributions across disciplines and verified institutions. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <button
                className="group flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md shadow-sm hover:brightness-110 active:scale-[0.99] transition-all"
                type="button"
                onClick={() =>
                  page.act("demo", {
                    label: "military_tech Influential Scholars",
                  })
                }
              >
                <Icon
                  name="military_tech"
                  className="material-symbols-outlined text-[20px] transition-transform group-hover:rotate-12"
                />
                <span>{"Influential Scholars"}</span>
              </button>
            </div>
          </div>
        </div>
        <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-lg">
          <div className="flex flex-col gap-space-sm">
            <div className="flex flex-col sm:flex-row items-center gap-space-sm">
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Icon
                    name="search"
                    className="material-symbols-outlined text-[22px]"
                  />
                </div>
                <input
                  id="scholar-search-input"
                  placeholder="Search by scholar name, lab, or co-author..."
                  type="text"
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-sm transition-all"
                  value={page.values["q"] ?? ""}
                  onChange={(event) => page.setField("q", event.target.value)}
                  name="q"
                />
                <button
                  aria-label="Close"
                  id="clear-search"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-outline hover:text-on-surface hidden"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[18px]"
                  />
                </button>
              </div>
              <button
                className="w-full sm:w-auto px-space-lg py-3 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm flex-shrink-0"
                type="button"
                onClick={() => page.act("search")}
              >
                <Icon
                  name="manage_search"
                  className="material-symbols-outlined text-[20px]"
                />
                <span>{"Search Scholars"}</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-space-xs text-on-surface-variant pt-1 px-1">
              <span className="font-body-sm text-body-sm flex items-center gap-1.5">
                <Icon
                  name="info"
                  className="material-symbols-outlined text-[16px] text-secondary"
                />
                {
                  " Search academic scholars by name or narrow your results using the multi-axis filters below. "
                }
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                {"Dataset Synchronized: 2024-Q3"}
              </span>
            </div>
          </div>
        </div>
        <FilterScholarsSection />
      </div>
    </main>
  );
}
