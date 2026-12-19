import { OracleUserRepository } from '../apps/user-service/src/oracle-user.repository';
import { OracleService } from '../libs/database/src';
import { UserService } from '../apps/user-service/src/user.service';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Connection } from 'oracledb';
describe('Oracle account mapping (driver mocked)',()=>{
 it('distinguishes scholar and admin with the same physical identifier',async()=>{const query=jest.fn().mockResolvedValue([{ID:'9007199254740993123',NAME:'Example',EMAIL:'a@example.test',PASSWORD_HASH:'hash'}]);const repo=new OracleUserRepository({query} as unknown as OracleService);const scholar=await repo.byEmail('scholar','a@example.test');const admin=await repo.byEmail('admin','a@example.test');expect(scholar?.id).toBe('scholar:9007199254740993123');expect(admin?.id).toBe('admin:9007199254740993123');expect(query.mock.calls[0][0]).toContain('FROM SCHOLARS');expect(query.mock.calls[1][0]).toContain('FROM ADMIN');expect(query.mock.calls[0][1]).toEqual({value:'a@example.test'});});
 it('does not authenticate a scraped-only profile',async()=>{const repo={byEmail:jest.fn().mockResolvedValue({id:'scholar:1',name:'Scraped',email:'a@example.test',passwordHash:null,role:'USER'})};const user=new UserService(new ConfigService({DATA_MODE:'oracle'}),new JwtService(),repo as unknown as OracleUserRepository);await expect(user.login({email:'a@example.test',password:'some-password'})).rejects.toThrow('Invalid credentials');});
 it('rejects a scraped-account email collision before writing', async () => {
  const query = jest.fn().mockResolvedValue([{ TOTAL: 1 }]);
  const writeTransaction = jest.fn();
  const repository = new OracleUserRepository({ query, writeTransaction } as unknown as OracleService);
  await expect(repository.createScholar('Test Scholar', 'test@example.test', 'hash')).rejects.toThrow('Account cannot be created');
  expect(writeTransaction).not.toHaveBeenCalled();
 });
 it('reads a preference using only the authenticated scholar identity and rejects administrators', async () => {
  const preferences = jest.fn().mockResolvedValue({ interests: [], researchers: [], publications: [] });
  const bySubject = jest.fn().mockResolvedValue({ id: 'scholar:7', passwordHash: 'hash' });
  const repository = { bySubject, preferences } as unknown as OracleUserRepository;
  const user = new UserService(new ConfigService({ DATA_MODE: 'oracle' }), new JwtService(), repository);
  await expect(user.getPreferences('admin:7')).rejects.toThrow('Scholar session required');
  await expect(user.getPreferences('scholar:7')).resolves.toMatchObject({ researchers: [] });
  expect(bySubject).toHaveBeenCalledTimes(1);
  expect(preferences).toHaveBeenCalledWith('7');
  await expect(user.changePreference({ id: 'scholar:7', kind: 'researchers', entityId: '9' }, true)).rejects.toThrow('Oracle account changes are disabled');
 });
 it('treats an Oracle duplicate favourite retry as the same saved item', async () => {
  const addedAt = new Date('2026-11-27T00:00:00Z');
  const query = jest.fn().mockResolvedValueOnce([{ OK: 1 }]).mockResolvedValueOnce([{ KIND: 'researchers', ID: '9', ADDED_AT: addedAt }]);
  const writeTransaction = jest.fn().mockRejectedValue(Object.assign(new Error('unique constraint'), { errorNum: 1 }));
  const repository = new OracleUserRepository({ query, writeTransaction } as unknown as OracleService);
  await expect(repository.changePreference('7', 'researchers', '9', true)).resolves.toMatchObject({ researchers: [{ id: '9', addedAt: addedAt.toISOString() }] });
  expect(writeTransaction.mock.calls[0][0][0].binds).toEqual({ owner: '7', target: '9' });
 });
});

describe('Oracle personalization transactions', () => {
 function setup() {
  const execute = jest.fn();
  const query = jest.fn().mockResolvedValue([]);
  const transaction = jest.fn((run: (connection: Connection) => Promise<unknown>) => run({ execute } as unknown as Connection));
  const repo = new OracleUserRepository({query, transaction} as unknown as OracleService);
  return {repo, execute, query, transaction};
 }

 it('locks the owning account and checks all interests before replacing any', async () => {
  const {repo, execute, query} = setup();
  execute.mockResolvedValueOnce({rows:[['7']]}).mockResolvedValueOnce({rows:[['2']]});
  await expect(repo.replaceInterests('7',['2','3'])).rejects.toThrow('Research area not found');
  expect(execute.mock.calls[0]).toEqual([expect.stringContaining('FOR UPDATE'), {owner:'7'}]);
  expect(execute.mock.calls[1][1]).toEqual({a0:'2',a1:'3'});
  expect(execute).toHaveBeenCalledTimes(2);
  expect(query).not.toHaveBeenCalled();
 });

 it('restricts account updates to names without academic evidence and denies missing owners', async () => {
  const {repo, execute} = setup();
  execute.mockResolvedValueOnce({rows:[]});
  await expect(repo.updateProfile('7','Updated')).rejects.toThrow('Scholar session required');
  expect(execute).toHaveBeenCalledTimes(1);
  execute.mockResolvedValueOnce({rows:[['7']]}).mockResolvedValueOnce({rowsAffected:0});
  await expect(repo.updateProfile('7','Updated')).rejects.toThrow('Academic profiles are managed separately');
  expect(execute.mock.calls[2]).toEqual([expect.stringContaining('SET SCHOLAR_NAME=:name'), {name:'Updated',owner:'7'}, {autoCommit:false}]);
  expect(execute.mock.calls[2][0]).toContain('AND NOT');
 });

 it('records a real classified publication only once, binding the authenticated owner and area', async () => {
  const {repo, execute} = setup();
  const entry = {kind:'publications' as const,areaId:'3',entityId:'9'};
  execute.mockResolvedValueOnce({rows:[['7']]}).mockResolvedValueOnce({rows:[]});
  await expect(repo.recordRecommendation('7',entry)).rejects.toThrow('Recommendation is unavailable');
  execute.mockResolvedValueOnce({rows:[['7']]}).mockResolvedValueOnce({rows:[[1]]}).mockResolvedValueOnce({rowsAffected:1});
  await expect(repo.recordRecommendation('7',entry)).resolves.toEqual({recorded:true});
  expect(execute.mock.calls[3][0]).toContain('e.RESEARCH_AREA_ID=TO_NUMBER(:area)');
  expect(execute.mock.calls[4]).toEqual([expect.stringContaining('INSERT INTO RECOMMENDED_PUBLICATIONS'), {owner:'7',area:'3',target:'9'}, {autoCommit:false}]);
  expect(execute.mock.calls[4][0]).toContain('NOT EXISTS');
  execute.mockResolvedValueOnce({rows:[['7']]}).mockResolvedValueOnce({rows:[[1]]}).mockResolvedValueOnce({rowsAffected:0});
  await expect(repo.recordRecommendation('7',entry)).resolves.toEqual({recorded:false});
 });
});
