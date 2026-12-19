import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function HamdardUniversitySection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm mb-space-lg">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
        <div className="flex items-start gap-space-lg min-w-0">
          <div className="w-20 h-20 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary shadow-sm flex-shrink-0">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[42px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-space-sm flex-wrap mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-primary-fixed-variant font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                {page.entityText(" Research Companion Dataset Profile ")}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm flex items-center gap-1">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-[14px] text-on-tertiary-container"
                />
                {page.entityText(" HEI Institutional Record ")}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary truncate leading-tight tracking-tight mb-1">
              {page.entity?.name}
            </h1>
            <div className="flex items-center gap-2 font-body-md text-body-md text-on-surface-variant mb-space-sm">
              <span className="font-medium text-on-surface">
                {page.entityText("Higher Education Institution (HEI)")}
              </span>
              <span className="text-outline-variant">
                {page.entityText("•")}
              </span>
              <span className="inline-flex items-center gap-1">
                <Icon
                  name="location_on"
                  className="material-symbols-outlined text-[16px] text-outline"
                />
                {page.entityText(" Pakistan ")}
              </span>
              <span className="text-outline-variant">
                {page.entityText("•")}
              </span>
              <span className="text-body-sm text-outline font-mono">
                {("ID: " + page.entity.id)}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
              {page.entityText(
                " Explore the available academic scholars, publications, research areas, and research activity associated with Hamdard University. ",
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap lg:flex-col sm:flex-row gap-space-sm flex-shrink-0 lg:min-w-[210px]">
          <button
            className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container shadow-sm transition-all"
            type="button"
            onClick={() => page.go("/researchers?" + new URLSearchParams({["university:" + page.entity.id]:"1"}))}
          >
            <Icon
              name="group"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View Scholars")}</span>
          </button>
          <button
            className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container font-title-md text-title-md shadow-sm transition-all"
            type="button"
            onClick={() => page.go("/publications?" + new URLSearchParams({["university:" + page.entity.id]:"1"}))}
          >
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View Publications")}</span>
          </button>
          <button
            className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container font-label-md text-label-md shadow-sm transition-all"
            type="button"
            onClick={() => page.go("/rankings/universities")}
          >
            <Icon
              name="insights"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View Rankings")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
