import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { RECOMMENDATION_PATTERNS, RecommendationRequest } from '@app/contracts';
import { RecommendationService } from './recommendation.service';
import { OracleRecommendationRepository } from './oracle-recommendation.repository';
@Controller() @UsePipes(new ValidationPipe({transform:true,whitelist:true,forbidNonWhitelisted:true,exceptionFactory:()=>new RpcException({code:'BAD_REQUEST',message:'Invalid recommendation request'})}))
export class RecommendationController {
 constructor(private readonly service:RecommendationService,private readonly config:ConfigService,private readonly oracle:OracleRecommendationRepository){}
 @MessagePattern(RECOMMENDATION_PATTERNS.health) async health(){
  const dataMode=this.config.get('DATA_MODE');
  return {service:'recommendation-service',dataMode,repository:dataMode,ready:dataMode==='mock'||await this.oracle.available()};
 }
 @MessagePattern(RECOMMENDATION_PATTERNS.list) list(@Payload() q:RecommendationRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.list(q):this.service.list(q);}
}
