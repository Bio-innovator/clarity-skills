# clarity-flow

Turn scattered ideas into an executable plan via a six-stage AI agent loop (Capture -> Structure -> Clarify -> Advocate -> Plan -> Compound). Cross-platform installer for 8+ AI agent platforms.

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx clarity-flow install --target claude
npx clarity-flow install --target antigravity
npx clarity-flow install --target codex
npx clarity-flow install --target cursor --scope project
npx clarity-flow install --target opencode
npx clarity-flow install --target gemini
npx clarity-flow install --target workbuddy
npx clarity-flow install --target dsh

# Preview changes without modifying any files
npx clarity-flow install --target claude --dry-run

# Uninstall cleanly
npx clarity-flow uninstall --target claude

# List bundled content & supported platform paths
npx clarity-flow list
```

## Included Skill

- `clarity-flow`

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
