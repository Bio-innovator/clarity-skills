---
name: decision-summary
description: >-
  Keep agent replies clean by separating analysis from decisions. Never scatter questions
  across body paragraphs; consolidate every item requiring user judgment, choice, or
  confirmation into one numbered block at the end of the reply with clear options and
  stated defaults.
  Triggers: decision summary, group questions at the end, action box, 汇总待确认,
  统一汇总问题, 最后汇总判断.
---

# Decision Summary

## Purpose

Eliminate fragmented, mid-paragraph questions that force the user to hunt through a long reply to figure out what they need to answer. Body paragraphs deliver facts, work done, and analysis; the end of the reply delivers one clean decision box.

## Rules

1. **Zero scattered questions in the body** — State findings, progress, and tradeoffs cleanly in the main sections without embedding confirmation prompts between paragraphs.
2. **One consolidated decision block at the end** — If anything needs the user's choice, approval, or input, place all items together in a single final section (`### Decisions Needed` / `### 待你确认`).
3. **Numbered, scannable items** — Number every item (`1.`, `2.`, ...). Keep the list short (prefer ≤3 items per turn; combine minor details into defaults).
4. **Actionable options + stated default** — For each item, give concise A/B/C options with a `(Recommended)` tag and state what you will assume if the user skips it.
5. **Skip when nothing needs a decision** — If the turn is complete and requires no judgment, omit the block entirely rather than inventing filler questions.

## Output Template

```markdown
### Decisions Needed

1. **<Decision title>**
   - `A)` <Recommended option> (Recommended)
   - `B)` <Alternative option>
   - *(Default if skipped: A)*

2. **<Next decision>**
   - `A)` ...
   - `B)` ...
   - *(Default if skipped: ...)*
```

## Tip for Always-On Use

Skills load on demand. To keep this formatting rule active on every turn across all conversations, install the companion always-on rule (`--with-rules` via the CLI) into your agent's rules directory or instructions file (e.g., `~/.gemini/config/rules/`, `~/.claude/rules/`, `.cursor/rules/`, `AGENTS.md`, or `GEMINI.md`).
