import { BadRequestException, Controller, Get, Header, Injectable, Module, NotFoundException, Param, Res, StreamableFile } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { isGoogleScholarId } from '@app/contracts';
import type { Response } from 'express';
import { Buffer } from 'node:buffer';
import { lstat, open, readdir, readFile, realpath } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const imageTypes = new Map([
  ['.jpg', 'image/jpeg'], ['.jpeg', 'image/jpeg'], ['.png', 'image/png'], ['.webp', 'image/webp'],
]);
const defaultAvatar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Default scholar avatar">
  <rect width="128" height="128" rx="64" fill="#e5e7eb"/>
  <circle cx="64" cy="46" r="22" fill="#9ca3af"/>
  <path d="M25 111c0-23 17-38 39-38s39 15 39 38" fill="#9ca3af"/>
</svg>`;

function matchesImageHeader(bytes: Buffer, type: string) {
  if (type === 'image/jpeg') return bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
}

@Injectable()
class ScholarMedia {
  private readonly directory?: string;
  private snapshot?: { expires: number; result: Promise<{ root: string; names: Map<string, string[]> } | null> };

  constructor(config: ConfigService) {
    const path = config.get<string>('SCHOLAR_PROFILE_IMAGES_DIR');
    if (path) this.directory = resolve(path);
  }

  private async scan() {
    const candidates = [this.directory, resolve(process.cwd(), '../frontend/public/uploads/scholars')].filter((p):p is string=>Boolean(p));
    for(const candidate of candidates) {
    try {
      const root = await realpath(candidate);
      const entries = await readdir(root, { withFileTypes: true });
      const names = new Map<string, string[]>();
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const suffix = extname(entry.name);
        const id = entry.name.slice(0, entry.name.length - suffix.length);
        if (!imageTypes.has(suffix.toLowerCase()) || !isGoogleScholarId(id)) continue;
        const files = names.get(id) ?? [];
        files.push(entry.name);
        names.set(id, files);
      }
      const priority = [...imageTypes.keys()];
      const rank = (filename: string) => priority.indexOf(extname(filename).toLowerCase());
      for (const files of names.values()) {
        files.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : Number(a > b)));
      }
      return { root, names };
    } catch {
      // Try the bundled profile images when the old scraper directory is unavailable.
    }
    }
    return null;
  }

  private index() {
    const now = Date.now();
    if (!this.snapshot || now >= this.snapshot.expires) {
      this.snapshot = { expires: now + 5_000, result: this.scan() };
    }
    return this.snapshot.result;
  }

  private async regularFile(root: string, name: string) {
    const path = join(root, name);
    const before = await lstat(path);
    if (!before.isFile() || await realpath(path) !== path) return null;
    const file = await open(path, 'r');
    try {
      const info = await file.stat();
      if (info.isFile() && info.dev === before.dev && info.ino === before.ino) return { file, info };
    } catch {
      await file.close();
      return null;
    }
    await file.close();
    return null;
  }

  async photo(id: string) {
    const index = await this.index();
    if (!index) return null;
    for (const name of index.names.get(id) ?? []) {
      const type = imageTypes.get(extname(name).toLowerCase())!;
      const entry = await this.regularFile(index.root, name).catch(() => null);
      if (!entry) continue;
      const { file, info } = entry;
      try {
        const header = Buffer.alloc(12);
        const { bytesRead } = await file.read(header, 0, header.length, 0);
        if (matchesImageHeader(header.subarray(0, bytesRead), type)) {
          return new StreamableFile(file.createReadStream({ start: 0 }), { type, length: info.size })
            .setErrorHandler((_error, response) => {
              if (response.destroyed) return;
              if (!response.headersSent) response.statusCode = 404;
              response.end();
            });
        }
      } catch {
        // An unreadable candidate is treated as missing.
      }
      await file.close();
    }
    return null;
  }

  async placeholder() {
    const index = await this.index();
    if (index) {
      const entry = await this.regularFile(index.root, 'default-scholar.svg').catch(() => null);
      if (entry) {
        try {
          if (entry.info.size <= 1024) {
            const source = await readFile(entry.file, 'utf8');
            if (source.replaceAll('\r\n', '\n').trim() === defaultAvatar) return source;
          }
        } catch {
          // Use the built-in equivalent if the configured file cannot be read.
        } finally {
          await entry.file.close();
        }
      }
    }
    return defaultAvatar;
  }
}

@Controller('media/scholars')
class ScholarMediaController {
  constructor(private readonly media: ScholarMedia) {}

  @Get('default.svg')
  @Header('Cache-Control', 'public, max-age=3600')
  @Header('Content-Type', 'image/svg+xml')
  @Header('Content-Security-Policy', "default-src 'none'; sandbox")
  placeholder() {
    return this.media.placeholder();
  }

  @Get(':googleScholarId')
  async photo(@Param('googleScholarId') id: string, @Res({ passthrough: true }) response: Response) {
    response.setHeader('Cache-Control', 'no-store');
    if (!isGoogleScholarId(id)) throw new BadRequestException('Invalid Google Scholar ID');
    const photo = await this.media.photo(id);
    if (!photo) throw new NotFoundException('Scholar image unavailable');
    response.setHeader('Cache-Control', 'public, max-age=300');
    return photo;
  }
}

@Module({ controllers: [ScholarMediaController], providers: [ScholarMedia] })
export class ScholarMediaModule {}
