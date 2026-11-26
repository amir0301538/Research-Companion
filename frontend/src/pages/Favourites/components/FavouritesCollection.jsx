import { useSelector } from "react-redux";
import { useCatalog } from "../../../hooks/useCatalog";
import { usePage } from "../../../hooks/PageContext";
import ResearcherCard from "../../../components/cards/ResearcherCard";
import PublicationCard from "../../../components/cards/PublicationCard";
import EmptyState from "../../../components/common/EmptyState";

export default function FavouritesCollection({ type }) {
  const records = useCatalog(type);
  const ids = useSelector((state) => state.preferences.favourites[type]);
  const page = usePage();
  const visible = page.select(
    records.filter((record) => ids.includes(record.id)),
  ).records;
  const Card = type === "researchers" ? ResearcherCard : PublicationCard;
  return (
    <div
      className={
        page.view === "list"
          ? "grid grid-cols-1 gap-4"
          : "grid grid-cols-1 lg:grid-cols-2 gap-5"
      }
    >
      {visible.map((record) => (
        <Card key={record.id} record={record} />
      ))}
      {!visible.length && (
        <EmptyState
          title={`No favourite ${type} yet`}
          message="Bookmark a sample record in discovery to save it here. Saved items persist in this browser."
          onReset={() => page.go(`/${type}`)}
        />
      )}
    </div>
  );
}
