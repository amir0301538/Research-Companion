export default function LoadingSpinner() {
  return (
    <div className="min-h-64 grid place-items-center" role="status">
      <span className="flex items-center gap-3">
        <span className="h-6 w-6 rounded-full border-2 border-secondary border-t-transparent animate-spin" />
        Loading Research Companion…
      </span>
    </div>
  );
}
