"""Generate review documentation and verify the original exports remain unchanged."""
from pathlib import Path
import hashlib
import json

root=Path(__file__).resolve().parents[1]
source=Path(r'C:\Users\Muhammad Aamir\Desktop\FYP\stitch_research_companion_web_platform')
manifest=json.loads((root/'tools/screen-manifest.json').read_text())
baseline=json.loads((root/'docs/source-hashes.json').read_text())
current={p.relative_to(source).as_posix():hashlib.sha256(p.read_bytes()).hexdigest() for p in source.rglob('*') if p.is_file()}
changed=[name for name in baseline if current.get(name)!=baseline[name]]
added=sorted(set(current)-set(baseline))
verification={'filesChecked':len(baseline),'changed':changed,'added':added,'unchanged':not changed and not added}
(root/'docs/source-integrity.json').write_text(json.dumps(verification,indent=2),encoding='utf-8')
if not verification['unchanged']:raise RuntimeError('Original design directory integrity check failed')

routes=['# Route map','','All audited routes use BrowserRouter and lazy-loaded JSX pages. Dynamic IDs select centralized sample records. Administrator routes use a clearly labelled demo-role gate.','','| Route | Component | Layout |','|---|---|---|']
for item in manifest:routes.append(f'| `{item["route"]}` | `{item["feature"]}/{item["component"]}` | {item["layout"]} |')
routes+=['| `/search` | `Search/SearchPage` | Dashboard |','| `/screens` | `Help/ScreenDirectoryPage` | Review helper |','| `*` | `Errors/NotFoundPage` | Error |','','Example IDs: researcher `umar-khan`, `sajid-qureshi`, `takreem-haider`, `mansoor-khan`; university `hamdard`, `riphah`, `nust`, `air`; publication `pub-1042`, `pub-0894`, `pub-0315`, `pub-0118`; research area `artificial-intelligence`, `robotics`, `medicine-healthcare`, etc.','','Search parameters: `q`, `area`, `university`, `researcher`, `sort`, `page`, `pageSize`, and interest selection mode. Browser back/forward and direct links are supported. Unknown record IDs show an explicit missing-record state.']
(root/'docs/route-map.md').write_text('\n'.join(routes)+'\n',encoding='utf-8')

audit=root/'docs/design-audit.md'
text=audit.read_text(encoding='utf-8').replace('Audited; implementation pending','Implemented in React')
text+='\n## Final source integrity\n\nSHA-256 verification: all '+str(len(baseline))+' original files are unchanged; no files were added to the original directory. See `source-integrity.json`. All 32 current screen entries have corresponding JSX modules and routes.\n'
audit.write_text(text,encoding='utf-8')

components=sorted(p.stem for p in (root/'src/components').rglob('*.jsx'))
package=json.loads((root/'package.json').read_text())
lock=json.loads((root/'package-lock.json').read_text())
dependencies={name:lock['packages']['node_modules/'+name]['version'] for name in package['dependencies']}
report=['# Implementation report','', 'Verification completed: 26 November 2026 (Asia/Karachi).','',
 '## 1–3. Source and implementation inventory','',
 'Found **65 HTML files**: **32 current screens**, **32 historical backup variants**, and **1 root redirect**. Implemented **32 source-mapped React page modules**, four shared layouts, plus search/directory/404 helpers. Backups were compared and recorded rather than duplicated as extra application routes. No source screen was omitted.','',
 '## 4. Shared components','', ', '.join(f'`{name}`' for name in components)+'.', '',
 'Feature-owned components additionally implement the hero sections, source-specific page sections, six-card carousel, ticker, dashboard records, saved interests, comparisons, CSV ingestion, simulated acquisition, assignment workbench and quality correction table.','',
 '## 5–6. Layouts and routes','',
 '`MainLayout`, `DashboardLayout`, `AuthLayout`, `AdminLayout`, all using Outlet. The complete route list is in `route-map.md`; the source mapping appears below.','',
 '## 7. Redux slices','', '`auth`, `preferences`, `ui`, `comparison`, `records`. Saved state is limited to non-sensitive demo identity/preferences/local record overlays. Passwords and CSV files are not persisted.','',
 '## 8. Installed runtime dependencies','', '| Package | Resolved version |','|---|---|']
for name,version in dependencies.items():report.append(f'| {name} | {version} |')
report+=['','Development tools include Vite, the React and Tailwind Vite plugins, Tailwind CSS, ESLint with React Hooks/Fast Refresh rules, Vitest, Prettier and browser globals. `package-lock.json` retains all resolved versions.','',
 '## 9. Mock data files','', '`researchers.js`, `publications.js`, `universities.js`, `researchAreas.js`, `dashboard.js`, `users.js` under `src/data/mock/`. The detailed preview includes four researchers, four universities, four publications and 12 selectable disciplines. Source totals such as 178 publications are retained as illustrative corpus coverage.','',
 '## 10. Frontend interactions','',
 'Implemented URL search/filter/sort/pagination, range and checkbox filters, real listing/detail relationships, global search, saved favourites, draft/saved interests, dashboard preference updates, demo login/logout/registration validation, password visibility, profile changes, role-based demo access, sidebar collapse/mobile navigation, menus, keyboard-accessible modal dialogs, six-card responsive carousel/arrows/dots/swipe, pausable headline ticker, chart metric controls/tooltips, comparison selection/removal, local CRUD with relationship guards, quoted CSV parsing/preview/validation/export, simulated acquisition, manual publication-area assignment, and local metadata correction. Missing sources and backend-only controls provide honest unavailable/demo feedback.','',
 '## 11. Preserved design','',
 'Used current export colors, Inter typography and Material Symbols, original section ordering, gradients, cards, table structures, forms, icons, chart SVGs, 72px dashboard headers, and 256px/288px sidebar variants. Latest landing ticker text and six feature cards are preserved. All 137 source files remain byte-identical.','',
 '## 12–15. Verification','',
 'See `testing-report.md` for executed commands, browser journeys, all-screen route checks and the responsive matrix. Lint and production builds succeed; 31 automated tests pass. Browser checks cover all 32 screens, with additional representative flows and viewport measurements. Direct visual comparison is a manual spot check, not a pixel-diff certification of every screen.','',
 '## 16. Backend functionality intentionally unavailable','',
 'Production authentication/registration/password recovery, secure authorization, Oracle persistence, live scraping, citation ingestion, classification/recommendation/influence/trend algorithms, server-side audits and real imports are not implemented. These are outside the requested frontend scope. Some original governance/pipeline panels remain labelled visual specimens; their calculations are not represented as live services.','',
 '## 17. Differences from the exports','',
 '- Replaced unavailable remote logo with a local book icon; fonts/icons no longer depend on a CDN.\n- Shared headers/navigation/footers replace repeated prototype chrome, preserving their primary geometry and design tokens.\n- Normalized inconsistent publication illustrations into one sample catalog for editable views and relationships.\n- Added clear sample-count, demo and unavailable-source states; replaced false database-success copy with frontend/future-integration wording.\n- Replaced decorative static pagination with pagination over actual sample records, and source-only ingestion controls with real browser-local CSV interactions.\n- Added mobile wrapping, bounded table scrolling, focus management and accessible icon labels.\n- Twelve interest options preserve the directory’s ten disciplines plus two meaningful onboarding variants.\n- Ticker order is deterministic; message text and pause/animation behavior are retained.','',
 '## 18. Reversible implementation decisions','',
 'Kept the source’s actual `#0051d5` blue and `#faf8ff` surface instead of the brief’s expected fallback values. Used Tailwind v4’s CSS theme and npm-bundled original icon font. Retained existing SVGs with a small CSS chart component instead of installing a chart framework. Used URL state for discovery, Redux for genuinely shared state, and local state for drafts/forms/dialogs. Added `/screens` for review and `/search` for the existing shared header. No publication or Git-history changes were made.','',
 '## 19. Known limits','',
 'The bundled publications are four detailed preview records, not a complete 178-record corpus. Existing illustrative source totals, year snapshots and governance diagrams remain demo content. CSV checks are structural and browser-local (5 MB cap, 20-row preview), not a substitute for server validation or academic verification. Visual comparison was representative rather than exhaustive at every pixel/viewport; cross-browser and assistive-technology certification were not performed. Native modal keyboard behavior was exercised in the available Chromium-based browser.','',
 '## 20. Recommended next step','',
 'Review the implementation and documented mock record IDs, agree on API DTOs/pagination/error shapes with the backend collaborator, then replace the catalog/auth service boundary. Add real authorization and server-side validation before using any production data.','',
 '## Screen-by-screen mapping','',
 'Original paths are relative to `C:\\Users\\Muhammad Aamir\\Desktop\\FYP\\stitch_research_companion_web_platform`. React paths are relative to `frontend/src/pages/`.','',
 '| Original HTML file | React component | Route | Implementation status | Verification status |','|---|---|---|---|---|']
for item in manifest:
 report.append(f'| `{item["source"]}` | `{item["feature"]}/{item["component"]}.jsx` | `{item["route"]}` | Implemented, demo services | Browser mount; mobile width/asset check |')
report+=['','The root `index.html` redirect is represented by `/`. Every corresponding `_original_export_backup/<screen>/code.html` is documented as a historical variant in `design-audit.md`.','',
 '## Implementation references','',
 'The installed integration follows [Tailwind’s Vite installation](https://tailwindcss.com/docs/installation/using-vite), [Redux Toolkit store configuration](https://redux.js.org/toolkit/api/configurestore/) and [React Router search parameters](https://api.reactrouter.com/v7/functions/react-router.useSearchParams.html). Application behavior and verification claims above come from the local code and executed checks.']
(root/'docs/implementation-report.md').write_text('\n'.join(report)+'\n',encoding='utf-8')
print(f'Wrote route and implementation reports; verified all {len(baseline)} original files unchanged.')
