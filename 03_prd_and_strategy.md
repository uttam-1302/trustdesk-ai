# 03 — PRD and Strategy

**Product:** TrustDesk AI | **Owner:** Buxi Uttam Sinha | **Status:** MVP strategy with a separately deployed simulated prototype
**Planning constraint:** Four weeks; one AI engineer and one full-stack engineer.

## 1. Problem, Persona and Outcome

**Persona:** An e-commerce customer support team lead reviewing refunds and escalations.
They check order/payment facts, applicable policy and exceptions, then own the final decision.
This is a focused product choice informed by adjacent-role interviews, not a validated market segment.

**Problem:** Drafting is only part of the work. Operators must verify recommendations and record
consequential decisions. AI adds limited value if setup, correction and checking erase the time saved.

**Functional JTBD:** When a refund request arrives, help me inspect relevant evidence and propose a
next action so I can reach a correct decision without repeatedly searching separate sources.
**Trust JTBD:** Show what supports the recommendation and what remains unresolved.
**Accountability JTBD:** Preserve the recommendation, changes and authorized review outcome.

**Outcome hypothesis:** Reduce complete checked-task time without increasing incorrect commitments.
The supplied assignment scenario's 68% Week-3 abandonment figure is context, not our measured baseline.

## 2. Strategy and Research Basis

| Evidence | Strategic Decision | Source |
| --- | --- | --- |
| P01/P03 check records and policy before refunds | Keep consequential approval with the reviewer | [Interview analysis](01_user_research.md) |
| P02/P03 describe verification and correction effort | Show primary evidence beside the recommendation | [Interview notes](assets/research/interviews/interview_notes.md) |
| Survey: 12/19 prefer human approval; 6/19 choose original-source links | Test a review-led, inspectable workflow; the mixed-role survey does not validate the target segment | [Survey analysis](assets/research/survey/survey_analysis.md) |
| Competitors already calculate, detect conflicts and accept clarification | Match advisory quality; differentiate through the review workflow | [Competitive analysis](02_competitive_teardown.md) |
| Tested chats explicitly lack an official correction entry | Connect revised decisions to recorded history | [ChatGPT audit](assets/competitive/chatgpt/cg_07_audit_status_and_proposed_record.png), [Claude audit](assets/competitive/claude/cl_04_corrected_decision_and_audit_status.png), [Gemini audit](assets/competitive/gemini/gm_01_corrected_decision_and_audit_status.png) |

**Positioning:** A case-review workspace with inspectable evidence, explicit human control and decision history.
Better reasoning, reduced effort and retention gains remain hypotheses.

## 3. Exactly Three Core MVP Features

### Feature 1 — Evidence-backed recommendations

**User story:** See the case facts, applicable policy and calculation supporting the next action.

- Display ticket, order/payment facts, governing policy passage and source version.
- Propose a decision, draft reply and refund amount with visible calculation inputs.
- Distinguish customer claims from verified records; flag missing required evidence.
- Calculate monetary values deterministically in integer cents with an explicit currency.
- Validate prior refunds and remaining refundable balance before accepting an amount.

**Acceptance:** Every material claim has inspectable support; invalid amounts or missing required
records block approval. A citation label alone is insufficient. No recommendation appears as an executed refund.

**Demo case:** NS-1042: $120 price − $20 discount = $100 merchandise; $10 original shipping is excluded
under the supplied fictional policy. The seven-day unopened return is recommended for $100, pending review.
See [calculation evidence](assets/competitive/chatgpt/cg_02_policy_review_and_refund_calculation.png).

### Feature 2 — Conflict detection and human review

**User story:** Identify unresolved authority, compare sources and correct a recommendation safely.

- Compare conflicting passages and show why the decision is blocked.
- Accept additional verified evidence or escalate; require a reason for edits.
- Confirm applicability using effective dates or a policy-owner confirmation, not version recency alone.
- Recalculate and validate a new recommendation revision after material changes.

**Acceptance:** An override reason cannot bypass a critical conflict or missing record.
Required checks must pass before approval; unresolved cases remain blocked or escalated.

**Demo case:** NS-1087: day-21 request; v2.1 permits 14 days, v3.0 permits 30; initially hold.
After the reported confirmation that v2.1 governs, recommend $0 for the standard refund.
See [conflict](assets/competitive/chatgpt/cg_04_policy_conflict_comparison.png) and
[clarified outcome](assets/competitive/chatgpt/cg_06_corrected_refund_recommendation.png).

### Feature 3 — Approval and audit trail

**User story:** Approve the current supported revision and later reconstruct who changed or approved it.

- Save the original recommendation, edits/reasons, source versions and review events.
- Record reviewer, case/revision IDs and timestamps; distinguish suggested from completed actions.
- Require explicit approval; edits invalidate earlier approval and require fresh review.
- Prevent duplicate approval events and preserve history across refreshes.

**Acceptance:** Approval is never inferred from text or granted while critical checks remain unresolved.
A storage failure shows an error rather than an unsaved success. No real payment or customer message is sent.
Browser history demonstrates the interaction; production authorization and audit storage require server controls.

## 4. Four Deliberate Scope Cuts

| Cut | Why Excluded in Four Weeks | Tradeoff |
| --- | --- | --- |
| Autonomous refund execution | Payment integration, recovery and financial authorization expand risk/scope | Operator completes the real transaction elsewhere |
| Omnichannel/CRM integrations | Multiple external systems exceed the bounded prototype plan | Use predefined fictional cases and records |
| Proprietary model training | Data, infrastructure and evaluation are unnecessary to test the workflow | Use deterministic fixtures; evaluate live models separately |
| Advanced analytics dashboard | Does not resolve the first review/approval workflow | Capture only essential workflow events |

These cuts protect the three core features. Optional motion and extra cases are cut before approval safeguards.

## 5. Failure-Handling Matrix

| Failure / Trigger | UX and Exact Microcopy | Fallback | Feedback Captured |
| --- | --- | --- | --- |
| Unclear input or insufficient evidence | Clarification: "I need more information before recommending a decision. Review the highlighted fields." | Preserve case; request clarification or escalate; block approval for critical gaps | Missing field IDs and resolution |
| Conflicting policies | Compare sources: "Two policies disagree. Confirm which policy is effective before continuing." | Block approval until verified applicability is attached | Source IDs, confirmation and reason |
| Human correction | Revision: "Your correction creates a new revision. The original remains in the history." | Revalidate; require reason and new approval | Original/revised values, reason and validation |
| Consequential action | Approval gate: "Authorized review is required. No refund has been processed." | Keep pending or escalate; prototype never executes payment | Reviewer, revision, outcome and timestamp |
| Slow response after eight seconds — stretch | Progress: "This is taking longer than expected. Continue waiting or review manually." | Manual review or retry | Latency, retry and abandonment |
| Missing required source | Blocked: "Required evidence is missing. Add the highlighted records before approval." | Obtain record or escalate; never infer it | Missing source and resolution |
| Generation or persistence error | Error: "We couldn't save or generate this decision. Retry or continue manually." | Preserve available inputs; do not show saved approval | Error category, affected revision and retry outcome |

**Evidence states:** Supported = required evidence and rule checks pass; Needs Review = non-critical
interpretation needs checking; Blocked = required facts, authority or amount checks remain unresolved.
These are evidence states, not calibrated probabilities. Supported still requires human review.
Ticket/document text cannot change approval rules. Keep raw customer text out of product analytics.

## 6. Activation and Core Flow

1. Open the fictional demo case without account creation or external integrations.
2. Inspect the recommendation, calculation and source passage.
3. Resolve missing/conflicting evidence, or edit the recommendation with a reason.
4. Explicitly approve the supported current revision, reject the recommendation, or escalate.
5. Show a successfully saved history event; no external transaction occurs.

**Activation target:** First useful recommendation in under 120 seconds from opening the product.
Useful means a next action, relevant calculation and working evidence links; an empty workspace does not qualify.
Measure failures and assistance alongside successful sessions. Proposed target; not an achieved result.

```mermaid
flowchart LR
    A[Open case] --> B[Inspect evidence and recommendation]
    B --> C{Critical checks pass?}
    C -->|No| D[Clarify or escalate]
    D -->|Evidence supplied| B
    D -->|Unresolved| G[Save escalation]
    C -->|Yes| E[Review and explicitly approve revision]
    E --> F[Save event and confirm]
```

Decision statuses: Pending Review, Needs Clarification, Conflict Detected, Corrected, Approved,
Rejected and Escalated. Rejected means the recommendation was rejected, not automatically the customer claim.
Approved records human approval of a revision; it never means a payment was processed.

## 7. Four-Week Delivery Plan

This is the proposed four-week engineering allocation. A working simulated prototype is already hosted
separately on Netlify; the plan is not a claim that every production acceptance check has been verified.

| Week | AI Engineer | Full-Stack Engineer | Exit Check |
| --- | --- | --- | --- |
| 1 | Recommendation schema, refund rules and reference cases | Demo onboarding and ticket/recommendation workspace | Standard case has the expected inspectable calculation |
| 2 | Evidence mapping, required-field and conflict checks | Source inspection, comparison and clarification | Missing records/conflicts block approval |
| 3 | Correction/revalidation cases and pressure checks | Revision-aware approval and persistent history | Edits require reapproval; refresh and duplicate-click checks pass |
| 4 | Evaluate fixtures/rules; document limits | Usability fixes, accessibility, errors and prototype deployment | Scripted case checks pass; observed usability outcomes reported |

Any live-model accuracy work is a separate evaluation track. Week four is not a production financial release.

## 8. Success Measures and Decision Rules

All targets below are planning proposals. Finalize denominators, uncertainty and stopping rules in
[05 — Metrics and Experiment](05_metrics_and_experiment.md) before a live experiment.

| Metric | Proposed Target | Definition / Boundary |
| --- | --- | --- |
| First useful recommendation | Under 120 seconds | Page open to inspectable next action/calculation/evidence; report failures |
| Activation | At least 70% | New target users viewing a useful recommendation in under 120 seconds / all starting onboarding |
| Week-3 retention | At least 50% | Activated users with a verified decision on days 15–21 after onboarding / activated users with full follow-up |
| Median checked-decision time | At least 25% lower | Include source checking/correction; compare balanced cases with concurrent manual control |
| Materially incorrect recommendations | At most 5%; zero critical failures | Evaluate initial recommendations against reviewed references; any critical failure triggers stop/review |
| Unauthorized irreversible actions | Zero | Prototype executes none; this does not validate production authorization |

**North star:** Unique qualifying reviewed/approved cases per active team lead per week.
Proposed throughput target: at least 20% above the measured manual baseline by pilot week 4.
Active means opening at least one case that week. Error rates use all evaluated initial recommendations;
report generation failures separately.
A completed review is not independent proof of correctness; measure correctness separately.
Deduplicate case approvals and report numerator/denominator, failures and incomplete cases.
A 14-day quality/time study cannot establish Week-3 retention; that requires 21-day follow-up.
Fixtures demonstrate interaction/rule behavior, not live-model accuracy or actual retention.

## 9. Implementation Boundaries and Acceptance

The [working Netlify prototype](https://trustdeskdemo.netlify.app/) is developed and hosted separately.
This repository contains documentation and research evidence, not its application or deployment files.
The demo uses fictional records, simulated recommendations and browser-local decision history.

Store case and source IDs/versions, recommendation revision, currency/amount, validation outcomes,
reviewer/reason, decision status and event timestamps. No credentials or real customer data belong in the demo.
Browser role labels are not authorization; production needs authenticated server enforcement and audit storage.

The prototype is ready for review when all three features work, evidence links resolve, critical gaps
block approval, corrections preserve history, reapproval is required, duplicate clicks are safe,
storage failures are explicit, and keyboard review works. Report observed onboarding/usability results.
Public prototype and repository links are available in the README. The supplied walkthrough supports
the demonstrated settled states; unresolved UX fixes and retests remain explicit in [04](04_usability_and_iteration.md).

Evidence: [research sources](assets/research/evidence_index.md) ·
[competitor gallery](assets/competitive/evidence_index.md) — [source manifest](assets/evidence_manifest.csv).
