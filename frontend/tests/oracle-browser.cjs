const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { readFileSync } = require('node:fs');
const { randomBytes } = require('node:crypto');
const { Buffer } = require('node:buffer');
const path = require('node:path');
const process = require('node:process');
const { chromium, expect } = require('@playwright/test');
const backend = path.join(__dirname, '../../backend');
const appRequire = createRequire(path.join(backend, 'package.json'));
const config = appRequire('dotenv').parse(readFileSync(path.join(backend, '.env')));
const oracle = appRequire('oracledb');
const api = 'http://127.0.0.1:3000/api/v1';
const origins = ['http://127.0.0.1:5173', 'http://localhost:5173'];
const run = process.env.RC_APPROVED_BROWSER_RUN;
const stage = process.env.RC_BROWSER_STAGE || 'read';
const targets = {};
let current = '';
const passwords = [];
function newPassword() {
  const password = randomBytes(24).toString('base64url');
  passwords.push(password);
  return password;
}

async function query(connection, sql, binds = {}) {
  return (await connection.execute(sql, binds, { outFormat: oracle.OUT_FORMAT_OBJECT })).rows;
}
async function get(route) {
  const response = await fetch(api + route);
  assert.equal(response.status, 200, route);
  return response.json();
}
async function observed(page, method, route, action, status = 200, params = {}) {
  const pending = page.waitForResponse(response => {
    const address = new URL(response.url());
    return address.pathname === '/api/v1' + route && response.request().method() === method &&
      Object.entries(params).every(([name,value]) => address.searchParams.get(name) === value);
  }).then(async response => {
    assert.equal(response.status(), status, method + ' ' + route);
    assert.equal((await response.allHeaders())['access-control-allow-origin'], new URL(page.url()).origin);
    try { return await response.json(); }
    catch (error) { throw new Error(method + ' ' + route + ': ' + error.message); }
  });
  const [data] = await Promise.all([pending, action()]);
  return data;
}
async function observedNavigation(page, origin, path, route) {
  // Unload the old document before listening. Dashboard and Analytics can
  // request the same URL, and Chrome can discard the old document's body.
  await page.goto('about:blank');
  return observed(page,'GET',route,()=>page.goto(origin+path));
}
async function move(page, route) {
  await page.evaluate(target => {
    globalThis.history.pushState({}, '', target);
    globalThis.dispatchEvent(new globalThis.PopStateEvent('popstate'));
  }, route);
}
async function verifyExpiredSession(page, origin) {
  await page.goto(origin);
  const token=appRequire('jsonwebtoken').sign({sub:'scholar:6',role:'USER'},config.JWT_SECRET,{expiresIn:-1});
  const result=await page.evaluate(async expired=>{
    const modulePath='/src/services/api.js';
    const {api,setAccessToken,isCurrentSession}=await import(modulePath);
    let ended=false;
    globalThis.addEventListener('research-companion:session-ended',()=>{ended=true;},{once:true});
    setAccessToken(expired);
    try {
      await api.get('/auth/me');
      return {status:200,ended};
    } catch(error) {
      return {status:error.response?.status,ended,cleared:!isCurrentSession(error.config)};
    }
  },token);
  assert.deepEqual(result,{status:401,ended:true,cleared:true});
}
async function verifyAccountFeedback(page, origin, index) {
  const email=`rc-browser-nov28live-${index+1}@example.test`;
  await page.goto(origin+'/login');
  await login(page,email,newPassword(),401);
  await expect(page.getByRole('alert').filter({hasText:'The email or password was incorrect.'}).first()).toBeVisible();
  await page.goto(origin+'/register');
  await page.locator('#fullName').fill('Existing browser-test scholar');
  await page.getByLabel('Email Address').fill(email.toUpperCase());
  const candidate=newPassword();
  await page.locator('#password').fill(candidate);
  await page.locator('#confirmPassword').fill(candidate);
  await page.locator('#terms').check();
  await observed(page,'POST','/auth/register',()=>page.getByRole('button',{name:'Create Account'}).click(),409);
  await expect(page.getByRole('alert').filter({hasText:'This email address is already in use.'}).first()).toBeVisible();
}
async function openRetainedSession(page, origin, subject, role) {
  await page.goto(origin);
  const token=appRequire('jsonwebtoken').sign({sub:subject,role},config.JWT_SECRET,{expiresIn:90});
  await page.evaluate(async accessToken=>{
    const apiPath='/src/services/api.js';
    const storePath='/src/redux/store.js';
    const authPath='/src/redux/slices/authSlice.js';
    const [{api,setAccessToken},{store},{signInDemo}]=await Promise.all([
      import(apiPath),import(storePath),import(authPath),
    ]);
    setAccessToken(accessToken);
    const {data}=await api.get('/auth/me');
    store.dispatch(signInDemo(data));
  },token);
}
async function verifyRetainedControls(page, origin, index, connection) {
  const email=`rc-browser-nov28live-${index+1}@example.test`;
  const [scholar]=await query(connection,`SELECT TO_CHAR(s.SCHOLAR_ID) ID, s.SCHOLAR_NAME,
    (SELECT COUNT(*) FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID=s.SCHOLAR_ID) INTERESTS,
    (SELECT COUNT(*) FROM FAVOURITE_SCHOLARS WHERE SCHOLAR_ID=s.SCHOLAR_ID) SCHOLARS,
    (SELECT COUNT(*) FROM FAVOURITE_PUBLICATIONS WHERE SCHOLAR_ID=s.SCHOLAR_ID) PUBLICATIONS
    FROM SCHOLARS s WHERE s.EMAIL=:email AND s.SCHOLAR_PROFILE_URL IS NULL`,{email});
  assert.ok(scholar.INTERESTS>0 && scholar.SCHOLARS>0 && scholar.PUBLICATIONS>0);
  await openRetainedSession(page,origin,'scholar:'+scholar.ID,'USER');
  await move(page,'/profile');
  await expect(page.getByRole('main').getByText(scholar.SCHOLAR_NAME,{exact:true})).toBeVisible();
  await move(page,'/interests');
  await expect(page.getByRole('button',{name:new RegExp(targets.areaName+'.*Selected','i')}).first()).toBeVisible();
  await move(page,'/favourites');
  await expect(page.locator('main time:visible').first()).toBeVisible();
  await page.getByRole('tab',{name:/Favourite Publications/}).click();
  await expect(page.locator('main time:visible').first()).toBeVisible();
  await page.getByRole('combobox',{name:'Results per page'}).last().selectOption('4');
  await expect(page).toHaveURL(/pageSize=4/);
  await move(page,'/recommendations/history');
  await expect(page.locator('main time').first()).toBeVisible();
  await move(page,'/admin');
  await expect(page.getByRole('heading',{name:'Administrator access required'})).toBeVisible();
  const [admin]=await query(connection,'SELECT TO_CHAR(ADMIN_ID) ID FROM ADMIN WHERE EMAIL=:email',{email:'rc-test-admin-fyp261128v1@example.test'});
  await openRetainedSession(page,origin,'admin:'+admin.ID,'ADMIN');
  await move(page,'/admin');
  await expect(page.getByRole('heading',{name:'Dataset administration'})).toBeVisible();
  await menu(page,'Manage Scholars');
  await page.getByLabel('Search records').fill('sajid');
  const result=await observed(page,'GET','/admin/catalog/researchers',() =>
    page.getByRole('button',{name:'Search',exact:true}).click(),200,{q:'sajid'});
  assert.equal(result.data.length,1);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(page.getByText('4 records',{exact:true})).toBeVisible();
  await menu(page,'Manage Publications');
  await expect(page.getByRole('heading',{name:'Manage publications'})).toBeVisible();
  await page.getByRole('navigation',{name:'Record pages'}).getByRole('button',{name:'Next'}).click();
  await expect(page.getByText('Page 2',{exact:true})).toBeVisible();
  for(const [link,heading] of [
    ['Manage Universities','Manage universities'],['Manage Research Areas','Manage research areas'],
    ['Data Quality Review','Data quality review'],['Publication Assignment','Publication assignment review'],
    ['Dataset Import','Dataset import preview'],['Google Scholar Data','Data acquisition'],
    ['Analytics & Recommendations','Analytics and recommendations'],
  ]){
    await menu(page,link);
    await expect(page.getByRole('heading',{name:heading,exact:true})).toBeVisible();
  }
  await menu(page,'Dataset Import');
  await page.getByLabel('Choose CSV dataset').setInputFiles({
    name:'local-check.csv',mimeType:'text/csv',buffer:Buffer.from('id,title\n1,Preview publication\n'),
  });
  await page.getByRole('button',{name:'Validate selected CSV'}).click();
  await expect(page.getByRole('cell',{name:'Preview publication'})).toBeVisible();
  await page.getByRole('button',{name:'Clear selection'}).click();
  await expect(page.getByRole('table')).toHaveCount(0);
}
async function verifyNavigation(page, origin, index) {
  const search=await observedNavigation(page,origin,'/search?q=sajid&type=researchers','/search');
  assert.equal(search.researchers.source,'oracle');
  const scholar=search.researchers.data[0];
  assert.match(scholar.id,/^\d+$/);
  await page.getByRole('link',{name:scholar.name,exact:true}).click();
  await expect(page.getByRole('heading',{name:scholar.name,exact:true}).first()).toBeVisible();
  for(const [kind,id] of [['publications',targets.paper],['universities',scholar.universityId],['research-areas',targets.area]]){
    const record=await observedNavigation(page,origin,`/${kind}/${id}`,`/catalog/${kind}/${id}`);
    assert.equal(record.id,id);
    await expect(page.getByRole('main').getByRole('heading',{name:record.title??record.name,exact:true}).first()).toBeVisible();
  }
  await page.goto(origin+'/screens');
  await expect(page.getByRole('heading',{name:'Research Companion screen directory'})).toBeVisible();
  await expect(page.getByRole('link').filter({has:page.getByRole('heading',{name:'publication details',exact:true})})).toHaveAttribute('href',/\/publications\/\d+$/);
  await page.goto(origin+'/admin/login');
  await expect(page.getByRole('button',{name:'Sign In to Admin Portal'})).toBeVisible();
  await page.goto(origin+'/missing-web-route');
  await expect(page.getByText(/404.*page not found/i)).toBeVisible();
  await expect(page.getByRole('link',{name:'Open dashboard'})).toHaveAttribute('href','/dashboard');
  await openRetainedSession(page,origin,'scholar:'+(6+index),'USER');
  await move(page,'/onboarding');
  await page.getByRole('button',{name:'Skip for Now'}).first().click();
  await expect(page).toHaveURL(/\/dashboard$/);
}
async function menu(page, title) {
  await page.locator('aside').getByRole('link', {name:title, exact:true}).click();
}
async function readJourney(page, origin, totals, sajid) {
  const overview = await observedNavigation(page,origin,'/','/dashboard/overview');
  assert.equal(overview.source, 'oracle');
  await page.getByRole('button',{name:'Next feature cards'}).click();
  await page.getByRole('button',{name:'Previous feature cards'}).click();
  for (const key of ['researchers','publications','universities','researchAreas']) assert.equal(overview[key], totals[key]);
  const catalog = route => observedNavigation(page,origin,'/'+route,'/catalog/'+route);
  assert.equal((await catalog('researchers')).source,'oracle');
  const searches = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname === '/api/v1/catalog/researchers' && url.searchParams.get('q') === 'SaJiD') searches.push(url.href);
  });
  const result = await observed(page, 'GET', '/catalog/researchers', () => page.locator('#scholar-search-input').fill('  SaJiD  '), 200, {q:'SaJiD'});
  assert.deepEqual(result.data.map(record => record.name), sajid.map(row => row.SCHOLAR_NAME));
  await expect(page.locator('#catalog-results')).toContainText('1 matching records.');
  const filter = page.getByRole('checkbox',{name:/University:Riphah International University/i});
  await expect(filter).toBeVisible();
  await page.waitForTimeout(700);
  assert.equal(searches.length,1,'one settled request for the search');
  const university = new URLSearchParams((await filter.getAttribute('name')).replace('university:', 'id=')).get('id');
  assert.match(university,/^\d+$/);
  const universityResult = await observed(page, 'GET', '/catalog/researchers', () => filter.click());
  assert.equal(universityResult.data[0].universityId, university);
  await page.getByRole('button',{name:'Choose Research area',exact:true}).click();
  const areaChoice = page.getByRole('combobox',{name:'Research area',exact:true});
  await expect(areaChoice.locator(`option[value="${targets.area}"]`)).toHaveCount(1);
  const areaResult = await observed(page,'GET','/catalog/researchers',() => areaChoice.selectOption(targets.area));
  assert.ok(areaResult.data.length && areaResult.data.every(record => record.areaIds.includes(targets.area)));
  const sorted = await observed(page,'GET','/catalog/researchers',() => page.getByRole('combobox',{name:'Sort',exact:true}).selectOption('name-desc'));
  assert.equal(sorted.data[0].id, areaResult.data[0].id);
  await page.getByRole('button',{name:'View Profile',exact:true}).click();
  await expect(page).toHaveURL(/\/researchers\/\d+/);
  await expect(page.getByRole('heading',{name:sajid[0].SCHOLAR_NAME,exact:true}).first()).toBeVisible();

  for(const route of ['publications','universities','research-areas']) {
    const result = await catalog(route);
    assert.equal(result.source,'oracle');
    assert.ok(result.data.every(record=>/^\d+$/.test(record.id)));
    await expect(page.locator('#catalog-results')).toContainText('matching records.');
  }
  const byScholars=await observed(page,'GET','/catalog/research-areas',() =>
    page.getByRole('combobox',{name:'Sort',exact:true}).selectOption('scholars'),200,{sortBy:'scholars',sortOrder:'desc'});
  const counts=byScholars.data.map(record=>record.scholars).filter(Number.isFinite);
  assert.deepEqual(counts,[...counts].sort((left,right)=>right-left));
  await expect(page.getByRole('link',{name:'Manage interests',exact:true})).toHaveAttribute('href','/interests');
  const publications = await observedNavigation(page,origin,'/publications?page=2&sort=oldest','/catalog/publications');
  assert.equal(publications.pagination.page,2);
  assert.ok(publications.data.length);
  const next = await observed(page,'GET','/catalog/publications',() => page.getByRole('button',{name:'Next page',exact:true}).click());
  assert.equal(next.pagination.page,3);
  assert.notEqual(next.data[0].id,publications.data[0].id);
  const recent=await observed(page,'GET','/catalog/publications',() =>
    page.getByRole('button',{name:'Recent (2023+)',exact:true}).click(),200,{yearFrom:'2023'});
  assert.ok(recent.data.length && recent.data.every(record=>record.year>=2023));
  const cited=await observed(page,'GET','/catalog/publications',() =>
    page.getByRole('button',{name:'Has Citations',exact:true}).click(),200,{hasCitations:'true'});
  assert.ok(cited.data.every(record=>record.citations>0));
  await page.goto(origin+'/researchers');
  const empty = await observed(page,'GET','/catalog/researchers',() => page.locator('#scholar-search-input').fill('zztestnomatch'),200,{q:'zztestnomatch'});
  assert.equal(empty.pagination.total,0);
  const reset = await observed(page,'GET','/catalog/researchers',() => page.locator('#reset-filters').click());
  assert.equal(reset.pagination.total,totals.researchers);
  await observedNavigation(page,origin,'/dashboard','/dashboard/overview');
  const trends = await observedNavigation(page,origin,'/analytics','/analytics/research-trends');
  assert.equal(trends.source,'oracle');
  await expect(page.getByLabel('publications chart').first()).toBeVisible();
  const universityMetric=await observed(page,'GET','/rankings/universities',() =>
    page.locator('#uni-metric-scholars').click(),200,{metric:'researchers'});
  assert.equal(universityMetric.source,'oracle');
  await expect(page.getByLabel('scholars chart')).toBeVisible();
  const scholarMetric=await observed(page,'GET','/rankings/researchers',() =>
    page.locator('#sch-metric-h').click(),200,{metric:'hIndex'});
  assert.equal(scholarMetric.source,'oracle');
  await expect(page.getByLabel('hIndex chart')).toBeVisible();
  await page.getByRole('combobox',{name:'Research area',exact:true}).selectOption('unassigned');
  const coverage=await observed(page,'GET','/catalog/publications',() =>
    page.getByRole('button',{name:'View publications',exact:true}).click(),200,{researchAreaId:'unassigned'});
  assert.ok(coverage.data.every(record=>!record.areaId));
  await page.goto(origin+'/trends');
  await page.getByRole('button',{name:'Choose Research area',exact:true}).click();
  const areaTrend = await observed(page,'GET','/analytics/area-trends',() =>
    page.getByRole('combobox',{name:'Research area',exact:true}).selectOption(targets.area));
  assert.equal(areaTrend.source,'oracle');
  if (!areaTrend.data.length) await expect(page.getByText('No trends are stored for this research area.')).toBeVisible();
  for(const route of ['researchers','universities']){
    await page.goto(origin+'/rankings/'+route);
    const comparison=page.locator('section').filter({has:page.getByRole('heading',{name:`Compare ${route}`,exact:true})});
    await comparison.locator('input[type=checkbox]').first().check();
    const result=await observed(page,'GET','/compare/'+route,() => comparison.locator('input[type=checkbox]').nth(1).check());
    assert.equal(result.source,'oracle');
    await expect(comparison.getByRole('table')).toBeVisible();
    if (route==='universities'){
      const stored = page.locator('section').filter({has:page.getByRole('heading',{name:'Area-Specific University Rankings',exact:true})});
      await stored.getByRole('button',{name:'Choose Research area',exact:true}).click();
      const rankings=await observed(page,'GET','/rankings/area-universities',() => stored.getByRole('combobox',{name:'Research area',exact:true}).selectOption(targets.area));
      assert.equal(rankings.source,'oracle');
      if (!rankings.data.length) await expect(stored.getByText('No rankings are stored for this research area.')).toBeVisible();
    }
  }
  const rec = await observed(page,'GET','/recommendations/researchers',()=>page.goto(origin+'/recommendations?area='+targets.area));
  assert.equal(rec.source,'oracle');
  assert.ok(rec.data.length);
  const category=page.getByRole('combobox',{name:'Recommendation category',exact:true});
  const papers=await observed(page,'GET','/recommendations/publications',()=>category.selectOption('publications'));
  assert.equal(papers.source,'oracle');
  if (!papers.data.length) await expect(page.getByText('No explicit area associations are available in this dataset.')).toBeVisible();
  const universities=await observed(page,'GET','/recommendations/universities',()=>category.selectOption('universities'));
  assert.equal(universities.source,'oracle');
  assert.ok(universities.data.length);
}
async function login(page, email, password, expected = 201) {
  await page.locator('input[type=email]').fill(email);
  await page.locator('input[type=password]').fill(password);
  await observed(page,'POST','/auth/login',()=>page.locator('form button[type=submit]').click(),expected);
}
async function verifyRetainedAccount(page, origin, account) {
  const { email, password, name } = account;
  await page.goto(origin + '/profile');
  await expect(page).toHaveURL(/\/login$/);
  await login(page, email, 'invalid-test-password', 401);
  await expect(page.getByRole('alert').filter({hasText:'The email or password was incorrect.'}).first()).toBeVisible();
  await login(page, email, password);
  await expect(page.getByRole('main').getByText(name,{exact:true})).toBeVisible();
  await move(page,'/interests');
  await expect(page.getByRole('button',{name:new RegExp(targets.areaName+'.*Selected','i')}).first()).toBeVisible();
  await move(page,'/favourites');
  await expect(page.locator('main time').first()).toBeVisible();
  await page.getByRole('tab',{name:/Favourite Publications/}).click();
  await expect(page.locator('main time:visible').first()).toBeVisible();
  await move(page,'/recommendations/history');
  await expect(page.locator('main time').first()).toBeVisible();
  await move(page,'/admin');
  await expect(page.getByRole('heading',{name:'Administrator access required'})).toBeVisible();
  await move(page,'/profile');
  await page.getByRole('button',{name:'Sign out',exact:true}).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto(origin+'/register');
  await page.locator('#fullName').fill(name);
  await page.getByLabel('Email Address').fill(email.toUpperCase());
  await page.locator('#password').fill(password);
  await page.locator('#confirmPassword').fill(password);
  await page.locator('#terms').check();
  await observed(page,'POST','/auth/register',()=>page.getByRole('button',{name:'Create Account'}).click(),409);
  await expect(page.getByRole('alert').filter({hasText:'This email address is already in use.'}).first()).toBeVisible();
}

async function verifyAdmin(page, origin, email, password) {
  await page.goto(origin+'/admin/login');
  await page.locator('#admin-identifier').fill(email);
  await page.locator('#admin-password').fill(password);
  await observed(page,'POST','/auth/admin/login',()=>page.getByRole('button',{name:'Sign In to Admin Portal'}).click(),201);
  await expect(page.getByRole('heading',{name:'Dataset administration'})).toBeVisible();
  await menu(page,'Manage Scholars');
  await expect(page.getByRole('heading',{name:'Manage scholars',exact:true})).toBeVisible();
  await expect(page.getByText('4 records',{exact:true})).toBeVisible();
}
async function accountJourney(page, origin, index, connection) {
  const email = `rc-browser-${run}-${index}@example.test`;
  const password = newPassword();
  assert.equal((await query(connection,'SELECT SCHOLAR_ID FROM SCHOLARS WHERE EMAIL=:email',{email})).length,0,'browser account must be new');
  await page.goto(origin + '/register');
  await page.locator('#fullName').fill('Browser Oracle Scholar ' + index);
  await page.getByLabel('Email Address').fill(email);
  await page.locator('#password').fill(password);
  await page.locator('#confirmPassword').fill(password);
  await page.locator('#terms').check();
  const registered=await observed(page,'POST','/auth/register',()=>page.getByRole('button',{name:'Create Account'}).click(),201);
  const id=registered.id.replace('scholar:','');
  assert.match(id,/^\d+$/);
  console.log(origin, 'browser registration HTTP 201; scholar ID',id);
  await expect(page).toHaveURL(/\/onboarding/);
  await page.getByRole('button',{name:'Skip for Now'}).first().click();
  await move(page,'/profile');
  await expect(page.getByRole('heading',{name:'My Profile'})).toBeVisible();
  await expect(page.getByText(email,{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Edit Profile',exact:true}).first().click();
  const name='Browser Oracle Verified ' + index;
  await page.getByLabel('Full name', {exact:true}).fill(name);
  await observed(page,'PATCH','/users/me/profile',()=>page.getByRole('button',{name:'Save Changes',exact:true}).click());
  await move(page,'/interests');
  const interest=page.getByRole('button',{name:new RegExp(targets.areaName.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'.*Select interest','i')}).first();
  await interest.click();
  await observed(page,'PUT','/users/me/interests',()=>page.getByRole('button',{name:'Save Interests',exact:true}).click());
  for(const [kind, entity] of [['researchers',targets.scholar],['publications',targets.paper]]) {
    await move(page,`/${kind}/${entity}`);
    const favourite=page.getByRole('button',{name:/Add to Favourites|Save to Favourites/i}).first();
    const route=`/users/me/preferences/${kind}/${entity}`;
    await observed(page,'POST',route,()=>favourite.click(),201);
    await observed(page,'DELETE',route,()=>page.getByRole('button',{name:/Remove from Favourites/i}).first().click());
    await observed(page,'POST',route,()=>favourite.click(),201);
  }
  await move(page,'/recommendations?area='+targets.area);
  await observed(page,'POST','/users/me/recommendation-history',()=>page.locator('#recommendation-results').getByRole('button',{name:'Save to history'}).first().click(),201);
  await move(page,'/recommendations/history');
  await expect(page.locator('main time').first()).toBeVisible();
  await move(page,'/favourites');
  await expect(page.locator('main time').first()).toBeVisible();
  await move(page,'/admin');
  await expect(page.getByRole('heading',{name:'Administrator access required'})).toBeVisible();
  await move(page,'/profile');
  await page.getByRole('button',{name:'Sign out',exact:true}).click();
  await expect(page).toHaveURL(/\/login/);
  await login(page,email,'invalid-test-password',401);
  await expect(page.getByRole('alert').filter({hasText:'The email or password was incorrect.'}).first()).toBeVisible();
  await login(page,email,password);
  await move(page,'/profile');
  await expect(page.getByText(name,{exact:true}).first()).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/login/);
  await login(page,email,password);
  await expect(page.getByText(name,{exact:true}).first()).toBeVisible();
  const [persisted]=await query(connection,`SELECT SCHOLAR_NAME, CASE WHEN PASSWORD_HASH LIKE '$2%' THEN 1 ELSE 0 END HASHED,
    (SELECT COUNT(*) FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID=s.SCHOLAR_ID) INTERESTS,
    (SELECT COUNT(*) FROM FAVOURITE_SCHOLARS WHERE SCHOLAR_ID=s.SCHOLAR_ID) SCHOLARS,
    (SELECT COUNT(*) FROM FAVOURITE_PUBLICATIONS WHERE SCHOLAR_ID=s.SCHOLAR_ID) PUBLICATIONS,
    (SELECT COUNT(*) FROM RECOMMENDED_SCHOLARS WHERE SCHOLAR_ID=s.SCHOLAR_ID) HISTORY
    FROM SCHOLARS s WHERE SCHOLAR_ID=:id`,{id:Number(id)});
  assert.deepEqual(persisted,{SCHOLAR_NAME:name,HASHED:1,INTERESTS:1,SCHOLARS:1,PUBLICATIONS:1,HISTORY:1});
}
async function main() {
  const ready=await get('/health/ready');
  assert.equal(ready.academic.dataMode,'oracle');
  if(stage==='write') assert.ok(ready.user.writesEnabled && /^[a-z0-9]{8,24}$/.test(run ?? ''));
  const connection=await oracle.getConnection({user:config.ORACLE_USER,password:config.ORACLE_PASSWORD,connectString:config.ORACLE_CONNECT_STRING});
  const browser=await chromium.launch({executablePath:'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'});
  try {
    const [totals]=await query(connection,`SELECT
      (SELECT COUNT(*) FROM SCHOLARS s WHERE s.SCHOLAR_PROFILE_URL IS NOT NULL OR EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID=s.SCHOLAR_ID)) "researchers",
      (SELECT COUNT(*) FROM HEIS) "universities",
      (SELECT COUNT(*) FROM PUBLICATIONS) "publications",
      (SELECT COUNT(*) FROM RESEARCH_AREAS) "researchAreas" FROM DUAL`);
    const sajid=await query(connection,"SELECT SCHOLAR_NAME FROM SCHOLARS WHERE LOWER(SCHOLAR_NAME) LIKE '%sajid%'");
    const researchers=(await get('/catalog/researchers?q=sajid')).data;
    const areas=(await get('/catalog/research-areas?limit=10&sortBy=name')).data;
    const area=areas.find(item=>researchers[0].areaIds.includes(item.id));
    Object.assign(targets,{area:area.id,areaName:area.name,scholar:researchers[0].id,paper:(await get('/catalog/publications?limit=1')).data[0].id});
    console.log('Independent Oracle dataset counts:',totals);
    let adminPassword;
    const adminEmail='rc-test-admin-fyp261128v1@example.test';
    const retained=[];
    if (stage==='resume') {
      assert.equal(process.env.RC_APPROVED_TEST_ACCOUNT_ROTATION,'true');
      assert.ok(ready.user.writesEnabled);
      const bcrypt=appRequire('bcrypt');
      try {
        for(const [index,id] of [6,7].entries()){
          const email=`rc-browser-nov28live-${index+1}@example.test`;
          const name=`Browser Oracle Verified ${index+1}`;
          const [account]=await query(connection,`SELECT SCHOLAR_NAME,
            (SELECT COUNT(*) FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID=s.SCHOLAR_ID) INTERESTS,
            (SELECT COUNT(*) FROM FAVOURITE_SCHOLARS WHERE SCHOLAR_ID=s.SCHOLAR_ID) SCHOLARS,
            (SELECT COUNT(*) FROM FAVOURITE_PUBLICATIONS WHERE SCHOLAR_ID=s.SCHOLAR_ID) PUBLICATIONS,
            (SELECT COUNT(*) FROM RECOMMENDED_SCHOLARS WHERE SCHOLAR_ID=s.SCHOLAR_ID) HISTORY
            FROM SCHOLARS s WHERE s.SCHOLAR_ID=:id AND s.EMAIL=:email AND s.SCHOLAR_PROFILE_URL IS NULL`,{id,email});
          assert.deepEqual(account,{SCHOLAR_NAME:name,INTERESTS:1,SCHOLARS:1,PUBLICATIONS:1,HISTORY:1});
          const password=newPassword();
          const result=await connection.execute(
            'UPDATE SCHOLARS SET PASSWORD_HASH=:hash WHERE SCHOLAR_ID=:id AND EMAIL=:email AND SCHOLAR_PROFILE_URL IS NULL',
            {hash:await bcrypt.hash(password,12),id,email});
          assert.equal(result.rowsAffected,1);
          retained.push({email,name,password});
        }
        adminPassword=newPassword();
        const result=await connection.execute('UPDATE ADMIN SET PASSWORD_HASH=:hash WHERE ADMIN_ID=1 AND EMAIL=:email',
          {hash:await bcrypt.hash(adminPassword,12),email:adminEmail});
        assert.equal(result.rowsAffected,1);
        await connection.commit();
        console.log('Retained scholar data confirmed; rotated only the three approved test passwords.');
      } catch(error) {
        await connection.rollback();
        throw error;
      }
    }
    if (stage==='admin') {
      assert.equal(process.env.RC_APPROVED_TEST_ADMIN_ROTATION,'true');
      assert.ok(ready.user.writesEnabled);
      adminPassword=newPassword();
      const result=await connection.execute('UPDATE ADMIN SET PASSWORD_HASH=:hash WHERE ADMIN_ID=1 AND EMAIL=:email',
        {hash:await appRequire('bcrypt').hash(adminPassword,12),email:adminEmail});
      if (result.rowsAffected!==1){await connection.rollback();throw new Error('Dedicated test administrator not found');}
      await connection.commit();
    }
    for(const [index, origin] of origins.entries()) {
      current=origin;
      const page=await browser.newPage();
      const failures=[];
      page.on('console',message=>{
        if(message.type()!=='error') return;
        if(stage==='expired' && /Failed to load resource.*401/.test(message.text())) return;
        if(stage==='retained' && /Failed to load resource.*403/.test(message.text())) return;
        if(stage==='feedback' && /Failed to load resource.*(401|409)/.test(message.text())) return;
        if(['read','retained','expired','feedback','navigation'].includes(stage)) failures.push('unexpected browser console error: '+message.text());
      });
      page.on('pageerror',()=>failures.push('uncaught browser exception'));
      page.on('requestfailed',r=>{if(r.url().startsWith(api)&&!r.failure()?.errorText.includes('ERR_ABORTED'))failures.push('failed API request: '+new URL(r.url()).pathname);});
      page.on('response',response=>{
        if(!response.url().startsWith(api)||response.status()<400) return;
        const route=new URL(response.url()).pathname;
        const expected = stage!=='read' && (
          response.status()===401 && route.endsWith('/auth/login') ||
          response.status()===403 && route.endsWith('/admin/access') ||
          response.status()===409 && route.endsWith('/auth/register') ||
          stage==='expired' && response.status()===401 && route.endsWith('/auth/me')
        );
        if(!expected) failures.push(response.status()+' '+route);
      });
      try {
        if(stage==='read') await readJourney(page,origin,totals,sajid);
        if(stage==='expired') await verifyExpiredSession(page,origin);
        if(stage==='feedback') await verifyAccountFeedback(page,origin,index);
        if(stage==='navigation') await verifyNavigation(page,origin,index);
        if(stage==='retained') await verifyRetainedControls(page,origin,index,connection);
        if(stage==='write') await accountJourney(page,origin,index+1,connection);
        if(stage==='resume') await verifyRetainedAccount(page,origin,retained[index]);
        if(stage==='resume'||stage==='admin') await verifyAdmin(page,origin,adminEmail,adminPassword);
        assert.deepEqual(failures,[]);
        console.log('PASS',stage,origin);
        if(stage==='write' && index===0) await page.waitForTimeout(61000);
      } finally {
        if(failures.length) console.error(failures.join('\n'));
        await page.close();
      }
    }
  } finally {
    await browser.close();
    await connection.close();
  }
}
main().catch(error=>{
  const message = passwords.reduce((safe,password) => safe.replaceAll(password,'[redacted]'),error.message);
  console.error('FAIL',stage,current,message.split('\n').slice(0,16).join('\n'));
  process.exitCode=1;
});
