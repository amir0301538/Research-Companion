import StartYourAcademicResearchJourneySection from "./components/RegisterPageStartYourAcademicResearchJourneySection";
import CreateYourAccountSection from "./components/RegisterPageCreateYourAccountSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <main className="w-full max-w-[1440px] mx-auto bg-surface">
      <div className="flex flex-col w-full">
        <div className="flex flex-col lg:flex-row w-full min-h-[920px] rounded-xl overflow-hidden shadow-xl bg-surface-container-lowest">
          <div className="w-full lg:w-[42%] bg-primary-container text-on-primary p-space-xl lg:p-margin-desktop flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-secondary-container opacity-10 blur-3xl pointer-events-none"></div>
            <div className="absolute left-8 top-1/3 w-64 h-64 rounded-full bg-tertiary-fixed opacity-5 blur-2xl pointer-events-none"></div>
            <div className="relative z-10 flex items-center gap-space-sm mb-space-xl">
              <img
                alt="Research Companion Logo"
                src="/favicon.svg"
                className="w-10 h-10 object-contain rounded-lg bg-surface-container-lowest p-1"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm tracking-tight text-surface-container-lowest font-bold">
                  {"Research Companion"}
                </span>
                <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">
                  {"Scholarly Workspace"}
                </span>
              </div>
            </div>
            <StartYourAcademicResearchJourneySection />
            <div className="relative z-10 pt-space-lg flex items-center justify-between">
              <div className="flex items-center gap-space-xs text-primary-fixed-dim font-label-md text-label-md">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[16px] text-tertiary-fixed"
                />
                <span>{"Designed for novice research scholars"}</span>
              </div>
              <span className="font-label-sm text-label-sm text-on-primary-container tracking-wider uppercase">
                {"Academic Tier"}
              </span>
            </div>
          </div>
          <div className="w-full lg:w-[58%] bg-surface-container-lowest p-space-lg lg:p-margin-desktop flex flex-col justify-between">
            <div className="w-full flex items-center justify-between pb-space-lg">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-outline hover:text-primary transition-colors"
              >
                <Icon
                  name="arrow_back"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Back to Home"}</span>
              </Link>
              <div className="font-body-sm text-body-sm text-outline">
                {" Already have an account? "}
                <Link
                  to="/login"
                  className="text-secondary font-semibold hover:underline ml-1"
                >
                  {"Log In"}
                </Link>
              </div>
            </div>
            <CreateYourAccountSection />
            <div className="w-full flex flex-wrap items-center justify-between text-outline font-label-sm text-label-sm pt-space-lg border-t-0">
              <div className="flex items-center gap-space-xs">
                <Icon
                  name="verified_user"
                  className="material-symbols-outlined text-[16px] text-tertiary-container"
                />
                <span>{"FERPA & Academic Data Compliant"}</span>
              </div>
              <div className="flex items-center gap-space-md">
                <span>{"SSL 256-bit Encryption"}</span>
                <span>{"© 2025 Research Companion Inc."}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
