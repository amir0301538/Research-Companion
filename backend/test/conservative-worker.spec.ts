import { ConfigService } from '@nestjs/config';
import { cp, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { setTimeout as pause } from 'node:timers/promises';
import { ClassificationSnapshot } from '@app/contracts';
import { ClassificationRepository } from '../apps/academic-service/src/classification.repository';
import { ClassificationService } from '../apps/academic-service/src/classification.service';
import { Registry } from '../apps/academic-service/src/classification-registry';

const integration = process.env.RC_OPT2_INTEGRATION === '1' ? it : it.skip;
const json = async (file: string) => JSON.parse(await readFile(file,'utf8'));

integration('runs the real Python worker on new registry entries, deduplicates and retains legacy on artifact failure', async () => {
 const evidence = resolve('../nlp/artifacts/v2-optimization');
 const output = process.env.RC_NLP_TEST_OUTPUT_DIR ? resolve(process.env.RC_NLP_TEST_OUTPUT_DIR) : evidence;
 const source = resolve(process.env.RC_NLP_LIVE_RUN_DIR!);
 const snap: ClassificationSnapshot = await json(join(evidence,'oracle-before.json'));
 const reference = await json(join(source,'run.json'));
 const root = await mkdtemp(join(output,'isolated-registry-'));
 const prior = join(root,reference.id);
 await mkdir(prior);
 for (const name of ['computing-model.json','bertopic','run.json']) {
  await cp(join(source,name),join(prior,name),{recursive:true});
 }
 const registry: Registry = await json(resolve('.classification-runs/computing-registry.json'));
 const shadow = await json(join(evidence,'live-v2-opt2/experimental-proposals.json'));
 const targets: string[] = ['CLASSIFIED','OUT_OF_DOMAIN','REVIEW_REQUIRED'].map(outcome =>
  shadow.results.find((r: {outcome:string; previousAreaId:string|null}) => r.outcome===outcome && r.previousAreaId===null).publicationId);
 expect(new Set(targets).size).toBe(3);
 const config = new ConfigService({CLASSIFICATION_RUNS_DIR:root,DATA_MODE:'oracle',
  ORACLE_WRITES_ENABLED:'false',CLASSIFICATION_WRITES_ENABLED:'false',CLASSIFICATION_AUTO_APPLY_ENABLED:'false',
  CLASSIFICATION_INFERENCE_MODE:'shadow',CLASSIFICATION_EXPERIMENT_VERSION:'v2-opt2'});
 const repository = {snapshot: async () => snap,counts: async () => snap.preflight,savedComputing:async () => 0,
  apply:jest.fn(() => { throw Error('Unexpected write'); })};
 const service = new ClassificationService(config,repository as unknown as ClassificationRepository);
 const registryFile=join(root,'computing-registry.json');
 const runs: {id:string;targets:string[];fallback?:string}[]=[];
 try {
  for (const [index,version] of ['v2-opt2','deliberately-missing-verification-version'].entries()) {
   const seed: Registry = index===0 ? registry : await json(registryFile);
   const selected=index===0 ? targets : targets.slice(0,1);
   for(const id of selected) delete seed[id];
   await writeFile(registryFile,JSON.stringify(seed));
   config.set('CLASSIFICATION_EXPERIMENT_VERSION',version);
   const job=await service.processPending('import');
   if(!('id' in job)) throw Error('Isolated import did not queue');
   const deadline=Date.now()+240_000;
   while((await service.status()).activeRunId && Date.now()<deadline) await pause(300);
   expect((await service.get(job.id)).status).toBe('COMPLETED');
   const folder=join(root,job.id);
   const side=await json(join(folder,'experimental-proposals.json'));
   const legacy=await json(join(folder,'classification-cs-preview.json'));
   expect(legacy.summary.mode).toBe('incremental');
   expect(legacy.results.map((r:{publicationId:string})=>r.publicationId).sort()).toEqual([...selected].sort());
   expect(side.writes).toBe(0);
   if(index===0) {
    expect(side.results.map((r:{publicationId:string})=>r.publicationId).sort()).toEqual([...selected].sort());
    expect(side.results.filter((r:{outcome:string;suggestedAreaId:string|null})=>r.outcome!=='CLASSIFIED' && r.suggestedAreaId!==null)).toHaveLength(0);
   } else {
    expect(side.fallback).toBe('legacy');
    expect(side.reason).toMatch(/FileNotFoundError/);
   }
   await expect(service.processPending('poll')).resolves.toMatchObject({reason:'UP_TO_DATE'});
   runs.push({id:job.id,targets:selected,fallback:side.fallback});
  }
  expect(repository.apply).not.toHaveBeenCalled();
  await writeFile(join(output,'worker-integration.json'),JSON.stringify({runs,writeCalls:0,
   fixture:'real snapshot, private registry, simulated unseen records, actual service and Python child process',
   gatewayReady:(await fetch('http://127.0.0.1:3000/api/v1/health/ready')).status},null,2));
 } finally {service.onApplicationShutdown();}
}, 540_000);
