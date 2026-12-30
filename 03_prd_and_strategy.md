# 03 — PRD and Strategy

**Status:** Working template. Proposed scope below is a hypothesis awaiting research and competitive evidence.

## Problem and Target User

Hypothesis: Support agents need help drafting policy-grounded replies and recognizing requests that require clarification or escalation.

Add validated user segments, existing workflow, and evidence from [User Research](01_user_research.md) and [Competitive Teardown](02_competitive_teardown.md).

## Product Outcome

Help agents reach a correct, reviewable next action with less time spent checking and correcting drafts. Define measurable targets in [Metrics and Experiment](05_metrics_and_experiment.md).

## Proposed MVP

1. An agent supplies an approved policy and a customer request.
2. The assistant proposes a next action and identifies the supporting policy text.
3. The assistant flags missing information and required escalation.
4. The agent reviews and edits the draft before using it.

Proposed exclusions: autonomous refunds, automatic sending, and production customer-system integrations. Confirm scope after research.

## Requirements and Acceptance Criteria

| ID | Proposed requirement | Acceptance criterion | Evidence / priority |
| --- | --- | --- | --- |
| R1 | Ground recommendations in supplied policy | Each material recommendation identifies its supporting policy; unsupported conclusions are flagged | Pending |
| R2 | Surface missing information | Cases lacking eligibility facts request clarification before recommending approval | Pending |
| R3 | Respect escalation rules | Cases requiring approval or verification explicitly request the appropriate escalation | Pending |
| R4 | Keep agent review in the workflow | Draft remains editable and cannot be sent automatically | Pending |

## Failure Matrix

These are anticipated risks, not measured incidents.

| Failure | Potential impact | Proposed mitigation | Verification |
| --- | --- | --- | --- |
| Invented policy | Incorrect commitment to a customer | Show supporting policy; flag unsupported recommendations | Evaluate against a reviewed policy-based case set |
| Missing eligibility facts | Premature refund recommendation | Identify required missing fields | Test incomplete requests |
| Missed escalation | Unapproved action or promise | Make escalation requirements visible | Test exception and duplicate-charge cases |
| Customer instructions override policy | Invalid recommendation | Treat customer text as case data and preserve policy priority | Test conflicting customer instructions |
| Sensitive data exposure | Customer privacy harm | Minimize inputs and avoid retaining customer text unnecessarily | Review data flow before any real-data pilot |
| Generation failure | Interrupted workflow | Preserve agent input and provide a clear retry state | Simulate service errors |

## Strategy and Tradeoffs

Pending. Explain differentiation using observed competitor gaps, prioritize supported user needs, and document the tradeoffs behind the chosen scope.

## Dependencies and Open Questions

- Who owns and approves the source policy?
- Which support workflow and user segment are in scope?
- What data can be used in a pilot, and what retention is permitted?
- What quality and time thresholds justify shipping?
- Which capabilities must the prototype demonstrate for the assignment?
