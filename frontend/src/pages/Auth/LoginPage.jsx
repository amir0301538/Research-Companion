import YourNextResearchDiscoveryStartsHereSection from "./components/LoginPageYourNextResearchDiscoveryStartsHereSection";
import WelcomeBackSection from "./components/LoginPageWelcomeBackSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function LoginPage() {
  const page = usePage();
  return (
    <main className="w-full max-w-[1440px] mx-auto bg-surface">
      <div className="flex flex-col w-full">
        <div className="w-full min-h-[820px] rounded-xl overflow-hidden shadow-xl flex flex-col lg:flex-row bg-surface-container-lowest">
          <div className="w-full lg:w-[45%] bg-primary-container text-on-primary p-space-xl lg:p-margin-desktop flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-tertiary-fixed-dim/10 blur-2xl pointer-events-none"></div>
            <div className="relative z-10 flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-surface-container-lowest p-2 shadow-sm flex items-center justify-center">
                <img
                  alt="Research Companion Logo"
                  src="/favicon.svg"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-headline-sm text-headline-sm tracking-tight text-surface-container-lowest block">
                  {"Research Companion"}
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary-container">
                  {"Academic Discovery Network"}
                </span>
              </div>
            </div>
            <YourNextResearchDiscoveryStartsHereSection />
            <div className="relative z-10 pt-space-md border-t-0 space-y-space-sm w-full max-w-[420px] mx-auto lg:mx-0">
              <div className="flex items-center gap-space-sm">
                <div className="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shrink-0">
                  <Icon
                    name="check"
                    className="material-symbols-outlined text-[14px]"
                  />
                </div>
                <span className="font-body-md text-body-md text-surface-container-lowest font-medium">
                  {"Discover research areas and scholars"}
                </span>
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shrink-0">
                  <Icon
                    name="check"
                    className="material-symbols-outlined text-[14px]"
                  />
                </div>
                <span className="font-body-md text-body-md text-surface-container-lowest font-medium">
                  {"Explore academic publications & citations"}
                </span>
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shrink-0">
                  <Icon
                    name="check"
                    className="material-symbols-outlined text-[14px]"
                  />
                </div>
                <span className="font-body-md text-body-md text-surface-container-lowest font-medium">
                  {"Receive personalized research recommendations"}
                </span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[55%] bg-surface-container-lowest p-space-lg lg:p-margin-desktop flex flex-col justify-between">
            <div className="w-full flex items-center justify-between pb-space-lg">
              <Link
                to="/"
                className="inline-flex items-center gap-space-xs text-on-surface-variant hover:text-secondary font-label-md text-label-md transition-colors"
              >
                <Icon
                  name="arrow_back"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Back to Home"}</span>
              </Link>
              <div className="text-right">
                <span className="font-body-sm text-body-sm text-on-surface-variant mr-space-xs hidden sm:inline">
                  {"New to Research Companion?"}
                </span>
                <Link
                  to="/register"
                  className="font-label-md text-label-md text-secondary hover:text-on-secondary-fixed transition-colors underline-offset-4 hover:underline"
                >
                  {" Create Account "}
                </Link>
              </div>
            </div>
            <WelcomeBackSection />
            <div className="w-full text-center lg:text-left pt-space-lg flex flex-col sm:flex-row items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
              <span>
                {"© 2024 Research Companion Platform. All rights reserved."}
              </span>
              <div className="flex items-center gap-space-md mt-space-xs sm:mt-0">
                <button
                  type="button"
                  className="hover:text-on-surface transition-colors"
                  onClick={() => page.act("demo", { label: "Privacy Policy" })}
                >
                  {"Privacy Policy"}
                </button>
                <span>{"•"}</span>
                <button
                  type="button"
                  className="hover:text-on-surface transition-colors"
                  onClick={() =>
                    page.act("demo", { label: "Terms of Inquiry" })
                  }
                >
                  {"Terms of Inquiry"}
                </button>
                <span>{"•"}</span>
                <button
                  type="button"
                  className="hover:text-on-surface transition-colors"
                  onClick={() => page.act("demo", { label: "ORCID Sync" })}
                >
                  {"ORCID Sync"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
