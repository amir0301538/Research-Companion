export default function DemoBadge() {
  return import.meta.env.VITE_DATA_SOURCE === "frontend-demo" ? (
    <div className="demo-indicator"><span className="rc-demo-badge">Frontend demo · Sample data</span></div>
  ) : null;
}
