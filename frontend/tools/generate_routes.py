from pathlib import Path
import json

root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/'tools/screen-manifest.json').read_text())
lines=[
 "import { lazy, Suspense, useEffect } from 'react';",
 "import { Routes, Route, useLocation } from 'react-router-dom';",
 "import MainLayout from '../layouts/MainLayout';",
 "import DashboardLayout from '../layouts/DashboardLayout';",
 "import AuthLayout from '../layouts/AuthLayout';",
 "import AdminLayout from '../layouts/AdminLayout';",
 "import PageController from '../components/common/PageController';",
 "import LoadingSpinner from '../components/common/LoadingSpinner';",
 "import ScreenDirectoryPage from '../pages/Help/ScreenDirectoryPage';",
 "import SearchPage from '../pages/Search/SearchPage';",
 "import NotFoundPage from '../pages/Errors/NotFoundPage';",
]
for screen in manifest:
 lines.append(f"const {screen['component']} = lazy(() => import('../pages/{screen['feature']}/{screen['component']}'));" )
lines += [
 'function Screen({ name, bodyClass, children }) { return <PageController name={name}><div className={"screen-" + name + " " + bodyClass}>{children}</div></PageController>; }',
 'function RouteEffects() { const { pathname, hash } = useLocation(); useEffect(() => { document.title = "Research Companion · " + (pathname === "/" ? "Academic Discovery" : pathname.split("/").filter(Boolean).join(" · ")); if (!hash) window.scrollTo(0, 0); else document.getElementById(hash.slice(1))?.scrollIntoView(); }, [pathname, hash]); return null; }',
 'export default function AppRoutes() { return <><RouteEffects /><Suspense fallback={<LoadingSpinner />}><Routes>',
]
for layout in ['Main','Auth','Dashboard','Admin']:
 lines.append(f'<Route element={{<{layout}Layout />}}>')
 for screen in manifest:
  if screen['layout']!=layout:continue
  if layout=='Main':element=f'<div className="screen-landing_page {screen["bodyClass"]}"><{screen["component"]} /></div>'
  else:element=f'<Screen key="{screen["name"]}" name="{screen["name"]}" bodyClass="{screen["bodyClass"]}"><{screen["component"]} /></Screen>'
  lines.append(f'<Route path="{screen["route"]}" element={{{element}}} />')
 if layout=='Dashboard':lines.append('<Route path="/search" element={<SearchPage />} />')
 lines.append('</Route>')
lines += ['<Route path="/screens" element={<ScreenDirectoryPage />} />','<Route path="*" element={<NotFoundPage />} />','</Routes></Suspense></>; }']
(root/'src/routes').mkdir(exist_ok=True)
(root/'src/routes/AppRoutes.jsx').write_text('\n'.join(lines),encoding='utf-8')
print('Generated centralized nested routes for all 32 screens.')
