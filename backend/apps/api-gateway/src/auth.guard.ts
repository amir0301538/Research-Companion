import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { USER_PATTERNS } from '@app/contracts';
import { UserClient } from './user-client.service';
export interface AuthenticatedRequest extends Request { principal?:{id:string;role:string}; }
@Injectable()
export class AuthenticationGuard implements CanActivate {
 constructor(private readonly jwt:JwtService,private readonly config:ConfigService,private readonly client:UserClient){}
 async canActivate(context:ExecutionContext){const req=context.switchToHttp().getRequest<AuthenticatedRequest>();const match=/^Bearer ([^\s]+)$/.exec(req.headers.authorization||'');if(!match)throw new UnauthorizedException('Authentication required');let payload:{sub?:string;credentialVersion?:string};try{const secret=this.config.get<string>('JWT_SECRET');if(!secret || secret.length<32)throw new Error('JWT unavailable');payload=await this.jwt.verifyAsync(match[1],{secret,algorithms:['HS256']});}catch{throw new UnauthorizedException('Invalid or expired token');}if(typeof payload.sub!=='string'||typeof payload.credentialVersion!=='string'||!/^[a-f0-9]{64}$/.test(payload.credentialVersion))throw new UnauthorizedException('Invalid token');const user=await this.client.request<{id:string;role:string}>(USER_PATTERNS.sessionCheck,{id:payload.sub,credentialVersion:payload.credentialVersion});req.principal={id:user.id,role:user.role};return true;}
}
@Injectable()
export class AdminGuard implements CanActivate {canActivate(context:ExecutionContext){const req=context.switchToHttp().getRequest<AuthenticatedRequest>();if(req.principal?.role!=='ADMIN')throw new ForbiddenException('Administrator access required');return true;}}
@Injectable()
export class ScholarGuard implements CanActivate {
 canActivate(context:ExecutionContext) {
  if (context.switchToHttp().getRequest<AuthenticatedRequest>().principal?.role !== 'USER') {
   throw new ForbiddenException('Scholar access required');
  }
  return true;
 }
}
