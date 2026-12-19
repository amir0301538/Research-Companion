import DatasetStatisticsCards from "../../../components/cards/DatasetStatisticsCards";

export default function AGrowingAcademicResearchDatasetSection({ overview, onRetry }) {
  const { data, loading, error } = overview;
  return (
    <section
      id="dataset-coverage"
      className="w-full bg-surface-container-low rc-dataset-compact scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed mb-space-sm font-label-sm text-label-sm">
            <span>{"DATASET OVERVIEW"}</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-2">
            {"A Growing Academic Research Dataset"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Explore structured research information collected from publicly available Google Scholar profiles."
            }
          </p>
        </div>
        <DatasetStatisticsCards data={data} />
        <div className="text-center">
          {loading && <p role="status">Loading dataset totals.</p>}
          {error && <p role="alert">Dataset totals are unavailable. <button type="button" className="text-secondary underline" onClick={onRetry}>Retry</button></p>}
          {data?.source === "mock" && <p role="note">Sample dataset</p>}

        </div>
      </div>
    </section>
  );
}
