import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';

const base='http://localhost:4173';
const out=resolve('screenshots/final');
await mkdir(out,{recursive:true});
let checks=0;
const ok=(value,message)=>{assert.ok(value,message); checks++;};
const browser=await chromium.launch({executablePath:'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const shot=async(name,locator)=>{await page.waitForTimeout(200);await (locator??page).screenshot({path:resolve(out,`${name}.png`)});};
await page.goto(base,{waitUntil:'networkidle'});
for(const name of ['Home','About','Expertise','Team','CV Centre','Project','Contact']){
  await page.getByRole('navigation').getByRole('link',{name,exact:true}).click();
  ok((await page.url()).includes('#'),'section navigation works');
}
await page.getByRole('link',{name:'AAA Nexus home'}).click();
await page.waitForTimeout(300);
await shot('hero');
for(const section of ['about','expertise','team','cvs','project','contact']){
  await page.locator(`#${section}`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await shot(section,page.locator(`#${section}`));
}
await shot('footer',page.locator('footer'));
for(let i=0;i<3;i++){
  await page.getByRole('button',{name:'View full profile',exact:true}).nth(i).click();
  ok(await page.getByRole('dialog').isVisible(),'team modal opens');
  if(i===0)await shot('team-profile',page.getByRole('dialog'));
  await page.keyboard.press('Escape');
  ok(await page.getByRole('dialog').count()===0,'Escape closes team modal');
}
const members=['syed-agha-shah-hussain','muhammad-aamir','abdullah-ahmed'];
for(let i=0;i<members.length;i++){
  const id=members[i];
  const metadata=await (await context.request.get(`${base}/api/cvs/${id}/metadata`)).json();
  const expected=await readFile(resolve('output/pdf',metadata.fileName));
  for(const action of ['preview','download']){
    const result=await context.request.get(`${base}/api/cvs/${id}/${action}`);
    ok(result.ok(),`${id} ${action} status`);
    ok((await result.body()).equals(expected),`${id} ${action} bytes match approved source`);
  }
  await page.getByRole('button',{name:'View',exact:true}).nth(i).click();
  await page.getByLabel('Page 1 of 1',{exact:true}).waitFor();
  await page.waitForFunction(()=>{const c=document.querySelector('.pdf-stage canvas');return c&&c.width>0;});
  const initial=await page.locator('.pdf-stage canvas').evaluate(c=>c.width);
  await page.getByRole('button',{name:'Zoom in',exact:true}).click();
  await page.waitForFunction(width=>document.querySelector('.pdf-stage canvas').width>width,initial);
  ok(true,'zoom in renders larger canvas');
  await page.getByRole('button',{name:'Zoom out',exact:true}).click();
  ok(await page.getByRole('button',{name:'Next page'}).isDisabled(),'single-page PDF navigation correct');
  await page.getByRole('button',{name:'Fullscreen',exact:true}).click();
  ok(await page.evaluate(()=>!!document.fullscreenElement),'fullscreen entered');
  await page.evaluate(()=>document.exitFullscreen());
  if(i===0)await shot('pdf-viewer',page.getByRole('dialog'));
  // Invoke the actual print action and verify its same-origin print surface.
  const popupPromise=page.waitForEvent('popup');
  await page.getByRole('button',{name:'Print',exact:true}).click();
  const popup=await popupPromise;
  await popup.locator('img').waitFor();
  ok(await popup.locator('img').count()===1,'print action renders actual PDF page');
  await popup.close();
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Email',exact:true}).nth(i).click();
  const dialog=page.getByRole('dialog');
  if(i===0)await shot('email-modal',dialog);
  await dialog.getByLabel('Recipient email').fill('qa@example.com');
  await dialog.getByRole('button',{name:'Send verification code'}).click();
  await dialog.locator('.dev-code').waitFor();
  const code=(await dialog.locator('.dev-code').innerText()).match(/\d{6}/)[0];
  if(i===0)await dialog.screenshot({path:resolve(out,'recipient-verification.png'),mask:[dialog.locator('.dev-code') ]});
  await dialog.getByLabel('Verification code',{exact:true}).fill('000000');
  await dialog.getByRole('checkbox').check();
  await dialog.getByRole('button',{name:'Send document',exact:true}).click();
  await page.getByText('Verification code is invalid',{exact:true}).last().waitFor();
  ok(true,'invalid verification code rejected');
  await dialog.getByLabel('Verification code',{exact:true}).fill(code);
  await dialog.getByRole('button',{name:'Send document',exact:true}).click();
  await dialog.waitFor({state:'detached'});
  ok(true,`${id} verified attachment preview succeeds`);
}
for(const width of [1440,1024,768,390]){
  await page.setViewportSize({width,height:1000});
  await page.goto(base,{waitUntil:'networkidle'});
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`no horizontal overflow at ${width}`);
  if(width===390){
    await shot('mobile-homepage');
    await page.getByRole('button',{name:'Toggle navigation'}).click();
    ok(await page.getByRole('navigation').isVisible(),'mobile navigation opens');
    await shot('mobile-navigation');
    await page.getByRole('navigation').getByRole('link',{name:'Team',exact:true}).click();
    await page.waitForTimeout(400);await shot('mobile-team',page.locator('#team'));
    await shot('mobile-cvs',page.locator('#cvs'));
    await page.getByRole('button',{name:'View',exact:true}).first().click();
    await page.getByLabel('Page 1 of 1',{exact:true}).waitFor();
    await page.waitForTimeout(300);await shot('mobile-viewer',page.getByRole('dialog'));
    await page.keyboard.press('Escape');
  }else await shot(`layout-${width}`);
}
await page.goto(`${base}/#team-abdullah-ahmed`);
await page.getByRole('dialog',{name:'Abdullah Ahmed',exact:true}).waitFor();ok(true,'shared profile deep link opens correct member');
await page.keyboard.press('Escape');
const invalid=await context.request.post(`${base}/api/cvs/abdullah-ahmed/request-verification`,{data:{recipientEmail:'invalid'}});ok(invalid.status()===400,'invalid email rejected');
const forward=await context.request.post(`${base}/api/cvs/abdullah-ahmed/forward`,{data:{recipientEmail:'qa@example.com',subject:'CV request',message:''}});ok(forward.status()===401,'unauthorized forwarding blocked');
const contact=await context.request.post(`${base}/api/contact`,{data:{name:'QA tester',email:'qa@example.com',subject:'Test message',message:'Testing local preview mode.',website:''}});ok((await contact.json()).deliveryMode==='preview','contact reports preview mode');
const invalidContact=await context.request.post(`${base}/api/contact`,{data:{name:'X',email:'invalid',subject:'x',message:'x'}});ok(invalidContact.status()===400,'invalid contact rejected');
await page.getByLabel('Name',{exact:true}).fill('QA tester');
await page.getByLabel('Email',{exact:true}).fill('qa@example.com');
await page.getByLabel('Subject',{exact:true}).fill('Local preview test');
await page.getByLabel('Message',{exact:true}).fill('Testing the local contact form preview.');
await page.getByRole('button',{name:'Send message',exact:true}).click();
await page.getByText('Development email preview generated; no external message was delivered.',{exact:true}).waitFor();ok(true,'contact form connects to API');
await page.route('**/api/cvs/syed-agha-shah-hussain/preview',route=>route.fulfill({status:503,body:'Unavailable'}));
await page.getByRole('button',{name:'View',exact:true}).first().click();
await page.getByText('Unable to load this profile document.',{exact:true}).waitFor();ok(true,'PDF error state displays');
await page.keyboard.press('Escape');await page.unroute('**/api/cvs/syed-agha-shah-hussain/preview');
let limited=false;for(let i=0;i<35;i++){const r=await context.request.post(`${base}/api/cvs/abdullah-ahmed/request-verification`,{data:{recipientEmail:'invalid'}});if(r.status()===429){limited=true;break;}}ok(limited,'rate limiting enforced');
ok(errors.length===0,`browser errors: ${errors.join(';')}`);
await page.setViewportSize({width:1440,height:1000});await page.goto(base,{waitUntil:'networkidle'});
for(const section of ['about','expertise','team','cvs','project','contact']){await page.locator(`#${section}`).scrollIntoViewIfNeeded();await page.waitForTimeout(150);}
await page.screenshot({path:resolve(out,'complete-desktop-page.png'),fullPage:true});
await browser.close();
await writeFile(resolve(out,'results.json'),JSON.stringify({checks,passed:checks,browserErrors:errors,widths:[1440,1024,768,390],emailMode:'preview',timestamp:new Date().toISOString()},null,2));
console.log(`${checks} browser/API checks passed. Evidence: ${out}`);
