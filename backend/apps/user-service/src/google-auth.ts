import { randomBytes } from 'crypto';
import { RpcException } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

export type GoogleIdentity = { sub: string; email: string; name: string };
export class GoogleAuth {
 private readonly nonces = new Map<string, number>();
 private verifier?: { verifyIdToken(options: {idToken:string;audience:string}):Promise<{getPayload():Record<string,unknown>|undefined}> };
 constructor(private readonly config:ConfigService) {}
 private clientId() {
  const id=this.config.get<string>('GOOGLE_CLIENT_ID')?.trim();
  if (!id || /^YOUR_/i.test(id) || !/^[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(id))
   throw new RpcException({code:'GOOGLE_NOT_CONFIGURED',message:'Google sign-in is not configured'});
  return id;
 }
 challenge() {
  this.clientId();
  const now=Date.now();
  for (const [nonce,expiry] of this.nonces) if(expiry<=now) this.nonces.delete(nonce);
  if(this.nonces.size>=5000)throw new RpcException({code:'UNAVAILABLE',message:'Google sign-in temporarily unavailable'});
  const nonce=randomBytes(32).toString('hex'); this.nonces.set(nonce,now+10*60_000);
  return {nonce};
 }
 async verify(credential:string, nonce:string):Promise<GoogleIdentity> {
  const clientId=this.clientId();
  const expires=this.nonces.get(nonce);
  if(!expires||expires<=Date.now())throw new RpcException({code:'UNAUTHORIZED',message:'Google sign-in expired. Try again.'});
  try {
   if(!this.verifier){
    const {OAuth2Client}=require('google-auth-library');
    this.verifier=new OAuth2Client(clientId);
   }
  }catch{throw new RpcException({code:'GOOGLE_NOT_CONFIGURED',message:'Google verification library is unavailable'});}
  let claims:Record<string,unknown>|undefined;
  try { claims=(await this.verifier!.verifyIdToken({idToken:credential,audience:clientId})).getPayload(); }
  catch {throw new RpcException({code:'UNAUTHORIZED',message:'Google credential is invalid or expired'});}
  // verifyIdToken verifies signature, issuer, audience and expiry; additionally bind this browser flow to a one-use nonce.
  if(!claims || claims.nonce!==nonce || expires<=Date.now() || !this.nonces.delete(nonce) || claims.email_verified!==true ||
     typeof claims.sub!=='string' || !/^[a-zA-Z0-9_-]{1,255}$/.test(claims.sub) ||
     typeof claims.email!=='string' || !/^\S+@\S+\.\S+$/.test(claims.email) || claims.email.length>254)
   throw new RpcException({code:'UNAUTHORIZED',message:'Google identity could not be verified'});
  const email=claims.email.trim().toLowerCase();
  // Google is authoritative for Gmail and verified Workspace domains. Do not use an external email as the recovery identity.
  if(!email.endsWith('@gmail.com') && !(typeof claims.hd==='string' && email.endsWith('@'+claims.hd.toLowerCase())))
   throw new RpcException({code:'GOOGLE_EMAIL_UNSUPPORTED',message:'Use a Gmail or Google Workspace account'});
  const name=(typeof claims.name==='string'?claims.name.trim():'') || email.split('@')[0];
  return {sub:claims.sub,email,name:Array.from(name).slice(0,100).join('')};
 }
}
