import { Outlet, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../components/common/Sidebar";
import AppHeader from "../components/common/AppHeader";
import Footer from "../components/common/Footer";
import { signInDemo } from "../redux/slices/authSlice";
import { screenManifest } from "../constants/screenManifest";
import Button from "../components/ui/Button";

export default function AdminLayout() {
  const user = useSelector((state) => state.auth.user);
  const collapsed = useSelector((state) => state.ui.collapsed);
  const dispatch = useDispatch();
  const location = useLocation();
  const screen = screenManifest.find(
    (item) => item.route === location.pathname,
  );
  const wide = ["admin_dashboard", "google_scholar_data_acquisition"].includes(
    screen?.name,
  );
  if (user?.role !== "admin")
    return (
      <main className="min-h-screen grid place-items-center px-4">
        <section className="max-w-xl bg-white p-8 rounded-2xl shadow-md">
          <span className="rc-demo-badge">Frontend role preview</span>
          <h1 className="text-headline-lg font-semibold text-primary mt-5">
            Administrator demo access
          </h1>
          <p className="my-4 text-on-surface-variant">
            This management screen uses a browser-local demo role. Enter the
            demo to explore it, or use the administrator login form. This guard
            provides no production security.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() =>
                dispatch(
                  signInDemo({
                    name: "Administrator",
                    email: "admin@example.test",
                    role: "admin",
                  }),
                )
              }
            >
              Enter administrator demo
            </Button>
            <Link className="rc-button secondary" to="/admin/login">
              Administrator login
            </Link>
            <Link className="text-secondary py-2" to="/dashboard">
              Back to discovery
            </Link>
          </div>
        </section>
      </main>
    );
  return (
    <div
      className={`app-shell ${wide ? "wide-sidebar" : ""} ${collapsed ? "is-collapsed" : ""}`}
    >
      <Sidebar admin />
      <div className="app-content flex flex-col min-h-screen">
        <AppHeader
          admin
          title={screen?.name.replaceAll("_", " ") || "Management"}
        />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}
