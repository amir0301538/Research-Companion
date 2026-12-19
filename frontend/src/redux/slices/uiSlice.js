import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { collapsed: false, mobileOpen: false },
  reducers: {
    toggleSidebar(state) {
      state.collapsed = !state.collapsed;
    },
    setMobileOpen(state, { payload }) {
      state.mobileOpen = payload;
    },
  },
});
export const { toggleSidebar, setMobileOpen } = uiSlice.actions;
export default uiSlice.reducer;
