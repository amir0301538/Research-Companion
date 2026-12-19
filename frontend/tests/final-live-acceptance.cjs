// Real Windows acceptance only. No route interception, synthetic academic data or NLP operations.
const { chromium, expect } = require("@playwright/test");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const path = require("node:path");
const { createRequire } = require("node:module");
const { pathToFileURL } = require("node:url");
const backendRequire = createRequire(
  path.resolve(__dirname, "../../backend/package.json"),
);
const oracle = backendRequire("oracledb");
const config = backendRequire("dotenv").parse(
  fs.readFileSync(path.resolve(__dirname, "../../backend/.env")),
);
const output = path.resolve(
  process.env.RC_ACCEPTANCE_OUTPUT_DIR ||
    path.resolve(__dirname, "../../output/final-live-acceptance-20261206"),
);
const endpoint = "http://127.0.0.1:3000/api/v1";
const report = {
  startedAt: new Date().toISOString(),
  mode: "LIVE; no request interception",
  scope:
    process.env.RC_APPROVED_PROFILE_PERSISTENCE === "true"
      ? "academic and approved profile acceptance"
      : "read-only academic acceptance; profile not requested",
  origins: [],
  profileRestorations: [],
};
const password = process.env.RC_APPROVED_TEST_PASSWORD;
const sanitize = (value) =>
  password ? String(value).replaceAll(password, "[REDACTED]") : String(value);
const format = (value) =>
  typeof value === "number" && Number.isFinite(value)
    ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(value)
    : "Not available";
async function api(route, token, body) {
  const response = await fetch(endpoint + route, {
    method: body ? "PATCH" : "GET",
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${route}`);
  return response.json();
}
async function catalog(type) {
  const all = [];
  for (let page = 1; ; page++) {
    const response = await api(`/catalog/${type}?limit=100&page=${page}`);
    if (response.source !== "oracle") throw new Error("Oracle mode required");
    all.push(...response.data);
    if (page >= response.pagination.totalPages) return all;
  }
}
async function capture(page, result, label) {
  const file = path.join(output, "screenshots", `${result.index}-${label}.png`);
  await page.screenshot({ path: file, fullPage: true });
  result.screenshots.push(file);
}
async function stage(result, name, run) {
  try {
    const evidence = await run();
    result.checks.push({ name, status: "passed", evidence });
  } catch (error) {
    result.checks.push({
      name,
      status: "failed",
      error: sanitize(error.message).split("\n").slice(0, 6).join("\n"),
    });
  }
}
async function sourceNavigation(page, url) {
  const link = page
    .locator(`main a[target="_blank"]`)
    .filter({ has: page.locator('[aria-hidden="true"]') });
  const candidate = link.filter({ visible: true });
  // Match exact stored destination through the actual href, independently of button wording.
  const anchors = await candidate.all();
  let target;
  for (const anchor of anchors)
    if ((await anchor.getAttribute("href")) === url) {
      target = anchor;
      break;
    }
  if (!target)
    throw new Error("No visible external anchor for stored Oracle URL");
  await expect(target).toHaveAttribute("rel", "noopener noreferrer");
  const requestPromise = page.context().waitForEvent("request", {
    predicate: (request) =>
      request.isNavigationRequest() && request.url() === url,
    timeout: 15000,
  });
  const popupPromise = page.waitForEvent("popup", { timeout: 15000 });
  await target.click();
  const popup = await popupPromise;
  let destinationRequested = false;
  try {
    await requestPromise;
    destinationRequested = true;
  } catch {
    /* Report destination assertion separately from remote loading. */
  }
  try {
    await popup.waitForLoadState("domcontentloaded", { timeout: 10000 });
  } catch {
    /* Scholar may block automation. */
  }
  const observedUrl = popup.url();
  await popup.close();
  if (!destinationRequested && observedUrl !== url)
    throw new Error("Expected external destination was not opened");
  return {
    expectedUrl: url,
    observedUrl,
    destinationRequested,
    externalPageContentVerified: false,
    note: "Destination opening verified; this does not certify Google Scholar/publisher content or bypass their automation restrictions.",
  };
}
async function login(page, origin) {
  await page.goto(origin + "/profile");
  await page.locator("#scholar-email").fill(process.env.RC_APPROVED_TEST_EMAIL);
  await page.locator("#scholar-password").fill(password);
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url() === endpoint + "/auth/login" &&
      response.request().method() === "POST",
  );
  await page.locator("form button[type=submit]").click();
  const response = await responsePromise;
  if (response.status() !== 201)
    throw new Error("Test-account login HTTP " + response.status());
  const session = await response.json();
  await expect(
    page.getByRole("heading", { name: "My Profile", exact: true }),
  ).toBeVisible();
  return session;
}
async function restoreProfile(connection, accountId, token, original) {
  const read = async () => {
    const [row] = (
      await connection.execute(
        "SELECT SCHOLAR_NAME FROM SCHOLARS WHERE SCHOLAR_ID=TO_NUMBER(:id)",
        { id: accountId },
        { outFormat: oracle.OUT_FORMAT_OBJECT },
      )
    ).rows;
    assert.ok(row, "Test account missing during restoration");
    return row.SCHOLAR_NAME;
  };
  if ((await read()) === original)
    return "original name already unchanged; independently read from Oracle";
  await api("/users/me/profile", token, { name: original });
  assert.equal(
    (await api("/auth/me", token)).name,
    original,
    "Restored API name differs",
  );
  assert.equal(await read(), original, "Restoration not reflected in Oracle");
  return "restored and independently read from Oracle";
}
async function profileJourney(page, origin, result) {
  if (
    !process.env.RC_APPROVED_TEST_EMAIL ||
    !password ||
    process.env.RC_APPROVED_PROFILE_PERSISTENCE !== "true"
  )
    throw new Error(
      "Profile persistence requires the explicit -TestProfilePersistence option and private credentials for an existing dedicated test account.",
    );
  if (!/@example\.test$/i.test(process.env.RC_APPROVED_TEST_EMAIL))
    throw new Error(
      "Real account data excluded; use the authorized dedicated example.test account.",
    );
  let session = await login(page, origin),
    token = session.accessToken,
    original,
    accountId,
    changed = false,
    connection;
  try {
    const profile = await api("/auth/me", token);
    if (profile.role !== "USER" || !/^scholar:\d+$/.test(profile.id))
      throw new Error("Scholar-role test account required");
    connection = await oracle.getConnection({
      user: config.ORACLE_USER,
      password: config.ORACLE_PASSWORD,
      connectString: config.ORACLE_CONNECT_STRING,
    });
    connection.callTimeout = 15000;
    accountId = profile.id.split(":")[1];
    const readAccount = async () => {
      const rows = (
        await connection.execute(
          "SELECT SCHOLAR_NAME, SCHOLAR_PROFILE_URL, (SELECT COUNT(*) FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID=s.SCHOLAR_ID) AS ACADEMIC_PUBLICATIONS FROM SCHOLARS s WHERE SCHOLAR_ID=TO_NUMBER(:id) AND LOWER(EMAIL)=:email",
          {
            id: accountId,
            email: process.env.RC_APPROVED_TEST_EMAIL.toLowerCase(),
          },
          { outFormat: oracle.OUT_FORMAT_OBJECT },
        )
      ).rows;
      if (rows.length !== 1)
        throw new Error(
          "Approved account did not match exactly one Oracle row",
        );
      return rows[0];
    };
    const before = await readAccount();
    if (
      before.SCHOLAR_PROFILE_URL !== null ||
      before.ACADEMIC_PUBLICATIONS !== 0
    )
      throw new Error(
        "Test account is linked to academic data; refusing profile changes",
      );
    original = before.SCHOLAR_NAME;
    const preferences = await api("/users/me/preferences", token),
      history = await api(
        "/users/me/recommendation-history?page=1&limit=1",
        token,
      );
    await expect(page.locator(".profile-stat-value")).toHaveText(
      [
        preferences.interests.length,
        preferences.researchers.length,
        preferences.publications.length,
        history.pagination.total,
      ].map(String),
    );
    await expect(page.locator(".profile-identity h2")).toHaveText(original);
    await capture(page, result, "my-profile");
    await page
      .getByRole("button", { name: "Edit Profile", exact: true })
      .first()
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await capture(page, result, "edit-profile");
    const input = page.getByLabel("Full name", { exact: true });
    await expect(input).toHaveValue(original);
    await expect(
      page.getByLabel("Email address", { exact: true }),
    ).toHaveAttribute("readonly", "");
    await input.fill("   ");
    await page
      .getByRole("button", { name: "Save Changes", exact: true })
      .click();
    await expect(page.getByRole("alert")).toContainText("between 1 and 100");
    await capture(page, result, "profile-validation");
    const updated =
      "RC Acceptance " +
      new Date()
        .toISOString()
        .replace(/[^0-9]/g, "")
        .slice(0, 14);
    await input.fill(updated);
    const saved = page.waitForResponse(
      (response) =>
        response.url() === endpoint + "/users/me/profile" &&
        response.request().method() === "PATCH",
    );
    changed = true;
    await page
      .getByRole("button", { name: "Save Changes", exact: true })
      .click();
    if ((await saved).status() !== 200)
      throw new Error(
        "Profile PATCH failed; existing write policy is unchanged",
      );
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator(".profile-identity h2")).toHaveText(updated);
    await expect(page.locator(".header-account")).toContainText(updated);
    await expect(page.locator("aside")).toContainText(updated);
    if ((await readAccount()).SCHOLAR_NAME !== updated)
      throw new Error("Successful UI update did not persist in Oracle");
    await capture(page, result, "profile-update-persisted");
    await page.reload();
    session = await login(page, origin);
    token = session.accessToken;
    await expect(page.locator(".profile-identity h2")).toHaveText(updated);
    await page.getByRole("button", { name: "Sign out", exact: true }).click();
    session = await login(page, origin);
    token = session.accessToken;
    await expect(page.locator(".profile-identity h2")).toHaveText(updated);
    const widths = [];
    for (const width of [1440, 1280, 1024, 768, 375]) {
      await page.setViewportSize({ width, height: 1000 });
      if (
        !(await page.evaluate(
          () =>
            globalThis.document.documentElement.scrollWidth <=
            globalThis.innerWidth,
        ))
      )
        throw new Error("Profile horizontal overflow at " + width);
      await page
        .getByRole("button", { name: "Edit Profile", exact: true })
        .first()
        .click();
      await expect(input).toBeVisible();
      const box = await page.getByRole("dialog").boundingBox();
      if (box.width > width) throw new Error("Dialog exceeds viewport");
      await page.getByRole("button", { name: "Cancel", exact: true }).click();
      widths.push(width);
      if (width === 375) await capture(page, result, "mobile-profile");
    }
    return {
      oracleAccountId: accountId,
      profilePersisted: true,
      refreshAndReloginVerified: true,
      widths,
      activityCountsVerified: true,
    };
  } finally {
    if (changed && original !== undefined) {
      try {
        const restoration = await restoreProfile(
          connection,
          accountId,
          token,
          original,
        );
        report.profileRestorations.push({ origin, status: restoration });
      } catch (error) {
        report.profileRestorations.push({
          origin,
          status: "FAILED",
          originalName: original,
          error: sanitize(error.message),
        });
        result.failures.push(
          "Test-account name restoration failed; inspect profileRestorations",
        );
      }
    }
    if (connection) await connection.close();
  }
}
async function main() {
  fs.mkdirSync(path.join(output, "screenshots"), { recursive: true });
  const browser = await chromium.launch({
    executablePath:
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  try {
    for (const [index, origin] of [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ].entries()) {
      const context = await browser.newContext({
          viewport: { width: 1440, height: 1000 },
        }),
        page = await context.newPage();
      page.setDefaultTimeout(15000);
      const result = {
        index: index + 1,
        origin,
        checks: [],
        screenshots: [],
        failures: [],
      };
      report.origins.push(result);
      try {
        await page.goto(origin + "/universities", {
          waitUntil: "domcontentloaded",
          timeout: 20000,
        });
      } catch (error) {
        result.failures.push(
          sanitize(error.message).split("\n").slice(0, 3).join("\n"),
        );
        await capture(page, result, "browser-access-failed").catch(() => {});
        await context.close();
        continue;
      }
      await stage(result, "Gateway and all downstream readiness", async () => {
        const health = await api("/health/ready");
        for (const name of ["academic", "analytics", "recommendation", "user"])
          if (!health[name]?.ready || health[name].dataMode !== "oracle")
            throw new Error(name + " not Oracle-ready");
        return health;
      });
      let universities, areas, scholars, papers;
      await stage(result, "Independent Oracle audit precondition", async () => {
        const audit = JSON.parse(
          fs.readFileSync(
            path.join(output, "live-oracle-verification.json"),
            "utf8",
          ),
        );
        if (audit.status !== "passed")
          throw new Error(
            "Direct Oracle/API audit has not passed; refusing live acceptance claim",
          );
        universities = await catalog("universities");
        areas = await catalog("research-areas");
        scholars = await catalog("researchers");
        papers = await catalog("publications");
        return {
          universities: universities.length,
          areas: areas.length,
          scholarSourceRows: audit.scholarSources.length,
          publicationSourceRows: audit.publicationSources.length,
        };
      });
      if (universities && areas) {
        await stage(
          result,
          "University directory, details and real metrics",
          async () => {
            const university =
              universities.find((u) => u.scholars > 0) || universities[0];
            if (!university) throw new Error("No university records");
            await page.locator("#univ-search-input").fill(university.name);
            const heading = page.getByRole("heading", {
              name: university.name,
              exact: true,
            });
            await expect(heading).toBeVisible();
            const card = heading.locator(
              'xpath=ancestor::div[contains(concat(" ",normalize-space(@class)," ")," group ")][1]',
            );
            const metrics = card.locator(".grid > div");
            for (const [i, key] of [
              "scholars",
              "publications",
              "citations",
              "averageScholarHIndex",
            ].entries())
              await expect(metrics.nth(i).locator("span").nth(1)).toHaveText(
                format(university[key]),
              );
            await capture(page, result, "universities");
            await card
              .getByRole("link", { name: "View Scholars", exact: true })
              .click();
            await expect(page).toHaveURL(
              new RegExp("university=" + university.id),
            );
            await page.goto(origin + "/universities/" + university.id);
            await expect(page.locator("dl dd")).toHaveText(
              [
                "scholars",
                "publications",
                "citations",
                "averageScholarHIndex",
              ].map((k) => format(university[k])),
            );
            await capture(page, result, "university-detail");
            await page
              .getByRole("button", { name: "Research Areas", exact: true })
              .click();
            await expect(
              page.getByRole("heading", {
                name: "Associated research areas",
                exact: true,
              }),
            ).toBeVisible();
            return {
              universityId: university.id,
              scholars: university.scholars,
              uniquePublications: university.publications,
              citations: university.citations,
              averageScholarHIndex: university.averageScholarHIndex,
            };
          },
        );
        await stage(
          result,
          "Research-area icons, relationship counts and details",
          async () => {
            const area = areas.find((a) => a.scholars > 0) || areas[0];
            if (!area) throw new Error("No research areas");
            await page.goto(origin + "/research-areas");
            await page.locator("#areaSearchInput").fill(area.name);
            const heading = page.getByRole("heading", {
              name: area.name,
              exact: true,
            });
            await expect(heading).toBeVisible();
            const card = heading.locator(
              'xpath=ancestor::div[contains(concat(" ",normalize-space(@class)," ")," group ")][1]',
            );
            await expect(
              card.locator("[data-research-area-icon]"),
            ).toBeVisible();
            await expect(card).toContainText(
              format(area.scholars) + " associated",
            );
            await expect(card).toContainText(
              format(area.publications) + " classified",
            );
            await expect(page.locator("main")).not.toContainText("null active");
            await capture(page, result, "research-areas");
            await card
              .getByRole("button", { name: "Explore Area", exact: true })
              .click();
            await expect(page.locator("dl dd")).toHaveText([
              format(area.scholars),
              format(area.publications),
              format(area.universities),
              format(area.citations),
            ]);
            await capture(page, result, "research-area-detail");
            const { getResearchAreaIcon } = await import(
              pathToFileURL(
                path.resolve(__dirname, "../src/utils/researchAreaIcon.js"),
              ).href
            );
            const unknown = areas.find(
              (a) => getResearchAreaIcon(a.name) === "menu_book",
            );
            if (unknown) {
              await page.goto(origin + "/research-areas/" + unknown.id);
              await expect(
                page.locator("[data-research-area-icon]"),
              ).toHaveText("menu_book");
              await capture(page, result, "existing-area-fallback-icon");
            }
            return {
              areaId: area.id,
              scholars: area.scholars,
              classifiedPublications: area.publications,
              fallbackOnExistingArea: unknown
                ? { id: unknown.id, name: unknown.name }
                : "No existing taxonomy row requires fallback; no artificial Oracle record was added",
            };
          },
        );
        await stage(
          result,
          "Oracle-backed scholar links, record 6 and local photograph",
          async () => {
            const selected = scholars.filter((s) => s.sourceUrl).slice(0, 3),
              evidence = [];
            const six = await api("/catalog/researchers/6").catch(() => null);
            if (six && !selected.some((s) => s.id === "6"))
              selected.unshift(six);
            for (const scholar of selected) {
              await page.goto(origin + "/researchers/" + scholar.id);
              await expect(
                page
                  .getByRole("heading", { name: scholar.name, exact: true })
                  .first(),
              ).toBeVisible();
              await capture(page, result, "scholar-" + scholar.id + "-source");
              if (scholar.sourceUrl)
                evidence.push({
                  id: scholar.id,
                  ...(await sourceNavigation(page, scholar.sourceUrl)),
                });
              else {
                await expect(page.locator("main")).toContainText(
                  "Academic source unavailable",
                );
                evidence.push({ id: scholar.id, missingSourceHandled: true });
              }
              if (scholar.googleScholarId) {
                const imageDirectory = config.SCHOLAR_PROFILE_IMAGES_DIR
                  ? path.resolve(
                      __dirname,
                      "../../backend",
                      config.SCHOLAR_PROFILE_IMAGES_DIR,
                    )
                  : null;
                const expectedFile = imageDirectory
                  ? [".jpg", ".jpeg", ".png", ".webp"]
                      .map((ext) =>
                        path.join(
                          imageDirectory,
                          scholar.googleScholarId + ext,
                        ),
                      )
                      .find((file) => fs.existsSync(file))
                  : null;
                if (expectedFile) {
                  const media = await fetch(
                    endpoint + "/media/scholars/" + scholar.googleScholarId,
                    { signal: AbortSignal.timeout(15000) },
                  );
                  assert.equal(media.status, 200, "Local media status");
                  const bytes = Buffer.from(await media.arrayBuffer());
                  assert.ok(
                    bytes.equals(fs.readFileSync(expectedFile)),
                    "Media bytes differ from local profile image",
                  );
                  evidence.push({
                    id: scholar.id,
                    localImageByteMatch: true,
                    sha256: crypto
                      .createHash("sha256")
                      .update(bytes)
                      .digest("hex"),
                  });
                }
                const photo = page.locator("main img").first();
                if (await photo.count()) {
                  await expect
                    .poll(() =>
                      photo.evaluate(
                        (element) =>
                          element.complete && element.naturalWidth > 0,
                      ),
                    )
                    .toBe(true);
                  evidence.push({
                    id: scholar.id,
                    decodedImage: await photo.getAttribute("src"),
                  });
                }
              }
            }
            if (!selected.length)
              throw new Error("No actual scholar source can be exercised");
            const missing = scholars.find((s) => !s.sourceUrl);
            if (missing) {
              await page.goto(origin + "/researchers/" + missing.id);
              await expect(page.locator("main")).toContainText(
                "Academic source unavailable",
              );
            }
            return {
              recordSix: six
                ? {
                    id: six.id,
                    googleScholarId: six.googleScholarId,
                    sourceUrl: six.sourceUrl,
                  }
                : "Not discoverable; API result must be reviewed",
              evidence,
            };
          },
        );
        await stage(
          result,
          "Oracle-backed publication sources and genuine missing links",
          async () => {
            const evidence = [];
            for (const paper of papers.filter((p) => p.sourceUrl).slice(0, 3)) {
              await page.goto(origin + "/publications/" + paper.id);
              await expect(
                page
                  .getByRole("heading", { name: paper.title, exact: true })
                  .first(),
              ).toBeVisible();
              await capture(
                page,
                result,
                "publication-" + paper.id + "-source",
              );
              evidence.push({
                id: paper.id,
                ...(await sourceNavigation(page, paper.sourceUrl)),
              });
            }
            const missing = papers.find((p) => !p.sourceUrl);
            if (missing) {
              await page.goto(origin + "/publications/" + missing.id);
              await expect(page.locator("main")).toContainText(
                "Academic source unavailable",
              );
            }
            if (!evidence.length)
              throw new Error(
                "No stored publication source was available for an actual navigation check",
              );
            return {
              links: evidence,
              missingSourceRecord: missing?.id ?? null,
            };
          },
        );
      }
      if (process.env.RC_APPROVED_PROFILE_PERSISTENCE === "true")
        await stage(
          result,
          "Actual profile, Oracle persistence, refresh, re-login and responsive layouts",
          () => profileJourney(page, origin, result),
        );
      else
        result.checks.push({
          name: "Profile persistence",
          status: "not-requested",
          reason:
            "Separate approved test-account phase; no account changes attempted.",
        });
      result.status =
        result.failures.length ||
        result.checks.some(
          (check) => !["passed", "not-requested"].includes(check.status),
        )
          ? "incomplete"
          : "passed";
      if (result.status === "incomplete")
        await capture(page, result, "acceptance-failure").catch(() => {});
      await context.close();
    }
  } finally {
    await browser.close();
    report.status =
      report.origins.length === 2 &&
      report.origins.every((origin) => origin.status === "passed")
        ? "passed"
        : "incomplete";
    report.fullAcceptance =
      report.status === "passed" &&
      process.env.RC_APPROVED_PROFILE_PERSISTENCE === "true";
    report.finishedAt = new Date().toISOString();
    fs.writeFileSync(
      path.join(output, "live-browser-verification.json"),
      JSON.stringify(report, null, 2),
    );
  }
  console.log(JSON.stringify(report, null, 2));
  if (report.status !== "passed") process.exitCode = 1;
}
main().catch((error) => {
  const failure = {
    status: "incomplete",
    error: sanitize(error.message).split("\n")[0],
  };
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(
    path.join(output, "browser-run-failed.json"),
    JSON.stringify(failure, null, 2),
  );
  console.error(failure.error);
  process.exitCode = 1;
});
