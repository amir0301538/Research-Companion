import { Outlet, useLocation } from 'react-router-dom';
import PageController from '../components/common/PageController';
import Navbar from '../components/common/Navbar';
import Section6Section from '../pages/Home/components/HomePageSection6Section';
export default function MainLayout(){const {pathname}=useLocation();return <PageController name="landing_page"><Navbar/><Outlet/>{pathname!=='/'&&<Section6Section/>}</PageController>}
