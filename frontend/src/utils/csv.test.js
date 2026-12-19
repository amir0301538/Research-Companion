import { describe, it, expect } from "vitest";
import { parseCSV } from "./csv";

describe("CSV ingestion", () => {
  it("parses quoted commas and escaped quotes", () => {
    const result = parseCSV('id,title\n1,"Models, methods and ""evidence"""');
    expect(result.rows[0].id).toBe("1");
    expect(result.rows[0].title).toBe('Models, methods and "evidence"');
    expect(result.errors).toEqual([]);
  });
  it("supports CRLF, BOM and empty lines", () => {
    const result = parseCSV("\uFEFFid,title\r\n1,Example\r\n\r\n");
    expect(result.fields).toEqual(["id", "title"]);
    expect(result.rows.length).toBe(1);
    expect(result.errors).toEqual([]);
  });
  it("reports inconsistent row widths", () =>
    expect(parseCSV("id,title\n1,Example,extra").errors.length).toBeGreaterThan(
      0,
    ));
  it("reports header-only files", () =>
    expect(parseCSV("id,title\n").errors).toContain(
      "The file has no data rows.",
    ));
  it("reports duplicate headers", () =>
    expect(parseCSV("id,id\n1,2").errors).toContain(
      "Duplicate column headers are not allowed.",
    ));
});
