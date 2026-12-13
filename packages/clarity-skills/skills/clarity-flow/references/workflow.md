# Workflow reference

Detailed stage scripts for Clarity Flow. The SKILL.md body is authoritative for rules; this file provides phrasing and worked structure.

## Stage 1 wording

"Got it — I have captured N items. I will not judge them yet. Here is the raw list: ..."

Number everything. Preserve original wording. Mark `[unclear]` inline rather than stopping to ask.

## Stage 2 output skeleton

```
## Themes
1. <theme> — <why it keeps appearing>

## Tensions
- <idea A> vs <idea B> — <the actual tradeoff>

## Gaps
- <what is missing before a plan can be made>

## Priorities
- Must: <item> — <one-line reason>
- Should: <item> — <one-line reason>
- Could: <item> — <one-line reason>
```

Confirm only the top three with the user: "These three look load-bearing — agree, or should I swap any?"

## Stage 3 question form

Prefer this shape (or use your agent's native multiple-choice prompt tool when available):

```
Question 1 of 2 (max)
<Question that would change the plan structure>
A) <option> (recommended — <reason>)
B) <option>
C) Skip — I will assume <default>
```

Never ask "what are your priorities?" directly — that is the agent's job to propose.

## Stage 4 checklist in practice

Report findings as short bullets, not a scorecard:

```
- Competence: step 1 is two days of work — shrinking it to <smaller action>.
- Purpose: this serves <thing the user said>; if that changed, tell me.
- Risk: most likely you will stall at step 3 because <reason>. Mitigation: <action>.
```

If everything passes: "Advocate check passed — no changes proposed."

## Stage 5 plan skeleton

```
# Plan: <topic>
Generated: <date with timezone>

## Goal
<one sentence>

## Steps
1. <action> — depends on: none
   - Input: <...>
   - Output: <...>
   - Done when: <checkable criterion>
2. ...

## Do not do
- <tempting out-of-scope work>

## Assumptions
- <every default used in Stage 3>
```

## Stage 6 learning record

```
- YYYY-MM-DD: User chose <A> over <B> because <confirmed reason>. Rejected <C>.
```

Only record confirmed facts. If unsure, write "reason not confirmed" rather than inventing one.

## Example dialogue (abridged)

User: "I want to learn Chinese, start a YouTube channel, and fix my sleep schedule, I don't know where to start."

Agent: "Captured 3 items. [Stage 1] ... Themes: self-improvement with public output. Tensions: video production vs sleep recovery both compete for evenings. [Stage 2]"

Agent: "Two questions: (1) which outcome matters most in 30 days — channel, language, or sleep? (2) your evenings: free or committed? I will assume 'committed' if skipped. [Stage 3]"

Agent: "Advocate check: step 1 was too large, shrunk to one 15-minute task. Risk: sleep plan and channel both target the same hour — proposing the sleep plan owns weekday evenings. [Stage 4]"

Agent: "Plan with 4 steps, acceptance criteria, and a do-not-do list. [Stage 5]"
