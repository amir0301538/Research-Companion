import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { LIVE_ANALYTICS, AreaActivityQuery, AREA_SERIES, AreaSeriesQuery, ComparisonRequest, MetricRequest, PHASE2, RankingRequest } from '@app/contracts';
import { AnalyticsService } from './analytics.service';
import { OracleAnalyticsRepository } from './oracle-analytics.repository';
const pipe=new ValidationPipe({transform:true,whitelist:true,forbidNonWhitelisted:true,exceptionFactory:()=>new RpcException({code:'BAD_REQUEST',message:'Invalid analytics request'})});
@Controller() @UsePipes(pipe)
export class AnalyticsController {
 constructor(private readonly service:AnalyticsService,private readonly config:ConfigService,private readonly oracle:OracleAnalyticsRepository){}
 @MessagePattern(PHASE2.analyticsHealth) async health(){
  const dataMode=this.config.get('DATA_MODE');
  return {service:'analytics-service',dataMode,repository:dataMode,ready:dataMode==='mock'||await this.oracle.available()};
 }
 @MessagePattern(PHASE2.dashboard) dashboard(){return this.config.get('DATA_MODE')==='oracle'?this.oracle.dashboard():this.service.dashboard();}
 @MessagePattern(PHASE2.trends) trends(){return this.config.get('DATA_MODE')==='oracle'?this.oracle.trends():this.service.trends();}
 @MessagePattern(PHASE2.ranking) ranking(@Payload() q:RankingRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.ranking(q):this.service.ranking(q);}
 @MessagePattern(PHASE2.comparison) comparison(@Payload() q:ComparisonRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.compare(q):this.service.compare(q);}
 @MessagePattern(PHASE2.entityMetrics) metrics(@Payload() q:MetricRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.metrics(q):this.service.metrics(q);}
 @MessagePattern(LIVE_ANALYTICS.activity) activity(@Payload() q:AreaActivityQuery){return this.config.get('DATA_MODE')==='oracle'?this.oracle.areaActivity(q):this.service.areaActivity(q);}
 @MessagePattern(LIVE_ANALYTICS.focus) focus(@Payload() q:MetricRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.researchFocus(q):this.service.researchFocus(q);}
 private series(kind: 'trends' | 'rankings', q: AreaSeriesQuery) {
  if (this.config.get('DATA_MODE') === 'oracle') return this.oracle.areaSeries(kind, q);
  return { source:'mock', data:[], pagination:{ page:q.page ?? 1, limit:q.limit ?? 20, total:0, totalPages:0 } };
 }
 @MessagePattern(AREA_SERIES.trends) areaTrends(@Payload() q:AreaSeriesQuery){return this.series('trends',q);}
 @MessagePattern(AREA_SERIES.rankings) areaRankings(@Payload() q:AreaSeriesQuery){return this.series('rankings',q);}
}
