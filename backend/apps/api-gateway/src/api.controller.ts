import { Controller, Get, Query, ServiceUnavailableException } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiQuery, ApiTags, ApiServiceUnavailableResponse } from '@nestjs/swagger';
import { AcademicHealth, PATTERNS, University, UniversityQuery } from '@app/contracts';
import { AnalyticsClient } from './analytics-client.service';
import { PHASE2 } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
import { RecommendationClient } from './recommendation-client.service';
import { UserClient } from './user-client.service';
import { RECOMMENDATION_PATTERNS, USER_PATTERNS } from '@app/contracts';
@Controller()
export class ApiController {
  constructor(private readonly academic: AcademicClient, private readonly analytics: AnalyticsClient, private readonly recommendation: RecommendationClient, private readonly user: UserClient) {}
  @Get('health') @ApiTags('health') @ApiOperation({summary:'Gateway liveness'}) live() { return { service:'api-gateway', status:'ok' }; }
  @Get('health/academic') @ApiTags('health') @ApiOperation({summary:'Academic dependency status'}) academicHealth() { return this.academic.request<AcademicHealth>(PATTERNS.ping, {}); }
  @Get('health/ready') @ApiTags('health') @ApiServiceUnavailableResponse({description:'Required dependency or repository is unavailable'}) async ready() { const academic = await this.academic.request<AcademicHealth>(PATTERNS.readiness, {}); if (!academic.ready) throw new ServiceUnavailableException('Academic dependency is not ready'); const analytics = await this.analytics.request<{ready:boolean}>(PHASE2.analyticsHealth, {}); if (!analytics.ready) throw new ServiceUnavailableException('Analytics dependency is not ready'); const recommendation=await this.recommendation.request<{ready:boolean}>(RECOMMENDATION_PATTERNS.health,{}); if(!recommendation.ready)throw new ServiceUnavailableException('Recommendation dependency is not ready'); const user=await this.user.request<{ready:boolean}>(USER_PATTERNS.health,{});if(!user.ready)throw new ServiceUnavailableException('User dependency is not ready');return { service:'api-gateway', status:'ready', academic, analytics, recommendation, user }; }
  @Get('map/universities') @ApiTags('universities') mapUniversities() { return this.academic.request(PATTERNS.universityMap, {}); }
  @Get('universities') @ApiTags('universities') @ApiOperation({summary:'List universities from the configured data source'}) @ApiQuery({name:'limit',required:false,type:Number,minimum:1,maximum:100}) @ApiOkResponse({description:'Bounded array of university records'}) @ApiServiceUnavailableResponse({description:'Academic service unavailable'}) list(@Query() query: UniversityQuery) { return this.academic.request<University[] | Record<string, unknown>[]>(PATTERNS.universities, query); }
}
