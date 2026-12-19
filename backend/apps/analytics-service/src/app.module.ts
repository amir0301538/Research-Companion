import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateConfig } from '@app/config';
import { OracleModule } from '@app/database';
import { OracleAnalyticsRepository } from './oracle-analytics.repository';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
@Module({imports:[ConfigModule.forRoot({isGlobal:true,validate:env=>validateConfig(env,'analytics')}),OracleModule],controllers:[AnalyticsController],providers:[AnalyticsService,OracleAnalyticsRepository]})
export class AppModule {}
