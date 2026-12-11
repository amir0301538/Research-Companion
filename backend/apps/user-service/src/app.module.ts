import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { validateConfig } from '@app/config';
import { OracleModule } from '@app/database';
import { OracleUserRepository } from './oracle-user.repository';
import { UserController } from './user.controller';
import { UserService } from './user.service';
@Module({imports:[ConfigModule.forRoot({isGlobal:true,validate:env=>validateConfig(env,'user')}),JwtModule.register({}),OracleModule],controllers:[UserController],providers:[UserService,OracleUserRepository]})
export class AppModule {}
