# Coordinated restart of the existing managed application

**Latest evidence, 6 December:** the 10:32 inventory confirms the backend-only npm run start:dev -> concurrently --kill-others launcher. Five CMD intermediates each connect a verified same-service Nest parent to exactly one compiled Node child. Recognition now requires native/CIM CMD identity, actual cwd, exact payload/compiled file, matching service chain and no extra child. Fresh Preview must revalidate this; no PID is allowlisted. A separate live Oracle idle check returned ORA-00942 specifically on V$SESSION. Prepare now checks this before any pause and refuses while visibility is unavailable. Do not stop the original console or bypass this gate.

6 December 2026 (Pakistan time). No individual managed child may be stopped. The existing Safe-RestartBackend.ps1 refusal remains intact.

## Evidence and launcher identity

The 10:17 restart-summary.json records Academic -> CMD -> Nest -> CMD -> npm -> CMD -> manager Node -> manager CMD -> npm -> outer CMD -> Explorer. Its manager flags deliberately omit command lines. Therefore it proves a shared ancestor, but does **not** prove the exact manager executable or its command arguments. Historical PIDs 2068/22160/17536/5812 must not be used as stop targets.

The installed project has these two relevant launch mechanisms:

| Existing command | Implementation and scope | Restart scope |
| --- | --- | --- |
| backend: npm run start:dev | package.json expands to concurrently --kill-others --names academic,analytics,recommendation,user,gateway plus npm run start:academic, start:analytics, start:recommendation, start:user, start:gateway | All five backend services; no frontend in this package command |
| project: node .\start-product.cjs | Direct compiled Node children for all five services and Vite; a child exit stops tracked siblings | Entire application, including frontend |

The first is strongly consistent with the recorded npm/CMD/Nest chain, but current exact identity must be established from current command arguments, the actual process cwd, canonical installed entry path, complete descendants, and listener ownership. A process name or substring is insufficient. No PM2/ecosystem or alternative process-manager configuration was found in the application startup configuration inventory. The Nest start scripts do not request --watch; a manager flag is not proof of watch mode.

scripts/Inspect-ManagedApplication.ps1 performs that read-only inspection. It recognizes only the exact installed concurrently command matching backend/package.json, or the exact start-product.cjs with the correct cwd. Every Node descendant must be an identified project service/launcher. CMD wrappers must have reviewed exact payloads, with no arbitrary shell chains. Unknown executables/arguments, other console workloads, Python jobs, duplicate/mismatched listener owners, unreadable identities and stale compiled bundles block preparation. It records sanitized signatures instead of raw command lines or environment blocks.

## Shutdown behavior and the polling race

Use Ctrl+C in the **identified original launcher console**, not taskkill, Stop-Process, console Close, an individual child console, or an unrelated terminal. If CMD subsequently asks `Terminate batch job (Y/N)?`, answer Y for that original application batch only. Wait for the prompt to return.

This is the existing interactive stop mechanism, but it is **not a guaranteed graceful drain**. The installed concurrently 10.0.7 KillOnSignal handler calls command.kill(signal); its configured tree-kill dependency invokes `taskkill /pid <child> /T /F` on Windows. Nest also has parent/child signal and exit handling. start-product.cjs calls child.kill() for tracked children. Do not describe those implementations as safely draining an active worker or transaction. Do not add force-kill commands to the procedure.

Academic enables Nest shutdown hooks. Its classification shutdown hook sets stopping=true, clears the 10-second timer and kills an existing worker. Therefore a shutdown while a worker is active would violate the protection requirement. OracleService has a pool-close hook, but Windows forced termination is not proof that it executed.

The user explicitly approved temporary use of the existing authenticated POST /api/v1/admin/classification/automation with `{ "paused": true }`, followed by restoration of the original state. This writes only the existing local classification-runs/automation-paused.json control flag; it does not change .env, Oracle, training data, models, algorithms or scheduling implementation. When the original state was false/absent, restoration through the same API writes false; it restores behavior, not the previous absence of that file.

The pause is persistent across restart and is checked before future timer scans. It does not cancel a running job, await an in-flight processPending scan, or block explicit admin start/pending/retry/apply requests. There is **no atomic quiesce-and-drain endpoint** in the current implementation. The helper waits through three 10-second polling intervals and repeatedly checks current process/run/API state and read-only Oracle idle visibility. This is a conservative observation, not an invented locking guarantee. All collaborators must keep imports, training, admin job triggers and website writes idle during the window. If an atomic drain guarantee is mandatory, stop here: an explicitly authorized lifecycle implementation change would be needed; it is outside this task's prohibition on automation changes.

## Prepare in a separate normal 64-bit PowerShell

Keep the original launcher window available. These helpers never stop/start a process and never launch a classifier.

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\tests\ManagedApplication.Tests.ps1
.\scripts\Coordinated-Restart.ps1 -Phase Preview
node .\backend\scripts\inspect-maintenance-idle.cjs
```

Inspect the printed identity, originalConsoleProcessId, scope, startupDirectory and startupCommand, plus preview/managed-application.json. Return that JSON if any warning/refusal occurs. Do not continue on an unknown or unverified launcher. The complete managed inventory lists current PIDs, parent IDs, creation times, canonical identity signatures and all relevant ports. A read-only Preview never pauses automation.

Set the following variable to the **exact EvidenceDirectory printed above**, not a guessed latest directory:

Proceed to Prepare only if both the inventory and Oracle idle observation pass. The existing 10:32 refused evidence directory must remain unchanged; generate a new Preview.

```powershell
$maintenanceEvidence = 'C:\Users\Computer House\Documents\Research companion FYP\Project\output\coordinated-restart-YYYYMMDD-HHMMSS'
.\scripts\Coordinated-Restart.ps1 -Phase Prepare -EvidenceDirectory $maintenanceEvidence -ApprovedTemporaryPause
```

Prepare privately prompts for an existing administrator login. Credentials/tokens are not saved. It revalidates the same manager and all descendants, checks Python/importer/training commands and raw QUEUED/RUNNING/APPLYING run files, reads live admin status, records the original enabled/paused state, then applies the approved polling pause. It observes four idle samples spanning at least 30 seconds. The read-only Oracle helper checks active sessions/transactions for the configured schema and USER_SCHEDULER_RUNNING_JOBS. An active job/session, unreadable metadata, failed query or privilege error refuses preparation. It never grants privileges or assumes an empty result on failure.

If Oracle returns ORA-00942/ORA-01031 for V$SESSION, return the idle JSON. No privileges or security settings should be changed automatically. The corresponding read-only statements are in backend/scripts/inspect-maintenance-idle.cjs for an existing authorized database operator to review; that operator can establish visibility without stopping Oracle. Do not fabricate an idle report.

On any failure after a pause attempt, the journal retains restoreRequired=true because a network timeout can be ambiguous. Leave the application running and restore using the command below when its API is reachable. Do not automatically resume a stopped, unverified group or start duplicates to recover.

If time passes after successful Prepare, refresh the observation immediately before touching the original console:

```powershell
.\scripts\Coordinated-Restart.ps1 -Phase Recheck -EvidenceDirectory $maintenanceEvidence
```

## Stop the original group and verify it stopped

Only after a successful idle observation, switch to the original console identified by Preview and press Ctrl+C once. Leave Oracle and unrelated terminal windows alone. This is a human action in the existing console; there is no PID kill command in the helper.

In the separate maintenance PowerShell:

```powershell
.\scripts\Coordinated-Restart.ps1 -Phase VerifyStopped -EvidenceDirectory $maintenanceEvidence
```

This requires the entire original managed descendant set to have exited and the group's application ports to be free. It requires the original Oracle listener identity to remain unchanged. For the backend-only group, it additionally requires the same frontend listener identity; for start-product, the frontend is intentionally part of the group stop. Do not continue if a descendant or application listener remains.

## Restart using the exact original command

Run **only the branch identified by Preview**, in the original now-idle launcher window. Do not run both.

For the verified backend-only npm/concurrently group:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
npm run start:dev
```

For the verified entire-application product launcher:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
node .\start-product.cjs
```

The existing npm aggregate starts the five named Nest launchers concurrently. Each Nest start builds and launches its corresponding compiled service; binding order is not guaranteed. The product launcher first checks ports, checks Oracle, builds stale service entries if needed, then starts Academic, Analytics, Recommendation, User and Gateway children plus Vite; it waits for readiness. The helpers introduce no replacement launcher or npm script. Oracle remains running. The approved pause flag remains true through bootstrap, preventing new timer-triggered processing while fresh ownership is checked.

## Verify new ownership, restore automation, then accept against Oracle

After the original launcher reports readiness, in the separate maintenance PowerShell:

```powershell
.\scripts\Coordinated-Restart.ps1 -Phase VerifyStarted -EvidenceDirectory $maintenanceEvidence
.\scripts\Coordinated-Restart.ps1 -Phase Restore -EvidenceDirectory $maintenanceEvidence
.\scripts\Run-LiveAcceptance.ps1
```

VerifyStarted repeats exact launcher/descendant/listener verification, requires replacement service creation times after VerifyStopped, fresh source/build timestamps, exact project compiled entries, Oracle-mode readiness for all four downstreams, the original Oracle identity, and the unchanged separate frontend when applicable. The original enabled/paused behavior is restored through the existing API and independently re-read. Restoration can resume normal polling; it must not be mistaken for a manual training request or used to trigger explicit job endpoints.

If Prepare/Recheck failed while the original app is still running, use the same restoration command to unwind only the approved temporary pause:

```powershell
.\scripts\Coordinated-Restart.ps1 -Phase Restore -EvidenceDirectory $maintenanceEvidence
```

If the API is down or restoration cannot be verified, return the journal and leave restoreRequired=true. Do not edit registry/model/run files to clear it. No automatic process termination, duplicate startup or forced rollback is attempted.

Run the separate authorized profile phase **only after the actual read-only academic audit passes**:

```powershell
.\scripts\Run-LiveAcceptance.ps1 -TestProfilePersistence
```

Use the existing authorized example.test member account locally. The runner edits via the real frontend, verifies Oracle persistence, reload/re-login, and restores the original name. No new account or academic record is created. Both origins and the four corrected feature screenshot groups are handled by the existing live browser runner. Return the printed acceptance ZIP plus coordinated-restart.json and its inventory/Oracle-idle JSONs. Tokens, passwords and raw process command lines are excluded.

## Current acceptance state

The 09:44 actual Oracle/API audit identifies Air University ID 3: Oracle scholars=8, unique linked publications=1,967, citations=70,250, mean scholar h-index=28.75. The old running catalogue omits those metric fields. The exact first failure is `/catalog/universities: 3 scholars` with actual undefined, expected 8. Those figures are evidence, never hardcoded acceptance targets.

The 10:17 helper refusal stopped/restarted zero processes and changed no automation settings. The later 10:32 preview confirmed the exact backend-only concurrently launcher and 33 managed descendants, with five compiled-entry CMD wrappers unrecognized by the old relative-path-only rule. The corrected guard passed 46 local lifecycle tests and now requires exact native/CIM CMD metadata and same-service parent/child context. Fresh local Preview must verify those wrappers under the corrected rule. The approved pause/drain observations, Oracle activity visibility, coordinated restart, live metric acceptance, profile persistence and new application screenshots remain pending. No successful restart or final acceptance is claimed by this document.
