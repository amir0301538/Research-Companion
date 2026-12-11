import {LiquidFeedback} from "../../components/common/CrystalUI";
import ResearchToolBanner from "../../components/common/ResearchToolBanner";
import ProvisionalRecommendations from "./components/ProvisionalRecommendations";
import Icon from "../../components/common/Icon";
import Modal from "../../components/ui/Modal";
import { usePage } from "../../hooks/PageContext";

export default function RecommendationsPage() {
  const page = usePage();
  return (
    <main className="rc-tool-page flex-1 bg-background w-full">
      <div className="flex flex-col w-full">
        <ResearchToolBanner icon="target" label="Personalized discovery" title="Research Recommendations" description="Discover relevant scholars, publications, and universities to support your academic research journey.">
            <button
              id="btn-how-it-works"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-low shadow-sm transition-all font-title-md text-title-md"
              type="button"
              onClick={() => page.openDialog("recommendation-methodology")}
            >
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <span>{"How Recommendations Work"}</span>
            </button>
            <button type="button" className="flex items-center gap-2 rounded-lg" onClick={() => page.go("/dashboard")}><Icon name="dashboard"/><span>Research Dashboard</span></button>
        </ResearchToolBanner>
        <div className="rc-page-banner rc-secondary-banner relative overflow-hidden rounded-xl p-space-lg mb-space-lg shadow-sm">
          <div className="absolute right-0 top-0 -mt-6 -mr-6 w-56 h-56 rounded-full bg-secondary/5 blur-2xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-space-sm">
                <h2 className="font-headline-sm text-headline-sm text-primary tracking-tight">
                  {"Find the Right Resources for Your Research"}
                </h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                  <Icon
                    name="auto_awesome"
                    className="material-symbols-outlined text-[14px]"
                  />
                  {" Research-Area-Based Recommendations "}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface">
                {
                  " Choose a research area to explore relevant academic scholars, research publications, and universities with recorded links to that area. "
                }
              </p>
              <div className="flex items-center gap-2 text-on-tertiary-container font-label-md text-label-md">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>
                  {
                    "Each result includes the recorded reason it appears."
                  }
                </span>
              </div>
            </div>

          </div>
        </div>
        <ProvisionalRecommendations />
<LiquidFeedback/>
        {page.dialog === "recommendation-methodology" && <Modal title="How recommendations work" onClose={page.closeDialog}><p>Choose a research area to see linked scholars, publications, and universities. Results are ordered by name. Publications appear when the dataset has an explicit area assignment.</p></Modal>}
      </div>
    </main>
  );
}
