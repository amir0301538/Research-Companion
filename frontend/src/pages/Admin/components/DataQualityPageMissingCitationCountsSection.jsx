import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function MissingCitationCountsSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-md mb-space-xl">
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              {" Needs Review "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Biblio Citation Index"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"42"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"records"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"23.5% of corpus"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Missing Citation Counts"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Bibliographic records missing explicit citation counts. Distinct from confirmed 0 citations; reflects Google Scholar scraping gap or unindexed source. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="info"
              className="material-symbols-outlined text-[16px] text-amber-600"
            />
            {" Null-value safety rule enforced "}
          </span>
          <button
            aria-label="Arrow Forward"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Filter subset arrow_forward" })
            }
          >
            {" Filter subset "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              {" Needs Review "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Journal / Conf Identifier"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"8"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"records"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"4.5% of corpus"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Missing Publication Venues"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Unspecified journal, conference proceedings, or pre-print server keys preventing automated h-index category weighting. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[16px]"
            />
            {" Unmapped journal records "}
          </span>
          <button
            aria-label="Arrow Forward"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Filter subset arrow_forward" })
            }
          >
            {" Filter subset "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              {" Needs Review "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Chronology Baseline"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"1"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"record"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"Critical Disconnect"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Missing Publication Year"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Undated bibliographic entry PUB-0315 lacking temporal anchor. Prevents citation velocity and chronological cohort analysis. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="calendar_today"
              className="material-symbols-outlined text-[16px] text-error"
            />
            {" High Priority Item "}
          </span>
          <button
            aria-label="Arrow Forward"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
            type="button"
            onClick={() =>
              page.act("explain", { label: "Inspect PUB-0315 arrow_forward" })
            }
          >
            {" Inspect PUB-0315 "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              {" Needs Review "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Temporal Anomaly Check"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"4"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"records"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"Flagged Year: 2027"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Future Publication Year"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Four records marked as 2027 requiring source verification. Determine whether entries represent legitimate forthcoming publications or transcription typos. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="schedule"
              className="material-symbols-outlined text-[16px]"
            />
            {" Awaiting DOI publisher check "}
          </span>
          <button
            aria-label="Arrow Forward"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Filter subset arrow_forward" })
            }
          >
            {" Filter subset "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              {" Needs Review "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Taxonomy Taxonomy Node"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"1"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"record"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"Node RA-0315"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Research Area Naming Anomaly"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Node RA-0315 contains compound string 'Signal Processing & Embedded Systems'. Taxonomy guideline requires splitting into discrete canonical entities. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="device_hub"
              className="material-symbols-outlined text-[16px]"
            />
            {" Compound discipline node "}
          </span>
          <button
            aria-label="Arrow Forward"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Resolve Naming arrow_forward" })
            }
          >
            {" Resolve Naming "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-secondary/10 text-secondary font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <Icon
                name="hourglass_top"
                className="material-symbols-outlined text-[14px]"
              />
              {" Processing Pending "}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Domain Taxonomy Stage"}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"178"}
            </span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              {"records"}
            </span>
            <span className="ml-auto px-2 py-0.5 rounded bg-surface-container font-label-sm text-[11px] text-on-surface font-medium">
              {"100% of corpus"}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
            {"Unclassified Publications"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            {
              " Entire ingested corpus awaiting domain classification assignment. Papers must be linked to verified Research Areas via NLP embedding models. "
            }
          </p>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-sm text-[12px]">
          <span className="inline-flex items-center gap-1">
            <Icon
              name="account_tree"
              className="material-symbols-outlined text-[16px]"
            />
            {" Pipeline Stage: Pre-assignment "}
          </span>
          <Link
            to="/admin/assignments"
            className="text-secondary font-medium hover:underline inline-flex items-center gap-0.5"
          >
            {" Launch Assignment "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
