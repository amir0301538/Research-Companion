import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AcademicHealth, University, UniversityQuery } from '@app/contracts';
import { OracleService } from '@app/database';
import universities from '../../../data/mock/universities.json';
export const UNIVERSITY_REPOSITORY = 'UNIVERSITY_REPOSITORY';
export interface UniversityRepository { list(query: UniversityQuery): Promise<University[] | Record<string, unknown>[]>; }
export class MockUniversityRepository implements UniversityRepository { async list(query: UniversityQuery): Promise<University[]> { return universities.slice(0, query.limit ?? 100); } }
@Injectable()
export class AcademicService {
  constructor(@Inject(UNIVERSITY_REPOSITORY) private readonly repository: UniversityRepository, private readonly config: ConfigService, private readonly oracle: OracleService) {}
  list(query: UniversityQuery) { return this.repository.list(query); }
  async health(): Promise<AcademicHealth> {
    const mode = this.config.getOrThrow<'mock' | 'oracle'>('DATA_MODE');
    if (mode === 'mock') return { service:'academic-service', status:'ok', dataMode:mode, database:'not_required', repository:'mock', ready:true };
    const connected = await this.oracle.ping();
    return { service:'academic-service', status:connected ? 'ok' : 'unavailable', dataMode:mode, database:connected ? 'connected' : 'unavailable', repository:'oracle', ready:connected };
  }
}
