# Run the remaining acceptance checks on Windows

Run these commands in a **normal PowerShell window on the laptop**, outside the restricted Codex execution session. Use the existing project and Oracle installation. Do not stop Oracle, NLP, Node processes or Windows security services.

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1 -TestProfilePersistence
```

The command asks for an existing approved test-account email and a hidden password. Only dedicated `example.test` accounts are accepted. It does not create accounts, rotate passwords, edit `.env` or enable Oracle writes. Do not paste passwords into chat. Use the account already authorized for browser testing, and avoid editing it simultaneously elsewhere while this check runs.

The profile verifier independently checks that the account has no indexed public profile or publication links. It submits the name edit through the actual browser, reads the committed name from Oracle, checks the header/sidebar, reloads and signs in again, then signs out and signs in again. In its cleanup block it restores the original name through the existing API and independently checks Oracle again. A failed or uncertain restoration is explicitly recorded in `profileRestorations`.

If you do not have the approved test-account password, collect the read-only checks first:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1
```

This leaves profile persistence incomplete. It never substitutes a newly fabricated account or account statistics.

## What the command collects

- Existing database diagnostic results using the private backend configuration.
- Oracle metadata and direct read-only relationship/source queries compared with API responses.
- Gateway and all four downstream health results.
- Both real frontend origins, with no request interception or controlled academic responses.
- Actual university/area card and detail values, source destinations, local image-byte comparisons, and screenshots when each feature loads.
- Profile activity counts, real Oracle persistence/restoration, and layouts at 1440, 1280, 1024, 768 and 375 px when the approved account is supplied.
- Listening process IDs, build/process timestamps, parent/manager hints and Python process IDs. Command lines and environment secrets are excluded.

Screenshots are created only from the real browser state. An access-error screenshot is labeled as an access failure. No mock success image is created. The fallback icon is exercised against an existing Oracle research area if one naturally requires the fallback; the verifier does not add an artificial academic record.

The runner starts and stops **no application processes**. A timestamp warning about an old process is not proof that it is serving stale code. It may also belong to `start-product.cjs` or a sibling-killing process manager. Return the evidence before any restart so active NLP workers and parent-child dependencies can be checked.

## How to return the results

At the end the command prints:

```text
Evidence ZIP: C:\Users\Computer House\Documents\Research companion FYP\Project\output\final-live-acceptance-YYYYMMDD-HHMMSS.zip
```

Attach that exact ZIP to this conversation. It includes JSON results, sanitized console logs and actual screenshots. It excludes `.env`, passwords, access tokens, NLP models and datasets. If PowerShell blocks script execution, do not disable security or change execution policy; return the exact policy error.

If the archive is not created, return the error text and these files from the printed output folder when present:

- `run-summary.json`
- `process-and-port-evidence.json`
- `oracle-connectivity.txt`
- `live-oracle-verification.json`
- `live-browser-verification.json`
- `screenshots/`

## Individual read-only diagnostic commands

These do not require running the PowerShell script:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
node .\backend\scripts\db-check.cjs --direct
Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in 1521,3000,4001,4002,4003,4004,5173 } | Select-Object LocalAddress,LocalPort,OwningProcess
Invoke-RestMethod 'http://127.0.0.1:3000/api/v1/health/ready' | ConvertTo-Json -Depth 8
```

Run the existing complete read-only audit with an explicit evidence folder:

```powershell
$env:RC_ACCEPTANCE_OUTPUT_DIR = Join-Path (Get-Location) ('output\manual-oracle-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
node .\backend\scripts\verify-academic-regression.cjs
Remove-Item Env:RC_ACCEPTANCE_OUTPUT_DIR
```

These individual commands do not test authenticated profile persistence. Return their sanitized output if the full runner is blocked.
