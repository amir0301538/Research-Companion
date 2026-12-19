import { usePage } from "../../hooks/PageContext";
import Icon from "../common/Icon";

export default function FavouriteButton({ type, id: targetId, className = "" }) {
  const page = usePage();
  const id = targetId ?? page.entity?.id;
  const active = page.isFavourite(type, id);
  return (
    <button
      type="button"
      className={`rc-favourite ${className}`}
      aria-pressed={active}
      aria-label={active ? "Remove from Favourites" : "Add to Favourites"}
      title={active ? "Remove from Favourites" : "Add to Favourites"}
      onClick={() => page.favourite(type, id)}
    >
      <Icon
        className="text-[18px]"
        name={active ? "bookmark" : "bookmark_border"}
        filled={active}
      />
      <span>{active ? "Saved" : "Save"}</span>
    </button>
  );
}
