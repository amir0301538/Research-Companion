import { universityMetricIssues } from "../../utils/universityMetrics";

export default function UniversityMetricsNotice({ record }) {
  if (!universityMetricIssues(record).length) return null;
  return (
    <p role="alert" className="my-3 text-sm text-amber-800">
      University summary metrics could not be loaded. Related records remain
      available. Please refresh or try again later.
    </p>
  );
}
