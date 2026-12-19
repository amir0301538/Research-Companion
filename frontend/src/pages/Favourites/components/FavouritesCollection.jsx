import { useSelector } from "react-redux";
import { useEntitiesById } from "../../../hooks/useEntitiesById";
import { usePage } from "../../../hooks/PageContext";
import ResearcherCard from "../../../components/cards/ResearcherCard";
import PublicationCard from "../../../components/cards/PublicationCard";
import EmptyState from "../../../components/common/EmptyState";
import Pagination from "../../../components/ui/Pagination";

export default function FavouritesCollection({ type }) {
  const ids = useSelector((state) => state.preferences.favourites[type]);
  const savedAt = useSelector((state) => state.preferences.savedAt[type]);
  const request = useEntitiesById(type, ids);
  const records = request.data || [];
  const page = usePage();
  const search = (page.values.q || "").trim().toLowerCase();
  const sort = page.values.sort || "recent";
  const displayName = record => record.name || record.title;
  const time = record => savedAt[record.id] ? Date.parse(savedAt[record.id]) : 0;
  const comparators = {
    recent: (a,b) => time(b) - time(a),
    oldest: (a,b) => time(a) - time(b),
    name: (a,b) => displayName(a).localeCompare(displayName(b)),
    citations: (a,b) => (b.citations ?? -1) - (a.citations ?? -1),
    "h-index": (a,b) => (b.hIndex ?? -1) - (a.hIndex ?? -1),
  };
  const compare = Object.hasOwn(comparators, sort) ? comparators[sort] : comparators.recent;
  const matched = records.filter(record => [displayName(record), record.universityName, record.venue, record.researcherName]
    .some(value => value?.toLowerCase().includes(search))).toSorted(compare);
  const requestedSize = Number(page.values.pageSize);
  const size = [4, 10, 20, 50].includes(requestedSize) ? requestedSize : 10;
  const count = Math.max(1, Math.ceil(matched.length / size));
  const current = Math.min(Math.max(1, Number.parseInt(page.values.page, 10) || 1), count);
  const visible = matched.slice((current - 1) * size, current * size);
  const Card = type === "researchers" ? ResearcherCard : PublicationCard;
  if (request.loading) return <p role="status">Loading favourites...</p>;
  if (request.error) return <p role="alert">Favourites unavailable. <button type="button" onClick={request.retry}>Retry</button></p>;
  return (
    <><div
      className={
        page.view === "list"
          ? "grid grid-cols-1 gap-4"
          : "grid grid-cols-1 lg:grid-cols-2 gap-5"
      }
    >
      {visible.map((record) => (
        <div key={record.id}>
          <Card record={record} />
          {savedAt[record.id] && <p className="text-body-sm mt-2">Saved <time dateTime={savedAt[record.id]}>{new Date(savedAt[record.id]).toLocaleString()}</time></p>}
        </div>
      ))}
      {!visible.length && (
        <EmptyState
          title={ids.length ? "No saved items match your search" : `No favourite ${type} yet`}
          message={ids.length ? "Clear the search to see all saved items." : "Bookmark a scholar or publication in discovery to see it here."}
          onReset={ids.length ? () => page.setField("q","") : () => page.go(`/${type}`)}
        />
      )}
    </div>
    <Pagination count={count} current={current} total={matched.length} sample={false} onChange={value => page.setField("page",value)} />
    </>
  );
}
