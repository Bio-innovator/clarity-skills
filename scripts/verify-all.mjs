import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const PACKAGES_DIR = path.join(REPO_ROOT, 'packages');
const PACKAGE_NAMES = [
  'clarity-skills',
  'clarity-flow',
  'deep-web-research',
  'round-memory',
  'decision-summary',
  'clean-workspace',
];

const NPM_BIN = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

function runNode(scriptPath, args, env = {}) {
  const res = spawnSync(process.execPath, [scriptPath, ...args], {
    encoding: 'utf8',
    env: { ...process.env, ...env },
  });
  if (res.status !== 0) {
    throw new Error(
      `CLI failed (${scriptPath} ${args.join(' ')}):\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
    );
  }
  return res.stdout;
}

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}

function checkDecouplingAndPrivacy() {
  const forbidden = [
    /C:\\Users\\/i,
    /F:\\/i,
    /aWorkbuddy/i,
    /Administrator/i,
    /\bask_question\b/,
    /\binvoke_subagent\b/,
    /\bwrite_file\b/,
    /\bread_file\b/,
    /\bedit_file\b/,
  ];

  const skillAndRuleFiles = [
    ...walkFiles(path.join(REPO_ROOT, 'skills')),
    ...walkFiles(path.join(REPO_ROOT, 'rules')),
  ];

  for (const file of skillAndRuleFiles) {
    const content = fs.readFileSync(file, 'utf8');
    for (const regex of forbidden) {
      assert(
        !regex.test(content),
        `Forbidden pattern ${regex} found in ${path.relative(REPO_ROOT, file)}`
      );
    }
  }
  console.log(`PASS: Privacy & platform-decoupling check (${skillAndRuleFiles.length} source files)`);
}

function checkNpmPackDryRun() {
  for (const pkgName of PACKAGE_NAMES) {
    const pkgDir = path.join(PACKAGES_DIR, pkgName);
    const out =
      process.platform === 'win32'
        ? execFileSync('cmd.exe', ['/c', 'npm.cmd', 'pack', '--dry-run', '--json'], {
            cwd: pkgDir,
            encoding: 'utf8',
          })
        : execFileSync('npm', ['pack', '--dry-run', '--json'], {
            cwd: pkgDir,
            encoding: 'utf8',
          });
    const parsed = JSON.parse(out);
    assert(Array.isArray(parsed) && parsed.length === 1, `Invalid pack output for ${pkgName}`);
    const files = parsed[0].files.map((f) => f.path);
    assert(files.includes('bin/cli.mjs'), `${pkgName} missing bin/cli.mjs`);
    assert(files.includes('package.json'), `${pkgName} missing package.json`);
    assert(files.includes('LICENSE'), `${pkgName} missing LICENSE`);
    assert(files.includes('README.md'), `${pkgName} missing README.md`);
    assert(
      !files.some((f) => f.includes('node_modules') || f.includes('.tmp')),
      `${pkgName} contains forbidden temp/node_modules files`
    );
    console.log(
      `PASS: npm pack --dry-run (${pkgName}: ${files.length} files, ${parsed[0].size} bytes)`
    );
  }
}

function testEndToEndInstallUninstall() {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'clarity-skills-test-'));
  const fakeHome = path.join(tmpRoot, 'home');
  const fakeProject = path.join(tmpRoot, 'project');
  fs.mkdirSync(fakeHome, { recursive: true });
  fs.mkdirSync(fakeProject, { recursive: true });

  const env = { CLARITY_SKILLS_HOME: fakeHome };
  const suiteCli = path.join(PACKAGES_DIR, 'clarity-skills', 'bin', 'cli.mjs');

  try {
    // Seed pre-existing user content in AGENTS.md and GEMINI.md to prove non-destructive append/remove
    const userAgentsPath = path.join(fakeHome, '.codex', 'AGENTS.md');
    fs.mkdirSync(path.dirname(userAgentsPath), { recursive: true });
    fs.writeFileSync(userAgentsPath, '# My Existing Codex Rules\n\n- Keep PRs small.\n', 'utf8');

    const userGeminiPath = path.join(fakeHome, '.gemini', 'GEMINI.md');
    fs.mkdirSync(path.dirname(userGeminiPath), { recursive: true });
    fs.writeFileSync(userGeminiPath, '# My Existing Gemini Rules\n', 'utf8');

    // 1. Suite install across all 8 primary platforms (global + rules)
    runNode(suiteCli, ['install', '--target', 'all', '--scope', 'global', '--with-rules'], env);
    // Run twice to verify idempotency
    runNode(suiteCli, ['install', '--target', 'all', '--scope', 'global', '--with-rules'], env);

    // Check expected skill & rule outputs for all 8 platforms
    const expectedGlobalSkills = [
      path.join(fakeHome, '.gemini', 'config', 'skills', 'clarity-flow', 'references', 'workflow.md'),
      path.join(fakeHome, '.claude', 'skills', 'deep-web-research', 'SKILL.md'),
      path.join(fakeHome, '.agents', 'skills', 'round-memory', 'SKILL.md'),
      path.join(fakeHome, '.workbuddy', 'skills', 'decision-summary', 'SKILL.md'),
      path.join(fakeHome, '.config', 'opencode', 'skills', 'clean-workspace', 'SKILL.md'),
      path.join(fakeHome, '.cursor', 'skills', 'clarity-flow', 'SKILL.md'),
      path.join(fakeHome, '.gemini', 'skills', 'round-memory', 'SKILL.md'),
      path.join(fakeHome, '.dsh', 'skills', 'clarity-flow', 'SKILL.md'),
    ];
    for (const p of expectedGlobalSkills) {
      assert(fs.existsSync(p), `Missing expected global skill file: ${p}`);
    }

    // Check Antigravity frontmatter
    const agyRule = fs.readFileSync(
      path.join(fakeHome, '.gemini', 'config', 'rules', 'decision-summary.md'),
      'utf8'
    );
    assert(agyRule.includes('trigger: always_on'), 'Antigravity rule missing trigger: always_on');

    // Check WorkBuddy frontmatter
    const wbRule = fs.readFileSync(
      path.join(fakeHome, '.workbuddy', 'rules', 'clean-workspace.md'),
      'utf8'
    );
    assert(wbRule.includes('alwaysApply: true'), 'WorkBuddy rule missing alwaysApply: true');

    // Check Claude & DSH clean markdown rules
    assert(
      fs.existsSync(path.join(fakeHome, '.claude', 'rules', 'decision-summary.md')),
      'Missing Claude global rule'
    );
    assert(
      fs.existsSync(path.join(fakeHome, '.dsh', 'rules', 'clean-workspace.md')),
      'Missing DSH global rule'
    );

    // Check idempotent AGENTS.md injection (only 1 start marker per rule, user content preserved)
    const codexAgents = fs.readFileSync(userAgentsPath, 'utf8');
    assert(codexAgents.includes('# My Existing Codex Rules'), 'Codex AGENTS.md lost user text');
    assert(
      (codexAgents.match(/clarity-skills:rule:decision-summary:start/g) || []).length === 1,
      'Codex AGENTS.md duplicated rule block on re-install'
    );

    const geminiMd = fs.readFileSync(userGeminiPath, 'utf8');
    assert(geminiMd.includes('# My Existing Gemini Rules'), 'Gemini GEMINI.md lost user text');
    assert(
      (geminiMd.match(/clarity-skills:rule:clean-workspace:start/g) || []).length === 1,
      'Gemini GEMINI.md duplicated rule block on re-install'
    );

    // 2. Project-scope install for Cursor (.mdc), CodeBuddy, and Universal agents
    runNode(
      suiteCli,
      [
        'install',
        '--target',
        'cursor,codebuddy,agents',
        '--scope',
        'project',
        '--dir',
        fakeProject,
        '--with-rules',
      ],
      env
    );
    const cursorMdc = path.join(fakeProject, '.cursor', 'rules', 'decision-summary.mdc');
    assert(fs.existsSync(cursorMdc), 'Missing Cursor project .mdc rule');
    assert(
      fs.readFileSync(cursorMdc, 'utf8').includes('alwaysApply: true'),
      'Cursor .mdc missing alwaysApply: true'
    );
    assert(
      fs.existsSync(path.join(fakeProject, '.codebuddy', 'rules', 'clean-workspace.md')),
      'Missing CodeBuddy project rule'
    );
    assert(
      fs.existsSync(path.join(fakeProject, '.agents', 'skills', 'clarity-flow', 'SKILL.md')),
      'Missing universal .agents project skill'
    );

    // 3. Uninstall global suite and confirm clean removal + intact user content
    runNode(suiteCli, ['uninstall', '--target', 'all', '--scope', 'global', '--with-rules'], env);
    for (const p of expectedGlobalSkills) {
      assert(!fs.existsSync(p), `Skill was not uninstalled: ${p}`);
    }
    const codexAfter = fs.readFileSync(userAgentsPath, 'utf8');
    assert(
      codexAfter.trim() === '# My Existing Codex Rules\n\n- Keep PRs small.',
      `Codex AGENTS.md not cleanly restored:\n${codexAfter}`
    );
    const geminiAfter = fs.readFileSync(userGeminiPath, 'utf8');
    assert(
      geminiAfter.trim() === '# My Existing Gemini Rules',
      `Gemini GEMINI.md not cleanly restored:\n${geminiAfter}`
    );

    // 4. Test every standalone package CLI individually
    for (const pkgName of PACKAGE_NAMES.filter((n) => n !== 'clarity-skills')) {
      const cliPath = path.join(PACKAGES_DIR, pkgName, 'bin', 'cli.mjs');
      const hasRule = pkgName === 'decision-summary' || pkgName === 'clean-workspace';
      const args = ['install', '--target', 'claude,dsh', '--scope', 'global'];
      if (hasRule) args.push('--with-rules');
      runNode(cliPath, args, env);
      assert(
        fs.existsSync(path.join(fakeHome, '.claude', 'skills', pkgName, 'SKILL.md')),
        `Standalone ${pkgName} failed to install to Claude`
      );
      assert(
        fs.existsSync(path.join(fakeHome, '.dsh', 'skills', pkgName, 'SKILL.md')),
        `Standalone ${pkgName} failed to install to DSH`
      );
      if (hasRule) {
        assert(
          fs.existsSync(path.join(fakeHome, '.claude', 'rules', `${pkgName}.md`)),
          `Standalone ${pkgName} failed to install companion rule`
        );
      }
      const rmArgs = ['uninstall', '--target', 'claude,dsh', '--scope', 'global'];
      if (hasRule) rmArgs.push('--with-rules');
      runNode(cliPath, rmArgs, env);
      assert(
        !fs.existsSync(path.join(fakeHome, '.claude', 'skills', pkgName, 'SKILL.md')),
        `Standalone ${pkgName} failed to uninstall`
      );
    }

    console.log('PASS: End-to-end install/idempotency/uninstall tests across all 8+1 platforms & 6 packages');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

checkDecouplingAndPrivacy();
checkNpmPackDryRun();
testEndToEndInstallUninstall();
console.log('\nALL VERIFICATION CHECKS PASSED!');
