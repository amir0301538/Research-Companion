import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
export const ACADEMIC_CLIENT = 'ACADEMIC_CLIENT';
export const PATTERNS = { ping: 'academic.health.ping', readiness: 'academic.health.readiness', universities: 'academic.universities.list', universityMap: 'academic.universities.map' } as const;
export class UniversityQuery {
  @ApiPropertyOptional({ minimum: 1, maximum: 100, description: 'Maximum records (default 100)' })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100) limit?: number;
}
export interface University { id: string; name: string; city: string; country: string; researcherId: string | null; researcherName: string; scholars: number; publications: number; citations: number; hIndex: number; areaIds: string[]; sourceUrl: string | null; }
export interface AcademicHealth { service: string; status: 'ok' | 'unavailable'; dataMode: 'mock' | 'oracle'; database: 'not_required' | 'connected' | 'unavailable'; repository: 'mock' | 'oracle'; ready: boolean; }
export interface RpcError { code: 'UNAVAILABLE' | 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL'; message: string; }

export * from './phase2';
export * from './scholar-image';
export * from './classification';

export * from './recommendation';

export * from './user';

export * from './academic-source';
