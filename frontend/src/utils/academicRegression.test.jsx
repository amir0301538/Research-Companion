import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { PageContext } from "../hooks/PageContext";
import { academicSource, academicSourceDestination, safeSourceUrl } from "./academicSource";
import { getResearchAreaIcon } from "./researchAreaIcon";
import { formatNumber } from "./format";
import { catalogParams } from "../services/catalogQuery";
import ResearchAreaCard from "../components/cards/ResearchAreaCard";
import UniversityCard from "../components/cards/UniversityCard";
import AcademicSourceLink from "../components/common/AcademicSourceLink";

describe("academic presentation regressions", () => {
  it("normalizes icon variants and provides a meaningful icon for future areas", () => {
    for (const name of ["AI", "A.I", "a.i.", " Artificial   Intelligence "])
      expect(getResearchAreaIcon(name)).toBe("psychology");
    expect(getResearchAreaIcon("AI driven Cyber Security")).toBe("shield");
    expect(getResearchAreaIcon("ANN")).toBe("hub");
    expect(getResearchAreaIcon("5G")).toBe("sensors");
    expect(getResearchAreaIcon("Ad Hoc Networks")).toBe("lan");
    expect(getResearchAreaIcon("New discipline 2040")).toBe("menu_book");
  });
  it("renders actual research-area counts and nonempty icons without raw missing strings", () => {
    const html = renderToStaticMarkup(
      <PageContext value={{ interests: [] }}>
        <ResearchAreaCard
          record={{
            id: "1",
            name: "New discipline",
            scholars: null,
            publications: 27,
          }}
        />
      </PageContext>,
    );
    expect(html).toContain("menu_book");
    expect(html).toContain("Publications: 27");
    expect(html).toContain("Scholars: Not available");
    expect(html).not.toMatch(/null active|undefined|NaN/);
  });
  it("renders university API metrics and university-specific navigation", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <UniversityCard
          record={{
            id: "12",
            name: "University",
            scholars: 7,
            publications: 15,
            citations: 23,
            averageScholarHIndex: 4.5,
            researcherName: "Actual linked scholar",
          }}
        />
      </MemoryRouter>,
    );
    expect(html).toContain("7 Scholars");
    expect(html).toContain("Actual linked scholar");
    expect(html).toContain("Average Scholar H-index");
    expect(html).toContain("4.5");
    expect(html).toContain("/universities/12?tab=areas");
    expect(html).toContain("/researchers?university=12");
    expect(
      catalogParams("researchers", { university: "12" }).universityIds,
    ).toBe("12");
  });
  it("renders secure source anchors and genuine missing-link states", () => {
    const html = renderToStaticMarkup(
      <AcademicSourceLink
        scholar
        record={{ googleScholarId: "ePtc8qbpdVQC" }}
      />,
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("user=ePtc8qbpdVQC");
    expect(
      renderToStaticMarkup(
        <AcademicSourceLink record={{ sourceUrl: "javascript:alert(1)" }} />,
      ),
    ).toContain("Academic source unavailable");
    expect(academicSource({ id: "6" }, true)).toBeNull();
    for (const value of [
      "javascript:alert(1)",
      "file:///C:/secret",
      "https://u:p@example.test",
      "https://example.test/\nsecret",
    ])
      expect(safeSourceUrl(value)).toBeNull();
  });
  it("uses direct publication sources before exact-title search fallbacks", () => {
    const direct = academicSourceDestination({ title: "Paper", sourceUrl: "https://example.org/paper" });
    expect(direct.kind).toBe("direct");
    expect(direct.url).toBe("https://example.org/paper");
    expect(academicSourceDestination({ title: "Paper", doi: "10.1234/example" }).url).toBe("https://doi.org/10.1234/example");
    const record = { title: 'A "test" & more', sourceUrl: "javascript:alert(1)" };
    const search = academicSourceDestination(record);
    expect(search.kind).toBe("search");
    expect(new URL(search.url).searchParams.get("q")).toBe('"A test & more"');
    const html = renderToStaticMarkup(<AcademicSourceLink record={record}>Original publication</AcademicSourceLink>);
    expect(html).toContain("Find on Google Scholar");
    expect(html).not.toContain("Original publication");
    expect(academicSourceDestination({})).toBeNull();
  });
  it("formats unknown metrics without converting them to genuine zero counts", () => {
    for (const value of [null, undefined, NaN, Infinity, "null"])
      expect(formatNumber(value)).toBe("Not available");
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(2.5)).toBe("2.5");
  });
});
