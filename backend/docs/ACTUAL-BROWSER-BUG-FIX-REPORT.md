# Research Companion — actual browser bug fix report

## Confirmed before workspace recovery

- The gateway now checks an explicit CORS allowlist and reflects the matching origin. Browser requests ran on localhost and 127.0.0.1. Both registration and authenticated preflights returned 204. An unrelated origin received no allow-origin header.
- Catalogue effects use stable request dependencies, debounce search input, and abort superseded requests. The verified Sajid search produced one settled request and matched the independent Oracle query.
- Researcher and publication university filters use backend identifiers. Riphah used Oracle ID 2. Research-area sorting, favourites page sizing, the interests link, and account error messages were corrected. Unsupported recall claims and static ranking or citation figures were removed from the affected views.
- Four live Oracle Playwright journeys completed. Discovery and retained-account journeys passed on both origins. Registered scholar IDs 6 and 7 retained profile changes, interests, scholar and publication favourites, and recommendation history. Browser checks covered duplicate-email rejection, valid and invalid login, logout, saved-item tabs, admin login and catalogue access, and denial of admin access to scholars.
- Only the previously approved test records and test credentials were changed. The application uses the existing Oracle schema, credentials, and JWT secret.

## Windows recovery on 29 November 2026

- The saved backend and frontend source checkpoint was present. Live development processes were absent after the disconnect. The five backend applications were restored on ports 3000 and 4001–4004. Vite was restored on port 5173.
- The restarted gateway reported Oracle readiness for the academic, analytics, recommendation, and user services. The frontend returned HTTP 200 on both origins. Routine Oracle writes remained enabled.
- The safe five-process integration test uses mock mode, a dedicated test JWT secret, and isolated ports 31347 and 41347–41350. Live browser verification separately uses the original Oracle-backed ports.

### Changes made after recovery

- The browser response listener now separates full document navigations from API response capture. Dashboard and Analytics share a request URL, so a listener could previously match the prior document's response after Chrome discarded its body. The harness unloads the prior document before arming that listener and checks status, method, origin header, query parameters where relevant, and the response body. Unexpected console errors, failed API requests, and uncaught exceptions fail the verified browser scenarios.
- Fixed Node globals for CommonJS tests in the frontend lint configuration. Replaced label-dispatched handlers in active screens with direct catalogue filter, reset, navigation, and dialog actions.
- Added fresh expired-token, retained-account, and account-feedback scenarios. Existing scholar and administrator rows are reused. For the retained-account retest, the harness uses short-lived signed test sessions and retrieves the user from the real API. The earlier password login results are recorded separately. No new test account, password rotation, or database edit was performed after recovery.

### Fresh regression results

- Backend build and lint completed. All 54 Jest tests in 10 suites passed. The five-service integration suite passed, including CORS preflights on both loopback origins and rejection of the unapproved origin.
- The frontend production build and lint passed. All 34 Vitest tests in six files passed.

| Live Oracle browser scenario | localhost | 127.0.0.1 |
| --- | --- | --- |
| Discovery and analytics | Passed | Passed |
| Persisted scholar and administrator controls | Passed | Passed |
| Expired JWT and browser session cleanup | Passed | Passed |
| Incorrect-password and duplicate-signup feedback | Passed | Passed |
| Search and detail navigation, screen directory, not-found screen, and onboarding | Passed | Passed |

Discovery covered Oracle dashboard totals, trimmed researcher search, university and area filtering, sorting, publication pagination and quick filters, comparisons, analytics charts and filters, stored-area trend and ranking empty states, and recommendation categories. Retained sessions covered profile, interests, favourites display and page sizing, history, scholar-role denial, administrator catalogue search and pagination, administrator route navigation, and CSV preview and validation. The two successful new-account signups and the successful password logins are from the previous verification.

All 10 resumed Oracle-backed scenario runs passed. No unexpected browser console error, failed API request, or uncaught page exception appeared in the passing scenarios. Incorrect credentials and expired authentication returned 401, the scholar received 403 on administrator access, and duplicate registration returned 409.

Live OPTIONS checks again returned 204 and the matching allow-origin value for registration and authenticated profile-update requests from both frontend origins. An unrelated origin received no allow-origin header. The final runtime check returned gateway readiness with all four upstream services ready, Oracle connected, routine writes enabled, and HTTP 200 from both frontend origins.

## Startup

Use two PowerShell terminals in the project directory.

```powershell
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
npm.cmd run start:dev
```

```powershell
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\frontend'
npm.cmd run dev
```

Frontend: [localhost](http://localhost:5173) or [127.0.0.1](http://127.0.0.1:5173). [Gateway readiness](http://127.0.0.1:3000/api/v1/health/ready).

## Remaining data dependencies

Publication recommendations require real publication-to-area associations. Area-specific trends and stored university rankings require populated Oracle records. Academic processing is a separate task. Password recovery and institutional single sign-on are unimplemented.
