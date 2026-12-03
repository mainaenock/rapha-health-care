import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const backend = new URL('../backend/', import.meta.url);
const vite = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const api = spawn(process.execPath, ['--env-file-if-exists=.env', '--watch', 'src/server.js'], {
  cwd: backend, stdio: 'inherit',
});
const web = spawn(process.execPath, [vite, '--configLoader', 'native'], { cwd: root, stdio: 'inherit' });
const processes = [api, web];
let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of processes) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
}

for (const child of processes) {
  child.on('exit', (code) => stop(code ?? 0));
  child.on('error', (error) => { console.error(error.message); stop(1); });
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
