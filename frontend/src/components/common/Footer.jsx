import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-outline-variant/30 px-space-lg py-5 text-body-sm text-on-surface-variant mt-auto">
      <span>© 2026 Research Companion · Academic Discovery Platform</span>
      <div className="flex gap-4">
        <Link className="hover:text-secondary" to="/">
          Public website
        </Link>
        <Link className="hover:text-secondary" to="/screens">
          Screen directory
        </Link>
        <span>Frontend demonstration</span>
      </div>
    </footer>
  );
}
