import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { RpcException } from '@nestjs/microservices';

const TTL = 10 * 60_000;
const COOLDOWN = 60_000;
const MAX_ATTEMPTS = 5;
type Account = { id: string; email: string; passwordHash: string };
type Challenge = { digest: Buffer; nonce: string; until: number; attempts: number; account?: Account };

// A single user-service instance owns the short-lived challenges. Restart invalidates them.
export class ResetChallenges {
 private readonly entries = new Map<string, Challenge>();
 private readonly requests = new Map<string, { last: number; start: number; count: number }>();
 constructor(private readonly secret: string) {}
 private digest(email: string, nonce: string, code: string) {
  return createHmac('sha256', this.secret).update('rc-password-reset\0').update(email).update('\0').update(nonce).update('\0').update(code).digest();
 }
 private prune(now: number) {
  for (const [key, item] of this.entries) if (item.until <= now) this.entries.delete(key);
  for (const [key, item] of this.requests) if (now - item.start >= 3600_000) this.requests.delete(key);
 }
 issue(email: string, account?: Account) {
  // A repository result cannot be used for a different normalized address.
  const verifiedAccount = account && account.email.trim().toLowerCase() === email ? {...account} : undefined;
  const now = Date.now(); this.prune(now);
  const previous = this.requests.get(email);
  if ((previous && (now - previous.last < COOLDOWN || previous.count >= 4)) ||
      (!previous && this.requests.size >= 10000)) return null;
  this.requests.set(email, { last: now, start: previous?.start ?? now, count: (previous?.count ?? 0) + 1 });
  const code = String(randomInt(0, 100_000_000)).padStart(8, '0');
  const nonce = randomBytes(16).toString('hex');
  this.entries.set(email, { digest: this.digest(email, nonce, code), nonce, until: now + TTL, attempts: 0, account: verifiedAccount });
  return { code, nonce };
 }
 invalidate(email: string, nonce: string) {
  if (this.entries.get(email)?.nonce === nonce) this.entries.delete(email);
 }
 consume(email: string, challengeId: string, code: string): Account | null {
  const now = Date.now(); this.prune(now);
  const item = this.entries.get(email);
  if (!item || item.nonce !== challengeId || item.attempts >= MAX_ATTEMPTS) return null;
  item.attempts++;
  const match = timingSafeEqual(item.digest, this.digest(email, item.nonce, code));
  if (match || item.attempts >= MAX_ATTEMPTS) this.entries.delete(email);
  return match && item.account && item.account.email.trim().toLowerCase() === email ? item.account : null;
 }
}

export function passwordVersion(secret: string, hash: string) {
 return createHmac('sha256', secret).update('rc-password-version\0').update(hash).digest('hex');
}

type Mailer = { verify(): Promise<unknown>; sendMail(message: { from: string; to: string; subject: string; text: string }): Promise<unknown> };
export function createResetMailer(config: ConfigService): { transport: Mailer; from: string } {
 const host = config.get<string>('SMTP_HOST')?.trim();
 const user = config.get<string>('SMTP_USER')?.trim();
 const rawPass = config.get<string>('SMTP_PASS');
 const pass = host?.toLowerCase() === 'smtp.gmail.com' ? rawPass?.replace(/\s+/g, '') : rawPass;
 const from = config.get<string>('SMTP_FROM')?.trim() || user;
 const port = Number(config.get('SMTP_PORT') || 587);
 if (!host || !user || !pass || !from || ![465,587].includes(port) || /^(your-email@gmail\.com)$/i.test(user) || /^YOUR_APP_PASSWORD$/i.test(pass)) {
  throw new RpcException({code:'RECOVERY_MAIL_CONFIG',message:'Password recovery email is not configured'});
 }
 try {
  // Installed on the server via npm install nodemailer; never bundled into the frontend.
  const nodemailer = require('nodemailer') as { createTransport(options: object): Mailer };
  const transport = nodemailer.createTransport({
   host, port, secure: port === 465, requireTLS: port === 587,
   auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
   tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  });
  return { transport, from };
 } catch { throw new RpcException({code:'RECOVERY_MAIL_CONFIG',message:'Password recovery email is not configured'}); }
}

// Safe SMTP diagnostics: never log credentials, addresses, or raw server replies.
export function resetMailErrorCode(error: unknown) {
 const e = error as { code?: unknown; responseCode?: unknown };
 const code = typeof e?.code === 'string' && /^[A-Z0-9_]{1,32}$/.test(e.code) ? e.code : 'UNKNOWN';
 const response = typeof e?.responseCode === 'number' && e.responseCode >= 100 && e.responseCode <= 599 ? ' / SMTP ' + e.responseCode : '';
 return code + response;
}
