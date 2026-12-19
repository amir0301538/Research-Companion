'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const oracle = require('oracledb');
require('dotenv').config({ path: path.join(__dirname,'../.env'), quiet:true });
const dest = path.resolve(__dirname,'../../nlp/artifacts/post-training-v1');

async function main() {
  const db = await oracle.getConnection({user:process.env.ORACLE_USER, password:process.env.ORACLE_PASSWORD,
    connectString:process.env.ORACLE_CONNECT_STRING});
  const query = async sql => (await db.execute(sql,[],{outFormat:oracle.OUT_FORMAT_OBJECT})).rows;
  let identity;
  try {
    await db.execute('SET TRANSACTION READ ONLY');
    [identity] = await query("select sys_context('USERENV','CURRENT_SCHEMA') as \"schema\",sys_context('USERENV','SERVICE_NAME') as \"service\" from dual");
    assert.equal(identity.schema,'RESEARCH_COMPANION');
    assert.equal(identity.service.toLowerCase(),'freepdb1');
    const links = await query('select to_char(sp.PUBLICATION_ID) as "publication",to_char(sp.SCHOLAR_ID) as "scholar",to_char(s.HEI_ID) as "university" from SCHOLAR_PUBLICATIONS sp join SCHOLARS s on s.SCHOLAR_ID=sp.SCHOLAR_ID order by sp.PUBLICATION_ID,sp.SCHOLAR_ID');
    await fs.writeFile(path.join(dest,'authorship.json'),JSON.stringify(links));
  } finally { await db.rollback(); await db.close(); }
  const endpoints=[];
  async function get(route){
    const response=await fetch('http://127.0.0.1:3000/api/v1'+route,{signal:AbortSignal.timeout(12000)});
    assert.equal(response.status,200,route);
    const data=await response.json();
    endpoints.push({route,status:response.status,keys:Object.keys(data),total:data.pagination?.total,
      returned:Array.isArray(data.data)?data.data.length:undefined});
    return data;
  }
  const ready=await get('/health/ready');
  for (const key of ['academic','analytics','recommendation','user']) assert.ok(ready[key].ready,key);
  const snap=JSON.parse(await fs.readFile(path.join(dest,'oracle-before.json'),'utf8'));
  for (const [type,n] of [['publications',snap.publications.length],['research-areas',snap.areas.length],['researchers',undefined]]){
    const list=await get('/catalog/'+type+'?page=1&limit=2');
    assert.ok(list.data.length>0);
    if(n!==undefined)assert.equal(list.pagination.total,n);
    await get('/catalog/'+type+'/'+list.data[0].id);
  }
  const dash=await get('/dashboard/overview');
  await get('/analytics/research-trends');
  const search=await get('/search?q=learning&limit=3');
  assert.ok(JSON.stringify(search).toLowerCase().includes('learning'));
  const area=snap.areas.find(a=>a.name==='Machine Learning')||snap.areas[0];
  for(const type of ['researchers','publications','universities']){
    const result=await get('/recommendations/'+type+'?researchAreaId='+area.id);
    assert.ok(Array.isArray(result.data));
  }
  const out={identity,ready,endpoints,dashboard:dash,ranAt:new Date().toISOString()};
  await fs.writeFile(path.join(dest,'live-http.json'),JSON.stringify(out,null,2));
  console.log(endpoints.length,'successful gateway checks',identity);
}
main().catch(error=>{console.error(error.code || error.message);process.exitCode=1});
