// Real frontend only: no route interception, synthetic responses, logins or writes.
const { chromium, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const output = path.resolve(process.argv[2] || path.resolve(__dirname, '../../output/university-metrics-20261206'));
const audit = JSON.parse(fs.readFileSync(path.join(output, 'university-metrics-live.json'), 'utf8'));
const report = { startedAt: new Date().toISOString(), mode: 'LIVE frontend; no intercepted responses', origins: [], screenshots: [] };
const format = value => typeof value === 'number' && Number.isFinite(value) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value) : 'Not available';
async function main() {
  fs.mkdirSync(path.join(output, 'screenshots'), { recursive: true });
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  try {
    for (const [index, origin] of ['http://localhost:5173', 'http://127.0.0.1:5173'].entries()) {
      const result = { origin, universities: [], consoleErrors: [], network: [], screenshots: [] };
      report.origins.push(result);
      const page = await browser.newPage({ viewport: { width: 1440, height: 1080 } });
      page.on('console', message => { if (message.type() === 'error') result.consoleErrors.push(message.text().slice(0, 800)); });
      page.on('response', async response => {
        if (/\/api\/v1\/catalog\/universities(?:\?|\/|$)/.test(response.url())) {
          try { result.network.push({ url: response.url(), status: response.status(), body: await response.json() }); } catch { /* Non-JSON network failure remains visible in status. */ }
        }
      });
      async function capture(name) {
        const file = path.join(output, 'screenshots', `${index + 1}-${name}.png`);
        await page.screenshot({ path: file, fullPage: true });
        result.screenshots.push(file); report.screenshots.push(file);
      }
      try {
        await page.goto(origin + '/universities', { waitUntil: 'networkidle', timeout: 30000 });
        await page.locator('#catalog-results').waitFor({ timeout: 20000 });
        result.directory = { title: await page.locator('h1').innerText(), unavailableCount: await page.getByText('Not available', { exact: true }).count(), metricAlerts: await page.getByRole('alert').allTextContents(), cards: [] };
        await capture('university-directory');
        const directoryResponse = result.network.find(entry => Array.isArray(entry.body?.data) && entry.body?.pagination);
        for (let directoryPage = 1; directoryPage <= (directoryResponse?.body.pagination.totalPages || 1); directoryPage++) {
          if (directoryPage > 1) {
            await page.goto(origin + '/universities?page=' + directoryPage, { waitUntil: 'networkidle' });
            await page.locator('#catalog-results').waitFor();
            await capture('university-directory-page-' + directoryPage);
          }
          const cards = page.locator('#catalog-results > div').first().locator(':scope > div');
          for (const card of await cards.all()) {
            const href = await card.getByRole('link', { name: 'View University', exact: true }).getAttribute('href');
            const id = href.split('/').pop();
            const observed = await card.locator('span.font-bold').allTextContents();
            const expected = audit.universities.find(row => row.id === id)?.oracle;
            result.directory.cards.push({ id, values: observed, expected: Object.values(expected || {}).map(format), passed: observed.join('|') === Object.values(expected || {}).map(format).join('|') });
          }
        }
        for (const university of audit.universities) {
          const record = { id: university.id, name: university.name, expected: university.oracle, checks: [] };
          result.universities.push(record);
          await page.goto(origin + '/universities/' + encodeURIComponent(university.id) + '?tab=scholars', { waitUntil: 'networkidle', timeout: 30000 });
          await page.getByRole('heading', { name: university.name, exact: true }).first().waitFor({ timeout: 15000 });
          const labels = [['Associated scholars', 'scholars'], ['Unique linked publications', 'publications'], ['Available publication citations', 'citations'], ['Average Scholar H-index', 'averageScholarHIndex']];
          record.cards = {};
          for (const [label, field] of labels) {
            const tile = page.locator('dl > div').filter({ has: page.locator('dt', { hasText: label }) });
            const actual = await tile.locator('dd').innerText();
            record.cards[field] = actual;
            record.checks.push({ field, actual, expected: format(university.oracle[field]), passed: actual === format(university.oracle[field]) });
          }
          record.alerts = await page.getByRole('alert').allTextContents();
          record.relatedScholarNames = await page.locator('main article h3').allTextContents();
          await capture('university-' + university.id + '-scholars');
          const publicationResponse = page.waitForResponse(response => response.url().includes('/catalog/universities/' + university.id + '/publications/page') && response.status() === 200);
          await page.getByRole('button', { name: 'Publications', exact: true }).click();
          const publications = await (await publicationResponse).json();
          await page.getByRole('heading', { name: 'Linked publications', exact: true }).waitFor();
          if (publications.data.length) await expect(page.locator('main article h3').first()).toHaveText(publications.data[0].title || publications.data[0].name);
          record.publicationRows = await page.locator('main article h3').count();
          if (university.id === '3') await capture('university-' + university.id + '-publications');
          await page.reload({ waitUntil: 'networkidle' });
          record.afterRefresh = await page.locator('dl dd').allTextContents();
          record.refreshStable = record.afterRefresh.join('|') === Object.values(record.cards).join('|');
        }
        result.switching = { visitedIds: result.universities.map(row => row.id), routeTitlesVerified: true, pageRefreshesVerified: result.universities.every(row => row.refreshStable) };
        result.directory.allOracleUniversityIdsVisited = new Set(result.directory.cards.map(row => row.id)).size === audit.universities.length;
        result.status = result.directory.allOracleUniversityIdsVisited && result.directory.cards.every(row => row.passed) && result.universities.every(row => row.checks.every(check => check.passed)) ? 'passed live metric display' : 'failed live metric display; actual screenshots retained';
      } catch (error) {
        result.status = 'blocked or incomplete'; result.error = error.message.split('\n').slice(0, 3).join('\n');
        await capture('frontend-failure').catch(() => {});
      } finally { await page.close(); }
    }
  } finally {
    await browser.close(); report.finishedAt = new Date().toISOString();
    fs.writeFileSync(path.join(output, 'university-browser-live.json'), JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify(report.origins.map(r => ({ origin: r.origin, status: r.status, universities: r.universities.length, screenshots: r.screenshots.length, error: r.error })), null, 2));
  process.exitCode = report.origins.some(r => r.status !== 'passed live metric display') ? 1 : 0;
}
main().catch(error => {
  report.error = error.message.split('\n')[0];
  fs.writeFileSync(path.join(output, 'university-browser-live.json'), JSON.stringify(report, null, 2));
  console.error(report.error); process.exitCode = 1;
});
