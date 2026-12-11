import { Controller } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { CLASSIFICATION } from '@app/contracts';
import { ClassificationRepository } from './classification.repository';
import { classificationError } from './classification-preflight';
import { ClassificationFilters, ClassificationService } from './classification.service';

@Controller()
export class ClassificationController {
 constructor(private readonly config: ConfigService, private readonly jwt: JwtService,
  private readonly repository: ClassificationRepository, private readonly service: ClassificationService) {}

 @MessagePattern(CLASSIFICATION)
 async dispatch(@Payload() request: { authorization: string; operation: string; id?: string; filters?: ClassificationFilters; digest?: string;
  paused?: boolean; csvKind?: 'outside' | 'review' | 'taxonomy' }) {
  const authorization = typeof request?.authorization === 'string' ? /^Bearer ([^\s]+)$/.exec(request.authorization) : null;
  const secret = this.config.get<string>('JWT_SECRET');
  if (!authorization || !secret || secret.length < 32) throw classificationError('UNAUTHORIZED', 'Administrator session required');
  let subject: string;
  try {
   const token = await this.jwt.verifyAsync<{ sub?: string; role?: string }>(authorization[1], { secret, algorithms: ['HS256'] });
   if (token.role !== 'ADMIN' || typeof token.sub !== 'string') throw new Error('Invalid role');
   subject = token.sub;
  } catch { throw classificationError('FORBIDDEN', 'Administrator access required'); }
  try {
   if (this.config.get('DATA_MODE') !== 'oracle') throw classificationError('UNAVAILABLE', 'Oracle mode is required for classification');
   if (!await this.repository.isAdmin(subject)) throw classificationError('FORBIDDEN', 'Administrator access required');
   if (request.operation === 'status') return await this.service.status();
   if (request.operation === 'start') return await this.service.start();
   if (request.operation === 'pending') return await this.service.processPending();
   if (request.operation === 'retry') return await this.service.processPending('retry');
   if (request.operation === 'pause') {
    if (typeof request.paused !== 'boolean') throw classificationError('BAD_REQUEST', 'Paused must be a boolean');
    return await this.service.setPaused(request.paused);
   }
   if (typeof request.id !== 'string') throw classificationError('BAD_REQUEST', 'Run identifier required');
   switch (request.operation) {
    case 'get': return await this.service.get(request.id);
    case 'results': return await this.service.results(request.id, request.filters ?? {});
    case 'topics': return await this.service.topics(request.id);
    case 'export': return await this.service.export(request.id);
    case 'export-csv': return await this.service.exportCsv(request.id, request.csvKind);
    case 'apply': return await this.service.apply(request.id, request.digest ?? '');
    default: throw classificationError('BAD_REQUEST', 'Unknown classification operation');
   }
  } catch (error) {
   if (error instanceof RpcException) throw error;
   throw classificationError('UNAVAILABLE', 'Classification data or Oracle is unavailable');
  }
 }
}
