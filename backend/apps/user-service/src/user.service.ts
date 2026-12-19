import { Injectable, Logger, OnModuleInit, Optional } from '@nestjs/common';
import { OracleAccount, OracleUserRepository } from './oracle-user.repository';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import { randomUUID, randomBytes, timingSafeEqual } from 'crypto';
import * as bcrypt from 'bcrypt';
import { GoogleLoginDto, ForgotPasswordDto, ResetPasswordDto, SessionCheckRequest, LoginDto, RegisterDto, PreferenceRequest, RecordRecommendationDto, RelatedPageQuery, ReplaceInterestsDto, UpdateProfileDto } from '@app/contracts';
import { GoogleAuth } from './google-auth';
import { ResetChallenges, createResetMailer, passwordVersion, resetMailErrorCode } from './password-reset';
import researchers from '../../../data/mock/researchers.json';
import publications from '../../../data/mock/publications.json';
import areas from '../../../data/mock/researchAreas.json';
type User={id:string;name:string;email:string;passwordHash:string;role:'USER'|'ADMIN';googleAuthSub?:string};
@Injectable()
export class UserService implements OnModuleInit {
 private readonly logger = new Logger(UserService.name);
 private resetChallenges?: ResetChallenges;
 private googleAuth?: GoogleAuth;
 private mailReadyUntil = 0;
 private mailUnavailableUntil = 0;
 private mailCheck?: Promise<void>;
 private readonly users=new Map<string,User>(); private readonly pending=new Set<string>();
 private readonly preferenceData=new Map<string,Map<string,Map<string,string>>>();
 private readonly historyData = new Map<string, Map<string, RecordRecommendationDto & { areaName:string; entityName:string; savedAt:string }>>();
 constructor(private readonly config:ConfigService,private readonly jwt:JwtService,@Optional() private readonly oracle?:OracleUserRepository){}
 async onModuleInit(){
  const email=this.config.get<string>('DEV_ADMIN_EMAIL')?.trim().toLowerCase();
  const password=this.config.get<string>('DEV_ADMIN_PASSWORD');
  if(!email && !password)return;
  if(this.config.get('DATA_MODE')!=='mock'||!['development','test'].includes(String(this.config.get('NODE_ENV'))))throw new Error('Development administrator provisioning is unavailable');
  if(!email||!password||!/^\S+@\S+\.\S+$/.test(email)||password.length<12||Buffer.byteLength(password,'utf8')>72)throw new Error('Invalid development administrator configuration');
  const passwordHash=await bcrypt.hash(password,this.config.getOrThrow<number>('BCRYPT_ROUNDS'));
  this.users.set(email,{id:randomUUID(),name:'Development administrator',email,passwordHash,role:'ADMIN'});
 }
 private check(){if(this.config.get('DATA_MODE')!=='mock')throw new RpcException({code:'UNAVAILABLE',message:'User persistence pending schema verification'});}
 private safe(u:User | OracleAccount){return {id:u.id,name:u.name,email:u.email,role:u.role,...('googleScholarId' in u && u.googleScholarId ? {googleScholarId:u.googleScholarId} : {})};}
 private oracleRepository() {
  if (!this.oracle) throw new RpcException({ code: 'UNAVAILABLE', message: 'Account repository unavailable' });
  return this.oracle;
 }
 oracleAvailable() { return this.oracleRepository().available(); }
 private requireWrites() {
  if (this.config.get('ORACLE_WRITES_ENABLED') !== 'true') {
   throw new RpcException({ code: 'WRITES_DISABLED', message: 'Oracle account changes are disabled' });
  }
 }
 async register(q:RegisterDto){
  const email=q.email.trim().toLowerCase(), name=q.name.trim();
  if(!name || Buffer.byteLength(q.password,'utf8')>72)throw new RpcException({code:'BAD_REQUEST',message:'Invalid name or password'});
  const rounds=this.config.getOrThrow<number>('BCRYPT_ROUNDS');
  if (this.config.get('DATA_MODE') === 'oracle') {
   this.requireWrites();
   const repository = this.oracleRepository();
   return repository.createScholar(name, email, await bcrypt.hash(q.password, rounds));
  }
  this.check();
  if(this.users.has(email)||this.pending.has(email))throw new RpcException({code:'CONFLICT',message:'Account cannot be created'});
  this.pending.add(email);
  try {
   const passwordHash=await bcrypt.hash(q.password,rounds);
   const u:User={id:randomUUID(),name,email,passwordHash,role:'USER'};
   this.users.set(email,u);
   return this.safe(u);
  } finally {
   this.pending.delete(email);
  }
 }
 async login(q: LoginDto, admin = false) {
  let u: User | OracleAccount | null | undefined;

  if (this.config.get('DATA_MODE') === 'oracle') {
    if (!this.oracle) {
      throw new RpcException({
        code: 'UNAVAILABLE',
        message: 'Account repository unavailable'
      });
    }

    u = await this.oracle.byEmail(
      admin ? 'admin' : 'scholar',
      q.email
    );
  } else {
    this.check();

    u = this.users.get(q.email.trim().toLowerCase());

    if (u && (u.role === 'ADMIN') !== admin) {
      u = undefined;
    }
  }

  const passwordBytes = Buffer.byteLength(
    q.password,
    'utf8'
  );

  const passwordMatches =
    u?.passwordHash && passwordBytes <= 72
      ? await bcrypt.compare(q.password, u.passwordHash)
      : false;

  console.log('[LOGIN DEBUG]', {
    mode: this.config.get('DATA_MODE'),
    adminLogin: admin,
    accountFound: !!u,
    hashFound: !!u?.passwordHash,
    hashLength: u?.passwordHash?.length,
    passwordBytes: passwordBytes,
    passwordMatches: passwordMatches
  });

  if (!u || !u.passwordHash ||
      passwordBytes > 72 || !passwordMatches) {
    throw new RpcException({
      code: 'UNAUTHORIZED',
      message: 'Invalid credentials'
    });
  }

  return this.issueSession(u);
 }
 private async issueSession(u: User | OracleAccount) {
  if(!u.passwordHash) throw new RpcException({code:"UNAUTHORIZED",message:"Account unavailable"});
  const token = await this.jwt.signAsync(
    {
      sub: u.id,
      role: u.role,
      credentialVersion: passwordVersion(this.config.getOrThrow<string>('JWT_SECRET'), u.passwordHash)
    },
    {
      secret: this.config.getOrThrow<string>('JWT_SECRET'),
      expiresIn: this.config.getOrThrow<number>(
        'JWT_EXPIRES_SECONDS'
      ),
      algorithm: 'HS256'
    }
  );

  return {
    accessToken: token,
    tokenType: 'Bearer',
    expiresIn: this.config.getOrThrow<number>(
      'JWT_EXPIRES_SECONDS'
    ),
    user: this.safe(u)
  };
}
 private google() { return this.googleAuth ??= new GoogleAuth(this.config); }
 googleChallenge(){return this.google().challenge();}
 async googleLogin(q:GoogleLoginDto) {
  const identity=await this.google().verify(q.credential,q.nonce);
  const newHash=await bcrypt.hash(randomBytes(32).toString('hex'),this.config.getOrThrow<number>('BCRYPT_ROUNDS'));
  let account:User|OracleAccount, created=false;
  if(this.config.get('DATA_MODE')==='oracle'){
   this.requireWrites();
   const result=await this.oracleRepository().resolveGoogleAccount(identity,newHash);
   account=result.account;created=result.created;
  }else{
   this.check();
   if(this.pending.has(identity.email))throw new RpcException({code:'CONFLICT',message:'Account is busy'});
   this.pending.add(identity.email);
   try {
    const linked=[...this.users.values()].find(u=>u.googleAuthSub===identity.sub);
    const existing=this.users.get(identity.email);
    if((linked&&linked!==existing)||(existing&&(existing.role!=='USER'||(existing.googleAuthSub&&existing.googleAuthSub!==identity.sub))))throw new RpcException({code:'CONFLICT',message:'Account cannot be linked'});
    if(existing){
     if(!existing.googleAuthSub){existing.googleAuthSub=identity.sub;existing.passwordHash=newHash;}
     account=existing;
    }else{account={id:randomUUID(),name:identity.name,email:identity.email,role:'USER',passwordHash:newHash,googleAuthSub:identity.sub};this.users.set(identity.email,account);created=true;}
   }finally{this.pending.delete(identity.email);}
  }
  return {...await this.issueSession(account),created};
 }
 private challenges() {
  return this.resetChallenges ??= new ResetChallenges(this.config.getOrThrow<string>('JWT_SECRET'));
 }
 private async resetAccount(email: string) {
  if (this.config.get('DATA_MODE') === 'oracle') return this.oracleRepository().byEmail('scholar', email);
  this.check();
  const user=this.users.get(email);
  return user?.role==='USER' ? user : null;
 }
 // Check the sender, independently of whether the requested account exists.
 private async verifyRecoveryMail(mailer: ReturnType<typeof createResetMailer>) {
  if (this.mailReadyUntil > Date.now()) return;
  if (this.mailUnavailableUntil > Date.now()) throw new RpcException({code:"RECOVERY_MAIL_CONFIG",message:"Password recovery email is unavailable"});
  if (!this.mailCheck) {
   let timer: ReturnType<typeof setTimeout> | undefined;
   const limit = 12000;
   this.mailCheck = Promise.race([
    mailer.transport.verify(),
    new Promise<never>((_, reject) => {timer=setTimeout(()=>reject({code:'ETIMEDOUT'}),limit);})
   ]).then(()=>{this.mailReadyUntil=Date.now()+5*60_000;}).catch(error=>{
    this.mailUnavailableUntil=Date.now()+15000;
    this.logger.warn('Password recovery SMTP check failed: '+resetMailErrorCode(error));
    throw new RpcException({code:'RECOVERY_MAIL_CONFIG',message:'Password recovery email is unavailable'});
   }).finally(()=>{if(timer)clearTimeout(timer);this.mailCheck=undefined;});
  }
  await this.mailCheck;
 }
 async forgotPassword(q:ForgotPasswordDto) {
  if (this.config.get('DATA_MODE') === 'oracle') this.requireWrites();
  const mailer=createResetMailer(this.config);
  await this.verifyRecoveryMail(mailer);
  const email=q.email.trim().toLowerCase();
  const user=await this.resetAccount(email);
  const account=user?.role==='USER' && typeof user.email==='string' && user.email.trim().toLowerCase()===email &&
    typeof user.passwordHash==='string' && /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(user.passwordHash)
    ? {id:user.id,email:user.email.trim(),passwordHash:user.passwordHash} : undefined;
  const challenge=this.challenges().issue(email, account);
  if (challenge && account) {
   // Use the saved account email, never an arbitrary recipient supplied by the browser.
   void mailer.transport.sendMail({from:mailer.from,to:account.email,subject:'Research Companion password reset code',
    text:`Your Research Companion password reset code is ${challenge.code}. It expires in 10 minutes. If you did not request a reset, ignore this email.`
   }).catch((error) => {this.challenges().invalidate(email,challenge.nonce);this.mailReadyUntil=0;this.logger.warn('Password recovery email could not be delivered: '+resetMailErrorCode(error));});
  }
  return { challengeId:challenge?.nonce ?? randomBytes(16).toString('hex'), message:'If an eligible account exists, a reset code will be sent to its email address.' };
 }
 async resetPassword(q:ResetPasswordDto) {
  if (this.config.get('DATA_MODE') === 'oracle') this.requireWrites();
  if(q.password!==q.confirmPassword || !/\S/.test(q.password) || q.password.length<12 || Buffer.byteLength(q.password,'utf8')>72)
   throw new RpcException({code:'BAD_REQUEST',message:'Invalid password requirements'});
  const email=q.email.trim().toLowerCase();
  const account=this.challenges().consume(email,q.challengeId,q.code);
  if(!account) throw new RpcException({code:'BAD_REQUEST',message:'Invalid or expired code'});
  const hash=await bcrypt.hash(q.password,this.config.getOrThrow<number>('BCRYPT_ROUNDS'));
  let changed=false;
  if(this.config.get('DATA_MODE')==='oracle') changed=await this.oracleRepository().resetScholarPassword(account.id,email,account.passwordHash,hash);
  else {
   this.check();const user=this.users.get(email);
   if(user?.role==='USER' && user.id===account.id && user.email.trim().toLowerCase()===email && user.passwordHash===account.passwordHash){user.passwordHash=hash;changed=true;}
  }
  if(!changed) throw new RpcException({code:'BAD_REQUEST',message:'Invalid or expired code'});
  try {
   const mailer=createResetMailer(this.config);
   void mailer.transport.sendMail({from:mailer.from,to:account.email,subject:'Research Companion password changed',text:'Your password has been reset. If this was not you, contact your account administrator immediately.'}).catch(()=>this.logger.warn('Password change notification could not be delivered'));
  } catch {this.logger.warn('Password change notification is unavailable');}
  return { reset:true };
 }
 async sessionCheck(q:SessionCheckRequest) {
  const u = this.config.get('DATA_MODE')==='oracle' ? await this.oracleRepository().bySubject(q.id) : [...this.users.values()].find(user=>user.id===q.id);
  if(!u?.passwordHash) throw new RpcException({code:'UNAUTHORIZED',message:'Session unavailable'});
  const expected=passwordVersion(this.config.getOrThrow<string>('JWT_SECRET'),u.passwordHash);
  const actual=Buffer.from(q.credentialVersion,'hex');
  const correct=Buffer.from(expected,'hex');
  if(actual.length!==correct.length||!timingSafeEqual(actual,correct)) throw new RpcException({code:'UNAUTHORIZED',message:'Session unavailable'});
  return this.safe(u);
 }
 private scholar(id:string){const user=[...this.users.values()].find(u=>u.id===id);if(!user||user.role!=='USER')throw new RpcException({code:'UNAUTHORIZED',message:'Scholar session required'});return user;}
 private async oracleScholarId(subject: string, repository: OracleUserRepository) {
  const match = /^scholar:([1-9][0-9]{0,37})$/.exec(subject);
  if (!match || !(await repository.bySubject(subject))?.passwordHash) {
   throw new RpcException({ code: 'UNAUTHORIZED', message: 'Scholar session required' });
  }
  return match[1];
 }
 async getPreferences(subject: string) {
  if (this.config.get('DATA_MODE') !== 'oracle') return this.preferences(subject);
  const repository = this.oracleRepository();
  return repository.preferences(await this.oracleScholarId(subject, repository));
 }
 async updateProfile(subject: string, {name}: UpdateProfileDto) {
  if (this.config.get('DATA_MODE') === 'oracle') {
   this.requireWrites();
   const repository = this.oracleRepository();
   return repository.updateProfile(await this.oracleScholarId(subject, repository), name);
  }
  this.check();
  const user = this.scholar(subject);
  user.name = name;
  return this.safe(user);
 }
 async replaceInterests(subject: string, {areaIds}: ReplaceInterestsDto) {
  if (this.config.get('DATA_MODE') === 'oracle') {
   this.requireWrites();
   const repository = this.oracleRepository();
   return repository.replaceInterests(await this.oracleScholarId(subject, repository), areaIds);
  }
  this.check();
  this.scholar(subject);
  if (areaIds.some(id => !areas.some(area => area.id === id))) {
   throw new RpcException({code:'NOT_FOUND', message:'Research area not found'});
  }
  const preferences = this.preferenceData.get(subject) ?? new Map<string, Map<string,string>>();
  const existing = preferences.get('interests');
  preferences.set('interests', new Map(areaIds.map(id => [id, existing?.get(id) ?? new Date().toISOString()])));
  this.preferenceData.set(subject, preferences);
  return this.preferences(subject);
 }
 async recommendationHistory(subject: string, {page=1, limit=10}: RelatedPageQuery) {
  if (this.config.get('DATA_MODE') === 'oracle') {
   const repository = this.oracleRepository();
   return repository.recommendationHistory(await this.oracleScholarId(subject, repository), page, limit);
  }
  this.check();
  this.scholar(subject);
  const rows = Array.from(this.historyData.get(subject)?.values() ?? []).reverse();
  return { data:rows.slice((page-1)*limit,page*limit), pagination:{ page, limit, total:rows.length, totalPages:Math.ceil(rows.length/limit) } };
 }
 async recordRecommendation(subject: string, request: RecordRecommendationDto) {
  if (this.config.get('DATA_MODE') === 'oracle') {
   this.requireWrites();
   const repository = this.oracleRepository();
   return repository.recordRecommendation(await this.oracleScholarId(subject, repository), request);
  }
  this.check();
  this.scholar(subject);
  const { kind, areaId, entityId } = request;
  const area = areas.find(item => item.id === areaId);
  const members = researchers.filter(item => item.areaIds.includes(areaId));
  const entityName = kind === 'researchers'
   ? members.find(item => item.id === entityId)?.name
   : kind === 'publications'
    ? publications.find(item => item.id === entityId && item.areaId === areaId)?.title
    : members.find(item => item.universityId === entityId)?.universityName;
  if (!area || !entityName) throw new RpcException({code:'NOT_FOUND', message:'Recommendation is unavailable for this area'});
  const history = this.historyData.get(subject) ?? new Map();
  const key = `${kind}:${areaId}:${entityId}`;
  if (history.has(key)) return { recorded:false };
  history.set(key, { ...request, areaName:area.name, entityName, savedAt:new Date().toISOString() });
  this.historyData.set(subject, history);
  return { recorded:true };
 }
 private async changeOraclePreference(q: PreferenceRequest, add: boolean) {
  this.requireWrites();
  const repository = this.oracleRepository();
  const owner = await this.oracleScholarId(q.id, repository);
  return repository.changePreference(owner, q.kind, q.entityId, add);
 }
 preferences(id:string){this.check();this.scholar(id);const prefs=this.preferenceData.get(id);return Object.fromEntries(['interests','researchers','publications'].map(kind=>[kind,[...(prefs?.get(kind) || new Map()).entries()].map(([entityId,addedAt])=>({id:entityId,addedAt}))]));}
 changePreference(q:PreferenceRequest,add:boolean){if(this.config.get('DATA_MODE')==='oracle')return this.changeOraclePreference(q,add);this.check();this.scholar(q.id);const source=q.kind==='interests'?areas:q.kind==='researchers'?researchers:q.kind==='publications'?publications:null;if(!source)throw new RpcException({code:'BAD_REQUEST',message:'Invalid preference type'});if(!source.some(item=>item.id===q.entityId))throw new RpcException({code:'NOT_FOUND',message:'Record not found'});let prefs=this.preferenceData.get(q.id);if(!prefs){prefs=new Map();this.preferenceData.set(q.id,prefs);}let group=prefs.get(q.kind);if(!group){group=new Map();prefs.set(q.kind,group);}if(add){if(!group.has(q.entityId))group.set(q.entityId,new Date().toISOString());}else group.delete(q.entityId);return this.preferences(q.id);}
 async profile(id:string){if(this.config.get('DATA_MODE')==='oracle'){if(!this.oracle)throw new RpcException({code:'UNAVAILABLE',message:'Account repository unavailable'});const u=await this.oracle.bySubject(id);if(!u||!u.passwordHash)throw new RpcException({code:'UNAUTHORIZED',message:'Session unavailable'});return this.safe(u);}this.check();const u=[...this.users.values()].find(x=>x.id===id);if(!u)throw new RpcException({code:'UNAUTHORIZED',message:'Session unavailable'});return this.safe(u);}
}
