import { createSlice } from "@reduxjs/toolkit";
import { readDemoState } from "../../utils/storage";

const authSlice = createSlice({
  name: "auth",
  initialState: readDemoState().auth || { user: null },
  reducers: {
    signInDemo(state, { payload }) {
      state.user = {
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
