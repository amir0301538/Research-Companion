import WhatAreYouInterestedInResearchingSection from "./components/OnboardingPageWhatAreYouInterestedInResearchingSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";
import { useCrystalTheme } from "../../components/common/CrystalUI";
import "../../styles/screens/research_interest_onboarding.css";

export default function OnboardingPage() {
  const page = usePage();
  const { brandSrc } = useCrystalTheme();
  return (
    <main className="rc-onboard">
      <header className="rc-onboard-header">
        <img src={brandSrc} alt="Research Companion" className="rc-onboard-logo" />
        <div className="rc-onboard-progress" aria-label="Step 2 of 2: research interests">
          <span><i><Icon name="check" /></i>Account created</span>
          <b aria-hidden="true" />
          <span className="rc-onboard-current"><i>2</i>Research interests</span>
        </div>
        <button className="rc-onboard-skip" type="button" disabled={page.busy} onClick={() => page.go("/")}>
          Skip for now <Icon name="arrow_forward" />
        </button>
      </header>
      <WhatAreYouInterestedInResearchingSection />
    </main>
  );
}
