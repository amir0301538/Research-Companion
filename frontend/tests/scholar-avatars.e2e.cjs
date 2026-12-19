const { test, expect } = require('@playwright/test');
const { readFile } = require('node:fs/promises');
const { extname, join } = require('node:path');
const process = require('node:process');

const dist = join(__dirname, '../dist');
const images = process.env.RC_TEST_SCHOLAR_IMAGES_DIR || join(__dirname, '../../../RC_Python_Importer/profile_images');
const mediaPrefix = '/api/v1/media/scholars/';
const apiOrigin = new URL(process.env.RC_TEST_SCHOLAR_API_URL || 'http://127.0.0.1:3000').origin;
const good = { id: '1', name: 'Bilal Jan', googleScholarId: 'ePtc8qbpdVQC' };
const second = { id: '2', name: 'Muhammad Muneeb Ullah', googleScholarId: 'hLo8OiYAAAAJ' };
const missing = { id: '3', name: 'Missing Photo', googleScholarId: 'Missing12345' };
const account = { id: '4', name: 'No Linked Photo', googleScholarId: null };
const scholars = [good, second, missing, account].map(item => ({
  ...item, universityId: '1', universityName: 'Fixture University', areaIds: ['1'], areaNames: ['Fixture Area'],
  citations: 10, publications: 5, hIndex: 2, status: 'Expert',
}));
const university = { id: '1', name: 'Fixture University' };
const area = { id: '1', name: 'Fixture Area' };
const publication = { id: '1', title: 'Fixture Publication' };
const member = { id: 'scholar:4', name: account.name, email: 'scholar@example.test', role: 'USER' };
const administrator = { id: 'admin:1', name: 'Fixture Admin', email: 'admin@example.test', role: 'ADMIN' };
const pageOf = (data) => ({ data, source: 'mock', pagination: { page: 1, limit: 20, total: data.length, totalPages: data.length ? 1 : 0 } });
const assets = { '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

function fixture(path, url) {
  switch (path) {
    case '/catalog/researchers': return pageOf(scholars);
    case '/catalog/researchers/1': return scholars[0];
    case '/catalog/researchers/2': return scholars[1];
    case '/catalog/universities': return pageOf([university]);
    case '/catalog/universities/1': return university;
    case '/catalog/research-areas': return pageOf([area]);
    case '/catalog/research-areas/1': return area;
    case '/catalog/publications/1': return publication;
    case '/catalog/universities/1/researchers/page':
    case '/catalog/research-areas/1/researchers/page':
    case '/catalog/publications/1/researchers/page': return pageOf([scholars[0]]);
    case '/search': return { researchers: pageOf(scholars) };
    case '/rankings/researchers': return pageOf(scholars.map((entity, index) => ({ entity, rank: index + 1, value: 10 })));
    case '/compare/researchers': return { items: url.searchParams.get('ids').split(',').map(id => ({
      entity: scholars.find(item => item.id === id), uniquePublicationCount: 1,
      publicationCitations: { knownTotal: 10 }, recordedResearcherMetrics: { hIndex: 2 },
    })) };
    case '/recommendations/researchers': return pageOf(scholars.slice(0, 2).map(entity => ({ entity, explanation: 'Fixture association' })));
    case '/auth/login': return { accessToken: 'fixture-scholar', user: member };
    case '/auth/admin/login': return { accessToken: 'fixture-admin', user: administrator };
    case '/auth/me': return member;
    case '/analytics/research-trends': return {source:'mock',publicationsByYear:[],unknownYear:0};
    case '/dashboard/overview': return {source:'mock',researchers:4,publications:1,universities:1,researchAreas:1};
    case '/users/me/preferences': return { researchers: [{ id: good.id, addedAt: '2026-12-01T00:00:00Z' }], publications: [], interests: [] };
    case '/users/me/recommendation-history': return pageOf([{
      kind: 'researchers', areaId: area.id, areaName: area.name, entityId: good.id, entityName: good.name,
      googleScholarId: good.googleScholarId, savedAt: '2026-12-01T00:00:00Z',
    }]);
    case '/admin/access': return { authorized: true };
    case '/admin/catalog/researchers': return pageOf(scholars);
    default: return null;
  }
}

async function wireFixtures(page, origin, { failDefault = false } = {}) {
  const expectedFiles = {
    [good.googleScholarId]: await readFile(join(images, `${good.googleScholarId}.jpg`)),
    [second.googleScholarId]: await readFile(join(images, `${second.googleScholarId}.jpg`)),
  };
  const placeholder = await readFile(join(images, 'default-scholar.svg'));
  const imageRequests = [];
  const externalImages = [];
  await page.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === apiOrigin && url.pathname.startsWith('/api/v1/')) {
      const headers = {
        'access-control-allow-origin': origin, 'cross-origin-resource-policy': 'same-origin',
        'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, OPTIONS',
      };
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
      if (url.pathname.startsWith(mediaPrefix)) {
        const id = url.pathname.slice(mediaPrefix.length);
        imageRequests.push(id);
        if (Object.hasOwn(expectedFiles, id)) return route.fulfill({ headers, contentType: 'image/jpeg', body: expectedFiles[id] });
        if (id === 'default.svg' && !failDefault) return route.fulfill({ headers, contentType: 'image/svg+xml', body: placeholder });
        return route.fulfill({ status: 404, headers });
      }
      const data = fixture(url.pathname.slice('/api/v1'.length), url);
      const emptyPage = url.pathname.startsWith('/api/v1/catalog/') && url.pathname.endsWith('/page');
      return route.fulfill({ headers, json: data ?? (emptyPage ? pageOf([]) : {}) });
    }
    if (url.origin === origin) {
      if (request.isNavigationRequest()) return route.fulfill({ path: join(dist, 'index.html'), contentType: 'text/html' });
      if (url.pathname.startsWith('/assets/') || url.pathname === '/favicon.svg' || url.pathname === '/book-logo.svg') {
        return route.fulfill({ path: join(dist, url.pathname), contentType: assets[extname(url.pathname)] });
      }
      return route.fulfill({ status: 404 });
    }
    if (request.resourceType() === 'image') externalImages.push(url.hostname);
    return route.abort();
  });
  return { expectedFiles, imageRequests, externalImages };
}

async function decoded(parent, scholar, filename = scholar.googleScholarId) {
  const image = parent.locator('img').and(parent.getByAltText(`${scholar.name} profile`, { exact: true })).first();
  await expect(async () => { await image.scrollIntoViewIfNeeded(); }).toPass({timeout:5000});
  await expect(image).toHaveAttribute('src', `${apiOrigin}${mediaPrefix}${filename}`);
  await expect.poll(() => image.evaluate(element => element.complete ? element.naturalWidth : 0)).toBeGreaterThan(0);
  return image;
}

for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5173']) {
  test(`Scholar avatars decode on ${origin} with fixture data`, async ({ page }) => {
    const { expectedFiles, imageRequests, externalImages } = await wireFixtures(page, origin);
    const photo = page.waitForResponse(res => res.url() === `${apiOrigin}${mediaPrefix}${good.googleScholarId}`);
    await page.goto(`${origin}/researchers`);
    const cardImage = await decoded(page.locator('main'), good);
    expect((await cardImage.boundingBox()).width).toBe(48);
    const photoResponse = await photo;
    expect(photoResponse.status()).toBe(200);
    expect(await photoResponse.body()).toEqual(expectedFiles[good.googleScholarId]);
    await decoded(page.locator('main'), missing, 'default.svg');
    await decoded(page.locator('main'), account, 'default.svg');
    expect(imageRequests.filter(id => id === missing.googleScholarId)).toHaveLength(1);

    await page.goto(`${origin}/researchers/1`);
    const headerImage = await decoded(page.locator('main'), good);
    expect((await headerImage.boundingBox()).width).toBe(80);
    await expect(headerImage).toHaveAttribute('loading', 'eager');
    await page.goto(`${origin}/researchers/2`);
    await decoded(page.locator('main'), second);

    await page.goto(`${origin}/search?q=Bilal&type=researchers`);
    const searchImage = await decoded(page.locator('main'), good);
    expect((await searchImage.boundingBox()).width).toBe(32);
    expect(externalImages).toEqual([]);
  });
}

test('Scholar avatar stops after both image requests fail', async ({ page }) => {
  const origin = 'http://localhost:5173';
  const { imageRequests } = await wireFixtures(page, origin, { failDefault: true });
  await page.goto(`${origin}/search?q=Missing&type=researchers`);
  const avatar = page.getByRole('img', { name: 'Missing Photo profile', exact: true });
  await expect(async () => { await avatar.scrollIntoViewIfNeeded(); }).toPass({timeout:5000});
  await expect(avatar).toHaveText('MP');
  await expect(page.getByRole('img', { name: 'No Linked Photo profile', exact: true })).toHaveText('NL');
  await expect(page.getByRole('img', { name: 'Research Scholar profile', exact: true })).toHaveText('RS');
  expect(imageRequests.filter(id => id === missing.googleScholarId)).toHaveLength(1);
  expect(imageRequests.filter(id => id === 'default.svg')).toHaveLength(3);
});

test('Scholar avatars follow verified relationships and change with comparison selection', async ({ page }) => {
  const origin = 'http://localhost:5173';
  await wireFixtures(page, origin);
  await page.goto(`${origin}/rankings/researchers`);
  await decoded(page.locator('main ol'), good);
  await page.getByRole('checkbox', { name: /Bilal Jan/ }).check();
  await page.getByRole('checkbox', { name: /Muhammad Muneeb Ullah/ }).check();
  await decoded(page.getByRole('table'), good);
  await decoded(page.getByRole('table'), second);
  await page.getByRole('checkbox', { name: /Bilal Jan/ }).uncheck();
  await page.getByRole('checkbox', { name: /No Linked Photo/ }).check();
  await decoded(page.getByRole('table'), account, 'default.svg');
  await expect(page.getByRole('table').getByAltText('Bilal Jan profile')).toHaveCount(0);

  await page.goto(`${origin}/recommendations?area=1&kind=researchers`);
  await decoded(page.locator('#recommendation-results'), good);

  for (const path of ['/universities/1', '/research-areas/1']) {
    await page.goto(`${origin}${path}`);
    await page.locator('main').getByRole('button', { name: /^Scholars/ }).click();
    await decoded(page.locator('main'), good);
  }
  await page.goto(`${origin}/publications/1`);
  await decoded(page.locator('main'), good);
});

test('Scholar avatars display for saved records and administrator catalogues', async ({ page }) => {
  const origin = 'http://localhost:5173';
  await wireFixtures(page, origin);
  await page.goto(`${origin}/login`);
  await page.locator('#scholar-email').fill(member.email);
  await page.locator('#scholar-password').fill('fixture-account-password');
  await page.locator('form button[type="submit"]').click();
  await expect(page).toHaveURL(`${origin}/dashboard`);
  await page.getByRole('link', { name: 'Favourites', exact: true }).click();
  await decoded(page.locator('main'), good);
  await page.getByRole('link', { name: 'Recommendation History', exact: true }).first().click();
  await decoded(page.locator('main'), good);
  await page.getByRole('link', { name: 'My Profile', exact: true }).click();
  await expect(page.locator('main .profile-avatar')).toHaveText('NL');
  await expect(page.locator('.profile-identity h2')).toHaveText(account.name);

  await page.goto(`${origin}/admin/login`);
  await page.locator('#admin-identifier').fill(administrator.email);
  await page.locator('#admin-password').fill('fixture-admin-password');
  await page.getByRole('button', { name: 'Sign In to Admin Portal' }).click();
  await expect(page).toHaveURL(`${origin}/admin`);
  await page.locator('a[href="/admin/researchers"]').first().click();
  await decoded(page.locator('main'), good);
});
