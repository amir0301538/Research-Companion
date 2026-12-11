// Read-only live investigation. No server bootstrap, process control, NLP, or academic writes.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const oracle = require('oracledb');
const { ClientProxyFactory, Transport } = require('@nestjs/microservices');
const { firstValueFrom, timeout } = require('rxjs');
const backend = path.resolve(__dirname, '..');
const project = path.dirname(backend);
const aggregateSql = `WITH affiliated AS (
 SELECT SCHOLAR_ID, HEI_ID, H_INDEX FROM SCHOLARS WHERE HEI_ID IS NOT NULL
), scholar_metrics AS (
 SELECT HEI_ID, COUNT(*) AS SCHOLARS, COUNT(H_INDEX) AS KNOWN_H_INDEX,
 AVG(H_INDEX) AS AVERAGE_H_INDEX FROM affiliated GROUP BY HEI_ID
), linked AS (
 SELECT DISTINCT a.HEI_ID, p.PUBLICATION_ID, p.CITATION_COUNT
 FROM affiliated a JOIN SCHOLAR_PUBLICATIONS sp ON sp.SCHOLAR_ID=a.SCHOLAR_ID
 JOIN PUBLICATIONS p ON p.PUBLICATION_ID=sp.PUBLICATION_ID
), publication_metrics AS (
 SELECT HEI_ID, COUNT(*) AS PUBLICATIONS, SUM(CITATION_COUNT) AS CITATIONS,
 COUNT(CITATION_COUNT) AS KNOWN_CITATIONS FROM linked GROUP BY HEI_ID
)
SELECT TO_CHAR(h.HEI_ID) AS ID, h.HEI_NAME AS NAME,
 NVL(s.SCHOLARS,0) AS SCHOLARS, NVL(s.KNOWN_H_INDEX,0) AS KNOWN_H_INDEX,
 s.AVERAGE_H_INDEX, NVL(p.PUBLICATIONS,0) AS PUBLICATIONS,
 p.CITATIONS, NVL(p.KNOWN_CITATIONS,0) AS KNOWN_CITATIONS,
 (SELECT COUNT(*) FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS ds ON ds.SCHOLAR_ID=sp.SCHOLAR_ID
  WHERE ds.HEI_ID=h.HEI_ID) AS AUTHORSHIP_LINKS
FROM HEIS h LEFT JOIN scholar_metrics s ON s.HEI_ID=h.HEI_ID
LEFT JOIN publication_metrics p ON p.HEI_ID=h.HEI_ID ORDER BY h.HEI_ID`;
const columnsSql = `SELECT TABLE_NAME,COLUMN_NAME,DATA_TYPE,NULLABLE FROM USER_TAB_COLUMNS
 WHERE TABLE_NAME IN ('HEIS','SCHOLARS','PUBLICATIONS','SCHOLAR_PUBLICATIONS','SCHOLAR_RESEARCH_AREAS')
 ORDER BY TABLE_NAME,COLUMN_ID`;
const keysSql = `SELECT c.TABLE_NAME,c.CONSTRAINT_NAME,c.CONSTRAINT_TYPE,c.STATUS,
 cc.COLUMN_NAME,rc.TABLE_NAME AS REFERENCED_TABLE,rcc.COLUMN_NAME AS REFERENCED_COLUMN
 FROM USER_CONSTRAINTS c JOIN USER_CONS_COLUMNS cc ON cc.CONSTRAINT_NAME=c.CONSTRAINT_NAME
 LEFT JOIN USER_CONSTRAINTS rc ON rc.CONSTRAINT_NAME=c.R_CONSTRAINT_NAME
 LEFT JOIN USER_CONS_COLUMNS rcc ON rcc.CONSTRAINT_NAME=rc.CONSTRAINT_NAME AND rcc.POSITION=cc.POSITION
 WHERE c.TABLE_NAME IN ('HEIS','SCHOLARS','PUBLICATIONS','SCHOLAR_PUBLICATIONS','SCHOLAR_RESEARCH_AREAS')
 AND c.CONSTRAINT_TYPE IN ('P','R','U') ORDER BY c.TABLE_NAME,c.CONSTRAINT_NAME,cc.POSITION`;
const view = row => ({ scholars: row.SCHOLARS, publications: row.PUBLICATIONS, citations: row.CITATIONS,
  averageScholarHIndex: row.AVERAGE_H_INDEX ?? row.AVERAGE_SCHOLAR_H_INDEX ?? null });
function productionColumns() {
  // Execute only the static SQL-constant module, without importing the Academic app or its NLP providers.
  const filename = path.join(backend, 'libs/database/src/academic-metrics.ts');
  const code = require('typescript').transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: require('typescript').ModuleKind.CommonJS },
  }).outputText;
  const sandbox = { exports: {} };
  vm.runInNewContext(code, sandbox, { filename, timeout: 1000 });
  return sandbox.exports.universityMetricColumns;
}
async function main() {
  const config = require('dotenv').parse(fs.readFileSync(path.join(backend, '.env')));
  const output = path.resolve(process.argv[2] || path.join(project, 'output/university-metrics-live'));
  fs.mkdirSync(output, { recursive: true });
  const report = { startedAt: new Date().toISOString(), mode: 'LIVE Oracle + direct TCP microservices + real HTTP; read-only',
    sql: { independent: aggregateSql, columns: columnsSql, keys: keysSql }, checks: [], failures: [], universities: [], bundles: [] };
  const clients = {};
  let connection;
  const unavailable = { type: 'undefined' };
  function check(endpoint, id, field, actual, expected) {
    const pass = typeof expected === 'number' && field === 'averageScholarHIndex'
      ? typeof actual === 'number' && Math.abs(actual - expected) < 1e-9 : actual === expected;
    const item = { endpoint, id, field, actual: actual === undefined ? unavailable : actual, expected, status: pass ? 'passed' : 'failed' };
    report.checks.push(item); if (!pass) report.failures.push(item);
  }
  async function observed(label, run) {
    try { return await run(); }
    catch (error) {
      const codes = [...(String(error?.code || '') + ' ' + String(error?.message || '')).matchAll(/(?:ORA|NJS)-\d+|EACCES|ECONNREFUSED|ETIMEDOUT/g)].map(m => m[0]);
      report.failures.push({ endpoint: label, status: 'unavailable', codes: [...new Set(codes)], message: 'Read-only request failed; raw private error excluded.' });
      return undefined;
    }
  }
  async function http(route) {
    const response = await fetch('http://127.0.0.1:3000/api/v1' + route, { signal: AbortSignal.timeout(15000), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('HTTP_' + response.status);
    return response.json();
  }
  function rpc(service, pattern, payload) {
    if (!clients[service]) clients[service] = ClientProxyFactory.create({ transport: Transport.TCP, options: {
      host: '127.0.0.1', port: service === 'academic' ? 4001 : 4002,
    } });
    return firstValueFrom(clients[service].send(pattern, payload).pipe(timeout(15000)));
  }
  async function allCatalog(label, request) {
    const rows = [];
    for (let page = 1; page <= 10000; page++) {
      const result = await request(page);
      if (result.source !== 'oracle' || !Array.isArray(result.data)) throw new Error('Oracle catalogue required');
      rows.push(...result.data);
      if (page >= result.pagination.totalPages) return rows;
    }
    throw new Error('Unexpected catalogue pagination');
  }
  try {
    if (config.DATA_MODE !== 'oracle') throw new Error('Oracle mode required');
    connection = await oracle.getConnection({ user: config.ORACLE_USER, password: config.ORACLE_PASSWORD, connectString: config.ORACLE_CONNECT_STRING });
    connection.callTimeout = 20000;
    await connection.execute('SET TRANSACTION READ ONLY');
    const query = async (sql, binds = {}) => (await connection.execute(sql, binds, { outFormat: oracle.OUT_FORMAT_OBJECT })).rows;
    report.columns = await query(columnsSql); report.keys = await query(keysSql);
    const independent = await query(aggregateSql);
    const productionSql = 'SELECT TO_CHAR(h.HEI_ID) AS ID, ' + productionColumns() + ' FROM HEIS h ORDER BY h.HEI_ID';
    report.sql.production = productionSql;
    const production = await query(productionSql);
    const academicCatalog = await observed('direct Academic catalogue', () => allCatalog('direct', page => rpc('academic', 'academic.catalog.list', { type: 'universities', page, limit: 100 })));
    const gatewayCatalog = await observed('Gateway catalogue', () => allCatalog('gateway', page => http('/catalog/universities?page=' + page + '&limit=100')));
    report.catalogues = { directAcademic: academicCatalog, gateway: gatewayCatalog };
    report.health = await observed('/health/ready', () => http('/health/ready'));
    for (const row of independent) {
      const id = row.ID, expected = view(row);
      const record = { id, name: row.NAME, oracle: expected, coverage: { knownHIndex: row.KNOWN_H_INDEX, knownCitations: row.KNOWN_CITATIONS,
        unknownHIndex: row.SCHOLARS - row.KNOWN_H_INDEX, unknownCitations: row.PUBLICATIONS - row.KNOWN_CITATIONS, authorshipLinks: row.AUTHORSHIP_LINKS },
        productionSql: view(production.find(r => r.ID === id) || {}), directAcademic: {}, gateway: {} };
      report.universities.push(record);
      for (const field of Object.keys(expected)) check('current source SQL executed in Oracle', id, field, record.productionSql[field], expected[field]);
      const detailPayload = { type: 'universities', id };
      record.directAcademic.catalogue = academicCatalog?.find(r => r.id === id);
      record.gateway.catalogue = gatewayCatalog?.find(r => r.id === id);
      record.directAcademic.detail = await observed('Academic detail ' + id, () => rpc('academic', 'academic.catalog.detail', detailPayload));
      record.gateway.detail = await observed('Gateway detail ' + id, () => http('/catalog/universities/' + id));
      record.directAnalytics = await observed('Analytics metrics ' + id, () => rpc('analytics', 'analytics.entity.metrics', detailPayload));
      record.gateway.analytics = await observed('Gateway analytics ' + id, () => http('/analytics/universities/' + id));
      for (const [label, entity] of [['Academic catalogue', record.directAcademic.catalogue], ['Academic detail', record.directAcademic.detail], ['Gateway catalogue', record.gateway.catalogue], ['Gateway detail', record.gateway.detail]]) {
        for (const field of Object.keys(expected)) check(label, id, field, entity?.[field], expected[field]);
      }
      for (const [label, metrics] of [['direct Analytics', record.directAnalytics], ['Gateway analytics', record.gateway.analytics]]) {
        const actual = { scholars: metrics?.collectedResearcherCount, publications: metrics?.uniquePublicationCount, citations: metrics?.publicationCitations?.knownTotal, averageScholarHIndex: metrics?.averageScholarHIndex };
        for (const field of Object.keys(expected)) check(label, id, field, actual[field], expected[field]);
      }
      for (const related of ['researchers', 'publications']) {
        const result = await observed('Gateway related ' + related + ' ' + id, () => http('/catalog/universities/' + id + '/' + related + '/page?page=1&limit=1'));
        record.gateway[related] = result;
        check('Gateway related pagination.total', id, related, result?.pagination?.total, expected[related === 'researchers' ? 'scholars' : 'publications']);
        if (result?.pagination?.total > 1) {
          const next = await observed('Gateway related page 2 ' + id, () => http('/catalog/universities/' + id + '/' + related + '/page?page=2&limit=1'));
          check('Gateway page 2 total stays database backed', id, related, next?.pagination?.total, result.pagination.total);
          check('Gateway page 2 is a different record', id, related, next?.data?.[0]?.id !== result.data?.[0]?.id, true);
        }
      }
    }
    report.rankings = {};
    for (const metric of ['researchers', 'publications', 'citations']) {
      const ranking = await observed('Gateway ranking ' + metric, () => http('/rankings/universities?limit=100&metric=' + metric));
      report.rankings[metric] = ranking;
      for (const item of ranking?.data || []) {
        const row = report.universities.find(r => r.id === item.entity.id);
        check('Gateway rankings ' + metric, item.entity.id, metric, item.value, row?.oracle[metric === 'researchers' ? 'scholars' : metric]);
      }
    }
    if (report.universities.length >= 2) report.comparison = await observed('Gateway comparison', () => http('/compare/universities?ids=' + report.universities.slice(0, 4).map(r => r.id).join(',')));
    report.edgeCases = { zeroScholarUniversities: report.universities.filter(r => r.oracle.scholars === 0).map(r => r.id),
      missingHIndexUniversities: report.universities.filter(r => r.coverage.unknownHIndex > 0).map(r => r.id),
      sharedPublicationUniversities: report.universities.filter(r => r.coverage.authorshipLinks > r.oracle.publications).map(r => r.id) };
  } catch (error) {
    report.failures.push({ stage: 'Oracle audit', codes: String(error.code || '').match(/(?:ORA|NJS)-\d+/g) || [], message: 'Read-only investigation could not complete; credentials and raw error excluded.' });
  } finally {
    if (connection) { await connection.rollback(); await connection.close(); }
    Object.values(clients).forEach(client => client.close());
    for (const service of ['academic-service', 'analytics-service', 'api-gateway']) {
      const file = path.join(backend, 'dist/apps', service, 'main.js');
      const code = fs.readFileSync(file, 'utf8');
      report.bundles.push({ service, modifiedAt: fs.statSync(file).mtime.toISOString(), sha256: crypto.createHash('sha256').update(code).digest('hex'),
        containsAverageField: code.includes('averageScholarHIndex'), containsAverageSql: code.includes('AVG(us.H_INDEX)') || code.includes('AVG(H_INDEX)') });
    }
    report.finishedAt = new Date().toISOString(); report.status = report.failures.length ? 'failed live acceptance; see layer comparisons' : 'passed Oracle/API acceptance; browser still required';
    fs.writeFileSync(path.join(output, 'university-metrics-live.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ status: report.status, universities: report.universities.map(r => ({ id: r.id, name: r.name, oracle: r.oracle })), checks: report.checks.length, failed: report.failures.length, evidence: output }, null, 2));
    process.exitCode = report.failures.length ? 1 : 0;
  }
}
if (require.main === module) main().catch(() => { console.error('Read-only verification failed; no server/NLP/academic mutation attempted.'); process.exitCode = 1; });
module.exports = { aggregateSql, columnsSql, keysSql, productionColumns };
