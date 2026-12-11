/* global console */
const process=require('node:process');
const {URL}=require('node:url');
const {chromium}=require('@playwright/test'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const out=path.resolve('../nlp/artifacts/v2-optimization');
 const browser=await chromium.launch({headless:true,executablePath:'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'});
 const evidence=[];
 try{
 for(const origin of ['http://localhost:5173','http://127.0.0.1:5173']){
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Do not render publications or search results while the blind cohort is reserved.
 await page.route('**/api/v1/**',async route=>{
 const url=new URL(route.request().url());
 if(/publications|search|recommendations/.test(url.pathname))return route.abort();
 return route.continue();
 });
 const r=await page.goto(origin+'/researchers',{waitUntil:'networkidle'});
 await page.screenshot({path:path.join(out,origin.includes('localhost')?'website-localhost.png':'website-127.png'),fullPage:true});
 evidence.push({origin,status:r.status(),title:await page.title(),body:(await page.locator('body').innerText()).slice(0,300),errors});
 await page.close();
 }
 }finally{await browser.close()}
 fs.writeFileSync(path.join(out,'browser.json'),JSON.stringify(evidence,null,2));
 console.log(evidence);
})().catch(e=>{console.error(e);process.exitCode=1});
