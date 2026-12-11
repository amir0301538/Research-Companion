import MetricRanking from "./components/MetricRanking";
import RecordedAreaSeries from "../../components/ui/RecordedAreaSeries";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import ComparisonPanel from "../../pages/Rankings/components/ComparisonPanel";
import { usePage } from "../../hooks/PageContext";

export default function UniversityRankingsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="space-y-space-xl pb-16">
          <section className="rc-page-banner flex flex-col md:flex-row md:items-start justify-between gap-space-md pt-2">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-space-sm text-secondary font-label-sm uppercase tracking-wider">
                <Icon
                  name="analytics"
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                />
                {" Institutional Performance Index "}
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
                {"University Research Performance"}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                {
                  " Compare higher education institutions according to research performance within selected academic disciplines. "
                }
              </p>
            </div>
            <div className="flex items-center flex-shrink-0 pt-1">
              <button
                id="open-methodology-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md hover:bg-surface-container-low hover:text-secondary transition-all shadow-sm"
                type="button"
                onClick={() =>
                  page.act("explain", {
                    label: "workspace_premium How Universities Are Ranked",
                  })
                }
              >
                <Icon
                  name="workspace_premium"
                  className="material-symbols-outlined text-[20px] text-secondary"
                />
                {" How Universities Are Ranked "}
              </button>
            </div>
          </section>
          <RecordedAreaSeries ranking />
          <MetricRanking type="universities" /><ComparisonPanel type="universities" />
        </div>
        <SourceDialog
          id="methodology-modal"
          title="University Ranking Methodology"
        >
          <div
            id="methodology-modal"
            className="bg-primary/40 backdrop-blur-xs items-center justify-center p-4"
          >
            <div className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-space-xl shadow-xl space-y-space-lg relative animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                    <Icon
                      name="verified"
                      className="material-symbols-outlined text-[18px]"
                    />
                    {" Institutional Algorithm Standards "}
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary">
                    {"University Ranking Methodology"}
                  </h3>
                </div>
                <button
                  aria-label="Close"
                  id="close-methodology-btn"
                  className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[20px]"
                  />
                </button>
              </div>
              <div className="space-y-4 font-body-md text-body-md text-on-surface-variant">
                <p>
                  {
                    " The Research Companion institutional performance evaluation algorithm operates strictly on domain-verified scholarly metrics to prevent cross-disciplinary bias: "
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                    <div className="flex items-center gap-2 font-title-md text-title-md text-primary">
                      <Icon
                        name="category"
                        className="material-symbols-outlined text-secondary text-[20px]"
                      />
                      {" Area-Attributed Corpus "}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " Only papers confirmed to reside within the classified ontology of the target area (e.g. Artificial Intelligence) contribute to an institution's publication tally. "
                      }
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                    <div className="flex items-center gap-2 font-title-md text-title-md text-primary">
                      <Icon
                        name="timeline"
                        className="material-symbols-outlined text-secondary text-[20px]"
                      />
                      {" Domain Citation Velocity "}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " Citation scores are extracted only from peer-reviewed literature within relevant subdomains, weighted by age and journal prestige factors. "
                      }
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                    <div className="flex items-center gap-2 font-title-md text-title-md text-primary">
                      <Icon
                        name="psychology"
                        className="material-symbols-outlined text-secondary text-[20px]"
                      />
                      {" Scholar Attribution "}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " Researchers must have confirmed institutional affiliation during the specific publication window, preventing historical metric distortion. "
                      }
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                    <div className="flex items-center gap-2 font-title-md text-title-md text-primary">
                      <Icon
                        name="balance"
                        className="material-symbols-outlined text-secondary text-[20px]"
                      />
                      {" Normalized Influence Index "}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " A balanced logarithmic scale avoids skew caused by single high-outlier survey publications, ensuring representative university ranking. "
                      }
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-surface-container text-on-primary-fixed-variant text-label-md">
                  <strong>{"Current Status:"}</strong>
                  {
                    " Area-specific classification and influence ranking are pending validation. "
                  }
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  id="confirm-methodology-btn"
                  className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm"
                  type="button"
                  onClick={() =>
                    page.act("demo", { label: "Understood & Close" })
                  }
                >
                  {" Understood & Close "}
                </button>
              </div>
            </div>
          </div>
        </SourceDialog>
      </div>
    </main>
  );
}
