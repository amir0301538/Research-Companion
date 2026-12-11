import YourSavedResearchInterestsSection from "./components/ResearchInterestsPageYourSavedResearchInterestsSection";
import DiscoverMoreResearchInterestsSection from "./components/ResearchInterestsPageDiscoverMoreResearchInterestsSection";
import TurnInterestsIntoRecommendationsSection from "./components/ResearchInterestsPageTurnInterestsIntoRecommendationsSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import InterestPicker from "../../components/forms/InterestPicker";
import { usePage } from "../../hooks/PageContext";

export default function ResearchInterestsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="rc-page-banner flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant mb-space-xs">
              <button
                type="button"
                className="hover:text-secondary transition-colors"
                onClick={() => page.go("/dashboard")}
              >
                {"Dashboard"}
              </button>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline"
              />
              <span>{"Personalization"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline"
              />
              <span className="font-semibold text-on-surface">
                {"My Research Interests"}
              </span>
            </div>
            <div className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm flex-shrink-0">
                <Icon
                  name="explore"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  {"My Research Interests"}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {
                    "Personalize your academic research journey by selecting the research areas that interest you."
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-space-sm flex-shrink-0">
            <Link
              to="/recommendations"
              className="inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md hover:bg-secondary/90 transition-all shadow-sm"
            >
              <Icon
                name="track_changes"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"Get Recommendations"}</span>
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl bg-surface-container-high/60 p-space-lg mb-space-lg shadow-sm">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <div className="flex items-start gap-space-md max-w-4xl">
              <div className="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon
                  name="auto_awesome"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-title-md text-title-md text-primary font-semibold">
                    {"Make Research Companion Relevant to You"}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest text-secondary font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {" Discovery Engine "}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {
                    "Your research interests help you find academic areas, scholars, publications, and university research opportunities relevant to your academic goals."
                  }
                </p>
                <div className="flex items-center gap-2 mt-1 text-on-surface-variant/90 font-body-sm text-body-sm bg-surface-container-lowest/80 px-3 py-1.5 rounded-lg max-w-fit">
                  <Icon
                    name="info"
                    className="material-symbols-outlined text-[16px] text-outline"
                  />
                  <span>
                    {
                      "Crucial distinction: Research interests are personal preferences for customizing your discovery and recommendations feed. They do not claim or represent verified academic expertise or authorship."
                    }
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-3 px-4 py-3 bg-surface-container-lowest rounded-xl shadow-sm flex-shrink-0">
              <div className="text-right">
                <div className="font-label-sm text-label-sm uppercase text-outline">
                  {"Research Interests"}
                </div>
                <div className="font-title-md text-title-md text-primary font-semibold">
                  {page.interests.length} selected
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                <Icon
                  name="tune"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-lg">
          <div className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase text-outline tracking-wider font-semibold">
                {"Selected Research Interests"}
              </span>
              <span className="font-headline-sm text-headline-sm text-primary mt-1">
                {page.savedInterests.length} saved areas
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 truncate max-w-[240px]">
                {"Saved to your account"}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center flex-shrink-0">
              <Icon
                name="bookmark"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
          </div>
          <div className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase text-outline tracking-wider font-semibold">
                {"Available Research Areas"}
              </span>
              <span className="font-headline-sm text-headline-sm text-primary mt-1">
                <Link to="/research-areas">Browse areas</Link>
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {"Search the research-area catalogue"}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center flex-shrink-0">
              <Icon
                name="layers"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
          </div>
          <div className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase text-outline tracking-wider font-semibold">
                {"Recommendation Status"}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-headline-sm text-headline-sm text-primary">
                  {"Area-based discovery"}
                </span>
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              </div>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {"Choose one of your areas for recommendations"}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center flex-shrink-0">
              <Icon
                name="target"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
          </div>
        </div>
        <YourSavedResearchInterestsSection />
        <DiscoverMoreResearchInterestsSection />
        <div className="sticky bottom-6 z-30 p-space-md bg-surface-container-lowest rounded-2xl shadow-xl mb-space-xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex items-center gap-space-sm">
                <span className="font-title-md text-title-md text-primary font-semibold">
                  {"Your Current Selection ("}
                  <span id="selected-counter">{page.interests.length}</span>
                  {" areas)"}
                </span>
                <button
                  className="font-label-sm text-label-sm text-outline hover:text-error hover:underline transition-colors"
                  type="button"
                  onClick={() => page.setDraftInterests([])}
                >
                  {"Clear All"}
                </button>
              </div>
              <InterestPicker chipsOnly />
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <button
                className="font-label-md text-label-md text-outline hover:text-primary transition-colors px-2 py-1"
                type="button"
                onClick={() => page.reset()}
              >
                {"Reset to Saved"}
              </button>
              <button
                className="px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-all font-title-md text-title-md"
                type="button"
                onClick={() => page.reset()}
              >
                {"Cancel Changes"}
              </button>
              <button
                className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary/90 transition-all font-title-md text-title-md shadow-sm"
                type="button"
                onClick={() => page.act("save-interests")}
                disabled={page.busy}
              >
                <Icon
                  name="check"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Save Interests"}</span>
              </button>
            </div>
          </div>
        </div>
        <TurnInterestsIntoRecommendationsSection />
      </div>
    </main>
  );
}
