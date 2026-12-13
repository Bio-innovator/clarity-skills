# clarity-skills

**Five battle-tested AI Agent Skills + Two Always-On Companion Rules** — zero dependencies, one-command install across **Antigravity, Claude Code, OpenAI Codex, Cursor, OpenCode, Gemini CLI, WorkBuddy, and DeepSeek Harness (`dsh`)**.

[English](./README.md) · [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-Bio--innovator-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/Bio-innovator)

---

## Why This Suite Exists

AI coding and research agents tend to fail in five predictable ways:
1. **Silent ambiguity** — executing an unchosen plan from messy prompts (`clarity-flow`).
2. **Shallow search** — concluding after 1–2 weak web snippets (`deep-web-research`).
3. **Context amnesia & doc sprawl** — repeating mistakes across sessions or spawning dozens of `.md` files (`round-memory`).
4. **Scattered questions** — burying 5 yes/no prompts across 10 paragraphs (`decision-summary`).
5. **Workspace litter** — leaving stray helper scripts and temp dumps in project roots (`clean-workspace`).

> **Real-world result:** Using `round-memory` + `clarity-flow` + `clean-workspace` in a long-running multi-conversation specialist project reduced a sprawling **15-file `.md` directory** down to **strictly 4 living `.md` files** (`HANDOFF.md`, `STATE.md`, one working doc, and `SUMMARY.md`) with zero information loss and zero leftover temp artifacts.

---

## Quick Start

### Option 1 — Install the Full Suite (`clarity-skills`)

```bash
# Install all 5 skills + 2 companion always-on rules
npx clarity-skills install --target claude --with-rules
npx clarity-skills install --target antigravity --with-rules
npx clarity-skills install --target codex --with-rules
npx clarity-skills install --target cursor --scope project --with-rules
npx clarity-skills install --target opencode --with-rules
npx clarity-skills install --target gemini --with-rules
npx clarity-skills install --target workbuddy --with-rules
npx clarity-skills install --target dsh --with-rules

# Install only selected skills
npx clarity-skills install --target claude --only clarity-flow,round-memory

# Preview every action without modifying files
npx clarity-skills install --target all --with-rules --dry-run

# Clean uninstall (preserves your own text in AGENTS.md / GEMINI.md)
npx clarity-skills uninstall --target claude --with-rules
```

### Option 2 — Install Any Skill Individually (5 Standalone Packages)

| Package | What It Solves | Companion Rule | One-Liner Example |
| :--- | :--- | :---: | :--- |
| [`clarity-flow`](./packages/clarity-flow) | 6-stage loop: Capture → Structure → Clarify (≤2 Qs) → Advocate → Plan → Compound | — | `npx clarity-flow --target claude` |
| [`deep-web-research`](./packages/deep-web-research) | Two-phase broad + targeted search, S/A/B/C grading, trace table & `DWR_SPOT` mode | — | `npx deep-web-research --target codex` |
| [`round-memory`](./packages/round-memory) | 3-tier workspace memory (`NOW.md` / `PROFILE.md` / `tasks/`) + Coordinator/Specialist boundaries | — | `npx round-memory --target antigravity` |
| [`decision-summary`](./packages/decision-summary) | Separates analysis from decisions; one numbered decision box with defaults at reply end | Yes | `npx decision-summary --target cursor --scope project --with-rules` |
| [`clean-workspace`](./packages/clean-workspace) | Isolates temp scripts upfront & safely cleans only self-created temp artifacts | Yes | `npx clean-workspace --target dsh --with-rules` |

### Option 3 — Compatible with `npx skills add` (`skills.sh`)

Because the repository keeps standard Agent Skills under `skills/<name>/SKILL.md`, you can also install skills directly via the Vercel Agent Skills CLI:

```bash
npx skills add Bio-innovator/clarity-skills
```

*(Use our `npx clarity-skills ... --with-rules` CLI when you also want the 2 platform-adapted always-on Rules installed automatically.)*

---

## Supported Platforms (8 + 1)

| Platform | `--target` (Aliases) | Skill Path (Global / Project) | Rule Strategy (`--with-rules`) |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `antigravity` (`agy`) | `~/.gemini/config/skills/` · `.agents/skills/` | `rules/<name>.md` (`trigger: always_on`) |
| **Claude Code** | `claude` (`claude-code`) | `~/.claude/skills/` · `.claude/skills/` | `rules/<name>.md` (clean Markdown) |
| **OpenAI Codex** | `codex` (`openai-codex`) | `~/.agents/skills/` · `.agents/skills/` | Idempotent fenced block in `~/.codex/AGENTS.md` or `./AGENTS.md` |
| **WorkBuddy** | `workbuddy` (`wb`) | `~/.workbuddy/skills/` · `.workbuddy/skills/` | `rules/<name>.md` (`alwaysApply: true`) |
| **CodeBuddy** | `codebuddy` (`cb`) | `~/.codebuddy/skills/` · `.codebuddy/skills/` | `rules/<name>.md` (`alwaysApply: true`) |
| **OpenCode** | `opencode` | `~/.config/opencode/skills/` · `.opencode/skills/` | Idempotent fenced block in `~/.config/opencode/AGENTS.md` or `./AGENTS.md` |
| **Cursor** | `cursor` | `~/.cursor/skills/` · `.cursor/skills/` | Project: `.cursor/rules/<name>.mdc` (`alwaysApply: true`); Global: prints notice (app DB) |
| **Gemini CLI** | `gemini` (`gemini-cli`) | `~/.gemini/skills/` · `.gemini/skills/` | Idempotent fenced block in `~/.gemini/GEMINI.md` or `./GEMINI.md` |
| **DeepSeek Harness** | `dsh` (`deepseek`, `deepseek-harness`) | `~/.dsh/skills/` · `.dsh/skills/` | `rules/<name>.md` (clean Markdown) |
| **Universal Standard** | `agents` (`universal`, `standard`) | `~/.agents/skills/` · `.agents/skills/` | Skills only |

- Pass `--target all` to install to all 8 primary platforms at once, or comma-separated lists like `--target claude,cursor,dsh`.
- All `AGENTS.md` / `GEMINI.md` edits use `<!-- clarity-skills:rule:<name>:start --> ... <!-- clarity-skills:rule:<name>:end -->` fences — safe, idempotent on re-install, and cleanly removable on `uninstall` without touching your own instructions.

---

## Repository Layout (5 + 1 Monorepo)

```text
clarity-skills/
├── skills/          # Single source of truth for all 5 skills (also works with `npx skills add`)
├── rules/           # Single source of truth for the 2 companion rules
├── core/            # Zero-dependency cross-platform installer & CLI engine
├── packages/        # 6 publishable npm packages (1 suite + 5 standalone), synced from root
└── scripts/         # `sync-packages.mjs` & `verify-all.mjs`
```

### Local Development & Verification

```bash
node scripts/sync-packages.mjs   # Sync root skills/, rules/, core/ -> packages/*
node scripts/verify-all.mjs      # Run privacy check, npm pack --dry-run, and 8+1 platform E2E tests
```

---

## Support & License

If these workflows save you time or tokens, consider starring the repository or supporting development via [GitHub Sponsors](https://github.com/sponsors/Bio-innovator).

MIT © [Bio-innovator](https://github.com/Bio-innovator)
