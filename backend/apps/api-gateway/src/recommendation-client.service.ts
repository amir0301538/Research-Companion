import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { RECOMMENDATION_CLIENT } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
@Injectable()
export class RecommendationClient extends AcademicClient {constructor(@Inject(RECOMMENDATION_CLIENT) client:ClientProxy,config:ConfigService){super(client,config);}}
