import { Injectable, OnModuleInit, Optional } from '@nestjs/common';
import { OracleAccount, OracleUserRepository } from './oracle-user.repository';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';
import { LoginDto, RegisterDto, PreferenceRequest, RecordRecommendationDto, RelatedPageQuery, ReplaceInterestsDto, UpdateProfileDto } from '@app/contracts';
import researchers from '../../../data/mock/researchers.json';
import publications from '../../../data/mock/publications.json';
import areas from '../../../data/mock/researchAreas.json';
type User={id:string;name:string;email:string;passwordHash:string;role:'USER'|'ADMIN'};
@Injectable()
export class UserService implements OnModuleInit {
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

  const token = await this.jwt.signAsync(
    {
      sub: u.id,
      role: u.role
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
