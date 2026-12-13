# deep-web-research

Two-stage AI agent deep web research skill with S/A/B/C source grading, cross-source verification, and search trace reporting. Cross-platform installer for 8+ AI agent platforms.

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx deep-web-research install --target claude
npx deep-web-research install --target antigravity
npx deep-web-research install --target codex
npx deep-web-research install --target cursor --scope project
npx deep-web-research install --target opencode
npx deep-web-research install --target gemini
npx deep-web-research install --target workbuddy
npx deep-web-research install --target dsh

# Preview changes without modifying any files
npx deep-web-research install --target claude --dry-run

# Uninstall cleanly
npx deep-web-research uninstall --target claude

# List bundled content & supported platform paths
npx deep-web-research list
```

## Included Skill

- `deep-web-research`

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
