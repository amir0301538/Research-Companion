import { usePage } from "../../../hooks/PageContext";
import Icon from "../../../components/common/Icon";

export default function LeadingUniversitiesInArtificialIntelligenceSection() {
  const page = usePage();
  return (
    <section className="space-y-space-md">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold tracking-wider">
            {"Top Tier Cohort"}
          </span>
          <h2 className="font-headline-md text-headline-md text-primary tracking-tight">
            {"Leading Universities in " +
              (page.areaName(page.values.area || "artificial-intelligence") ||
                "the selected research area")}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Explore institutions with strong calculated research performance in the selected field."
            }
          </p>
        </div>
        <span className="font-label-sm text-label-sm text-outline-variant px-3 py-1 rounded-full bg-surface-container self-start md:self-auto">
          {" 3 Placement Slots Reserved "}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden hover:shadow-md transition-all">
          <div className="absolute -right-4 -top-6 text-surface-container font-headline-xl text-[110px] font-bold select-none pointer-events-none opacity-40">
            {" 01 "}
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[28px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                {" Rank #1 Pending "}
              </span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Rank Position #1"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 leading-relaxed">
              {
                " University ranking will populate once publication area-attribution and the approved institutional algorithm execute. "
              }
            </p>
            <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-surface-container-low mb-4">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Relevant Scholars"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Pubs"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"0"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Citations"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Influence Score"}
                </span>
                <span className="font-label-md text-label-md text-outline font-semibold">
                  {"Pending"}
                </span>
              </div>
            </div>
          </div>
          <div className="pt-2 text-[11px] font-body-sm text-outline-variant">
            {
              " Hamdard, Riphah, NUST, and Air University are not artificially ranked until domain classification concludes. "
            }
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden hover:shadow-md transition-all">
          <div className="absolute -right-4 -top-6 text-surface-container font-headline-xl text-[110px] font-bold select-none pointer-events-none opacity-40">
            {" 02 "}
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[28px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                {" Rank #2 Pending "}
              </span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Rank Position #2"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 leading-relaxed">
              {
                " University ranking will populate once publication area-attribution and the approved institutional algorithm execute. "
              }
            </p>
            <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-surface-container-low mb-4">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Relevant Scholars"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Pubs"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"0"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Citations"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Influence Score"}
                </span>
                <span className="font-label-md text-label-md text-outline font-semibold">
                  {"Pending"}
                </span>
              </div>
            </div>
          </div>
          <div className="pt-2 text-[11px] font-body-sm text-outline-variant">
            {
              " Hamdard, Riphah, NUST, and Air University are not artificially ranked until domain classification concludes. "
            }
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden hover:shadow-md transition-all">
          <div className="absolute -right-4 -top-6 text-surface-container font-headline-xl text-[110px] font-bold select-none pointer-events-none opacity-40">
            {" 03 "}
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[28px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                {" Rank #3 Pending "}
              </span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Rank Position #3"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 leading-relaxed">
              {
                " University ranking will populate once publication area-attribution and the approved institutional algorithm execute. "
              }
            </p>
            <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-surface-container-low mb-4">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Relevant Scholars"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Pubs"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"0"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Area Citations"}
                </span>
                <span className="font-title-md text-title-md text-outline font-semibold">
                  {"-"}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  {"Influence Score"}
                </span>
                <span className="font-label-md text-label-md text-outline font-semibold">
                  {"Pending"}
                </span>
              </div>
            </div>
          </div>
          <div className="pt-2 text-[11px] font-body-sm text-outline-variant">
            {
              " Hamdard, Riphah, NUST, and Air University are not artificially ranked until domain classification concludes. "
            }
          </div>
        </div>
      </div>
    </section>
  );
}
