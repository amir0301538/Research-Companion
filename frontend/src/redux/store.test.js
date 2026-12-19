import { describe, it, expect } from "vitest";
import auth, { signInDemo, signOutDemo } from "./slices/authSlice";
import preferences, {
  toggleFavourite,
  saveInterests,
} from "./slices/preferencesSlice";
import comparison, {
  toggleComparison,
  clearComparison,
} from "./slices/comparisonSlice";
import records, { saveRecord, removeRecord } from "./slices/recordsSlice";

describe("shared demo state", () => {
  it("persists only a safe demo identity, never submitted passwords", () => {
    const next = auth(
      undefined,
      signInDemo({
        email: "demo@example.test",
        password: "never-store-this",
        role: "admin",
      }),
    );
    expect(next.user.role).toBe("admin");
    expect(JSON.stringify(next)).not.toContain("never-store-this");
    expect(auth(next, signOutDemo()).user).toBeNull();
  });
  it("toggles favourites on and off", () => {
    let state = preferences(
      undefined,
      toggleFavourite({ type: "researchers", id: "umar-khan" }),
    );
    expect(state.favourites.researchers).toContain("umar-khan");
    state = preferences(
      state,
      toggleFavourite({ type: "researchers", id: "umar-khan" }),
    );
    expect(state.favourites.researchers).not.toContain("umar-khan");
  });
  it("deduplicates saved interests", () =>
    expect(
      preferences(undefined, saveInterests(["robotics", "robotics"])).interests,
    ).toEqual(["robotics"]));
  it("limits comparison to three records and supports removal", () => {
    let state;
    for (const id of ["a", "b", "c", "d"])
      state = comparison(state, toggleComparison({ type: "researchers", id }));
    expect(state.researchers).toEqual(["b", "c", "d"]);
    state = comparison(
      state,
      toggleComparison({ type: "researchers", id: "c" }),
    );
    expect(state.researchers).toEqual(["b", "d"]);
    expect(
      comparison(state, clearComparison("researchers")).researchers,
    ).toEqual([]);
  });
  it("stores local creation and deletion separately from sample source data", () => {
    let state = records(
      undefined,
      saveRecord({
        type: "researchAreas",
        record: { id: "new", name: "New discipline" },
        isNew: true,
      }),
    );
    expect(state.added.researchAreas.new.name).toBe("New discipline");
    state = records(state, removeRecord({ type: "researchAreas", id: "new" }));
    expect(state.added.researchAreas.new).toBeUndefined();
    expect(state.deleted.researchAreas).toContain("new");
  });
});
