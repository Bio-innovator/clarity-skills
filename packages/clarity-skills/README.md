# clarity-skills

Cross-platform AI agent workflow skills & companion rules suite (clarity-flow, deep-web-research, round-memory, decision-summary, clean-workspace) for Antigravity, Claude Code, Codex, Cursor, OpenCode, Gemini CLI, WorkBuddy, and DeepSeek Harness (dsh).

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx clarity-skills install --target claude --with-rules
npx clarity-skills install --target antigravity --with-rules
npx clarity-skills install --target codex --with-rules
npx clarity-skills install --target cursor --scope project --with-rules
npx clarity-skills install --target opencode --with-rules
npx clarity-skills install --target gemini --with-rules
npx clarity-skills install --target workbuddy --with-rules
npx clarity-skills install --target dsh --with-rules

# Preview changes without modifying any files
npx clarity-skills install --target claude --with-rules --dry-run

# Uninstall cleanly
npx clarity-skills uninstall --target claude --with-rules

# List bundled content & supported platform paths
npx clarity-skills list
```

## Included Skills

- `clarity-flow`
- `deep-web-research`
- `round-memory`
- `decision-summary`
- `clean-workspace`

### Companion Always-On Rules

- `decision-summary` — pass `--with-rules` to install as an always-on rule for your target platform.
- `clean-workspace` — pass `--with-rules` to install as an always-on rule for your target platform.

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
