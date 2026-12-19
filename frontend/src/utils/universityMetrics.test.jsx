import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { universityMetricIssues, reportUniversityMetricResponse } from "./universityMetrics";
import UniversityMetricsNotice from "../components/common/UniversityMetricsNotice";
import UniversityCard from "../components/cards/UniversityCard";

describe("university metric contract", () => {
  const valid = { id: "7001", name: "Future university", scholars: 2, publications: 4, citations: 18, averageScholarHIndex: 3.25 };
  it("distinguishes a broken response from legitimate zero/null observations", () => {
    expect(universityMetricIssues({ ...valid, scholars: 0, publications: 0, citations: null, averageScholarHIndex: null })).toEqual([]);
    expect(universityMetricIssues({ id: "7001" })).toEqual(["scholars", "publications", "citations", "averageScholarHIndex"]);
    for (const value of [undefined, "2", NaN, Infinity, -1]) expect(universityMetricIssues({ ...valid, scholars: value })).toContain("scholars");
  });
  it("logs only endpoint, public ID and affected fields; preserves genuine nulls", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      reportUniversityMetricResponse("/catalog/universities?page=1", { data: [{ id: "7001", privateValue: "must-not-log" }] });
      expect(error).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(error.mock.calls)).not.toContain("must-not-log");
      expect(error.mock.calls[0][1]).toMatchObject({ endpoint: "/catalog/universities", universityId: "7001", fields: ["scholars", "publications", "citations", "averageScholarHIndex"] });
      reportUniversityMetricResponse("/catalog/universities/7001", { ...valid, citations: null, averageScholarHIndex: null });
      reportUniversityMetricResponse("/catalog/universities/7001/researchers/page", { data: [{ id: "9" }] });
      expect(error).toHaveBeenCalledTimes(1);
    } finally { error.mockRestore(); }
  });
  it("exposes incomplete metrics without inventing counts from related arrays", () => {
    const broken = { id: "7001", scholarsPage: [{ id: "9" }], publicationsPage: [{ id: "11" }] };
    expect(renderToStaticMarkup(<UniversityMetricsNotice record={broken} />)).toContain('role="alert"');
    expect(universityMetricIssues(broken)).toHaveLength(4);
    expect(renderToStaticMarkup(<UniversityMetricsNotice record={valid} />)).toBe("");
  });
  it("binds each current university independently and retains genuine zeros", () => {
    const card = record => renderToStaticMarkup(<MemoryRouter><UniversityCard record={record} /></MemoryRouter>);
    expect(card(valid)).toContain("2 Scholars");
    expect(card({ ...valid, id: "7002", scholars: 0, publications: 0, citations: 0, averageScholarHIndex: null })).toContain("0 Scholars");
    expect(card({ ...valid, id: "7002", scholars: 0 })).toContain("/universities/7002");
    expect(card({ ...valid, citations: null, averageScholarHIndex: null })).not.toContain('role="alert"');
    expect(card({ id: "7001", name: "Incomplete" })).toContain("summary metrics could not be loaded");
  });
});
