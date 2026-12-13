# Context modules reference

These modules are optional. Load only when the user opts in or when relevant data is explicitly available. Default behaviour is to skip them and say so.

## Precise current time

When a plan involves deadlines, relative dates, or scheduling:

1. Obtain time from the agent's current local time metadata or a system command (`Get-Date` on Windows / `date` on Unix), not from model memory.
2. Record the timezone explicitly in the plan header.
3. If the system cannot provide time, state "current time unavailable — dates are relative only".

Never write a specific calendar date that was not obtained from a system source or confirmed by the user.

## Calendar and schedule

- Only read a calendar if a connector/plugin is available AND the user opts in for this session.
- Read-only. Never create, move, or delete calendar events.
- If unavailable, ask once for working hours and blocked slots; store in the profile only after confirmation.
- Summarize availability as blocks, not raw events. Do not copy meeting titles into plans.

## Energy

- Accept only explicit statements ("I have low energy today") or a confirmed profile field.
- Three levels: high / medium / low.
- Effect on planning:
  - high: a demanding first step is acceptable
  - medium: first step must be under 30 minutes
  - low: first step must be under 10 minutes and physically simple
- Never infer energy from writing style, response length, or response time. Never label the user's mood.

## Profile discipline

`USER-PROFILE.md` contains only:
- Confirmed preferences ("I prefer short steps")
- Confirmed constraints ("I work evenings only")
- Confirmed goals ("I care about shipping videos")

Forbidden in profile: personality judgments, inferred mood, unconfirmed priorities, emotional descriptions, anything the user did not explicitly state.
