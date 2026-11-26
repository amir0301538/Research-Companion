import { useState } from "react";
import { useCatalog } from "../../hooks/useCatalog";
import { formatNumber } from "../../utils/format";

export default function AnalyticsCharts({
  type = "researchers",
  metric = "publications",
}) {
  const records = useCatalog(type);
  const [hovered, setHovered] = useState(null);
  const maximum = Math.max(1, ...records.map((record) => record[metric] || 0));
  return (
    <div className="space-y-4 py-4" aria-label={`Illustrative ${metric} chart`}>
      {records.map((record) => (
        <div
          key={record.id}
          tabIndex={0}
          onMouseEnter={() => setHovered(record.id)}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(record.id)}
          onBlur={() => setHovered(null)}
          className="relative"
        >
          <div className="flex justify-between gap-3 text-body-sm mb-1">
            <span className="truncate">{record.name}</span>
            <span className="font-semibold">
              {formatNumber(record[metric])}
            </span>
          </div>
          <div className="h-3 rounded-full bg-surface-container">
            <div
              className="h-full rounded-full bg-secondary transition-all"
              style={{ width: `${((record[metric] || 0) / maximum) * 100}%` }}
            />
          </div>
          {hovered === record.id && (
            <div
              role="tooltip"
              className="absolute z-10 right-0 bg-primary text-on-primary rounded-lg px-3 py-2 text-body-sm shadow-md"
            >
              Sample {metric}: {formatNumber(record[metric])}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
