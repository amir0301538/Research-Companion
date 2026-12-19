export default function ResearchCompanionDataQualityPrinciplesSection() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg lg:p-space-xl shadow-sm mb-space-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-space-lg pb-space-md border-b border-outline-variant/30">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
            {"Research Companion Data Quality Principles"}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              " Governance mandates governing bibliographic entity curation, citation accounting, and taxonomy maintenance. "
            }
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider bg-secondary-fixed/50 px-2.5 py-1 rounded">
            {"ISO 2146 Compliant"}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
              <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-xs flex items-center justify-center">
                {"1"}
              </span>
              <h4 className="font-title-md text-sm font-bold">
                {"Preserve Missing Data"}
              </h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {" Never convert a "}
              <code className="font-mono text-xs bg-surface-container px-1 py-0.5 rounded">
                {"null"}
              </code>
              {" citation field to "}
              <code className="font-mono text-xs bg-surface-container px-1 py-0.5 rounded">
                {"0"}
              </code>
              {
                ". An unindexed paper is mathematically distinct from a confirmed zero-citation piece. "
              }
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-outline-variant/30 text-[11px] font-label-sm text-secondary font-medium">
            {" Integrity Clause §4.1 "}
          </div>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
              <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-xs flex items-center justify-center">
                {"2"}
              </span>
              <h4 className="font-title-md text-sm font-bold">
                {"Verify Before Editing"}
              </h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {
                " All manual edits require external provenance: CrossRef, PubMed ID, IEEE Xplore, or authoritative institutional repository metadata before approval. "
              }
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-outline-variant/30 text-[11px] font-label-sm text-secondary font-medium">
            {" Provenance Protocol §2.8 "}
          </div>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
              <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-xs flex items-center justify-center">
                {"3"}
              </span>
              <h4 className="font-title-md text-sm font-bold">
                {"Protect Foreign Keys"}
              </h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {
                " Do not hard-delete orphaned research nodes. Relink unclassified publications through alias bridges to prevent breaking student reading lists. "
              }
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-outline-variant/30 text-[11px] font-label-sm text-secondary font-medium">
            {" Graph Persistence §5.3 "}
          </div>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
              <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-xs flex items-center justify-center">
                {"4"}
              </span>
              <h4 className="font-title-md text-sm font-bold">
                {"Account Downstream"}
              </h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {
                " Incomplete metadata must be excluded from h-index and institutional percentile computations with explicit confidence discount indicators. "
              }
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-outline-variant/30 text-[11px] font-label-sm text-secondary font-medium">
            {" Analytics Weighting §9.0 "}
          </div>
        </div>
      </div>
    </div>
  );
}
