import DatasetStatisticsCards from "../../../components/cards/DatasetStatisticsCards";
import { useDatasetOverview } from "../../../hooks/useDatasetOverview";

export default function Section2Section() {
  const overview = useDatasetOverview();
  return (
    <section className="mb-space-xl">
      <DatasetStatisticsCards data={overview} />
    </section>
  );
}
