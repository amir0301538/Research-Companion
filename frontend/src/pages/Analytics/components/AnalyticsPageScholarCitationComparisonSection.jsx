import { Link } from "react-router-dom";
import Icon from "../../../components/common/Icon";

export default function ScholarCitationComparisonSection() {
  return <section className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-xl">
    <div className="flex items-center gap-space-sm mb-2">
      <Icon name="format_quote" className="text-secondary text-[20px]" />
      <h3 className="font-title-md text-primary">Scholar Citation Comparison</h3>
    </div>
    <p className="text-body-sm text-on-surface-variant">
      Compare recorded citation totals, h-index and publication counts for selected scholars.
    </p>
    <Link className="inline-block mt-3 text-secondary font-semibold" to="/rankings/researchers">Compare scholars</Link>
  </section>;
}
