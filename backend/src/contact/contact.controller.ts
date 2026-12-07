import { Body, Controller, Post } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto';
import { MailService } from '../mail/mail.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly mail: MailService) {}
  @Post()
  async send(@Body() dto: ContactDto) {
    await this.mail.sendContact(
      dto.email,
      dto.name,
      dto.subject.replace(/[\r\n]/g, ' '),
      dto.message,
    );
    return {
      message:
        this.mail.mode === 'smtp'
          ? 'Message sent successfully.'
          : 'Development email preview generated; no external message was delivered.',
      deliveryMode: this.mail.mode,
    };
  }
}
