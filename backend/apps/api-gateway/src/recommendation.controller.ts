import { Controller, Get, Param, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { RECOMMENDATION_PATTERNS, RecommendationQuery } from '@app/contracts';
import { RecommendationClient } from './recommendation-client.service';
@Controller()
export class RecommendationGatewayController {
 constructor(private readonly client:RecommendationClient){}
 @Get('health/recommendation') @ApiTags('health') @ApiOperation({summary:'Recommendation dependency status'}) health(){return this.client.request(RECOMMENDATION_PATTERNS.health,{});}
 @Get('recommendations/:type') @ApiTags('recommendations') @ApiOperation({summary:'Provisional recommendations using explicit area associations'}) list(@Param('type',new ParseEnumPipe({researchers:'researchers',publications:'publications',universities:'universities'})) type:string,@Query() q:RecommendationQuery){return this.client.request(RECOMMENDATION_PATTERNS.list,{...q,type});}
}
