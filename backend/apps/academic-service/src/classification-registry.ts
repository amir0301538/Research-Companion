import { ClassificationPublication } from '@app/contracts';
import { createHash } from 'node:crypto';

export const hash = (value: string | Buffer) => createHash('sha256').update(value).digest('hex');
export const contentDigest = (row: ClassificationPublication) => hash(JSON.stringify([row.id, row.title, row.abstract, row.description]));
export const autoPolicyDigest = (policy: string, taxonomy: string) =>
 hash(JSON.stringify(['COMPUTING_INCREMENTAL_NULL_ONLY_V1', policy, taxonomy]));

export type ProcessingOutcome = 'CLASSIFIED' | 'OUT_OF_DOMAIN' | 'REVIEW_REQUIRED' | 'UNPROCESSED' | 'PROCESSING_FAILED';
export type RegistryEntry = {
 contentDigest: string; version: string; outcome: ProcessingOutcome; timestamp: string; reason?: string;
 mode?: 'full' | 'incremental'; proposed?: boolean; attempts?: number; retryAt?: number;
 policyVersion?: string; taxonomyVersion?: string; modelRevision?: string; runId?: string;
 domain?: 'IN_DOMAIN' | 'OUT_OF_DOMAIN' | 'UNCERTAIN';
};
export type Registry = Record<string, RegistryEntry>;

export function selectPending(publications: ClassificationPublication[], registry: Registry, version: string,
 automaticWrite: boolean, retryOnly = false, now = Date.now()) {
 return publications.filter(row => {
  if (row.areaId !== null) return false;
  const entry = registry[row.id];
  const current = entry && entry.version === version && entry.contentDigest === contentDigest(row);
  if (!current) return !retryOnly;
  if (entry.outcome === 'PROCESSING_FAILED') return retryOnly || ((entry.attempts ?? 0) < 3 && (entry.retryAt ?? 0) <= now);
  return !retryOnly && automaticWrite && entry.mode === 'incremental' && entry.proposed === true;
 });
}
