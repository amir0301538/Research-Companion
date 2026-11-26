import WhatAreYouInterestedInResearchingSection from "./components/OnboardingPageWhatAreYouInterestedInResearchingSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function OnboardingPage() {
  const page = usePage();
  return (
    <main className="w-full max-w-[1440px] mx-auto bg-surface">
      <div className="flex flex-col w-full">
        <header className="w-full bg-surface-container-lowest shadow-sm">
          <div className="max-w-[1120px] mx-auto px-margin py-space-md flex items-center justify-between">
            <div className="flex items-center gap-space-sm">
              <img
                alt="Research Companion Logo"
                src="/favicon.svg"
                className="w-10 h-10 object-contain rounded-lg shadow-sm"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary tracking-tight">
                  {"Research Companion"}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {"Scholar Onboarding"}
                </span>
              </div>
            </div>
            <button
              className="group flex items-center gap-space-xs text-on-surface-variant hover:text-secondary font-label-md text-label-md transition-colors px-space-sm py-1.5 rounded-lg hover:bg-surface-container-low"
              type="button"
              onClick={() => page.go("/dashboard")}
            >
              <span>{"Skip for Now"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform"
              />
            </button>
          </div>
        </header>
        <WhatAreYouInterestedInResearchingSection />
      </div>
    </main>
  );
}
