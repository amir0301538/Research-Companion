import QualityReviewTable from "./QualityReviewTable";
import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section4Section() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 2xl:grid-cols-12 gap-space-lg items-start mb-space-xl">
      <div className="2xl:col-span-8 rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col">
        <div className="p-space-md lg:p-space-lg border-b border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <Icon
              name="dataset"
              className="material-symbols-outlined text-secondary text-[22px]"
            />
            <span className="font-title-md text-title-md text-primary font-bold">
              {"Flagged Bibliographic Queue"}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-[11px]">
              {"Editable sample findings"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1.5 rounded-md text-on-surface-variant hover:bg-surface-container text-xs font-label-md inline-flex items-center gap-1.5"
              type="button"
              onClick={() => page.act("export")}
            >
              <Icon
                name="file_download"
                className="material-symbols-outlined text-[16px]"
              />
              {" Export Flagged CSV "}
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label="Scrollable data table"
          >
            <QualityReviewTable />
          </div>
        </div>
        <div className="p-space-md border-t border-outline-variant/30 bg-surface-container-low flex items-center justify-between">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Showing 5 of 234 operational records flagged during 2.4 ingestion scan "
            }
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled
              className="p-1 rounded bg-surface text-outline-variant cursor-not-allowed"
              type="button"
              onClick={() => page.paginate("chevron_left")}
              aria-label="chevron left"
            >
              <Icon
                name="chevron_left"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
            <span className="px-2.5 py-1 rounded bg-surface font-label-sm text-label-sm text-primary font-semibold">
              {"1"}
            </span>
            <button
              className="p-1 rounded bg-surface hover:bg-surface-container text-on-surface transition-colors"
              type="button"
              onClick={() => page.paginate("chevron_right")}
              aria-label="chevron right"
            >
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
      </div>
      <div className="2xl:col-span-4 flex flex-col gap-space-lg">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm relative flex flex-col">
          <div className="flex items-center justify-between pb-space-md border-b border-outline-variant/30 mb-space-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                {"Metadata Inspector"}
              </span>
            </div>
            <span className="font-mono text-label-sm text-label-sm text-on-surface-variant font-semibold">
              {"ID: PUB-0512"}
            </span>
          </div>
          <div className="mb-space-md">
            <span className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">
              {"Record Under Inspection"}
            </span>
            <h4 className="font-title-md text-title-md text-primary font-bold mt-1 mb-2 leading-snug">
              {
                " Decentralized Energy Optimization in Cellular Microgrids: A Proof of Proof Consensus Approach "
              }
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-on-surface-variant text-[12px] font-body-sm mb-3">
              <span className="inline-flex items-center gap-1 font-medium text-on-surface">
                <Icon
                  name="person"
                  className="material-symbols-outlined text-[14px]"
                />
                {" Dr. Elena Rostova "}
              </span>
              <span>{"•"}</span>
              <span>{"Imperial College London"}</span>
              <span>{"•"}</span>
              <span className="font-mono text-[11px]">
                {"DOI: 10.1016/j.apenergy.2024.118902"}
              </span>
            </div>
          </div>
          <div className="space-y-3 mb-space-lg">
            <div className="p-3 rounded-lg bg-surface-container-low">
              <div className="flex items-center justify-between text-[11px] font-label-sm text-on-surface-variant mb-1">
                <span className="uppercase tracking-wider">
                  {"Raw Extracted Field (Google Scholar)"}
                </span>
                <Icon
                  name="history"
                  className="material-symbols-outlined text-[14px]"
                />
              </div>
              <p className="font-mono text-xs text-on-surface">
                {' `pub_year`: "2027" '}
                <span className="text-on-surface-variant font-sans italic">
                  {"(in press / accepted manuscript placeholder)"}
                </span>
              </p>
            </div>
            <div className="p-3 rounded-lg bg-amber-500/10 border-l-2 border-amber-600">
              <div className="flex items-center justify-between text-[11px] font-label-sm text-amber-800 mb-1">
                <span className="uppercase tracking-wider font-semibold">
                  {"Current Graph Field State"}
                </span>
                <Icon
                  name="flag"
                  className="material-symbols-outlined text-[14px] text-amber-700"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm font-bold text-amber-900">
                  {"publication_year = 2027"}
                </span>
                <span className="text-[11px] text-amber-800 font-medium">
                  {"Anomaly: Future Year"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-space-md bg-surface p-4 rounded-xl mb-space-md">
            <div className="flex items-center justify-between">
              <label className="font-label-md text-label-md text-primary font-semibold">
                {"Verified Year Input"}
              </label>
              <a
                href="https://doi.org"
                target="_blank"
                className="text-secondary font-label-sm text-xs hover:underline inline-flex items-center gap-1"
              >
                <span>{"Inspect DOI Source"}</span>
                <Icon
                  name="open_in_new"
                  className="material-symbols-outlined text-[13px]"
                />
              </a>
            </div>
            <div className="relative">
              <input
                type="text"
                className="w-full h-10 px-3 font-mono text-sm bg-surface-container-lowest rounded-lg border border-outline-variant/60 focus:border-secondary focus:outline-none text-primary font-semibold"
                value={page.values["field-4"] ?? "2025"}
                onChange={(event) =>
                  page.setField("field-4", event.target.value)
                }
                aria-label="Field 4"
                name="field-4"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant font-sans">
                {"Verified via ScienceDirect API"}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                {"Review Audit Log Rationale"}
              </label>
              <textarea
                placeholder="e.g. Scraper misread vol 27 issue 2 as year 2027. Official Elsevier metadata confirms online first publication May 2025."
                rows="2"
                className="w-full p-2.5 bg-surface-container-lowest rounded-lg border border-outline-variant/60 font-body-sm text-body-sm focus:border-secondary focus:outline-none"
                value={page.values["field-5"] ?? ""}
                onChange={(event) =>
                  page.setField("field-5", event.target.value)
                }
                aria-label="e.g. Scraper misread vol 27 issue 2 as year 2027. Official Elsevier metadata confirms online first publication May 2025."
                name="field-5"
              >
                {
                  "Scraper ingested Volume 27 as Year 2027. Verified via cross-referenced Elsevier metadata as published online 2025."
                }
              </textarea>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                className="flex-1 py-2.5 px-3 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md font-semibold hover:brightness-110 shadow-sm transition-all text-center"
                type="button"
                onClick={() =>
                  page.act("save", { label: "Save Verified Correction" })
                }
              >
                {" Save Verified Correction "}
              </button>
              <button
                className="py-2.5 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors text-center"
                type="button"
                onClick={() => page.closeDialog()}
              >
                {" Keep Current Value "}
              </button>
            </div>
          </div>
          <p className="font-body-sm text-[11px] text-on-surface-variant text-center">
            {
              " Corrections immediately sync to citation graph caches and scholar metric recalculations. "
            }
          </p>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex items-start gap-3">
          <Icon
            name="lightbulb"
            className="material-symbols-outlined text-secondary text-[20px] mt-0.5"
          />
          <div className="flex flex-col text-xs leading-relaxed text-on-surface-variant">
            <span className="font-semibold text-primary">
              {"Need Bulk Normalization?"}
            </span>
            <span>
              {
                "If multiple records share the same ingestion source glitch, use the Dataset Import Pipeline to run regex batch transforms before manual sign-off."
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
