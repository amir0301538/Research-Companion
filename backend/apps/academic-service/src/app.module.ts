import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validateConfig } from '@app/config';
import { OracleModule } from '@app/database';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';
import { OracleCatalogRepository } from './oracle-catalog.repository';
import { AcademicController } from './academic.controller';
import { ClassificationController } from './classification.controller';
import { ClassificationService } from './classification.service';
import { ClassificationRepository } from './classification.repository';
import { AreaSuggestionService } from './area-suggestion.service';
import { AcademicService, UNIVERSITY_REPOSITORY, MockUniversityRepository, UniversityRepository } from './academic.service';
@Module({
 imports: [ConfigModule.forRoot({ isGlobal: true, validate: env => validateConfig(env, 'academic') }), OracleModule, JwtModule.register({})],
 controllers: [AcademicController, CatalogController, ClassificationController],
 providers: [
  AcademicService, CatalogService, OracleCatalogRepository, ClassificationService, ClassificationRepository, AreaSuggestionService,
  {
   provide: UNIVERSITY_REPOSITORY,
   inject: [ConfigService, OracleCatalogRepository],
   useFactory: (config: ConfigService, catalog: OracleCatalogRepository): UniversityRepository => {
    if (config.get('DATA_MODE') !== 'oracle') return new MockUniversityRepository();
    return {
     async list({ limit = 100 }) {
      return (await catalog.list({ type: 'universities', limit })).data;
     },
    };
   },
  },
 ],
})
export class AppModule {}
