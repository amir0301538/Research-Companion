import { readFileSync } from 'node:fs';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CLASSIFICATION_SOURCE, ClassificationSnapshot } from '@app/contracts';
import { OracleService } from '@app/database';
import { ClassificationController } from '../apps/academic-service/src/classification.controller';
import { ClassificationRepository } from '../apps/academic-service/src/classification.repository';
import { reconcile } from '../apps/academic-service/src/classification-preflight';
import { autoPolicyDigest, contentDigest, hash, selectPending } from '../apps/academic-service/src/classification-registry';
import { ClassificationService } from '../apps/academic-service/src/classification.service';
import { OracleRecommendationRepository } from '../apps/recommendation-service/src/oracle-recommendation.repository';

const publications = [
  { id: '1', title: 'Fixture publication', abstract: null, description: null, areaId: null },
  { id: '2', title: 'Existing publication', abstract: null, description: null, areaId: '23' },
];
const areas = [{ id: '23', name: 'Internet of Things', category: null, description: null }];
const counts = { total: 2, classified: 1, unclassified: 1, areas: 1, eligibleScholars: 0, associatedScholars: 0 };
const snapshot: ClassificationSnapshot = {
 source: CLASSIFICATION_SOURCE, // Local protocol fixture.
 publications, areas,
 preflight: reconcile(counts, publications, areas, '2026-12-04T00:00:00.000Z'),
};
const policyDigest = hash(readFileSync('../nlp/computing-policy.json'));
const preview = {
 summary: { source: CLASSIFICATION_SOURCE, scope: 'COMPUTING', mode: 'full', policyDigest, taxonomyVersion: snapshot.preflight.taxonomyDigest,
  approvedAreaIds: ['23'], processedPublications: 2, proposedUpdates: 1, reviewRequired: 0, candidatesPerPublication: 1, validPublications: 2,
  preflight: { ...snapshot.preflight, usableTexts: 2, unusableTexts: 0 } },
 topics: [{ topicId: 0, label: 'Protocol fixture' }],
 results: snapshot.publications.map(row => ({
  publicationId: row.id, publicationTitle: row.title, previousResearchAreaId: row.areaId, assignedResearchAreaId: '23',
  assignmentMethod: 'topic-aware', discoveredTopicId: 0, reviewRequired: false, outcome: 'CLASSIFIED', domain: 'IN_DOMAIN', finalSimilarityScore: 0.68,
 })),
};

describe('publication classification (local fixture; no Oracle or NLP inference)', () => {
 let root: string;
 let service: ClassificationService;
 let config: ConfigService;
 const repository = { snapshot: jest.fn(), counts: jest.fn(), savedComputing: jest.fn(), apply: jest.fn(), isAdmin: jest.fn() };

 beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'rc-classification-test-'));
  const worker = join(root, 'controlled-worker.cjs');
  await writeFile(worker, `
   const { writeFileSync, readFileSync } = require('node:fs');
   const { join } = require('node:path');
   const result = JSON.parse(${JSON.stringify(JSON.stringify(preview))});
   const job = JSON.parse(readFileSync(process.argv[9], 'utf8'));
   const input = JSON.parse(readFileSync(process.argv[3], 'utf8'));
   Object.assign(result.summary.preflight, input.preflight);
   result.summary.taxonomyVersion = input.preflight.taxonomyDigest;
   if (job.ids) {
    const snapshot = JSON.parse(readFileSync(process.argv[3], 'utf8'));
    const rows = snapshot.publications.filter(row => job.ids.includes(row.id));
    result.results = rows.map(row => ({ ...result.results[0], publicationId: row.id, publicationTitle: row.title, previousResearchAreaId: row.areaId }));
    Object.assign(result.summary, { mode: 'incremental', preflight: snapshot.preflight, processedPublications: rows.length, validPublications: rows.length, proposedUpdates: rows.length });
   }
   writeFileSync(join(process.argv[5], 'classification-cs-preview.json'), JSON.stringify(result));
   writeFileSync(join(process.argv[5], 'classification-cs-preview.csv'), 'publicationId,assignedResearchAreaId\\n1,4\\n2,4\\n');
   for (const name of ['out-of-domain-publications.csv', 'review-required-publications.csv', 'computing-research-area-audit.csv']) writeFileSync(join(process.argv[5], name), 'publicationId');
   writeFileSync(join(process.argv[5], 'computing-model.json'), '{}');
  `);
  config = new ConfigService({
   CLASSIFICATION_RUNS_DIR: join(root, 'runs'), CLASSIFICATION_SCRIPT: worker, CLASSIFICATION_PYTHON: process.execPath,
   DATA_MODE: 'oracle', ORACLE_WRITES_ENABLED: 'true', JWT_SECRET: 'test-only-session-secret-with-32-chars',
  });
  repository.snapshot.mockResolvedValue(snapshot);
  repository.counts.mockResolvedValue(counts);
  repository.savedComputing.mockResolvedValue(1);
  repository.isAdmin.mockResolvedValue(true);
  repository.apply.mockImplementation(async (_corpus, rows: { id: string }[], backup) => {
   await backup(snapshot.publications.filter(publication => rows.some(row => row.id === publication.id)));
   return rows.length;
  });
  service = new ClassificationService(config, repository as unknown as ClassificationRepository);
 });

 afterEach(async () => { jest.clearAllMocks(); await rm(root, { recursive: true, force: true }); });

 async function finish(id: string) {
  for (let attempt = 0; attempt < 100; attempt++) {
   const current = await service.get(id);
   // A completed preview can still be recording its incremental registry entry.
   if (!['QUEUED', 'RUNNING', 'APPLYING'].includes(current.status) && (await service.status()).activeRunId !== id) return current;
   await new Promise(resolve => setTimeout(resolve, 25));
  }
  throw new Error('Controlled worker did not finish');
 }

 it('runs a background preview, prevents concurrent starts, paginates, filters and exports', async () => {
  const { id } = await service.start();
  await expect(service.start()).rejects.toThrow('already active');
  await expect(service.status()).resolves.toMatchObject({ total: 2 });
  const run = await finish(id);
  expect(run).toMatchObject({ status: 'COMPLETED', error: undefined });
  const job = JSON.parse(await readFile(join(root, 'runs', id, 'job.json'), 'utf8'));
  expect(job).toMatchObject({ experimentMode: 'shadow', experimentVersion: 'v1' });
  expect(run.applyAllowed).toBe(false);
  await expect(service.results(id, { limit: 1, page: 2 })).resolves.toMatchObject({ total: 2, data: [expect.objectContaining({ publicationId: '2' })] });
  await expect(service.results(id, { q: 'fixture', area: '23', topic: 0, outcome: 'CLASSIFIED', review: false })).resolves.toMatchObject({ total: 1 });
  await expect(service.topics(id)).resolves.toEqual(preview.topics);
  await expect(service.export(id)).resolves.toEqual(preview);
  await expect(service.exportCsv(id)).resolves.toContain('publicationId,assignedResearchAreaId');
  expect(repository.apply).not.toHaveBeenCalled();
  const restarted = new ClassificationService(config, repository as unknown as ClassificationRepository);
  await expect(restarted.processPending('startup')).resolves.toMatchObject({ skipped: true, reason: 'UP_TO_DATE' });
 });

 it('protects writes by exact review digest, detects tampering and preserves existing assignments', async () => {
  const { id } = await service.start();
  const run = await finish(id);
  expect(run).toMatchObject({ status: 'COMPLETED', error: undefined });
  await expect(service.apply(id, run.digest!)).rejects.toThrow('independently authorized');
  config.set('CLASSIFICATION_WRITES_ENABLED', 'true');
  config.set('CLASSIFICATION_APPROVED_PREVIEW_SHA256', run.digest);
  const file = join(root, 'runs', id, 'classification-cs-preview.json');
  const original = await readFile(file, 'utf8');
  await writeFile(file, `${original} `);
  await expect(service.apply(id, run.digest!)).rejects.toThrow('changed after generation');
  expect(repository.apply).not.toHaveBeenCalled();
  await writeFile(file, original);
  await expect(service.apply(id, run.digest!)).resolves.toMatchObject({ status: 'APPLIED', applied: 1 });
  expect(repository.apply).toHaveBeenCalledWith(snapshot, [{ id: '1', areaId: '23' }], expect.any(Function));
 });

 it('queues one read-only preview for an additive taxonomy in shadow mode', async () => {
  const first = await service.start();
  expect((await finish(first.id)).status).toBe('COMPLETED');
  const expanded = [...areas, { ...areas[0], id: '41', name: 'Fixture new area' }];
  repository.snapshot.mockResolvedValue({ ...snapshot, areas: expanded,
   preflight: reconcile({ ...counts, areas: expanded.length }, publications, expanded, snapshot.preflight.extractedAt) });
  config.set('CLASSIFICATION_INFERENCE_MODE', 'legacy');
  await expect(service.processPending('import')).resolves.toMatchObject({ reason: 'FULL_PREVIEW_REQUIRED' });
  config.set('CLASSIFICATION_INFERENCE_MODE', 'shadow');
  const next = await service.processPending('import');
  if (!('id' in next)) throw Error('Additive taxonomy did not queue');
  expect((await finish(next.id)).status).toBe('COMPLETED');
  await expect(service.processPending('poll')).resolves.toMatchObject({ reason: 'UP_TO_DATE' });
  expect(repository.apply).not.toHaveBeenCalled();
 });

 it('rejects a scholar and nonexistent run, even when calling the TCP controller directly', async () => {
  const jwt = new JwtService();
  const router = new ClassificationController(config, jwt, repository as unknown as ClassificationRepository, service);
  const secret = config.getOrThrow<string>('JWT_SECRET');
  await expect(router.dispatch({ operation: 'status', authorization: '' })).rejects.toThrow('session required');
  const scholar = jwt.sign({ sub: 'scholar:1', role: 'USER' }, { secret });
  await expect(router.dispatch({ operation: 'start', authorization: `Bearer ${scholar}` })).rejects.toThrow('Administrator access required');
  const admin = jwt.sign({ sub: 'admin:1', role: 'ADMIN' }, { secret });
  await expect(router.dispatch({ operation: 'status', authorization: `Bearer ${admin}` })).resolves.toMatchObject({ total: 2 });
  await expect(router.dispatch({ operation: 'get', authorization: `Bearer ${admin}`, id: '../private' })).rejects.toThrow('Invalid classification run');
 });

 it('processes an import incrementally and only persists under the exact automatic policy', async () => {
  const full = await service.start();
  expect((await finish(full.id)).status).toBe('COMPLETED');
  const incoming = [...publications, { ...publications[0], id: '3', title: 'New computing publication' }];
  const live = { ...snapshot, publications: incoming, preflight: reconcile({ ...counts, total: 3, unclassified: 2 }, incoming, areas, snapshot.preflight.extractedAt) };
  repository.snapshot.mockResolvedValue(live);
  config.set('CLASSIFICATION_AUTO_APPLY_ENABLED', 'true');
  config.set('CLASSIFICATION_AUTO_APPROVED_POLICY_SHA256', 'unapproved');
  const imported = await service.processPending('import');
  if (!('id' in imported)) throw Error('Import did not queue');
  expect((await finish(imported.id)).status).toBe('COMPLETED');
  expect(repository.apply).not.toHaveBeenCalled();
  for (let i = 0; i < 40 && (await service.status()).activeRunId; i++) await new Promise(resolve => setTimeout(resolve, 25));
  config.set('CLASSIFICATION_AUTO_APPROVED_POLICY_SHA256', autoPolicyDigest(policyDigest, live.preflight.taxonomyDigest));
  const resumed = await service.processPending('startup');
  if (!('id' in resumed)) throw Error('Authorized pending run did not queue');
  for (let i = 0; i < 100 && (await service.get(resumed.id)).status !== 'APPLIED'; i++) await new Promise(resolve => setTimeout(resolve, 25));
  expect((await service.get(resumed.id)).status).toBe('APPLIED');
  expect(repository.apply).toHaveBeenCalledTimes(1);
  expect(repository.apply).toHaveBeenCalledWith(live, [{ id: '3', areaId: '23' }], expect.any(Function));
 });
});

it('rejects truncated and duplicate Oracle snapshots before running the worker', () => {
 expect(() => reconcile(counts, publications.slice(0, 1), areas, snapshot.preflight.extractedAt)).toThrow('publication preflight failed');
 expect(() => reconcile(counts, [publications[0], publications[0]], areas, snapshot.preflight.extractedAt)).toThrow('publication preflight failed');
});

it('publication recommendations use assigned canonical IDs without classification scores', async () => {
 const query = jest.fn().mockResolvedValueOnce([{ ID: '23', NAME: 'Internet of Things' }])
  .mockResolvedValueOnce([{ TOTAL: 1 }]).mockResolvedValueOnce([{ ID: '1', NAME: 'Fixture publication' }]);
 const service = new OracleRecommendationRepository({ query } as unknown as OracleService);
 const result = await service.list({ type: 'publications', researchAreaId: '23' });
 expect(query.mock.calls[2][0]).toContain('p.RESEARCH_AREA_ID = TO_NUMBER(:area)');
 expect(result.data[0].entity).toMatchObject({ id: '1', areaId: '23', areaName: 'Internet of Things' });
 expect(result.data[0].entity).not.toHaveProperty('finalSimilarityScore');
});

it('skips settled and saved publications, and handles changed inputs and bounded recovery', () => {
 const version = autoPolicyDigest(policyDigest, snapshot.preflight.taxonomyDigest);
 const first = publications[0];
 const processed = { contentDigest: contentDigest(first), version, outcome: 'OUT_OF_DOMAIN' as const, timestamp: '2026-12-04' };
 expect(selectPending(publications, { '1': processed }, version, false)).toEqual([]);
 const changed = { ...first, title: 'Changed text' };
 expect(selectPending([changed, publications[1]], { '1': processed }, version, false)).toEqual([changed]);
 const failed = { ...processed, outcome: 'PROCESSING_FAILED' as const, attempts: 3, retryAt: 100 };
 expect(selectPending(publications, { '1': failed }, version, false, false, 200)).toEqual([]);
 expect(selectPending(publications, { '1': failed }, version, false, true, 200)).toEqual([first]);
 const ready = { ...processed, outcome: 'UNPROCESSED' as const, mode: 'incremental' as const, proposed: true };
 expect(selectPending(publications, { '1': ready }, version, false)).toEqual([]);
 expect(selectPending(publications, { '1': ready }, version, true)).toEqual([first]);
});

it('reconsiders old review and exclusion outcomes exactly once under a changed policy', () => {
 const version = autoPolicyDigest(policyDigest, snapshot.preflight.taxonomyDigest);
 const previous = autoPolicyDigest('old-policy', snapshot.preflight.taxonomyDigest);
 const pending = [publications[0], { ...publications[0], id: '3' }];
 const rows = [...pending, publications[1]];
 const registry = {
  '1': { contentDigest: contentDigest(pending[0]), version: previous, outcome: 'OUT_OF_DOMAIN' as const, timestamp: '2026-12-04' },
  '3': { contentDigest: contentDigest(pending[1]), version: previous, outcome: 'REVIEW_REQUIRED' as const, timestamp: '2026-12-04' },
 };
 expect(selectPending(rows, registry, version, false)).toEqual(pending);
 registry['1'].version = version;
 registry['3'].version = version;
 expect(selectPending(rows, registry, version, false)).toEqual([]);
});
