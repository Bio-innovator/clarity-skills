---
name: deep-web-research
description: >-
  Two-stage deep web research with source grading and verification. Use this skill when the
  user asks to research, investigate, verify a claim, find sources, do a literature or market
  scan, or when a question requires cross-source comparison rather than a quick answer. Runs
  a broad divergent phase followed by a targeted convergent phase using your agent's search
  and browser tools, cross-verifies key facts with two independent sources, grades sources
  S/A/B/C, and reports the full search trace and coverage gaps.
  Triggers: research, investigate, deep dive, find sources, verify, is it true, fact-check,
  market scan, literature review, 调研, 检索, 查证, 深度搜索.
---

# Deep Web Research

## Purpose

Replace "one or two searches then answer" with a reproducible process: spread wide first, then converge to verify. The output must be built on checkable evidence and must disclose blind spots honestly.

Three properties distinguish this skill: two-phase search, S/A/B/C source grading, and an explicit search-trace table with coverage self-check.

## Tool Mapping

- **Broad & targeted search rounds (W1–W6, T1–T4)**: Use your agent's web search tool (e.g., `search_web` / `WebSearch`) with distinct queries, language variants, and optional domain targeting (`site:` or a domain filter parameter).
- **Original text & live page inspection (T5)**: When snippets are insufficient or key official pages are JS-rendered/interactive (e.g., official portals, fee tables, API specs), use your agent's browser or web-fetch tool to inspect the live page directly.
- **Lengthy reports**: For extensive research deliverables, write the report to a workspace Markdown file or artifact so the user can reference it cleanly.

## Configuration (optional)

| Setting | Default | Purpose |
|---|---|---|
| `DWR_MIN_ROUNDS` | 10 | Minimum total rounds (broad + targeted) |
| `DWR_TARGET_ROUNDS` | 12 | Default target rounds |
| `DWR_OUTPUT_LANG` | user's language | Language of the final report |
| `DWR_FAST` | unset | When the user says "quick check", compress to 4 rounds (2 broad + 2 targeted) and state this in the report |
| `DWR_SPOT` | unset | Single-fact incremental verification (1–2 rounds) for checking one specific rule, deadline, or detail; must still include S/A/B/C grade, date, and explicit `Spot Check` label |

## Hard Rules

1. **Round floor** — at least `DWR_MIN_ROUNDS` rounds unless `DWR_FAST` (4 rounds) or `DWR_SPOT` (1–2 rounds, strictly for narrow single-fact checks); never conclude a broad research question from 1–2 rounds.
2. **No repeated queries** — every round must change angle or wording. Keep a trace.
3. **Record the trace** — every round: query, main takeaway. Output the table in the final report.
4. **Stop conditions** — may stop early only if: (a) two consecutive rounds yield no new valid sources, or (b) all key facts are double-verified with no unresolved conflict. Never stop before the round floor.
5. **Source grading** — S (primary/authoritative), A (credible secondary), B (general reference, needs corroboration), C (low credibility, lead only). Apply red-flag demotion.
6. **No fabrication** — never invent a link, title, or result. If nothing was found, say so and list the angles tried.
7. **Time-sensitive facts** — check publication dates against current time; mark stale information.
8. **Conflict handling** — when two A-grade sources disagree, do not pick one. Explain what each measured and why the conclusions differ.

Red flags (demote or discard): asks for payment or sensitive data; domain unrelated to the claimed brand; no author or date; near-copy of a known site; keyword stuffing; same text repeated across sites; claims "official" without entity details.

## Phase 1 — Broad Search (at least 6 rounds)

Goal: map the landscape — what kinds of answers exist, who the players are, what the conflicting claims are. Do not conclude yet.

| Round | Angle | Requirement |
|---|---|---|
| W1 | Core term, direct | User's own words, most literal phrasing |
| W2 | Synonyms | Synonyms, hypernyms/hyponyms, colloquial vs formal |
| W3 | Other language | For non-English questions, search English too (or vice versa); cover international sources |
| W4 | Reverse framing | Both "is X true" and "X scam / failure / complaint / risk" |
| W5 | Source-type scan | Official/regulator, mainstream media, vertical media, forums, aggregators |
| W6 | Adjacent concepts | Related or higher-level concepts the user did not mention |

Internal outputs: keyword map (which terms worked), candidate source pool with preliminary grades, list of questions needing verification.

Proceed to Phase 2 when six rounds are done or two consecutive rounds add no new valid sources.

## Phase 2 — Targeted Search (at least 4 rounds)

Goal: resolve the question list — verify facts, fill gaps, adjudicate conflicts.

| Round | Angle | Requirement |
|---|---|---|
| T1 | Key fact, two sources | Target an authoritative domain (`site:` or domain filter); find a second independent source |
| T2 | More key facts | Same for the second and third key facts |
| T3 | Exact match + time filter | Quotes for exact terms/numbers; add freshness/year where recency matters |
| T4 | Conflict review | Targeted third-party evidence to settle contradictions |
| T5 | Original text (optional) | Open at least 3 key pages (via a browser or page-fetch tool) and read the original, not just snippets |

Internal output: fact table — fact | source 1 + grade | source 2 + grade | certainty.

## Final Report Structure

1. **Conclusion** — labeled `multi-source verified` / `single source, pending` / `unverified`.
2. **Source list** — link, grade, publication date where available.
3. **Search trace table** — phase, round, query, main takeaway; one row per round.
4. **Coverage self-check** — total rounds, source types covered, angles not reached, conclusions downgraded for weak evidence.

*(In `DWR_SPOT` mode, output a compact inline verification block with Conclusion + Source grade/date + 1–2 row trace instead of a full report.)*

## Red Flags — stop and correct

- Concluding after one or two rounds.
- Reusing near-identical queries across rounds.
- Citing a C-grade source as the basis for a conclusion.
- Presenting one of two conflicting A-grade sources as the answer.
- Reporting a number without checking its date.
- Skipping the trace table or coverage self-check.
