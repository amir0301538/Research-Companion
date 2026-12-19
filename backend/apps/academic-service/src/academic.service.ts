import { RpcException } from '@nestjs/microservices';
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
  // Map pins only need identity and location, not expensive publication metrics.
  async mapUniversities() {
    if (this.config.get('DATA_MODE') !== 'oracle') {
      const records = await this.repository.list({limit:100});
      return {data:records.map(u=>({id:u.id,name:u.name,city:u.city})),source:'mock'};
    }
    try {
      const data = await this.oracle.query<{id:string;name:string;city:string|null}>(
        'SELECT TO_CHAR(HEI_ID) AS "id", HEI_NAME AS "name", CITY AS "city" FROM HEIS ORDER BY HEI_NAME, HEI_ID');
      return {data,source:'oracle'};
    } catch {
      throw new RpcException({code:'UNAVAILABLE',message:'University locations unavailable from Oracle'});
    }
  }
  async health(): Promise<AcademicHealth> {
    const mode = this.config.getOrThrow<'mock' | 'oracle'>('DATA_MODE');
    if (mode === 'mock') return { service:'academic-service', status:'ok', dataMode:mode, database:'not_required', repository:'mock', ready:true };
    const connected = await this.oracle.ping();
    return { service:'academic-service', status:connected ? 'ok' : 'unavailable', dataMode:mode, database:connected ? 'connected' : 'unavailable', repository:'oracle', ready:connected };
  }
}
