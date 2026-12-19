// Controlled component integration tests. These are NOT live Oracle acceptance evidence.
const { test, expect } = require("@playwright/test");
const { join, extname } = require("node:path");
const root = join(__dirname, "../dist");
const origin = "http://127.0.0.1:5173";
const pageOf = (data) => ({
  source: "mock",
  data,
  pagination: { page: 1, limit: 10, total: data.length, totalPages: 1 },
});
async function wire(page, { failure = false } = {}) {
  let member = {
    id: "scholar:900",
    name: "UI Test Member",
    email: "ui-test@example.test",
    role: "USER",
  };
  let patches = 0;
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/api/v1/")) {
      const p = url.pathname.slice(7),
        method = route.request().method();
      const headers = {
        "access-control-allow-origin": origin,
        "access-control-allow-headers": "content-type, authorization",
        "access-control-allow-methods": "GET,POST,PATCH,OPTIONS",
      };
      if (method === "OPTIONS") return route.fulfill({ status: 204, headers });
      let data;
      if (p === "/auth/login")
        data = { accessToken: "unit-test-token", user: member };
      else if (p === "/auth/me") data = member;
      else if (p === "/users/me/profile") {
        patches++;
        if (failure)
          return route.fulfill({
            status: 503,
            headers,
            json: { message: "Test failure" },
          });
        member = { ...member, ...route.request().postDataJSON() };
        data = member;
      } else if (p === "/users/me/preferences")
        data = {
          interests: [{ id: "1" }],
          researchers: [{ id: "2" }, { id: "3" }],
          publications: [{ id: "4" }],
        };
      else if (p === "/users/me/recommendation-history")
        data = { ...pageOf([]), pagination: { total: 7 } };
      else if (p === "/catalog/research-areas/1")
        data = {
          id: "1",
          name: "Artificial Intelligence",
          scholars: 2,
          publications: 3,
        };
      else if (p === "/catalog/research-areas")
        data = pageOf([
          { id: "1", name: "A.I", scholars: 2, publications: 3 },
          { id: "2", name: "New discipline", scholars: 0, publications: 0 },
        ]);
      else if (p === "/dashboard/overview")
        data = {
          researchers: 3,
          publications: 4,
          universities: 2,
          researchAreas: 2,
        };
      else data = pageOf([]);
      return route.fulfill({ headers, json: data });
    }
    if (url.origin === origin) {
      if (route.request().isNavigationRequest())
        return route.fulfill({
          path: join(root, "index.html"),
          contentType: "text/html",
        });
      const type = {
        ".js": "text/javascript",
        ".css": "text/css",
        ".woff2": "font/woff2",
        ".svg": "image/svg+xml",
      }[extname(url.pathname)];
      if (type)
        return route.fulfill({
          path: join(root, url.pathname),
          contentType: type,
        });
    }
    return route.abort();
  });
  return { patches: () => patches };
}
async function login(page) {
  await page.goto(origin + "/profile");
  await page.locator("#scholar-email").fill("ui-test@example.test");
  await page.locator("#scholar-password").fill("controlled-test-password");
  await page.locator("form button[type=submit]").click();
  await expect(
    page.getByRole("heading", { name: "My Profile", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".profile-identity h2")).toHaveText(
    "UI Test Member",
  );
}
test("controlled profile shows real response counts, validates and updates shared state", async ({
  page,
}) => {
  const control = await wire(page);
  await login(page);
  await expect(page.locator(".profile-stat-value")).toHaveText([
    "1",
    "2",
    "1",
    "7",
  ]);
  await expect(page.locator(".profile-interest-tags")).toContainText(
    "Artificial Intelligence",
  );
  await page
    .getByRole("button", { name: "Edit Profile", exact: true })
    .first()
    .click();
  await expect(
    page.getByLabel("Email address", { exact: true }),
  ).toHaveAttribute("readonly", "");
  const name = page.getByLabel("Full name", { exact: true });
  await expect(name).toHaveValue("UI Test Member");
  await name.fill("   ");
  await page.getByRole("button", { name: "Save Changes", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("between 1 and 100");
  expect(control.patches()).toBe(0);
  await name.fill("Updated Test Member");
  await page.getByRole("button", { name: "Save Changes", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "Profile updated successfully." }),
  ).toBeVisible();
  await expect(page.locator(".profile-identity h2")).toHaveText(
    "Updated Test Member",
  );
  await expect(page.locator(".header-account")).toContainText(
    "Updated Test Member",
  );
  await expect(page.locator("aside")).toContainText("Updated Test Member");
  expect(control.patches()).toBe(1);
});
test("controlled profile retains unsaved form and reports failed updates honestly", async ({
  page,
}) => {
  await wire(page, { failure: true });
  await login(page);
  await page
    .getByRole("button", { name: "Edit Profile", exact: true })
    .first()
    .click();
  await page
    .getByLabel("Full name", { exact: true })
    .fill("Unsaved Test Member");
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("unsaved changes");
  await page.getByRole("button", { name: "Keep editing", exact: true }).click();
  await page.getByRole("button", { name: "Save Changes", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(
    "temporarily unavailable",
  );
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue(
    "Unsaved Test Member",
  );
  await expect(page.locator(".profile-identity h2")).toHaveText(
    "UI Test Member",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Discard changes", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("controlled profile is usable at the five requested widths", async ({
  page,
}) => {
  await wire(page);
  await login(page);
  for (const width of [1440, 1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(page.locator(".profile-identity h2")).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          globalThis.document.documentElement.scrollWidth <=
          globalThis.innerWidth,
      ),
    ).toBe(true);
    await page
      .getByRole("button", { name: "Edit Profile", exact: true })
      .first()
      .click();
    await expect(page.getByLabel("Full name", { exact: true })).toBeVisible();
    const box = await page.getByRole("dialog").boundingBox();
    expect(box.width).toBeLessThanOrEqual(width);
    await page.getByRole("button", { name: "Cancel", exact: true }).click();
  }
});
test("controlled research cards render icon families and genuine zero counts", async ({
  page,
}) => {
  await wire(page);
  await page.goto(origin + "/research-areas");
  await expect(page.locator("[data-research-area-icon]")).toHaveCount(2);
  await expect(page.locator("[data-research-area-icon]").first()).toHaveText(
    "psychology",
  );
  await expect(page.locator("[data-research-area-icon]").last()).toHaveText(
    "menu_book",
  );
  await expect(page.getByText("3 classified", { exact: true })).toBeVisible();
  await expect(page.getByText("0 classified", { exact: true })).toBeVisible();
  await expect(page.locator("main")).not.toContainText("null active");
});
