import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: false });
  const config = app.get(ConfigService);
  app.setGlobalPrefix('api');
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  const origins = (
    config.get<string>('FRONTEND_URL') ?? 'http://localhost:4173'
  )
    .split(',')
    .map((x) => x.trim());
  app.enableCors({
    origin: origins,
    methods: ['GET', 'POST'],
    credentials: false,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const port = config.get<number>('BACKEND_PORT') ?? 4174;
  await app.listen(port, '0.0.0.0');
  console.log(`AAA Nexus API listening on http://localhost:${port}/api`);
}
void bootstrap();
