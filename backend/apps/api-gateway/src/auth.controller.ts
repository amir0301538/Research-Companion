import { Body, Controller, Delete, Get, Param, ParseEnumPipe, Patch, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';
import { ACCOUNT_PATTERNS, CatalogQuery, ENTITY_TYPES, EntityType, GoogleLoginDto, ForgotPasswordDto, ResetPasswordDto, LoginDto, RecordRecommendationDto, RegisterDto, RelatedPageQuery, ReplaceInterestsDto, UpdateProfileDto, USER_PATTERNS, PHASE2 } from '@app/contracts';
import { AuthenticatedRequest, AuthenticationGuard, AdminGuard, ScholarGuard } from './auth.guard';
import { UserClient } from './user-client.service';
import { AnalyticsClient } from './analytics-client.service';
import { AcademicClient } from './academic-client.service';
const entityTypes = Object.fromEntries(ENTITY_TYPES.map(type => [type, type]));
@Controller() @ApiTags('authentication')
export class AuthController {
 constructor(private readonly user:UserClient,private readonly analytics:AnalyticsClient,private readonly academic:AcademicClient){}
 @Get('health/user') @ApiOperation({summary:'User dependency readiness'}) health(){return this.user.request(USER_PATTERNS.health,{});}
 @Post('auth/register') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:5,ttl:60000}}) @ApiOperation({summary:'Register a scholar account in the configured data mode'}) register(@Body() dto:RegisterDto){return this.user.request(USER_PATTERNS.register,dto);}
 @Post('auth/login') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:5,ttl:60000}}) @ApiOperation({summary:'Sign in to a scholar account'}) login(@Body() dto:LoginDto){return this.user.request(USER_PATTERNS.login,dto);}
 @Post('auth/google/challenge') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:20,ttl:60000}})
 googleChallenge(){return this.user.request(USER_PATTERNS.googleChallenge,{});}
 @Post('auth/google') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:5,ttl:60000}})
 googleLogin(@Body() dto:GoogleLoginDto){return this.user.request(USER_PATTERNS.googleLogin,dto);}
 @Post('auth/forgot-password') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:5,ttl:60000}})
 forgotPassword(@Body() dto:ForgotPasswordDto){return this.user.request(USER_PATTERNS.forgotPassword,dto);}
 @Post('auth/reset-password') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:8,ttl:60000}})
 resetPassword(@Body() dto:ResetPasswordDto){return this.user.request(USER_PATTERNS.resetPassword,dto);}
 @Post('auth/admin/login') @UseGuards(ThrottlerGuard) @Throttle({default:{limit:5,ttl:60000}}) @ApiOperation({summary:'Administrator sign in'}) adminLogin(@Body() dto:LoginDto){return this.user.request(USER_PATTERNS.adminLogin,dto);}
 @Get('auth/me') @UseGuards(AuthenticationGuard) @ApiBearerAuth() @ApiOperation({summary:'Read current profile'}) me(@Req() req:AuthenticatedRequest){return this.user.request(USER_PATTERNS.profile,{id:req.principal?.id});}
 @Get('users/me/preferences') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth() preferences(@Req() req:AuthenticatedRequest){return this.user.request(USER_PATTERNS.preferences,{id:req.principal?.id});}
 @Post('users/me/preferences/:kind/:entityId') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth() addPreference(@Req() req:AuthenticatedRequest,@Param('kind') kind:string,@Param('entityId') entityId:string){return this.user.request(USER_PATTERNS.preferenceAdd,{id:req.principal?.id,kind,entityId});}
 @Delete('users/me/preferences/:kind/:entityId') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth() removePreference(@Req() req:AuthenticatedRequest,@Param('kind') kind:string,@Param('entityId') entityId:string){return this.user.request(USER_PATTERNS.preferenceRemove,{id:req.principal?.id,kind,entityId});}
 @Patch('users/me/profile') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth()
 updateProfile(@Req() req:AuthenticatedRequest,@Body() payload:UpdateProfileDto){return this.user.request(ACCOUNT_PATTERNS.profileUpdate,{id:req.principal?.id,payload});}
 @Put('users/me/interests') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth()
 replaceInterests(@Req() req:AuthenticatedRequest,@Body() payload:ReplaceInterestsDto){return this.user.request(ACCOUNT_PATTERNS.interestsReplace,{id:req.principal?.id,payload});}
 @Get('users/me/recommendation-history') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth()
 recommendationHistory(@Req() req:AuthenticatedRequest,@Query() payload:RelatedPageQuery){return this.user.request(ACCOUNT_PATTERNS.historyList,{id:req.principal?.id,payload});}
 @Post('users/me/recommendation-history') @UseGuards(AuthenticationGuard,ScholarGuard) @ApiBearerAuth()
 recordRecommendation(@Req() req:AuthenticatedRequest,@Body() payload:RecordRecommendationDto){return this.user.request(ACCOUNT_PATTERNS.historyRecord,{id:req.principal?.id,payload});}
 @Get('admin/access') @UseGuards(AuthenticationGuard,AdminGuard) @ApiBearerAuth() @ApiOperation({summary:'Check administrator access'}) admin(){return {authorized:true};}
 @Get('admin/overview') @UseGuards(AuthenticationGuard,AdminGuard) @ApiBearerAuth() @ApiOperation({summary:'Read-only dataset overview'}) overview(){return this.analytics.request(PHASE2.dashboard,{});}
 @Get('admin/catalog/:type') @UseGuards(AuthenticationGuard,AdminGuard) @ApiBearerAuth()
 adminCatalog(@Param('type',new ParseEnumPipe(entityTypes)) type:EntityType,@Query() query:CatalogQuery){return this.academic.request(PHASE2.catalog,{...query,type});}
}
