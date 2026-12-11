import { NavLink, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar, setMobileOpen } from "../../redux/slices/uiSlice";
import { signOutDemo } from "../../redux/slices/authSlice";
import { clearPreferences } from "../../redux/slices/preferencesSlice";
import { clearAccessToken } from "../../services/api";
import Icon from "./Icon";

const scholarGroups = [
  ["Overview", [["/dashboard", "dashboard", "Dashboard"]]],
  [
    "Discover",
    [
      ["/research-areas", "explore", "Research Areas"],
      ["/researchers", "group", "Scholars"],
      ["/publications", "auto_stories", "Publications"],
      ["/universities", "apartment", "Universities"],
    ],
  ],
  [
    "Research Intelligence",
    [
      ["/rankings/researchers", "military_tech", "Influential Scholars"],
      ["/rankings/universities", "account_balance", "Influential Universities"],
      ["/analytics", "bar_chart", "Research Analytics"],
      ["/trends", "trending_up", "Trending Areas"],
    ],
  ],
  [
    "Personalization",
    [
      ["/recommendations", "adjust", "Recommendations"],
      ["/recommendations/history", "history", "Recommendation History"],
      ["/favourites", "bookmark", "Favourites"],
      ["/interests", "sell", "My Research Interests"],
    ],
  ],
  ["Account", [["/profile", "account_circle", "My Profile"]]],
];
const adminGroups = [
  [
    "Administration",
    [
      ["/admin", "grid_view", "Dashboard"],
      ["/admin/researchers", "school", "Manage Scholars"],
      ["/admin/publications", "menu_book", "Manage Publications"],
      ["/admin/universities", "account_balance", "Manage Universities"],
      ["/admin/research-areas", "category", "Manage Research Areas"],
      ["/admin/acquisition", "travel_explore", "Google Scholar Data"],
      ["/admin/import", "file_upload", "Dataset Import"],
      ["/admin/quality", "verified", "Data Quality Review"],
      ["/admin/assignments", "hub", "Publication Assignment"],
      ["/admin/classification", "category", "Publication Classification"],
      ["/admin/processing", "query_stats", "Analytics & Recommendations"],
    ],
  ],
];

export default function Sidebar({ admin = false }) {
  const dispatch = useDispatch();
  const { collapsed, mobileOpen } = useSelector((state) => state.ui);
  const user = useSelector((state) => state.auth.user);
  const groups = admin ? adminGroups : scholarGroups;
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => dispatch(setMobileOpen(false))}
        />
      )}
      <aside
        className={`app-sidebar fixed left-0 top-0 h-dvh bg-surface-container-lowest border-r border-outline-variant/40 z-50 flex flex-col justify-between ${mobileOpen ? "mobile-open" : ""} ${collapsed ? "sidebar-collapsed" : ""}`}
        aria-label={admin ? "Administrator navigation" : "Scholar navigation"}
      >
        <div className="flex flex-col flex-1 min-h-0">
          <div className="h-[72px] px-space-md border-b border-outline-variant/30 flex items-center justify-between shrink-0 gap-1">
            <Link
              to={admin ? "/admin" : "/dashboard"}
              className="flex items-center gap-space-sm min-w-0"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-on-primary shadow-sm shrink-0">
                <Icon
                  name={admin ? "admin_panel_settings" : "menu_book"}
                  className="text-[20px]"
                />
              </div>
              <div className="sidebar-label flex flex-col truncate">
                <span className="font-title-md text-title-md text-primary truncate leading-tight tracking-tight">
                  Research Companion
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                  {admin ? "Management Portal" : "Academic Discovery Platform"}
                </span>
              </div>
            </Link>
            <button
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="sidebar-collapse p-1 hover:bg-surface-container rounded"
              onClick={() => dispatch(toggleSidebar())}
            >
              <Icon
                name={
                  collapsed
                    ? "keyboard_double_arrow_right"
                    : "keyboard_double_arrow_left"
                }
                className="text-[20px]"
              />
            </button>
            <button
              className="mobile-close p-1"
              aria-label="Close sidebar"
              onClick={() => dispatch(setMobileOpen(false))}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-space-sm py-space-md space-y-space-md">
            {groups.map(([label, links]) => (
              <div key={label} className="space-y-space-xs">
                <div className="sidebar-label px-3 pb-1 font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                  {label}
                </div>
                <nav className="space-y-1" aria-label={label}>
                  {links.map(([to, icon, title]) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={["/admin", "/recommendations"].includes(to)}
                      title={collapsed ? title : undefined}
                      onClick={() => dispatch(setMobileOpen(false))}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? "bg-primary text-on-primary font-title-md shadow-sm" : "font-body-md text-body-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface"}`
                      }
                    >
                      <Icon name={icon} className="text-[20px] shrink-0" />
                      <span className="sidebar-label">{title}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>
            ))}
            <Link
              to={admin ? "/dashboard" : "/admin/login"}
              className="flex items-center gap-3 px-3 py-2 text-body-sm text-secondary"
            >
              <Icon
                name={admin ? "open_in_new" : "admin_panel_settings"}
                className="text-xl"
              />
              <span className="sidebar-label">
                {admin ? "Public discovery" : "Administrator login"}
              </span>
            </Link>
          </div>
        </div>
        <div className="p-space-sm border-t border-outline-variant/30">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-surface-container-low">
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 text-label-md font-semibold">
              {user?.name
                ?.trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase() || (admin ? "AD" : "RC")}
            </div>
            <div className="sidebar-label flex flex-col truncate">
              <span className="text-label-md font-semibold truncate">
                {user?.name || (admin ? "Administrator" : "Research Scholar")}
              </span>
              <span className="text-label-sm text-secondary">
                {admin ? "Management Portal" : "Member"}
              </span>
            </div>
            <Link
              className="sidebar-label ml-auto p-1 text-outline hover:text-error"
              aria-label="Sign out"
              to={admin ? "/admin/login" : "/login"}
              onClick={() => {
                clearAccessToken();
                dispatch(signOutDemo());
                dispatch(clearPreferences());
              }}
            >
              <Icon name="logout" className="text-lg" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
