import Icon from "../../../components/common/Icon";
import ManagementTable from "../../../components/tables/ManagementTable";

export default function Section3Section() {
  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden mb-space-xl">
      <div className="overflow-x-auto">
        <ManagementTable type="universities" />
      </div>
      <div className="p-space-md bg-surface-container-low/70 flex items-start gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
        <Icon
          name="analytics"
          className="material-symbols-outlined text-[18px] text-outline shrink-0 mt-0.5"
        />
        <p>
          <strong>{"Aggregated Citation Indexation Protocol:"}</strong>
          {
            " Overall citation summaries reflect aggregated metrics of represented scholars within the initial ingestion subset. Institutional H-index is omitted to prevent conflating individual researcher impact with institution-wide output. "
          }
        </p>
      </div>
    </div>
  );
}
