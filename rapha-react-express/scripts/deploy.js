import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const databaseId = process.env.D1_DATABASE_ID;
if (!/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(databaseId ?? '') ||
    databaseId === '958da38a-d9f4-4a6c-844d-4b3f09c5075d') {
  console.error('Set D1_DATABASE_ID to the UUID of your Cloudflare D1 database. In Workers Builds, add it under Settings > Build > Build variables and secrets.');
  process.exitCode = 1;
} else {
  const mode = 'worker';
  const vite = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
  const build = spawnSync(process.execPath, [vite, 'build', '--mode', mode, '--configLoader', 'native'], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status ?? 1);
  const cli = fileURLToPath(new URL('../node_modules/cf/bin/cf', import.meta.url));
  const result = spawnSync(process.execPath, [cli, 'deploy', '--prebuilt', '--mode', mode, ...process.argv.slice(2)], {
    cwd: new URL('../frontend/', import.meta.url), stdio: 'inherit',
  });
  process.exitCode = result.status ?? 1;
}
