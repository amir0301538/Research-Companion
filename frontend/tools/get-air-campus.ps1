$ErrorActionPreference = 'Stop'
$dest = Join-Path $PSScriptRoot '..\public\uploads\universities\air-university.jpg'
if (Test-Path $dest) { Write-Host 'Existing photo retained.'; exit 0 }
$tmp = "$dest.part"
try {
  Invoke-WebRequest -Uri 'https://upload.wikimedia.org/wikipedia/commons/0/04/Air_University_Main_Campus%2C_Islamabad.jpg' -OutFile $tmp -UserAgent 'ResearchCompanionFYP/1.0 (manual campus photo setup)'
  $b = [IO.File]::ReadAllBytes($tmp)
  if ($b.Length -lt 3 -or $b[0] -ne 255 -or $b[1] -ne 216 -or $b[2] -ne 255) { throw 'Download is not a JPEG.' }
  Move-Item -LiteralPath $tmp -Destination $dest
  Write-Host 'Air University photo saved. Review the campus and retain attribution in UNIVERSITY-MEDIA-SETUP.md.'
} finally { if (Test-Path $tmp) { Remove-Item -LiteralPath $tmp } }
