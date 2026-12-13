import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const VERSION = '1.0.0';
const AUTHOR = 'Bio-innovator';
const REPO_URL = 'https://github.com/Bio-innovator/clarity-skills';
const FUNDING_URL = 'https://github.com/sponsors/Bio-innovator';

const PACKAGE_SPECS = [
  {
    name: 'clarity-skills',
    description:
      'Cross-platform AI agent workflow skills & companion rules suite (clarity-flow, deep-web-research, round-memory, decision-summary, clean-workspace) for Antigravity, Claude Code, Codex, Cursor, OpenCode, Gemini CLI, WorkBuddy, and DeepSeek Harness (dsh).',
    skills: [
      'clarity-flow',
      'deep-web-research',
      'round-memory',
      'decision-summary',
      'clean-workspace',
    ],
    rules: ['decision-summary', 'clean-workspace'],
    keywords: [
      'ai-agent',
      'agent-skills',
      'skill-md',
      'antigravity',
      'claude-code',
      'codex',
      'cursor',
      'opencode',
      'gemini-cli',
      'workbuddy',
      'deepseek-harness',
      'dsh',
    ],
  },
  {
    name: 'clarity-flow',
    description:
      'Turn scattered ideas into an executable plan via a six-stage AI agent loop (Capture -> Structure -> Clarify -> Advocate -> Plan -> Compound). Cross-platform installer for 8+ AI agent platforms.',
    skills: ['clarity-flow'],
    rules: [],
    keywords: ['ai-agent', 'agent-skills', 'planning', 'clarity-flow', 'skill-md', 'claude-code', 'cursor', 'codex'],
  },
  {
    name: 'deep-web-research',
    description:
      'Two-stage AI agent deep web research skill with S/A/B/C source grading, cross-source verification, and search trace reporting. Cross-platform installer for 8+ AI agent platforms.',
    skills: ['deep-web-research'],
    rules: [],
    keywords: ['ai-agent', 'agent-skills', 'deep-research', 'fact-check', 'skill-md', 'claude-code', 'cursor', 'codex'],
  },
  {
    name: 'round-memory',
    description:
      'Three-tier project memory skill (NOW.md, PROFILE.md, tasks/) with Coordinator/Specialist multi-conversation boundaries for AI agents. Cross-platform installer for 8+ AI agent platforms.',
    skills: ['round-memory'],
    rules: [],
    keywords: ['ai-agent', 'agent-skills', 'memory', 'round-memory', 'skill-md', 'claude-code', 'cursor', 'codex'],
  },
  {
    name: 'decision-summary',
    description:
      'Keep AI agent replies clean by consolidating every open question into one numbered decision block with defaults at the end (Skill + companion always-on Rule). Cross-platform installer.',
    skills: ['decision-summary'],
    rules: ['decision-summary'],
    keywords: ['ai-agent', 'agent-skills', 'agent-rules', 'decision-summary', 'skill-md', 'claude-code', 'cursor', 'codex'],
  },
  {
    name: 'clean-workspace',
    description:
      'Prevent AI agent temporary file clutter by isolating scratch files upfront and safely cleaning only self-created temp artifacts (Skill + companion always-on Rule). Cross-platform installer.',
    skills: ['clean-workspace'],
    rules: ['clean-workspace'],
    keywords: ['ai-agent', 'agent-skills', 'agent-rules', 'clean-workspace', 'skill-md', 'claude-code', 'cursor', 'codex'],
  },
];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function buildPackageReadme(spec) {
  const isSuite = spec.skills.length > 1;
  const hasRules = spec.rules.length > 0;
  const ruleFlag = hasRules ? ' --with-rules' : '';

  const skillList = spec.skills.map((s) => `- \`${s}\``).join('\n');
  const ruleSection = hasRules
    ? `\n### Companion Always-On Rule${spec.rules.length > 1 ? 's' : ''}\n\n${spec.rules
        .map((r) => `- \`${r}\` — pass \`--with-rules\` to install as an always-on rule for your target platform.`)
        .join('\n')}\n`
    : '';

  return `# ${spec.name}

${spec.description}

Part of the [**clarity-skills**](${REPO_URL}) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

\`\`\`bash
# Install globally for your AI agent platform
npx ${spec.name} install --target claude${ruleFlag}
npx ${spec.name} install --target antigravity${ruleFlag}
npx ${spec.name} install --target codex${ruleFlag}
npx ${spec.name} install --target cursor --scope project${ruleFlag}
npx ${spec.name} install --target opencode${ruleFlag}
npx ${spec.name} install --target gemini${ruleFlag}
npx ${spec.name} install --target workbuddy${ruleFlag}
npx ${spec.name} install --target dsh${ruleFlag}

# Preview changes without modifying any files
npx ${spec.name} install --target claude${ruleFlag} --dry-run

# Uninstall cleanly
npx ${spec.name} uninstall --target claude${ruleFlag}

# List bundled content & supported platform paths
npx ${spec.name} list
\`\`\`

## Included Skill${isSuite ? 's' : ''}

${skillList}
${ruleSection}
## Supported Platforms (8 + 1)

\`antigravity\`, \`claude\`, \`codex\`, \`workbuddy\` (and \`codebuddy\`), \`opencode\`, \`cursor\`, \`gemini\`, \`dsh\` (DeepSeek Harness), plus \`agents\` (universal \`.agents/skills\` standard) and \`all\`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [${REPO_URL}](${REPO_URL})
- Sponsor: [${FUNDING_URL}](${FUNDING_URL})

## License

MIT © ${AUTHOR}
`;
}

function buildCliEntrypoint(spec) {
  return `#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: ${JSON.stringify(spec.name)},
  version: ${JSON.stringify(VERSION)},
  description: ${JSON.stringify(spec.description)},
  skills: ${JSON.stringify(spec.skills)},
  rules: ${JSON.stringify(spec.rules)},
  packageRoot,
});

process.exit(exitCode);
`;
}

for (const spec of PACKAGE_SPECS) {
  const pkgDir = path.join(REPO_ROOT, 'packages', spec.name);
  fs.rmSync(pkgDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(pkgDir, 'bin'), { recursive: true });
  fs.mkdirSync(path.join(pkgDir, 'lib'), { recursive: true });

  // Sync shared zero-dependency core
  copyDir(path.join(REPO_ROOT, 'core'), path.join(pkgDir, 'lib'));

  // Sync bundled skills
  for (const skillName of spec.skills) {
    copyDir(
      path.join(REPO_ROOT, 'skills', skillName),
      path.join(pkgDir, 'skills', skillName)
    );
  }

  // Sync companion rules if any
  const filesList = ['bin/', 'lib/', 'skills/', 'LICENSE', 'README.md'];
  if (spec.rules.length > 0) {
    fs.mkdirSync(path.join(pkgDir, 'rules'), { recursive: true });
    for (const ruleName of spec.rules) {
      fs.copyFileSync(
        path.join(REPO_ROOT, 'rules', `${ruleName}.md`),
        path.join(pkgDir, 'rules', `${ruleName}.md`)
      );
    }
    filesList.push('rules/');
  }

  // CLI entrypoint
  fs.writeFileSync(path.join(pkgDir, 'bin', 'cli.mjs'), buildCliEntrypoint(spec), 'utf8');

  // LICENSE & README
  fs.copyFileSync(path.join(REPO_ROOT, 'LICENSE'), path.join(pkgDir, 'LICENSE'));
  fs.writeFileSync(path.join(pkgDir, 'README.md'), buildPackageReadme(spec), 'utf8');

  // package.json
  const pkgJson = {
    name: spec.name,
    version: VERSION,
    description: spec.description,
    type: 'module',
    bin: {
      [spec.name]: './bin/cli.mjs',
    },
    files: filesList,
    keywords: spec.keywords,
    author: AUTHOR,
    license: 'MIT',
    engines: {
      node: '>=18.0.0',
    },
    repository: {
      type: 'git',
      url: `git+${REPO_URL}.git`,
      directory: `packages/${spec.name}`,
    },
    homepage: `${REPO_URL}#readme`,
    bugs: {
      url: `${REPO_URL}/issues`,
    },
    funding: {
      type: 'github',
      url: FUNDING_URL,
    },
  };

  fs.writeFileSync(
    path.join(pkgDir, 'package.json'),
    JSON.stringify(pkgJson, null, 2) + '\n',
    'utf8'
  );
  console.log(`Synced package: packages/${spec.name}`);
}
