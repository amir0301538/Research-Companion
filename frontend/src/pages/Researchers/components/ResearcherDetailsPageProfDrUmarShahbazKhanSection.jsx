import AcademicSourceLink from "../../../components/common/AcademicSourceLink";
import FavouriteButton from "../../../components/ui/FavouriteButton";
import ScholarAvatar from "../../../components/common/ScholarAvatar";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ProfDrUmarShahbazKhanSection() {
  const page = usePage();
  return (
    <section className="rc-detail-hero relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg overflow-hidden">
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-surface-container-low rounded-full opacity-60 pointer-events-none blur-2xl"></div>
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md min-w-0">
          <ScholarAvatar
            record={page.entity}
            size="lg"
            className="shadow-md"
            eager
          />
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-space-xs mb-1">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                {page.entityText("Academic Scholar")}
              </span>
              <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant font-medium">
                <Icon
                  name="account_tree"
                  className="material-symbols-outlined text-[14px] text-outline"
                />
                {`${page.entity?.areaIds?.length ?? 0} Associated Research Areas`}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold break-words">
              {page.entity?.name}
            </h1>
            <div className="flex items-center gap-2 mt-1 font-body-md text-body-md text-on-surface-variant">
              <Icon
                name="domain"
                className="material-symbols-outlined text-[18px] text-outline"
              />
              <span className="font-medium text-on-surface">
                {page.entity?.universityName}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-space-xs">
          <FavouriteButton
            type="researchers"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors shadow-sm cursor-pointer"
          />
          <AcademicSourceLink
            record={page.entity}
            scholar={true}
            className="px-3 py-2 rounded-lg"
          />
          <Link
            to={"/universities/" + page.entity.universityId}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm"
          >
            <Icon
              name="apartment"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View University")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
