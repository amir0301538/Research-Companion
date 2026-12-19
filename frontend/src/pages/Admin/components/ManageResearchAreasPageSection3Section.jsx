import ManagementTable from "../../../components/tables/ManagementTable";
import { usePage } from "../../../hooks/PageContext";

export default function Section3Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-xl">
      <div className="overflow-x-auto">
        <ManagementTable type="researchAreas" />
      </div>
      <div className="px-space-lg py-3.5 bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
        <div className="flex items-center gap-space-sm">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span>{"4 Disciplines with linked scholars"}</span>
          </span>
          <span className="text-outline-variant">{"•"}</span>
          <span>{"6 Disciplines pending scholar assignment"}</span>
        </div>
        <div className="flex items-center gap-space-xs">
          <button
            disabled
            className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface disabled:opacity-40 cursor-not-allowed"
            type="button"
            onClick={() => page.paginate("previous")}
          >
            {"Previous"}
          </button>
          <span className="px-2 font-medium text-on-surface">
            {"Page 1 of 1"}
          </span>
          <button
            disabled
            className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface disabled:opacity-40 cursor-not-allowed"
            type="button"
            onClick={() => page.paginate("next")}
          >
            {"Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
