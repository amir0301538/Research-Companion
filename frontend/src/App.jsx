import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/common/ErrorBoundary";
import FeedbackProvider from "./components/common/FeedbackProvider";
import CatalogProvider from "./components/common/CatalogProvider";
import DemoBadge from "./components/common/DemoBadge";

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <CatalogProvider><FeedbackProvider>
          <a href="#page-content" className="skip-link">
            Skip to content
          </a>
          <div id="page-content">
            <AppRoutes />
          </div>
          <DemoBadge />
        </FeedbackProvider></CatalogProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
