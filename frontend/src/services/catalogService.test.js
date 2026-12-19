import { describe, it, expect } from "vitest";
import { catalog, getRecords, catalogService } from "./catalogService";

describe("sample relationships and service boundary", () => {
  it("propagates local institution and scholar name changes into related records", () => {
    const changes = {
      updated: {
        universities: { hamdard: { name: "Edited Demo University" } },
        researchers: { "umar-khan": { name: "Edited Demo Researcher" } },
      },
    };
    expect(
      getRecords("researchers", changes).find(
        (record) => record.id === "umar-khan",
      ).universityName,
    ).toBe("Edited Demo University");
    const publication = getRecords("publications", changes).find(
      (record) => record.id === "pub-1042",
    );
    expect(publication.researcherName).toBe("Edited Demo Researcher");
    expect(publication.universityName).toBe("Edited Demo University");
  });
  it("has unique identifiers in every dataset", () => {
    for (const records of Object.values(catalog))
      expect(new Set(records.map((record) => record.id)).size).toBe(
        records.length,
      );
  });
  it("every researcher references existing university and area IDs", () => {
    for (const researcher of catalog.researchers) {
      expect(
        catalog.universities.some(
          (record) => record.id === researcher.universityId,
        ),
      ).toBe(true);
      for (const areaId of researcher.areaIds)
        expect(
          catalog.researchAreas.some((record) => record.id === areaId),
        ).toBe(true);
    }
  });
  it("every publication references the same researcher and university", () => {
    for (const publication of catalog.publications) {
      const researcher = catalog.researchers.find(
        (record) => record.id === publication.researcherId,
      );
      expect(researcher).toBeDefined();
      expect(publication.universityId).toBe(researcher.universityId);
    }
  });
  it("applies local CRUD without changing original sample records", () => {
    const original = catalog.researchers[0];
    const changes = {
      updated: {
        researchers: { [original.id]: { name: "Edited demo scholar" } },
      },
    };
    expect(getRecords("researchers", changes)[0].name).toBe(
      "Edited demo scholar",
    );
    expect(catalog.researchers[0].name).toBe(original.name);
  });
  it("adds and removes browser-local records", () => {
    const changes = {
      added: {
        researchAreas: { custom: { id: "custom", name: "Custom discipline" } },
      },
      deleted: { researchAreas: ["robotics"] },
    };
    const records = getRecords("researchAreas", changes);
    expect(records.some((record) => record.id === "custom")).toBe(true);
    expect(records.some((record) => record.id === "robotics")).toBe(false);
  });
  it("reflects one-area assignment without invoking a classification service", () => {
    const record = getRecords("publications", {
      assignments: { "pub-1042": "robotics" },
    }).find((record) => record.id === "pub-1042");
    expect(record.areaId).toBe("robotics");
    expect(catalog.publications[0].areaId).toBeNull();
  });
  it("returns the correct dynamic record and a null unknown record", async () => {
    expect(
      (await catalogService.getById("researchers", "takreem-haider")).id,
    ).toBe("takreem-haider");
    expect(await catalogService.getById("researchers", "missing")).toBeNull();
  });
});
