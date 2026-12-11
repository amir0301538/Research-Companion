const {spawn}=require('child_process');const http=require('http');const assert=require('assert');
const frontendOrigins=['http://localhost:5173','http://127.0.0.1:5173'];
const env={...process.env,DATA_MODE:'mock',NODE_ENV:'development',FRONTEND_ORIGIN:frontendOrigins.join(','),JWT_SECRET:'local-integration-test-secret-32-characters-long',DEV_ADMIN_EMAIL:'admin@example.test',DEV_ADMIN_PASSWORD:'sample-admin-password-123',BCRYPT_ROUNDS:'10',API_GATEWAY_PORT:'31347',ACADEMIC_SERVICE_PORT:'41347',ANALYTICS_SERVICE_PORT:'41348',RECOMMENDATION_SERVICE_PORT:'41349',USER_SERVICE_PORT:'41350',MICROSERVICE_TIMEOUT_MS:'900'};
let gateway,academic,analytics,recommendation,user;
const start=name=>spawn(process.execPath,[`dist/apps/${name}/main.js`],{env,stdio:'ignore'});
function request(path,body,token,method){return new Promise((resolve,reject)=>{const raw=body?JSON.stringify(body):null;const req=http.request('http://127.0.0.1:31347'+path,{method:method||(body?'POST':'GET'),headers:{...(raw?{'Content-Type':'application/json','Content-Length':Buffer.byteLength(raw)}:{}),...(token?{Authorization:'Bearer '+token}:{})}},res=>{let text='';res.on('data',x=>text+=x);res.on('end',()=>resolve({status:res.statusCode,body:text}));});req.setTimeout(4000,()=>req.destroy(new Error('timeout')));req.on('error',reject);if(raw)req.write(raw);req.end();});}
async function until(fn){let last;for(let i=0;i<80;i++){try{if(await fn())return;}catch(e){last=e;}await new Promise(r=>setTimeout(r,200));}throw last||new Error('Condition not met');}
(async()=>{try{
 academic=start('academic-service');analytics=start('analytics-service');recommendation=start('recommendation-service');user=start('user-service');gateway=start('api-gateway');
 await until(async()=> (await request('/api/v1/health/ready')).status===200);
 for(const origin of [...frontendOrigins,'http://unapproved.example.test']){
  for(const [route,method,headers] of [['auth/register','POST','content-type'],['users/me/profile','PATCH','authorization,content-type']]){
   const response=await fetch('http://127.0.0.1:31347/api/v1/'+route,{method:'OPTIONS',headers:{
    Origin:origin,'Access-Control-Request-Method':method,'Access-Control-Request-Headers':headers,
   }});
   assert.equal(response.status,204);
   assert.equal(response.headers.get('access-control-allow-origin'),frontendOrigins.includes(origin)?origin:null);
   assert.ok(response.headers.get('access-control-allow-methods').includes(method));
   for(const header of headers.split(','))assert.ok(response.headers.get('access-control-allow-headers').toLowerCase().includes(header));
  }
 }
 let r=await request('/api/v1/catalog/researchers?universityId=hamdard&limit=1');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).data[0].id,'umar-khan');
 assert.equal((await request('/api/v1/catalog/researchers/bogus')).status,404);assert.equal((await request('/api/v1/catalog/publications?page=0')).status,400);
 r=await request('/api/v1/catalog/researchers/umar-khan/publications/page?page=2&limit=1');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).pagination.total,2);assert.equal(JSON.parse(r.body).data.length,1);
 r=await request('/api/v1/dashboard/overview');assert.equal(JSON.parse(r.body).publications,4);
 r=await request('/api/v1/recommendations/researchers?researchAreaId=artificial-intelligence');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).pagination.total,2);
 assert.equal((await request('/api/v1/recommendations/publications?researchAreaId=artificial-intelligence')).status,200);
 assert.equal((await request('/api/v1/auth/me')).status,401);
 r=await request('/api/v1/auth/register',{name:'Scholar',email:'test@example.test',password:'strong-password-123'});assert.equal(r.status,201);assert.ok(!r.body.includes('passwordHash'));
 assert.equal((await request('/api/v1/auth/register',{name:'Attacker',email:'attacker@example.test',password:'strong-password-123',role:'ADMIN'})).status,400);
 r=await request('/api/v1/auth/login',{email:'test@example.test',password:'strong-password-123'});assert.equal(r.status,201);const token=JSON.parse(r.body).accessToken;assert.ok(token);
 for(const [kind,id] of [['interests','artificial-intelligence'],['researchers','umar-khan'],['publications','pub-1042']]){const path=`/api/v1/users/me/preferences/${kind}/${id}`;assert.equal((await request(path,null,null,'POST')).status,401);assert.equal((await request(path,null,token,'POST')).status,201);assert.equal((await request(path,null,token,'POST')).status,201);let prefs=JSON.parse((await request('/api/v1/users/me/preferences',null,token)).body);assert.equal(prefs[kind].length,1);assert.equal((await request(path,null,token,'DELETE')).status,200);prefs=JSON.parse((await request('/api/v1/users/me/preferences',null,token)).body);assert.equal(prefs[kind].length,0);}
 assert.equal((await request('/api/v1/auth/me',null,token)).status,200);assert.equal((await request('/api/v1/admin/access',null,token)).status,403);assert.equal((await request('/api/v1/auth/me',null,'invalid')).status,401);
 r=await request('/api/v1/auth/admin/login',{email:'admin@example.test',password:'sample-admin-password-123'});assert.equal(r.status,201);const adminToken=JSON.parse(r.body).accessToken;assert.equal((await request('/api/v1/admin/overview',null,adminToken)).status,200);
 assert.equal((await request('/api/v1/admin/catalog/researchers?limit=1',null,token)).status,403);
 r=await request('/api/v1/admin/catalog/researchers?limit=1',null,adminToken);assert.equal(r.status,200);assert.equal(JSON.parse(r.body).data.length,1);
 const account='/api/v1/users/me';
 assert.equal((await request(account+'/profile',{name:'Changed',id:'attacker'},token,'PATCH')).status,400);
 assert.equal((await request(account+'/profile',{name:'Changed'},adminToken,'PATCH')).status,403);
 r=await request(account+'/profile',{name:' Changed '},token,'PATCH');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).name,'Changed');
 assert.equal(JSON.parse((await request('/api/v1/auth/me',null,token)).body).name,'Changed');
 const area='artificial-intelligence';
 const prefs=async bearer=>JSON.parse((await request(account+'/preferences',null,bearer)).body);
 assert.equal((await request(account+'/interests',{areaIds:[area,area]},token,'PUT')).status,400);
 assert.equal((await request(account+'/interests',{areaIds:[area]},token,'PUT')).status,200);
 assert.equal((await request(account+'/interests',{areaIds:['invalid-area']},token,'PUT')).status,404);
 assert.equal((await prefs(token)).interests[0].id,area);
 assert.equal((await request(account+'/interests',{areaIds:[]},token,'PUT')).status,200);
 assert.deepEqual((await prefs(token)).interests,[]);
 const history=account+'/recommendation-history';
 const recommendationEntry={kind:'researchers',areaId:area,entityId:'umar-khan'};
 assert.equal((await request(history)).status,401);
 assert.equal((await request(history,null,adminToken)).status,403);
 assert.equal(JSON.parse((await request(history,null,token)).body).pagination.total,0);
 assert.equal((await request(history,{...recommendationEntry,entityId:'not-associated'},token)).status,404);
 assert.equal(JSON.parse((await request(history,recommendationEntry,token)).body).recorded,true);
 assert.equal(JSON.parse((await request(history,recommendationEntry,token)).body).recorded,false);
 assert.equal(JSON.parse((await request(history,{kind:'universities',areaId:area,entityId:'hamdard'},token)).body).recorded,true);
 r=await request(history+'?page=2&limit=1',null,token);
 assert.equal(r.status,200);assert.equal(JSON.parse(r.body).pagination.total,2);assert.equal(JSON.parse(r.body).data[0].entityId,'umar-khan');assert.ok(Date.parse(JSON.parse(r.body).data[0].savedAt));
 const other={name:'Another scholar',email:'other@example.test',password:'strong-other-password-123'};
 assert.equal((await request('/api/v1/auth/register',other)).status,201);
 r=await request('/api/v1/auth/login',{email:other.email,password:other.password});
 const otherToken=JSON.parse(r.body).accessToken;
 assert.equal(JSON.parse((await request(history,null,otherToken)).body).pagination.total,0);
 const expired=require('jsonwebtoken').sign({sub:'00000000-0000-4000-8000-000000000000'},env.JWT_SECRET,{algorithm:'HS256',expiresIn:-1});assert.equal((await request('/api/v1/auth/me',null,expired)).status,401);
 for(let i=0;i<3;i++)assert.equal((await request('/api/v1/auth/login',{email:'test@example.test',password:'wrong'})).status,401);assert.equal((await request('/api/v1/auth/login',{email:'test@example.test',password:'wrong'})).status,429);
 assert.equal((await request('/api/docs')).status,200);
 recommendation.kill();await until(async()=> (await request('/api/v1/health/ready')).status===503);assert.equal((await request('/api/v1/catalog/researchers')).status,200);recommendation=start('recommendation-service');await until(async()=> (await request('/api/v1/health/ready')).status===200);
 user.kill();await until(async()=> (await request('/api/v1/health/ready')).status===503);assert.equal((await request('/api/v1/dashboard/overview')).status,200);user=start('user-service');await until(async()=> (await request('/api/v1/health/ready')).status===200);assert.equal((await request('/api/v1/auth/me',null,token)).status,401);
 analytics.kill();await until(async()=> (await request('/api/v1/health/ready')).status===503);assert.equal((await request('/api/v1/catalog/researchers')).status,200);analytics=start('analytics-service');await until(async()=> (await request('/api/v1/health/ready')).status===200);
 academic.kill();await until(async()=> (await request('/api/v1/health/ready')).status===503);assert.equal((await request('/api/v1/health')).status,200);academic=start('academic-service');await until(async()=> (await request('/api/v1/health/ready')).status===200);
 console.log('PASS: five processes, recommendations, dev authentication, role rejection, independent failures and recovery');
 }finally{for(const p of [academic,analytics,recommendation,user,gateway])if(p)p.kill();}})().catch(e=>{console.error(e);process.exitCode=1;});
