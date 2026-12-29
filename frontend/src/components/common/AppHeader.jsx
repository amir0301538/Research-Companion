import {CrystalToggle} from "./CrystalUI";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setMobileOpen } from "../../redux/slices/uiSlice";
import { signOutDemo } from "../../redux/slices/authSlice";
import { clearPreferences } from "../../redux/slices/preferencesSlice";
import { clearAccessToken } from "../../services/api";
import Icon from "./Icon";
import ScholarAvatar from "./ScholarAvatar";

export default function AppHeader({ admin, title }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(admin ? "Scholars" : "All");
  const [open, setOpen] = useState(false);
  function search(event) {
    event.preventDefault();
    const route =
      {
        Scholars: "/researchers",
        Publications: "/publications",
        Areas: "/research-areas",
        HEIs: "/universities",
      }[category] || "/search";
    navigate(`${admin ? "/admin" : ""}${route}?q=${encodeURIComponent(query)}`);
  }
  return (
    <header className="app-header fixed top-0 right-0 h-[72px] bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/30 z-40 px-space-lg flex items-center justify-between gap-space-md">
      <button
        type="button"
        className="mobile-menu p-2 rounded-lg bg-surface-container-low"
        aria-label="Open sidebar"
        onClick={() => dispatch(setMobileOpen(true))}
      >
        <Icon name="menu" />
      </button>
      <div className="header-breadcrumb flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant min-w-0">
        <Link
          to={admin ? "/admin" : "/"}
          className="font-medium text-on-surface"
        >
          {admin ? "Admin" : "Home"}
        </Link>
        <Icon
          name="chevron_right"
          className="text-[16px] text-outline-variant"
        />
        <span className="truncate">{title}</span>
      </div>
      <form
        onSubmit={search}
        role="search"
        className="header-search flex-1 max-w-2xl mx-auto"
      >
        <div className="relative flex items-center w-full h-11 bg-surface-container-low rounded-xl border border-outline-variant/50 focus-within:border-secondary">
          <div className="pl-3 pr-2 border-r border-outline-variant/40">
            <select
              aria-label="Global search category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="bg-transparent font-label-md text-label-md focus:outline-none"
            >
              {(admin ? ["Scholars", "Publications", "Areas", "HEIs"] : ["All", "Scholars", "Publications", "Areas", "HEIs"]).map(
                (option) => (
                  <option key={option}>{option}</option>
                ),
              )}
            </select>
          </div>
          <Icon
            name="search"
            className="text-outline text-[20px] ml-3 shrink-0"
          />
          <input
            aria-label="Global search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 w-full pl-2 pr-3 bg-transparent font-body-md text-body-md focus:outline-none"
            placeholder={admin ? "Search records…" : "Search scholars, publications, or research areas…"}
          />
        </div>
      </form>
      <CrystalToggle />
      <div className="relative shrink-0">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
          className="flex items-center gap-space-sm pl-2 py-1 pr-1.5 rounded-full hover:bg-surface-container-low"
        >
          <ScholarAvatar
            record={
              user ?? { name: admin ? "Administrator" : "Research Scholar" }
            }
            size="sm"
            eager
          />
          <span className="header-account flex-col text-left">
            <span className="text-label-md font-semibold leading-tight">
              {user?.name || (admin ? "Administrator" : "Research Scholar")}
            </span>
            <span className="text-label-sm text-on-surface-variant leading-none">
              {admin ? "Admin" : "Member"}
            </span>
          </span>
          <Icon name="expand_more" className="text-[18px]" />
        </button>
        {open && (
          <div
            className="absolute right-0 top-full mt-3 w-56 p-2 rounded-xl bg-white shadow-xl border border-outline-variant/40"
            role="menu"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            <Link
              role="menuitem"
              className="block rounded-lg p-3 hover:bg-surface-container-low"
              to={admin ? "/admin" : "/profile"}
              onClick={() => setOpen(false)}
            >
              {admin ? "Administrator dashboard" : "My profile"}
            </Link>
            <Link
              role="menuitem"
              className="block rounded-lg p-3 hover:bg-surface-container-low"
              to="/screens"
              onClick={() => setOpen(false)}
            >
              Screen directory
            </Link>
            <Link
              role="menuitem"
              className="block rounded-lg p-3 text-error hover:bg-error-container/30"
              to={admin ? "/admin/login" : "/login"}
              onClick={() => {
                clearAccessToken();
                dispatch(signOutDemo());
                dispatch(clearPreferences());
                setOpen(false);
              }}
            >
              Sign out
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
