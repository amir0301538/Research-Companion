// Read-only live acceptance audit. Does not start services, NLP, training, or writes.
const fs = require("node:fs");
const path = require("node:path");
const { diagnostics } = require("./lib/acceptance-diagnostics.cjs");
const oracle = require("oracledb");
const config = require("dotenv").parse(
  fs.readFileSync(path.join(__dirname, "../.env")),
);
const output = process.env.RC_ACCEPTANCE_OUTPUT_DIR
  ? path.resolve(process.env.RC_ACCEPTANCE_OUTPUT_DIR)
  : path.resolve(__dirname, "../../output/academic-regression-20261205");
const report = {
  startedAt: new Date().toISOString(),
  mode: "live Oracle; read-only; no mocked responses",
  checks: [],
  failures: [],
};
const endpoint = "http://127.0.0.1:3000/api/v1";
const diagnostic = diagnostics(report, [
  config.ORACLE_PASSWORD,
  config.JWT_SECRET,
  process.env.RC_APPROVED_TEST_PASSWORD,
]);
const context = (endpoint, entityId, field) => ({ endpoint, entityId, field });
const validId = (value) =>
  typeof value === "string" && /^[A-Za-z0-9_-]{12}$/.test(value);
function safeUrl(value) {
  try {
    if (
      typeof value !== "string" ||
      [...value].some((c) => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)
    )
      return null;
    const u = new URL(value.trim());
    return ["http:", "https:"].includes(u.protocol) &&
      !u.username &&
      !u.password
      ? u.href
      : null;
  } catch {
    return null;
  }
}
function scholarLink(profile, id) {
  const u = safeUrl(profile),
    url = u ? new URL(u) : null,
    users = url?.searchParams.getAll("user") || [];
  return url?.hostname === "scholar.google.com" &&
    url.pathname === "/citations" &&
    !url.port &&
    users.length === 1 &&
    validId(users[0])
    ? u
    : validId(id)
      ? "https://scholar.google.com/citations?user=" + encodeURIComponent(id)
      : null;
}
const bibliographicFields = [
  "SOURCE_URL",
  "PUBLICATION_SOURCE_URL",
  "PUBLICATION_URL",
  "PUBLICATION_LINK",
  "ARTICLE_URL",
  "PAPER_URL",
  "PUB_URL",
  "URL",
  "LINK",
  "GOOGLE_SCHOLAR_URL",
  "GOOGLE_SCHOLAR_PUBLICATION_URL",
  "SCHOLAR_PUBLICATION_URL",
  "SCHOLAR_URL",
  "PUBLISHER_URL",
  "DOI",
];
function publicationLink(values) {
  const first = (names) =>
    names.map((name) => safeUrl(values[name])).find(Boolean) || null;
  const google = [
    "GOOGLE_SCHOLAR_URL",
    "GOOGLE_SCHOLAR_PUBLICATION_URL",
    "SCHOLAR_PUBLICATION_URL",
    "SCHOLAR_URL",
  ]
    .map((name) => safeUrl(values[name]))
    .find((u) => u && new URL(u).hostname === "scholar.google.com");
  const source = first([
    "SOURCE_URL",
    "PUBLICATION_SOURCE_URL",
    "PUBLICATION_URL",
    "PUBLICATION_LINK",
    "ARTICLE_URL",
    "PAPER_URL",
    "PUB_URL",
    "URL",
    "LINK",
  ]);
  const doi =
    typeof values.DOI === "string"
      ? values.DOI.trim()
          .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "")
          .replace(/^doi:\s*/i, "")
      : "";
  return (
    google ||
    source ||
    first(["PUBLISHER_URL"]) ||
    (/^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(doi)
      ? "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/")
      : null)
  );
}
const safeError = (error) => diagnostic.error(error);
async function get(route) {
  const r = await fetch(endpoint + route, {
    signal: AbortSignal.timeout(15000),
  });
  diagnostic.equal(r.status, 200, context(route, null, "HTTP status"));
  return r.json();
}
async function all(type) {
  const data = [];
  for (let page = 1; ; page++) {
    const r = await get(`/catalog/${type}?page=${page}&limit=100`);
    diagnostic.equal(
      r.source,
      "oracle",
      context(`/catalog/${type}?page=${page}&limit=100`, null, "source"),
    );
    data.push(...r.data);
    if (page >= r.pagination.totalPages) return data;
  }
}
async function main() {
  fs.mkdirSync(output, { recursive: true });
  for (const url of [
    endpoint + "/health/ready",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ]) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      report.checks.push({
        url,
        status: r.status,
        ...(url.endsWith("/ready") ? { health: await r.json() } : {}),
      });
      diagnostic.equal(r.status, 200, context(url, null, "HTTP status"));
    } catch (e) {
      report.failures.push({
        stage: "HTTP availability",
        url,
        ...safeError(e),
      });
    }
  }
  let connection;
  try {
    connection = await oracle.getConnection({
      user: config.ORACLE_USER,
      password: config.ORACLE_PASSWORD,
      connectString: config.ORACLE_CONNECT_STRING,
    });
    connection.callTimeout = 15000;
    await connection.execute("SET TRANSACTION READ ONLY");
    const query = async (sql) =>
      (
        await connection.execute(
          sql,
          {},
          { outFormat: oracle.OUT_FORMAT_OBJECT },
        )
      ).rows;
    report.columns = await query(
      "SELECT TABLE_NAME,COLUMN_NAME,DATA_TYPE FROM USER_TAB_COLUMNS WHERE TABLE_NAME IN ('HEIS','SCHOLARS','SCHOLARS_EXT','PUBLICATIONS','PUBLICATIONS_EXT','SCHOLAR_PUBLICATIONS','SCHOLAR_RESEARCH_AREAS','RESEARCH_AREAS') ORDER BY TABLE_NAME,COLUMN_ID",
    );
    report.foreignKeys = await query(
      "SELECT c.TABLE_NAME,cc.COLUMN_NAME,r.TABLE_NAME REFERENCED_TABLE FROM USER_CONSTRAINTS c JOIN USER_CONS_COLUMNS cc ON cc.CONSTRAINT_NAME=c.CONSTRAINT_NAME JOIN USER_CONSTRAINTS r ON r.CONSTRAINT_NAME=c.R_CONSTRAINT_NAME WHERE c.CONSTRAINT_TYPE='R' AND c.TABLE_NAME IN ('SCHOLARS','SCHOLARS_EXT','PUBLICATIONS_EXT','SCHOLAR_PUBLICATIONS','SCHOLAR_RESEARCH_AREAS')",
    );
    const scholars = await query(
      "SELECT SCHOLAR_ID,HEI_ID,H_INDEX,SCHOLAR_PROFILE_URL FROM SCHOLARS",
    );
    const publications = await query(
      "SELECT PUBLICATION_ID,RESEARCH_AREA_ID,CITATION_COUNT FROM PUBLICATIONS",
    );
    const authorship = await query(
      "SELECT SCHOLAR_ID,PUBLICATION_ID FROM SCHOLAR_PUBLICATIONS",
    );
    const memberships = await query(
      "SELECT SCHOLAR_ID,RESEARCH_AREA_ID FROM SCHOLAR_RESEARCH_AREAS",
    );
    const universities = await all("universities"),
      areas = await all("research-areas");
    report.universities = [];
    for (const u of universities) {
      const members = scholars.filter((s) => String(s.HEI_ID) === u.id),
        ids = new Set(members.map((s) => s.SCHOLAR_ID));
      const papers = new Set(
        authorship
          .filter((a) => ids.has(a.SCHOLAR_ID))
          .map((a) => a.PUBLICATION_ID),
      );
      const linked = publications.filter((p) => papers.has(p.PUBLICATION_ID)),
        known = linked.filter((p) => p.CITATION_COUNT !== null),
        h = members.filter((s) => s.H_INDEX !== null);
      const expected = {
        scholars: members.length,
        publications: linked.length,
        citations: known.length
          ? known.reduce((sum, p) => sum + p.CITATION_COUNT, 0)
          : null,
        averageScholarHIndex: h.length
          ? h.reduce((sum, s) => sum + s.H_INDEX, 0) / h.length
          : null,
      };
      report.universityUnderTest = {
        id: u.id,
        name: u.name,
        directOracle: expected,
        api: u,
      };
      for (const field of ["scholars", "publications", "citations"])
        diagnostic.equal(
          u[field],
          expected[field],
          context("/catalog/universities", u.id, field),
        );
      if (expected.averageScholarHIndex === null)
        diagnostic.equal(
          u.averageScholarHIndex,
          null,
          context("/catalog/universities", u.id, "averageScholarHIndex"),
        );
      else
        diagnostic.close(
          u.averageScholarHIndex,
          expected.averageScholarHIndex,
          context("/catalog/universities", u.id, "averageScholarHIndex"),
        );
      const detail = await get(`/catalog/universities/${u.id}`);
      for (const key of Object.keys(expected))
        diagnostic.equal(
          detail[key],
          u[key],
          context(`/catalog/universities/${u.id}`, u.id, key),
        );
      const metrics = await get(`/analytics/universities/${u.id}`);
      diagnostic.equal(
        metrics.collectedResearcherCount,
        u.scholars,
        context(
          `/analytics/universities/${u.id}`,
          u.id,
          "collectedResearcherCount",
        ),
      );
      diagnostic.equal(
        metrics.uniquePublicationCount,
        u.publications,
        context(
          `/analytics/universities/${u.id}`,
          u.id,
          "uniquePublicationCount",
        ),
      );
      diagnostic.equal(
        metrics.publicationCitations?.knownTotal,
        u.citations,
        context(
          `/analytics/universities/${u.id}`,
          u.id,
          "publicationCitations.knownTotal",
        ),
      );
      if (expected.averageScholarHIndex === null)
        diagnostic.equal(
          metrics.averageScholarHIndex,
          null,
          context(
            `/analytics/universities/${u.id}`,
            u.id,
            "averageScholarHIndex",
          ),
        );
      else
        diagnostic.close(
          metrics.averageScholarHIndex,
          expected.averageScholarHIndex,
          context(
            `/analytics/universities/${u.id}`,
            u.id,
            "averageScholarHIndex",
          ),
        );
      report.universities.push({
        id: u.id,
        name: u.name,
        directOracle: expected,
        api: u,
        consistent: true,
      });
    }
    report.researchAreas = [];
    for (const area of areas) {
      const memberIds = new Set(
        memberships
          .filter((m) => String(m.RESEARCH_AREA_ID) === area.id)
          .map((m) => m.SCHOLAR_ID),
      );
      const existing = scholars.filter((s) => memberIds.has(s.SCHOLAR_ID));
      const universityIds = new Set(
        existing.map((s) => s.HEI_ID).filter((v) => v !== null),
      );
      const count = publications.filter(
        (p) => String(p.RESEARCH_AREA_ID) === area.id,
      ).length;
      diagnostic.equal(
        area.scholars,
        existing.length,
        context("/catalog/research-areas", area.id, "scholars"),
      );
      diagnostic.equal(
        area.publications,
        count,
        context("/catalog/research-areas", area.id, "publications"),
      );
      diagnostic.equal(
        area.universities,
        universityIds.size,
        context("/catalog/research-areas", area.id, "universities"),
      );
      report.researchAreas.push({
        id: area.id,
        name: area.name,
        scholars: existing.length,
        publications: count,
        universities: universityIds.size,
        consistent: true,
      });
    }
    const has = (table, column) =>
      report.columns.some(
        (c) => c.TABLE_NAME === table && c.COLUMN_NAME === column,
      );
    const identities = has("SCHOLARS", "GOOGLE_SCHOLAR_ID")
      ? await query("SELECT SCHOLAR_ID,GOOGLE_SCHOLAR_ID FROM SCHOLARS")
      : has("SCHOLARS_EXT", "SCHOLAR_ID") &&
          has("SCHOLARS_EXT", "GOOGLE_SCHOLAR_ID")
        ? await query("SELECT SCHOLAR_ID,GOOGLE_SCHOLAR_ID FROM SCHOLARS_EXT")
        : [];
    report.scholarSources = [];
    for (const s of await all("researchers")) {
      const direct = scholars.find((row) => String(row.SCHOLAR_ID) === s.id),
        ids = [
          ...new Set(
            identities
              .filter((row) => String(row.SCHOLAR_ID) === s.id)
              .map((row) => row.GOOGLE_SCHOLAR_ID)
              .filter((value) => value !== null),
          ),
        ];
      const expected = scholarLink(
        direct?.SCHOLAR_PROFILE_URL,
        ids.length === 1 ? ids[0] : null,
      );
      diagnostic.equal(
        s.sourceUrl,
        expected,
        context("/catalog/researchers", s.id, "sourceUrl"),
      );
      report.scholarSources.push({
        id: s.id,
        sourceUrl: s.sourceUrl,
        googleScholarId: s.googleScholarId,
        directOracleSource: expected,
        consistent: true,
      });
    }
    const directPublications = new Map();
    for (const table of ["PUBLICATIONS", "PUBLICATIONS_EXT"]) {
      const columns = report.columns
        .filter(
          (c) =>
            c.TABLE_NAME === table &&
            bibliographicFields.includes(c.COLUMN_NAME) &&
            !["CLOB", "NCLOB", "BLOB"].includes(c.DATA_TYPE),
        )
        .map((c) => c.COLUMN_NAME);
      if (!has(table, "PUBLICATION_ID") || !columns.length) continue;
      const rows = await query(
        "SELECT PUBLICATION_ID," + columns.join(",") + " FROM " + table,
      );
      for (const row of rows) {
        const id = String(row.PUBLICATION_ID),
          values = directPublications.get(id) || {};
        for (const column of columns)
          if (
            row[column] != null &&
            (values[column] == null ||
              (table === "PUBLICATIONS_EXT" &&
                values[column] > row[column] &&
                !has("PUBLICATIONS", column)))
          )
            values[column] = row[column];
        directPublications.set(id, values);
      }
    }
    report.publicationSources = [];
    for (const p of await all("publications")) {
      const expected = publicationLink(directPublications.get(p.id) || {});
      diagnostic.equal(
        p.sourceUrl,
        expected,
        context("/catalog/publications", p.id, "sourceUrl"),
      );
      report.publicationSources.push({
        id: p.id,
        sourceUrl: p.sourceUrl,
        sourceLabel: p.sourceLabel,
        directOracleSource: expected,
        consistent: true,
      });
    }
    report.verifiedScholarLinks = report.scholarSources.filter(
      (s) => s.sourceUrl,
    ).length;
    report.verifiedPublicationLinks = report.publicationSources.filter(
      (p) => p.sourceUrl,
    ).length;
    report.recordSix = await get("/catalog/researchers/6").catch(() => ({
      unavailable: true,
    }));
    const six = scholars.find((row) => String(row.SCHOLAR_ID) === "6");
    report.recordSixOracle = six
      ? {
          scholarId: "6",
          storedProfileUrl: six.SCHOLAR_PROFILE_URL,
          identifierRows: identities.filter(
            (row) => String(row.SCHOLAR_ID) === "6",
          ),
          hasPublicationLinks: authorship.some(
            (row) => String(row.SCHOLAR_ID) === "6",
          ),
        }
      : null;
    report.status = report.failures.length ? "failed" : "passed";
  } catch (e) {
    report.status = "blocked or failed";
    report.failures.push({ stage: "Oracle audit", ...safeError(e) });
  } finally {
    if (connection) {
      await connection.rollback();
      await connection.close();
    }
    fs.writeFileSync(
      path.join(output, "live-oracle-verification.json"),
      JSON.stringify(report, null, 2),
    );
  }
  console.log(
    JSON.stringify(
      {
        status: report.status,
        checks: report.checks,
        failures: report.failures,
        verifiedScholarLinks: report.verifiedScholarLinks ?? 0,
        verifiedPublicationLinks: report.verifiedPublicationLinks ?? 0,
      },
      null,
      2,
    ),
  );
  if (report.failures.length) process.exitCode = 1;
}
main().catch((e) => {
  console.error(safeError(e));
  process.exitCode = 1;
});
