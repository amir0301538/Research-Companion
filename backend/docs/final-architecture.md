# Current architecture

```mermaid
flowchart LR
 React -->|HTTP| Gateway
 Gateway -->|TCP 4001| Academic
 Gateway -->|TCP 4002| Analytics
 Gateway -->|TCP 4003| Recommendation
 Gateway -->|TCP 4004| User
 Academic --> Fixtures[Shared illustrative fixtures]
 Analytics --> Fixtures
 Recommendation --> Fixtures
 Academic --> Pool[Oracle pool - connectivity only]
 Pool --> Oracle[(Existing Oracle; schema unverified)]
 User --> Memory[Development-only volatile accounts]
```

Academic and Analytics continue the Phase 2 architecture. Recommendation independently reads the same bundled mock fixtures; it does not import other service code or fetch full datasets over TCP. Oracle mode returns pending mapping for recommendations and users. User Service has no Oracle write path. HTTP JWT validation/authorization is in the gateway, while account credential handling and current role lookup are in User Service. TCP default binds are loopback only and are not suitable as a production security boundary. Gateway liveness is independent; readiness checks each service and its mode. See `authentication-architecture.md`, `recommendation-methodology.md`, and `phase-2-report.md` for request sequence details and existing limitations.

```mermaid
sequenceDiagram
 participant F as Frontend
 participant G as Gateway
 participant R as Recommendation
 participant M as Mock fixtures
 F->>G: GET recommendations with area ID
 G->>R: Validated TCP request
 R->>M: Select explicit associations
 M-->>R: Illustrative candidates
 R-->>G: Explanation-bearing paginated results
 G-->>F: Provisional response
```

```mermaid
sequenceDiagram
 participant F as Frontend
 participant G as Gateway
 participant A as Academic
 participant D as Data source
 F->>G: GET catalog page
 G->>A: TCP request
 A->>D: Read mock fixtures, or connectivity-only Oracle check
 D-->>A: Fixture rows or connectivity status
 A-->>G: Results or schema-pending error
 G-->>F: Response
```
