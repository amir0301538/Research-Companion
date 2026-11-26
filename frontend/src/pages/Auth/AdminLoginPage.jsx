import ManageAcademicResearchWithConfidenceSection from "./components/AdminLoginPageManageAcademicResearchWithConfidenceSection";
import AdministratorLoginSection from "./components/AdminLoginPageAdministratorLoginSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";

export default function AdminLoginPage() {
  return (
    <main className="w-full min-h-screen bg-surface">
      <div className="flex flex-col w-full">
        <div className="flex flex-col lg:flex-row w-full min-h-[calc(100vh)] antialiased select-none">
          <div className="w-full lg:w-[45%] bg-primary-container text-on-primary relative flex flex-col justify-between p-8 lg:p-12 overflow-hidden shadow-2xl">
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-secondary/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 right-0 w-80 h-80 bg-tertiary-fixed-dim/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-on-secondary shadow-md">
                  <Icon
                    name="menu_book"
                    className="material-symbols-outlined text-2xl"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline-sm text-headline-sm tracking-tight text-white">
                      {"Research Companion"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-on-tertiary-fixed-variant text-tertiary-fixed font-label-sm text-label-sm uppercase tracking-wider">
                      {" Admin Portal "}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-primary-container mt-0.5">
                    {"Scholarly Infrastructure & Intelligence Suite"}
                  </p>
                </div>
              </div>
            </div>
            <ManageAcademicResearchWithConfidenceSection />
            <div className="relative z-10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-on-primary-container font-label-sm text-label-sm">
              <div className="flex items-center gap-1.5">
                <Icon
                  name="lock"
                  className="material-symbols-outlined text-base text-tertiary-fixed"
                />
                <span>{"Authorized Administrators Only"}</span>
              </div>
              <span className="text-outline-variant">
                {"SSL 256-Bit Encrypted • Oracle DB Baseline"}
              </span>
            </div>
          </div>
          <div className="w-full lg:w-[55%] bg-surface flex flex-col justify-between p-6 sm:p-10 lg:p-14">
            <div className="flex items-center justify-between w-full">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-secondary font-label-md text-label-md transition-colors"
              >
                <Icon
                  name="arrow_back"
                  className="material-symbols-outlined text-sm"
                />
                <span>{"Back to Website"}</span>
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-1 text-secondary hover:text-on-secondary-fixed-variant font-label-md text-label-md font-medium transition-colors"
              >
                <span>{"Looking for scholar portal? Scholar Login"}</span>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-sm"
                />
              </Link>
            </div>
            <AdministratorLoginSection />
            <div className="w-full text-center max-w-lg mx-auto pt-6">
              <p className="font-body-sm text-body-sm text-outline leading-tight">
                {
                  " Protected by the Research Companion Enterprise Authentication Service. All login events, network IP addresses, and database mutations are immutably audited. "
                }
              </p>
              <p className="font-label-sm text-label-sm text-outline mt-1.5">
                {
                  " Need access credentials? Submit a request to your University Computing and Research Division head. "
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
