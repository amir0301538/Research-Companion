const assert = require('node:assert/strict');
const { Buffer } = require('node:buffer');
const { readFileSync } = require('node:fs');
const { mkdir, readdir, readFile, writeFile } = require('node:fs/promises');
const { createRequire } = require('node:module');
const { extname, join, resolve } = require('node:path');
const process = require('node:process');
const { chromium, expect } = require('@playwright/test');

const backend = join(__dirname, '../../backend');
const appRequire = createRequire(join(backend, 'package.json'));
const settings = appRequire('dotenv').parse(readFileSync(join(backend, '.env')));
const oracle = appRequire('oracledb');
const api = 'http://127.0.0.1:3000/api/v1';
const catalogue = '/catalog/researchers';
const media = '/media/scholars/';
const origins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
const imageFormats = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const validId = id => typeof id === 'string' && id.length === 12 && /^[A-Za-z0-9_-]{12}$/.test(id);
const eligibility = `s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS
  (SELECT 1 FROM SCHOLAR_PUBLICATIONS p WHERE p.SCHOLAR_ID = s.SCHOLAR_ID)`;

function imageId(row) {
  if (validId(row.GOOGLE_SCHOLAR_ID)) return row.GOOGLE_SCHOLAR_ID;
  const url = typeof row.SCHOLAR_PROFILE_URL === 'string' ? URL.parse(row.SCHOLAR_PROFILE_URL) : null;
  if (!url || !['http:', 'https:'].includes(url.protocol) || url.hostname !== 'scholar.google.com'
    || url.pathname !== '/citations' || url.username || url.password || url.port) return null;
  const users = url.searchParams.getAll('user');
  return users.length === 1 && validId(users[0]) ? users[0] : null;
}

async function get(route) {
  let response;
  try {
    response = await fetch(api + route, { signal: AbortSignal.timeout(10_000) });
  } catch (error) {
    throw new Error(`${route}: ${error.cause?.code ?? error.name}`);
  }
  assert.equal(response.status, 200, route);
  return response;
}

async function oracleScholars(connection) {
  const select = async sql => (await connection.execute(sql, [], { outFormat: oracle.OUT_FORMAT_OBJECT })).rows;
  const [session] = await select("SELECT 1 AS OK, SYS_CONTEXT('USERENV','CURRENT_SCHEMA') AS SCHEMA_NAME FROM DUAL");
  assert.equal(session.OK, 1);
  assert.equal(session.SCHEMA_NAME, settings.ORACLE_USER.toUpperCase());
  const columns = await select(`SELECT TABLE_NAME FROM USER_TAB_COLUMNS
    WHERE TABLE_NAME IN ('SCHOLARS', 'SCHOLARS_EXT') AND COLUMN_NAME = 'GOOGLE_SCHOLAR_ID' ORDER BY TABLE_NAME`);
  const idColumn = columns.some(row => row.TABLE_NAME === 'SCHOLARS') ? 's.GOOGLE_SCHOLAR_ID' : 'NULL AS GOOGLE_SCHOLAR_ID';
  const [count] = await select('SELECT COUNT(*) AS TOTAL FROM SCHOLARS');
  const sql = `SELECT TO_CHAR(s.SCHOLAR_ID) AS ID, s.SCHOLAR_NAME AS NAME, TO_CHAR(s.HEI_ID) AS UNIVERSITY_ID,
      h.HEI_NAME AS UNIVERSITY_NAME, s.PUBLICATION_COUNT AS PUBLICATIONS, s.CITATION_COUNT AS CITATIONS,
      s.H_INDEX, s.SCHOLAR_PROFILE_URL, ${idColumn}
    FROM SCHOLARS s LEFT JOIN HEIS h ON h.HEI_ID = s.HEI_ID WHERE ${eligibility}`;
  const byName = await select(`${sql} ORDER BY s.SCHOLAR_NAME ASC NULLS LAST, s.SCHOLAR_ID ASC`);
  const byHIndex = await select(`${sql} ORDER BY s.H_INDEX DESC NULLS LAST, s.SCHOLAR_ID ASC`);
  assert.ok(byName.length, 'Oracle has no eligible scholars to verify');
  console.log(`Oracle schema ${session.SCHEMA_NAME}. Total scholars ${count.TOTAL}. Eligible scholars ${byName.length}.`);
  console.log(`GOOGLE_SCHOLAR_ID locations: ${columns.map(row => row.TABLE_NAME).join(', ') || 'absent from both tables'}.`);
  return { byName, byHIndex };
}

const comparable = row => ({
  id: row.ID, name: row.NAME, universityId: row.UNIVERSITY_ID, universityName: row.UNIVERSITY_NAME,
  publications: row.PUBLICATIONS, citations: row.CITATIONS, hIndex: row.H_INDEX, googleScholarId: imageId(row),
});

function verifyCatalogue(result, rows, limit, page = 1) {
  const keys = Object.keys(comparable(rows[0]));
  assert.equal(result.source, 'oracle');
  assert.deepEqual(result.pagination, { page, limit, total: rows.length, totalPages: Math.ceil(rows.length / limit) });
  assert.deepEqual(result.data.map(record => Object.fromEntries(keys.map(key => [key, record[key]]))),
    rows.slice((page - 1) * limit, page * limit).map(comparable));
}

async function verifyMedia(rows) {
  assert.ok(settings.SCHOLAR_PROFILE_IMAGES_DIR, 'SCHOLAR_PROFILE_IMAGES_DIR is required for photo acceptance');
  const directory = resolve(backend, settings.SCHOLAR_PROFILE_IMAGES_DIR);
  const files = (await readdir(directory, { withFileTypes: true })).filter(entry => entry.isFile()).map(entry => entry.name).sort();
  const priority = Object.keys(imageFormats);
  const images = new Map();
  for (const suffix of priority) {
    for (const name of files) {
      const id = name.slice(0, -suffix.length);
      if (extname(name).toLowerCase() === suffix && validId(id) && !images.has(id)) images.set(id, name);
    }
  }
  const matched = rows.filter(row => images.has(imageId(row)));
  assert.ok(matched.length, 'No local files match an eligible Oracle scholar ID');
  const withPhoto = matched[0];
  const filename = images.get(imageId(withPhoto));
  const response = await get(media + imageId(withPhoto));
  assert.equal(response.headers.get('content-type'), imageFormats[extname(filename).toLowerCase()]);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(join(directory, filename)));
  const fallback = await get(media + 'default.svg');
  assert.match(fallback.headers.get('content-type'), /^image\/svg\+xml/);
  console.log(`Eligible scholars with exact local matches: ${matched.length}. Without a file: ${rows.length - matched.length}.`);
  return { withPhoto, withoutPhoto: rows.find(row => !images.has(imageId(row))) };
}

async function catalogueResponse(page, action, params = {}) {
  const [response] = await Promise.all([
    page.waitForResponse(response => {
      const url = new URL(response.url());
      return response.request().method() === 'GET' && url.pathname === '/api/v1' + catalogue
        && Object.entries(params).every(([key, value]) => url.searchParams.get(key) === value);
    }),
    action(),
  ]);
  assert.equal(response.status(), 200, response.url());
  assert.equal((await response.allHeaders())['access-control-allow-origin'], new URL(page.url()).origin);
  const result = await response.json();
  assert.equal(result.source, 'oracle');
  return result;
}

async function verifyFilters(page, rows, sample) {
  const university = page.getByRole('checkbox', { name: /^University:/ }).first();
  await expect(university).toBeVisible();
  const universityKey = await university.getAttribute('name');
  const universityId = universityKey.slice('university:'.length);
  const universityResult = await catalogueResponse(page, () => university.check(), { universityIds: universityId });
  assert.equal(universityResult.pagination.total, rows.filter(row => row.UNIVERSITY_ID === universityId).length);
  await expect(page.getByText('Universities: 1 selected', { exact: true })).toBeVisible();
  const clearAll = page.getByRole('button', { name: 'Clear all', exact: true });
  verifyCatalogue(await catalogueResponse(page, () => clearAll.click(), { universityIds: null }), rows, 10);
  await expect(university).not.toBeChecked();

  if (sample.areaIds.length) {
    const id = sample.areaIds[0];
    const area = await (await get(`/catalog/research-areas/${id}`)).json();
    await page.getByRole('button', { name: 'Choose Research area' }).click();
    await page.getByRole('searchbox', { name: 'Find Research area' }).fill(area.name);
    const filtered = await catalogueResponse(page, () => page.getByRole('combobox', { name: 'Research area', exact: true }).selectOption(id), { researchAreaId: id });
    assert.ok(filtered.pagination.total > 0);
    assert.ok(filtered.data.every(record => record.areaIds.includes(id)));
    verifyCatalogue(await catalogueResponse(page, () => page.locator('#reset-filters').click(), { researchAreaId: null }), rows, 10);
    await expect(clearAll).toHaveCount(0);
  }
}

async function verifyAvatar(page, scholar, mediaName) {
  const avatar = page.locator('main').getByRole('img', { name: `${scholar.NAME} profile`, exact: true });
  await expect(avatar).toBeVisible();
  await avatar.scrollIntoViewIfNeeded();
  await expect.poll(() => avatar.evaluate(element => element.complete && element.naturalWidth > 0
    ? new URL(element.currentSrc).pathname : null)).toBe('/api/v1' + media + mediaName);
}

async function verifyBrowser(browser, origin, rows, { withPhoto, withoutPhoto }) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1080 } });
  page.setDefaultTimeout(10_000);
  const failures = [];
  page.on('response', response => {
    if (response.url().startsWith(api) && response.status() >= 500) failures.push(`${response.status()} ${response.url()}`);
  });
  page.on('request', request => {
    if (request.resourceType() === 'image' && /google(?:usercontent)?\./i.test(new URL(request.url()).hostname)) {
      failures.push('External Google image request');
    }
  });
  try {
    const first = await catalogueResponse(page, () => page.goto(origin + '/researchers'));
    verifyCatalogue(first, rows, 10);
    const results = page.locator('#catalog-results');
    await expect(results.getByRole('heading', { level: 3 })).toHaveCount(first.data.length);
    for (const record of first.data) await expect(results.getByRole('heading', { name: record.name, exact: true }).first()).toBeVisible();
    const areaSample = first.data.find(record => record.areaIds.length) ?? first.data[0];
    await verifyFilters(page, rows, areaSample);
    if (first.pagination.totalPages > 1) {
      verifyCatalogue(await catalogueResponse(page, () => page.getByRole('button', { name: 'Next page' }).click(), { page: '2' }), rows, 10, 2);
    }
    const search = page.locator('#scholar-search-input');
    const searched = await catalogueResponse(page, () => search.fill(withPhoto.NAME), { q: withPhoto.NAME.trim(), page: '1' });
    assert.ok(searched.data.some(record => record.id === withPhoto.ID));
    await verifyAvatar(page, withPhoto, imageId(withPhoto));
    const card = results.locator('.group').filter({ has: page.getByRole('heading', { name: withPhoto.NAME, exact: true }) });
    if (withPhoto.UNIVERSITY_NAME) await expect(card.getByText(withPhoto.UNIVERSITY_NAME, { exact: true })).toBeVisible();
    for (const [label, value] of [['H-index', withPhoto.H_INDEX], ['Citations', withPhoto.CITATIONS], ['Publications', withPhoto.PUBLICATIONS]]) {
      const metric = card.getByText(label, { exact: true });
      await expect(metric).toBeVisible();
      if (value != null) {
        const expected = label === 'Citations' ? new Intl.NumberFormat('en-US').format(value) : String(value);
        await expect(metric.locator('..').getByText(expected, { exact: true })).toBeVisible();
      }
    }
    const screenshotBytes = await page.screenshot();
    await card.getByRole('button', { name: 'View Profile' }).click();
    await expect(page).toHaveURL(`${origin}/researchers/${withPhoto.ID}`);
    await verifyAvatar(page, withPhoto, imageId(withPhoto));
    await page.goto(`${origin}/researchers/${withPhoto.ID}`);
    await verifyAvatar(page, withPhoto, imageId(withPhoto));
    if (withoutPhoto) {
      await page.goto(`${origin}/researchers/${withoutPhoto.ID}`);
      await verifyAvatar(page, withoutPhoto, 'default.svg');
    }
    assert.deepEqual(failures, []);
    const folder = join(__dirname, '../test-results/oracle-scholar-catalogue');
    await mkdir(folder, { recursive: true });
    const screenshot = join(folder, `${new URL(origin).hostname}.png`);
    await writeFile(screenshot, screenshotBytes);
    console.log(`Verified ${origin}/researchers. Live catalogue screenshot: ${screenshot}`);
  } finally {
    await page.close();
  }
}

async function main() {
  const ready = await (await get('/health/ready')).json();
  assert.equal(ready.academic.dataMode, 'oracle');
  for (const service of ['academic', 'analytics', 'recommendation', 'user']) assert.equal(ready[service].ready, true, service);
  assert.equal(ready.user.writesEnabled, true);
  const connection = await oracle.getConnection({ user: settings.ORACLE_USER, password: settings.ORACLE_PASSWORD, connectString: settings.ORACLE_CONNECT_STRING });
  const rows = await oracleScholars(connection).finally(() => connection.close());
  for (const [limit, sorting, sorted] of [[1, '', rows.byName], [10, '', rows.byName], [10, '&sortBy=hIndex&sortOrder=desc', rows.byHIndex]]) {
    const route = `${catalogue}?page=1&limit=${limit}${sorting}`;
    verifyCatalogue(await (await get(route)).json(), sorted, limit);
    console.log(`HTTP 200 verified against Oracle for ${route}`);
  }
  const photos = await verifyMedia(rows.byHIndex);
  if (!photos.withoutPhoto) console.log('Oracle contains no eligible scholar without a matching local photo to exercise the live default.');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const origin of origins) await verifyBrowser(browser, origin, rows.byHIndex, photos);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(`Live Oracle catalogue verification failed: ${error.message}`);
  process.exitCode = 1;
});
