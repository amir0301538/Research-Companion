import { OracleCatalogRepository } from '../apps/academic-service/src/oracle-catalog.repository';
import { OracleService, queryWithScholarIdentity, scholarIdProjection } from '../libs/database/src';
import { scholarImageIdentity } from '../libs/contracts/src';

const publicProfile = 'https://scholar.google.com/citations?hl=en&user=ePtc8qbpdVQC';
const missingColumn = () => new Error('ORA-00904: "S"."GOOGLE_SCHOLAR_ID": invalid identifier');

describe('optional scholar image identity in Oracle', () => {
  it('keeps academic results and pagination when the optional column is absent', async () => {
    const query = jest.fn()
      .mockResolvedValueOnce([{ TOTAL: 2 }])
      .mockRejectedValueOnce(missingColumn())
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        { ID: '1', NAME: 'First scholar', UNIVERSITY_NAME: 'First university', H_INDEX: 76, SOURCE_URL: publicProfile },
        { ID: '2', NAME: 'Second scholar', UNIVERSITY_NAME: 'Second university', H_INDEX: 64, SOURCE_URL: null },
      ])
      .mockResolvedValueOnce([]);
    const catalog = new OracleCatalogRepository({ query } as unknown as OracleService);
    const result = await catalog.list({ type: 'researchers', page: 1, limit: 10, sortBy: 'hIndex', sortOrder: 'desc' });
    expect(result).toMatchObject({
      source: 'oracle', pagination: { page: 1, limit: 10, total: 2, totalPages: 1 },
      data: [
        { id: '1', name: 'First scholar', universityName: 'First university', hIndex: 76, googleScholarId: 'ePtc8qbpdVQC' },
        { id: '2', name: 'Second scholar', universityName: 'Second university', hIndex: 64, googleScholarId: null },
      ],
    });
    expect(query.mock.calls[3][0]).toBe(query.mock.calls[1][0].replace('s.GOOGLE_SCHOLAR_ID AS', 'CAST(NULL AS VARCHAR2(255)) AS'));
    expect(query.mock.calls[3][1]).toEqual(query.mock.calls[1][1]);
    expect(query).toHaveBeenCalledTimes(5);
  });

  it('caches the optional-column miss and propagates unrelated Oracle SQL errors', async () => {
    const query = jest.fn().mockRejectedValueOnce(missingColumn()).mockResolvedValueOnce([]).mockResolvedValueOnce([]).mockResolvedValueOnce([]);
    const oracle = { query } as unknown as OracleService;
    const sql = (hasColumn: boolean) => `SELECT ${scholarIdProjection(hasColumn,'s')} FROM SCHOLARS s`;
    await queryWithScholarIdentity(oracle, sql);
    await queryWithScholarIdentity(oracle, sql);
    expect(query.mock.calls.map(([statement]) => statement)).toEqual([sql(true), "SELECT COLUMN_NAME FROM USER_TAB_COLUMNS WHERE TABLE_NAME='SCHOLARS_EXT' AND COLUMN_NAME IN ('SCHOLAR_ID','GOOGLE_SCHOLAR_ID')", sql(false), sql(false)]);

    const error = new Error('ORA-00904: "S"."H_INDEX": invalid identifier');
    const badQuery = jest.fn().mockRejectedValue(error);
    await expect(queryWithScholarIdentity({ query: badQuery } as unknown as OracleService, sql)).rejects.toThrow(error);
    expect(badQuery).toHaveBeenCalledTimes(1);
  });

  it('prefers a valid column ID and only accepts an unambiguous stored Google Scholar user URL', () => {
    expect(scholarImageIdentity('hLo8OiYAAAAJ', publicProfile)).toEqual({ googleScholarId: 'hLo8OiYAAAAJ' });
    expect(scholarImageIdentity(null, publicProfile)).toEqual({ googleScholarId: 'ePtc8qbpdVQC' });
    for (const url of [`${publicProfile}&user=hLo8OiYAAAAJ`, publicProfile.replace('scholar.google.com','example.test'), null]) {
      expect(scholarImageIdentity(null, url)).toEqual({ googleScholarId: null });
    }
  });
});
