import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, { transport: Transport.TCP, options: { host: process.env.ACADEMIC_SERVICE_HOST || '127.0.0.1', port: Number(process.env.ACADEMIC_SERVICE_PORT || 4001) } });
  app.get(ConfigService); app.enableShutdownHooks(); await app.listen();
}
void bootstrap();
