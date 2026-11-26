import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { formatNumber } from "../../utils/format";

export default function UniversityCard({ record }) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        <div className="flex items-start justify-between gap-space-sm mb-space-md">
          <div className="flex items-center gap-space-sm min-w-0">
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
              <Icon
                name="domain"
                className="material-symbols-outlined text-[26px]"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary tracking-tight truncate">
                  {record.name}
                </h3>
              </div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Higher Education Institution"}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container text-on-surface-variant flex-shrink-0">
            {" Current dataset coverage "}
          </span>
        </div>
        <div className="mb-space-md p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-label-sm font-semibold flex-shrink-0">
              {" US "}
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
              {" Primary linked scholar: "}
              <strong className="text-on-surface font-medium">
                {record.researcherName}
              </strong>
            </span>
          </div>
          <span className="font-label-sm text-label-sm font-semibold text-secondary flex-shrink-0">
            {`${record.scholars ?? 0} Scholars`}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm mb-space-md p-space-md rounded-lg bg-surface-container-low/60">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Scholars"}
            </span>
            <span className="font-title-md text-title-md text-primary font-bold">
              {record.scholars ?? 0}
            </span>
            <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
              {"Assoc. Member"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Publications"}
            </span>
            <span className="font-title-md text-title-md text-primary font-bold">
              {record.publications}
            </span>
            <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
              {"Indexed Papers"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Citations"}
            </span>
            <span className="font-title-md text-title-md text-primary font-bold">
              {formatNumber(record.citations)}
            </span>
            <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
              {"Available Citations"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Scholar H-index"}
            </span>
            <span className="font-title-md text-title-md text-secondary font-bold">
              {record.hIndex}
            </span>
            <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
              {"Impact Vector"}
            </span>
          </div>
        </div>
        <p className="font-body-sm text-[11px] text-outline italic mb-space-lg">
          {
            " * Metrics calculated based on linked scholar dataset records currently indexed within Research Companion. "
          }
        </p>
      </div>
      <div className="flex items-center justify-between pt-space-sm gap-space-sm flex-wrap">
        <Link
          to="/research-areas"
          className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-1"
        >
          <Icon
            name="category"
            className="material-symbols-outlined text-[16px]"
          />
          <span>{"Explore Research Areas"}</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to={"/researchers?university=" + record.id}
            className="px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-title-md text-title-md transition-colors flex items-center gap-1.5"
          >
            <Icon
              name="people"
              className="material-symbols-outlined text-[16px]"
            />
            <span>{"View Scholars"}</span>
          </Link>
          <Link
            to={"/universities/" + record.id}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>{"View University"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
