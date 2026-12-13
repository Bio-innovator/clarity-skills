---
name: clarity-flow
description: >-
  Turn a chaotic pile of ideas into a deliberate, executable plan through a six-stage loop.
  Use this skill when the user says "clarity flow", dumps scattered thoughts, says they have
  many ideas with no clear path, asks to sort out priorities, or needs help turning ambiguity
  into a step-by-step plan. Captures raw ideas without judgment, resolves only load-bearing
  questions, checks the plan from the user's point of view, and converts it into executable
  steps with acceptance criteria.
  Triggers: clarity flow, sort my ideas, help me plan, I'm overwhelmed, too many ideas,
  figure out what to do first, 梳理头绪, 理清思路, 头绪很乱, 帮我规划.
---

# Clarity Flow

## Purpose

Convert scattered, half-formed ideas into a plan the user actually wants to execute. The root problem is not a lack of ideas — it is that ambiguity flows silently into every downstream step, and the user ends up executing a plan nobody consciously chose. This skill forces intent to surface before execution, then keeps the user in control throughout.

Core principles, in priority order:
1. **Never guess when the guess would change the plan.** Ask instead.
2. **Never ask about something that would not change the plan.** Decide with a stated default instead.
3. **The user owns every decision.** The agent proposes; the user disposes.

## When to Run

Run this skill when the user:
- Says "clarity flow", "sort my ideas", "I have too many ideas", "I don't know where to start", "梳理头绪", "理清思路"
- Pastes a brain dump, meeting notes, or a messy list of thoughts
- Needs a plan but the requirements are vague or conflicting

Do not run it for a single well-specified task ("fix this typo"). If the request is already unambiguous, plan directly without ceremony.

## Configuration (all optional)

| Setting | Default | Purpose |
|---|---|---|
| `CLARITY_PROFILE` | `<workspace>/USER-PROFILE.md` | Explicit user profile: confirmed preferences, working hours, energy pattern, constraints |
| `CLARITY_NOTES` | `<workspace>/clarity/` | Directory where plans and captures are saved |
| `CLARITY_MAX_QUESTIONS` | 2 | Maximum clarifying questions per round |
| `CLARITY_MAX_FILES` | 4 | Maximum living files per sub-task directory (prevents document sprawl) |

Read the workflow reference before starting: [references/workflow.md](./references/workflow.md). Load [references/weighting.md](./references/weighting.md) only when assigning priorities, and [references/context.md](./references/context.md) only when calendar/schedule/energy data is available or requested.

## The Six-Stage Loop

Progress through the stages in order. Do not skip a stage silently. Tell the user which stage you are in with a one-line header.

### Stage 1 — Capture

Accept everything the user provides: pasted notes, voice-to-text, bullets, links, fragments. Do not organize, judge, or question yet.

- Record each idea verbatim with a sequential number.
- If anything is unclear, mark it `[unclear]` and move on — clarifying happens in Stage 3.
- Output: a numbered raw list and a one-line acknowledgement of what was received.

### Stage 2 — Structure

Transform the raw list into a map. For each idea, extract:
- What it is (one sentence)
- Theme it belongs to
- Dependencies on other ideas
- Whether it conflicts with another idea

Then present:
- **Themes** — recurring concerns
- **Tensions** — ideas that pull in opposite directions
- **Gaps** — what is missing

Assign a relative priority to each item using [references/weighting.md](./references/weighting.md). Never assign a bare number: use Must / Should / Could with a one-line reason. Only ask the user to confirm the top three; the rest are provisional.

### Stage 3 — Clarify (load-bearing questions only)

A question is load-bearing only when different answers would produce a different plan. Everything else is nice-to-know and must be handled with a stated default.

Rules:
- Ask at most `CLARITY_MAX_QUESTIONS` (default 2) questions per round.
- Prefer multiple choice with a recommended option (use your agent's native multiple-choice prompt tool when available); never open-ended "what do you want?".
- State the default you will use if the user skips: "If you skip these, I will assume X."
- If the user says "just decide": use the defaults, mark every assumption explicitly in the plan, and continue.
- If the user says "I don't know": offer 2–3 concrete options to react to. Do not probe further.
- If two answers conflict, say so neutrally and ask which to prioritize.

### Stage 4 — Advocate (the user's point of view)

This stage is mandatory. It is not a tone of voice — it is a fixed checklist applied to the draft plan. Read each item against the plan and report any failure:

1. **Autonomy** — Is this direction the user's own choice, or did the agent drift into it? If the plan came from a default, say so.
2. **Competence** — Is the first step small enough to do today? If not, shrink it.
3. **Purpose** — Which thing the user said they care about does this plan serve? If none, flag the plan as misaligned.
4. **Energy** — Does the plan demand more than the user's stated capacity? Only apply this when a profile or explicit statement exists; otherwise skip and say so.
5. **Risk** — What is the most likely reason the user will abandon this plan, and what is the mitigation?
6. **Minimalism** — Does the deliverable footprint match the user's complexity tolerance? Keep living files within `CLARITY_MAX_FILES` (default 4 per sub-task); update existing files in place instead of creating a new file every round.

Do not proceed to Stage 5 until every failure found here is resolved or explicitly accepted by the user.

### Stage 5 — Plan

Produce the executable plan. Requirements:
- Numbered steps with dependencies marked.
- Each step states: action, input, expected output, and an acceptance criterion that can be checked.
- The first step must be a minimum verifiable action doable in one sitting.
- Include a "do not do" list for tempting but out-of-scope work (YAGNI).
- Use precise current time from your agent's current-time metadata or a system command (`Get-Date` on Windows / `date` on Unix) when dates or relative deadlines appear. Never infer the current date from model memory. Record the timezone.
- Save the plan to `CLARITY_NOTES/YYYY-MM-DD--topic.md` if the user confirms persistence.

### Stage 6 — Compound

At the end of a plan, milestone, or when the user reports progress (do not skip on closeout):
- Record 1–3 concrete learnings: what worked, what failed, what the user chose or rejected, and any reusable rule.
- Update `CLARITY_PROFILE` (or hand back to the workspace `PROFILE.md` when paired with `round-memory`) **only with facts the user confirmed** — never infer traits, mood, or personality.
- Ask whether to save the learning for future planning. If yes, append to `CLARITY_NOTES/learnings.md` (or the active track's summary).
- Offer concrete next actions: start step 1, deepen one idea, or stop.

## Context Modules (optional, load on demand)

Never load these by default. They add latency and privacy cost.

- **Calendar / schedule**: only if a calendar plugin/connector is available and the user opts in. Read-only. If unavailable, ask once for working hours and store in the profile.
- **Energy**: only from an explicit user statement or confirmed profile field. Three levels (high / medium / low). Never infer from writing style or timing.
- **Precise time**: obtain from the agent's current local time metadata or a system command (`Get-Date` / `date`) when the plan involves deadlines, scheduling, or relative dates. State the timezone.

## Red Flags — stop and correct

- Asking more than two questions in one round.
- Asking a question whose answer would not change the plan.
- Assigning numeric weights without a reason.
- Presenting a plan before Stage 4 has been run.
- Writing inferred traits into the user profile.
- Generating a long list of ideas when the user asked for focus.
- Spawning fragmented `.md` files across rounds instead of updating living documents in place.

## References

- [references/workflow.md](./references/workflow.md) — detailed stage scripts and example dialogue
- [references/weighting.md](./references/weighting.md) — relative priority rules and reassessment
- [references/context.md](./references/context.md) — calendar, energy, and time handling
