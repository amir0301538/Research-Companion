RESEARCH COMPANION — INTEGRATED SCRAPER
Update for Research Companion Public UI V6. The zip is a source patch, not a replacement for the full website.

INSTALL ON WINDOWS
1. Back up the live Oracle database and existing scraper output. Stop frontend, backend and old standalone scraper if running.
2. Extract this ZIP in the website project root — the folder containing frontend and backend — and replace matching files. The new scraper folder sits alongside frontend and backend.
3. In a terminal at the project root:
   python -m pip install -r scraper/requirements.txt
   python -m playwright install chromium
   If using a different Python interpreter, set RC_SCRAPER_PYTHON in backend/.env to its absolute executable path. Example: RC_SCRAPER_PYTHON=C:/Python312/python.exe
4. Keep your existing backend/.env. It should already contain correct ORACLE_USER, ORACLE_PASSWORD, ORACLE_CONNECT_STRING, DATA_MODE=oracle and ORACLE_WRITES_ENABLED=true for writes. Do not share these credentials. If writes are disabled, the import/delete buttons will be disabled. Do not overwrite .env with .env.example.
5. If you already have a populated scraper output directory, preserve it: copy the existing output folder into scraper/output or set RC_OUTPUT_DIR to the absolute existing output path in backend/.env. Do not copy old Chrome session data. Do not run the old standalone scraper simultaneously.
6. Backend terminal: cd backend ; npm run start:dev
7. Frontend terminal: cd frontend ; npm run dev
8. Visit the website, click Data scraper. The backend automatically starts a private Python process on first authenticated use. No separate scraper server, password prompt, or iframe. The worker stops with the gateway.

ACCESS
Guests can see the page. Signed-in ordinary users can run automatic profile scraping and download the shared staging exports. They cannot load/delete/refresh or open manual verification browser. These checks are enforced by the actual authenticated Nest gateway plus the private worker, not just hidden buttons.
Admin: regular functions, refresh, manual verification, load and delete. Manual verification opens a browser on the backend machine only if requested. Google Scholar verification/access limits may still interrupt scraping.

DELETE
The selected profile URL is previewed using its exact Google Scholar ID in staged CSVs and Oracle. Confirm the preview to delete. The transaction removes scholar relationships, preferences/recommendation references, and only papers exclusively linked to that scholar; shared papers, universities and research-area definitions remain. Live catalogue queries show the updated records when refreshed. If a scholar is also an active registered login account, this catalogue action refuses deletion; account removal requires separate review. An unknown FK or conflicting identity blocks deletion rather than risking unrelated data. A pending cleanup marker blocks import if Oracle committed but staging did not cleanly update; retry the same profile's deletion. See activity status.
The original CSV importer is retained: core data only; supplementary images/detail files remain in staging. No new Oracle table or schema migration is required for the logical core schema. Precomputed historical ranking/trend snapshots are not rewritten; live catalogue metrics derive from the updated tables.

VALIDATION
Gateway TypeScript compiler passed; Jest 4 role checks passed; Python tests passed (private worker authorization, shared-publication-safe deletion using a simulated database); JSX/CSS syntax and React user/admin static rendering passed. No live Oracle connection or actual Google scraping was performed here. No real record has been deleted. Full frontend browser/build verification is unavailable because the supplied node_modules has Windows-only native tooling. Verify in your local installation with a disposable test scholar before deleting live data.
