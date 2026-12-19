import Icon from "./Icon";
import Button from "../ui/Button";

export default function EmptyState({
  title = "No matching records",
  message = "Try another search or clear your filters.",
  onReset,
}) {
  return (
    <div
      className="rounded-xl bg-surface-container-lowest px-6 py-12 text-center col-span-full"
      role="status"
    >
      <Icon name="search_off" className="text-4xl text-outline" />
      <h3 className="mt-3 text-headline-sm font-semibold text-primary">
        {title}
      </h3>
      <p className="mt-2 text-on-surface-variant">{message}</p>
      {onReset && (
        <Button className="mt-4" onClick={onReset}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
