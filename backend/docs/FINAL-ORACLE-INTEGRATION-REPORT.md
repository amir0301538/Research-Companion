# Oracle integration checkpoint

27 November 2026

## Verified database

Oracle SQL Developer executed read-only queries against Oracle AI Database 26ai Free `23.26.3.0.0`. The session user and current schema were both `RESEARCH_COMPANION`. Oracle reported service `freepdb1` in PDB `FREEPDB1`. The installed network configuration lists `127.0.0.1:1521/FREEPDB1` for that service.

The application connection remains blocked from this terminal. A TCP probe to `127.0.0.1:1521` returned `EACCES` and the listener utility returned `TNS-12546`. The application's private `backend/.env` also still parsed without the three Oracle connection settings. No live node-oracledb pool, login, application write, schema modification, or database administration operation was executed. The installed node-oracledb version is `26.0.0`. Thin is the expected driver mode. [Driver compatibility](https://node-oracledb.readthedocs.io/en/latest/user_guide/installation.html)

## Physical schema and Logical Design V2

All 15 physical entities are present. The checker found zero differences for its supported type, length, precision, nullability, identity, virtual-column, key and relationship comparisons. Live dictionary queries also returned enabled foreign keys with matching parent column positions, check constraints, indexes, object names and session privileges. The session has `CREATE SESSION`, `CREATE SEQUENCE`, `CREATE TABLE`, and `CREATE VIEW`. It owns the inspected tables. `SCHOLARS.STATUS` is virtual. The existing backup DDL uses older terms and keys, including `HEIS_RANKING`, `TOTAL_PUBLICATIONS`, and legacy recommendation fields.

| Physical table | V2 columns present | Live rows | Enabled primary key |
| --- | ---: | ---: | --- |
| `HEIS` | 5 | 4 | `HEI_ID` |
| `SCHOLARS` | 12 | 4 | `SCHOLAR_ID` |
| `PUBLICATIONS` | 7 | 178 | `PUBLICATION_ID` |
| `SCHOLAR_PUBLICATIONS` | 2 | 178 | `SCHOLAR_ID, PUBLICATION_ID` |
| `ADMIN` | 5 | 0 | `ADMIN_ID` |
| `RESEARCH_AREAS` | 6 | 13 | `RESEARCH_AREA_ID` |
| `SCHOLAR_RESEARCH_AREAS` | 3 | 14 | `SCHOLAR_ID, RESEARCH_AREA_ID` |
| `RESEARCH_TREND` | 5 | 0 | `RESEARCH_AREA_ID, TREND_YEAR_MONTH` |
| `AREA_HEIS_RANKING` | 6 | 0 | `HEI_ID, RESEARCH_AREA_ID, RANK_YEAR_MONTH` |
| `RECOMMENDED_SCHOLARS` | 4 | 0 | `SCHOLAR_ID, RESEARCH_AREA_ID, RECOMMENDED_SCHOLAR_ID, RECOMMENDED_AT` |
| `RECOMMENDED_PUBLICATIONS` | 4 | 0 | `SCHOLAR_ID, RESEARCH_AREA_ID, RECOMMENDED_PUBLICATION_ID, RECOMMENDED_AT` |
| `RECOMMENDED_HEIS` | 4 | 0 | `SCHOLAR_ID, RESEARCH_AREA_ID, HEI_ID, RECOMMENDED_AT` |
| `RESEARCH_INTERESTS` | 2 | 0 | `SCHOLAR_ID, RESEARCH_AREA_ID` |
| `FAVOURITE_SCHOLARS` | 3 | 0 | `SCHOLAR_ID, FAVOURITE_SCHOLAR_ID` |
| `FAVOURITE_PUBLICATIONS` | 3 | 0 | `SCHOLAR_ID, PUBLICATION_ID` |

## Live read results

| Query | Observed result |
| --- | --- |
| Connectivity and session identity | DUAL returned 1 and reported the schema, user, PDB and service above. |
| Discovery eligibility | 4 scholars qualify through profile URLs or authorship. All 4 have profile URLs and h-index values. |
| Publication coverage | 178 publications and 178 authorship links. Recorded years span 2005–2027 over 21 groups. One year is missing. The 2027 value is stored in Oracle. |
| Publication citations | 2,861 citations across 136 publications with known values. 42 values are missing. |
| Area associations | 14 scholar–area links. Zero publications have a research area assignment. |
| Ranking and comparison SQL checks | The sample researcher ranking returned four rows. The checked pair of HEIs had 148 linked publications summed across the two institutions. |
| Recommendation associations | One checked linked area returned one eligible scholar, zero assigned publications, and one affiliated HEI. |
| Stored analytics | Area-trend and HEI-ranking tables contain zero rows. |
| Accounts and personalization | Zero administrators, zero scholar rows with both email and a hash, and zero preferences or recommendation history rows. No account data or hash was exported. |

These are SQL Developer checks using read-only representative statements. Repository mapping, binds and transaction behavior were exercised by driver-mocked tests. Full Oracle-backed gateway execution and live write behavior remain unverified.

## Implemented application changes

- Catalog filters use named binds for multiple universities, statuses, venue, year ranges and citation conditions. The compatibility university and related-record routes use Oracle catalog queries in Oracle mode.
- Analytics adds Oracle entity metrics, comparisons, rankings, stored area trend periods and area HEI ranking periods. Publication coverage uses existence predicates so a coauthored paper counts once per assessed entity. Global recorded scholar metrics are independent of collected publication coverage. Recorded ranking ties use competition ranking. Stored scores and growth rates are displayed as recorded.
- Registration uses the verified identity key and unique email constraint, checks case-insensitive collisions, and stores only a bcrypt hash. The registered account receives no fabricated academic metrics. Scraped profiles cannot be claimed on collision.
- Authenticated interests and favourites use the scholar ID derived from the session. Favourites have Oracle timestamps. Interests have no timestamp in the physical table. The live write flag remains disabled. No administrator was provisioned.
- Health probes check that the Oracle connection is in the configured schema. A healthy response reports reachability and does not certify untested routes.
- Recommendations retain the existing prospective association rule with evidence from research-area membership and publication assignments. No academic accuracy scores or relevance validation were produced. Recipient-owned recommendation history persistence still needs an explicit recording flow.

## Resume

In the project’s private `backend/.env`, set `ORACLE_USER=RESEARCH_COMPANION`, use the configured endpoint `ORACLE_CONNECT_STRING=127.0.0.1:1521/freepdb1`, and enter the existing password privately. Quote it in dotenv syntax if it contains a hash sign or leading or trailing whitespace. Keep `DATA_MODE=mock` and writes disabled for the first check. Run this statement from regular Windows PowerShell with the backend as the working directory.

```powershell
node scripts/check-logical-schema.cjs --physical > oracle-driver-metadata.log
```

The metadata export filenames are Git-ignored. The existing SQL Developer outputs are local evidence. After the pool probe succeeds, set `DATA_MODE=oracle` with writes still disabled, start the application, verify each gateway route, and then approve isolated test accounts and a recovery procedure before enabling write tests.

An initial administrator needs an explicitly approved, designated identity. The schema owner can provision that identity with a locally generated bcrypt hash and a parameterized insert into `ADMIN`, using an approved backup and a controlled transaction. Verify the new account through the designated admin login and check that ordinary scholar tokens are denied admin access. No administrator setup was run.

