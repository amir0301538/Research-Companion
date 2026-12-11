import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "../components/common/Sidebar";
import AppHeader from "../components/common/AppHeader";
import Footer from "../components/common/Footer";
import { api } from "../services/api";
import AdminReadOnly from "../pages/Admin/AdminReadOnly";
import AdminCatalog from "../pages/Admin/AdminCatalog";
import PublicationClassification from "../pages/Admin/PublicationClassification";
import DatasetWorkflow from "../pages/Admin/components/DatasetWorkflow";
import { screenManifest } from "../constants/screenManifest";

const adminSections = {
  researchers: { title: "Manage scholars", type: "researchers" },
  publications: { title: "Manage publications", type: "publications" },
  universities: { title: "Manage universities", type: "universities" },
  "research-areas": { title: "Manage research areas", type: "research-areas" },
  quality: { title: "Data quality review", type: "publications", issuesOnly: true },
  assignments: { title: "Publication assignment review", type: "publications", issuesOnly: true },
};

export default function AdminLayout() {
  const user = useSelector((state) => state.auth.user);
  const collapsed = useSelector((state) => state.ui.collapsed);
  const [access, setAccess] = useState("checking");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => { const controller = new AbortController(); api.get('/admin/access', {signal:controller.signal}).then(() => setAccess('allowed')).catch((error) => { if (!controller.signal.aborted) setAccess([401, 403].includes(error.response?.status) ? 'denied' : 'unavailable'); }); return () => controller.abort(); }, [user, attempt]);
  const location = useLocation();
  const section = location.pathname.split("/")[2];
  const screen = screenManifest.find(
    (item) => item.route === location.pathname,
  );
  const wide = ["admin_dashboard", "google_scholar_data_acquisition"].includes(
    screen?.name,
  );
  if (access === "checking") return <main role="status" className="p-8">Checking administrator access…</main>;
  if (access === "unavailable") return <main role="alert" className="p-8">Administrator access is unavailable. <button type="button" onClick={() => { setAccess("checking"); setAttempt(n => n + 1); }}>Retry</button></main>;
  if (user?.role !== "ADMIN" || access !== "allowed")
    return (
      <main className="min-h-screen grid place-items-center px-4">
        <section className="max-w-xl bg-white p-8 rounded-2xl shadow-md">
          <span className="rc-demo-badge">Access denied</span>
          <h1 className="text-headline-lg font-semibold text-primary mt-5">
            Administrator access required
          </h1>
          <p className="my-4 text-on-surface-variant">
            Sign in with an authorized administrator account to access this area.
          </p>
          <div className="flex flex-wrap gap-3">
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
        {!section ? <AdminReadOnly /> : section === "classification" ? <PublicationClassification /> : Object.hasOwn(adminSections, section) ?
          <AdminCatalog key={section} {...adminSections[section]} /> : section === "import" ?
          <main className="pt-24 px-space-lg pb-space-xl"><h1 className="font-headline-lg text-primary mb-4">Dataset import preview</h1><DatasetWorkflow /></main> :
          <main className="pt-24 px-8">
            <h1 className="font-headline-lg text-primary">{({ acquisition: "Data acquisition", import: "Dataset import", processing: "Analytics and recommendations" })[section] ?? "Administration"}</h1>
            <p>Pipeline execution is unavailable in the portal.</p>
            <Link className="text-secondary" to="/admin/quality">Review dataset quality</Link>
          </main>}
        <Footer />
      </div>
    </div>
  );
}
