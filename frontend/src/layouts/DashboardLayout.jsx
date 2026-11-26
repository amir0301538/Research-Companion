import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "../components/common/Sidebar";
import AppHeader from "../components/common/AppHeader";
import Footer from "../components/common/Footer";
import { screenManifest } from "../constants/screenManifest";

export default function DashboardLayout() {
  const collapsed = useSelector((state) => state.ui.collapsed);
  const location = useLocation();
  const screen =
    screenManifest.find((item) => location.pathname === item.route) ||
    screenManifest.find(
      (item) =>
        item.route.includes("/:") &&
        location.pathname.startsWith(item.route.split("/:")[0]),
    );
  const title =
    screen?.name.replaceAll("_", " ").replace(/^research companion /, "") ||
    "Discovery";
  return (
    <div className={`app-shell ${collapsed ? "is-collapsed" : ""}`}>
      <Sidebar />
      <div className="app-content flex flex-col min-h-screen">
        <AppHeader title={title} />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}
