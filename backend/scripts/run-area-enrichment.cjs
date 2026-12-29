const { spawn } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const backend = path.join(__dirname, '..');
const workDir = path.join(backend, '.classification-runs', 'area-enrichment');
const stateFile = path.join(workDir, 'state.json');
const processedFile = path.join(workDir, 'processed-scholars.json');
const python = process.env.CLASSIFICATION_PYTHON || 'py';

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: backend,
      env: { ...process.env, PYTHONUNBUFFERED: '1' },
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    child.stdout.on('data', (chunk) => {
      const text = String(chunk);
      stdout += text;
      process.stdout.write(text);
    });
    child.stderr.on('data', (chunk) => {
      process.stderr.write(chunk);
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`${command} ${args.join(' ')} failed with code ${code}`));
        return;
      }
      resolve(stdout);
    });
  });
}

function lastJson(text) {
  const lines = String(text).trim().split(/\r?\n/).filter(Boolean);
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    try { return JSON.parse(lines[i]); } catch {}
  }
  return null;
}

function digestOf(file) {
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  const stable = {
    scholars: payload.scholars,
    scholarAreas: payload.scholarAreas,
    publications: payload.publications,
    links: payload.links,
    areas: payload.areas,
  };
  return crypto.createHash('sha256').update(JSON.stringify(stable)).digest('hex');
}

function readProcessed() {
  if (!fs.existsSync(processedFile)) return [];
  const payload = JSON.parse(fs.readFileSync(processedFile, 'utf8'));
  return [...new Set((payload.scholarIds || []).map(String))];
}

function writeProcessed(ids) {
  const scholarIds = [...new Set([...(readProcessed()), ...ids.map(String)])].sort();
  fs.writeFileSync(processedFile, JSON.stringify({ scholarIds }, null, 2));
}

async function main() {
  const trigger = process.argv.includes('--startup') ? 'startup' : process.argv.includes('--poll') ? 'poll' : 'manual';
  const force = process.argv.includes('--force');
  fs.mkdirSync(workDir, { recursive: true });
  console.log(`[area-enrichment] start trigger=${trigger}`);

  await run('node', ['scripts/ensure-research-area-source.cjs']);
  const inputFile = path.join(workDir, 'oracle-classification-input.json');
  const exportOut = await run('node', ['scripts/export-oracle-classification-input.cjs', workDir]);
  const exportSummary = lastJson(exportOut) || {};
  const digest = digestOf(inputFile);
  const previous = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : null;
  const pendingOut = await run('node', ['scripts/pending-area-enrichment-scholars.cjs']);
  const pendingSummary = lastJson(pendingOut) || { pending: 0, scholars: [] };
  console.log(`Pending scholars found: ${pendingSummary.pending || 0}`);
  for (const scholar of pendingSummary.scholars || []) {
    console.log(`Processing scholar: ${scholar.name}`);
  }
  console.log(JSON.stringify({
    trigger,
    scholars: exportSummary.scholars,
    publications: exportSummary.publications,
    scholarAreas: exportSummary.scholarAreas,
    unclassified: exportSummary.fingerprint?.UNCLASSIFIED,
    pendingScholars: pendingSummary.pending || 0,
    pending: pendingSummary.scholars || [],
    previousDigest: previous?.digest || null,
    digest,
  }));
  if (!force && previous?.digest === digest && previous?.completed && !(pendingSummary.pending > 0)) {
    console.log(JSON.stringify({
      skipped: true,
      reason: 'UNCHANGED',
      trigger,
      digest,
      classified: previous.classified,
      unclassified: previous.unclassified,
      scholarAreas: previous.scholarAreas,
      pendingScholars: 0,
    }));
    return;
  }
  if (!force && previous?.digest === digest && previous?.completed && pendingSummary.pending > 0) {
    console.log(JSON.stringify({
      skipped: false,
      reason: 'PENDING_SCHOLARS',
      trigger,
      pendingScholars: pendingSummary.pending,
      pending: pendingSummary.scholars,
    }));
  }

  const suggestionsFile = path.join(workDir, 'model-suggested-areas.json');
  const suggestOut = await run(python, ['scripts/suggest_scholar_areas_live.py', inputFile, suggestionsFile]);
  const suggestSummary = lastJson(suggestOut) || {};
  const suggestionPayload = fs.existsSync(suggestionsFile)
    ? JSON.parse(fs.readFileSync(suggestionsFile, 'utf8'))
    : {};
  writeProcessed(suggestionPayload.processedScholarIds || []);
  const saveOut = await run('node', ['scripts/save-model-suggested-areas.cjs', suggestionsFile]);
  const saveSummary = lastJson(saveOut) || {};

  await run('node', ['scripts/export-oracle-classification-input.cjs', workDir]);
  const assignmentsFile = path.join(workDir, 'oracle-classification-assignments.json');
  const classifyOut = await run(python, ['scripts/classify_live_publications.py', inputFile, assignmentsFile]);
  const classifySummary = lastJson(classifyOut) || {};
  const applyOut = await run('node', ['scripts/apply-publication-areas.cjs', assignmentsFile]);
  const applySummary = JSON.parse(applyOut);
  console.log(`Classified ${applySummary.updated || 0} publications`);

  await run('node', ['scripts/export-oracle-classification-input.cjs', workDir]);
  const summary = {
    skipped: false,
    trigger,
    scholarsProcessed: suggestSummary.scholarsProcessed || 0,
    newSuggestions: saveSummary.inserted || 0,
    storedSuggestions: saveSummary.stored?.SCHOLAR_AREAS || 0,
    modelAreas: saveSummary.stored?.MODEL_AREAS || 0,
    classified: classifySummary.classified || 0,
    unclassified: classifySummary.unclassified || 0,
    reclassified: applySummary.updated || 0,
    otherPublicationColumnsUnchanged: applySummary.otherPublicationColumnsUnchanged === true,
  };
  fs.writeFileSync(stateFile, JSON.stringify({
    completed: true,
    digest: digestOf(inputFile),
    finishedAt: new Date().toISOString(),
    ...summary,
  }, null, 2));
  console.log(JSON.stringify(summary));
}

main().catch((error) => {
  console.error(`[area-enrichment] failed: ${error.message}`);
  process.exit(1);
});
