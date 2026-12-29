import Icon from "../common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function Pagination({ current, count, total, onChange, sample = true, centered = false }) {
  const page = usePage();
  return (
    <nav
      aria-label="Results pagination"
      className={centered?"rc-pagination-centered":"flex flex-wrap items-center justify-between gap-3 py-5 col-span-full"}
    >
      <span className="text-body-sm text-on-surface-variant">
        {total} matching {sample ? "sample " : ""}{total === 1 ? "record" : "records"} · Page{" "}
        {current} of {count}
      </span>
      <div className="rc-pagination-controls flex items-center gap-2">
        {page && (
          <label className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            Per page
            <select
              aria-label="Results per page"
              className="rounded-lg bg-surface-container-low px-2 py-1"
              value={page.values.pageSize || "10"}
              onChange={(event) =>
                page.setField("pageSize", event.target.value)
              }
            >
              {[4, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        )}
        <button
          className="rc-button secondary disabled:opacity-40"
          aria-label="Previous page"
          disabled={current <= 1}
          onClick={() => onChange(current - 1)}
        >
          <Icon name="chevron_left" />
        </button>
        <button
          className="rc-button secondary disabled:opacity-40"
          aria-label="Next page"
          disabled={current >= count}
          onClick={() => onChange(current + 1)}
        >
          <Icon name="chevron_right" />
        </button>
      </div>
    </nav>
  );
}
