import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomInt, timingSafeEqual } from 'node:crypto';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { MailService } from '../mail/mail.service';
import { TeamService } from '../team/team.service';
import { SendCvDto } from './dto/send-cv.dto';
import { ForwardCvDto } from './dto/forward-cv.dto';

interface Verification {
  code: string;
  memberId: string;
  expires: number;
  attempts: number;
}

@Injectable()
export class CvService {
  private readonly verifications = new Map<string, Verification>();
  private readonly fileMap: Record<string, string> = {
    'syed-agha-shah-hussain': 'syed-agha-shah-hussain-professional-profile.pdf',
    'muhammad-aamir': 'muhammad-aamir-public-cv.pdf',
    'abdullah-ahmed': 'abdullah-ahmed-public-cv.pdf',
  };
  constructor(
    private readonly config: ConfigService,
    private readonly team: TeamService,
    private readonly mail: MailService,
  ) {}

  getFile(memberId: string) {
    this.team.findOne(memberId);
    const fileName = this.fileMap[memberId];
    if (!fileName) throw new NotFoundException('Profile document not found');
    const base = resolve(
      process.cwd(),
      this.config.get<string>('CV_STORAGE_DIR') ?? '../output/pdf',
    );
    const filePath = resolve(base, fileName);
    if (!filePath.startsWith(base) || !existsSync(filePath))
      throw new ServiceUnavailableException(
        'Profile document is not available',
      );
    return { fileName, filePath };
  }

  async forward(
    memberId: string,
    authorization: string | undefined,
    dto: ForwardCvDto,
  ) {
    this.team.findOne(memberId);
    const keys: Record<string, string> = {
      'syed-agha-shah-hussain': 'TEAM_SEND_KEY_SYED',
      'muhammad-aamir': 'TEAM_SEND_KEY_AAMIR',
      'abdullah-ahmed': 'TEAM_SEND_KEY_ABDULLAH',
    };
    const expected = this.config.get<string>(keys[memberId]);
    const received = authorization?.replace(/^Bearer /, '') ?? '';
    if (
      !expected ||
      expected.length < 32 ||
      received.length !== expected.length ||
      !timingSafeEqual(Buffer.from(received), Buffer.from(expected))
    )
      throw new UnauthorizedException('Authorized member credentials required');
    const file = this.getFile(memberId);
    await this.mail.sendProfile(
      dto.recipientEmail,
      dto.subject.replace(/[\r\n]/g, ' '),
      dto.message,
      file.filePath,
      file.fileName,
    );
    return {
      deliveryMode: this.mail.mode,
      message:
        this.mail.mode === 'smtp'
          ? 'SMTP provider accepted the document for delivery.'
          : 'Development attachment generated; no external email delivered.',
    };
  }

  metadata(memberId: string) {
    const member = this.team.findOne(memberId);
    const file = this.getFile(memberId);
    const stat = statSync(file.filePath);
    return {
      memberId,
      memberName: member.name,
      label:
        memberId === 'syed-agha-shah-hussain'
          ? 'Professional Profile'
          : 'Professional CV',
      format: 'PDF',
      fileSize: stat.size,
      fileName: file.fileName,
      sourceNote:
        memberId === 'syed-agha-shah-hussain'
          ? 'Derived from the supplied roles document; original CV not supplied.'
          : 'Public viewing copy of the supplied CV; personal contact and birth details redacted where present.',
    };
  }

  async requestVerification(memberId: string, rawEmail: string) {
    const member = this.team.findOne(memberId);
    const email = rawEmail.trim().toLowerCase();
    for (const [key, value] of this.verifications) {
      if (value.expires < Date.now()) this.verifications.delete(key);
    }
    const code = String(randomInt(100000, 1_000_000));
    this.verifications.set(email, {
      code,
      memberId,
      expires: Date.now() + 10 * 60_000,
      attempts: 0,
    });
    await this.mail.sendVerificationCode(email, code, member.name);
    return {
      message:
        this.mail.mode === 'smtp'
          ? 'Verification code sent. Check the destination inbox.'
          : 'Development preview generated. No external email was delivered.',
      deliveryMode: this.mail.mode,
      ...(this.mail.mode === 'preview' &&
      this.config.get('NODE_ENV') !== 'production'
        ? { developmentCode: code }
        : {}),
    };
  }

  async send(memberId: string, dto: SendCvDto) {
    if (dto.consent !== 'true')
      throw new BadRequestException('Consent is required');
    const member = this.team.findOne(memberId);
    const email = dto.recipientEmail.trim().toLowerCase();
    const verification = this.verifications.get(email);
    if (
      !verification ||
      verification.memberId !== memberId ||
      verification.expires < Date.now()
    )
      throw new BadRequestException('Verification code is missing or expired');
    verification.attempts += 1;
    if (verification.attempts > 5) {
      this.verifications.delete(email);
      throw new BadRequestException('Too many verification attempts');
    }
    if (
      !/^\d{6}$/.test(dto.verificationCode) ||
      verification.code !== dto.verificationCode
    )
      throw new BadRequestException('Verification code is invalid');
    this.verifications.delete(email);
    const { fileName, filePath } = this.getFile(memberId);
    const greeting = dto.recipientName?.trim()
      ? `Dear ${dto.recipientName.trim()},`
      : 'Dear Recipient,';
    const text = `${greeting}\n\n${dto.message?.trim() || `Please find attached the public professional profile of ${member.name}, a founding team member of AAA Nexus Technologies.`}\n\nBest regards,\nAAA Nexus Technologies`;
    const preview = await this.mail.sendProfile(
      email,
      dto.subject,
      text,
      filePath,
      fileName,
    );
    return {
      message:
        this.mail.mode === 'smtp'
          ? 'Profile sent successfully to the verified inbox.'
          : 'Development email preview generated with the correct attachment; no external email was delivered.',
      deliveryMode: this.mail.mode,
      preview,
    };
  }
}
