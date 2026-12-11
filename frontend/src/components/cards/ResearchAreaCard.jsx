import ResearchAreaIcon from "../common/ResearchAreaIcon";
import { formatNumber } from "../../utils/format";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ResearchAreaCard({ record }) {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative">
      <div>
        <div className="flex items-start justify-between gap-space-sm mb-space-md">
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
            <ResearchAreaIcon name={record.name} className="w-12 h-12" />
          </div>
          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary hover:bg-secondary/15 font-label-sm text-label-sm font-semibold transition-colors"
            type="button"
            onClick={() => page.toggleInterest(record.id)}
            aria-pressed={page.interests.includes(record.id)}
          >
            <Icon
              name={page.interests.includes(record.id) ? "check_circle" : "add"}
              className="text-[16px]"
            />
            {page.interests.includes(record.id)
              ? "Added to Interests"
              : "Add to Interests"}
          </button>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors mb-space-xs">
          {record.name}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-space-md line-clamp-3">
          {record.description}
        </p>
      </div>
      <div className="space-y-space-md pt-space-sm">
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
          <div>
            <span className="block font-label-sm text-label-sm text-outline">
              {"Scholars"}
            </span>
            <span className="font-semibold text-primary">
              {`${formatNumber(record.scholars)} associated`}
            </span>
          </div>
          <div>
            <span className="block font-label-sm text-label-sm text-outline">
              {"Publications"}
            </span>
            <span className="font-medium text-on-surface-variant">
              {`${formatNumber(record.publications)} classified`}
            </span>
          </div>
          <div>
            <span className="block font-label-sm text-label-sm text-outline">
              {"Stored growth"}
            </span>
            <span className="font-medium text-outline">{record.storedGrowthRate == null ? "Not calculated" : formatNumber(record.storedGrowthRate)}</span>
          </div>
        </div>
        <button
          className="w-full py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md flex items-center justify-center gap-2 transition-colors"
          type="button"
          onClick={() => page.go("/research-areas/" + record.id)}
        >
          <span>{"Explore Area"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[18px]"
          />
        </button>
      </div>
    </div>
  );
}
