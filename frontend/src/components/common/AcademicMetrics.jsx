import { formatNumber } from "../../utils/format";
import Icon from "./Icon";
export default function AcademicMetrics({ items }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 my-6">
      {items.map(([label, value, icon, note]) => (
        <div
          key={label}
          className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm"
        >
          <dt className="flex justify-between gap-3 text-sm text-slate-600">
            {label}
            <Icon name={icon} className="text-blue-600" />
          </dt>
          <dd className="mt-3 text-3xl font-semibold tracking-tight text-primary">
            {formatNumber(value)}
          </dd>
          {note && <p className="text-xs text-slate-500 mt-2">{note}</p>}
        </div>
      ))}
    </dl>
  );
}
