import DashboardResearchers from "./DashboardResearchers";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function DiscoverAcademicScholarsSection() {
  const page = usePage();
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Discover Academic Scholars"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Core investigators and senior faculties represented across current citation matrices."
            }
          </p>
        </div>
        <Link
          to="/researchers"
          className="font-label-md text-label-md text-secondary hover:text-secondary-container inline-flex items-center gap-1 self-start sm:self-auto"
        >
          <span>{`View all ${page.count("researchers")} scholars`}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[16px]"
          />
        </Link>
      </div>
      <DashboardResearchers />
    </section>
  );
}
