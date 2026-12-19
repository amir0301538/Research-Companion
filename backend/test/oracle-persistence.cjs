const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const path = require('node:path');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const { insertAdministrator } = require('../scripts/provision-admin.cjs');

const root = path.join(__dirname, '..');
const approval = process.env.RC_APPROVED_ORACLE_TEST_ID;
if (!/^[a-z0-9]{8,24}$/.test(approval ?? '') || process.env.ORACLE_WRITES_ENABLED !== 'true') {
  console.error('Explicit approval for a new retained Oracle test run is required.');
  process.exit(1);
}
dotenv.config({ path: path.join(root, '.env'), quiet: true });
assert.equal(process.env.DATA_MODE, 'oracle');
const servicePorts = {
  API_GATEWAY_PORT: '31447', ACADEMIC_SERVICE_PORT: '41447', ANALYTICS_SERVICE_PORT: '41448',
  RECOMMENDATION_SERVICE_PORT: '41449', USER_SERVICE_PORT: '41450',
};
const env = { ...process.env, ...servicePorts };
delete env.DEV_ADMIN_EMAIL;
delete env.DEV_ADMIN_PASSWORD;
const processes = [];
let checks = 0;
const scholarEmail = `rc-test-scholar-${approval}@example.test`;
const adminEmail = `rc-test-admin-${approval}@example.test`;
let stage = 'startup';

async function request(url, status, { method = 'GET', body, token } = {}) {
  const response = await fetch('http://127.0.0.1:31447/api/v1' + url, {
    method, headers: { ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: body && JSON.stringify(body), signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, `${method} ${url} returned ${response.status}`);
  checks++;
  return response.json();
}

async function main() {
  for (const service of ['academic-service', 'analytics-service', 'recommendation-service', 'user-service', 'api-gateway']) {
    processes.push(spawn(process.execPath, [`dist/apps/${service}/main.js`], { cwd:root, env, stdio:'ignore', windowsHide:true }));
  }
  for (let attempt = 0; ; attempt++) {
    try { await request('/dashboard/overview', 200); break; }
    catch (error) {
      if (attempt >= 30 || processes.some(child => child.exitCode !== null)) throw error;
      await new Promise(resolve => setTimeout(resolve, 400));
    }
  }

  stage = 'selecting test targets';
  const baseline = await request('/dashboard/overview', 200);
  const researchers = (await request('/catalog/researchers?limit=20', 200)).data;
  const papers = (await request('/catalog/publications?limit=2', 200)).data;
  const areas = (await request('/catalog/research-areas?limit=30', 200)).data;
  const area = areas.find(item => researchers.some(researcher => researcher.areaIds.includes(item.id)));
  assert.ok(area && areas.length >= 2 && papers.length);
  const alternative = areas.find(item => item.id !== area.id);
  const recommendations = key => request(`/recommendations/${key}?researchAreaId=${area.id}&limit=2`, 200);
  const scholarTarget = (await recommendations('researchers')).data[0].entity.id;
  const universityTarget = (await recommendations('universities')).data[0]?.entity.id;
  const paperTarget = (await recommendations('publications')).data[0]?.entity.id;

  stage = 'scholar registration';
  const password = randomBytes(24).toString('base64url');
  const adminPassword = randomBytes(24).toString('base64url');
  const registration = { name: 'Oracle persistence test scholar', email:scholarEmail, password };
  console.log('Authorized test emails:', scholarEmail, adminEmail);
  const scholar = await request('/auth/register', 201, { method:'POST', body:registration });
  assert.match(scholar.id, /^scholar:\d+$/);
  await request('/auth/register', 409, { method:'POST', body:{...registration, email:scholarEmail.toUpperCase()} });
  await request('/auth/login', 401, { method:'POST', body:{email:scholarEmail, password:'invalid-test-password'} });
  const { accessToken:token } = await request('/auth/login', 201, { method:'POST', body:{email:scholarEmail, password} });
  const invalid = token.slice(0, token.lastIndexOf('.') + 1) + 'invalid';
  await request('/auth/me', 401, { token:invalid });
  assert.equal((await request('/auth/me', 200, { token })).id, scholar.id);
  assert.equal((await request('/dashboard/overview', 200)).researchers, baseline.researchers);
  await request('/admin/overview', 403, { token });

  stage = 'profile and interests';
  const profile = '/users/me/profile';
  await request(profile, 400, { token, method:'PATCH', body:{name:'Unauthorized field check', status:'EXPERT'} });
  const updatedName = 'Oracle persistence test scholar updated';
  assert.equal((await request(profile, 200, { token, method:'PATCH', body:{name:updatedName} })).name, updatedName);
  assert.equal((await request('/auth/me', 200, { token })).name, updatedName);
  const interests = '/users/me/interests';
  await request(interests, 400, { token, method:'PUT', body:{areaIds:[area.id, area.id]} });
  await request(interests, 200, { token, method:'PUT', body:{areaIds:[area.id, alternative.id]} });
  await request(interests, 404, { token, method:'PUT', body:{areaIds:['99999999999999999999999999999999999999']} });
  const preferences = () => request('/users/me/preferences', 200, { token });
  assert.equal((await preferences()).interests.length, 2);
  await request(interests, 200, { token, method:'PUT', body:{areaIds:[area.id]} });
  assert.deepEqual((await preferences()).interests.map(item => item.id), [area.id]);

  stage = 'favourites';
  for (const [kind, id] of [['researchers', scholarTarget], ['publications', papers[0].id]]) {
    const url = `/users/me/preferences/${kind}/${id}`;
    await request(url, 201, { token, method:'POST' });
    await request(url, 201, { token, method:'POST' });
    const list = (await preferences())[kind];
    assert.equal(list.length, 1);
    assert.equal(list[0].id, id);
    assert.ok(Number.isFinite(Date.parse(list[0].addedAt)));
    await request(url, 200, { token, method:'DELETE' });
    assert.equal((await preferences())[kind].length, 0);
    await request(url, 201, { token, method:'POST' });
  }

  stage = 'explicit recommendation history';
  const history = '/users/me/recommendation-history';
  await recommendations('researchers');
  assert.equal((await request(history, 200, { token })).pagination.total, 0);
  const eligible = [['researchers', scholarTarget], ['universities', universityTarget], ['publications', paperTarget]].filter(([,id]) => id);
  for (const [kind, entityId] of eligible) {
    const body = { kind, areaId:area.id, entityId };
    assert.equal((await request(history, 201, { token, method:'POST', body })).recorded, true);
    assert.equal((await request(history, 201, { token, method:'POST', body })).recorded, false);
  }
  if (!paperTarget) await request(history, 404, { token, method:'POST', body:{kind:'publications', areaId:area.id, entityId:papers[0].id} });
  const page = await request(history + '?page=1&limit=1', 200, { token });
  assert.equal(page.pagination.total, eligible.length);
  assert.equal(page.data.length, 1);
  assert.ok(Number.isFinite(Date.parse(page.data[0].savedAt)));
  if (eligible.length > 1) assert.equal((await request(history + '?page=2&limit=1', 200, { token })).data.length, 1);

  stage = 'administrator provisioning and role enforcement';
  const { ORACLE_USER:user, ORACLE_PASSWORD:oraclePassword, ORACLE_CONNECT_STRING:connectString } = process.env;
  assert.equal(await insertAdministrator({ user, password:oraclePassword, connectString }, {
    name:'Oracle persistence test administrator', email:adminEmail, passwordHash:await bcrypt.hash(adminPassword, 12),
  }), true);
  const { accessToken:adminToken } = await request('/auth/admin/login', 201, { method:'POST', body:{email:adminEmail,password:adminPassword} });
  assert.equal((await request('/auth/me', 200, { token:adminToken })).role, 'ADMIN');
  await request('/admin/overview', 200, { token:adminToken });
  await request('/admin/catalog/publications?researchAreaId=unassigned&limit=1', 200, { token:adminToken });
  await request('/users/me/preferences', 403, { token:adminToken });
  await request('/auth/admin/login', 401, { method:'POST', body:{email:scholarEmail,password} });
  await request('/auth/login', 401, { method:'POST', body:{email:adminEmail,password:adminPassword} });
  console.log(`PASS: ${checks} Oracle API checks, retained one test scholar, one test administrator and their test preferences/history.`);
  console.log('Persisted recommendation types:', eligible.map(([kind]) => kind).join(', '));
}

main().catch(error => {
  console.error(`Oracle persistence test stopped during ${stage}. Passed HTTP status checks: ${checks}.`);
  if (error instanceof assert.AssertionError) console.error(error.message);
  else console.error(error.code || error.name || 'Test failed');
  process.exitCode = 1;
}).finally(() => { for (const process of processes) process.kill(); });
