---
name: round-memory
description: >-
  Maintain a three-tier project memory in the workspace after every completed task round.
  Use this skill after completing each round of substantive tasks (coding, research, planning,
  document writing, file operations, environment setup, troubleshooting) to maintain NOW.md
  (short-term, always read), PROFILE.md (long-term, read on demand), and
  tasks/YYYY-MM-DD-topic.md (per-task archive, read on demand). Prevents duplication and
  controls token cost across AI agent sessions.
  Triggers: update memory, write memory, round memory, project memory, log this round,
  更新记忆, 记忆留存, 记录本轮, 写入记忆.
---

# Round Memory — Three-Tier Project Memory

## Purpose

Maintain a three-tier memory system in the active project workspace so future sessions (including fresh conversations) can restore context quickly, with controlled token cost and no duplicate content:

| Tier | File | Read when | Contents |
|---|---|---|---|
| Short-term | `NOW.md` | **Every round** | Hard constraints, current focus, pointers to other tiers |
| Long-term | `PROFILE.md` | On demand | User preferences, project conventions, goals, constraints, key resources |
| Per-task | `tasks/YYYY-MM-DD-topic.md` | On demand | Full record of one round or task |

The memory root defaults to `<workspace>/.agents/memory/`. Override with the `ROUND_MEMORY_DIR` environment variable or a user-specified workspace path.

## Core Rule: Write Once

A fact must not appear in more than one of `NOW.md`, `PROFILE.md`, and `tasks/*.md`. Information lives in its own tier; other tiers hold pointers only.

If a separate daily log or summary artifact exists, never duplicate memory content into it — leave a single pointer line instead:

```markdown
- Round details: .agents/memory/tasks/YYYY-MM-DD-topic.md
```

## When to Run

- After each substantive round: planning, research, document creation or edits, code changes, file organization, environment setup, troubleshooting, multi-step consultations.
- Skip when: pure small talk, a one-line factual answer, or an acknowledgment with no new state.
- Skip when the user explicitly says not to record this round.
- One write per round, as the last action before the final reply. Never skip silently.

## Read Protocol (start of each round)

1. **Always read** `<memory_root>/NOW.md` (target ≤40 lines).
2. Read `<memory_root>/PROFILE.md` only when the round touches user preferences, background, conventions, or long-term goals.
3. Read a `<memory_root>/tasks/*.md` file only when the round explicitly references past work.
4. Never load all memory files at once.

`NOW.md` begins with a hard-constraints block (see template). Those constraints apply to every round regardless of task.

## Write Protocol (end of each round)

Write in this order, with each tier receiving only its own content:

1. **`tasks/YYYY-MM-DD-topic.md`** — the full round record: decisions, changes, findings, key conclusions, failed attempts, final state. This is the only detailed archive. Use date + short topic as the filename (ASCII, no spaces).
2. **`NOW.md`** — rewrite as a fresh snapshot: hard constraints, current focus, active tasks, open items, pointers. Replace the file contents cleanly; never append "update" sections.
3. **`PROFILE.md`** — update only with user-confirmed stable facts (preferences, background, constraints, goals, key resources). Never write unconfirmed inferences. Curate: add, correct, remove stale entries.

Always read an existing file before modifying it. Never overwrite from memory alone.

## Tier Specifications

### `NOW.md` (short-term, rewritten each round)

```markdown
# NOW — last updated YYYY-MM-DD

## Hard constraints (obey every round)
- User requirements / non-negotiable rules / safety constraints (max 7)

## Current focus
- What the project is, current phase, recent work (3–6 bullets)

## Active tasks
- In-progress tasks with status or blockers ("blocked on user" / "blocked on technical")

## Next steps
- Concrete follow-up actions by priority (3–6 bullets)

## Pointers
- Long-term: PROFILE.md
- This round: tasks/YYYY-MM-DD-topic.md
- Related history: tasks/YYYY-MM-DD-topic.md (read on demand)
```

Keep ≤40 lines; when exceeded, compress focus and next steps, moving detail into a `tasks/` file.

### `PROFILE.md` (long-term, read on demand)

Only cross-session stable facts the user has confirmed:
- User background, preferences, and working habits
- Project conventions: directory layout, naming rules, iteration workflow
- Confirmed goals, constraints, timelines, and key resources

Forbidden: secrets/tokens, unconfirmed inferences, mood or personality descriptions, volatile project state.

### `tasks/YYYY-MM-DD-topic.md` (per-task, read on demand)

Full round record: dated important events, decisions with rationale, changes, discoveries, failed attempts with error messages, final state. Once written, a task file is an archive — do not edit it. To correct something, create a new file and note it in the `NOW.md` pointer.

## Guidance by Workflow Type

### Development & technical workflows
- Record branch, recent commit, build/test status, known-broken tests
- Record failed attempts and error messages — prevents repeating mistakes across sessions
- Split open items into "blocked on user" vs "blocked on technical"

### Planning, research & advisory workflows
- Record decisions with rationale and open options; give next steps clear deadlines
- Separate distinct domains or applications into clear files or sections
- Reference sensitive or large documents by file path rather than copying them into memory

## Writing Rules

- Write in the language the user prefers for project files; be terse and itemized; date each entry using the current system/session local time.
- `NOW.md` ≤40 lines; `PROFILE.md` ≤100 lines; task files unbounded but focused.
- Never record secrets, temporary search results, or easily recoverable information.

## Multi-Conversation Collaboration (Coordinator & Specialist Tracks)

When a long-running workspace spans a **Coordinator conversation** (overall planning & master memory) and one or more **Specialist conversations** (isolated deep dives such as an interview, paper, or feature module):

- **Master memory ownership**: Only the Coordinator writes to `<workspace>/.agents/memory/` (`NOW.md`, `PROFILE.md`, `tasks/`). Specialists must never overwrite these files.
- **Track isolation**: Each Specialist works inside a dedicated sub-directory `<workspace>/<track>/`, starting from a Coordinator-issued `<track>/HANDOFF.md`.
- **Track state index**: Inside `<track>/`, the Specialist maintains at most **one** compact `<track>/STATE.md` (≤40 lines) tracking progress and active files, updating existing documents in place rather than proliferating `.md` files.
- **Canonical closeout (`SUMMARY.md`)**: When a track finishes, the Specialist must write the exact filename `<track>/SUMMARY.md` (never drift to an ad-hoc filename alone) containing:
  1. Outcome & key timeline
  2. Issues, gaps, and lessons learned
  3. Reusable takeaways / assets
  4. **`Confirmed Stable Facts for PROFILE.md`** — bullet list of user-confirmed long-term facts discovered during the track, ready for the Coordinator to absorb into master `PROFILE.md` upon user review.

## Initialization

If the three-tier files do not exist in `<workspace>/.agents/memory/`, create `NOW.md` (with an empty hard-constraints block), `PROFILE.md`, and the `tasks/` directory. After first creation, ask the user to confirm the hard constraints.
