# round-memory

Three-tier project memory skill (NOW.md, PROFILE.md, tasks/) with Coordinator/Specialist multi-conversation boundaries for AI agents. Cross-platform installer for 8+ AI agent platforms.

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx round-memory install --target claude
npx round-memory install --target antigravity
npx round-memory install --target codex
npx round-memory install --target cursor --scope project
npx round-memory install --target opencode
npx round-memory install --target gemini
npx round-memory install --target workbuddy
npx round-memory install --target dsh

# Preview changes without modifying any files
npx round-memory install --target claude --dry-run

# Uninstall cleanly
npx round-memory uninstall --target claude

# List bundled content & supported platform paths
npx round-memory list
```

## Included Skill

- `round-memory`

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
