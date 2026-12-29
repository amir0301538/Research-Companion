import { Controller, Get, Param, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LIVE_ANALYTICS, AreaActivityQuery, AREA_SERIES, AreaSeriesQuery, CatalogQuery, SearchQuery, ComparisonQuery, ENTITY_TYPES, EntityType, PHASE2, RankingQuery, RelatedPageQuery } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
import { AnalyticsClient } from './analytics-client.service';
const entityEnum = Object.fromEntries(ENTITY_TYPES.map(x=>[x,x]));
const comparisonEnum={researchers:'researchers',universities:'universities'};
@Controller()
export class Phase2Controller {
 constructor(private readonly academic:AcademicClient,private readonly analytics:AnalyticsClient){}
 @Get('catalog/:type') @ApiTags('academic') @ApiOperation({summary:'List academic records with filters and pagination'}) list(@Param('type',new ParseEnumPipe(entityEnum)) type:EntityType,@Query() q:CatalogQuery){return this.academic.request(PHASE2.catalog,{...q,type});}
 @Get('catalog/:type/:id/:related/page') @ApiTags('academic') @ApiOperation({summary:'List related academic records with pagination'}) relatedPage(@Param('type',new ParseEnumPipe(entityEnum)) type:EntityType,@Param('id') id:string,@Param('related',new ParseEnumPipe(entityEnum)) related:EntityType,@Query() q:RelatedPageQuery){return this.academic.request(PHASE2.relatedPage,{type,id,related,...q});}
 @Get('catalog/:type/:id/:related') @ApiTags('academic') @ApiOperation({summary:'List up to 100 related academic records'}) related(@Param('type',new ParseEnumPipe(entityEnum)) type:EntityType,@Param('id') id:string,@Param('related',new ParseEnumPipe(entityEnum)) related:EntityType){return this.academic.request(PHASE2.related,{type,id,related});}
 @Get('catalog/:type/:id') @ApiTags('academic') @ApiOperation({summary:'Get an academic record'}) detail(@Param('type',new ParseEnumPipe(entityEnum)) type:EntityType,@Param('id') id:string){return this.academic.request(PHASE2.detail,{type,id});}
 @Get('search') @ApiTags('academic') @ApiOperation({summary:'Search academic records grouped by entity'}) search(@Query() q:SearchQuery){return this.academic.request(PHASE2.search,q);}
 @Get('health/analytics') @ApiTags('health') @ApiOperation({summary:'Analytics service status'}) health(){return this.analytics.request(PHASE2.analyticsHealth,{});}
 @Get('dashboard/overview') @ApiTags('analytics') @ApiOperation({summary:'Dataset overview'}) dashboard(){return this.analytics.request(PHASE2.dashboard,{});}
 @Get('analytics/research-trends') @ApiTags('analytics') @ApiOperation({summary:'Publication counts by recorded year'}) trends(){return this.analytics.request(PHASE2.trends,{});}
 @Get('analytics/area-trends') @ApiTags('analytics') @ApiOperation({summary:'Stored trend periods for a research area'}) areaTrends(@Query() q:AreaSeriesQuery){return this.analytics.request(AREA_SERIES.trends,q);}
 @Get('analytics/area-activity') @ApiTags('analytics') activity(@Query() q:AreaActivityQuery){return this.analytics.request(LIVE_ANALYTICS.activity,q);}
 @Get('analytics/:type/:id/research-focus') @ApiTags('analytics') focus(@Param('type',new ParseEnumPipe(comparisonEnum)) type:string,@Param('id') id:string){return this.analytics.request(LIVE_ANALYTICS.focus,{type,id});}
 @Get('analytics/:type/:id') @ApiTags('analytics') @ApiOperation({summary:'Researcher or university metrics'}) metrics(@Param('type',new ParseEnumPipe(comparisonEnum)) type:string,@Param('id') id:string){return this.analytics.request(PHASE2.entityMetrics,{type,id});}
 @Get('rankings/area-universities') @ApiTags('analytics') @ApiOperation({summary:'Stored university rankings for a research area'}) areaRankings(@Query() q:AreaSeriesQuery){return this.analytics.request(AREA_SERIES.rankings,q);}
 @Get('rankings/:type') @ApiTags('analytics') @ApiOperation({summary:'Metric-based ranking'}) ranking(@Param('type',new ParseEnumPipe(comparisonEnum)) type:string,@Query() q:RankingQuery){return this.analytics.request(PHASE2.ranking,{...q,type});}
 @Get('compare/:type') @ApiTags('analytics') @ApiOperation({summary:'Compare two to four records'}) compare(@Param('type',new ParseEnumPipe(comparisonEnum)) type:string,@Query() q:ComparisonQuery){return this.analytics.request(PHASE2.comparison,{...q,type});}
}
