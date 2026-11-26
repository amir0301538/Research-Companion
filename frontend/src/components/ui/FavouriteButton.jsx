import { usePage } from "../../hooks/PageContext";
import Icon from "../common/Icon";

export default function FavouriteButton({ type, className = "" }) {
  const page = usePage();
  const id = page.entity?.id;
  const active = page.isFavourite(type, id);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={active}
      onClick={() => page.favourite(type, id)}
    >
      <Icon
        className="text-[18px]"
        name={active ? "bookmark" : "bookmark_border"}
        filled={active}
      />
      <span>{active ? "Remove from Favourites" : "Add to Favourites"}</span>
    </button>
  );
}
