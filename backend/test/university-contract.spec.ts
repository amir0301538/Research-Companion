import { OracleCatalogRepository } from '../apps/academic-service/src/oracle-catalog.repository';
import { Phase2Controller } from '../apps/api-gateway/src/phase2.controller';
import { AcademicClient } from '../apps/api-gateway/src/academic-client.service';
import { AnalyticsClient } from '../apps/api-gateway/src/analytics-client.service';
import { OracleService } from '../libs/database/src';
import { PHASE2 } from '../libs/contracts/src';

describe('university summary contract (unit fixtures, not live acceptance)', () => {
  it('preserves genuine zero counts and explicit unavailable values for a future university', async () => {
    const query = jest.fn().mockResolvedValueOnce([{ TOTAL: 1 }]).mockResolvedValueOnce([
      { ID: '700001', NAME: 'Future university', SCHOLARS: 0, PUBLICATIONS: 0, CITATIONS: null, KNOWN_CITATIONS: 0, AVERAGE_SCHOLAR_H_INDEX: null },
    ]).mockResolvedValueOnce([]);
    const result = await new OracleCatalogRepository({ query } as unknown as OracleService).detail({ type: 'universities', id: '700001' });
    expect(JSON.parse(JSON.stringify(result))).toMatchObject({ id: '700001', scholars: 0, researchers: 0, publications: 0, citations: null, knownCitationCount: 0, averageScholarHIndex: null });
    expect(query.mock.calls[1][1]).toMatchObject({ entityId: '700001', limit: 1 });
  });

  it('uses database totals independently of paginated relationship rows', async () => {
    const query = jest.fn().mockResolvedValueOnce([{ TOTAL: 120 }]).mockResolvedValueOnce([{ ID: '99', NAME: 'Scholar' }]).mockResolvedValueOnce([]);
    const result = await new OracleCatalogRepository({ query } as unknown as OracleService).list({ type: 'researchers', universityId: '700001', page: 2, limit: 1 });
    expect(result.data).toHaveLength(1);
    expect(result.pagination).toMatchObject({ total: 120, page: 2, totalPages: 120 });
    expect(query.mock.calls[0][0]).toContain('s.HEI_ID = TO_NUMBER(:university)');
    expect(query.mock.calls[0][0]).not.toContain('s.SCHOLAR_PROFILE_URL IS NOT NULL');
  });

  it('preserves the actual flat academic and nested analytics contracts at the Gateway boundary', async () => {
    const entity = { id: '700001', scholars: 2, publications: 5, citations: 11, averageScholarHIndex: 4.5 };
    const catalogue = { data: [entity], pagination: { page: 1, limit: 1, total: 1, totalPages: 1 }, source: 'oracle' };
    const metrics = { entity: { id: entity.id }, collectedResearcherCount: 2, uniquePublicationCount: 5, publicationCitations: { knownTotal: 11, knownCount: 4, unknownCount: 1 }, averageScholarHIndex: 4.5 };
    const request = jest.fn(async (pattern: string) => pattern === PHASE2.catalog ? catalogue : entity);
    const analyticsRequest = jest.fn(async () => metrics);
    const controller = new Phase2Controller({ request } as unknown as AcademicClient, { request: analyticsRequest } as unknown as AnalyticsClient);
    expect(JSON.parse(JSON.stringify(await controller.list('universities', { limit: 1 })))).toEqual(catalogue);
    expect(JSON.parse(JSON.stringify(await controller.detail('universities', entity.id)))).toEqual(entity);
    expect(JSON.parse(JSON.stringify(await controller.metrics('universities', entity.id)))).toEqual(metrics);
    expect(request).toHaveBeenCalledWith(PHASE2.detail, { type: 'universities', id: entity.id });
  });
});
