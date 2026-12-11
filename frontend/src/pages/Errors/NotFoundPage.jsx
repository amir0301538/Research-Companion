import { Link } from "react-router-dom";
import Icon from "../../components/common/Icon";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center p-6 text-center">
      <Icon name="travel_explore" className="text-6xl text-secondary mb-4" />
      <p className="text-label-md text-outline uppercase">
        404 · Page not found
      </p>
      <h1 className="text-headline-lg font-semibold text-primary my-3">
        Find your way back to research.
      </h1>
      <p className="text-on-surface-variant mb-6">
        This address does not match an application screen.
      </p>
      <div className="flex gap-3">
        <Link to="/dashboard" className="rc-button primary">
          Open dashboard
        </Link>
        <Link to="/screens" className="rc-button secondary">
          Browse all screens
        </Link>
      </div>
    </main>
  );
}
