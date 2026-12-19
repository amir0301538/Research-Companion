import { validateConfig } from '../libs/config/src';
import { MockUniversityRepository } from '../apps/academic-service/src/academic.service';
import { OracleService } from '../libs/database/src';
import { ConfigService } from '@nestjs/config';
import { AcademicClient } from '../apps/api-gateway/src/academic-client.service';
import { ClientProxy } from '@nestjs/microservices';
import { throwError, NEVER } from 'rxjs';
import { ApiController } from '../apps/api-gateway/src/api.controller';

describe('configuration', () => {
  it('validates and deduplicates the explicit frontend origins', () => {
    expect(validateConfig({}, 'gateway').FRONTEND_ORIGINS).toEqual(['http://localhost:5173', 'http://127.0.0.1:5173']);
    expect(validateConfig({FRONTEND_ORIGIN:'https://example.test, https://example.test'},'gateway').FRONTEND_ORIGINS).toEqual(['https://example.test']);
    for (const origin of ['*', 'http://localhost:5173/path', 'http://localhost:5173,', 'https://*.example.test']) {
      expect(() => validateConfig({FRONTEND_ORIGIN:origin}, 'gateway')).toThrow('FRONTEND_ORIGIN');
    }
  });
  it('supports mock and validates mode, ports and pools', () => { expect(validateConfig({}, 'academic').DATA_MODE).toBe('mock'); expect(() => validateConfig({DATA_MODE:'wrong'}, 'academic')).toThrow('DATA_MODE'); expect(() => validateConfig({ACADEMIC_SERVICE_PORT:'0'}, 'gateway')).toThrow('PORT'); expect(() => validateConfig({ORACLE_POOL_MIN:5,ORACLE_POOL_MAX:4}, 'academic')).toThrow('MIN'); });
  it('requires Oracle credentials only in the academic service', () => { expect(() => validateConfig({DATA_MODE:'oracle'}, 'academic')).toThrow('ORACLE_USER'); expect(() => validateConfig({DATA_MODE:'oracle'}, 'gateway')).not.toThrow(); });
  it('preserves quoted Oracle password content after environment parsing', () => {
    const password=' leading # and trailing ';
    const config=validateConfig({DATA_MODE:'oracle',ORACLE_USER:'test',ORACLE_CONNECT_STRING:'localhost/test',ORACLE_PASSWORD:password},'academic');
    expect(config.ORACLE_PASSWORD).toBe(password);
  });
});
describe('repositories', () => {
  it('returns deterministic mock samples and limits them', async () => { const r = new MockUniversityRepository(); expect((await r.list({limit:1}))[0].id).toBe('hamdard'); });
});
describe('gateway errors and controller', () => {
  it('maps a refused connection to 503', async () => { const c = { send: () => throwError(() => ({code:'ECONNREFUSED'})) } as unknown as ClientProxy; const s = new AcademicClient(c, new ConfigService({MICROSERVICE_TIMEOUT_MS:100})); await expect(s.request('x',{})).rejects.toMatchObject({status:503}); });
  it('maps a timeout to 504', async () => { const c = { send: () => NEVER } as unknown as ClientProxy; const s = new AcademicClient(c, new ConfigService({MICROSERVICE_TIMEOUT_MS:10})); await expect(s.request('x',{})).rejects.toMatchObject({status:504}); });
  it('reports liveness without the dependency', () => { expect(new ApiController({} as AcademicClient, {} as never, {} as never, {} as never).live().status).toBe('ok'); });
});
describe('Oracle lifecycle', () => {
  it('does not initialize a pool in mock mode and rejects unavailable queries', async () => { const s = new OracleService(new ConfigService({DATA_MODE:'mock'})); await s.onModuleInit(); await expect(s.query('SELECT 1 FROM DUAL')).rejects.toThrow('pool'); await expect(s.query('DELETE FROM X')).rejects.toThrow('SELECT'); await s.onApplicationShutdown(); });
});
