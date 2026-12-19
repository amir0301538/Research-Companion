# Frontend functionality checkpoint

The React application keeps the existing layouts, routing, ticker, carousel, and design tokens. The changes below were made against the existing components. An isolated browser used synthetic API responses to exercise the landing page. Live browser navigation returned `ERR_NETWORK_ACCESS_DENIED` at `localhost:5173`.

| Page or area | Interaction | Connected behavior | Data dependency | Status |
| --- | --- | --- | --- | --- |
| Landing | Hero and dataset coverage totals | One cancellable `GET /dashboard/overview` populates both sections. A failed request shows a retry and leaves the totals unavailable. | Backend dashboard aggregates | Implemented. Previous profile fixture removed. |
| Landing | Search input, category, button, Enter | Standard form submission navigates to `/search` with query and optional entity type. | Existing global search API at the destination | Implemented. |
| Landing | Researcher and university discovery links | Navigate to the catalog screens. | Existing academic catalog APIs | Implemented. |
| Landing | Ticker, carousel, decorative graph and icons | Existing ticker and carousel. Graph labels describe entities. Icon slots reserve width while the font loads. | Client-side | Presentation updated. |
| Analytics | Explore Trending Areas and Understanding Analytics | Direct route navigation and existing methodology dialog. | Client-side | Implemented. Stored trend periods are wired to the verified table. |
| Catalog lists and details | Saved filters, paging, related lists, external links | Existing catalog REST and paginated related routes. Expanded Oracle repository support for selected filters. | Academic repositories | Driver-mocked filters pass. Remaining frontend controls and Oracle results require live validation. |
| Global search | Search, entity grouping, result navigation | Existing `GET /search` and entity routes. | Academic repositories | Existing function. Live results pending. |
| Dashboard, rankings, comparisons, trends | Charts, selector controls, recorded metrics | Oracle metrics, comparisons, metric rankings and stored periods. Trend and area ranking panels fetch by selected area and page. | Analytics repositories and stored trend/ranking tables | Stored trend empty state and ranking fixture passed. Other analytics controls and live gateway results require verification. |
| Registration, scholar login, admin login, profile and logout | Forms, authentication and routing | Existing auth endpoints. | SCHOLARS and ADMIN | Oracle registration is wired behind the write flag. Profile updates and live account login remain pending. |
| Interests and favourites | Select, save, remove and display state | Existing preference API calls. | RESEARCH_INTERESTS, FAVOURITE_SCHOLARS and FAVOURITE_PUBLICATIONS | Oracle owner-scoped endpoints are wired. Live persistence remains unverified and writes stay disabled. |
| Recommendations | Category, area, pagination and explanation | Existing provisional recommendation endpoints. | Academic association tables | Live reads and recipient history pending. |
| Administration | Overview, auth gate, management, quality and pipeline pages | Existing protected read-only overview. Labels reflect API source. Other operations remain unavailable. | User and analytics services | Overview display updated. Remaining admin APIs and dataset operations pending. |

## Browser checks actually run

- Built React was loaded in an isolated headless Chrome context with synthetic responses. Landing totals and horizontal overflow checks passed at 1440, 1280, 1024, 768, and 390 pixels. Keyboard search and error/retry passed.
- Stored trend empty state and area-ranking display passed with synthetic responses. The ranking check covered unavailable influence value and the university link.
- Production build, lint and 34 frontend unit tests passed. The live localhost browser attempt failed before rendering with `ERR_NETWORK_ACCESS_DENIED`. Responsive checks for the remaining journeys, real gateway requests, Oracle registration, restart persistence and role enforcement are pending.
- Catalog and global search labels now use the API source for sample wording. Static design copy and unsupported controls remain on some unrelated analytics, detail, and administrative views.

