import Icon from "../../../components/common/Icon";

export default function AGrowingAcademicResearchDatasetSection() {
  return (
    <section
      id="dataset-coverage"
      className="w-full bg-surface-container-low py-16 my-space-xl scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed mb-space-sm font-label-sm text-label-sm">
            <span>{"VERIFIED CORPUS REPOSITORY"}</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-2">
            {"A Growing Academic Research Dataset"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Explore structured research information collected from publicly available Google Scholar profiles."
            }
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-space-lg">
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col items-center text-center hover:translate-y-[-2px] transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-space-md">
              <Icon
                name="account_balance"
                className="material-symbols-outlined text-[28px]"
              />
            </div>
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"4"}
            </span>
            <span className="font-title-md text-title-md text-on-surface mt-1">
              {"Universities"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {
                "Institutions actively benchmarked across core engineering and computing departments."
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col items-center text-center hover:translate-y-[-2px] transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-space-md">
              <Icon
                name="group"
                className="material-symbols-outlined text-[28px]"
              />
            </div>
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"4"}
            </span>
            <span className="font-title-md text-title-md text-on-surface mt-1">
              {"Scholar Profiles"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {
                "Comprehensive faculty citations, co-author webs, and persistent topic records."
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col items-center text-center hover:translate-y-[-2px] transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-space-md">
              <Icon
                name="article"
                className="material-symbols-outlined text-[28px]"
              />
            </div>
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"178"}
            </span>
            <span className="font-title-md text-title-md text-on-surface mt-1">
              {"Publications"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {
                "Peer-reviewed manuscripts, book chapters, and indexed conference contributions."
              }
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col items-center text-center hover:translate-y-[-2px] transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-space-md">
              <Icon
                name="hub"
                className="material-symbols-outlined text-[28px]"
              />
            </div>
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"10"}
            </span>
            <span className="font-title-md text-title-md text-on-surface mt-1">
              {"Research Areas"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {
                "Structured taxonomies from Robotics, Artificial Intelligence to Biomedical Systems."
              }
            </p>
          </div>
        </div>
        <div className="text-center">
          <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center justify-center gap-1.5">
            <Icon
              name="info"
              className="material-symbols-outlined text-[16px] text-secondary"
            />
            {
              "Statistics reflect the current Research Companion dataset and will expand as more academic information is collected."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
