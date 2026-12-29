import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ACADEMIC_CLIENT, ANALYTICS_CLIENT, RECOMMENDATION_CLIENT, USER_CLIENT } from '@app/contracts';
import { validateConfig } from '@app/config';
import { AcademicClient } from './academic-client.service';
import { AnalyticsClient } from './analytics-client.service';
import { Phase2Controller } from './phase2.controller';
import { RecommendationClient } from './recommendation-client.service';
import { RecommendationGatewayController } from './recommendation.controller';
import { UserClient } from './user-client.service';
import { AuthController } from './auth.controller';
import { AuthenticationGuard, AdminGuard } from './auth.guard';
import { ApiController } from './api.controller';
import { ClassificationGatewayController } from './classification.controller';
import { ScraperController, ScraperWorker } from './scraper.controller';
import { ScholarMediaModule } from './scholar-media.module';
@Module({ imports: [ScholarMediaModule, JwtModule.register({}), ThrottlerModule.forRoot([{ttl:60000,limit:5}]), ConfigModule.forRoot({ isGlobal:true, validate: env => validateConfig(env, 'gateway') }), ClientsModule.registerAsync([{ name: ACADEMIC_CLIENT, inject: [ConfigService], useFactory: (c: ConfigService) => ({ transport:Transport.TCP, options:{ host:c.getOrThrow<string>('ACADEMIC_SERVICE_HOST'), port:c.getOrThrow<number>('ACADEMIC_SERVICE_PORT') } }) }, { name: ANALYTICS_CLIENT, inject:[ConfigService], useFactory:(c:ConfigService)=>({transport:Transport.TCP,options:{host:c.getOrThrow<string>('ANALYTICS_SERVICE_HOST'),port:c.getOrThrow<number>('ANALYTICS_SERVICE_PORT')}}) }, { name: RECOMMENDATION_CLIENT, inject:[ConfigService], useFactory:(c:ConfigService)=>({transport:Transport.TCP,options:{host:c.getOrThrow<string>('RECOMMENDATION_SERVICE_HOST'),port:c.getOrThrow<number>('RECOMMENDATION_SERVICE_PORT')}}) }, { name: USER_CLIENT, inject:[ConfigService], useFactory:(c:ConfigService)=>({transport:Transport.TCP,options:{host:c.getOrThrow<string>('USER_SERVICE_HOST'),port:c.getOrThrow<number>('USER_SERVICE_PORT')}}) }])], controllers:[ApiController, Phase2Controller, RecommendationGatewayController, AuthController, ClassificationGatewayController, ScraperController], providers:[AcademicClient, AnalyticsClient, RecommendationClient, UserClient, AuthenticationGuard, AdminGuard, ScraperWorker] })
export class AppModule {}
