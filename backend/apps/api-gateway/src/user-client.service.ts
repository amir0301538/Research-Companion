import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { USER_CLIENT } from '@app/contracts';
import { AcademicClient } from './academic-client.service';
@Injectable()
export class UserClient extends AcademicClient {constructor(@Inject(USER_CLIENT) client:ClientProxy,config:ConfigService){super(client,config);}}
