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
import ScraperWorkspace from "../pages/Scraper/ScraperWorkspace";
import {AdminTitle,AdminPanel,AdminLink,AdminRefresh,useAdminData,classificationCounts} from "../pages/Admin/AdminUI";
import {Coverage,YearChart,DataMetadata} from "../pages/Admin/AdminReadOnly";
import "./admin-portal.css";

function Processing(){
 const [refresh,setRefresh]=useState(0);
 const state=useAdminData({overview:['/admin/overview'],unassigned:['/admin/catalog/publications',{limit:1,researchAreaId:'unassigned'}]},refresh);
 const data=state.overview?.data, unassigned=state.unassigned?.data?.pagination?.total;
 return <main className="rc-admin-page"><AdminTitle title="Analytics & recommendations" icon="query_stats" description="Review the current academic data and open the research analysis tools."><AdminRefresh onClick={()=>setRefresh(n=>n+1)}/></AdminTitle>
 <div className="rc-admin-chart-grid"><YearChart series={data?.publicationsByYear} unknown={data?.unknownPublicationYear} loading={state.overview?.loading}/><AdminPanel title="Classification coverage"><Coverage counts={classificationCounts(data?.publications,unassigned)} loading={state.overview?.loading||state.unassigned?.loading}/></AdminPanel></div>
 <AdminPanel title="Dataset quality"><DataMetadata data={data} unassigned={unassigned}/></AdminPanel>
 <AdminPanel title="Research analysis tools"><div className="rc-admin-tool-links"><AdminLink to="/analytics">Research analytics</AdminLink><AdminLink to="/trends">Trending research areas</AdminLink><AdminLink to="/rankings/researchers">Influential scholars</AdminLink><AdminLink to="/rankings/universities">Influential HEIs</AdminLink><AdminLink to="/admin/classification">Publication classification</AdminLink></div></AdminPanel></main>;
}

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
  useEffect(() => { const controller = new AbortController(); api.get('/admin/access', {signal:controller.signal}).then(() => {if(!controller.signal.aborted)setAccess('allowed');}).catch((error) => { if (!controller.signal.aborted) setAccess([401, 403].includes(error.response?.status) ? 'denied' : 'unavailable'); }); return () => controller.abort(); }, [user, attempt]);
  const location = useLocation();
  const section = location.pathname.split("/")[2];
  const sectionTitle=adminSections[section]?.title||({acquisition:"Google Scholar Data",import:"Dataset Import",classification:"Publication Classification",processing:"Analytics & Recommendations"})[section]||"Dashboard";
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
            <Link className="text-secondary py-2" to="/">
              Back to discovery
            </Link>
          </div>
        </section>
      </main>
    );
  return (
    <div
      className={`app-shell rc-admin-shell ${collapsed ? "is-collapsed" : ""}`}
    >
      <Sidebar admin />
      <div className="app-content flex flex-col min-h-screen">
        <AppHeader
          admin
          title={sectionTitle}
        />
        {!section ? <AdminReadOnly/> : section==="acquisition" ? <main className="rc-admin-page"><AdminTitle title="Google Scholar Data" icon="travel_explore" description="Collect and manage profiles from the configured target universities."/><ScraperWorkspace embedded initialUrl={new URLSearchParams(location.search).get("profile")||""}/></main> : section==="classification" ? <PublicationClassification/> : Object.hasOwn(adminSections,section) ? <AdminCatalog key={section} {...adminSections[section]}/> : section==="import" ? <main className="rc-admin-page"><AdminTitle title="Dataset Import" icon="cloud_upload" description="Review scraper exports and synchronize generated records with Oracle."/><ScraperWorkspace embedded mode="import"/><AdminPanel title="Local CSV preview" description="Inspect a local CSV file without writing it to Oracle."><DatasetWorkflow/></AdminPanel></main> : <Processing/>}
        <Footer />
      </div>
    </div>
  );
}
