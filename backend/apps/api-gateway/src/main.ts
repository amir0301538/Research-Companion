import 'reflect-metadata';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule); const config = app.get(ConfigService);
  app.use(helmet());
  app.setGlobalPrefix(config.getOrThrow<string>('API_PREFIX'));
  app.enableCors({
    origin: config.getOrThrow<string[]>('FRONTEND_ORIGINS'),
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  app.useGlobalPipes(new ValidationPipe({ transform:true, whitelist:true, forbidNonWhitelisted:true })); app.enableShutdownHooks();
  const swagger = new DocumentBuilder().setTitle('Research Companion Phase 2').addBearerAuth().setVersion('1.0').setDescription('Local development foundation. University data is illustrative in mock mode.').build();
  SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, swagger));
  await app.listen(config.getOrThrow<number>('API_GATEWAY_PORT'), config.getOrThrow<string>('API_GATEWAY_HOST'));
}
void bootstrap();
