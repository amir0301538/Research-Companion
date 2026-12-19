import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function ResearchDashboardSection() {
  return (
    <header className="flex flex-col gap-space-lg">
      <div className="rc-page-banner">
        <div className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm mb-2">
          <Icon
            name="insights"
            className="material-symbols-outlined text-[14px]"
          />
          <span>{"ACADEMIC INTELLIGENCE ENGINE"}</span>
        </div>
        <h1 className="font-headline-lg text-headline-lg text-primary-container tracking-tight">
          {"Research Dashboard"}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-1">
          {
            " Explore academic research, discover relevant scholars, and find opportunities that match your research interests. "
          }
        </p>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-lg shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
          <div className="max-w-2xl">
            <div className="flex items-center gap-space-sm mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                {"Personalized Workbench"}
              </span>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-primary mb-2">
              {"Welcome back, Research Scholar!"}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Your academic research journey starts with discovering the right research area. Synthesize frontier datasets, track author velocity, and align with active academic clusters. "
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-md mt-space-lg">
              <Link
                to="/research-areas"
                className="inline-flex items-center gap-space-xs px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary transition-colors"
              >
                <span>{"Explore Research Areas"}</span>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-[18px]"
                />
              </Link>
              <Link
                to="/recommendations"
                className="inline-flex items-center gap-space-xs px-5 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md shadow-sm hover:bg-surface-container transition-colors"
              >
                <Icon
                  name="auto_awesome"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                <span>{"View Recommendations"}</span>
              </Link>
            </div>
          </div>
          <div className="hidden lg:flex items-center justify-center flex-shrink-0 w-64 h-40 relative">
            <svg
              fill="none"
              viewBox="0 0 240 140"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-secondary/30"
            >
              <path
                d="M40 70 L110 30 L180 60 L210 110 L120 120 L40 70 Z"
                stroke="currentColor"
                strokeDasharray="3 3"
                strokeWidth="1.5"
              ></path>
              <path
                d="M110 30 L120 120"
                stroke="currentColor"
                strokeWidth="1.5"
              ></path>
              <path
                d="M40 70 L180 60"
                stroke="currentColor"
                strokeWidth="1.5"
              ></path>
              <circle
                cx="40"
                cy="70"
                r="14"
                stroke="currentColor"
                strokeWidth="2"
                className="fill-surface-container-high text-primary"
              ></circle>
              <circle
                cx="110"
                cy="30"
                r="18"
                className="fill-primary-container text-primary-container"
              ></circle>
              <circle
                cx="180"
                cy="60"
                r="12"
                className="fill-secondary text-secondary"
              ></circle>
              <circle
                cx="210"
                cy="110"
                r="15"
                stroke="currentColor"
                strokeWidth="2"
                className="fill-surface-container-high text-secondary"
              ></circle>
              <circle
                cx="120"
                cy="120"
                r="10"
                className="fill-on-tertiary-container"
              ></circle>
              <text
                fill="#ffffff"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
                x="110"
                y="34"
              >
                {"AI"}
              </text>
              <text
                fill="#000a24"
                fontSize="9"
                textAnchor="middle"
                x="40"
                y="73"
              >
                {"DS"}
              </text>
              <text
                fill="#ffffff"
                fontSize="9"
                textAnchor="middle"
                x="180"
                y="64"
              >
                {"ROB"}
              </text>
              <text
                fill="#0051d5"
                fontSize="8"
                textAnchor="middle"
                x="210"
                y="113"
              >
                {"CS"}
              </text>
            </svg>
          </div>
        </div>
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
      </div>
    </header>
  );
}
