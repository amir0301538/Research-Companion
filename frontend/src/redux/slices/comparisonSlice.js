import { createSlice } from "@reduxjs/toolkit";

const comparisonSlice = createSlice({
  name: "comparison",
  initialState: { researchers: [], universities: [] },
  reducers: {
    toggleComparison(state, { payload: { type, id } }) {
      const ids = state[type];
      state[type] = ids.includes(id)
        ? ids.filter((value) => value !== id)
        : [...ids, id].slice(-3);
    },
    clearComparison(state, { payload }) {
      state[payload] = [];
    },
  },
});
export const { toggleComparison, clearComparison } = comparisonSlice.actions;
export default comparisonSlice.reducer;
