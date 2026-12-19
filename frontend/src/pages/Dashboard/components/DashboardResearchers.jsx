import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import { usePage } from "../../../hooks/PageContext";
import ScholarAvatar from "../../../components/common/ScholarAvatar";
import Icon from "../../../components/common/Icon";
import { formatNumber } from "../../../utils/format";

export default function DashboardResearchers() {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => { const controller = new AbortController(); api.get('/catalog/researchers', {params:{page:1,limit:4},signal:controller.signal}).then(({data}) => setState({data:data.data})).catch(() => { if (!controller.signal.aborted) setState({error:true}); }); return () => controller.abort(); }, [attempt]);
  const researchers = state.data || [];
  const page = usePage();
  if (state.error) return <p role="alert">Researchers unavailable. <button type="button" onClick={() => {setState({});setAttempt(n => n + 1);}}>Retry</button></p>;
  if (!state.data) return <p role="status">Loading researchers...</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
      {researchers.map((researcher) => (
        <article
          key={researcher.id}
          className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-space-sm mb-space-sm">
              <ScholarAvatar record={researcher} className="shadow-sm" />
              <div className="flex items-center gap-1">
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary text-label-sm font-semibold">
                  {researcher.status}
                </span>
                <button
                  type="button"
                  aria-label={`Bookmark ${researcher.name}`}
                  aria-pressed={page.isFavourite("researchers", researcher.id)}
                  className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container"
                  onClick={() => page.favourite("researchers", researcher.id)}
                >
                  <Icon
                    name={
                      page.isFavourite("researchers", researcher.id)
                        ? "bookmark"
                        : "bookmark_border"
                    }
                    className="text-[18px]"
                  />
                </button>
              </div>
            </div>
            <h3 className="text-title-md font-semibold text-primary leading-tight mb-1">
              {researcher.name}
            </h3>
            <p className="text-body-sm text-on-surface-variant flex items-center gap-1 mb-space-md">
              <Icon name="apartment" className="text-[14px]" />
              <span className="truncate">{researcher.universityName}</span>
            </p>
            <div className="grid grid-cols-3 gap-1 p-2 rounded-lg bg-surface-container-low text-center mb-space-md">
              {[
                ["Pubs", researcher.publications],
                ["Cites", researcher.citations],
                ["h-index", researcher.hIndex],
              ].map(([label, value]) => (
                <div key={label}>
                  <span className="text-label-md text-primary font-bold block leading-none">
                    {formatNumber(value)}
                  </span>
                  <span className="text-label-sm text-outline">{label}</span>
                </div>
              ))}
            </div>
            <p className="text-body-sm text-on-surface-variant mb-space-md">
              {researcher.areaIds.length} Research Disciplines
            </p>
          </div>
          <Link
            to={"/researchers/" + researcher.id}
            className="w-full py-2 rounded-lg bg-primary text-on-primary text-label-md font-semibold text-center"
          >
            View Profile →
          </Link>
        </article>
      ))}
    </div>
  );
}
