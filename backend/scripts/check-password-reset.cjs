// Run locally from backend: node scripts/check-password-reset.cjs
// No passwords, emails or codes are printed. No messages are sent.
const path = require('node:path');
const fs = require('node:fs');
const configPath = path.resolve(__dirname, '..', '.env');
let failures = 0;
function fail(message){console.error('[FAIL] '+message);failures++;}
function ok(message){console.log('[OK] '+message);}
function errorCode(e){return typeof e?.code==='string'&&/^[A-Z0-9_]{1,32}$/.test(e.code)?e.code:'UNKNOWN';}
async function main(){
 if(!fs.existsSync(configPath)) {fail('backend/.env is missing. Keep your existing database configuration.');return;}
 try {require('dotenv').config({path:configPath,quiet:true});}catch{fail('Backend dependencies are missing. Run npm install inside backend.');return;}
 const env=process.env;
 const base='http://127.0.0.1:'+ (env.API_GATEWAY_PORT||3000) + '/' + (env.API_PREFIX||'api/v1').replace(/^\/+|\/+$/g,'');
 // Validation rejects empty payloads without sending a message or changing a password.
 for(const route of ['forgot-password','reset-password']){
  try {
   const r=await fetch(base+'/auth/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(6000)});
   if(r.status===400)ok('Auth route '+route+' is installed.');
   else if(r.status===404||r.status===405)fail('Auth route '+route+' missing. Merge backend source files and restart backend.');
   else fail('Unexpected HTTP '+r.status+' for '+route+'. Check backend terminal.');
  }catch{fail('API gateway unreachable. Start backend with npm run start:dev.');break;}
 }
 try{
  const r=await fetch(base+'/health/user',{signal:AbortSignal.timeout(6000)});
  if(!r.ok)fail('User service health request failed: HTTP '+r.status);
  else {
   const health=await r.json();
   if(health.ready===false) fail('User service or Oracle database is unavailable.');
   else ok('User service reachable.');
   if(health.writesEnabled===false)fail('Oracle account writes are disabled; password reset cannot update the database.');
  }
 }catch{fail('User service health check unreachable.');}
 const host=env.SMTP_HOST?.trim();
 const user=env.SMTP_USER?.trim();
 const pass=host?.toLowerCase()==='smtp.gmail.com'?env.SMTP_PASS?.replace(/\s+/g,''):env.SMTP_PASS;
 const port=Number(env.SMTP_PORT||587);
 if(!host||!user||!pass||user==='your-email@gmail.com'||pass==='YOUR_APP_PASSWORD'||![465,587].includes(port)) {
  fail('SMTP configuration incomplete or placeholder values remain. Edit backend/.env using .env.password-reset.example.');
  return;
 }
 let nodemailer;
 try{nodemailer=require('nodemailer');}catch{fail('Nodemailer is missing. Run npm install nodemailer inside backend.');return;}
 try {
  const transport=nodemailer.createTransport({host,port,secure:port===465,requireTLS:port===587,auth:{user,pass},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000,tls:{minVersion:'TLSv1.2',rejectUnauthorized:true}});
  await transport.verify();
  ok('SMTP connection and authentication passed. No email was sent.');
 }catch(e){
  const code=errorCode(e);
  const response=Number.isInteger(e?.responseCode)&&e.responseCode>=100&&e.responseCode<=599?' (SMTP '+e.responseCode+')':'';
  fail('SMTP authentication/connection failed: '+code+response);
  if(code==='EAUTH'||e?.responseCode===535)console.log('Check sender email and app password; for Gmail use an App Password, not the normal Gmail password.');
  else console.log('Check SMTP host, port, network and firewall; use port 587 or 465.');
 }
}
main().catch(()=>fail('Unexpected diagnostic failure. Check backend setup.')).finally(()=>{console.log(failures?'Resolve FAIL items and run this check again.':'Checks passed. Try Forgot password on the website with a registered email.');process.exitCode=failures?1:0;});
