import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { PATTERNS, UniversityQuery } from '@app/contracts';
import { AcademicService } from './academic.service';
@Controller()
export class AcademicController {
  constructor(private readonly service: AcademicService) {}
  @MessagePattern(PATTERNS.universityMap) mapUniversities() { return this.service.mapUniversities(); }
  @MessagePattern(PATTERNS.ping) ping() { return this.service.health(); }
  @MessagePattern(PATTERNS.readiness) readiness() { return this.service.health(); }
  @MessagePattern(PATTERNS.universities) @UsePipes(new ValidationPipe({ transform:true, whitelist:true, forbidNonWhitelisted:true, exceptionFactory: () => new RpcException({ code:'BAD_REQUEST', message:'Invalid academic request' }) })) list(@Payload() query: UniversityQuery) { return this.service.list(query); }
}
