import { usePage } from "../../../hooks/PageContext";
import Icon from "../../../components/common/Icon";

export default function LeadingScholarsInArtificialIntelligenceSection() {
  const page = usePage();
  return (
    <section className="mb-space-xl">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-space-md">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary">
            {"Leading Scholars in " +
              (page.areaName(page.values.area || "artificial-intelligence") ||
                "the selected research area")}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              " Discover the highest-ranked researchers within the selected academic field. "
            }
          </p>
        </div>
        <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
          <Icon
            name="verified"
            className="material-symbols-outlined text-[16px] text-outline"
          />
          <span>{"Triple-verification protocol active"}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-secondary-fixed text-primary flex items-center justify-center font-title-md text-title-md font-bold">
                {"#1"}
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Rank #1 Slot"}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface-variant font-medium">
              {"Rank Pending"}
            </span>
          </div>
          <div className="my-space-md flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-outline mb-space-sm">
              <Icon
                name="hourglass_empty"
                className="material-symbols-outlined text-[32px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Scholar Details Reserved"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[240px]">
              {
                " Scholar details will appear here once area ranking pipeline executes against verified publications. "
              }
            </p>
          </div>
          <div className="pt-space-md bg-surface-container-low/60 -mx-space-lg -mb-space-lg px-space-lg pb-space-md flex flex-col gap-2">
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Domain Influence Score"}
              </span>
              <span className="font-semibold text-on-surface">
                {"Not calculated"}
              </span>
            </div>
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Pipeline State"}
              </span>
              <span className="font-label-sm text-label-sm text-error font-medium">
                {"Awaiting Classification"}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-surface-container-highest text-primary flex items-center justify-center font-title-md text-title-md font-bold">
                {"#2"}
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Rank #2 Slot"}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface-variant font-medium">
              {"Rank Pending"}
            </span>
          </div>
          <div className="my-space-md flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-outline mb-space-sm">
              <Icon
                name="hourglass_empty"
                className="material-symbols-outlined text-[32px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Scholar Details Reserved"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[240px]">
              {
                " Scholar details will appear here once area ranking pipeline executes against verified publications. "
              }
            </p>
          </div>
          <div className="pt-space-md bg-surface-container-low/60 -mx-space-lg -mb-space-lg px-space-lg pb-space-md flex flex-col gap-2">
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Domain Influence Score"}
              </span>
              <span className="font-semibold text-on-surface">
                {"Not calculated"}
              </span>
            </div>
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Pipeline State"}
              </span>
              <span className="font-label-sm text-label-sm text-error font-medium">
                {"Awaiting Classification"}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-surface-container-highest text-primary flex items-center justify-center font-title-md text-title-md font-bold">
                {"#3"}
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Rank #3 Slot"}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface-variant font-medium">
              {"Rank Pending"}
            </span>
          </div>
          <div className="my-space-md flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-outline mb-space-sm">
              <Icon
                name="hourglass_empty"
                className="material-symbols-outlined text-[32px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Scholar Details Reserved"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[240px]">
              {
                " Scholar details will appear here once area ranking pipeline executes against verified publications. "
              }
            </p>
          </div>
          <div className="pt-space-md bg-surface-container-low/60 -mx-space-lg -mb-space-lg px-space-lg pb-space-md flex flex-col gap-2">
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Domain Influence Score"}
              </span>
              <span className="font-semibold text-on-surface">
                {"Not calculated"}
              </span>
            </div>
            <div className="flex justify-between items-center font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {"Pipeline State"}
              </span>
              <span className="font-label-sm text-label-sm text-error font-medium">
                {"Awaiting Classification"}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-space-md p-space-sm bg-surface-container-low rounded-lg flex items-center gap-space-sm text-on-surface-variant">
        <Icon
          name="info"
          className="material-symbols-outlined text-[18px] text-secondary"
        />
        <p className="font-body-sm text-body-sm">
          <strong className="font-semibold text-on-surface">
            {"Integrity Notice:"}
          </strong>
          {
            " Ranking results pending. Research Companion does not fabricate leaderboards without verified area-specific citation and publication classification. "
          }
        </p>
      </div>
    </section>
  );
}
