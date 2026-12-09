import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter, type SendMailOptions } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter;
  readonly mode: 'smtp' | 'preview';
  private readonly from: string;

  constructor(private readonly config: ConfigService) {
    const host = config.get<string>('SMTP_HOST');
    this.mode = host ? 'smtp' : 'preview';
    this.transporter = host
      ? nodemailer.createTransport({
          host,
          connectionTimeout: 10000,
          socketTimeout: 15000,
          port: Number(config.get('SMTP_PORT') ?? 587),
          secure: String(config.get('SMTP_SECURE')).toLowerCase() === 'true',
          auth: {
            user: config.get('SMTP_USER'),
            pass: config.get('SMTP_PASS'),
          },
        })
      : nodemailer.createTransport({ jsonTransport: true });
    const fromName =
      config.get<string>('SMTP_FROM_NAME') ?? 'AAA Nexus Technologies';
    const fromEmail =
      config.get<string>('SMTP_FROM_EMAIL') || 'development@aaa-nexus.local';
    this.from = `"${fromName.replace(/[\r\n"]/g, '')}" <${fromEmail}>`;
  }

  async sendVerificationCode(to: string, code: string, memberName: string) {
    const result = await this.deliver({
      from: this.from,
      to,
      subject: `Your AAA Nexus verification code for ${memberName}`,
      text: `Your verification code is ${code}. It expires in 10 minutes. If you did not request this document, ignore this message.`,
    });
    this.logResult('verification', result.messageId);
  }

  async sendProfile(
    to: string,
    subject: string,
    text: string,
    filePath: string,
    fileName: string,
  ) {
    const result = await this.deliver({
      from: this.from,
      to,
      subject,
      text,
      attachments: [
        { filename: fileName, path: filePath, contentType: 'application/pdf' },
      ],
    });
    this.logResult('profile', result.messageId);
    return this.preview(result.message);
  }

  async sendContact(
    replyTo: string,
    name: string,
    subject: string,
    message: string,
  ) {
    const recipient =
      this.config.get<string>('CONTACT_RECIPIENT_EMAIL') ||
      this.config.get<string>('SMTP_FROM_EMAIL');
    if (!recipient && this.mode === 'smtp')
      throw new ServiceUnavailableException(
        'Contact recipient is not configured',
      );
    const result = await this.deliver({
      from: this.from,
      to: recipient || 'development@aaa-nexus.local',
      replyTo,
      subject: `[Website] ${subject}`,
      text: `From: ${name} <${replyTo}>\n\n${message}`,
    });
    this.logResult('contact', result.messageId);
    return this.preview(result.message);
  }

  private preview(message: unknown) {
    return this.mode === 'preview'
      ? Buffer.isBuffer(message)
        ? message.toString('utf8').slice(0, 800)
        : String(message).slice(0, 800)
      : undefined;
  }
  private async deliver(options: SendMailOptions) {
    try {
      return await this.transporter.sendMail(options);
    } catch {
      this.logger.warn('Email provider request failed');
      throw new ServiceUnavailableException(
        'Email service is unavailable. Please try again later.',
      );
    }
  }
  private logResult(type: string, messageId: string) {
    this.logger.log(
      `${type} email prepared (${this.mode}); message id ${messageId}`,
    );
  }
}
