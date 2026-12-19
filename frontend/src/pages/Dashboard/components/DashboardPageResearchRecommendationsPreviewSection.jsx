import Icon from "../../../components/common/Icon";

export default function ResearchRecommendationsPreviewSection() {
  return (
    <section className="flex flex-col gap-space-md">
      <div>
        <h2 className="font-headline-sm text-headline-sm text-primary">
          {"Research Recommendations Preview"}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {"Intelligent matchmaking calibrated to your selected taxonomy."}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary mb-space-sm">
              <Icon
                name="badge"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Recommended Scholars"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                " Potential collaborators with high citation velocity in your research domains. "
              }
            </p>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container-low text-center">
            <p className="font-body-sm text-body-sm text-outline leading-relaxed">
              {
                " Choose a research area to explore available recommendations once recommendation analysis is configured. "
              }
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary mb-space-sm">
              <Icon
                name="library_books"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Recommended Publications"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                " Seminal peer-reviewed articles matching your tracked keywords and methodology focus. "
              }
            </p>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container-low text-center">
            <p className="font-body-sm text-body-sm text-outline leading-relaxed">
              {
                " Choose a research area to explore available recommendations once recommendation analysis is configured. "
              }
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary mb-space-sm">
              <Icon
                name="domain"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Recommended Universities"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                " Institutions housing active laboratories, research grants, and high h-index chairs. "
              }
            </p>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container-low text-center">
            <p className="font-body-sm text-body-sm text-outline leading-relaxed">
              {
                " Choose a research area to explore available recommendations once recommendation analysis is configured. "
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
