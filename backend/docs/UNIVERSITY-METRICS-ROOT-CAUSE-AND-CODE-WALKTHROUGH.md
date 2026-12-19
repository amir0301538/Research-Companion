# University metrics: root cause and code walkthrough

Verified on 6 December 2026, Pakistan time. Project: C:\Users\Computer House\Documents\Research companion FYP\Project.

## 1. Executive summary — simple explanation first

The database has the numbers. The running Academic service sends the university name and location but leaves the four summary numbers out. React cannot display numbers that are missing from the response. The scholar and publication lists work because they make different requests, whose relationship queries still work.

The existing source SQL and compiled bundles already contain the aggregate implementation. This task did not rewrite those correct aggregates or invent a frontend count. It confirmed the runtime/source mismatch using direct Oracle, direct TCP service calls, Gateway responses and real Chrome. It also corrected a separate presentation problem: a broken response now produces a visible load-error notice and limited console diagnostics, rather than looking indistinguishable from legitimately unavailable observations.

**Live metrics are NOT fixed in the running backend yet.** A coordinated backend refresh remains blocked by Oracle session visibility and fresh process-safety verification. No backend, frontend, Oracle or NLP process was stopped/restarted. No academic record/schema or automation setting was changed.

## 2. Current issue and independently observed evidence

The live audit started at 2026-12-06T08:07:12.137Z and examined all 15 universities. 551 layer checks completed; 270 failed. Every current-source SQL metric matched the independent Oracle computation. Every running Academic catalogue/detail omitted all four fields. Analytics returned correct counts/citations but omitted the mean. Gateway responses matched these direct service defects.

| Evidence layer | Passed field/check comparisons | Failed |
| --- | ---: | ---: |
| current source SQL executed in Oracle | 60 | 0 |
| Academic catalogue | 0 | 60 |
| Academic detail | 0 | 60 |
| Gateway catalogue | 0 | 60 |
| Gateway detail | 0 | 60 |
| direct Analytics | 45 | 15 |
| Gateway analytics | 45 | 15 |
| Gateway related pagination.total | 30 | 0 |
| Gateway page 2 total stays database backed | 28 | 0 |
| Gateway page 2 is a different record | 28 | 0 |
| Gateway rankings researchers | 15 | 0 |
| Gateway rankings publications | 15 | 0 |
| Gateway rankings citations | 15 | 0 |

Fresh Air University Oracle evidence is {"scholars":8,"publications":1967,"citations":70250,"averageScholarHIndex":28.75}. Its 1968 authorship links correspond to 1967 unique publications. 1303 publication citation values are present; 664 are missing. All 8 associated scholars have h-index values in this snapshot.

## 3. Confirmed root cause versus inference

**Confirmed:** the data is absent in the running Academic response before the Gateway. Current source SQL executes successfully in Oracle and returns the required numbers. Current on-disk Academic/Analytics bundles contain averageScholarHIndex and AVG SQL. The frontend binds the established flat detail fields correctly. There is no Gateway projection stripping the numbers, and this is not an Oracle affiliation failure or a nested-object binding error.

**Deployment diagnosis:** the running service behavior does not match the checked source/bundle contract. Previous native ownership evidence established the exact compiled entries under backend npm run start:dev / concurrently --kill-others; those processes started before the bundles were rebuilt. That supports stale in-memory service code. Fresh CIM creation-time inspection is still denied in Codex, so an exact current runtime build hash or newly observed PID is not claimed. The actual mismatch is independently reproduced through TCP, without relying on historical PIDs.

The current source query was executed by the read-only verifier, not secretly injected into the old process. There is no runtime SQL trace proving the old service executes the new aggregate query; its incompatible JSON indicates otherwise. No server was bootstrapped merely to manufacture a passing response.

## 4. Working lists compared with broken summaries

| UI responsibility | Actual HTTP request | Repository logic |
| --- | --- | --- |
| Profile entity/summary | GET /api/v1/catalog/universities/:id | OracleCatalogRepository.detail -> list with entityId -> map |
| Directory cards | GET /api/v1/catalog/universities?page=...&limit=... | OracleCatalogRepository.list(universities) |
| Affiliated scholars | GET /api/v1/catalog/universities/:id/researchers/page?page=...&limit=10 | relatedPage -> SCHOLARS.HEI_ID affiliation predicate |
| Linked publications | GET /api/v1/catalog/universities/:id/publications/page?page=...&limit=10 | relatedPage -> PUBLICATIONS with authorship/affiliation EXISTS |
| Analytics/comparison | GET /api/v1/analytics/universities/:id; GET /api/v1/compare/universities?ids=... | OracleAnalyticsRepository.metrics/compare |
| Rankings | GET /api/v1/rankings/universities?metric=researchers/publications/citations | OracleAnalyticsRepository.ranking |

RelatedRecords uses page.entity.id to fetch its own relationship page. It does not take summary counts from its array length. PageController retrieves the detail, keys state by type plus ID, aborts obsolete requests, and hides an old record while the new ID loads. The summaries use page.entity.scholars/publications/citations/averageScholarHIndex. These are deliberately separate data paths.

**frontend/src/components/common/PageController.jsx, approximately line 91**

```javascript
  const detailKey = `${detailType}:${entityId}`;
  const [detailState, setDetailState] = useState({});
  const [detailAttempt, setDetailAttempt] = useState(0);
  useEffect(() => {
    if (!useRemoteDetail || !entityId) return;
    const controller = new AbortController();
    const pathType =
      detailType === "researchAreas" ? "research-areas" : detailType;
    api
      .get(`/catalog/${pathType}/${encodeURIComponent(entityId)}`, {
        signal: controller.signal,
      })
      .then(({ data }) => setDetailState({ key: detailKey, data }))
      .catch((failure) => {
        if (!controller.signal.aborted)
          setDetailState({
            key: detailKey,
            error:
              failure.response?.status === 404 ? "not-found" : "unavailable",
          });
      });
    return () => controller.abort();
  }, [useRemoteDetail, detailType, entityId, detailKey, detailAttempt]);
  const entity = useRemoteDetail
    ? detailState.key === detailKey
      ? detailState.data
      : null
    : detailType
      ? records.find((record) => record.id === entityId)
      : null;
  const editingInterests = [
```

**frontend/src/components/cards/RelatedRecords.jsx, approximately line 45**

```javascript
    api
      .get(
        `/catalog/${source}/${encodeURIComponent(entity.id)}/${target}/page`,
        { params: { page: current, limit: 10 }, signal: controller.signal },
      )
      .then(({ data }) => setRequest({ key, data }))
      .catch(() => {
        if (!controller.signal.aborted) setRequest({ key, error: true });
      });
    return () => controller.abort();
  }, [remote, source, entity?.id, target, key, attempt, current]);
  let visible = records;
  if (entity && page.name === "scholar_profile_details")
    visible = records.filter((record) =>
      type === "publications"
        ? record.researcherId === entity.id
        : type === "researchAreas"
```

The precise related-page request is in RelatedRecords.useEffect, approximately lines 44–59. Its total comes from the database-backed pagination object, not the currently visible ten rows.

## 5. Physical schema and eligibility policy

USER_TAB_COLUMNS and USER_CONSTRAINTS/USER_CONS_COLUMNS were queried read-only; the complete results are in university-metrics-live.json. Relevant identifiers are HEIS.HEI_ID, SCHOLARS.SCHOLAR_ID/HEI_ID/H_INDEX, PUBLICATIONS.PUBLICATION_ID/CITATION_COUNT, SCHOLAR_PUBLICATIONS.SCHOLAR_ID/PUBLICATION_ID and SCHOLAR_RESEARCH_AREAS.SCHOLAR_ID/RESEARCH_AREA_ID. No identifiers were guessed or added.

The verified primary/foreign-key relationships are:

| Table | Column | Constraint type | Referenced table/column | Status |
| --- | --- | --- | --- | --- |
| HEIS | HEI_ID | P |  | ENABLED |
| PUBLICATIONS | RESEARCH_AREA_ID | R | RESEARCH_AREAS.RESEARCH_AREA_ID | ENABLED |
| PUBLICATIONS | PUBLICATION_ID | P |  | ENABLED |
| SCHOLARS | HEI_ID | R | HEIS.HEI_ID | ENABLED |
| SCHOLARS | SCHOLAR_ID | P |  | ENABLED |
| SCHOLAR_PUBLICATIONS | PUBLICATION_ID | R | PUBLICATIONS.PUBLICATION_ID | ENABLED |
| SCHOLAR_PUBLICATIONS | SCHOLAR_ID | R | SCHOLARS.SCHOLAR_ID | ENABLED |
| SCHOLAR_PUBLICATIONS | SCHOLAR_ID | P |  | ENABLED |
| SCHOLAR_PUBLICATIONS | PUBLICATION_ID | P |  | ENABLED |
| SCHOLAR_RESEARCH_AREAS | RESEARCH_AREA_ID | R | RESEARCH_AREAS.RESEARCH_AREA_ID | ENABLED |
| SCHOLAR_RESEARCH_AREAS | SCHOLAR_ID | R | SCHOLARS.SCHOLAR_ID | ENABLED |
| SCHOLAR_RESEARCH_AREAS | SCHOLAR_ID | P |  | ENABLED |
| SCHOLAR_RESEARCH_AREAS | RESEARCH_AREA_ID | P |  | ENABLED |

The associated-scholar policy is **every SCHOLARS row with the selected HEI_ID**, matching the university-related list. The global discovery catalogue excludes accounts without a public profile or publication link only when there is no university/relationship scope. Applying that global filter to university counts would disagree with the university relationship list. Research-area joins are not used to decide whether an affiliated scholar exists.

## 6. Existing production SQL — retained, not rewritten

File: backend/libs/database/src/academic-metrics.ts (database utility, approximately lines 1–17). This was already correct before this task and remains unchanged:

```typescript
// Correlated subqueries keep independent relationships from multiplying one another.
export const universityPublications = `EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS usp JOIN SCHOLARS us ON us.SCHOLAR_ID = usp.SCHOLAR_ID WHERE us.HEI_ID = h.HEI_ID AND usp.PUBLICATION_ID = up.PUBLICATION_ID)`;
export const universityMetricColumns = `
 (SELECT COUNT(*) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID) AS SCHOLARS,
 (SELECT COUNT(*) FROM PUBLICATIONS up WHERE ${universityPublications}) AS PUBLICATIONS,
 (SELECT SUM(up.CITATION_COUNT) FROM PUBLICATIONS up WHERE ${universityPublications}) AS CITATIONS,
 (SELECT COUNT(up.CITATION_COUNT) FROM PUBLICATIONS up WHERE ${universityPublications}) AS KNOWN_CITATIONS,
 (SELECT AVG(us.H_INDEX) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID) AS AVERAGE_SCHOLAR_H_INDEX,
 (SELECT TO_CHAR(us.SCHOLAR_ID) FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID ORDER BY us.SCHOLAR_ID FETCH FIRST 1 ROW ONLY) AS RESEARCHER_ID,
 (SELECT us.SCHOLAR_NAME FROM SCHOLARS us WHERE us.HEI_ID = h.HEI_ID ORDER BY us.SCHOLAR_ID FETCH FIRST 1 ROW ONLY) AS RESEARCHER_NAME`;
export const areaScholarCount = '(SELECT COUNT(DISTINCT sa.SCHOLAR_ID) FROM SCHOLAR_RESEARCH_AREAS sa JOIN SCHOLARS ars ON ars.SCHOLAR_ID = sa.SCHOLAR_ID WHERE sa.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID)';
export const areaUniversityCount = '(SELECT COUNT(DISTINCT ars.HEI_ID) FROM SCHOLAR_RESEARCH_AREAS sa JOIN SCHOLARS ars ON ars.SCHOLAR_ID = sa.SCHOLAR_ID WHERE sa.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID)';
```


The exact expanded production SELECT executed by the verifier is saved under sql.production in the JSON evidence. The independent query uses a different CTE layout, providing a separate check rather than comparing a function with itself:

```sql
WITH affiliated AS (
 SELECT SCHOLAR_ID, HEI_ID, H_INDEX FROM SCHOLARS WHERE HEI_ID IS NOT NULL
), scholar_metrics AS (
 SELECT HEI_ID, COUNT(*) AS SCHOLARS, COUNT(H_INDEX) AS KNOWN_H_INDEX,
 AVG(H_INDEX) AS AVERAGE_H_INDEX FROM affiliated GROUP BY HEI_ID
), linked AS (
 SELECT DISTINCT a.HEI_ID, p.PUBLICATION_ID, p.CITATION_COUNT
 FROM affiliated a JOIN SCHOLAR_PUBLICATIONS sp ON sp.SCHOLAR_ID=a.SCHOLAR_ID
 JOIN PUBLICATIONS p ON p.PUBLICATION_ID=sp.PUBLICATION_ID
), publication_metrics AS (
 SELECT HEI_ID, COUNT(*) AS PUBLICATIONS, SUM(CITATION_COUNT) AS CITATIONS,
 COUNT(CITATION_COUNT) AS KNOWN_CITATIONS FROM linked GROUP BY HEI_ID
)
SELECT TO_CHAR(h.HEI_ID) AS ID, h.HEI_NAME AS NAME,
 NVL(s.SCHOLARS,0) AS SCHOLARS, NVL(s.KNOWN_H_INDEX,0) AS KNOWN_H_INDEX,
 s.AVERAGE_H_INDEX, NVL(p.PUBLICATIONS,0) AS PUBLICATIONS,
 p.CITATIONS, NVL(p.KNOWN_CITATIONS,0) AS KNOWN_CITATIONS,
 (SELECT COUNT(*) FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS ds ON ds.SCHOLAR_ID=sp.SCHOLAR_ID
  WHERE ds.HEI_ID=h.HEI_ID) AS AUTHORSHIP_LINKS
FROM HEIS h LEFT JOIN scholar_metrics s ON s.HEI_ID=h.HEI_ID
LEFT JOIN publication_metrics p ON p.HEI_ID=h.HEI_ID ORDER BY h.HEI_ID
```


### SQL explanation

- HEIS h is the outer row, so every result belongs to one selected university. The detail path adds h.HEI_ID = TO_NUMBER(:entityId), with a validated, bound ID. TO_CHAR returns a stable string ID for JSON and React keys. No SQL values are interpolated from user input.
- COUNT(*) over SCHOLARS counts one primary-key row per affiliated scholar. HEI_ID = h.HEI_ID is exactly the related-scholar relationship.
- The publication outer table is PUBLICATIONS. EXISTS answers whether at least one SCHOLAR_PUBLICATIONS -> SCHOLARS path reaches this university. It cannot multiply the outer publication row when two affiliated scholars share that paper. Counting publications and summing their citations therefore use the same deduplicated set.
- SUM(up.CITATION_COUNT) ignores missing citation values. A stored zero contributes zero; a NULL does not become a made-up zero. COUNT(up.CITATION_COUNT) reports coverage. If there are no known values, SUM is NULL and the UI says Not available; actual scholar/publication COUNT results remain zero when empty.
- AVG(us.H_INDEX) averages available stored scholar values, excluding NULL. It is not an institutional h-index, is not an average of displayed cards, and does not replace missing values with zero.
- The RESEARCHER_ID/RESEARCHER_NAME subqueries select a deterministic first associated scholar for the card's auxiliary label. They do not determine the totals.
- The independent affiliated CTE scopes scholars first. scholar_metrics groups by HEI_ID. linked applies DISTINCT to the university/publication pair and its one stored citation value before publication_metrics performs COUNT/SUM. LEFT JOIN retains institutions with no associated rows. NVL is used only for empty counts, not to invent h-index/citation observations.
- Research areas are attached in a separate batch for returned university IDs. Multiple area associations cannot inflate any metric. Aggregate expressions run within the catalogue page query; the UI does not issue one metric request per directory card.

The production OracleCatalogRepository.list and map implementations already return these values. detail delegates to list with limit=1; it does not have a separate incomplete mapper in current source.

**backend/apps/academic-service/src/oracle-catalog.repository.ts, approximately line 10**

```typescript
 universities:{from:'HEIS h',id:'h.HEI_ID',name:'h.HEI_NAME',select:`TO_CHAR(h.HEI_ID) AS ID, h.HEI_NAME AS NAME, h.SHORT_NAME AS SHORT_NAME, h.CITY AS CITY, h.LOCATION AS LOCATION, ${universityMetricColumns}`,sorts:{name:'h.HEI_NAME',scholars:'(SELECT COUNT(*) FROM SCHOLARS us WHERE us.HEI_ID=h.HEI_ID)',publications:`(SELECT COUNT(*) FROM PUBLICATIONS up WHERE ${universityPublications})`,citations:`(SELECT SUM(up.CITATION_COUNT) FROM PUBLICATIONS up WHERE ${universityPublications})`}},
 'research-areas':{from:'RESEARCH_AREAS a',id:'a.RESEARCH_AREA_ID',name:'a.AREA_NAME',select:'TO_CHAR(a.RESEARCH_AREA_ID) AS ID, a.AREA_NAME AS NAME, a.AREA_CATEGORY AS CATEGORY, ' + areaScholarCount + ' AS SCHOLARS, (SELECT COUNT(*) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID) AS PUBLICATIONS, (SELECT SUM(parea.CITATION_COUNT) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID) AS CITATIONS, ' + areaUniversityCount + ' AS UNIVERSITIES',sorts:{name:'a.AREA_NAME',scholars:areaScholarCount,publications:'(SELECT COUNT(*) FROM PUBLICATIONS parea WHERE parea.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID)'}}
```

**backend/apps/academic-service/src/oracle-catalog.repository.ts, approximately line 23**

```typescript
 if(type==='universities')return {...base,shortName:r.SHORT_NAME,city:r.CITY,location:r.LOCATION,scholars:r.SCHOLARS,researchers:r.SCHOLARS,publications:r.PUBLICATIONS,citations:r.CITATIONS,knownCitationCount:r.KNOWN_CITATIONS,averageScholarHIndex:r.AVERAGE_SCHOLAR_H_INDEX,researcherId:r.RESEARCHER_ID,researcherName:r.RESEARCHER_NAME,areaIds:[],areaNames:[]};
```

**backend/apps/academic-service/src/oracle-catalog.repository.ts, approximately line 141**

```typescript
 async detail(q:DetailRequest){const result=await this.list({type:q.type,page:1,limit:1},q.id);if(!result.data.length)throw new RpcException({code:'NOT_FOUND',message:'Record not found'});return result.data[0];}
 async relatedPage(q:{type:EntityType; id:string; related:EntityType; page?:number; limit?:number}){
  await this.detail({type:q.type,id:q.id});
  const key=`${q.type}:${q.related}`;
  const conditions:Record<string,string>={
   'researchers:publications':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sp.SCHOLAR_ID = TO_NUMBER(:parent))',
   'researchers:research-areas':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sr WHERE sr.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID AND sr.SCHOLAR_ID = TO_NUMBER(:parent))',
   'researchers:universities':'EXISTS (SELECT 1 FROM SCHOLARS sr WHERE sr.HEI_ID = h.HEI_ID AND sr.SCHOLAR_ID = TO_NUMBER(:parent))',
   'universities:researchers':'s.HEI_ID = TO_NUMBER(:parent)',
   'universities:publications':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sp.SCHOLAR_ID WHERE sp.PUBLICATION_ID = p.PUBLICATION_ID AND sr.HEI_ID = TO_NUMBER(:parent))',
   'universities:research-areas':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa JOIN SCHOLARS sr ON sr.SCHOLAR_ID = sa.SCHOLAR_ID WHERE sa.RESEARCH_AREA_ID = a.RESEARCH_AREA_ID AND sr.HEI_ID = TO_NUMBER(:parent))',
   'research-areas:researchers':'EXISTS (SELECT 1 FROM SCHOLAR_RESEARCH_AREAS sa WHERE sa.SCHOLAR_ID = s.SCHOLAR_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:parent))',
   'research-areas:publications':'p.RESEARCH_AREA_ID = TO_NUMBER(:parent)',
   'research-areas:universities':'EXISTS (SELECT 1 FROM SCHOLARS sr JOIN SCHOLAR_RESEARCH_AREAS sa ON sa.SCHOLAR_ID = sr.SCHOLAR_ID WHERE sr.HEI_ID = h.HEI_ID AND sa.RESEARCH_AREA_ID = TO_NUMBER(:parent))',
   'publications:researchers':'EXISTS (SELECT 1 FROM SCHOLAR_PUBLICATIONS sp WHERE sp.SCHOLAR_ID = s.SCHOLAR_ID AND sp.PUBLICATION_ID = TO_NUMBER(:parent))',
```


## 7. API contracts and endpoints

The established Academic fields are scholars, publications, citations and averageScholarHIndex (flat). Analytics intentionally uses collectedResearcherCount, uniquePublicationCount, publicationCitations.knownTotal and averageScholarHIndex. The verifier adapts these established shapes only for comparison; no production response is fabricated or rewritten.

| Method/path (prefix /api/v1) | Controller -> service/client -> repository | Request |
| --- | --- | --- |
| GET /catalog/universities | Phase2Controller.list -> AcademicClient.request(academic.catalog.list) -> CatalogController.list -> OracleCatalogRepository.list | CatalogQuery, type=universities |
| GET /catalog/universities/:id | Phase2Controller.detail -> AcademicClient.request(academic.catalog.detail) -> CatalogController.detail -> OracleCatalogRepository.detail | validated university ID |
| GET /catalog/universities/:id/:related/page | Phase2Controller.relatedPage -> academic.catalog.related.page -> CatalogController.relatedPage -> OracleCatalogRepository.relatedPage | id, related, page, limit |
| GET /analytics/universities/:id | Phase2Controller.metrics -> AnalyticsClient.request(analytics.entity.metrics) -> AnalyticsController.metrics -> OracleAnalyticsRepository.metrics | type=universities, id |
| GET /rankings/universities | Phase2Controller.ranking -> analytics.ranking -> OracleAnalyticsRepository.ranking | metric, page, limit, optional supported filters |
| GET /compare/universities | Phase2Controller.compare -> analytics.comparison -> OracleAnalyticsRepository.compare -> metrics for each ID | two to four unique IDs |

AcademicClient returns firstValueFrom(client.send(...)) without selecting response properties. ValidationPipe whitelists request DTOs, not arbitrary response fields. Entity is a broad TypeScript structural type; it does not perform runtime response projection. The frontend here is JSX/JavaScript, so there is no frontend TypeScript interface silently renaming these fields. The older University interface used by the legacy /universities route is not the profile binding; its hIndex field should not be confused with averageScholarHIndex. The profile never consumes that legacy institutional-hIndex name.

Current live Air University detail, directly from Academic and identically through Gateway:

```json
{
  "id": "3",
  "name": "Air University",
  "shortName": "AU",
  "city": "Islamabad",
  "location": null,
  "areaIds": []
}
```


Expected shape from the already implemented mapper, using freshly queried values (not a mocked response or a deployed response claim):

```json
{
  "id": "3",
  "name": "Air University",
  "scholars": 8,
  "publications": 1967,
  "citations": 70250,
  "averageScholarHIndex": 28.75
}
```


The actual Analytics response contains collectedResearcherCount=8, uniquePublicationCount=1967, publicationCitations={"knownTotal":70250,"knownCount":1303,"unknownCount":664}, but has no averageScholarHIndex property. This is another runtime/source mismatch; reading a different nested property cannot restore a property the service never sent.

## 8. Complete modified file inventory

| Exact relative path | Type | Modified/new function or component | Responsibility |
| --- | --- | --- | --- |
| frontend/src/utils/universityMetrics.js | new frontend utility | universityMetricIssues; reportUniversityMetricResponse | Distinguish missing/invalid fields from legitimate null/zero; emit bounded diagnostics. |
| frontend/src/components/common/UniversityMetricsNotice.jsx | new React component | UniversityMetricsNotice | Show an explicit load-error notice only for an invalid summary contract. |
| frontend/src/services/api.js | frontend HTTP client | api.interceptors.response.use | Diagnose successful-but-incomplete university responses without changing their data. |
| frontend/src/components/cards/UniversityCard.jsx | React directory card | UniversityCard | Insert the notice; retain existing metric bindings and layout. |
| frontend/src/pages/Universities/UniversityDetailsPage.jsx | React university profile | UniversityDetailsPage | Insert the same notice while preserving independent related records. |
| frontend/src/utils/universityMetrics.test.jsx | new frontend unit tests | university metric contract suite | Missing/null/zero/invalid values, privacy, related-page exclusion, independent records. |
| backend/scripts/verify-university-metrics.cjs | new read-only live verifier | main; productionColumns; check; http; rpc | Independent Oracle CTE, exact source SQL, direct Academic/Analytics TCP and Gateway comparisons for every university. |
| backend/test/university-contract.spec.ts | new backend unit tests | university summary contract suite | Future/empty university, pagination totals, flat/nested Gateway serialization. |
| backend/test/university-sql-regression.cjs | new read-only SQL unit tests | main; fixture | Execute the exact production aggregate against isolated CTE edge cases, with no inserted records. |
| frontend/tests/university-metrics-live.cjs | new live browser verifier | main; capture | Actual directory, every detail, tabs, refreshes and both origins; no interception. |

This document is new documentation. The existing ACADEMIC-DATA-REGRESSION-AND-PROFILE-REDESIGN-REPORT.md is updated with a pointer and measured results. output/university-metrics-20261206 contains evidence and the evidence-only document generator. No Academic/Analytics production TypeScript, production aggregate SQL, DTO, classification implementation, model or restart mechanism was changed in this task. Rebuilding compiled bundles for the requested checks is not a live restart.

## 9. Before/after: HTTP response diagnostics

File frontend/src/services/api.js; existing Axios API client. Previously a successful HTTP response was passed straight through, even if a university summary contract was incomplete. That is why missing fields silently reached formatNumber(undefined).

Before (actual saved source):
**output/university-metrics-20261206/before/api.js, approximately line 28**

```javascript
api.interceptors.response.use((response) => response, (error) => { if (error.response?.status === 401 && isCurrentSession(error.config)) { clearAccessToken(); if (typeof window !== 'undefined') window.dispatchEvent(new Event('research-companion:session-ended')); } return Promise.reject(error); });
```

After:
**frontend/src/services/api.js, approximately line 29**

```javascript
api.interceptors.response.use((response) => {
  reportUniversityMetricResponse(response.config?.url, response.data);
  return response;
}, (error) => { if (error.response?.status === 401 && isCurrentSession(error.config)) { clearAccessToken(); if (typeof window !== 'undefined') window.dispatchEvent(new Event('research-companion:session-ended')); } return Promise.reject(error); });
```


The new successful-response handler calls reportUniversityMetricResponse with only the endpoint and body, then returns the original response unchanged. It does not fill values, use a relationship array, call analytics as a workaround, or throw away valid related data. Existing authentication/error behavior remains intact. Its optional config access also supports ordinary test/adaptor responses with no URL metadata.

## 10. New validator and its reasoning

File frontend/src/utils/universityMetrics.js; previously no validator existed. Input is a university record or a public university catalogue/detail response. Output is an array of invalid field names, or a bounded console diagnostic. Both functions are shown completely:

```javascript
// Missing properties indicate a broken response contract; explicit null means unavailable data.
export function universityMetricIssues(record) {
  return ["scholars", "publications", "citations", "averageScholarHIndex"].filter(
    (field) => {
      const value = record?.[field];
      if ((field === "citations" || field === "averageScholarHIndex") && value === null)
        return false;
      return (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        (field !== "averageScholarHIndex" && !Number.isSafeInteger(value))
      );
    },
  );
}

export function reportUniversityMetricResponse(endpoint, payload) {
  const route = endpoint?.split("?")[0];
  if (!/^\/catalog\/universities(?:\/[^/]+)?$/.test(route || "")) return;
  const records = Array.isArray(payload?.data) ? payload.data : [payload];
  for (const record of records) {
    const fields = universityMetricIssues(record);
    if (fields.length)
      console.error("University summary metrics response is incomplete.", {
        endpoint: route,
        universityId: record?.id,
        fields,
      });
  }
}
```


Counts must be finite, nonnegative safe integers; a mean may be fractional. Explicit null is allowed only for citations and average h-index. Undefined, numeric strings, NaN, infinity and negative values signal an invalid contract. Reporting is limited to catalogue/detail endpoints: the scholar/publication relationship pages are deliberately excluded. Logs contain endpoint, public university ID and field names, never headers, tokens, passwords or the full record. This exposes the real contract failure rather than mislabelling it as genuine missing academic data.

## 11. Before/after: directory card

File frontend/src/components/cards/UniversityCard.jsx; component UniversityCard; input prop record. It still reads record.scholars/publications/citations/averageScholarHIndex and uses record.id for links. There is no copied metric state that could survive a record change.

Before:
**output/university-metrics-20261206/before/UniversityCard.jsx, approximately line 48**

```javascript
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm mb-space-md p-space-md rounded-lg bg-surface-container-low/60">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Scholars"}
            </span>
```

After:
**frontend/src/components/cards/UniversityCard.jsx, approximately line 49**

```javascript
        <UniversityMetricsNotice record={record} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm mb-space-md p-space-md rounded-lg bg-surface-container-low/60">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">
              {"Scholars"}
            </span>
```


Only the notice import and its placement were added. Metric values, navigation, formatter and visual design were retained. A good response creates no notice; a zero stays zero; nullable observations retain Not available. An incomplete response now clearly says the summary could not be loaded, while users can still open the university and its relationships.

## 12. Before/after: university details

File frontend/src/pages/Universities/UniversityDetailsPage.jsx; component UniversityDetailsPage. It consumes entity from PageContext and the current tab from URL search parameters. The four bindings were already correct and were not replaced by array counts or analytics guesses.

Before:
**output/university-metrics-20261206/before/UniversityDetailsPage.jsx, approximately line 54**

```javascript
      <AcademicMetrics
        items={[
          ["Associated scholars", entity.scholars, "group"],
          [
            "Unique linked publications",
            entity.publications,
            "menu_book",
            "Shared publications count once",
          ],
          [
            "Available publication citations",
            entity.citations,
            "format_quote",
            "Sum of known linked publication citations",
          ],
          [
            "Average Scholar H-index",
            entity.averageScholarHIndex,
            "query_stats",
            "Average of available scholar h-index values",
          ],
        ]}
      />
      <p className="text-sm text-slate-500 mb-6">
        Metrics describe records currently indexed in Research Companion. They
        do not represent the university’s complete research output.
      </p>
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7">
        <nav
```

After:
**frontend/src/pages/Universities/UniversityDetailsPage.jsx, approximately line 55**

```javascript
      <UniversityMetricsNotice record={entity} />
      <AcademicMetrics
        items={[
          ["Associated scholars", entity.scholars, "group"],
          [
            "Unique linked publications",
            entity.publications,
            "menu_book",
            "Shared publications count once",
          ],
          [
            "Available publication citations",
            entity.citations,
            "format_quote",
            "Sum of known linked publication citations",
          ],
          [
            "Average Scholar H-index",
            entity.averageScholarHIndex,
            "query_stats",
            "Average of available scholar h-index values",
          ],
        ]}
      />
      <p className="text-sm text-slate-500 mb-6">
        Metrics describe records currently indexed in Research Companion. They
        do not represent the university’s complete research output.
      </p>
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7">
        <nav
```


The extra component makes the request-contract error explicit. PageController still handles loading, failed HTTP requests and 404s. A 200 with missing fields is now distinguishable from a legitimate nullable metric. Changing university IDs causes a new keyed detail request; changing tabs causes an independent RelatedRecords request. Refresh makes real requests again. The browser verifier checked every university and reloaded each page on both origins; identity and refresh behavior worked, while the four metric display comparisons failed against the current old service responses.

## 13. New shared notice

File frontend/src/components/common/UniversityMetricsNotice.jsx; new presentation component, no state, effects or requests. Input is record; output is null for a valid metric contract or an accessible alert paragraph for an incomplete one:

```jsx
import { universityMetricIssues } from "../../utils/universityMetrics";

export default function UniversityMetricsNotice({ record }) {
  if (!universityMetricIssues(record).length) return null;
  return (
    <p role="alert" className="my-3 text-sm text-amber-800">
      University summary metrics could not be loaded. Related records remain
      available. Please refresh or try again later.
    </p>
  );
}
```


This component never supplies academic values. Its lack of copied state means it recomputes when the selected record changes. It does not turn a nullable mean into an error, and it does not replace the independent related-record sections.

## 14. Read-only verifier walkthrough

New backend/scripts/verify-university-metrics.cjs is a diagnostic CLI, not an application launcher. main loads private credentials without printing them, starts its own read-only Oracle transaction, records physical columns/keys, executes the independent CTE and exact existing production SQL, then requests direct Academic TCP (4001), direct Analytics TCP (4002), and Gateway HTTP (3000). It checks every HEIS row discovered from Oracle, including future imported IDs. The only RPC patterns are read-only catalogue/detail/entity-metrics patterns. No classifier/app provider is bootstrapped.

**backend/scripts/verify-university-metrics.cjs, approximately line 45**

```javascript
function productionColumns() {
  // Execute only the static SQL-constant module, without importing the Academic app or its NLP providers.
  const filename = path.join(backend, 'libs/database/src/academic-metrics.ts');
  const code = require('typescript').transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: require('typescript').ModuleKind.CommonJS },
  }).outputText;
  const sandbox = { exports: {} };
  vm.runInNewContext(code, sandbox, { filename, timeout: 1000 });
  return sandbox.exports.universityMetricColumns;
}
async function main() {
  const config = require('dotenv').parse(fs.readFileSync(path.join(backend, '.env')));
```

**backend/scripts/verify-university-metrics.cjs, approximately line 64**

```javascript
  function check(endpoint, id, field, actual, expected) {
    const pass = typeof expected === 'number' && field === 'averageScholarHIndex'
      ? typeof actual === 'number' && Math.abs(actual - expected) < 1e-9 : actual === expected;
    const item = { endpoint, id, field, actual: actual === undefined ? unavailable : actual, expected, status: pass ? 'passed' : 'failed' };
    report.checks.push(item); if (!pass) report.failures.push(item);
  }
  async function observed(label, run) {
    try { return await run(); }
    catch (error) {
```

**backend/scripts/verify-university-metrics.cjs, approximately line 83**

```javascript
  function rpc(service, pattern, payload) {
    if (!clients[service]) clients[service] = ClientProxyFactory.create({ transport: Transport.TCP, options: {
      host: '127.0.0.1', port: service === 'academic' ? 4001 : 4002,
    } });
    return firstValueFrom(clients[service].send(pattern, payload).pipe(timeout(15000)));
  }
  async function allCatalog(label, request) {
    const rows = [];
```


productionColumns transpiles only the existing static SQL-constant module in an isolated VM, so the diagnostic executes the reviewed source SQL without importing the Academic application or its NLP lifecycle. check records missing properties explicitly as a type=undefined marker, uses strict equality for counts/citations, and keeps the existing 1e-9 numeric tolerance for means. It records failures and continues across universities instead of stopping at the first Air University assertion. finally closes only its own connections and writes hashes/timestamps of existing compiled bundles. It does not stop processes, run builds, modify schema, apply classifications or write academic data.

## 15. Tests added and why they matter

### backend/test/university-contract.spec.ts

New Jest unit suite. It verifies an empty future university serializes 0/0/null/null, a paginated single scholar row still carries total=120, university-scoped scholar queries do not accidentally apply global discovery eligibility, and Gateway catalogue/detail/analytics methods preserve their respective shapes. These controlled driver/client fixtures test source contracts; they are explicitly not claimed as live Oracle acceptance.

**backend/test/university-contract.spec.ts, approximately line 9**

```typescript
  it('preserves genuine zero counts and explicit unavailable values for a future university', async () => {
    const query = jest.fn().mockResolvedValueOnce([{ TOTAL: 1 }]).mockResolvedValueOnce([
      { ID: '700001', NAME: 'Future university', SCHOLARS: 0, PUBLICATIONS: 0, CITATIONS: null, KNOWN_CITATIONS: 0, AVERAGE_SCHOLAR_H_INDEX: null },
    ]).mockResolvedValueOnce([]);
    const result = await new OracleCatalogRepository({ query } as unknown as OracleService).detail({ type: 'universities', id: '700001' });
    expect(JSON.parse(JSON.stringify(result))).toMatchObject({ id: '700001', scholars: 0, researchers: 0, publications: 0, citations: null, knownCitationCount: 0, averageScholarHIndex: null });
    expect(query.mock.calls[1][1]).toMatchObject({ entityId: '700001', limit: 1 });
  });
```

**backend/test/university-contract.spec.ts, approximately line 27**

```typescript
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
```


### backend/test/university-sql-regression.cjs

New read-only Oracle SQL unit suite. Its local CTEs temporarily name logical HEIS/SCHOLARS/PUBLICATIONS/SCHOLAR_PUBLICATIONS relations inside one SELECT; no INSERT, UPDATE, DELETE, DDL or stored record is performed. It executes the exact production aggregate columns against shared authorship, a null h-index, known/null/zero citations, an empty university and an all-unknown university. The 13 assertions passed. The fixture values are unit inputs, not invented live university metrics, and are kept separate from the 15-university acceptance table.

**backend/test/university-sql-regression.cjs, approximately line 7**

```javascript
const fixture = `WITH HEIS AS (SELECT 1 HEI_ID FROM DUAL UNION ALL SELECT 2 FROM DUAL UNION ALL SELECT 3 FROM DUAL),
 SCHOLARS AS (SELECT 10 SCHOLAR_ID,1 HEI_ID,10 H_INDEX,'A' SCHOLAR_NAME FROM DUAL
  UNION ALL SELECT 11,1,NULL,'B' FROM DUAL UNION ALL SELECT 12,3,NULL,'C' FROM DUAL),
 PUBLICATIONS AS (SELECT 100 PUBLICATION_ID,7 CITATION_COUNT FROM DUAL
  UNION ALL SELECT 101,NULL FROM DUAL UNION ALL SELECT 102,0 FROM DUAL),
 SCHOLAR_PUBLICATIONS AS (SELECT 10 SCHOLAR_ID,100 PUBLICATION_ID FROM DUAL
  UNION ALL SELECT 11,100 FROM DUAL UNION ALL SELECT 11,101 FROM DUAL
  UNION ALL SELECT 10,102 FROM DUAL UNION ALL SELECT 12,101 FROM DUAL)
 SELECT h.HEI_ID, `;
async function main() {
```

**backend/test/university-sql-regression.cjs, approximately line 27**

```javascript
    for (const [index, expected] of [[0, { SCHOLARS: 2, PUBLICATIONS: 3, CITATIONS: 7, KNOWN_CITATIONS: 2, AVERAGE_SCHOLAR_H_INDEX: 10 }], [1, { SCHOLARS: 0, PUBLICATIONS: 0, CITATIONS: null, AVERAGE_SCHOLAR_H_INDEX: null }], [2, { SCHOLARS: 1, PUBLICATIONS: 1, CITATIONS: null, AVERAGE_SCHOLAR_H_INDEX: null }]]) {
      for (const [field, value] of Object.entries(expected)) {
        assert.equal(rows[index][field], value, `SQL unit fixture ${index + 1} ${field}`);
        report.checks.push({ fixture: index + 1, field, status: 'passed' });
      }
    }
    report.status = 'passed';
  } catch (error) { report.code = error.code; report.reason = 'Read-only SQL regression failed; raw Oracle error excluded.'; }
  finally {
```


### frontend/src/utils/universityMetrics.test.jsx

New Vitest suite covers genuine null/zero versus broken fields, finite-number/integer handling, diagnostic privacy, exclusion of related-page payloads, error notice rendering, no paginated-array fallback, future IDs and independent card records. Before this task these diagnostics and notice cases did not exist. Existing university presentation tests remain intact.

**frontend/src/utils/universityMetrics.test.jsx, approximately line 8**

```javascript
describe("university metric contract", () => {
  const valid = { id: "7001", name: "Future university", scholars: 2, publications: 4, citations: 18, averageScholarHIndex: 3.25 };
  it("distinguishes a broken response from legitimate zero/null observations", () => {
    expect(universityMetricIssues({ ...valid, scholars: 0, publications: 0, citations: null, averageScholarHIndex: null })).toEqual([]);
    expect(universityMetricIssues({ id: "7001" })).toEqual(["scholars", "publications", "citations", "averageScholarHIndex"]);
    for (const value of [undefined, "2", NaN, Infinity, -1]) expect(universityMetricIssues({ ...valid, scholars: value })).toContain("scholars");
  });
  it("logs only endpoint, public ID and affected fields; preserves genuine nulls", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      reportUniversityMetricResponse("/catalog/universities?page=1", { data: [{ id: "7001", privateValue: "must-not-log" }] });
      expect(error).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(error.mock.calls)).not.toContain("must-not-log");
      expect(error.mock.calls[0][1]).toMatchObject({ endpoint: "/catalog/universities", universityId: "7001", fields: ["scholars", "publications", "citations", "averageScholarHIndex"] });
```


## 16. Real browser verification implementation and actual results

New frontend/tests/university-metrics-live.cjs reads fresh independent Oracle expectations from the saved audit, launches installed Chrome through Playwright, and uses real page navigation. It never calls page.route or supplies a synthetic response. It captures response JSON for public university endpoints, rendered dl/dd values, visible related names, alerts, console errors and screenshots. It traverses directory pages, every university detail, scholar/publication tabs and reloads on both origins. It waits for the actual publication response and title before recording publication rows, avoiding a mistaken screenshot of the previous scholar tab.

**frontend/tests/university-metrics-live.cjs, approximately line 65**

```javascript
          const publicationResponse = page.waitForResponse(response => response.url().includes('/catalog/universities/' + university.id + '/publications/page') && response.status() === 200);
          await page.getByRole('button', { name: 'Publications', exact: true }).click();
          const publications = await (await publicationResponse).json();
          await page.getByRole('heading', { name: 'Linked publications', exact: true }).waitFor();
          if (publications.data.length) await expect(page.locator('main article h3').first()).toHaveText(publications.data[0].title || publications.data[0].name);
          record.publicationRows = await page.locator('main article h3').count();
          if (university.id === '3') await capture('university-' + university.id + '-publications');
          await page.reload({ waitUntil: 'networkidle' });
          record.afterRefresh = await page.locator('dl dd').allTextContents();
          record.refreshStable = record.afterRefresh.join('|') === Object.values(record.cards).join('|');
```


| Origin | Detail universities checked | Actual metric result | Screenshot files |
| --- | ---: | --- | ---: |
| http://localhost:5173 | 15 | failed live metric display; actual screenshots retained | 18 |
| http://127.0.0.1:5173 | 15 | failed live metric display; actual screenshots retained | 18 |

The error-notice change is visible in actual Chrome, and corresponding limited diagnostics were recorded. Actual metric acceptance still fails: current responses do not contain the values. These are screenshots of the real remaining failure and improved error reporting, **not screenshots falsely claiming corrected backend metrics**. No raw null/undefined/NaN is rendered.

The formatter remains the existing shared en-US maximum-one-fraction-digit policy. Thus the stored mean 28.75 will render as 28.8 when the correct response is deployed. The API keeps the full unrounded number; the same formatter is used by cards, summary tiles and comparison views. This rounding was not the cause of Not available.

## 17. University-by-university live comparison

| Oracle ID | University | Scholars | Unique publications | Known citation sum | Mean stored h-index | Exact source SQL | Running Academic/Gateway detail | Running Analytics | Current frontend summary |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1 | FAST National University of Computer and Emerging Sciences | 4 | 151 | 6326 | 13.75 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 2 | National University of Sciences and Technology | 4 | 197 | 3824 | 14.5 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 3 | Air University | 8 | 1967 | 70250 | 28.75 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 4 | Capital University of Science and Technology | 3 | 10 | 179 | 2.3333333333333335 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5 | Riphah International University | 6 | 320 | 6613 | 13.666666666666666 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 6 | SZABIST University Islamabad, Pakistan | 3 | 18 | 319 | 3.3333333333333335 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 7 | Hamdard University | 1 | 145 | 2375 | 28 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000002 | COMSATS University Islamabad | 3 | 441 | 15827 | 34.333333333333336 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000003 | University of Engineering and Technology, Lahore | 3 | 162 | 3840 | 16.666666666666668 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000004 | University of the Punjab | 1 | 187 | 6639 | 37 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000005 | Lahore University of Management Sciences | 2 | 22 | 2834 | 8.5 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000006 | Quaid-i-Azam University | 3 | 141 | 4010 | 15 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000007 | Bahria University | 3 | 87 | 3978 | 17.333333333333332 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000008 | Ghulam Ishaq Khan Institute of Engineering Sciences and Technology | 3 | 58 | 784 | 7.333333333333333 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |
| 5000009 | The University of Lahore | 3 | 400 | 5155 | 15.333333333333334 | 4/4 pass | 4 fields missing | 3/4 pass; mean missing | Unavailable |

There are no genuinely empty or null-h-index universities in this current snapshot; those edge cases were tested separately with read-only SQL unit CTEs. Shared publication universities observed in the actual dataset: 3, 5, 5000003, 5000006. Neither the application nor verifier is limited to the university names in the prompt.

## 18. Build, lint and regression results

The actual existing package scripts were used. Detailed logs and exit codes are in checks.json and the six log files. Real Python worker opt-in integration flags were not enabled. No model training was run to eliminate a skipped integration test.

| Command | Directory | Result | Log |
| --- | --- | --- | --- |
| npm run build | backend | PASS | output/university-metrics-20261206/backend-build.log |
| npm run lint | backend | PASS | output/university-metrics-20261206/backend-lint.log |
| npm run test | backend | PASS | output/university-metrics-20261206/backend-test.log |
| npm run build | frontend | PASS | output/university-metrics-20261206/frontend-build.log |
| npm run lint | frontend | PASS | output/university-metrics-20261206/frontend-lint.log |
| npm run test | frontend | PASS | output/university-metrics-20261206/frontend-test.log |

Actual Jest totals: **6 skipped, 83 passed, 89 total**. Actual Vitest totals: **51 passed**. The earlier historical 81/47 totals are not reused as new results. Live SQL unit assertions: 13 passed. Live Oracle/API checks: 551 total, 270 failures, reported honestly rather than weakened. Existing maintenance guard and NLP integration skips remain intact. Four real Python worker integration suites each have one skipped opt-in case (RC_POST_TRAINING_INTEGRATION, RC_V2_INTEGRATION, RC_OPT_INTEGRATION, RC_OPT2_INTEGRATION). The fifth skip is the existing Windows symlink-boundary guard. The sixth is the existing real JPG/SVG fixture test, enabled only by RC_TEST_SCHOLAR_IMAGES_DIR, which was not supplied for this university task. The images folder exists; this skip is not evidence that images are missing. No skip condition was added or weakened by this task.

After the build/lint/test commands, a fresh HTTP GET /catalog/universities/3 still returned only id/name/shortName/city/location/areaIds. See post-build-runtime.json. A successful build does not reload an already running Node process.

## 19. Complete Oracle-to-React flow — technical level

1. Oracle HEIS selects the university. SCHOLARS.HEI_ID supplies all affiliated scholars. SCHOLAR_PUBLICATIONS connects those scholars to PUBLICATIONS; EXISTS deduplicates the publication base rows.
2. universityMetricColumns computes counts, known citation sum/coverage and available h-index mean. OracleCatalogRepository.map produces the flat camelCase fields; detail reuses this list/map path.
3. CatalogController selects OracleCatalogRepository in DATA_MODE=oracle. The Nest TCP message is academic.catalog.detail/list. AcademicClient forwards it through Phase2Controller without a response projection.
4. Axios api receives the response. The new diagnostic checks its metric contract but returns it untouched. PageController stores detailState with the university ID/type key and supplies entity through PageContext.
5. UniversityDetailsPage passes entity fields to AcademicMetrics. UniversityCard reads the same flat fields from catalogue records. formatNumber renders values safely; the new notice exposes missing/invalid response fields.
6. RelatedRecords separately calls the selected university's researchers/publications page route. Pagination.total is the database count, never a source for substituting a summary from one page's length.

For Air University the correct source computation is 8 -> 1,967 -> 70,250 -> 28.75. The current running Academic response stops that chain at step 2/3 by omitting all four output properties. The Gateway and React cannot reconstruct them from the name/location object. Loading the existing corrected bundle is the remaining authoritative fix.

## 20. Decisions and alternatives

Backend aggregation is preferable to fetching every relationship page: it uses the complete database scope, deduplicates papers correctly and returns summary values alongside catalogue metadata. Summing scholar publication totals or taking visible-array lengths is mathematically wrong. Hardcoded values become stale after import. A frontend analytics fallback would still lack the mean in the old runtime and would hide the deployment mismatch while adding queries; none was introduced.

Null handling preserves a distinction between no observation, a stored zero and an incomplete API contract. The diagnostic/notice is deliberately separate from formatting. Future universities are supported through HEIS rows, validated IDs and generic relationship queries; there is no name/ID switch. Research-area joins are kept out of aggregate fan-out. No new endpoint, service, response-mapping architecture, restart mechanism or redesign was added.

## 21. Deployment status and safe next actions

The backend is still managed by the existing shared concurrently group. A fresh read-only maintenance inventory was attempted and refused because CIM is unavailable inside Codex. A fresh Oracle idle check reached Oracle but returned ORA-00942 at V$SESSION. Therefore a safe backend shutdown cannot be established here. The latest historical 10:55 preview flagged EXCEL.EXE as a possible operation; that is not proof of active training, and no instruction to kill/close it is inferred. Fresh local ownership/workload verification is required.

Use only the existing maintenance infrastructure. Do not stop individual children or bypass Oracle idle visibility. In normal local 64-bit PowerShell:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Coordinated-Restart.ps1 -Phase Preview
node .\backend\scripts\inspect-maintenance-idle.cjs
```


Only after both checks pass, follow COORDINATED-MANAGED-RESTART.md using the newly printed evidence directory. The previously approved temporary pause must use the existing API and be restored; it was not used by this task. The restart command is backend npm run start:dev in the identified original launcher console, after supported coordinated shutdown and VerifyStopped. Oracle and the separately managed frontend remain running. The polling pause is not an atomic scan-drain endpoint; active/unverifiable work must continue to block shutdown.

After a safe restart and VerifyStarted/Restore:

```powershell
node .\backend\scripts\verify-university-metrics.cjs output\university-metrics-after-restart
node .\frontend\tests\university-metrics-live.cjs output\university-metrics-after-restart
.\scripts\Run-LiveAcceptance.ps1
```


The broader authorized profile-persistence phase remains separate and must not run until academic acceptance passes. No successful restart or complete final acceptance is claimed.

## 22. Evidence and preservation

- output/university-metrics-20261206/university-metrics-live.json: physical schema, both Oracle aggregate methods, direct TCP and Gateway responses, strict comparisons and bundle hashes.
- output/university-metrics-20261206/university-browser-live.json: actual frontend observations, network responses, switching/reload results and screenshot paths for both origins.
- output/university-metrics-20261206/sql-regressions.json: separately labelled non-persisted SQL unit CTEs.
- output/university-metrics-20261206/screenshots/: actual PNGs, including university-3-scholars, university-3-publications and directory pages.
- output/university-metrics-20261206/before/: original copies of the three modified existing frontend files.
- output/university-metrics-20261206/checks.json and build/lint/test logs: actual command results.
- output/university-metrics-20261206/maintenance/managed-application.json and oracle-idle.json: current refusal evidence; automation-settings.json: current enabled/auto-apply/paused flags and run-metadata result.

No Oracle academic DML or schema change, classification apply, retraining, model/data/embedding/checkpoint/preview modification, importer change, maintenance-guard weakening, application/NLP process termination, Git commit or push occurred. Only the verifier's own Chrome sessions/connections were closed. Its rollback ends only its own read-only transaction. SQL unit CTEs persist no records. No credentials, tokens or .env contents are copied into evidence. The backend build regenerates application bundles without changing NLP implementation or restarting their running processes.

## 23. Explanation for a supervisor

“We count affiliated scholar database rows, then count each linked publication only once. Citation totals use that same unique publication set, and the mean h-index ignores missing scholar values. The database and current source produce correct results for every university. The running Academic process is still serving an older response shape, so the summary fields never reach the frontend. The related lists work because they have independent relationship requests. We added an explicit error notice and diagnostics, verified the source SQL and all real API/frontend layers, and preserved the existing design and NLP work. Deployment remains blocked until the established coordinated restart can pass ownership, active-work and Oracle-visibility checks.”
