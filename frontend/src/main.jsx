import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "@fontsource-variable/inter";
import "@fontsource-variable/material-symbols-outlined";
import App from "./App";
import { store } from "./redux/store";
import "./index.css";
import "./styles/public-page-refinements.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
