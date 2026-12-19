// Live, read-only academic verification using local app-signed test sessions.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { setTimeout: wait } = require('node:timers/promises');
const { chromium, expect } = require('@playwright/test');
const backend = resolve(__dirname, '../../backend');
const backendRequire = createRequire(resolve(backend, 'package.json'));
const { JwtService } = backendRequire('@nestjs/jwt');
const oracle = backendRequire('oracledb');
const config = backendRequire('dotenv').parse(readFileSync(resolve(backend, '.env')));
const api = 'http://127.0.0.1:3000/api/v1';
const route = '/admin/classification';
const origins = ['http://127.0.0.1:5173', 'http://localhost:5173'];

async function request(path, token, options = {}) {
  return fetch(api + path, { ...options, headers: token ? { Authorization: 'Bearer ' + token } : {} });
}

async function main() {
  const db = await oracle.getConnection({ user: config.ORACLE_USER, password: config.ORACLE_PASSWORD, connectString: config.ORACLE_CONNECT_STRING });
  let adminId, scholarId, total, assigned;
  try {
    const { rows } = await db.execute('SELECT (SELECT TO_CHAR(MIN(ADMIN_ID)) FROM ADMIN WHERE EMAIL IS NOT NULL AND PASSWORD_HASH IS NOT NULL), (SELECT TO_CHAR(MIN(SCHOLAR_ID)) FROM SCHOLARS WHERE EMAIL IS NOT NULL AND PASSWORD_HASH IS NOT NULL), (SELECT COUNT(*) FROM PUBLICATIONS), (SELECT COUNT(RESEARCH_AREA_ID) FROM PUBLICATIONS) FROM DUAL');
    [[adminId, scholarId, total, assigned]] = rows;
  } finally { await db.close(); }
  assert.ok(adminId && scholarId);
  const jwt = new JwtService();
  const token = (sub, role) => jwt.sign({ sub, role }, { secret: config.JWT_SECRET, expiresIn: '15m' });
  const admin = token('admin:' + adminId, 'ADMIN');
  const scholar = token('scholar:' + scholarId, 'USER');
  let readiness;
  for (let i = 0; i < 55; i++) {
    readiness = await request('/health/ready').catch(() => null);
    if (readiness?.ok) break;
    await wait(2000);
  }
  assert.ok(readiness?.ok, 'Oracle application is unavailable');
  assert.equal((await request(route + '/status')).status, 401);
  assert.equal((await request(route + '/pending', scholar, { method: 'POST' })).status, 403);
  assert.equal((await request(route + '/automation', scholar, { method: 'POST' })).status, 403);
  const user = await (await request('/auth/me', admin)).json();
  let status;
  for (let i = 0; i < 20; i++) {
    const response = await request(route + '/status', admin);
    assert.equal(response.status, 200);
    status = await response.json();
    if (status.automatic?.state === 'UP_TO_DATE') break;
    await wait(1000);
  }
  assert.equal(status.automatic.state, 'UP_TO_DATE');
  assert.equal(status.total, total);
  assert.equal(status.classified, assigned);
  const run = status.runs.find(record => record.summary?.scope === 'COMPUTING' && record.summary.mode === 'full');
  assert.ok(run, 'Missing live computing baseline');
  const base = route + '/runs/' + run.id;
  const unchanged = await (await request(route + '/pending', admin, { method: 'POST' })).json();
  assert.deepEqual(unchanged, { skipped: true, reason: 'UP_TO_DATE' });
  const available = (await (await request('/catalog/publications?researchAreaId=assigned&limit=1')).json()).pagination.total;
  const pending = (await (await request('/catalog/publications?researchAreaId=unassigned&limit=1')).json()).pagination.total;
  assert.equal(available, assigned);
  assert.equal(pending, total - assigned);
  const area = run.summary.distribution.find(candidate => candidate.count > 0).id;
  const recs = await request('/recommendations/publications?researchAreaId=' + area);
  assert.equal(recs.status, 200);
  const recommendation = await recs.json();
  assert.ok(recommendation.data.every(row => row.entity.areaId === area));
  const areaPublications = await request('/catalog/publications?researchAreaId=' + area + '&limit=1&sortBy=citations&sortOrder=desc');
  assert.equal(areaPublications.status, 200, 'Sorted research-area catalogue');
  const historical = status.runs.find(record => record.historical);
  assert.ok(historical && !historical.applyAllowed);
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const origin of origins) {
      const page = await browser.newPage({ acceptDownloads: true });
      page.setDefaultTimeout(15000);
      const networkFailures = [], pageFailures = [];
      page.on('pageerror', error => pageFailures.push(error.message));
      page.on('console', message => { if (message.type() === 'error') pageFailures.push(message.text()); });
      page.on('response', response => { if (response.url().startsWith(api) && response.status() >= 500) networkFailures.push(response.status()); });
      await page.goto(origin + '/admin/login');
      await page.evaluate(async ({ bearer, principal }) => {
        const [{ setAccessToken }, { store }, { signInDemo }] = await Promise.all([
          import('/src/services/api.js'), import('/src/redux/store.js'), import('/src/redux/slices/authSlice.js'),
        ]);
        setAccessToken(bearer);
        store.dispatch(signInDemo(principal));
        globalThis.history.pushState({}, '', '/admin/classification');
        globalThis.dispatchEvent(new globalThis.PopStateEvent('popstate'));
      }, { bearer: admin, principal: user });
      await expect(page.getByRole('heading', { name: 'Publication Classification', exact: true })).toBeVisible();
      await expect(page.getByText('UP TO DATE', { exact: true })).toBeVisible();
      await expect(page.getByText(run.digest, { exact: true })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Process Pending Publications' })).toBeEnabled();
      await expect(page.getByRole('button', { name: 'Pause automation' })).toBeEnabled();
      for (const [label, value, expected] of [
        ['Processing outcome', 'OUT_OF_DOMAIN', run.summary.outsideDomain],
        ['Processing outcome', 'REVIEW_REQUIRED', run.summary.reviewRequired],
        ['Processing outcome', 'CLASSIFIED', run.summary.validPublications],
        ['Domain', 'UNCERTAIN', run.summary.uncertainDomain],
      ]) {
        if (label === 'Domain') await page.getByRole('combobox', { name: 'Processing outcome' }).selectOption('');
        const waitFor = page.waitForResponse(r => r.url().includes(base + '/results') && new URL(r.url()).searchParams.get(label === 'Domain' ? 'domain' : 'outcome') === value);
        await page.getByRole('combobox', { name: label, exact: true }).selectOption(value);
        const res = await waitFor;
        assert.equal(res.status(), 200);
        assert.equal(res.headers()['access-control-allow-origin'], origin);
        assert.equal((await res.json()).total, expected);
      }
      for (const [button, file] of [
        ['Export CSV', 'classification-cs-preview.csv'],
        ['Export Out-of-Domain Publications', 'out-of-domain-publications.csv'],
        ['Export Review-Required Publications', 'review-required-publications.csv'],
      ]) {
        const queued = page.waitForEvent('download');
        await page.getByRole('button', { name: button, exact: true }).click();
        assert.deepEqual(readFileSync(await (await queued).path()), readFileSync(resolve(backend, '.classification-runs', run.id, file)));
      }
      assert.deepEqual(pageFailures, []);
      assert.deepEqual(networkFailures, []);
      console.log('PASS live computing dashboard, outcome filters, exports, auth and CORS', origin);
      await page.close();
    }
  } finally { await browser.close(); }
  console.log('PASS Oracle counts, saved-only recommendations, legacy preview write protection and unchanged startup queue');
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
