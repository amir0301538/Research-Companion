import Icon from "../../../components/common/Icon";

export default function ManageAcademicResearchWithConfidenceSection() {
  return (
    <div className="relative z-10 my-8 space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-primary-fixed text-label-sm font-label-sm mb-4">
          <Icon
            name="verified_user"
            className="material-symbols-outlined text-sm text-tertiary-fixed"
          />
          <span>{"RESTRICTED ACCESS • SYSTEM TIER 0"}</span>
        </div>
        <h1 className="font-headline-lg text-headline-lg font-bold text-white tracking-tight leading-tight">
          {" Manage Academic Research with Confidence. "}
        </h1>
        <p className="font-body-md text-body-md text-on-primary-container mt-3 leading-relaxed">
          {
            " Monitor institutional research data, maintain authoritative scholar records, validate ingested literature citations, and supervise classification algorithms. "
          }
        </p>
      </div>
      <div className="p-5 rounded-xl bg-white/5 backdrop-blur-md shadow-inner space-y-4">
        <div className="flex items-center justify-between text-label-sm font-label-sm text-on-primary-container pb-2">
          <span className="flex items-center gap-1.5 text-tertiary-fixed">
            <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-ping"></span>
            {" ORACLE CLUSTER STATE: SYNCHRONIZED "}
          </span>
          <span>{"NODE SEC_AUTH_04"}</span>
        </div>
        <svg
          fill="none"
          viewBox="0 0 460 144"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-36"
        >
          <path
            d="M 90 72 L 180 72"
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeOpacity="0.25"
            strokeWidth="2"
            className="text-secondary-fixed"
          ></path>
          <path
            d="M 260 72 L 350 36"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="2"
            className="text-tertiary-fixed"
          ></path>
          <path
            d="M 260 72 L 350 108"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="2"
            className="text-secondary-fixed"
          ></path>
          <g transform="translate(10, 36)">
            <rect fill="#1e2d4d" height="72" rx="8" width="80"></rect>
            <text
              fill="#d9e2ff"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="40"
              y="28"
            >
              {"INGESTION"}
            </text>
            <text
              fill="#89f5e7"
              fontSize="12"
              fontWeight="700"
              textAnchor="middle"
              x="40"
              y="44"
            >
              {"16 TABLES"}
            </text>
            <text fill="#7c89aa" fontSize="9" textAnchor="middle" x="40" y="58">
              {"Oracle DB"}
            </text>
          </g>
          <g transform="translate(180, 26)">
            <rect fill="#0051d5" height="92" rx="8" width="80"></rect>
            <circle
              cx="40"
              cy="30"
              fill="#ffffff"
              fillOpacity="0.2"
              r="14"
            ></circle>
            <text
              fill="#ffffff"
              fontSize="14"
              fontWeight="bold"
              textAnchor="middle"
              x="40"
              y="34"
            >
              {"✓"}
            </text>
            <text
              fill="#ffffff"
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
              x="40"
              y="60"
            >
              {"INTEGRITY"}
            </text>
            <text fill="#dbe1ff" fontSize="9" textAnchor="middle" x="40" y="74">
              {"Validation Engine"}
            </text>
          </g>
          <g transform="translate(350, 8)">
            <rect fill="#1e2d4d" height="56" rx="8" width="90"></rect>
            <text
              fill="#ffffff"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="45"
              y="24"
            >
              {"TAXONOMY"}
            </text>
            <text fill="#89f5e7" fontSize="9" textAnchor="middle" x="45" y="40">
              {"99.8% Match Rate"}
            </text>
          </g>
          <g transform="translate(350, 80)">
            <rect fill="#1e2d4d" height="56" rx="8" width="90"></rect>
            <text
              fill="#ffffff"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="45"
              y="24"
            >
              {"INDEX AUDIT"}
            </text>
            <text fill="#b4c5ff" fontSize="9" textAnchor="middle" x="45" y="40">
              {"Zero Latency Anomaly"}
            </text>
          </g>
        </svg>
      </div>
      <div className="space-y-3 pt-2">
        <div className="flex items-start gap-3.5 p-3 rounded-lg bg-white/[0.04]">
          <div className="p-2 rounded-md bg-white/10 text-tertiary-fixed shrink-0 mt-0.5">
            <Icon
              name="database"
              className="material-symbols-outlined text-lg"
            />
          </div>
          <div>
            <h3 className="font-title-md text-title-md text-white font-medium">
              {"Academic Dataset Management"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-primary-container mt-0.5 leading-snug">
              {
                " Oversee scholars, publication records, university affiliations, and structured research taxonomies across 16 relational tables. "
              }
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3.5 p-3 rounded-lg bg-white/[0.04]">
          <div className="p-2 rounded-md bg-white/10 text-secondary-fixed shrink-0 mt-0.5">
            <Icon
              name="fact_check"
              className="material-symbols-outlined text-lg"
            />
          </div>
          <div>
            <h3 className="font-title-md text-title-md text-white font-medium">
              {"Data Quality & Cross-Validation"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-primary-container mt-0.5 leading-snug">
              {
                " Perform algorithmic audits on ingested DOI metadata, reconcile citation velocities, and verify institutional venues. "
              }
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3.5 p-3 rounded-lg bg-white/[0.04]">
          <div className="p-2 rounded-md bg-white/10 text-tertiary-fixed shrink-0 mt-0.5">
            <Icon
              name="analytics"
              className="material-symbols-outlined text-lg"
            />
          </div>
          <div>
            <h3 className="font-title-md text-title-md text-white font-medium">
              {"Research Processing Oversight"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-primary-container mt-0.5 leading-snug">
              {
                " Monitor machine-learning recommendation models, ranking confidence scores, and literature mapping pipelines. "
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
