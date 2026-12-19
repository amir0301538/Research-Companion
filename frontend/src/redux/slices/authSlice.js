import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  reducers: {
    signInDemo(state, { payload }) {
      state.user = {
        id: payload.id,
        name: payload.name || "Research Scholar",
        email: payload.email,
        role: payload.role || "scholar",
      };
    },
    signOutDemo(state) {
      state.user = null;
    },
    updateDemoProfile(state, { payload }) {
      if (state.user) Object.assign(state.user, payload);
    },
  },
});
export const { signInDemo, signOutDemo, updateDemoProfile } = authSlice.actions;
export default authSlice.reducer;
