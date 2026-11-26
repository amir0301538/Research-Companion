import ResearchScholarSection from "./components/ProfilePageResearchScholarSection";
import Section2Section from "./components/ProfilePageSection2Section";
import PersonalDetailsSection from "./components/ProfilePagePersonalDetailsSection";
import AccountSecurityCredentialsSection from "./components/ProfilePageAccountSecurityCredentialsSection";
import ResearchInterestsTelemetrySection from "./components/ProfilePageResearchInterestsTelemetrySection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function ProfilePage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col gap-space-lg w-full max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                <Link
                  to="/dashboard"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <Icon
                    name="dashboard"
                    className="material-symbols-outlined text-[16px]"
                  />
                  <span>{"Dashboard"}</span>
                </Link>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px]"
                />
                <span className="text-primary font-title-md text-title-md">
                  {"My Profile"}
                </span>
              </div>
              <div className="flex items-baseline gap-space-sm mt-1">
                <h1 className="font-headline-lg text-headline-lg text-primary">
                  {"My Profile"}
                </h1>
                <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed uppercase tracking-wider font-semibold">
                  {"Active Session"}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                {
                  " Manage your account credentials, security preferences, and tailored research telemetry within the scholar network. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm self-start sm:self-center shrink-0">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-label-md text-label-md transition-all shadow-sm"
              >
                <Icon
                  name="arrow_back"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Back to Dashboard"}</span>
              </Link>
            </div>
          </div>
          <ResearchScholarSection />
          <Section2Section />
          <div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant font-body-sm text-body-sm">
            <Icon
              name="info"
              className="material-symbols-outlined text-[18px] text-secondary shrink-0"
            />
            <span>
              {
                "Counts reflect personal saved resources inside your workspace and do not alter external peer-reviewed database records."
              }
            </span>
          </div>
          <div className="flex items-center gap-space-lg bg-surface-container-low px-space-md rounded-xl shadow-inner overflow-x-auto">
            <button
              data-target="panel-personal"
              className="tab-trigger active relative py-3 font-title-md text-title-md text-secondary border-b-2 border-secondary whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("panel-personal")}
              aria-pressed={page.tab === "panel-personal"}
              data-page-tab="true"
            >
              <span className="flex items-center gap-2">
                <Icon
                  name="badge"
                  className="material-symbols-outlined text-[18px]"
                />
                {" Personal Information "}
              </span>
            </button>
            <button
              data-target="panel-security"
              className="tab-trigger relative py-3 font-title-md text-title-md text-on-surface-variant hover:text-on-surface border-b-2 border-transparent whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("panel-security")}
              aria-pressed={page.tab === "panel-security"}
              data-page-tab="true"
            >
              <span className="flex items-center gap-2">
                <Icon
                  name="lock_reset"
                  className="material-symbols-outlined text-[18px]"
                />
                {" Security & Credentials "}
              </span>
            </button>
            <button
              data-target="panel-preferences"
              className="tab-trigger relative py-3 font-title-md text-title-md text-on-surface-variant hover:text-on-surface border-b-2 border-transparent whitespace-nowrap transition-colors"
              type="button"
              onClick={() => page.setTab("panel-preferences")}
              aria-pressed={page.tab === "panel-preferences"}
              data-page-tab="true"
            >
              <span className="flex items-center gap-2">
                <Icon
                  name="tune"
                  className="material-symbols-outlined text-[18px]"
                />
                {" Research Preferences "}
              </span>
            </button>
          </div>
          <PersonalDetailsSection />
          <AccountSecurityCredentialsSection />
          <ResearchInterestsTelemetrySection />
          <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {"Recent Workspace Telemetry"}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                  {
                    " Audit logs and personal synthesis sessions captured across your research terminals. "
                  }
                </p>
              </div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant">
                <Icon
                  name="sync"
                  className="material-symbols-outlined text-[16px]"
                />
                <span>{"Continuously synchronized"}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
              <div className="p-space-md rounded-lg bg-surface-container-low flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <Icon
                    name="manage_search"
                    className="material-symbols-outlined text-[18px]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-label-md text-label-md text-primary">
                    {"Query Vector Query"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {'"Generative graph transformers in drug discovery"'}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                    {"2 hours ago • Web Workspace"}
                  </div>
                </div>
              </div>
              <div className="p-space-md rounded-lg bg-surface-container-low flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <Icon
                    name="bookmarks"
                    className="material-symbols-outlined text-[18px]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-label-md text-label-md text-primary">
                    {"Collection Updated"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {'Created folder "Deep Reinforcement survey 2024"'}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                    {"Yesterday • Mobile Portal"}
                  </div>
                </div>
              </div>
              <div className="p-space-md rounded-lg bg-surface-container-low flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <Icon
                    name="key"
                    className="material-symbols-outlined text-[18px]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-label-md text-label-md text-primary">
                    {"Institutional SSO Sign In"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {"Session authorized via Hamdard Gateway"}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                    {"Oct 24, 09:14 AM • Campus Network"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
