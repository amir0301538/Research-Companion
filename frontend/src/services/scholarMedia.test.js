import { describe, expect, it } from "vitest";
import { scholarMediaUrl } from "./scholarMedia";

describe("scholar media URL", () => {
  it("preserves the ID and uses the configured API prefix once", () => {
    expect(scholarMediaUrl("ePtc8qbpdVQC", "http://localhost:3000/api/v1/")).toBe(
      "http://localhost:3000/api/v1/media/scholars/ePtc8qbpdVQC",
    );
    expect(scholarMediaUrl("Aa0xY_-ZbcD9", "/api/custom")).toBe("/api/custom/media/scholars/Aa0xY_-ZbcD9");
  });

  it.each([null, undefined, "../private", "ePtc8qbpdVQC.jpg", "https://example.test/photo"])(
    "uses the local default for %s",
    (id) => expect(scholarMediaUrl(id, "/api/v1")).toBe("/api/v1/media/scholars/default.svg"),
  );
});
