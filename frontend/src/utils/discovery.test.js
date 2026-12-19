import { describe, it, expect } from "vitest";
import { filterRecords, paginate } from "./discovery";
import { researchers } from "../data/mock/researchers";
import { publications } from "../data/mock/publications";

describe("catalog discovery", () => {
  it("finds names case-insensitively", () =>
    expect(
      filterRecords(researchers, { query: "TAKREEM" }).map(
        (record) => record.id,
      ),
    ).toEqual(["takreem-haider"]));
  it("matches multiple words across related fields", () =>
    expect(
      filterRecords(researchers, { query: "umar hamdard" }).map(
        (record) => record.id,
      ),
    ).toEqual(["umar-khan"]));
  it("combines area and university filters", () =>
    expect(
      filterRecords(researchers, {
        area: "artificial-intelligence",
        university: "nust",
      }).map((record) => record.id),
    ).toEqual(["takreem-haider"]));
  it("sorts numeric citations rather than formatted text", () =>
    expect(filterRecords(researchers, { sort: "citations" })[0].id).toBe(
      "umar-khan",
    ));
  it("returns an empty array when no records match", () =>
    expect(filterRecords(researchers, { query: "no-such-scholar" })).toEqual(
      [],
    ));
  it("does not mutate source datasets when sorting", () => {
    const before = researchers.map((record) => record.id);
    filterRecords(researchers, { sort: "name-desc" });
    expect(researchers.map((record) => record.id)).toEqual(before);
  });
  it("filters selected interests", () =>
    expect(
      filterRecords(researchers, {
        selected: "selected",
        selectedIds: ["umar-khan"],
      }).length,
    ).toBe(1));
  it("puts missing publication years last for recent sorting", () =>
    expect(
      filterRecords(publications, { sort: "recent" }).at(-1).year,
    ).toBeNull());
  it("clamps invalid and out of range pages", () => {
    expect(paginate(researchers, -1, 2).current).toBe(1);
    expect(paginate(researchers, 99, 2).current).toBe(2);
    expect(paginate([], 99, 10).count).toBe(1);
  });
  it("paginates without duplication", () => {
    const first = paginate(researchers, 1, 2);
    const second = paginate(researchers, 2, 2);
    expect(
      [...first.records, ...second.records].map((record) => record.id),
    ).toEqual(researchers.map((record) => record.id));
  });
});
