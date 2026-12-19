import { Injectable, Logger, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RpcException } from '@nestjs/microservices';
import { CLASSIFICATION_MODEL, CLASSIFICATION_SOURCE, ClassificationPreflight, ClassificationSnapshot } from '@app/contracts';
import { ChildProcess, execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { access, mkdir, readFile, readdir, rename, stat, unlink, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { ClassificationRepository } from './classification.repository';
import { classificationError, classificationId } from './classification-preflight';
import { autoPolicyDigest, contentDigest, hash, ProcessingOutcome, Registry, RegistryEntry, selectPending } from './classification-registry';

type RunStatus = 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'INTERRUPTED' | 'APPLYING' | 'APPLIED';
type Run = { id: string; status: RunStatus; createdAt: string; pid: number; digest?: string; inputDigest?: string; csvDigest?: string;
 preflight?: ClassificationPreflight; summary?: Record<string, unknown>; error?: string; applied?: number;
 mode?: 'full' | 'incremental'; trigger?: 'admin' | 'startup' | 'import' | 'poll' | 'retry'; targetIds?: string[]; modelRunId?: string; extraDigests?: Record<string, string> };
type Result = { publicationId: string; publicationTitle: string | null; previousResearchAreaId: string | null; assignedResearchAreaId: string | null; discoveredTopicId?: number; finalSimilarityScore?: number; assignmentMethod: string; reviewRequired: boolean;
 domain?: 'IN_DOMAIN' | 'OUT_OF_DOMAIN' | 'UNCERTAIN'; outcome?: ProcessingOutcome; reviewReason?: string };
type Preview = { summary: Record<string, unknown>; results: Result[]; topics: unknown[] };
export type ClassificationFilters = { page?: number; limit?: number; q?: string; area?: string; topic?: number; review?: boolean; method?: string; minScore?: number; sort?: 'similarity' | 'title'; outcome?: ProcessingOutcome; domain?: Result['domain'] };
const runId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const previewFile = 'classification-cs-preview.json';
const csvFile = 'classification-cs-preview.csv';
const extraFiles = { outside: 'out-of-domain-publications.csv', review: 'review-required-publications.csv', taxonomy: 'computing-research-area-audit.csv' } as const;
const atomicJson = async (path: string, data: unknown) => {
 const temporary = `${path}.${randomUUID()}.tmp`;
 await writeFile(temporary, JSON.stringify(data), { flag: 'wx' });
 try {
  for (let attempt = 0; ; attempt++) {
   try { await rename(temporary, path); return; }
   catch (error) {
    // Windows may briefly deny replacement while another request holds a read handle.
    const code = (error as NodeJS.ErrnoException).code ?? '';
    if (attempt === 4 || !['EACCES', 'EPERM', 'EBUSY'].includes(code)) throw error;
    await setTimeout(20 * (attempt + 1));
   }
  }
 } finally { await unlink(temporary).catch(() => undefined); }
};

@Injectable()
export class ClassificationService implements OnApplicationBootstrap, OnApplicationShutdown {
 private active?: string;
 private phase?: string;
 private timer?: NodeJS.Timeout;
 private worker?: ChildProcess;
 private scanning = false;
 private stopping = false;
 private automationState = 'WAITING_FOR_STARTUP';
 private importMarker = '';
 private lastScan = 0;
 private readonly log = new Logger(ClassificationService.name);

 constructor(private readonly config: ConfigService, private readonly repository: ClassificationRepository) {}

 private get root() { return resolve(this.config.get<string>('CLASSIFICATION_RUNS_DIR') || '.classification-runs'); }
 private get model() { return this.config.get<string>('CLASSIFICATION_MODEL') || CLASSIFICATION_MODEL; }
 private get policyPath() { return resolve('../nlp/computing-policy.json'); }
 private get automatic() { return this.config.get('CLASSIFICATION_AUTO_ENABLED') !== 'false'; }
 private path(id: string) {
  if (!runId.test(id)) throw classificationError('BAD_REQUEST', 'Invalid classification run identifier');
  return join(this.root, id);
 }

 private async save(run: Run) { await atomicJson(join(this.path(run.id), 'run.json'), run); }
 private async policy() {
  const bytes = await readFile(this.policyPath);
  const value = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, '')) as {version:string; modelRevision:string; areas:{id:string;name:string;category:string | null;scope:string;review:string}[]};
  return { ...value, digest: hash(bytes) };
 }
 private async registry(): Promise<Registry> {
  return readFile(join(this.root, 'computing-registry.json'), 'utf8').then(data => JSON.parse(data) as Registry)
   .catch(error => { if (error.code === 'ENOENT') return {}; throw error; });
 }
 private async paused() {
  return readFile(join(this.root, 'automation-paused.json'), 'utf8').then(text => JSON.parse(text) === true)
   .catch(error => { if (error.code === 'ENOENT') return false; throw error; });
 }
 private autoWrite(policyDigest: string, taxonomyDigest: string) {
  return this.automatic && this.config.get('DATA_MODE') === 'oracle' && this.config.get('ORACLE_WRITES_ENABLED') === 'true'
   && this.config.get('CLASSIFICATION_AUTO_APPLY_ENABLED') === 'true'
   && this.config.get('CLASSIFICATION_AUTO_APPROVED_POLICY_SHA256') === autoPolicyDigest(policyDigest, taxonomyDigest);
 }

 onApplicationBootstrap() {
  if (this.config.get('DATA_MODE') !== 'oracle' || !this.automatic) { this.automationState = 'DISABLED'; return; }
  this.timer = setInterval(() => void this.tick(), 10_000);
  this.timer.unref();
 }

 onApplicationShutdown() {
  this.stopping = true;
  clearInterval(this.timer);
  this.worker?.kill();
 }

 private async tick() {
  if (this.stopping || this.active || this.scanning) return;
  try {
   if (await this.paused()) { this.automationState = 'PAUSED'; return; }
   const marker = await stat(resolve('../../RC_Python_Importer/.nlp-import-committed.json')).catch(error => {
    if (error.code === 'ENOENT') return null; throw error;
   });
   const identity = marker ? [marker.mtimeMs, marker.size, marker.ino].join(':') : '';
   const first = !this.lastScan;
   if (!first && identity === this.importMarker && Date.now() - this.lastScan < 60_000) return;
   const trigger = first ? 'startup' : identity !== this.importMarker ? 'import' : 'poll';
   this.lastScan = Date.now();
   const result = await this.processPending(trigger);
   this.importMarker = identity;
   if ('skipped' in result) this.automationState = result.reason;
  } catch {
   this.automationState = 'RETRYING_ORACLE_OR_WORKER';
   this.log.warn('Computing classification check failed; the application remains available.');
  }
 }

 async setPaused(paused: boolean) {
  await mkdir(this.root, { recursive: true });
  await atomicJson(join(this.root, 'automation-paused.json'), paused);
  this.automationState = paused ? 'PAUSED' : 'WAITING_FOR_SCAN';
  this.lastScan = 0;
  return { paused };
 }

 private async read(id: string): Promise<Run> {
  const path = this.path(id);
  let run: Run;
  try { run = JSON.parse(await readFile(join(path, 'run.json'), 'utf8')) as Run; }
  catch { throw classificationError('NOT_FOUND', 'Classification run not found'); }
  if (run.status === 'COMPLETED' && run.summary?.source !== CLASSIFICATION_SOURCE) {
   return { ...run, status: 'INTERRUPTED', digest: undefined, error: 'This preview predates the verified Oracle corpus protocol.' };
  }
  if (['RUNNING', 'QUEUED', 'APPLYING'].includes(run.status) && this.active !== id) {
   // An interrupted apply can have committed before its filesystem status was saved.
   return { ...run, status: 'INTERRUPTED', error: run.status === 'APPLYING'
    ? 'Apply was interrupted. Compare the backup and Oracle assignments before proceeding.'
    : 'Preview was interrupted and cannot be applied.' };
  }
  return run;
 }

 private canApply(run: Run) {
  return run.status === 'COMPLETED' && (run.summary?.proposedUpdates as number) > 0
   && this.config.get('DATA_MODE') === 'oracle' && this.config.get('ORACLE_WRITES_ENABLED') === 'true'
   && run.summary?.scope === 'COMPUTING' && this.config.get('CLASSIFICATION_WRITES_ENABLED') === 'true'
   && Boolean(run.digest) && this.config.get('CLASSIFICATION_APPROVED_PREVIEW_SHA256') === run.digest;
 }

 private publicRun(run: Run) {
  const { id, status, createdAt, digest, summary, error, applied, preflight } = run;
  return { id, status, createdAt, digest, summary, error, applied, preflight, source: CLASSIFICATION_SOURCE, mode: run.mode,
   trigger: run.trigger, historical: Boolean(summary && summary.scope !== 'COMPUTING'),
   stage: this.active === id ? this.phase : undefined, applyAllowed: this.canApply(run) };
 }

 private async listRuns() {
  const folders = await readdir(this.root, { withFileTypes: true }).catch(error => {
   if (error.code === 'ENOENT') return [];
   throw error;
  });
  return (await Promise.all(folders.filter(folder => folder.isDirectory() && runId.test(folder.name))
   .map(folder => this.read(folder.name).catch(() => null))))
   .filter((run): run is Run => run !== null).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
 }

 async status() {
  const [counts, runs, registry, policy, paused] = await Promise.all([this.repository.counts(), this.listRuns(), this.registry(), this.policy(), this.paused()]);
  const completed = runs.find(run => ['COMPLETED', 'APPLIED'].includes(run.status) && run.summary?.scope === 'COMPUTING');
  const corpusRun = runs.find(run => ['COMPLETED', 'APPLIED'].includes(run.status) && run.summary?.scope === 'COMPUTING' && run.summary.mode === 'full');
  const scopeKey = completed?.summary?.taxonomyVersion as string | undefined;
  const version = scopeKey ? autoPolicyDigest(policy.digest, scopeKey) : undefined;
  const currentEntries = Object.values(registry).filter(entry => entry.version === version);
  const scopedIds = Array.isArray(corpusRun?.summary?.approvedAreaIds) ? corpusRun.summary.approvedAreaIds as string[]
   : policy.areas.filter(row => row.scope === 'COMPUTING').map(row => row.id);
  const classifiedComputing = await this.repository.savedComputing(scopedIds);
  const outside = currentEntries.filter(entry => entry.outcome === 'OUT_OF_DOMAIN').length;
  const review = currentEntries.filter(entry => entry.outcome === 'REVIEW_REQUIRED').length;
  const failed = currentEntries.filter(entry => entry.outcome === 'PROCESSING_FAILED').length;
  return { ...counts, source: CLASSIFICATION_SOURCE, model: this.model, method: 'BERTopic / semantic assignment', activeRunId: this.active,
   candidates: corpusRun?.summary?.candidatesPerPublication ?? policy.areas.filter(row => row.scope === 'COMPUTING').length,
   classifiedComputing, knownComputing: Math.max(classifiedComputing, currentEntries.filter(entry => entry.domain === 'IN_DOMAIN').length),
   processing: { outside, review, failed, pending: Math.max(0, counts.unclassified - outside - review - failed) },
   automatic: { enabled: this.automatic, paused, state: this.automationState, writeAuthorized: Boolean(scopeKey && this.autoWrite(policy.digest, scopeKey)),
    policyDigest: version, lastScanAt: this.lastScan ? new Date(this.lastScan).toISOString() : null },
   latest: runs[0] && this.publicRun(runs[0]), lastCompleted: completed?.summary?.processedAt ?? null,
   runs: runs.slice(0, 20).map(run => this.publicRun(run)) };
 }

 async get(id: string) { return this.publicRun(await this.read(id)); }

 async start() { return this.queue('full', 'admin'); }

 async processPending(trigger: Run['trigger'] = 'admin') {
  if (this.scanning || this.active) return { skipped: true, reason: 'ALREADY_ACTIVE' };
  this.scanning = true;
  try {
   const [snapshot, policy, runs, registry] = await Promise.all([this.repository.snapshot(), this.policy(), this.listRuns(), this.registry()]);
   const taxonomy = snapshot.preflight.taxonomyDigest;
   const version = autoPolicyDigest(policy.digest, taxonomy);
   const compatible = runs.find(run => ['COMPLETED', 'APPLIED'].includes(run.status) && run.summary?.scope === 'COMPUTING'
    && run.summary.mode === 'full' && run.summary.policyDigest === policy.digest && run.summary.taxonomyVersion === taxonomy);
   if (!compatible) {
    const needsReview = runs.some(run => run.summary?.scope === 'COMPUTING' && run.summary.mode === 'full');
    const bootstrapFailures = runs.filter(run => run.mode === 'full' && run.trigger !== 'admin' && ['FAILED', 'INTERRUPTED'].includes(run.status));
    if (needsReview) {
     // A strictly additive taxonomy can receive a fresh read-only topic preview.
     // Renames, removals and policy changes still need the existing review workflow.
     const mode = this.config.get<string>('CLASSIFICATION_INFERENCE_MODE') || 'shadow';
     const previous = runs.find(run => ['COMPLETED', 'APPLIED'].includes(run.status)
      && run.summary?.mode === 'full' && run.summary.policyDigest === policy.digest);
     if (previous && ['shadow', 'supervised', 'hybrid'].includes(mode)
      && bootstrapFailures.filter(run => run.preflight?.taxonomyDigest === taxonomy).length < 3) {
      const prior = (await this.artifact(previous.id, previous)).snapshot.areas;
      const byId = new Map(snapshot.areas.map(area => [area.id, area]));
      if (snapshot.areas.length > prior.length && prior.every(area => {
       const current = byId.get(area.id);
       return current && current.name === area.name && current.category === area.category && current.description === area.description;
      })) return this.queue('full', trigger, snapshot);
     }
     return { skipped: true, reason: 'FULL_PREVIEW_REQUIRED' };
    }
    if (bootstrapFailures.length >= 3) return { skipped: true, reason: 'BOOTSTRAP_RETRY_LIMIT' };
    return this.queue('full', trigger, snapshot);
   }
   await access(join(this.path(compatible.id), 'computing-model.json'));
   if (!Object.values(registry).some(entry => entry.version === version)) {
    const baseline = await this.artifact(compatible.id, compatible);
    await this.record(baseline.snapshot, baseline.preview, compatible, 0);
    Object.assign(registry, await this.registry());
   }
   const pending = selectPending(snapshot.publications, registry, version, this.autoWrite(policy.digest, taxonomy), trigger === 'retry');
   if (!pending.length) return { skipped: true, reason: 'UP_TO_DATE' };
   return this.queue('incremental', trigger, snapshot, pending.slice(0, 256).map(row => row.id), compatible.id);
  } finally { this.scanning = false; }
 }

 private async queue(mode: 'full' | 'incremental', trigger: Run['trigger'], snapshot?: ClassificationSnapshot, targetIds?: string[], modelRunId?: string) {
  if (this.active) throw classificationError('CLASSIFICATION_CONFLICT', 'A classification job is already active');
  if (this.config.get('DATA_MODE') !== 'oracle') throw classificationError('UNAVAILABLE', 'Oracle mode is required for server previews');
  const id = randomUUID();
  const run: Run = { id, status: 'QUEUED', createdAt: new Date().toISOString(), pid: process.pid, mode, trigger, targetIds, modelRunId };
  this.active = id;
  try {
   await mkdir(this.path(id), { recursive: true });
   await this.save(run);
  } catch (error) { this.active = undefined; throw error; }
  this.automationState = 'PROCESSING';
  void this.execute(run, snapshot);
  return this.publicRun(run);
 }

 private async execute(run: Run, initial?: ClassificationSnapshot) {
  const directory = this.path(run.id);
  let snapshot = initial;
  let version: string | undefined;
  try {
   this.phase = 'Reading Oracle publications and research areas';
   await this.save({ ...run, status: 'RUNNING' });
   snapshot ??= await this.repository.snapshot();
   const policy = await this.policy();
   version = autoPolicyDigest(policy.digest, snapshot.preflight.taxonomyDigest);
   const input = JSON.stringify(snapshot);
   const inputPath = join(directory, 'input.json');
   await writeFile(inputPath, input, { flag: 'wx' });
   const jobPath = join(directory, 'job.json');
   await atomicJson(jobPath, { policyDigest: policy.digest, ids: run.targetIds,
    experimentMode: this.config.get<string>('CLASSIFICATION_INFERENCE_MODE') || 'shadow',
    experimentVersion: this.config.get<string>('CLASSIFICATION_EXPERIMENT_VERSION') || 'v1',
    modelDir: run.modelRunId ? this.path(run.modelRunId) : undefined });
   run = { ...run, preflight: snapshot.preflight };
   await this.save({ ...run, status: 'RUNNING' });
   this.phase = 'Loading the cached CPU embedding model';
   const python = this.config.get<string>('CLASSIFICATION_PYTHON')
    || (process.platform === 'win32' ? resolve('../nlp/.venv312/Scripts/python.exe') : 'python');
   const script = resolve(this.config.get<string>('CLASSIFICATION_SCRIPT') || '../nlp/run_publication_classification.py');
   await new Promise<void>((done, failed) => {
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => /^(PATH|PATHEXT|SYSTEMROOT|WINDIR|USERPROFILE|LOCALAPPDATA|APPDATA|HOME|TEMP|TMP|HF_HOME|HF_HUB_CACHE)$/i.test(key)));
    const child = execFile(python, [script, '--input', inputPath, '--output', directory, '--model', this.model, '--job', jobPath],
     { env: { ...env, HF_HUB_OFFLINE: '1', PYTHONUTF8: '1' }, windowsHide: true, timeout: 60 * 60_000, maxBuffer: 256 * 1024 },
     (error, _out, stderr) => {
      this.worker = undefined;
      if (!error) return done();
      const reason = stderr.split(/\r?\n/).find(line => /^(Missing NLP dependency: [\w.]+|NLP preview failed \([\w]+\)\.|BERTopic returned \d+ outliers|BERTopic requires at least five|Expected a versioned LIVE_ORACLE|Oracle .* (?:mismatch|reconcile)|Python 3.11 or 3.12)/.test(line));
      failed(classificationError('UNAVAILABLE', reason?.slice(0, 170) ?? 'Python execution failed. Check the configured interpreter, model cache and corpus.'));
     });
    this.worker = child;
    let remainder = '';
    child.stdout?.setEncoding('utf8').on('data', (chunk: string) => {
     const lines = (remainder + chunk).split(/\r?\n/);
     remainder = lines.pop() ?? '';
     for (const line of lines) {
      if (line.startsWith('Experimental inference: legacy')) this.log.warn(line.slice(0, 240));
      else if (line.startsWith('Experimental inference:')) this.log.log(line.slice(0, 150));
      if (/^(Oracle preflight verified|Embedding (?:\d|progress)|Computing gate retained|Fitting BERTopic|BERTopic discovered|Preview saved)/.test(line)) this.phase = line.slice(0, 150);
     }
    });
   });
   const [output, csv] = await Promise.all([readFile(join(directory, previewFile)), readFile(join(directory, csvFile))]);
   const preview = this.validatePreview(output, snapshot, run.targetIds);
   if (preview.summary.policyDigest !== policy.digest) throw classificationError('CLASSIFICATION_CONFLICT', 'Computing policy changed during processing');
   const extraDigests = Object.fromEntries(await Promise.all(Object.entries(extraFiles).map(async ([key, file]) => [key, hash(await readFile(join(directory, file)))])));
   const completed: Run = { ...run, status: 'COMPLETED', digest: hash(output), inputDigest: hash(input), csvDigest: hash(csv), extraDigests, summary: preview.summary };
   await this.save(completed);
   let applied = 0;
   if (run.mode === 'incremental' && preview.summary.proposedUpdates && !await this.paused()) {
    const currentPolicy = await this.policy();
    if (policy.digest === currentPolicy.digest && this.autoWrite(policy.digest, snapshot.preflight.taxonomyDigest)) {
     await this.save({ ...completed, status: 'APPLYING' });
     applied = await this.persist(completed, snapshot, preview);
     await this.save({ ...completed, status: 'APPLIED', applied });
    }
   }
   await this.record(snapshot, preview, completed, applied).catch(() =>
    this.log.warn('Computing registry update failed; recovery will reconcile the completed run.'));
   this.automationState = 'UP_TO_DATE';
  } catch (error) {
   const message = error instanceof RpcException ? (error.getError() as { message?: string }).message : undefined;
   await this.save({ ...run, status: 'FAILED', error: message ?? 'Preview failed. Check Oracle schema, corpus, model cache and Python configuration.' }).catch(() => undefined);
   if (snapshot && version && run.targetIds) await this.recordFailure(snapshot, run, version, message).catch(() => undefined);
   this.automationState = 'PROCESSING_FAILED';
  } finally { this.active = undefined; this.phase = undefined; }
 }

 private validatePreview(output: Buffer, snapshot: ClassificationSnapshot, targetIds?: string[]): Preview {
  const preview = JSON.parse(output.toString('utf8')) as Preview;
  const publications = new Map(snapshot.publications.map(row => [row.id, row.areaId]));
  const areas = new Set(snapshot.areas.map(row => row.id));
  const seen = new Set<string>();
  const audit = preview.summary?.preflight as ClassificationPreflight & { usableTexts: number; unusableTexts: number } | undefined;
  const current = preview.summary?.scope === 'COMPUTING';
  const targets = targetIds ? new Set(targetIds) : undefined;
  const approved = new Set(current ? preview.summary.approvedAreaIds as string[] : areas);
  if (snapshot.source !== CLASSIFICATION_SOURCE || preview.summary?.source !== CLASSIFICATION_SOURCE
   || !audit || audit.corpusDigest !== snapshot.preflight?.corpusDigest || audit.taxonomyDigest !== snapshot.preflight?.taxonomyDigest
   || approved.size !== preview.summary.candidatesPerPublication || [...approved].some(id => !areas.has(id))
   || !Array.isArray(preview.topics) || !preview.topics.length
   || !Array.isArray(preview.results) || preview.results.length !== (targets?.size ?? publications.size)) throw classificationError('BAD_REQUEST', 'Invalid preview artifact');
  for (const row of preview.results) {
   if (!classificationId.test(row.publicationId) || seen.has(row.publicationId) || !publications.has(row.publicationId)
    || (targets && !targets.has(row.publicationId)) || row.previousResearchAreaId !== publications.get(row.publicationId)
    || (row.assignedResearchAreaId !== null && (!approved.has(row.assignedResearchAreaId)
     || !['topic-aware', 'semantic-only'].includes(row.assignmentMethod) || !Number.isFinite(row.finalSimilarityScore)))
    || (current && !this.validOutcome(row)) || (!current && (row.assignedResearchAreaId === null) !== (row.assignmentMethod === 'unusable-text'))) {
    throw classificationError('BAD_REQUEST', 'Invalid publication or area in preview artifact');
   }
   seen.add(row.publicationId);
  }
  const proposed = preview.results.filter(row => row.previousResearchAreaId === null && row.assignedResearchAreaId !== null).length;
  const scored = preview.results.filter(row => row.assignedResearchAreaId !== null).length;
  if (proposed !== preview.summary.proposedUpdates || scored !== preview.summary.validPublications
   || (current && (preview.results.length !== preview.summary.processedPublications || preview.summary.taxonomyVersion !== audit.taxonomyDigest
    || !/^[a-f0-9]{64}$/.test(String(preview.summary.policyDigest))))
   || (!current && (scored !== audit.usableTexts || preview.results.length - scored !== audit.unusableTexts))) {
   throw classificationError('BAD_REQUEST', 'Preview result counts are invalid');
  }
  return preview;
 }

 private validOutcome(row: Result) {
  if (row.outcome === 'CLASSIFIED') return row.domain === 'IN_DOMAIN' && !row.reviewRequired && row.assignedResearchAreaId !== null;
  if (row.outcome === 'OUT_OF_DOMAIN') return row.domain === 'OUT_OF_DOMAIN' && !row.reviewRequired && row.assignedResearchAreaId === null;
  return row.outcome === 'REVIEW_REQUIRED' && (row.domain === 'IN_DOMAIN' || row.domain === 'UNCERTAIN')
   && row.reviewRequired && row.assignedResearchAreaId === null;
 }

 private async artifact(id: string, existing?: Run) {
  const run = existing ?? await this.read(id);
  if (!run.digest || !run.inputDigest) throw classificationError('NOT_FOUND', 'Completed preview not available');
  const path = this.path(id);
  const [input, output] = await Promise.all([readFile(join(path, 'input.json')),
   readFile(join(path, run.summary?.scope === 'COMPUTING' ? previewFile : 'classification-preview.json'))]);
  if (hash(input) !== run.inputDigest || hash(output) !== run.digest) throw classificationError('CLASSIFICATION_CONFLICT', 'Preview files changed after generation');
  const snapshot = JSON.parse(input.toString('utf8')) as ClassificationSnapshot;
  return { snapshot, preview: this.validatePreview(output, snapshot, run.targetIds) };
 }

 private async record(snapshot: ClassificationSnapshot, preview: Preview, run: Run, applied: number) {
  if (preview.summary.scope !== 'COMPUTING') return;
  const registry = await this.registry();
  const input = new Map(snapshot.publications.map(row => [row.id, row]));
  const { policyDigest, taxonomyVersion, modelRevision, policyVersion } = preview.summary as Record<string, string>;
  const version = autoPolicyDigest(policyDigest, taxonomyVersion);
  for (const row of preview.results) {
   const publication = input.get(row.publicationId);
   if (!publication || !row.outcome || publication.areaId !== null) continue;
   const proposed = row.outcome === 'CLASSIFIED' && applied === 0;
   const previous = registry[publication.id];
   if (previous?.outcome === 'CLASSIFIED' && proposed) continue;
   registry[publication.id] = { contentDigest: contentDigest(publication), version, policyVersion,
    taxonomyVersion, modelRevision, outcome: proposed ? 'UNPROCESSED' : row.outcome,
    timestamp: new Date().toISOString(), reason: row.reviewReason ?? undefined, mode: run.mode ?? 'full', proposed, runId: run.id, domain: row.domain };
  }
  await atomicJson(join(this.root, 'computing-registry.json'), registry);
 }

 private async recordFailure(snapshot: ClassificationSnapshot, run: Run, version: string, reason?: string) {
  const registry = await this.registry();
  const ids = new Set(run.targetIds);
  for (const row of snapshot.publications) {
   if (!ids.has(row.id) || row.areaId !== null) continue;
   const digest = contentDigest(row);
   const old = registry[row.id];
   const attempts = old?.version === version && old.contentDigest === digest ? (old.attempts ?? 0) + 1 : 1;
   const entry: RegistryEntry = { contentDigest: digest, version, outcome: 'PROCESSING_FAILED', attempts,
    timestamp: new Date().toISOString(), reason: reason ?? 'Worker or Oracle transaction failed', retryAt: Date.now() + 30_000 * (4 ** (attempts - 1)),
    runId: run.id, mode: run.mode, taxonomyVersion: snapshot.preflight.taxonomyDigest };
   registry[row.id] = entry;
  }
  await atomicJson(join(this.root, 'computing-registry.json'), registry);
 }

 private async persist(run: Run, snapshot: ClassificationSnapshot, preview: Preview) {
  const policy = await this.policy();
  if (preview.summary.scope !== 'COMPUTING' || preview.summary.policyDigest !== policy.digest) {
   throw classificationError('CLASSIFICATION_CONFLICT', 'The reviewed computing policy no longer matches');
  }
  const canonical = new Map(snapshot.areas.map(row => [row.id, row]));
  const allowed = new Set(policy.areas.filter(area => area.scope === 'COMPUTING' && area.review === 'SCOPE_CHECKED_PROVISIONAL'
   && canonical.get(area.id)?.name === area.name && canonical.get(area.id)?.category === area.category).map(area => area.id));
  const assignments = preview.results.flatMap(row => row.outcome === 'CLASSIFIED' && row.domain === 'IN_DOMAIN' && !row.reviewRequired
   && row.previousResearchAreaId === null && row.assignedResearchAreaId !== null ? [{ id: row.publicationId, areaId: row.assignedResearchAreaId }] : []);
  if (!assignments.length || assignments.length !== preview.summary.proposedUpdates || assignments.some(row => !allowed.has(row.areaId))) {
   throw classificationError('CLASSIFICATION_CONFLICT', 'The run contains an unsupported computing assignment');
  }
  return this.repository.apply(snapshot, assignments, rows => writeFile(join(this.path(run.id), 'before-' + randomUUID() + '.json'),
   JSON.stringify({ digest: run.digest, assignments, previous: rows.map(({ id: publicationId, areaId }) => ({ publicationId, areaId })) }), { flag: 'wx' }));
 }

 async results(id: string, filters: ClassificationFilters) {
  const { snapshot, preview } = await this.artifact(id);
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 20;
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) throw classificationError('BAD_REQUEST', 'Invalid pagination');
  const q = filters.q?.trim().toLowerCase();
  const filtered = preview.results.filter(row =>
   (!q || row.publicationTitle?.toLowerCase().includes(q)) && (!filters.area || row.assignedResearchAreaId === filters.area)
   && (!filters.outcome || row.outcome === filters.outcome) && (!filters.domain || row.domain === filters.domain)
   && (filters.topic === undefined || row.discoveredTopicId === filters.topic) && (filters.review === undefined || row.reviewRequired === filters.review)
   && (!filters.method || row.assignmentMethod === filters.method) && (filters.minScore === undefined || (row.finalSimilarityScore ?? -Infinity) >= filters.minScore));
  filtered.sort((a, b) => filters.sort === 'title'
   ? (a.publicationTitle ?? '').localeCompare(b.publicationTitle ?? '')
   : (b.finalSimilarityScore ?? -Infinity) - (a.finalSimilarityScore ?? -Infinity));
  return { data: filtered.slice((page - 1) * limit, page * limit), total: filtered.length, page, limit,
   areas: snapshot.areas.filter(row => !Array.isArray(preview.summary.approvedAreaIds) || preview.summary.approvedAreaIds.includes(row.id))
    .map(({ id, name }) => ({ id, name })) };
 }

 async topics(id: string) { return (await this.artifact(id)).preview.topics; }
 async export(id: string) { return (await this.artifact(id)).preview; }
 async exportCsv(id: string, kind?: keyof typeof extraFiles) {
  const run = await this.read(id);
  await this.artifact(id, run);
  if (kind && !Object.hasOwn(extraFiles, kind)) throw classificationError('BAD_REQUEST', 'Invalid CSV type');
  const filename = kind ? extraFiles[kind] : run.summary?.scope === 'COMPUTING' ? csvFile : 'classification-preview.csv';
  const expected = kind ? run.extraDigests?.[kind] : run.csvDigest;
  if (!expected) throw classificationError('NOT_FOUND', 'CSV artifact is not available for this run');
  const csv = await readFile(join(this.path(id), filename));
  if (hash(csv) !== expected) throw classificationError('CLASSIFICATION_CONFLICT', 'CSV changed after generation');
  return csv.toString('utf8');
 }

 async apply(id: string, digest: string) {
  if (this.active) throw classificationError('CLASSIFICATION_CONFLICT', 'A classification job is already active');
  this.active = id;
  try {
   const run = await this.read(id);
   if (!this.canApply(run) || digest !== run.digest) throw classificationError('FORBIDDEN', 'The exact preview must be independently authorized before apply');
   const { snapshot, preview } = await this.artifact(id, run);
   await this.save({ ...run, status: 'APPLYING', pid: process.pid });
   let applied: number;
   try {
    applied = await this.persist(run, snapshot, preview);
   } catch (error) {
    const conflict = error instanceof RpcException ? error.getError() as { code?: string; message?: string } : undefined;
    await this.save(conflict?.code === 'CLASSIFICATION_CONFLICT'
     ? { ...run, status: 'INTERRUPTED', error: conflict.message ?? 'Preview is stale' }
     : { ...run, status: 'INTERRUPTED', error: 'Oracle did not acknowledge a commit. Inspect the backup and live assignments before retrying.' });
    throw error;
   }
   const appliedRun: Run = { ...run, status: 'APPLIED', applied };
   await this.save(appliedRun);
   await this.record(snapshot, preview, run, applied).catch(() => this.log.warn('Computing registry update failed after Oracle committed.'));
   return this.publicRun(appliedRun);
  } finally { this.active = undefined; }
 }
}
