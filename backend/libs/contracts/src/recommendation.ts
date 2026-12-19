import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Matches, Max, Min } from 'class-validator';
export const RECOMMENDATION_CLIENT='RECOMMENDATION_CLIENT';
export const RECOMMENDATION_PATTERNS={health:'recommendations.health',list:'recommendations.list'} as const;
export class RecommendationQuery {
 @ApiProperty() @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) researchAreaId!:string;
 @ApiPropertyOptional({minimum:1}) @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100000) page?:number;
 @ApiPropertyOptional({minimum:1,maximum:100}) @IsOptional() @Type(()=>Number) @IsInt() @Min(1) @Max(100) limit?:number;
}
export class RecommendationRequest extends RecommendationQuery { @IsIn(['researchers','publications','universities']) type!: 'researchers'|'publications'|'universities'; }
