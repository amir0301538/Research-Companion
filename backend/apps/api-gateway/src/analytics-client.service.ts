import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { ANALYTICS_CLIENT } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
@Injectable()
export class AnalyticsClient extends AcademicClient { constructor(@Inject(ANALYTICS_CLIENT) client:ClientProxy,config:ConfigService){super(client,config);} }
