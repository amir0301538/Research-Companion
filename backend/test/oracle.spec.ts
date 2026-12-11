import { ConfigService } from '@nestjs/config';
import { OracleService } from '../libs/database/src';
import * as driver from 'oracledb';
jest.mock('oracledb', () => ({createPool: jest.fn(), OUT_FORMAT_OBJECT: 4002}));
it('creates one pool, releases connections even on query errors, and closes the pool', async () => {
  const connection = {execute:jest.fn().mockRejectedValue(new Error('driver failure')), close:jest.fn().mockResolvedValue(undefined)};
  const pool = {getConnection:jest.fn().mockResolvedValue(connection), close:jest.fn().mockResolvedValue(undefined)};
  jest.mocked(driver.createPool).mockResolvedValue(pool as never);
  const config = new ConfigService({DATA_MODE:'oracle',ORACLE_USER:'test',ORACLE_PASSWORD:'secret',ORACLE_CONNECT_STRING:'localhost/test',ORACLE_POOL_MIN:1,ORACLE_POOL_MAX:2,ORACLE_POOL_INCREMENT:1});
  const service = new OracleService(config); await service.onModuleInit();
  await expect(service.query('SELECT 1 FROM DUAL')).rejects.toThrow('driver failure');
  expect(connection.close).toHaveBeenCalledTimes(1); await service.onApplicationShutdown(); expect(pool.close).toHaveBeenCalledTimes(1); expect(driver.createPool).toHaveBeenCalledTimes(1);
});

it('keeps writes disabled by default and rolls back failed transactions when explicitly enabled',async()=>{
 const connection={execute:jest.fn().mockRejectedValue(new Error('bad write')),commit:jest.fn(),rollback:jest.fn().mockResolvedValue(undefined),close:jest.fn().mockResolvedValue(undefined)};
 const pool={getConnection:jest.fn().mockResolvedValue(connection),close:jest.fn().mockResolvedValue(undefined)};
 jest.mocked(driver.createPool).mockResolvedValue(pool as never);
 const settings={DATA_MODE:'oracle',ORACLE_WRITES_ENABLED:'false',ORACLE_USER:'test',ORACLE_PASSWORD:'secret',ORACLE_CONNECT_STRING:'localhost/test',ORACLE_POOL_MIN:1,ORACLE_POOL_MAX:2,ORACLE_POOL_INCREMENT:1};
 const config=new ConfigService(settings);
 const service=new OracleService(config);await service.onModuleInit();
 const changes=[{sql:'DELETE FROM RESEARCH_INTERESTS WHERE SCHOLAR_ID = :id',binds:{id:'1'}}];
 await expect(service.writeTransaction(changes)).rejects.toThrow('disabled');expect(pool.getConnection).not.toHaveBeenCalled();
 settings.ORACLE_WRITES_ENABLED='true';await expect(service.writeTransaction(changes)).rejects.toThrow('bad write');expect(connection.rollback).toHaveBeenCalledTimes(1);expect(connection.close).toHaveBeenCalledTimes(1);expect(connection.commit).not.toHaveBeenCalled();
 await service.onApplicationShutdown();
});

it('keeps callback transactions behind the same write guard and commits only after the callback returns', async () => {
 const connection = {commit:jest.fn().mockResolvedValue(undefined), rollback:jest.fn(), close:jest.fn().mockResolvedValue(undefined)};
 const pool = { getConnection:jest.fn().mockResolvedValue(connection) };
 jest.mocked(driver.createPool).mockResolvedValue(pool as never);
 const settings = {DATA_MODE:'oracle',ORACLE_WRITES_ENABLED:'false',ORACLE_USER:'test',ORACLE_PASSWORD:'secret',ORACLE_CONNECT_STRING:'localhost/test',ORACLE_POOL_MIN:1,ORACLE_POOL_MAX:2,ORACLE_POOL_INCREMENT:1};
 const config = new ConfigService(settings);
 const service = new OracleService(config);
 await service.onModuleInit();
 const run = jest.fn(async () => {
  expect(connection.commit).not.toHaveBeenCalled();
  return { recorded: true };
 });
 await expect(service.transaction(run)).rejects.toThrow('disabled');
 expect(run).not.toHaveBeenCalled();
 expect(pool.getConnection).not.toHaveBeenCalled();
 settings.ORACLE_WRITES_ENABLED='true';
 await expect(service.transaction(run)).resolves.toEqual({recorded:true});
 expect(connection.commit).toHaveBeenCalledTimes(1);
 expect(connection.close).toHaveBeenCalledTimes(1);
 expect(connection.rollback).not.toHaveBeenCalled();
});
