# clean-workspace

Prevent AI agent temporary file clutter by isolating scratch files upfront and safely cleaning only self-created temp artifacts (Skill + companion always-on Rule). Cross-platform installer.

Part of the [**clarity-skills**](https://github.com/Bio-innovator/clarity-skills) monorepo (zero dependencies, Node.js >= 18).

## Quick Install

```bash
# Install globally for your AI agent platform
npx clean-workspace install --target claude --with-rules
npx clean-workspace install --target antigravity --with-rules
npx clean-workspace install --target codex --with-rules
npx clean-workspace install --target cursor --scope project --with-rules
npx clean-workspace install --target opencode --with-rules
npx clean-workspace install --target gemini --with-rules
npx clean-workspace install --target workbuddy --with-rules
npx clean-workspace install --target dsh --with-rules

# Preview changes without modifying any files
npx clean-workspace install --target claude --with-rules --dry-run

# Uninstall cleanly
npx clean-workspace uninstall --target claude --with-rules

# List bundled content & supported platform paths
npx clean-workspace list
```

## Included Skill

- `clean-workspace`

### Companion Always-On Rule

- `clean-workspace` — pass `--with-rules` to install as an always-on rule for your target platform.

## Supported Platforms (8 + 1)

`antigravity`, `claude`, `codex`, `workbuddy` (and `codebuddy`), `opencode`, `cursor`, `gemini`, `dsh` (DeepSeek Harness), plus `agents` (universal `.agents/skills` standard) and `all`.

## Documentation & Source

Full documentation, bilingual guide, and real-world workflow examples live in the main repository:

- GitHub: [https://github.com/Bio-innovator/clarity-skills](https://github.com/Bio-innovator/clarity-skills)
- Sponsor: [https://github.com/sponsors/Bio-innovator](https://github.com/sponsors/Bio-innovator)

## License

MIT © Bio-innovator
