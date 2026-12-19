// Browser regression against explicit fixture responses. This does not verify Oracle or NLP.
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { extname, join } = require('node:path');
const { chromium, expect } = require('@playwright/test');
const process = require('node:process');

const origin = 'http://localhost:5173';
const apiPrefix = '/api/v1';
const admin = '/admin/classification';
const id = '00000000-0000-4000-8000-000000000123';
const run = {
  id, status: 'COMPLETED', createdAt: '2026-01-01T00:00:00Z', digest: 'a'.repeat(64), applyAllowed: false,
  summary: { reviewRequired: 1, proposedUpdates: 1, proposedReviewRequired: 1, distribution: [{ id: '4', name: 'Fixture ecology', count: 1 }] },
};
const account = { id: 'admin:1', name: 'Local fixture administrator', email: 'local-admin@example.test', role: 'ADMIN' };

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(7000);
    let started = false;
    let reviewQuery = null;
    const json = { 'Access-Control-Allow-Origin': origin, 'Content-Type': 'application/json' };
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith(apiPrefix)) {
        if (route.request().method() === 'OPTIONS') {
          return route.fulfill({ status: 204, headers: { ...json, 'Access-Control-Allow-Headers': 'content-type,authorization', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' } });
        }
        const target = url.pathname.slice(apiPrefix.length);
        let body = {};
        if (target === '/auth/admin/login') body = { accessToken: 'local-fixture-token', user: account };
        if (target === '/auth/me') body = account;
        if (target === `${admin}/status`) body = { model: 'Local fixture model', total: 1, classified: 0, unclassified: 1, runs: started ? [run] : [], latest: started ? run : null };
        if (target === `${admin}/runs` && route.request().method() === 'POST') { started = true; body = { id }; }
        if (target.endsWith('/topics')) body = [{ topicId: 0, label: 'Local fixture topic', publicationCount: 1, areas: [], representatives: [] }];
        if (target.endsWith('/results')) {
          reviewQuery = url.searchParams.get('review');
          body = { data: [{ publicationId: '1', publicationTitle: 'Local fixture publication', assignedResearchAreaId: '4', assignedResearchAreaName: 'Fixture ecology', topicLabel: 'Local fixture topic', assignmentMethod: 'topic-aware', reviewReason: 'Low similarity' }], total: 1, page: 1, limit: 25, areas: [{ id: '4', name: 'Fixture ecology' }] };
        }
        return route.fulfill({ status: 200, headers: json, body: JSON.stringify(body) });
      }
      if (url.origin !== origin) return route.abort();
      const path = url.pathname.startsWith('/assets/') ? url.pathname : '/index.html';
      const types = { '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.html': 'text/html' };
      const body = await readFile(join(__dirname, '../dist', path.slice(1)));
      return route.fulfill({ body, contentType: types[extname(path)] ?? 'application/octet-stream' });
    });
    await page.goto(`${origin}/admin/login`);
    await page.locator('#admin-identifier').fill(account.email);
    await page.locator('#admin-password').fill('local-fixture-password');
    await page.getByRole('button', { name: 'Sign In to Admin Portal' }).click();
    await page.getByRole('link', { name: 'Publication Classification', exact: true }).click();
    await page.getByRole('button', { name: 'Run Classification Preview' }).click();
    await expect(page.getByText('Local fixture publication', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apply Classification' })).toBeDisabled();
    await page.getByRole('combobox', { name: 'Assignment review' }).selectOption('true');
    await expect.poll(() => reviewQuery).toBe('true');
    assert.equal(started, true);
    console.log('PASS: local fixture browser — admin navigation, preview results, filtering and disabled unapproved apply.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
