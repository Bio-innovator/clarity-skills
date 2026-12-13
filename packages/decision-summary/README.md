# decision-summary

Keep AI agent replies clean by consolidating every open question into one numbered decision block with defaults at the end (Skill + companion always-on Rule). Cross-platform installer.

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx decision-summary install --target claude --with-rules
npx decision-summary install --target antigravity --with-rules
npx decision-summary install --target codex --with-rules
npx decision-summary install --target cursor --scope project --with-rules
npx decision-summary install --target opencode --with-rules
npx decision-summary install --target gemini --with-rules
npx decision-summary install --target workbuddy --with-rules
npx decision-summary install --target dsh --with-rules

# Preview changes without modifying any files
npx decision-summary install --target claude --with-rules --dry-run

# Uninstall cleanly
npx decision-summary uninstall --target claude --with-rules

# List bundled content & supported platform paths
npx decision-summary list
```

## Included Skill

- `decision-summary`

### Companion Always-On Rule

- `decision-summary` — pass `--with-rules` to install as an always-on rule for your target platform.

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
