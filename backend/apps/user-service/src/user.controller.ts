import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { ACCOUNT_PATTERNS, GoogleLoginDto, ForgotPasswordDto, ResetPasswordDto, SessionCheckRequest, LoginDto, ProfileRequest, PreferenceRequest, RecommendationHistoryRequest, RecordRecommendationRequest, RegisterDto, ReplaceInterestsRequest, UpdateProfileRequest, USER_PATTERNS } from '@app/contracts';
import { UserService } from './user.service';
@Controller() @UsePipes(new ValidationPipe({transform:true,whitelist:true,forbidNonWhitelisted:true,exceptionFactory:()=>new RpcException({code:'BAD_REQUEST',message:'Invalid user request'})}))
export class UserController {
 constructor(private readonly service:UserService,private readonly config:ConfigService){}
 @MessagePattern(USER_PATTERNS.health) async health() {
  const dataMode = this.config.get('DATA_MODE');
  const isMock = dataMode === 'mock';
  const ready = isMock || await this.service.oracleAvailable();
  return { service:'user-service', dataMode, repository:isMock?'in-memory-development':'oracle', ready,
   persistent:!isMock && ready, writesEnabled:isMock || this.config.get('ORACLE_WRITES_ENABLED') === 'true' };
 }
 @MessagePattern(USER_PATTERNS.register) register(@Payload() q:RegisterDto){return this.service.register(q);}
 @MessagePattern(USER_PATTERNS.login) login(@Payload() q:LoginDto){return this.service.login(q);}
 @MessagePattern(USER_PATTERNS.googleChallenge) googleChallenge(){return this.service.googleChallenge();}
 @MessagePattern(USER_PATTERNS.googleLogin) googleLogin(@Payload() q:GoogleLoginDto){return this.service.googleLogin(q);}
 @MessagePattern(USER_PATTERNS.forgotPassword) forgotPassword(@Payload() q:ForgotPasswordDto){return this.service.forgotPassword(q);}
 @MessagePattern(USER_PATTERNS.resetPassword) resetPassword(@Payload() q:ResetPasswordDto){return this.service.resetPassword(q);}
 @MessagePattern(USER_PATTERNS.sessionCheck) sessionCheck(@Payload() q:SessionCheckRequest){return this.service.sessionCheck(q);}
 @MessagePattern(USER_PATTERNS.adminLogin) adminLogin(@Payload() q:LoginDto){return this.service.login(q,true);}
 @MessagePattern(USER_PATTERNS.preferences) preferences(@Payload() q:ProfileRequest){return this.service.getPreferences(q.id);}
 @MessagePattern(USER_PATTERNS.preferenceAdd) add(@Payload() q:PreferenceRequest){return this.service.changePreference(q,true);}
 @MessagePattern(USER_PATTERNS.preferenceRemove) remove(@Payload() q:PreferenceRequest){return this.service.changePreference(q,false);}
 @MessagePattern(USER_PATTERNS.profile) profile(@Payload() q:ProfileRequest){return this.service.profile(q.id);}
 @MessagePattern(ACCOUNT_PATTERNS.profileUpdate) update(@Payload() q:UpdateProfileRequest){return this.service.updateProfile(q.id,q.payload);}
 @MessagePattern(ACCOUNT_PATTERNS.interestsReplace) interests(@Payload() q:ReplaceInterestsRequest){return this.service.replaceInterests(q.id,q.payload);}
 @MessagePattern(ACCOUNT_PATTERNS.historyList) history(@Payload() q:RecommendationHistoryRequest){return this.service.recommendationHistory(q.id,q.payload);}
 @MessagePattern(ACCOUNT_PATTERNS.historyRecord) record(@Payload() q:RecordRecommendationRequest){return this.service.recordRecommendation(q.id,q.payload);}
}
