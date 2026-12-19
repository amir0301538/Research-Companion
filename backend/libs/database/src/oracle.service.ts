import { Injectable, Logger, OnApplicationShutdown, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as oracledb from 'oracledb';
@Injectable()
export class OracleService implements OnModuleInit, OnApplicationShutdown {
  private pool?: oracledb.Pool;
  private readonly logger = new Logger(OracleService.name);
  constructor(private readonly config: ConfigService) {}
  async onModuleInit() {
    if (this.config.get('DATA_MODE') !== 'oracle') return;
    try { this.pool = await oracledb.createPool({ user: this.config.getOrThrow<string>('ORACLE_USER'), password: this.config.getOrThrow<string>('ORACLE_PASSWORD'), connectString: this.config.getOrThrow<string>('ORACLE_CONNECT_STRING'), poolMin: this.config.getOrThrow<number>('ORACLE_POOL_MIN'), poolMax: this.config.getOrThrow<number>('ORACLE_POOL_MAX'), poolIncrement: this.config.getOrThrow<number>('ORACLE_POOL_INCREMENT') }); }
    catch { this.logger.error('Oracle pool initialization failed. Check local database configuration and connectivity.'); throw new Error('Oracle pool initialization failed'); }
  }
  async query<T>(sql: string, binds: oracledb.BindParameters = {}): Promise<T[]> {
    // This is an internal helper for reviewed static SELECT statements, not an arbitrary SQL interface.
    if (!/^\s*SELECT\b/i.test(sql) || /;|--|\/\*/.test(sql)) throw new Error('Only reviewed single SELECT statements are supported');
    if (!this.pool) throw new Error('Oracle pool is not available');
    const connection = await this.pool.getConnection();
    try { const result = await connection.execute<T>(sql, binds, { outFormat: oracledb.OUT_FORMAT_OBJECT }); return result.rows ?? []; } finally { await connection.close(); }
  }
  async writeTransaction(statements: {sql:string;binds:oracledb.BindParameters}[]): Promise<void> {
    if (!statements.length || statements.length > 100 || statements.some(({sql}) => !/^\s*(INSERT|UPDATE|DELETE)\b/i.test(sql) || /;|--|\/\*/.test(sql))) throw new Error('Invalid write transaction');
    await this.transaction(async connection => {
      for (const statement of statements) await connection.execute(statement.sql, statement.binds, {autoCommit:false});
    });
  }
  async readOnlyTransaction<T>(run: (connection: oracledb.Connection) => Promise<T>): Promise<T> {
    if (!this.pool) throw new Error('Oracle pool is not available');
    const connection = await this.pool.getConnection();
    try {
      await connection.execute('SET TRANSACTION READ ONLY');
      return await run(connection);
    } finally {
      try { await connection.rollback(); }
      finally { await connection.close(); }
    }
  }
  async transaction<T>(run: (connection: oracledb.Connection) => Promise<T>): Promise<T> {
    if (this.config.get('ORACLE_WRITES_ENABLED') !== 'true') throw new Error('Oracle writes are disabled');
    if (!this.pool) throw new Error('Oracle pool is not available');
    const connection=await this.pool.getConnection();
    try {const result=await run(connection);await connection.commit();return result;}
    catch(error){await connection.rollback();throw error;}
    finally {await connection.close();}
  }
  async ping(): Promise<boolean> {
    try {
      const schema = this.config.getOrThrow<string>('ORACLE_USER').toUpperCase();
      const [row] = await this.query<{ CONNECTION_OK: number }>(
        "SELECT 1 AS CONNECTION_OK FROM DUAL WHERE SYS_CONTEXT('USERENV','CURRENT_SCHEMA') = :schema",
        { schema },
      );
      return row?.CONNECTION_OK === 1;
    } catch { return false; }
  }
  async onApplicationShutdown() { if (this.pool) { await this.pool.close(10); this.pool = undefined; } }
}
