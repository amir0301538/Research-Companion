import { BadRequestException, ConflictException, ForbiddenException, UnauthorizedException, GatewayTimeoutException, Inject, Injectable, InternalServerErrorException, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { ACADEMIC_CLIENT } from '@app/contracts';
import { firstValueFrom, timeout, TimeoutError } from 'rxjs';
@Injectable()
export class AcademicClient {
  constructor(@Inject(ACADEMIC_CLIENT) private readonly client: ClientProxy, private readonly config: ConfigService) {}
  async request<T>(pattern: string, payload: object): Promise<T> {
    try { return await firstValueFrom(this.client.send<T>(pattern, payload).pipe(timeout((pattern === 'users.password.forgot' || pattern === 'users.google.login') ? Math.max(20000, this.config.getOrThrow<number>('MICROSERVICE_TIMEOUT_MS')) : this.config.getOrThrow<number>('MICROSERVICE_TIMEOUT_MS')))); }
    catch (error: unknown) {
      if (error instanceof TimeoutError) throw new GatewayTimeoutException('Academic service request timed out');
      const e = error as { code?: string; message?: string };
      if (e?.code === 'UNAUTHORIZED') throw new UnauthorizedException('Invalid credentials or session');
      if (e?.code === 'FORBIDDEN') throw new ForbiddenException('This account cannot make the requested change');
      if (e?.code === 'CONFLICT') throw new ConflictException('Account cannot be created');
      if (e?.code === 'CLASSIFICATION_CONFLICT') throw new ConflictException(e.message ?? 'Classification preview conflict');
      if (e?.code === 'BAD_REQUEST') throw new BadRequestException('Invalid academic request');
      if (e?.code === 'NOT_FOUND') throw new NotFoundException('Record not found');
      if (e?.code === 'GOOGLE_NOT_CONFIGURED') throw new ServiceUnavailableException({statusCode:503,code:e.code,message:'Google sign-in is not configured'});
      if (e?.code === 'GOOGLE_LINK_REQUIRED') throw new ConflictException({statusCode:409,code:e.code,message:'Sign in with your existing password to link Google'});
      if (e?.code === 'GOOGLE_EMAIL_UNSUPPORTED') throw new BadRequestException({statusCode:400,code:e.code,message:'Use a Gmail or Google Workspace account'});
      if (e?.code === 'RECOVERY_MAIL_CONFIG') throw new ServiceUnavailableException({ statusCode: 503, code: 'RECOVERY_MAIL_CONFIG', message: 'Password recovery email service is unavailable' });
      if (pattern.startsWith('users.password.') && /no matching message handler/i.test(typeof error === 'string' ? error : e?.message ?? '')) throw new ServiceUnavailableException({ statusCode:503, code:'RECOVERY_ROUTE_UNAVAILABLE', message:'Password recovery service requires an update' });
      if (e?.code === 'WRITES_DISABLED') throw new ServiceUnavailableException({ statusCode: 503, code: 'WRITES_DISABLED', message: 'Account changes are currently disabled' });
      if (e?.code === 'UNAVAILABLE' || ['ECONNREFUSED','ECONNRESET','EPIPE','ENOTFOUND'].includes(e?.code ?? '')) throw new ServiceUnavailableException('Academic service or requested data is unavailable');
      throw new InternalServerErrorException('Academic service request failed');
    }
  }
}
