import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Res,
  StreamableFile,
  Header,
  Headers,
} from '@nestjs/common';
import { createReadStream } from 'node:fs';
import type { Response } from 'express';
import { CvService } from './cv.service';
import { RequestVerificationDto } from './dto/request-verification.dto';
import { SendCvDto } from './dto/send-cv.dto';
import { ForwardCvDto } from './dto/forward-cv.dto';
import { Throttle } from '@nestjs/throttler';

@Controller('cvs')
export class CvController {
  constructor(private readonly cvs: CvService) {}
  @Post(':memberId/forward') forward(
    @Param('memberId') id: string,
    @Headers('authorization') authorization: string | undefined,
    @Body() dto: ForwardCvDto,
  ) {
    return this.cvs.forward(id, authorization, dto);
  }
  @Throttle({ default: { limit: 120, ttl: 60000 } })
  @Get(':memberId/metadata')
  metadata(@Param('memberId') id: string) {
    return this.cvs.metadata(id);
  }
  @Get(':memberId/preview') @Header('Content-Type', 'application/pdf') preview(
    @Param('memberId') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const file = this.cvs.getFile(id);
    res.setHeader('Content-Disposition', `inline; filename="${file.fileName}"`);
    return new StreamableFile(createReadStream(file.filePath));
  }
  @Get(':memberId/download')
  @Header('Content-Type', 'application/pdf')
  download(
    @Param('memberId') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const file = this.cvs.getFile(id);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${file.fileName}"`,
    );
    return new StreamableFile(createReadStream(file.filePath));
  }
  @Post(':memberId/request-verification') request(
    @Param('memberId') id: string,
    @Body() dto: RequestVerificationDto,
  ) {
    return this.cvs.requestVerification(id, dto.recipientEmail);
  }
  @Post(':memberId/send-email') send(
    @Param('memberId') id: string,
    @Body() dto: SendCvDto,
  ) {
    return this.cvs.send(id, dto);
  }
}
