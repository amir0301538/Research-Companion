import { configureStore } from "@reduxjs/toolkit";
import auth from "./slices/authSlice";
import preferences from "./slices/preferencesSlice";
import ui from "./slices/uiSlice";
import comparison from "./slices/comparisonSlice";
import records from "./slices/recordsSlice";
import { persistDemoState } from "../utils/storage";

export const store = configureStore({
  reducer: { auth, preferences, ui, comparison, records },
});
store.subscribe(() => persistDemoState(store.getState()));
