Research Companion — Scraper Role Scope Fix
Requires the previously installed Integrated Scraper update.
Stop the website backend and frontend. Extract into the existing RC Website root (contains frontend, backend, scraper), replacing matching files. Restart both normally. No new Python dependencies, database migration, or .env changes required.

Normal signed-in users can collect any accessible public Google Scholar profile, including outside-target, missing and ambiguous affiliations. Unknown institutions retain the displayed affiliation without invented city/country. Personal CSV/JSON exports accumulate separately per authenticated account in output_user_exports (or the chosen output directory name + _user_exports as a sibling). They cannot enter the admin Oracle import. Browser profiles also stay separate. Existing admin staging and earlier shared exports are preserved; they are not automatically copied into personal folders. A user may re-scrape prior shared data.

Admin continues to use the configured/stored target catalog and blocks outside-target, missing, conflicting, or ambiguous institution assignments. Admin-only Load to Database, Refresh and Delete controls remain unchanged. Role policy is derived on the server, not a frontend input.

Tests: six Python tests passed including outside-target rejection for admin, successful exports for user, missing affiliation, valid admin target, server-derived role, and private HTTP export isolation. JSX syntax checked. No live Google Scholar or Oracle test was performed. Google Scholar access restrictions can still interrupt collection.
