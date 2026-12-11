import Icon from "../../../components/common/Icon";

export default function YourResearchJourneyInFourSimpleStepsSection() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-surface-container-low py-24 my-space-xl"
    >
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
            {"Structured Workflow"}
          </span>
          <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight mt-1 mb-2">
            {"Your Research Journey in Four Simple Steps"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Navigate complex bibliographic data with a step-by-step methodology built for clarity."
            }
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter relative mb-16">
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm relative flex flex-col">
            <div className="flex items-center justify-between mb-space-md">
              <span className="w-10 h-10 rounded-xl bg-primary text-on-primary font-title-md text-title-md flex items-center justify-center font-bold">
                {"01"}
              </span>
              <Icon
                name="travel_explore"
                className="material-symbols-outlined text-outline text-[24px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary font-semibold mb-2">
              {"Choose a Research Area"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              {
                " Browse through organized academic disciplines or search specific domains to anchor your intellectual inquiry. "
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm relative flex flex-col">
            <div className="flex items-center justify-between mb-space-md">
              <span className="w-10 h-10 rounded-xl bg-secondary text-on-secondary font-title-md text-title-md flex items-center justify-center font-bold">
                {"02"}
              </span>
              <Icon
                name="manage_search"
                className="material-symbols-outlined text-outline text-[24px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary font-semibold mb-2">
              {"Discover Scholars & Publications"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              {
                " Access curated faculty lists, verified Google Scholar metrics, and seminal papers driving the field forward. "
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm relative flex flex-col">
            <div className="flex items-center justify-between mb-space-md">
              <span className="w-10 h-10 rounded-xl bg-primary-container text-on-primary font-title-md text-title-md flex items-center justify-center font-bold">
                {"03"}
              </span>
              <Icon
                name="analytics"
                className="material-symbols-outlined text-outline text-[24px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary font-semibold mb-2">
              {"Understand Research Performance"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              {
                " Examine citation indices, university comparative standing, and authorship volume without statistical clutter. "
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm relative flex flex-col">
            <div className="flex items-center justify-between mb-space-md">
              <span className="w-10 h-10 rounded-xl bg-tertiary-container text-on-tertiary-container font-title-md text-title-md flex items-center justify-center font-bold">
                {"04"}
              </span>
              <Icon
                name="recommend"
                className="material-symbols-outlined text-outline text-[24px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary font-semibold mb-2">
              {"Receive Relevant Recommendations"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              {
                " Gain intelligent suggestions on potential faculty mentors, aligned universities, and adjacent literature paths. "
              }
            </p>
          </div>
        </div>
        <div className="text-center">
          <a
            href="#search-preview"
            className="inline-flex items-center gap-space-sm px-8 py-3.5 rounded-xl bg-secondary text-on-secondary font-title-md text-title-md hover:bg-secondary/90 transition-all shadow-md"
          >
            <span>{"Start Your Research Journey"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[18px]"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
