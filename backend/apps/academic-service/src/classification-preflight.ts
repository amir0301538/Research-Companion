import { ClassificationArea, ClassificationCounts, ClassificationPreflight, ClassificationPublication } from '@app/contracts';
import { RpcException } from '@nestjs/microservices';
import { createHash } from 'node:crypto';

export const classificationId = /^[1-9][0-9]{0,37}$/;
export const classificationError = (code: string, message: string) => new RpcException({ code, message });

export function fingerprint(rows: unknown[][]) {
 return createHash('sha256').update(JSON.stringify(rows), 'utf8').digest('hex');
}

export function reconcile(counts: ClassificationCounts, publications: ClassificationPublication[], areas: ClassificationArea[], extractedAt: string): ClassificationPreflight {
 const publicationIds = new Set(publications.map(row => row.id));
 const areaIds = new Set(areas.map(row => row.id));
 const classified = publications.filter(row => row.areaId !== null).length;
 if (publications.length !== counts.total || publicationIds.size !== counts.total
  || classified !== counts.classified || publications.length - classified !== counts.unclassified) {
  throw classificationError('CLASSIFICATION_CONFLICT', `Oracle publication preflight failed. Counted ${counts.total}, extracted ${publications.length}, unique ${publicationIds.size}, classified ${classified}/${counts.classified}, unclassified ${publications.length - classified}/${counts.unclassified}.`);
 }
 if (areas.length !== counts.areas || areaIds.size !== counts.areas) {
  throw classificationError('CLASSIFICATION_CONFLICT', `Oracle taxonomy preflight failed. Counted ${counts.areas}, extracted ${areas.length}, unique ${areaIds.size}.`);
 }
 if ([...publicationIds, ...areaIds].some(id => typeof id !== 'string' || !classificationId.test(id))
  || publications.some(row => row.areaId !== null && !areaIds.has(row.areaId))
  || areas.some(row => typeof row.name !== 'string' || !row.name.trim())) {
  throw classificationError('CLASSIFICATION_CONFLICT', 'Oracle preflight found an invalid publication ID, area ID, missing canonical name, or unknown existing assignment.');
 }
 // Tuple field order and UTF-8 encoding are part of the Python worker protocol.
 return { ...counts, version: 1, extractedAt, extractedPublications: publications.length, uniquePublications: publicationIds.size,
  extractedAreas: areas.length, uniqueAreas: areaIds.size,
  corpusDigest: fingerprint(publications.map(row => [row.id, row.title, row.abstract, row.description, row.areaId])),
  taxonomyDigest: fingerprint(areas.map(row => [row.id, row.name, row.category, row.description])) };
}
