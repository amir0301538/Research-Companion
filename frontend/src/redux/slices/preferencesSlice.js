import { createSlice } from "@reduxjs/toolkit";
import { readDemoState } from "../../utils/storage";

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: {
    interests: ["artificial-intelligence", "robotics", "data-science"],
    favourites: { researchers: [], publications: [] },
    feed: "balanced",
    ...readDemoState().preferences,
  },
  reducers: {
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
export const { toggleFavourite, toggleInterest, saveInterests, saveFeed } =
  preferencesSlice.actions;
export default preferencesSlice.reducer;
