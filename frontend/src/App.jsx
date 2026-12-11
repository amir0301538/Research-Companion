import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api, isCurrentSession } from "./services/api";
import { clearPreferences, replacePreferences } from "./redux/slices/preferencesSlice";
import { signOutDemo } from "./redux/slices/authSlice";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/common/ErrorBoundary";
import FeedbackProvider from "./components/common/FeedbackProvider";
import DemoBadge from "./components/common/DemoBadge";
import LaunchExperience from "./components/common/LaunchExperience";

export default function App() {
  const [catalogError, setCatalogError] = useState(false);
  const [preferenceError, setPreferenceError] = useState(false);
  const [preferenceAttempt, setPreferenceAttempt] = useState(0);
  const scholarId = useSelector(state => state.auth.user?.role === "USER" ? state.auth.user.id : null);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!scholarId) { dispatch(clearPreferences()); return; }
    const controller = new AbortController();
    api.get('/users/me/preferences', {signal:controller.signal}).then(({data, config}) => {
      if (!controller.signal.aborted && isCurrentSession(config)) {
        dispatch(replacePreferences(data));
        setPreferenceError(false);
      }
    }).catch(() => { if (!controller.signal.aborted) setPreferenceError(true); });
    return () => controller.abort();
  }, [scholarId, dispatch, preferenceAttempt]);
  useEffect(() => {
    const expire = () => { dispatch(signOutDemo()); dispatch(clearPreferences()); };
    window.addEventListener("research-companion:session-ended", expire);
    return () => window.removeEventListener("research-companion:session-ended", expire);
  }, [dispatch]);
  useEffect(() => { const listener = () => setCatalogError(true); window.addEventListener("research-companion:catalog-unavailable", listener); return () => window.removeEventListener("research-companion:catalog-unavailable", listener); }, []);
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <LaunchExperience />
        <FeedbackProvider>
          <a href="#page-content" className="skip-link">
            Skip to content
          </a>
          <div id="page-content">
            {catalogError && <div role="alert" className="p-3">Some academic choices are unavailable. <button type="button" onClick={() => window.location.reload()}>Retry</button></div>}
            {scholarId && preferenceError && <div role="alert" className="p-3">Saved preferences are unavailable. <button type="button" onClick={() => setPreferenceAttempt(n => n + 1)}>Retry</button></div>}
            <AppRoutes />
          </div>
          <DemoBadge />
        </FeedbackProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
