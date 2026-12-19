// Live acceptance only: never intercepts requests or supplies fixture responses.
const { chromium, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const output = path.resolve(
  __dirname,
  "../../output/academic-regression-20261205",
);
const api = "http://127.0.0.1:3000/api/v1";
const report = {
  startedAt: new Date().toISOString(),
  mode: "actual application; no interception",
  origins: [],
};
async function get(route) {
  const r = await fetch(api + route, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error("HTTP " + r.status + " " + route);
  return r.json();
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
      const result = { origin, checks: [], screenshots: [], failures: [] };
      report.origins.push(result);
      const page = await browser.newPage({
        viewport: { width: 1440, height: 1000 },
      });
      try {
        await page.goto(origin + "/universities", {
          waitUntil: "networkidle",
          timeout: 20000,
        });
        await expect(page.locator("#catalog-results")).toBeVisible();
        const health = await get("/health/ready");
        result.health = health;
        const universities = await get("/catalog/universities?limit=100");
        if (universities.source !== "oracle")
          throw new Error("Oracle mode required");
        const university =
          universities.data.find((u) => u.scholars > 0) || universities.data[0];
        const capture = async (name) => {
          const file = path.join(
            output,
            "screenshots",
            `${index + 1}-${name}.png`,
          );
          await page.screenshot({ path: file, fullPage: true });
          result.screenshots.push(file);
        };
        await expect(page.locator("main")).toContainText(university.name);
        await capture("universities");
        await page.goto(origin + "/universities/" + university.id);
        await expect(
          page.getByRole("heading", { name: university.name, exact: true }),
        ).toBeVisible();
        const values = page.locator("dl dd");
        await expect(values.nth(0)).toHaveText(String(university.scholars));
        await capture("university-detail");
        await page
          .getByRole("button", { name: "Research Areas", exact: true })
          .click();
        result.checks.push("University metrics and associated-area tab");
        await page.goto(origin + "/research-areas");
        await expect(
          page.locator("[data-research-area-icon]").first(),
        ).toBeVisible();
        await expect(page.locator("main")).not.toContainText("null active");
        await capture("research-areas");
        const areas = await get("/catalog/research-areas?limit=100");
        const area = areas.data.find((a) => a.scholars > 0) || areas.data[0];
        await page.goto(origin + "/research-areas/" + area.id);
        await expect(
          page.getByRole("heading", { name: area.name, exact: true }),
        ).toBeVisible();
        await expect(page.locator("dl dd").first()).toHaveText(
          String(area.scholars),
        );
        await capture("research-area-detail");
        const scholars = await get("/catalog/researchers?limit=100");
        const six = await get("/catalog/researchers/6").catch(() => null);
        const scholar = six?.sourceUrl
          ? six
          : scholars.data.find((s) => s.sourceUrl);
        if (scholar) {
          await page.goto(origin + "/researchers/" + scholar.id);
          const link = page
            .locator('main a[target="_blank"]')
            .filter({ hasText: "View Google Scholar" });
          await expect(link).toHaveAttribute("href", scholar.sourceUrl);
          const popupPromise = page.waitForEvent("popup");
          await link.click();
          const popup = await popupPromise;
          await popup
            .waitForURL((url) => url.href.startsWith(scholar.sourceUrl))
            .catch(() => {});
          result.checks.push({
            scholarId: scholar.id,
            sourceUrl: scholar.sourceUrl,
            openedUrl: popup.url(),
            externalPageContentVerified: false,
          });
          await popup.close();
          await capture("scholar-source-link");
        }
        const papers = await get("/catalog/publications?limit=100");
        const paper = papers.data.find((p) => p.sourceUrl);
        if (paper) {
          await page.goto(origin + "/publications/" + paper.id);
          const link = page.locator('main a[target="_blank"]').first();
          await expect(link).toHaveAttribute("href", paper.sourceUrl);
          await capture("publication-source-link");
        } else
          result.checks.push(
            "No linked publication among first 100; no substitute source used",
          );
        // Only caller-provided credentials for an existing approved test account may enable profile writes.
        if (
          process.env.RC_APPROVED_TEST_EMAIL &&
          process.env.RC_APPROVED_TEST_PASSWORD
        ) {
          await page.goto(origin + "/profile");
          await page
            .locator("#scholar-email")
            .fill(process.env.RC_APPROVED_TEST_EMAIL);
          await page
            .locator("#scholar-password")
            .fill(process.env.RC_APPROVED_TEST_PASSWORD);
          await page.locator("form button[type=submit]").click();
          await expect(
            page.getByRole("heading", { name: "My Profile", exact: true }),
          ).toBeVisible();
          await capture("my-profile");
          await page
            .getByRole("button", { name: "Edit Profile", exact: true })
            .first()
            .click();
          await expect(page.getByRole("dialog")).toBeVisible();
          await capture("edit-profile");
          const name = page.getByLabel("Full name", { exact: true }),
            original = await name.inputValue();
          await name.fill("   ");
          await page
            .getByRole("button", { name: "Save Changes", exact: true })
            .click();
          await expect(page.getByRole("alert")).toBeVisible();
          await capture("profile-validation");
          await name.fill(original);
          await page
            .getByRole("button", { name: "Cancel", exact: true })
            .click();
          for (const width of [1440, 1280, 1024, 768, 375]) {
            await page.setViewportSize({ width, height: 1000 });
            if (
              !(await page.evaluate(
                () =>
                  globalThis.document.documentElement.scrollWidth <=
                  globalThis.innerWidth,
              ))
            )
              throw new Error("Profile overflow at " + width);
            if (width === 375) await capture("mobile-profile");
          }
          result.checks.push(
            "Authenticated profile and validation; no persistence write requested by this script",
          );
        } else
          result.checks.push(
            "Profile acceptance pending approved test-account credentials",
          );
        result.status = "passed available checks";
      } catch (e) {
        result.status = "blocked or failed";
        result.failures.push(e.message.split("\n").slice(0, 4).join("\n"));
        try {
          const file = path.join(
            output,
            "screenshots",
            `${index + 1}-browser-access-blocked.png`,
          );
          await page.screenshot({ path: file, fullPage: true });
          result.screenshots.push(file);
        } catch {
          /* Preserve original access failure. */
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
    fs.writeFileSync(
      path.join(output, "live-browser-verification.json"),
      JSON.stringify(report, null, 2),
    );
  }
  console.log(JSON.stringify(report, null, 2));
  if (report.origins.some((r) => r.failures.length)) process.exitCode = 1;
}
main().catch((e) => {
  console.error(e.message.split("\n")[0]);
  process.exitCode = 1;
});
