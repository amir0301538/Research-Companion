# Live Oracle and website verification

**5 December 2026, Windows workstation.** The first TCP probes reached Oracle at 127.0.0.1:1521. They returned connection refused on ports 3000, 4001–4004 and 5173. The stock direct Oracle diagnostic authenticated to the configured schema and returned 1 from DUAL. A separate read-only query confirmed service freepdb1 and schema RESEARCH_COMPANION. Oracle reported version 23.26.3.0.0.

## Diagnosis

The previous run recorded EACCES before a connection could be made. In this session Oracle was already serving requests, while the six application listeners had not started. Starting the existing launcher resolved the application refusals. A second invocation recognized the healthy running product. No existing process was terminated. No firewall rule, Windows security setting, Oracle listener setting, password or backend environment file was changed.

The Windows service-control inventory was denied. The native listener administration utility returned TNS-12560/TNS-00530 and Windows error 5 even with the Oracle home set for that command. These restricted administration diagnostics cannot identify the historical Windows or sandbox rule responsible for the earlier EACCES. Actual connections, SQL, TCP microservices and Chrome were verified against the workstation. A separate unrestricted interactive Windows security-policy audit was unavailable.

The launch process explicitly set ORACLE_WRITES_ENABLED=false, CLASSIFICATION_WRITES_ENABLED=false, CLASSIFICATION_AUTO_APPLY_ENABLED=false and CLASSIFICATION_INFERENCE_MODE=shadow. The checked-in launcher inherited the settings into its children. The ready endpoint reported Oracle mode and connected academic storage, plus all four services ready and user writes disabled. The local configuration file has its own routine write setting. Use the process overrides below on subsequent verification starts.

## Live functional checks

| Surface | Observed result |
|---|---|
| Oracle read-only export | Physical columns, constraints, taxonomy IDs and publication IDs read successfully. Before and after corpus and taxonomy digests matched. |
| Gateway 3000 and services 4001–4004 | Readiness returned HTTP 200 for Academic, Analytics, Recommendation and User dependencies. |
| Catalogue | Researcher, publication and area lists and detail endpoints succeeded. The Oracle totals were 50 researchers, 4,292 publications and 113 areas. |
| Frontend 5173 | Native Chrome verified live publication list/detail, area detail and researcher photo on both localhost and 127.0.0.1. Responses carried the appropriate origin. |
| Dashboard and analytics | The live dashboard rendered. The publications chart rendered. Overview and research-trend endpoints returned real data. |
| Search | A typed publication search for “learning” displayed the first title returned by the gateway on both origins. |
| Recommendations | Selecting Machine Learning gave 18 associated researchers, 11 universities and zero associated publications. Both origins displayed results and switched categories. The zero publication result is consistent with zero saved publication-area assignments. |
| Incremental inference | An isolated copy of the registry made three real publication IDs appear new. The actual Nest service queued an import job, spawned the real Python worker, reused the stored topic model, processed exactly those IDs and then returned UP_TO_DATE on polling. |
| Missing artifact | A second isolated job referenced a deliberately absent model version. The worker completed the legacy preview, recorded the fallback reason, and made zero repository apply calls. The live gateway remained ready. |
| Importer trigger | Existing importer tests verified atomic marker creation after a committed fixture batch and suppression for an empty batch. No new publication was inserted into Oracle for this check. |
| Startup and training | The startup launcher checks Oracle, starts the product and schedules background inference. The live run and both worker tests invoked inference only. No supervised training command ran. |

The browser's first extended recommendation probe timed out because the 10-item selector did not contain the requested area on its initial page. The corrected probe used the visible area-search control and passed on both origins. The core application required no change.

## Reproduce on the Windows host

Run in a normal PowerShell terminal from the project. These commands keep model and assignment writes off. If the application is already running, the launcher verifies its readiness and returns. A process started earlier with different environment variables needs its usual controlled restart to inherit new settings.

~~~powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
$env:ORACLE_WRITES_ENABLED='false'
$env:CLASSIFICATION_WRITES_ENABLED='false'
$env:CLASSIFICATION_AUTO_APPLY_ENABLED='false'
$env:CLASSIFICATION_INFERENCE_MODE='shadow'
$env:CLASSIFICATION_EXPERIMENT_VERSION='v1'
Get-Service -Name 'Oracle*'
Get-NetTCPConnection -State Listen | Where-Object LocalPort -in 1521,3000,4001,4002,4003,4004,5173 |
  Select-Object LocalAddress,LocalPort,OwningProcess
node backend/scripts/db-check.cjs --direct
node start-product.cjs
~~~

Use a second terminal while the product is running.

~~~powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
Invoke-RestMethod 'http://127.0.0.1:3000/api/v1/health/ready'
node backend/scripts/verify-post-training.cjs
node nlp/artifacts/windows-live-public-browser.cjs
node frontend/tools/post-training-live.cjs
~~~

For a new standalone dry run, export to a new directory and use the existing worker. Reuse the topic-model directory only when policy, model and current taxonomy digests match. The worker verifies this compatibility. With a changed taxonomy follow the existing taxonomy-preview review procedure.

~~~powershell
$py='.\nlp\.venv312\Scripts\python.exe'
$env:HF_HUB_OFFLINE='1'
$dest=Join-Path 'nlp/artifacts' ('readonly-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $dest | Out-Null
node backend/scripts/export-nlp-evaluation-snapshot.cjs "$dest/before.json"
if ($LASTEXITCODE -ne 0) { throw 'Snapshot export failed' }
$modelDir=(Resolve-Path 'backend/.classification-runs/5fb1b54a-b5ec-4bf3-be99-208fb2576816').Path
$model=Get-Content "$modelDir/computing-model.json" -Raw | ConvertFrom-Json
$job=@{policyDigest=$model.compatibility[0];modelDir=$modelDir;experimentMode='shadow';experimentVersion='v1'}
[IO.File]::WriteAllText((Join-Path (Resolve-Path $dest).Path 'job.json'),($job|ConvertTo-Json))
& $py nlp/run_publication_classification.py --input "$dest/before.json" --output "$dest/worker" --job "$dest/job.json"
if ($LASTEXITCODE -ne 0) { throw 'Shadow worker failed' }
node backend/scripts/export-nlp-evaluation-snapshot.cjs "$dest/after.json"
~~~

[Live API responses and readiness](../../nlp/artifacts/post-training-v1/live-http.json) · [Chrome journeys](../../nlp/artifacts/post-training-v1/browser-workflows.json) · [Catalogue and photo journeys](../../nlp/artifacts/post-training-v1/browser.log) · [Incremental and fallback evidence](../../nlp/artifacts/post-training-v1/worker-integration.json) · [Live dry-run summary](../../nlp/artifacts/post-training-v1/live-dry-run-summary.json)
