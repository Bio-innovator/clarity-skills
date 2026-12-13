import path from 'node:path';
import os from 'node:os';

export const PLATFORMS = {
  antigravity: {
    id: 'antigravity',
    name: 'Antigravity',
    aliases: ['agy'],
    skills: {
      global: (home) => path.join(home, '.gemini', 'config', 'skills'),
      project: (cwd) => path.join(cwd, '.agents', 'skills'),
    },
    rules: {
      mode: 'dir',
      format: 'antigravity-md',
      ext: '.md',
      global: (home) => path.join(home, '.gemini', 'config', 'rules'),
      project: (cwd) => path.join(cwd, '.agents', 'rules'),
    },
  },
  claude: {
    id: 'claude',
    name: 'Claude Code',
    aliases: ['claude-code'],
    skills: {
      global: (home) => path.join(home, '.claude', 'skills'),
      project: (cwd) => path.join(cwd, '.claude', 'skills'),
    },
    rules: {
      mode: 'dir',
      format: 'plain-md',
      ext: '.md',
      global: (home) => path.join(home, '.claude', 'rules'),
      project: (cwd) => path.join(cwd, '.claude', 'rules'),
    },
  },
  codex: {
    id: 'codex',
    name: 'OpenAI Codex',
    aliases: ['openai-codex'],
    skills: {
      global: (home) => path.join(home, '.agents', 'skills'),
      project: (cwd) => path.join(cwd, '.agents', 'skills'),
    },
    rules: {
      mode: 'append-block',
      format: 'plain-md',
      global: (home) => path.join(home, '.codex', 'AGENTS.md'),
      project: (cwd) => path.join(cwd, 'AGENTS.md'),
    },
  },
  workbuddy: {
    id: 'workbuddy',
    name: 'WorkBuddy',
    aliases: ['wb'],
    skills: {
      global: (home) => path.join(home, '.workbuddy', 'skills'),
      project: (cwd) => path.join(cwd, '.workbuddy', 'skills'),
    },
    rules: {
      mode: 'dir',
      format: 'always-apply-md',
      ext: '.md',
      global: (home) => path.join(home, '.workbuddy', 'rules'),
      project: (cwd) => path.join(cwd, '.workbuddy', 'rules'),
    },
  },
  codebuddy: {
    id: 'codebuddy',
    name: 'CodeBuddy',
    aliases: ['cb'],
    skills: {
      global: (home) => path.join(home, '.codebuddy', 'skills'),
      project: (cwd) => path.join(cwd, '.codebuddy', 'skills'),
    },
    rules: {
      mode: 'dir',
      format: 'always-apply-md',
      ext: '.md',
      global: (home) => path.join(home, '.codebuddy', 'rules'),
      project: (cwd) => path.join(cwd, '.codebuddy', 'rules'),
    },
  },
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    aliases: [],
    skills: {
      global: (home) => path.join(home, '.config', 'opencode', 'skills'),
      project: (cwd) => path.join(cwd, '.opencode', 'skills'),
    },
    rules: {
      mode: 'append-block',
      format: 'plain-md',
      global: (home) => path.join(home, '.config', 'opencode', 'AGENTS.md'),
      project: (cwd) => path.join(cwd, 'AGENTS.md'),
    },
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    aliases: [],
    skills: {
      global: (home) => path.join(home, '.cursor', 'skills'),
      project: (cwd) => path.join(cwd, '.cursor', 'skills'),
    },
    rules: {
      mode: 'cursor',
      format: 'cursor-mdc',
      ext: '.mdc',
      global: null, // Managed in Cursor Settings UI / app DB
      project: (cwd) => path.join(cwd, '.cursor', 'rules'),
    },
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini CLI',
    aliases: ['gemini-cli'],
    skills: {
      global: (home) => path.join(home, '.gemini', 'skills'),
      project: (cwd) => path.join(cwd, '.gemini', 'skills'),
    },
    rules: {
      mode: 'append-block',
      format: 'plain-md',
      global: (home) => path.join(home, '.gemini', 'GEMINI.md'),
      project: (cwd) => path.join(cwd, 'GEMINI.md'),
    },
  },
  dsh: {
    id: 'dsh',
    name: 'DeepSeek Harness (dsh)',
    aliases: ['deepseek', 'deepseek-harness'],
    skills: {
      global: (home) => path.join(home, '.dsh', 'skills'),
      project: (cwd) => path.join(cwd, '.dsh', 'skills'),
    },
    rules: {
      mode: 'dir',
      format: 'plain-md',
      ext: '.md',
      global: (home) => path.join(home, '.dsh', 'rules'),
      project: (cwd) => path.join(cwd, '.dsh', 'rules'),
    },
  },
  agents: {
    id: 'agents',
    name: 'Universal Agent Skills (.agents)',
    aliases: ['universal', 'standard'],
    skills: {
      global: (home) => path.join(home, '.agents', 'skills'),
      project: (cwd) => path.join(cwd, '.agents', 'skills'),
    },
    rules: {
      mode: 'none',
      format: 'plain-md',
      global: null,
      project: null,
    },
  },
};

export const PRIMARY_TARGETS = [
  'antigravity',
  'claude',
  'codex',
  'workbuddy',
  'opencode',
  'cursor',
  'gemini',
  'dsh',
];

const ALIAS_MAP = new Map();
for (const platform of Object.values(PLATFORMS)) {
  ALIAS_MAP.set(platform.id, platform.id);
  for (const alias of platform.aliases) {
    ALIAS_MAP.set(alias, platform.id);
  }
}

export function resolveTargets(targetInput) {
  if (!targetInput) return [];
  const tokens = targetInput
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const resolved = [];
  const seen = new Set();

  for (const token of tokens) {
    if (token === 'all') {
      for (const id of PRIMARY_TARGETS) {
        if (!seen.has(id)) {
          seen.add(id);
          resolved.push(PLATFORMS[id]);
        }
      }
      continue;
    }

    const id = ALIAS_MAP.get(token);
    if (!id) {
      const valid = [...Object.keys(PLATFORMS), 'all'].join(', ');
      throw new Error(`Unknown target "${token}". Supported targets: ${valid}`);
    }
    if (!seen.has(id)) {
      seen.add(id);
      resolved.push(PLATFORMS[id]);
    }
  }

  return resolved;
}

export function getHomeDir(overrideHome) {
  return overrideHome || process.env.CLARITY_SKILLS_HOME || os.homedir();
}
