import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module';
import { TeamModule } from '../team/team.module';
import { CvController } from './cv.controller';
import { CvService } from './cv.service';

@Module({
  imports: [MailModule, TeamModule],
  controllers: [CvController],
  providers: [CvService],
})
export class CvModule {}
