import { createSlice } from "@reduxjs/toolkit";
import { readDemoState } from "../../utils/storage";

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: {
    interests: [],
    favourites: { researchers: [], publications: [] },
    savedAt: { researchers: {}, publications: {} },
    feed: "balanced",
    ...(import.meta.env.VITE_DATA_SOURCE === "frontend-demo" ? readDemoState().preferences : {}),
  },
  reducers: {
    replacePreferences(state, { payload }) {
      state.interests = payload.interests.map(item => item.id);
      state.favourites = { researchers: payload.researchers.map(item => item.id), publications: payload.publications.map(item => item.id) };
      state.savedAt = {
        researchers: Object.fromEntries(payload.researchers.map(item => [item.id, item.addedAt])),
        publications: Object.fromEntries(payload.publications.map(item => [item.id, item.addedAt])),
      };
    },
    clearPreferences(state) { state.interests = []; state.favourites = { researchers: [], publications: [] }; state.savedAt = { researchers: {}, publications: {} }; },
    toggleFavourite(state, { payload: { type, id } }) {
      const list = state.favourites[type];
      if (list.includes(id))
        state.favourites[type] = list.filter((value) => value !== id);
      else list.push(id);
    },
    toggleInterest(state, { payload }) {
      state.interests = state.interests.includes(payload)
        ? state.interests.filter((id) => id !== payload)
        : [...state.interests, payload];
    },
    saveInterests(state, { payload }) {
      state.interests = [...new Set(payload)];
    },
    saveFeed(state, { payload }) {
      state.feed = payload;
    },
  },
});
export const { toggleFavourite, toggleInterest, saveInterests, saveFeed, replacePreferences, clearPreferences } =
  preferencesSlice.actions;
export default preferencesSlice.reducer;
