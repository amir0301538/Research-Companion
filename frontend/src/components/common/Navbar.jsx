import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 max-w-[1440px] mx-auto px-4 md:px-6 xl:px-margin-desktop flex items-center gap-3 xl:gap-5">
        <a
          href="#overview"
          aria-label="Research Companion home"
          className="flex items-center gap-space-sm shrink-0 whitespace-nowrap"
        >
          <img
            alt="Research Companion Logo"
            src="/book-logo.svg"
            className="h-8 w-8 object-contain"
          />
          <Icon
            name="menu_book"
            className="material-symbols-outlined text-secondary text-[28px]"
            hidden
          />
          <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold">
            {"Research Companion"}
          </span>
        </a>
        <span className="landing-portal h-4 w-px bg-outline-variant hidden xl:block"></span>
        <span className="landing-portal font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider hidden xl:inline-block whitespace-nowrap">
          {"Academic Portal"}
        </span>
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-0.5 xl:gap-1 ml-auto whitespace-nowrap"
        >
          <a
            href="#overview"
            className="px-2 xl:px-3 py-2 rounded-lg font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            {"Overview"}
          </a>
          <a
            href="#how-it-works"
            className="px-2 xl:px-3 py-2 rounded-lg font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            {"Methodology"}
          </a>
          <a
            href="#dataset-coverage"
            className="px-2 xl:px-3 py-2 rounded-lg font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            {"Corpus Discovery"}
          </a>
          <a
            href="#about"
            className="px-2 xl:px-3 py-2 rounded-lg font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            {"Scholarly Network"}
          </a>
        </nav>
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <Link
            to="/login"
            className="h-9 px-3 inline-flex items-center justify-center rounded-lg border border-secondary/30 bg-surface-container-lowest text-secondary font-label-md text-label-md font-semibold hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary transition-colors whitespace-nowrap"
          >
            {"Log In"}
          </Link>
          <Link
            to="/register"
            className="h-9 px-3 inline-flex items-center justify-center rounded-lg bg-secondary text-on-secondary font-label-md text-label-md font-semibold shadow-sm hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors whitespace-nowrap"
          >
            {"Sign Up"}
          </Link>
        </div>
        <details className="relative xl:hidden ml-auto group">
          <summary
            aria-label="Open navigation menu"
            className="list-none cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg text-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <Icon name="menu" className="material-symbols-outlined" />
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full mt-2 w-64 max-w-[calc(100vw-2rem)] p-3 rounded-xl bg-surface-container-lowest shadow-xl border border-outline-variant/40 flex flex-col gap-1"
          >
            <a
              href="#overview"
              className="px-3 py-2 rounded-lg hover:bg-surface-container"
            >
              {"Overview"}
            </a>
            <a
              href="#how-it-works"
              className="px-3 py-2 rounded-lg hover:bg-surface-container"
            >
              {"Methodology"}
            </a>
            <a
              href="#dataset-coverage"
              className="px-3 py-2 rounded-lg hover:bg-surface-container"
            >
              {"Corpus Discovery"}
            </a>
            <a
              href="#about"
              className="px-3 py-2 rounded-lg hover:bg-surface-container"
            >
              {"Scholarly Network"}
            </a>
            <div className="border-t border-outline-variant/40 my-1"></div>
            <Link
              to="/login"
              className="px-3 py-2 rounded-lg text-secondary font-semibold hover:bg-surface-container"
            >
              {"Log In"}
            </Link>
            <Link
              to="/register"
              className="px-3 py-2 rounded-lg bg-secondary text-on-secondary font-semibold"
            >
              {"Sign Up"}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
