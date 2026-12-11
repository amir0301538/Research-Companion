# Collaborator Oracle verification

Phase 3 note: recommendation and user services also report schema mapping pending in Oracle mode; no user persistence or write path exists. Mock development User Service requires a locally generated JWT secret; see `final-project-handover.md`. A successful database connectivity check is not application or user repository verification.

Pull the team's reviewed, committed branch (nothing was pushed automatically). In PowerShell:

```powershell
cd '<repository>\backend'
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
# Privately set DATA_MODE=oracle, ORACLE_USER, ORACLE_PASSWORD and ORACLE_CONNECT_STRING.
npm run db:check
npm run start:dev
```

Use a local read-only account and local listener; do not expose Oracle publicly. `db:check` verifies only `SELECT 1 FROM DUAL`. In Oracle mode Academic needs a successful pool; Analytics starts but reports pending mapping. Catalog and analytics operations deliberately return unavailable even when Oracle is connected. Real Oracle-backed pages and repository tests cannot pass until reviewed mappings and queries are implemented. Run `scripts/oracle-schema-inspection.sql` in SQL Developer as explained in `oracle-schema-requirements.md`; provide sanitized metadata and version/permissions, and only sanitized error codes. Do not share credentials, raw rows or sensitive view text. Frontend setup: `cd ..\frontend; npm ci; npm run dev` and use `http://localhost:5173` with matching CORS origin.

The metadata script now lists foreign-key column pairs and routine names. As the schema owner in SQL Developer, open `backend/scripts/oracle-schema-inspection.sql`, run it using F5, and use Script Output's Save action to write a local file such as `backend/oracle-metadata-review.txt`. If connecting as an application account, execute the commented ALL_* alternatives using the actual verified owner as `:owner`; USER_* results otherwise describe only that account. Access to `V$VERSION` or other metadata may be denied, so continue with the queries that are permitted. Review and redact the saved output before sharing: view definitions and check expressions can contain sensitive literals. This is a local suggested output location, not an automatically generated or verified export. Do not commit this file. No live execution of the script has been possible here.
