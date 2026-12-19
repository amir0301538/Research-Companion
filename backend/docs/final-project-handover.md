# Research Companion handover — partial Phase 3

The repository contains a React/Vite frontend and five Nest applications: gateway 3000; Academic TCP 4001; Analytics TCP 4002; Recommendation TCP 4003; User TCP 4004. The development accounts and academic fixtures are demonstrations. Actual Oracle integration, user persistence, persistent administrator provisioning, academic recommendation validation and several frontend screens are incomplete. This is not a production deployment.

For a local Windows mock setup, from the repository:

```powershell
cd '<repository>\backend'
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
# Set DATA_MODE=mock and set JWT_SECRET to a private random value of at least 32 characters.
# Generate a random value locally when needed (do not commit it):
node -e "process.stdout.write(require('crypto').randomBytes(48).toString('base64'))"
npm run start:dev
```

Copy the generated value into the local ignored `.env`; do not share it. Do not overwrite an existing configuration. Use separate terminals and `npm run start:gateway`, `npm run start:academic`, `npm run start:analytics`, `npm run start:recommendation`, `npm run start:user` if desired. The same local secret must be available to gateway and user service. Registration creates temporary memory-only USER accounts that disappear when User Service restarts. For a temporary local mock-mode administrator only, set both DEV_ADMIN_EMAIL and DEV_ADMIN_PASSWORD in the ignored local .env and use NODE_ENV=development. The password is hashed in memory; the account disappears when the service stops. Never commit these values. Production and Oracle modes reject this provisioning. The only supported administrative operation is the protected read-only overview.

In another terminal:

```powershell
cd '<repository>\frontend'
npm ci
npm run dev
```

Default frontend origin is `http://localhost:5173`; set backend `FRONTEND_ORIGIN` to the exact origin if it differs. Swagger is `http://localhost:3000/api/docs`. Run backend `npm run build`, `npm run lint`, `npm test`, `npm run test:e2e`; the last uses isolated ports and a temporary test-only secret. Run frontend `npm run lint`, `npm test`, `npm run build`. See `final-api-reference.md` and `phase-3-report.md`.

For the Oracle-owning collaborator, privately configure the actual local Oracle account and connection in `.env` and run `npm run db:check`; this only checks connectivity. Use the read-only metadata script as described in `collaborator-oracle-verification.md`, sanitize before sharing, and do not expose the Oracle listener publicly. Academic, analytics, recommendation and user data access remain blocked in Oracle mode until verified mappings and approved persistence exist.

The repo's existing branch is a scraper branch and `backend/`, `frontend/`, `research_area_reviews.csv` are untracked. Coordinate a suitable branch with collaborators and review files before staging. Example commands for **manual review only**:

```powershell
git status --short
git add --dry-run -- backend/ frontend/
git add -- backend/ frontend/
git status --short
git diff --cached --stat
git commit -m "Add Research Companion applications"
git push -u origin <reviewed-branch-name>
```

Do not stage the unrelated CSV without deciding its purpose and ownership. Verify ignored secrets and the staged diff before committing; nothing was committed or pushed by this task.

```mermaid
flowchart LR
 Frontend --> Gateway
 Gateway --> Academic
 Gateway --> Analytics
 Gateway --> Recommendation
 Gateway --> User
 Academic --> Oracle[(Existing Oracle, mapping pending)]
 Academic --> Fixture[Mock fixtures]
 Analytics --> Fixture
 Recommendation --> Fixture
 User --> Memory[Temporary development users]
```
