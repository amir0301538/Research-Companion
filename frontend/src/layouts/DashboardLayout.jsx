import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import GuestFooter from "../pages/Home/components/HomePageSection6Section";
export default function DashboardLayout() {
  return <div className="rc-guest-shell"><Navbar /><div className="rc-guest-content"><Outlet /><GuestFooter /></div></div>;
}
