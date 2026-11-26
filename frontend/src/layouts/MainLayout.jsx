import { Outlet } from "react-router-dom";
import PageController from "../components/common/PageController";
import Navbar from "../components/common/Navbar";
import PublicFooter from "../components/common/PublicFooter";

export default function MainLayout() {
  return (
    <PageController name="landing_page">
      <Navbar />
      <Outlet />
      <PublicFooter />
    </PageController>
  );
}
