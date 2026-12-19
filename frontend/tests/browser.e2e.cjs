const {test,expect}=require('@playwright/test');
const {Buffer}=require('node:buffer');
test('landing has no catalog preload; list fetches only its own page',async({page})=>{
 const requests=[];page.on('request',r=>{if(r.url().includes('/api/v1/catalog/'))requests.push(r.url());});
 const [overview]=await Promise.all([
  page.waitForResponse(response=>response.url().includes('/api/v1/dashboard/overview')),
  page.goto('/'),
 ]);
 await expect(page.getByRole('heading',{name:/Discover the Right/})).toBeVisible();
 expect(overview.ok()).toBe(true);
 const dataset=page.locator('#dataset-coverage');
 await expect(dataset.getByText('Sample dataset')).toBeVisible();
 await expect(dataset.getByText(String((await overview.json()).publications),{exact:true}).first()).toBeVisible();
 expect(requests).toEqual([]);
 await page.goto('/researchers');await expect(page.getByText('4 matching sample records.')).toBeVisible();
 await expect(page.getByRole('checkbox',{name:'University:Air University',exact:true})).toBeVisible();
 await page.waitForTimeout(600);
 const catalogRequests=requests.filter(url=>new URL(url).pathname.endsWith('/catalog/researchers'));
 expect(catalogRequests).toHaveLength(1);expect(catalogRequests[0]).toContain('page=1');
 expect(requests.filter(url=>new URL(url).pathname.endsWith('/catalog/universities'))).toHaveLength(1);
 await page.getByRole('checkbox',{name:'University:Air University',exact:true}).click();await expect(page.getByText('1 matching sample records.')).toBeVisible();await page.getByRole('button',{name:'View Profile'}).click();await expect(page.getByRole('heading',{name:'Dr Mansoor Ahmed Khan'})).toBeVisible();await expect(page.getByText(/Secure Protocol Stacks/)).toBeVisible();
});
test('academic routes and global search',async({page})=>{
 await page.goto('/publications');await expect(page.getByText('4 matching sample records.')).toBeVisible();
 await page.goto('/universities');await expect(page.getByText('4 matching sample records.')).toBeVisible();await page.goto('/universities/hamdard');await expect(page.getByRole('heading',{name:'Hamdard University'}).first()).toBeVisible();
 await page.goto('/research-areas/artificial-intelligence');await expect(page.getByRole('heading',{name:'Artificial Intelligence'}).first()).toBeVisible();
 await page.goto('/search?q=university&type=universities');await expect(page.getByRole('heading',{name:'Universities (4)'})).toBeVisible();
});
test('recommendation categories and evidence',async({page})=>{
 await page.goto('/recommendations');await page.getByRole('combobox',{name:'Research area'}).selectOption('artificial-intelligence');await expect(page.getByText('2 sample matches')).toBeVisible();await expect(page.getByText(/explicit association/).first()).toBeVisible();await page.getByRole('combobox',{name:'Recommendation category',exact:true}).selectOption('publications');await expect(page.getByText('No explicit area associations are available in this dataset.')).toBeVisible();await page.getByRole('combobox',{name:'Recommendation category',exact:true}).selectOption('universities');await expect(page.getByText('2 sample matches')).toBeVisible();
});
test('temporary registration, profile and logout',async({page})=>{
 await page.goto('/register');await page.locator('#fullName').fill('Test Scholar');await page.getByLabel('Email Address').fill(`browser-${Date.now()}@example.test`);await page.locator('#password').fill('temporary-password-123');await page.locator('#confirmPassword').fill('temporary-password-123');await page.locator('#terms').check();await page.getByRole('button',{name:'Create Account'}).click();await expect(page).toHaveURL(/onboarding/);await page.getByRole('button',{name:'Skip for Now'}).first().click();await expect(page).toHaveURL(/dashboard/);await page.getByRole('link',{name:'My Profile'}).click();await expect(page.getByRole('heading',{name:'My Profile'})).toBeVisible();await expect(page.getByRole('main').getByText('Test Scholar')).toBeVisible();await page.evaluate(()=>{globalThis.history.pushState({},'', '/admin');globalThis.dispatchEvent(new globalThis.PopStateEvent('popstate'));});await expect(page.getByRole('heading',{name:'Administrator access required'})).toBeVisible();await page.goBack();await expect(page.getByRole('heading',{name:'My Profile'})).toBeVisible();await page.getByRole('button',{name:'Sign out',exact:true}).click();await expect(page).toHaveURL(/login/);
});
test('configured development admin accesses read-only overview',async({page})=>{
 await page.goto('/admin/login');await page.locator('#admin-identifier').fill('admin@example.test');await page.locator('#admin-password').fill('example-browser-admin-pass');await page.getByRole('button',{name:'Sign In to Admin Portal'}).click();await expect(page.getByRole('heading',{name:'Development administration'})).toBeVisible();await expect(page.getByText('Read-only overview of illustrative records. Data modification and pipeline operations are unavailable.')).toBeVisible();
});
for(const width of [390,768,1024,1280,1440])test(`researcher layout at ${width}px`,async({page})=>{await page.setViewportSize({width,height:900});await page.goto('/researchers');await expect(page.getByRole('heading',{name:'Discover Scholars'})).toBeVisible();await expect(page.getByText('4 matching sample records.')).toBeVisible();const dimensions=await page.evaluate(()=>({scroll:globalThis.document.documentElement.scrollWidth,client:globalThis.document.documentElement.clientWidth}));expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);});
test('rankings and both comparison types use server data',async({page})=>{
 for(const type of ['researchers','universities']){
  await page.goto(`/rankings/${type}`);
  const ranking=page.locator('section').filter({has:page.getByRole('heading',{name:'Recorded metric ranking'})});
  await expect(ranking.locator('ol li').first()).toBeVisible();
  const comparison=page.locator('section').filter({has:page.getByRole('heading',{name:`Compare ${type}`,exact:true})});
  await expect(comparison.locator('input[type=checkbox]').first()).toBeVisible();
  await comparison.locator('input[type=checkbox]').nth(0).check();await comparison.locator('input[type=checkbox]').nth(1).check();
  await expect(comparison.getByRole('table')).toBeVisible();await expect(comparison.getByText('Collected publications')).toBeVisible();
 }
});
test('academic request failure offers a working retry',async({page})=>{
 const pattern='**/api/v1/catalog/researchers?*';await page.route(pattern,route=>route.abort());
 await page.goto('/researchers');await expect(page.getByText('Academic records are unavailable.')).toBeVisible();
 await page.unroute(pattern);await page.getByRole('button',{name:'Retry',exact:true}).click();await expect(page.getByText('4 matching sample records.')).toBeVisible();
});
test('representative navigation has no uncaught browser exceptions',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 for(const path of ['/','/dashboard','/research-areas','/analytics','/recommendations','/login']){await page.goto(path);await expect(page.locator('body')).toBeVisible();}
 expect(errors).toEqual([]);
});
for(const path of ['/recommendations','/login'])for(const width of [390,1024])test(`${path} fits at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto(path);await expect(page.locator('main').first()).toBeVisible();
 if(path==='/recommendations') await expect(page.getByRole('combobox',{name:'Research area'})).toBeVisible();
 const dimensions=await page.evaluate(()=>({scroll:globalThis.document.documentElement.scrollWidth,client:globalThis.document.documentElement.clientWidth}));expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client+1);
});
test('temporary account saves interests and favourites through API',async({page})=>{
 await page.goto('/register');await page.locator('#fullName').fill('Preference Scholar');await page.getByLabel('Email Address').fill(`pref-${Date.now()}@example.test`);await page.locator('#password').fill('temporary-password-123');await page.locator('#confirmPassword').fill('temporary-password-123');await page.locator('#terms').check();await page.getByRole('button',{name:'Create Account'}).click();await expect(page).toHaveURL(/onboarding/);
 const area=page.getByRole('button',{name:/Artificial Intelligence.*Select interest/});await area.click();const saved=page.waitForResponse(r=>r.url().endsWith('/users/me/interests')&&r.request().method()==='PUT');await page.getByRole('button',{name:'Save Interests & Continue'}).click();expect((await saved).status()).toBe(200);await expect(page).toHaveURL(/dashboard/);
 await page.locator('a[href="/researchers"]').first().click();await expect(page).toHaveURL(/researchers/);const fav=page.getByRole('button',{name:'Bookmark scholar'}).first();await fav.click();await expect(fav).toHaveAttribute('aria-pressed','true');await fav.click();await expect(fav).toHaveAttribute('aria-pressed','false');await page.locator('a[href="/publications"]').first().click();await expect(page).toHaveURL(/publications/);const paper=page.getByRole('button',{name:'Bookmark publication'}).first();await paper.click();await expect(paper).toHaveAttribute('aria-pressed','true');await paper.click();await expect(paper).toHaveAttribute('aria-pressed','false');
});
test('analytics activity charts and dashboard use bounded backend requests',async({page})=>{
 const seen=[];page.on('request',request=>{if(request.url().includes('/api/v1/'))seen.push(request.url());});
 await page.goto('/dashboard');await expect(page.getByRole('heading',{name:/What would you like to explore/i})).toBeVisible();await expect.poll(()=>seen.some(url=>url.includes('/catalog/researchers')&&url.includes('limit=4'))).toBe(true);
 await page.goto('/analytics');await expect(page.getByLabel('publications chart').first()).toBeVisible();await expect.poll(()=>seen.some(url=>url.includes('/rankings/universities')&&url.includes('limit=10'))).toBe(true);await expect.poll(()=>seen.some(url=>url.includes('/rankings/researchers')&&url.includes('limit=10'))).toBe(true);
});

test('scholar account routes require login', async ({page}) => {
 for (const route of ['/profile', '/interests', '/favourites', '/recommendations/history']) {
  await page.goto(route);
  await expect(page).toHaveURL(/\/login$/);
 }
});

test('profile edit persists, recommendation saves are explicit, and favourites display their timestamp', async ({page}) => {
 await page.goto('/register');
 await page.locator('#fullName').fill('History Scholar');
 await page.getByLabel('Email Address').fill(`history-${Date.now()}@example.test`);
 await page.locator('#password').fill('temporary-password-123');
 await page.locator('#confirmPassword').fill('temporary-password-123');
 await page.locator('#terms').check();
 await page.getByRole('button',{name:'Create Account'}).click();
 await expect(page).toHaveURL(/onboarding/);
 await page.getByRole('button',{name:'Skip for Now'}).first().click();
 await page.getByRole('link',{name:'My Profile'}).click();
 await page.getByRole('button',{name:'Edit Profile',exact:true}).first().click();
 await page.getByLabel('Full name', {exact:true}).fill('Revised Scholar');
 const updated = page.waitForResponse(response => response.url().endsWith('/users/me/profile') && response.request().method() === 'PATCH');
 await page.getByRole('button',{name:'Save Changes',exact:true}).click();
 expect((await updated).status()).toBe(200);
 await expect(page.getByRole('main').getByText('Revised Scholar',{exact:true})).toBeVisible();
 await page.getByRole('link',{name:'Recommendations',exact:true}).click();
 const historyWrites = [];
 page.on('request', request => {
  if (request.url().endsWith('/recommendation-history') && request.method() === 'POST') historyWrites.push(request.postDataJSON());
 });
 await page.getByRole('combobox',{name:'Research area',exact:true}).selectOption('artificial-intelligence');
 const row = page.locator('li').filter({ has:page.getByRole('link',{name:'Prof. Dr. Umar Shahbaz Khan',exact:true}) });
 await expect(row).toBeVisible();
 expect(historyWrites).toHaveLength(0);
 await row.getByRole('button',{name:'Add to Favourites'}).click();
 await expect(row.getByRole('button',{name:'Remove from Favourites'})).toHaveAttribute('aria-pressed','true');
 await row.getByRole('button',{name:'Save to history'}).click();
 await expect(row.getByRole('button',{name:'Saved to history'})).toBeDisabled();
 expect(historyWrites).toEqual([{kind:'researchers', areaId:'artificial-intelligence', entityId:'umar-khan'}]);
 await page.getByRole('link',{name:'View recommendation history'}).click();
 await expect(page.getByRole('heading',{name:'Recommendation history'})).toBeVisible();
 await expect(page.locator('main time')).toHaveCount(1);
 await page.locator('aside').getByRole('link',{name:'Favourites',exact:true}).click();
 await expect(page.locator('main time')).toHaveCount(1);
});

test('administrator catalogue search and reset reflect API data', async ({page}) => {
 await page.goto('/admin/login');
 await page.locator('#admin-identifier').fill('admin@example.test');
 await page.locator('#admin-password').fill('example-browser-admin-pass');
 await page.getByRole('button',{name:'Sign In to Admin Portal'}).click();
 await page.getByRole('link',{name:'Manage Scholars'}).click();
 const main = page.getByRole('main');
 await expect(main.getByText('4 records',{exact:true})).toBeVisible();
 await main.getByLabel('Search records').fill('Umar');
 await main.getByRole('button',{name:'Search',exact:true}).click();
 await expect(main.getByText('1 records',{exact:true})).toBeVisible();
 await expect(main.getByRole('link',{name:'Prof. Dr. Umar Shahbaz Khan'})).toBeVisible();
 await main.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(main.getByText('4 records',{exact:true})).toBeVisible();
});

test('analytics publication filters open the live filtered catalogue', async ({page}) => {
 await page.goto('/analytics');
 const filters = page.locator('section').filter({ has:page.getByRole('heading',{name:'Filter indexed publications'}) });
 await filters.getByLabel('Start year').fill('2022');
 await filters.getByLabel('Has citations').check();
 const request = page.waitForRequest(entry => entry.url().includes('/catalog/publications?') && entry.url().includes('hasCitations=true') && entry.url().includes('yearFrom=2022'));
 await filters.getByRole('button',{name:'View publications',exact:true}).click();
 await expect(page).toHaveURL(/\/publications\?/);
 await request;
 await expect(page.locator('#catalog-results').getByRole('status')).toHaveText('2 matching sample records.');
});

test('administrator can validate and clear a local CSV preview', async ({page}) => {
 await page.goto('/admin/login');
 await page.locator('#admin-identifier').fill('admin@example.test');
 await page.locator('#admin-password').fill('example-browser-admin-pass');
 await page.getByRole('button',{name:'Sign In to Admin Portal'}).click();
 await page.getByRole('link',{name:'Dataset Import',exact:true}).click();
 const input = page.getByLabel('Choose CSV dataset');
 await input.setInputFiles({name:'sample.csv',mimeType:'text/csv',buffer:Buffer.from('id,title\n1,Example publication\n')});
 await page.getByRole('button',{name:'Validate selected CSV'}).click();
 await expect(page.getByRole('cell',{name:'Example publication'})).toBeVisible();
 await expect(page.getByText('CSV structure is valid. This check covers column headers and row formatting.')).toBeVisible();
 await page.getByRole('button',{name:'Clear selection'}).click();
 await expect(page.getByRole('table')).toHaveCount(0);
});

test('research-area shortcuts, scholar filtering and CSV use the current area', async ({page}) => {
 await page.goto('/research-areas/artificial-intelligence');
 await page.locator('#area-tab-nav').getByRole('button',{name:'Scholars',exact:true}).click();
 const search=page.getByRole('textbox',{name:'Filter scholars on this page'});
 await search.fill('Umar');
 await expect(page.getByText('Prof. Dr. Umar Shahbaz Khan',{exact:true})).toBeVisible();
 const download=page.waitForEvent('download');
 await page.getByRole('button',{name:'Export this page as CSV'}).click();
 expect((await download).suggestedFilename()).toBe('research-companion-researchers-page-1.csv');
 await page.locator('#area-tab-nav').getByRole('button',{name:'Overview',exact:true}).click();
 await page.getByRole('button',{name:/Recommended Universities/}).click();
 await expect(page).toHaveURL(/\/recommendations\?area=artificial-intelligence&kind=universities/);
 await expect(page.getByText('2 sample matches')).toBeVisible();
});

test('public footer and screen directory link to connected routes and real records', async ({page}) => {
 await page.goto('/');
 const footer = page.locator('main footer');
 await expect(footer.getByRole('link',{name:'API Documentation'})).toHaveAttribute('href',/\/api\/docs$/);
 await footer.getByRole('link',{name:'Publications Library'}).click();
 await expect(page).toHaveURL(/\/publications$/);
 await page.goto('/screens');
 const details = page.getByRole('link').filter({ has:page.getByRole('heading',{name:'publication details',exact:true}) });
 await expect(details).toHaveAttribute('href',/\/publications\/pub-/);
 await details.click();
 await expect(page).toHaveURL(/\/publications\/pub-/);
});
