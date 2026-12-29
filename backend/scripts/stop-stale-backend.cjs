const { execFileSync } = require('node:child_process');
const path = require('node:path');

const backend = path.resolve(__dirname, '..').toLowerCase();
const ports = [3000, 4001, 4002, 4003, 4004];

function listeners() {
  const output = execFileSync(
    'powershell.exe',
    [
      '-NoProfile',
      '-Command',
      `Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in ${ports.join(',')} } | Select-Object LocalPort, OwningProcess | ConvertTo-Json -Compress`,
    ],
    { encoding: 'utf8' },
  ).trim();
  if (!output) return [];
  const parsed = JSON.parse(output);
  return Array.isArray(parsed) ? parsed : [parsed];
}

function commandLine(pid) {
  try {
    return execFileSync(
      'powershell.exe',
      ['-NoProfile', '-Command', `(Get-CimInstance Win32_Process -Filter "ProcessId = ${pid}").CommandLine`],
      { encoding: 'utf8' },
    ).trim();
  } catch {
    return '';
  }
}

const stopped = [];
for (const row of listeners()) {
  const pid = Number(row.OwningProcess);
  const line = commandLine(pid).toLowerCase();
  if (!pid || !line.includes(backend)) continue;
  execFileSync('powershell.exe', ['-NoProfile', '-Command', `Stop-Process -Id ${pid} -Force -ErrorAction SilentlyContinue`]);
  stopped.push({ port: row.LocalPort, pid });
}

console.log(JSON.stringify({ stoppedStaleBackendListeners: stopped }));
