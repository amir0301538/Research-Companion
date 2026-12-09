import { ConfigService } from '@nestjs/config';
import { CvService } from './cv.service';
import { TeamService } from '../team/team.service';
import { MailService } from '../mail/mail.service';

describe('CV security and document mapping', () => {
  let service: CvService;
  const mail = {
    mode: 'preview',
    sendVerificationCode: jest.fn(),
    sendProfile: jest.fn(),
  };
  beforeEach(() => {
    jest.clearAllMocks();
    service = new CvService(
      new ConfigService({ CV_STORAGE_DIR: '../output/pdf' }),
      new TeamService(),
      mail as unknown as MailService,
    );
  });
  it.each([
    ['syed-agha-shah-hussain', 'professional-profile'],
    ['muhammad-aamir', 'public-cv'],
    ['abdullah-ahmed', 'public-cv'],
  ])('maps %s to its approved document', (id, suffix) => {
    expect(service.getFile(id).fileName).toBe(`${id}-${suffix}.pdf`);
  });
  it('rejects traversal identifiers', () =>
    expect(() => service.getFile('../aamir cv.pdf')).toThrow());
  it('requires authorization for forwarding', async () => {
    await expect(
      service.forward('abdullah-ahmed', undefined, {
        recipientEmail: 'qa@example.com',
        subject: 'CV request',
        message: '',
      }),
    ).rejects.toThrow('credentials');
  });
  it('binds verification to member and rejects reuse', async () => {
    const request = await service.requestVerification(
      'abdullah-ahmed',
      'qa@example.com',
    );
    const dto = {
      recipientEmail: 'qa@example.com',
      verificationCode: request.developmentCode!,
      subject: 'CV request',
      consent: 'true',
    };
    await expect(service.send('muhammad-aamir', dto)).rejects.toThrow(
      'missing or expired',
    );
    await service.send('abdullah-ahmed', dto);
    expect(mail.sendProfile.mock.calls[0][4]).toBe(
      'abdullah-ahmed-public-cv.pdf',
    );
    await expect(service.send('abdullah-ahmed', dto)).rejects.toThrow(
      'missing or expired',
    );
  });
  it('rejects incorrect verification codes', async () => {
    await service.requestVerification('abdullah-ahmed', 'qa@example.com');
    await expect(
      service.send('abdullah-ahmed', {
        recipientEmail: 'qa@example.com',
        verificationCode: '000000',
        subject: 'Request',
        consent: 'true',
      }),
    ).rejects.toThrow('invalid');
  });
  it('propagates email transport failure without a success result', async () => {
    const request = await service.requestVerification(
      'abdullah-ahmed',
      'qa@example.com',
    );
    mail.sendProfile.mockRejectedValueOnce(new Error('transport failure'));
    await expect(
      service.send('abdullah-ahmed', {
        recipientEmail: 'qa@example.com',
        verificationCode: request.developmentCode!,
        subject: 'Request',
        consent: 'true',
      }),
    ).rejects.toThrow('transport failure');
  });
});
