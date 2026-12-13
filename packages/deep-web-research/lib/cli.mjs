import path from 'node:path';
import { PLATFORMS, PRIMARY_TARGETS, resolveTargets, getHomeDir } from './platforms.mjs';
import { runInstall, runUninstall } from './installer.mjs';

function parseArgs(argv) {
  const opts = {
    command: null,
    target: null,
    scope: 'global',
    only: null,
    withRules: false,
    dryRun: false,
    dir: process.cwd(),
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '-v' || arg === '--version') {
      opts.version = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--with-rules' || arg === '--with-rule' || arg === '-r') {
      opts.withRules = true;
    } else if (arg === '--target' || arg === '-t') {
      opts.target = argv[++i];
    } else if (arg.startsWith('--target=')) {
      opts.target = arg.slice('--target='.length);
    } else if (arg === '--scope' || arg === '-s') {
      opts.scope = (argv[++i] || '').toLowerCase();
    } else if (arg.startsWith('--scope=')) {
      opts.scope = arg.slice('--scope='.length).toLowerCase();
    } else if (arg === '--only') {
      opts.only = argv[++i];
    } else if (arg.startsWith('--only=')) {
      opts.only = arg.slice('--only='.length);
    } else if (arg === '--dir') {
      opts.dir = path.resolve(argv[++i]);
    } else if (arg.startsWith('--dir=')) {
      opts.dir = path.resolve(arg.slice('--dir='.length));
    } else if (!arg.startsWith('-') && !opts.command) {
      opts.command = arg.toLowerCase();
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!opts.command) {
    opts.command = opts.target ? 'install' : 'help';
  }
  return opts;
}

function printHelp(manifest) {
  const isSuite = manifest.skills.length > 1;
  const ruleFlagHint = manifest.rules.length > 0 ? ' [--with-rules]' : '';
  const onlyHint = isSuite ? ' [--only s1,s2]' : '';

  console.log(`
${manifest.pkgName} v${manifest.version}
${manifest.description}

Usage:
  npx ${manifest.pkgName} install --target <platform|all> [--scope global|project]${onlyHint}${ruleFlagHint} [--dry-run]
  npx ${manifest.pkgName} uninstall --target <platform|all> [--scope global|project]${onlyHint}${ruleFlagHint} [--dry-run]
  npx ${manifest.pkgName} list

Shorthand:
  npx ${manifest.pkgName} --target claude${ruleFlagHint}

Options:
  -t, --target <list>   Target platform(s), comma-separated or "all":
                        ${PRIMARY_TARGETS.join(', ')}, codebuddy, agents
  -s, --scope <scope>   "global" (default) or "project"
${isSuite ? `      --only <list>     Comma-separated subset of skills: ${manifest.skills.join(', ')}\n` : ''}${manifest.rules.length > 0 ? `  -r, --with-rules      Also install/uninstall companion always-on rule(s): ${manifest.rules.join(', ')}\n` : ''}      --dir <path>      Project directory when --scope project (default: current directory)
      --dry-run         Preview actions without writing or deleting files
  -v, --version         Print version
  -h, --help            Show this help message
`.trim());
}

function printList(manifest) {
  const home = getHomeDir();
  console.log(`\n${manifest.pkgName} v${manifest.version}\n`);
  console.log(`Bundled skills (${manifest.skills.length}):`);
  for (const s of manifest.skills) {
    console.log(`  - ${s}`);
  }
  if (manifest.rules.length > 0) {
    console.log(`\nCompanion always-on rules (${manifest.rules.length}):`);
    for (const r of manifest.rules) {
      console.log(`  - ${r}`);
    }
  }
  console.log(`\nSupported targets:`);
  for (const p of Object.values(PLATFORMS)) {
    const gSkill = p.skills.global('~');
    const pSkill = p.skills.project('.');
    const ruleDesc =
      p.rules.mode === 'none'
        ? 'skills only'
        : p.rules.mode === 'cursor'
          ? `project: ${p.rules.project('.')}/<name>.mdc (global via Settings UI)`
          : p.rules.mode === 'append-block'
            ? `global: ${p.rules.global('~')} | project: ${p.rules.project('.')}`
            : `global: ${p.rules.global('~')}/<name>${p.rules.ext} | project: ${p.rules.project('.')}/<name>${p.rules.ext}`;
    console.log(`  - ${p.id.padEnd(12)} ${p.name}`);
    console.log(`      skills: global ${gSkill} | project ${pSkill}`);
    console.log(`      rules : ${ruleDesc}`);
  }
  console.log(`\nDetected home directory: ${home}`);
}

export function runCli(manifest, argv = process.argv.slice(2)) {
  try {
    const opts = parseArgs(argv);

    if (opts.version) {
      console.log(manifest.version);
      return 0;
    }

    if (opts.help || opts.command === 'help') {
      printHelp(manifest);
      return 0;
    }

    if (opts.command === 'list') {
      printList(manifest);
      return 0;
    }

    if (!['install', 'uninstall', 'remove'].includes(opts.command)) {
      throw new Error(`Unknown command "${opts.command}". Use "install", "uninstall", or "list".`);
    }

    if (!opts.target) {
      throw new Error('Missing required option "--target <platform|all>". Run with "--help" for examples.');
    }

    if (!['global', 'project'].includes(opts.scope)) {
      throw new Error(`Invalid scope "${opts.scope}". Use "global" or "project".`);
    }

    const targets = resolveTargets(opts.target);

    let selectedSkills = manifest.skills;
    if (opts.only) {
      const requested = opts.only
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const name of requested) {
        if (!manifest.skills.includes(name)) {
          throw new Error(
            `Unknown skill "${name}" in --only. Available in ${manifest.pkgName}: ${manifest.skills.join(', ')}`
          );
        }
      }
      selectedSkills = requested;
    }

    const selectedRules = manifest.rules.filter((r) => selectedSkills.includes(r));

    const isUninstall = opts.command === 'uninstall' || opts.command === 'remove';
    const result = isUninstall
      ? runUninstall({
          selectedSkills,
          selectedRules,
          targets,
          scope: opts.scope,
          withRules: opts.withRules,
          dryRun: opts.dryRun,
          projectDir: opts.dir,
        })
      : runInstall({
          packageRoot: manifest.packageRoot,
          selectedSkills,
          selectedRules,
          targets,
          scope: opts.scope,
          withRules: opts.withRules,
          dryRun: opts.dryRun,
          projectDir: opts.dir,
        });

    const header = isUninstall ? 'Uninstall' : 'Install';
    console.log(
      `\n[${manifest.pkgName}] ${header} (${opts.scope}${opts.dryRun ? ', dry-run' : ''}):`
    );
    for (const act of result.actions) {
      console.log(`  - [${act.type}] ${act.name} (${act.platform}): ${act.status} -> ${act.path}`);
    }
    for (const notice of result.notices) {
      console.log(`  ! ${notice}`);
    }

    if (!isUninstall && !opts.withRules && selectedRules.length > 0) {
      console.log(
        `\nTip: Re-run with "--with-rules" to also install the always-on companion rule(s): ${selectedRules.join(', ')}.`
      );
    }

    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}
