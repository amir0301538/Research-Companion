import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import helmet from 'helmet';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import type { Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';
import { Duplex } from 'node:stream';
import { ScholarMediaModule } from '../apps/api-gateway/src/scholar-media.module';
import { validateConfig } from '../libs/config/src';
import { scholarImageIdentity } from '../libs/contracts/src';
import { OracleCatalogRepository } from '../apps/academic-service/src/oracle-catalog.repository';
import { OracleService } from '../libs/database/src';

const id = 'Ab12Cd_-Ef34';
const route = '/api/v1/media/scholars/';
const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
const png = Buffer.from('89504e470d0a1a0a', 'hex');
const webp = Buffer.from('RIFF\0\0\0\0WEBP');
const actualImagesDirectory = process.env.RC_TEST_SCHOLAR_IMAGES_DIR;

// Exercise the Nest/Express HTTP adapter without depending on access to a TCP port.
function request(server: Server, path: string, origin?: string) {
  return new Promise<{ status: number; headers: Record<string, string>; body: Buffer }>((resolve, reject) => {
    const chunks: Buffer[] = [];
    const socket = Object.assign(new Duplex({
      read() {},
      write(chunk: Buffer, _encoding, done) {
        chunks.push(chunk);
        done();
      },
    }), { setTimeout() { return this; } });
    socket.once('error', reject);
    socket.once('finish', () => {
      const data = Buffer.concat(chunks);
      const end = data.indexOf('\r\n\r\n');
      const [statusLine, ...lines] = data.subarray(0, end).toString().split('\r\n');
      const headers = Object.fromEntries(lines.map(line => {
        const colon = line.indexOf(':');
        return [line.slice(0, colon).toLowerCase(), line.slice(colon + 1).trim()];
      }));
      resolve({ status: Number(statusLine.split(' ')[1]), headers, body: data.subarray(end + 4) });
      socket.destroy();
    });
    server.emit('connection', socket);
    socket.push(`GET ${path} HTTP/1.1\r\nHost: localhost\r\n${origin ? `Origin: ${origin}\r\n` : ''}Connection: close\r\n\r\n`);
  });
}

async function openMediaApp(directory: string) {
  const config = validateConfig({ SCHOLAR_PROFILE_IMAGES_DIR: directory }, 'gateway');
  const module = await Test.createTestingModule({ imports: [ScholarMediaModule] })
    .useMocker(token => token === ConfigService ? new ConfigService(config) : undefined)
    .compile();
  const app = module.createNestApplication();
  app.use(helmet());
  app.setGlobalPrefix('api/v1');
  app.enableCors({ origin: config.FRONTEND_ORIGINS as string[] });
  await app.init();
  return app;
}

describe('scholar media', () => {
  let root: string;
  let app: INestApplication;
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'rc scholar media '));
    app = await openMediaApp(join(root, 'profiles'));
  });

  it('finds a newly downloaded image after refreshing the file index', async () => {
    const directory = await mkdir(join(root, 'profiles'), { recursive: true }) as string;
    const server = app.getHttpServer();
    expect((await request(server, route + id)).status).toBe(404);
    await writeFile(join(directory, `${id}.jpg`), jpeg);
    const clock = jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 6_000);
    try {
      expect(await request(server, route + id)).toMatchObject({ status: 200, body: jpeg });
    } finally {
      clock.mockRestore();
    }
  });

  afterEach(async () => {
    await app.close();
    await rm(root, { recursive: true, force: true });
  });

  it('serves exact-case JPEG, PNG and WebP data with the expected type and cache headers', async () => {
    const directory = await mkdir(join(root, 'profiles'), { recursive: true }) as string;
    await Promise.all([
      writeFile(join(directory, `${id}.jpg`), jpeg),
      writeFile(join(directory, `${id}.png`), png),
      writeFile(join(directory, 'Alternate123.PNG'), png),
      writeFile(join(directory, 'SomeWebP1234.webp'), webp),
      writeFile(join(directory, 'Corrupt12345.jpg'), 'plain text'),
    ]);
    const server = app.getHttpServer();
    const result = await request(server, route + id);
    expect(result).toMatchObject({ status: 200, headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=300' } });
    expect(result.body).toEqual(jpeg);
    expect(await request(server, route + 'Alternate123')).toMatchObject({ status: 200, headers: { 'content-type': 'image/png' }, body: png });
    expect(await request(server, route + 'SomeWebP1234')).toMatchObject({ status: 200, headers: { 'content-type': 'image/webp' }, body: webp });
    for (const target of [id.toLowerCase(), 'Corrupt12345', 'Missing12345']) {
      expect(await request(server, route + target)).toMatchObject({ status: 404, headers: { 'cache-control': 'no-store' } });
    }
  });

  it('rejects invalid IDs and paths, and ignores directories masquerading as images', async () => {
    const directory = await mkdir(join(root, 'profiles'), { recursive: true }) as string;
    await mkdir(join(directory, `${id}.jpg`));
    const server = app.getHttpServer();
    expect((await request(server, route + id)).status).toBe(404);
    for (const input of ['%2e%2e%2fprivate.jpg', '%252e%252e%255cprivate.jpg', 'C:%5cprivate.jpg', 'secrets.csv', `${id}.jpg`]) {
      const result = await request(server, route + input);
      expect(result.status).toBe(400);
      expect(result.body.toString()).not.toContain(root);
    }
  });

  const supportsPortableSymlinks = process.platform !== 'win32';
  (supportsPortableSymlinks ? it : it.skip)('ignores a link to an image outside the directory', async () => {
    const directory = await mkdir(join(root, 'profiles'), { recursive: true }) as string;
    const outside = join(root, 'private.jpg');
    await writeFile(outside, jpeg);
    await symlink(outside, join(directory, `${id}.jpg`));
    expect((await request(app.getHttpServer(), route + id)).status).toBe(404);
  });

  it('serves a safe default with no directory and allows both frontend origins', async () => {
    const server = app.getHttpServer();
    expect((await request(server, route + id)).status).toBe(404);
    for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5173']) {
      const response = await request(server, route + 'default.svg', origin);
      expect(response).toMatchObject({ status: 200, headers: {
        'access-control-allow-origin': origin,
        'content-type': expect.stringMatching(/^image\/svg\+xml/),
        'content-security-policy': "default-src 'none'; sandbox",
      } });
      expect(response.body.toString()).toContain('Default scholar avatar');
    }
    expect((await request(server, route + 'default.svg', 'https://unlisted.example')).headers['access-control-allow-origin']).toBeUndefined();
  });

  it('uses the built-in placeholder when the supplied SVG contains active content', async () => {
    const directory = await mkdir(join(root, 'profiles'), { recursive: true }) as string;
    await writeFile(join(directory, 'default-scholar.svg'), '<svg><script>unsafe</script></svg>');
    const response = await request(app.getHttpServer(), route + 'default.svg');
    expect(response.status).toBe(200);
    expect(response.body.toString()).toContain('Default scholar avatar');
    expect(response.body.toString()).not.toContain('script');
  });
});

(actualImagesDirectory ? it : it.skip)('serves the original local JPG and default SVG byte for byte', async () => {
  const app = await openMediaApp(actualImagesDirectory!);
  try {
    const liveId = 'ePtc8qbpdVQC';
    for (const [suffix, file, contentType] of [
      [liveId, `${liveId}.jpg`, /^image\/jpeg$/],
      ['default.svg', 'default-scholar.svg', /^image\/svg\+xml/],
    ] as const) {
      expect(await request(app.getHttpServer(), route + suffix)).toMatchObject({
        status: 200, headers: { 'content-type': expect.stringMatching(contentType) },
        body: await readFile(join(actualImagesDirectory!, file)),
      });
    }
  } finally {
    await app.close();
  }
});

describe('scholar image identity', () => {
  it('maps only a valid Google Scholar ID from the Oracle catalog row', async () => {
    const query = jest.fn()
      .mockResolvedValueOnce([{ TOTAL: 2 }])
      .mockResolvedValueOnce([
        { ID: '1', NAME: 'Available', GOOGLE_SCHOLAR_ID: id, PROFILE_IMAGE_URL: 'https://example.test/photo' },
        { ID: '2', NAME: 'Missing', GOOGLE_SCHOLAR_ID: null },
      ])
      .mockResolvedValueOnce([]);
    const catalog = new OracleCatalogRepository({ query } as unknown as OracleService);
    const results = await catalog.list({ type: 'researchers' });
    expect(query.mock.calls[1][0]).toContain('s.GOOGLE_SCHOLAR_ID');
    expect(results.data[0]).toMatchObject({ id: '1', googleScholarId: id });
    expect(results.data[0]).not.toHaveProperty('profileImageUrl');
    expect(results.data[1]).toMatchObject({ id: '2', googleScholarId: null });
    expect(scholarImageIdentity(undefined)).toEqual({ googleScholarId: null });
  });
});
