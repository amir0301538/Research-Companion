/* global fetch, URL, __dirname, console, process */
'use strict';
const { chromium, expect } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
async function run() {
  const api='http://127.0.0.1:3000/api/v1';
  const areas=await fetch(api+'/catalog/research-areas?q=Machine%20Learning&limit=100').then(r=>r.json());
  const area=areas.data.find(a=>a.name==='Machine Learning');
  assert.ok(area);
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const checks=[];
  try {
    for(const origin of ['http://localhost:5173','http://127.0.0.1:5173']){
      const page=await browser.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      const watch=(route,fn)=>Promise.all([page.waitForResponse(r=>new URL(r.url()).pathname==='/api/v1'+route && r.status()===200),fn()]).then(([r])=>r.json());
      await page.goto(origin+'/dashboard');
      await expect(page.getByRole('heading',{name:/What would you like to explore/i})).toBeVisible();
      await page.goto(origin+'/analytics');
      await expect(page.getByLabel('publications chart').first()).toBeVisible();
      const search=await watch('/search',()=>page.goto(origin+'/search?q=learning&type=publications'));
      const first=search.publications.data[0];
      await expect(page.locator('main').getByText(first.name,{exact:true}).first()).toBeVisible();
      await page.goto(origin+'/recommendations');
      await page.getByLabel('Find a research area').fill(area.name);
      await expect(page.getByRole('combobox',{name:'Research area',exact:true}).locator('option',{hasText:area.name}).first()).toBeAttached();
      const recommendations=await watch('/recommendations/researchers',()=>page.getByRole('combobox',{name:'Research area'}).selectOption(String(area.id)));
      await expect(page.locator('main').getByText(recommendations.data[0].entity.name,{exact:true}).first()).toBeVisible();
      const pubs=await watch('/recommendations/publications',()=>page.getByRole('combobox',{name:'Recommendation category',exact:true}).selectOption('publications'));
      assert.ok(Array.isArray(pubs.data));
      const universities=await watch('/recommendations/universities',()=>page.getByRole('combobox',{name:'Recommendation category',exact:true}).selectOption('universities'));
      await expect(page.locator('main').getByText(universities.data[0].entity.name,{exact:true}).first()).toBeVisible();
      assert.deepEqual(errors,[]);
      checks.push({origin,dashboard:true,analyticsChart:true,searchFirstId:first.id,recommendationArea:area.id,
        researchers:recommendations.pagination.total,publications:pubs.pagination.total,universities:universities.pagination.total,pageErrors:errors});
      await page.close();
    }
    await fs.writeFile(path.resolve(__dirname,'../../nlp/artifacts/post-training-v1/browser-workflows.json'),JSON.stringify(checks,null,2));
    console.log(checks);
  } finally { await browser.close(); }
}
run().catch(error=>{console.error(error.message);process.exitCode=1});
