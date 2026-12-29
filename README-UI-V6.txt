Research Companion — Public UI V6
Apply on top of Public UI V5.
Stop the frontend dev server, extract this archive to the project root (the directory containing frontend and backend), and replace the matching files. From frontend, run npm run dev, then refresh the browser with Ctrl+F5.
No database/backend changes or new dependencies required.

Changes:
- Consistent filter heading and divider spacing in Publications and Scholars; one outlined Publication Venue field with keyboard focus.
- Spacious research-area cards, distinct metrics and responsive alignment; 5G/6G icon.
- Existing saved source URLs and valid DOI identifiers remain the first choice. Missing direct URL falls back to an explicitly labelled exact-title Google Scholar search (not a verified publisher link). Applies to publication source buttons/catalogue/detail pages.
- Regression tests updated.

Validation: source URL logic, DOI, search query encoding, React static markup, JSX syntax and CSS parsing passed. Full Vite build and visual browser checks were blocked by the missing native Linux Rolldown dependency in the supplied Windows node_modules. Live Oracle was not accessed; Google Scholar search results depend on indexing.
