# Architecture

**Phase 2 update:** An independent Analytics TCP service at `127.0.0.1:4002` serves dashboard, ranking, comparison, metrics and trends in mock mode. The gateway has a second client and readiness checks both services. Analytics and Academic read the same bundled fixture files; neither imports the other's implementation. In Oracle mode both academic data and analytics mappings remain pending, with no mock fallback. The following Phase 1 diagram remains as historical context; see `phase-2-report.md` for the current diagram.

```mermaid
flowchart TD
 React[React frontend - future integration] -->|HTTP| Gateway[API Gateway :3000]
 Gateway -->|Nest TCP request-response| Academic[Academic Service :4001]
 Academic --> Repo{Repository provider}
 Repo -->|mock| Fixture[Illustrative backend JSON]
 Repo -->|oracle| Pending[Schema mapping pending]
 Academic -->|Oracle mode health| Pool[Oracle connection pool]
 Pool --> DB[(Existing Oracle)]
```

```mermaid
sequenceDiagram
 participant C as HTTP client
 participant G as Gateway
 participant A as Academic service
 participant R as Repository
 C->>G: GET /api/v1/universities?limit=1
 G->>G: Validate query
 G->>A: academic.universities.list over TCP
 A->>A: Validate payload
 A->>R: list(query)
 R-->>A: mock array or pending-schema error
 A-->>G: response or RPC error
 G-->>C: JSON array or sanitized HTTP error
```

Each application is independently runnable in a Nest CLI monorepo; shared config, contracts and database libraries have no app dependencies. The gateway owns HTTP, validation, CORS, Swagger and the TCP client. Academic owns repository selection and the Oracle pool. Configuration selects the repository at dependency injection. Oracle mode initializes a single pool and fails startup if it cannot connect; its university repository returns unavailable until schema mapping is verified. Readiness requires that repository, so remains false even if Oracle connectivity is healthy. Mock health reports Oracle not required. Default binds are local; gateway timeout is configurable. Liveness does not depend on Academic.

TCP suits this local synchronous pilot, but has no authentication or encryption and must remain private. RabbitMQ is deferred until asynchronous work warrants it. Proposed analytics, recommendation and user services may use ports 4002–4004 later; none are implemented. No ORM or schema synchronization exists. This is a development foundation, not a production deployment; Swagger, internal transport, authentication, authorization and operational security need review before exposure.
