import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min } from 'class-validator';
export const ANALYTICS_CLIENT = 'ANALYTICS_CLIENT';
export const PHASE2 = { catalog:'academic.catalog.list', detail:'academic.catalog.detail', related:'academic.catalog.related', relatedPage:'academic.catalog.related.page', search:'academic.search', analyticsHealth:'analytics.health', dashboard:'analytics.dashboard', ranking:'analytics.ranking', comparison:'analytics.comparison', entityMetrics:'analytics.entity.metrics', trends:'analytics.trends' } as const;
export const ENTITY_TYPES = ['researchers','publications','universities','research-areas'] as const;
export type EntityType = typeof ENTITY_TYPES[number];
export type Entity = {id:string; name?:string; title?:string; universityId?:string; researcherId?:string; areaId?:string | null; areaIds?:string[]; citations?:number | null; hIndex?:number | null; publications?:number | null; year?:number | null; [key:string]:unknown};
export interface CatalogPage { data:Entity[]; pagination:{page:number;limit:number;total:number;totalPages:number}; source:'mock'; }
export class CatalogQuery {
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) q?:string;
 @ApiPropertyOptional({minimum:1}) @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @ApiPropertyOptional({minimum:1,maximum:100}) @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) universityId?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) researchAreaId?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) researcherId?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(400) universityIds?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) statuses?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) venue?:string;
 @ApiPropertyOptional() @IsOptional() @IsIn(['true','false']) includeUnknownYear?:string;
 @ApiPropertyOptional() @IsOptional() @IsIn(['true','false']) includeUnknownCitations?:string;
 @ApiPropertyOptional() @IsOptional() @IsIn(['true','false']) hasCitations?:string;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) citationsMin?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) citationsMax?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) hIndexMin?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) hIndexMax?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) publicationsMin?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(0) publicationsMax?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1000) @Max(2100) yearFrom?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1000) @Max(2100) yearTo?:number;
 @ApiPropertyOptional({enum:['name','citations','hIndex','publications','year','scholars']}) @IsOptional() @IsIn(['name','citations','hIndex','publications','year','scholars']) sortBy?:string;
 @ApiPropertyOptional({enum:['asc','desc']}) @IsOptional() @IsIn(['asc','desc']) sortOrder?:string;
}
export class CatalogRequest extends CatalogQuery { @IsIn(ENTITY_TYPES) type!:EntityType; }
export class SearchQuery {
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) q?:string;
 @ApiPropertyOptional({enum:ENTITY_TYPES}) @IsOptional() @IsIn(ENTITY_TYPES) type?:EntityType;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
}
export class DetailRequest { @IsIn(ENTITY_TYPES) type!:EntityType; @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) id!:string; }
export class RelatedRequest extends DetailRequest { @IsIn(ENTITY_TYPES) related!:EntityType; }
export class RelatedPageQuery {
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
}
export class RelatedPageRequest extends RelatedRequest {
 @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
}
export class AreaSeriesQuery extends RelatedPageQuery {
 @ApiProperty() @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) researchAreaId!:string;
}
export const AREA_SERIES = { trends:'analytics.area.trends', rankings:'analytics.area.hei-rankings' } as const;
export class RankingQuery {
 @ApiPropertyOptional({enum:['citations','hIndex','publications','researchers']}) @IsOptional() @IsIn(['citations','hIndex','publications','researchers']) metric?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) universityId?:string;
 @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) researchAreaId?:string;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @ApiPropertyOptional() @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
}
export class RankingRequest extends RankingQuery { @IsIn(['researchers','universities']) type!: 'researchers'|'universities'; }
export class ComparisonQuery { @IsString() @Matches(/^[a-zA-Z0-9_-]+(?:,[a-zA-Z0-9_-]+){1,3}$/) @MaxLength(324) ids!:string; }
export class ComparisonRequest extends ComparisonQuery { @IsIn(['researchers','universities']) type!: 'researchers'|'universities'; }
export class MetricRequest { @IsIn(['researchers','universities']) type!: 'researchers'|'universities'; @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) id!:string; }

export const LIVE_ANALYTICS = { activity:'analytics.live.area-activity', focus:'analytics.live.entity-focus' } as const;
export class AreaActivityQuery {
 @IsOptional() @Type(()=>Number) @IsInt() @Min(1000) @Max(2100) yearFrom?:number;
 @IsOptional() @Type(()=>Number) @IsInt() @Min(1000) @Max(2100) yearTo?:number;
 @IsOptional() @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) researchAreaId?:string;
}
