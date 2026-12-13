# Weighting reference

Priority exists to decide order, not to score ideas. Numeric weights (1–10) are prohibited: an LLM cannot calibrate them, they decay silently, and users cannot act on them.

## The three tiers

| Tier | Meaning | Test |
|---|---|---|
| Must | The plan is wrong without it | Omitting it invalidates the goal |
| Should | Materially improves the outcome | Omitting it is a real loss, not a failure |
| Could | Nice to have | Omitting it changes nothing important |

Every assignment requires a one-line reason tied to the user's own words. If no user statement supports the tier, mark it `provisional`.

## Reassessment rules

- Confirm only the top three items with the user. Never present a full ranked list for approval.
- Recheck tiers after Stage 3: a clarifying answer can make a Must into a Could, or vice versa.
- Tier is not permanent. At the next `clarity flow` session, previously assigned tiers are inputs, not decisions.
- Never let tier count exceed roughly 30% Must. If everything is Must, the user has not actually prioritized — return to Stage 3.

## Conflict handling

When two ideas share a tier and compete for the same resource (time, money, attention):

1. State the conflict explicitly as a tension in Stage 2.
2. Make it a load-bearing question in Stage 3 if the answer changes the plan.
3. If the user declines to choose, apply the "smallest reversible first" rule and record it as an assumption.
