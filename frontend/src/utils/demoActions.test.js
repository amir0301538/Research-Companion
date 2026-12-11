import { describe, it, expect } from "vitest";
import { getDemoAction } from "./demoActions";

describe("original control navigation", () => {
  it("maps the original scholar sign-in and registration controls", () => {
    expect(getDemoAction("Scholar Sign In").path).toBe("/login");
    expect(getDemoAction("Create an account").path).toBe("/register");
  });
  it("retains area and influence navigation despite original icon labels", () => {
    expect(getDemoAction("View All Research Areas chevron_right").path).toBe(
      "/research-areas",
    );
    expect(getDemoAction("military_tech Influential Scholars").path).toBe(
      "/rankings/researchers",
    );
  });
  it("maps quick citation filters and actual clearing actions", () => {
    expect(getDemoAction("Has Citations")).toEqual({
      kind: "field",
      field: "hasCitations",
      value: true,
    });
    expect(getDemoAction("close Clear").kind).toBe("reset");
    expect(getDemoAction("restart_alt Clear").kind).toBe("reset");
  });
});
