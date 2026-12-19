import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "../pages/Auth/auth-motion.css";

function bounds(element) {
  const card = element?.querySelector(".rc-auth-grid");
  if (!card) return null;
  const { left, top, width, height } = card.getBoundingClientRect();
  return { left, top, width, height };
}

export default function AuthLayout() {
  const host = useRef(null);
  const lock = useRef(false);
  const timers = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [motion, setMotion] = useState(null);
  const [rect, setRect] = useState(null);
  const path = useRef(location.pathname);
  path.current = location.pathname;

  useEffect(() => {
    if (location.pathname === "/login" || location.pathname === "/register") {
      // Warm the other form's chunk so the switch can happen under the sweep.
      import("../pages/Auth/LoginPage").catch(() => {});
      import("../pages/Auth/RegisterPage").catch(() => {});
    }
  }, [location.pathname]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useLayoutEffect(() => {
    if (lock.current) setRect(bounds(host.current));
  }, [location.pathname]);

  function switchForm(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href]");
    if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
    const destination = new URL(link.href, window.location.href);
    const from = location.pathname;
    const to = destination.pathname;
    if (destination.origin !== window.location.origin || from === to ||
        !["/login", "/register"].includes(from) || !["/login", "/register"].includes(to)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const initialRect = bounds(host.current);
    if (!initialRect) return;
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setRect(initialRect);
    setMotion(to === "/register" ? "diagonal" : "liquid");
    timers.current.push(setTimeout(() => {
      if (path.current === from) navigate(to + destination.search + destination.hash);
    }, 380));
    timers.current.push(setTimeout(() => {
      lock.current = false;
      setMotion(null);
      setRect(null);
      timers.current = [];
    }, 960));
  }

  return <div ref={host} className="rc-auth-motion-host" onClickCapture={switchForm}>
    <Outlet />
    {motion && rect && <div className={`rc-auth-transition rc-auth-transition--${motion}`} style={rect} aria-hidden="true">
      <div className="rc-auth-transition-layer"><span className="rc-auth-transition-orb"/><span className="rc-auth-transition-orb rc-auth-transition-orb--small"/></div>
    </div>}
  </div>;
}
