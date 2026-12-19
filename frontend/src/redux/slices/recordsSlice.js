import { createSlice } from "@reduxjs/toolkit";
import { readDemoState } from "../../utils/storage";

const recordsSlice = createSlice({
  name: "records",
  initialState: {
    added: {},
    updated: {},
    deleted: {},
    assignments: {},
    ...readDemoState().records,
  },
  reducers: {
    saveRecord(state, { payload: { type, record, isNew } }) {
      const group = isNew ? "added" : "updated";
      state[group][type] = { ...state[group][type], [record.id]: record };
    },
    removeRecord(state, { payload: { type, id } }) {
      state.deleted[type] = [...(state.deleted[type] || []), id];
      delete state.added[type]?.[id];
    },
    assignPublication(state, { payload: { id, areaId } }) {
      state.assignments[id] = areaId || null;
    },
  },
});
export const { saveRecord, removeRecord, assignPublication } =
  recordsSlice.actions;
export default recordsSlice.reducer;
