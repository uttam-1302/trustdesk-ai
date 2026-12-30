# 05 — Metrics and Experiment

**Status:** Experiment planning template; no results or approved thresholds yet.

## Hypothesis

A policy-grounded draft with explicit missing-information and escalation cues can reduce agent handling time while preserving decision correctness. Validate the hypothesis through a controlled pilot.

## Metrics

| Metric | Definition | Role |
| --- | --- | --- |
| Correct next-action rate | Cases with the reviewer-approved next action / all evaluated cases | Primary quality metric |
| Median handling time | Median elapsed time from opening a case to final agent-approved response | Efficiency metric |
| Unsupported commitment rate | Cases containing an unsupported promise in the final response / all evaluated cases | Safety guardrail |
| Escalation compliance | Cases correctly escalated / all cases requiring escalation | Safety guardrail |
| Substantial correction rate | Drafts requiring material policy or action corrections / all reviewed drafts | Diagnostic metric |

Define the review rubric, what counts as a material correction, and how abandoned or failed cases are counted before collecting data.

## Proposed Experiment

- Control: existing support workflow.
- Treatment: TrustDesk AI with mandatory agent review.
- Use synthetic or approved anonymized cases and reviewer-approved reference outcomes.
- Randomize assignment and balance case difficulty. If agents use both workflows, counterbalance order and avoid showing the same agent the same case twice.
- Choose sample size and duration from baseline performance, desired detectable effect, and the analysis plan before launch.
- Have reviewers score correctness using a fixed rubric, hiding treatment assignment where practical.
- Record generation failures, incomplete tasks, exclusions, and assistance consistently across groups.

## Instrumentation Plan

Proposed events: `case_opened`, `draft_requested`, `draft_ready`, `draft_failed`, `draft_edited`, `escalation_selected`, and `response_finalized`. Associate events with anonymous case/session IDs and a prototype version. Do not include raw customer text in analytics events.

## Precommitted Ship-or-Kill Rule

Set the numeric thresholds and evaluation window before running the experiment. This rule remains incomplete until those values are approved.

| Decision input | Required threshold |
| --- | --- |
| Quality | Correct next-action rate meets an agreed minimum and the agreed comparison to control — TBD |
| Efficiency | Median handling-time improvement meets the agreed minimum — TBD |
| Guardrails | Unsupported commitments and missed escalations remain below agreed ceilings — TBD |
| Evidence | Prespecified sample, duration, and uncertainty criteria are met — TBD |

**Ship to the next limited pilot** only if every precommitted condition passes. **Iterate and retest** when evidence is inconclusive or a remediable issue misses a threshold. **Kill the current approach** if it fails the agreed critical guardrail or stopping boundary; define that boundary before launch.

## Results and Decision

Pending. Report sample sizes, exclusions, group metrics, uncertainty, guardrail outcomes, and the decision against the precommitted rule. Do not label the product validated before collecting evidence.
