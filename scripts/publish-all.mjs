import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const PACKAGES_DIR = path.join(REPO_ROOT, 'packages');

const PACKAGE_NAMES = [
  'clarity-flow',
  'deep-web-research',
  'round-memory',
  'decision-summary',
  'clean-workspace',
  'clarity-skills',
];

const args = process.argv.slice(2);
const doPublish = args.includes('--publish');
const otpArg = args.find((a) => a.startsWith('--otp='));

console.log(
  doPublish
    ? 'Mode: LIVE PUBLISH (--access public)'
    : 'Mode: DRY-RUN (pass --publish to actually publish to npm)'
);

for (const pkgName of PACKAGE_NAMES) {
  const pkgDir = path.join(PACKAGES_DIR, pkgName);
  const npmArgs = ['publish', '--access', 'public'];
  if (!doPublish) npmArgs.push('--dry-run');
  if (otpArg) npmArgs.push(otpArg);

  console.log(`\n=== ${pkgName} ===`);
  const res =
    process.platform === 'win32'
      ? spawnSync('cmd.exe', ['/c', 'npm.cmd', ...npmArgs], { cwd: pkgDir, stdio: 'inherit' })
      : spawnSync('npm', npmArgs, { cwd: pkgDir, stdio: 'inherit' });

  if (res.status !== 0) {
    console.error(`\nStopped at ${pkgName} (exit code ${res.status}).`);
    process.exit(res.status || 1);
  }
}

console.log(doPublish ? '\nAll 6 packages published successfully!' : '\nAll 6 packages passed publish dry-run!');
