export const CLASSIFICATION = 'academic.publication-classification';
export const CLASSIFICATION_MODEL = 'sentence-transformers/all-MiniLM-L6-v2';
export const CLASSIFICATION_SOURCE = 'LIVE_ORACLE';

export interface ClassificationCounts {
  total: number;
  classified: number;
  unclassified: number;
  areas: number;
  eligibleScholars: number;
  associatedScholars: number;
}

export interface ClassificationPreflight extends ClassificationCounts {
  version: 1;
  extractedAt: string;
  extractedPublications: number;
  uniquePublications: number;
  extractedAreas: number;
  uniqueAreas: number;
  corpusDigest: string;
  taxonomyDigest: string;
}

export interface ClassificationPublication {
  id: string;
  title: string | null;
  abstract: string | null;
  description: string | null;
  areaId: string | null;
}

export interface ClassificationArea {
  id: string;
  name: string;
  category: string | null;
  description: string | null;
}

export interface ClassificationSnapshot {
  source: typeof CLASSIFICATION_SOURCE;
  preflight: ClassificationPreflight;
  publications: ClassificationPublication[];
  areas: ClassificationArea[];
}
