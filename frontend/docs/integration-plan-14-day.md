# Fourteen-day frontend integration plan

Window: 26 November–9 December 2026, Asia/Karachi. Day 1 is the only day authorized for execution now. Later tasks are proposed work, subject to actual findings and contributor availability. Each person must use their own GitHub authentication and commit identity. Review, tests, and merges must reflect who actually did the work.

The target effort is approximately 60% Abdullah, 20% Aamir, and 20% Agha over the full period. A planning allocation of about 42 hours for Abdullah and 14 hours each for Aamir and Agha would meet that target. These are estimates, not credited hours. Record actual effort and contributions in the progress log after each session. Abdullah is planned to work daily; Aamir and Agha receive feature or testing work every three days once they start.

| Day/date | Proposed owner and work | Review gate |
|---|---|---|
| 1 · 26 Nov | Abdullah: preserve and import generated frontend, inspect architecture, harden ignore rules, install dependencies, validate baseline, document status | Source checksum, lint, tests, build, preview, accurate commit/push |
| 2 · 27 Nov | Abdullah: reconcile standalone-demo and API-mode guidance; document required services and route behavior from the current provider | Verify instructions against running app and current API contract |
| 3 · 28 Nov | Abdullah: review integration seam; Aamir: add focused tests for catalog loading, empty state, failure, retry, and abort | Relevant tests, lint, build, route review |
| 4 · 29 Nov | Abdullah: review UI changes; Agha: inspect mobile discovery/detail routes and fix reproducible layout issues | Desktop/mobile screenshots and route checks |
| 5 · 30 Nov | Abdullah: align API response adapters, error messages, and null handling with backend contract | Contract fixtures, tests, lint, build |
| 6 · 1 Dec | Abdullah: review integration; Aamir: improve search debounce, cancellation, and result state handling | Search tests and manual query journey |
| 7 · 2 Dec | Abdullah: review accessibility; Agha: fix confirmed keyboard, label, focus, and feedback issues in shared controls | Keyboard checks and targeted lint/tests |
| 8 · 3 Dec | Abdullah: replace the 100-record catalog cap with a justified pagination approach after backend contract review | Larger-catalog fixture and direct-route checks |
| 9 · 4 Dec | Abdullah: review detail flow; Aamir: test detail ID lookup, missing records, and relationship rendering with API fixtures | Detail-route tests and navigation checks |
| 10 · 5 Dec | Abdullah: review responsive changes; Agha: verify and improve loading/error states across desktop and mobile | API-off/API-on and viewport matrix |
| 11 · 6 Dec | Abdullah: reconcile dashboard, ranking, comparison, and source-derived placeholder labels with actual API data | API response fixtures and visible-data audit |
| 12 · 7 Dec | Abdullah: review analytics; Aamir: add tests for dashboard/ranking/comparison states and pagination | Tests, lint, build, user journey |
| 13 · 8 Dec | Abdullah: review release readiness; Agha: accessibility and responsive regression pass, update reproducible QA notes | Checked route matrix and issue list |
| 14 · 9 Dec | Abdullah: integrate reviewed work, run full validation, update docs and contribution log, prepare final handoff | Clean branch, build, tests, route smoke test, accurate contribution summary |

Use short feature branches or isolated worktrees for later contributions. Preserve the original design and source. Do not mix scraper, backend, or database files into frontend commits. Update `FYP_FRONTEND_PROGRESS.md` at the start and end of each session, including the actual contributor, files, tests, commits, and unresolved issues. Do not manufacture commits to match the target percentage.
