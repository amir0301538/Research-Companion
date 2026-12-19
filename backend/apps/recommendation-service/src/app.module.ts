import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateConfig } from '@app/config';
import { OracleModule } from '@app/database';
import { OracleRecommendationRepository } from './oracle-recommendation.repository';
import { RecommendationController } from './recommendation.controller';
import { RecommendationService } from './recommendation.service';
@Module({imports:[ConfigModule.forRoot({isGlobal:true,validate:env=>validateConfig(env,'recommendation')}),OracleModule],controllers:[RecommendationController],providers:[RecommendationService,OracleRecommendationRepository]})
export class AppModule {}
