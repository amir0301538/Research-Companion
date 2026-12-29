import { Injectable, Logger, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

function backendRoot() {
  const candidates = [resolve('.'), resolve(__dirname, '../../..'), resolve(__dirname, '../../../..')];
  return candidates.find((dir) => existsSync(resolve(dir, 'scripts/run-area-enrichment.cjs'))) || resolve('.');
}

@Injectable()
export class AreaSuggestionService implements OnApplicationBootstrap, OnApplicationShutdown {
  private readonly log = new Logger(AreaSuggestionService.name);
  private running = false;
  private timer?: NodeJS.Timeout;

  constructor(private readonly config: ConfigService) {}

  onApplicationBootstrap() {
    if (this.config.get('DATA_MODE') !== 'oracle') {
      this.log.log('Area suggestion skipped: DATA_MODE is not oracle.');
      return;
    }
    if (this.config.get('AREA_SUGGESTION_AUTO_ENABLED') === 'false') {
      this.log.log('Area suggestion skipped: AREA_SUGGESTION_AUTO_ENABLED=false.');
      return;
    }
    this.log.log('Area suggestion code loaded. Startup check and 60-second recheck are enabled.');
    setImmediate(() => {
      void this.run('startup');
    });
    this.timer = setInterval(() => {
      void this.run('poll');
    }, 60_000);
    this.timer.unref();
  }

  onApplicationShutdown() {
    if (this.timer) clearInterval(this.timer);
  }

  private run(trigger: 'startup' | 'manual' | 'poll') {
    if (this.running) {
      this.log.warn(`Area suggestion already running; overlapping ${trigger} start ignored.`);
      return Promise.resolve();
    }
    this.running = true;
    this.log.log(`Area suggestion started (${trigger}). Checking scholars, model suggestions, and publication classification.`);
    const root = backendRoot();
    const script = resolve(root, 'scripts/run-area-enrichment.cjs');
    return new Promise<void>((resolvePromise) => {
      const child = spawn(process.execPath, [script, trigger === 'startup' ? '--startup' : trigger === 'poll' ? '--poll' : '--manual'], {
        cwd: root,
        env: process.env,
        windowsHide: true,
      });
      child.stdout.on('data', (chunk) => {
        for (const line of String(chunk).split(/\r?\n/).filter(Boolean)) this.log.log(line);
      });
      child.stderr.on('data', (chunk) => {
        for (const line of String(chunk).split(/\r?\n/).filter(Boolean)) this.log.warn(line);
      });
      child.on('error', (error) => {
        this.running = false;
        this.log.error(`Area suggestion failed to start: ${error.message}`);
        resolvePromise();
      });
      child.on('close', (code) => {
        this.running = false;
        if (code === 0) this.log.log(`Area suggestion finished (${trigger}).`);
        else this.log.error(`Area suggestion exited with code ${code}. The API remains available.`);
        resolvePromise();
      });
    });
  }
}
