# Frontend architecture

The application has four layers: routes/layouts, feature-owned JSX sections, shared React controls, and a centralized demo catalog with Redux overlays. The original HTML is not loaded at runtime. There are no iframes, runtime HTML parsers, `dangerouslySetInnerHTML`, legacy prototype scripts, CDN Tailwind or external font requests.

## Routing and layouts

`AppRoutes.jsx` lazy-loads every audited page. MainLayout supplies the public navigation/footer and landing page state. DashboardLayout supplies the 256px scholar sidebar and 72px header. AdminLayout uses the same navigation primitives with management destinations, preserving the 288px variants for the dashboard/acquisition screens. AuthLayout allows each source's different full-screen form composition. Each nested layout uses Outlet.

`PageController` creates state scoped to one screen and exposes common form, tab, dialog, search and demo handlers through PageContext. It is keyed by screen so values from unrelated forms do not leak across navigation. Field values and password visibility remain transient; changing a dynamic ID selects the corresponding current catalog record.

The legacy export used text/DOM-based navigation, localStorage mutations and inline handlers. These were converted to JSX props and React callbacks. `demoActions.js` centralizes label-to-route decisions for source controls with missing original destinations. It also preserves clearly explained unavailable operations for future backend workflows.

## Shared state

| Slice | Responsibility | Persistence |
|---|---|---|
| auth | Demo name, email and scholar/admin role | Browser-local |
| preferences | Favourites, saved interests, feed preference | Browser-local |
| records | Added/updated/deleted records and manual area assignment | Browser-local |
| comparison | Up to three researcher/institution IDs | Transient |
| ui | Sidebar collapse and mobile drawer | Transient |

The store subscriber persists an explicit allowlist only. No password, token, secret or CSV file is persisted. Storage failures do not prevent the application from starting. The admin guard is demonstration behavior, not a security boundary.

## Catalog boundary

All live discovery/detail/management cards use central mock IDs. The catalog service combines immutable source samples with local record overlays, then resolves institution and scholar names through their relationships. Manual publication-area assignments are reflected by the catalog. The original corpus coverage totals are illustrative and separate from the four detailed publication previews.

`useCatalog` is the React catalog access point. `catalogService.list/getById` define an asynchronous boundary for a future API implementation; the current catalog is synchronous and local to avoid fake network requests. Add asynchronous request state in the hook when moving to a backend. Axios is configured separately and is intentionally unused in demo mode.

URL parameters own search, sort, pagination and major entity filters. `useDiscovery` combines these with local checkbox/numeric controls, filters real sample records, sorts without mutating source arrays, and clamps pagination. There is no parallel Redux copy of URL search state.

## Interactions

Cards, saved interests, favourites and comparisons use the same records. Administrator editors validate local record names and preserve unknown metrics as unavailable. Relationship deletion safeguards prevent removing linked institutions/scholars. The CSV component uses Papa Parse for quoted fields, BOM/CRLF support, header/row validation and a local preview. Formula-looking CSV export cells are escaped before download.

Acquisition validates only the URL format and shows a simulated staging preview; it never fetches Scholar. Calculations, recommendations, timelines, rankings, production imports, account recovery, ORCID sync and institutional verification have honest unavailable or simulated states. Chart tooltips represent illustrative sample counts.

## Design implementation

The Tailwind v4 theme is CSS-based in `styles/tokens.css`, with the official Vite plugin in `vite.config.js`. Feature pages keep source utilities and section order. Source-only styles are scoped by screen. Custom CSS supports original SVG/chart presentation, ticker/carousel animations, modal feedback and responsive fixes. Material Symbols and Inter are bundled from npm.

Migration scripts are historical provenance, not runtime infrastructure or the normal maintenance workflow. Continue working directly in the React source. No backend folders, schemas or service implementations were introduced outside this frontend.
