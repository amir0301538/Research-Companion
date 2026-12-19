import DatasetStatisticsCards from "../../../components/cards/DatasetStatisticsCards";
import { useDatasetOverview } from "../../../hooks/useDatasetOverview";

export default function Section1Section() {
  const overview = useDatasetOverview();
  return (
    <div className="mb-space-xl">
      <DatasetStatisticsCards data={overview} />
    </div>
  );
}
