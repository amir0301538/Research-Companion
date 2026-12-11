import { Body, Controller, Get, Header, Param, ParseUUIDPipe, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min } from 'class-validator';
import { CLASSIFICATION } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
import { AdminGuard, AuthenticatedRequest, AuthenticationGuard } from './auth.guard';

class ClassificationsQuery {
 @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100000) page?: number;
 @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100) limit?: number;
 @IsOptional() @IsString() @MaxLength(150) q?: string;
 @IsOptional() @Matches(/^[1-9][0-9]{0,37}$/) area?: string;
 @IsOptional() @Type(() => Number) @IsInt() @Min(-1) topic?: number;
 @IsOptional() @IsIn(['true', 'false']) review?: string;
 @IsOptional() @IsIn(['topic-aware', 'semantic-only', 'unusable-text', 'domain-only']) method?: string;
 @IsOptional() @IsIn(['CLASSIFIED', 'OUT_OF_DOMAIN', 'REVIEW_REQUIRED']) outcome?: string;
 @IsOptional() @IsIn(['IN_DOMAIN', 'OUT_OF_DOMAIN', 'UNCERTAIN']) domain?: string;
 @IsOptional() @Type(() => Number) @IsNumber() @Min(-1) @Max(1) minScore?: number;
 @IsOptional() @IsIn(['similarity', 'title']) sort?: string;
}

class ApplyPreview {
 @Matches(/^[a-f0-9]{64}$/) digest!: string;
}
class AutomationPause {
 @IsBoolean() paused!: boolean;
}
class ClassificationCsvQuery {
 @IsOptional() @IsIn(['outside', 'review', 'taxonomy']) kind?: string;
}

@Controller('admin/classification')
@UseGuards(AuthenticationGuard, AdminGuard)
export class ClassificationGatewayController {
 constructor(private readonly academic: AcademicClient) {}

 private request(req: AuthenticatedRequest, operation: string, payload: object = {}) {
  return this.academic.request(CLASSIFICATION, { operation, authorization: req.headers.authorization, ...payload });
 }

 @Get('status') status(@Req() req: AuthenticatedRequest) { return this.request(req, 'status'); }
 @Post('runs') start(@Req() req: AuthenticatedRequest) { return this.request(req, 'start'); }
 @Post('pending') pending(@Req() req: AuthenticatedRequest) { return this.request(req, 'pending'); }
 @Post('retry') retry(@Req() req: AuthenticatedRequest) { return this.request(req, 'retry'); }
 @Post('automation') automation(@Req() req: AuthenticatedRequest, @Body() body: AutomationPause) { return this.request(req, 'pause', body); }
 @Get('runs/:id') get(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string) { return this.request(req, 'get', { id }); }
 @Get('runs/:id/results') results(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string, @Query() query: ClassificationsQuery) {
  return this.request(req, 'results', { id, filters: { ...query, review: query.review === undefined ? undefined : query.review === 'true' } });
 }
 @Get('runs/:id/topics') topics(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string) { return this.request(req, 'topics', { id }); }
 @Get('runs/:id/export') @Header('Cache-Control', 'no-store') export(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string) {
  return this.request(req, 'export', { id });
 }
 @Get('runs/:id/export.csv') @Header('Cache-Control', 'no-store') @Header('Content-Type', 'text/csv; charset=utf-8')
 exportCsv(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string, @Query() query: ClassificationCsvQuery) {
  return this.request(req, 'export-csv', { id, csvKind: query.kind });
 }
 @Post('runs/:id/apply') apply(@Req() req: AuthenticatedRequest, @Param('id', ParseUUIDPipe) id: string, @Body() body: ApplyPreview) {
  return this.request(req, 'apply', { id, digest: body.digest });
 }
}
