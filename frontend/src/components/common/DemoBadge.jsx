import { Link } from "react-router-dom";

export default function DemoBadge() {
  return (
    <div className="demo-indicator">
      <span
        className="rc-demo-badge"
        title="Sample content, browser-local changes and simulated workflows. No backend is connected."
      >
        Frontend demo · Sample data
      </span>
      <Link to="/screens" className="text-secondary hover:underline">
        All screens
      </Link>
    </div>
  );
}
