# Backend restart after the 09:21 evidence snapshot

**Superseded for the currently observed managed backend:** the 10:17 evidence shows shared manager ancestry. Keep the individual-child guard intact; do not use its Apply mode for that group. Follow [COORDINATED-MANAGED-RESTART.md](COORDINATED-MANAGED-RESTART.md), starting with a fresh read-only coordinated Preview. The old individual-process instructions below are historical and apply only to independently owned, unshared services.

Run from a normal Windows PowerShell on the laptop, outside Codex's sandbox. Do not use the historical PIDs as stop targets. Keep the website idle and do not start new imports or training during this maintenance window. If work is already active, the helper refuses to stop anything.

## First collect the exact failing assertion

The existing audit now saves the failed endpoint, entity ID, field, expected value, actual value, assertion message and current university's direct Oracle/API values. Missing properties are explicitly represented as `{"type":"undefined"}`. No assertion was removed, converted to a warning, or given a looser tolerance.

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1
```

This read-only run can identify the exact mismatch before a restart. Save its ZIP alongside the previous one.

## Review a fresh restart plan

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Safe-RestartBackend.ps1 -IncludeAcademic
```

The helper revalidates current listeners, PID creation times, Node executable names, absolute compiled entry paths and process ancestry. It reads classification run metadata and checks for Python/importer/training commands. It refuses any target with children, any process also owning an Oracle/frontend port, and any ancestor running `concurrently`, `start-product.cjs`, PM2 or nodemon. It does not kill a process manager or its siblings.

Academic's default automation is enabled, and its existing bootstrap starts a polling timer. For an Academic replacement, the helper asks for an existing administrator login **only to GET classification status**. Password/token values are not saved. It requires no active runs and matching enabled/paused settings. With automation enabled and unpaused, it additionally requires a fresh `UP_TO_DATE` status and zero reported pending records. If that cannot be established, it refuses; it does not disable/modify automation, change `.env`, create pause files, invoke classification endpoints, or assume that the old “no Python processes” snapshot is current.

The zero-pending gate is deliberately conservative: a nonzero reported pending count is a refusal to guarantee an idle restart, not proof that a worker is currently running. Return the refusal/status evidence for review rather than removing the guard.

## Apply the guarded restart

If the plan is accepted, run:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Safe-RestartBackend.ps1 -IncludeAcademic -Apply
```

All preflight checks repeat. Only selected backend processes older than their compiled builds are replaced, in the order Academic, Analytics, Recommendation, User, Gateway. A current process is left running. Before each stop, ownership, identity, work status and manager ancestry are checked again. Oracle, frontend and unrelated Node/Python processes are never selected.

The start command is the existing compiled-entry invocation used inside `start-product.cjs`:

```text
node <project>\backend\dist\apps\academic-service\main.js
node <project>\backend\dist\apps\analytics-service\main.js
node <project>\backend\dist\apps\recommendation-service\main.js
node <project>\backend\dist\apps\user-service\main.js
node <project>\backend\dist\apps\api-gateway\main.js
```

The helper supplies the existing `backend` working directory so the services load their existing `.env`. It uses hidden `Start-Process` windows and local per-service stdout/stderr files. It changes no automation/write/security settings. These are direct compiled Node entries already used by the project, not invented npm scripts.

If any source is newer than its build, nothing is stopped. Use the actual existing build command, then repeat the plan:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
npm run build
```

Do not use `npm run start:dev` to replace individual services: it uses `concurrently --kill-others`. Do not stop `start-product.cjs`: its shutdown handler includes the frontend. A managed-child refusal requires reviewing that actual process tree, not killing the historical PIDs or all Node processes.

The helper leaves any newly started processes intact if a later check fails, rather than risking terminating a new worker as an automatic rollback. It prints the exact `output\backend-restart-<timestamp>\restart-summary.json` path. Return that file on any refusal/failure. No Academic restart is performed unless its safety checks pass; there is no race-proof lock against a collaborator starting a new import, so keep imports idle during the procedure.

## Rerun read-only acceptance

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1
```

Return this ZIP and `restart-summary.json`. The read-only browser run reports profile persistence as **not requested**, not as a failed account test. It never marks full account acceptance complete.

## Separate profile persistence phase

Only after the read-only Oracle/API audit passes:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1 -TestProfilePersistence
```

Enter the existing authorized test member account locally. The runner now refuses this phase before asking for credentials if the read-only audit fails. It verifies the actual edit in Oracle, reload/re-login and the restored original name. No account creation, password rotation or academic record change is authorized by these commands.
