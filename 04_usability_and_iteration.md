# 04 — Usability Testing and Iteration

**Product:** TrustDesk AI | **Prepared by:** Buxi Uttam Sinha | **Review date:** 31 December 2026 (IST)

**Reported prototype:** [trustdeskdemo.netlify.app](https://trustdeskdemo.netlify.app/)

**Status:** Supplied walkthrough report and **16 screenshots** reviewed, including four new after/reset captures.
The new images show revised labels, a coherent corrected state and approval; independent regression and human retests remain pending.

## 1. Objective and Evidence

Evaluate whether a support lead can inspect evidence, distinguish amounts, recognize blocked decisions,
correct an incorrect recommendation and understand what was approved.

This document summarizes the supplied review report and screenshots. It does not claim a fresh live-browser
walkthrough or independent human task study during this documentation update.

| Evidence Type | Available Record | Interpretation Boundary |
| --- | --- | --- |
| Expert/functional walkthrough | Supplied report describes an AI-assisted desktop-browser walkthrough of fictional cases | Reported interactions are distinct from what a still image independently proves |
| Interface evidence | Sixteen original JPEGs in [the gallery][gallery] | Captures show interface states, not individual participant sessions |
| Human review | Applicant reports two founders viewed the prototype and gave broadly consistent feedback | No individual task logs, timings, ratings or verbatim quotations supplied |
| Iteration evidence | Three after-images and one reset-labelled capture supplied | Visible changes are documented; still images do not establish transition behavior or a complete regression pass |

The original 12 screenshots came from `TrustDesk_MD04_Proof_and_Iteration.zip`; four additional JPEGs
were supplied separately. All are unchanged in `assets/usability/`; the [manifest](assets/evidence_manifest.csv) records filenames and checksums.
Some cases were reset; the images do not represent one continuous participant session.

## 2. Reported Human Review

Participant IDs remain consistent with [01 — User Research](01_user_research.md).

| ID | Participant | Relevant Perspective | Available Feedback |
| --- | --- | --- | --- |
| P01 | Mahima Srivastava, co-founder, edhaaa.com | Customer requests, refund checks and e-commerce operations | Broadly aligned with the walkthrough, according to the applicant |
| P03 | Kishan, founder, Kampus Companion | Student-facing operations and verification; reported 10,000+ student reach | Broadly aligned with the walkthrough, according to the applicant |

The supplied draft labels the second founder P02; this document uses P03 to avoid confusing that founder
with the placement coordinator in the research document. No prototype-review claim is added for the coordinator.

Neither founder is credited with identifying a specific issue or independently completing a task.
The discovery interviews are separate evidence and do not substitute for usability-session records.

**Analysis:** These perspectives support further investigation of review clarity and accountability.
They do not establish task success rates, measured time savings or which change either person preferred.

## 3. Scenario Results and Interpretation

| Scenario | Screenshot-Supported State | Supplied Walkthrough Outcome | Evidence |
| --- | --- | --- | --- |
| NS-1042 — standard refund | $120 − $20 = $100; $10 shipping excluded; $110 requested/paid; later Recommendation approved | Original walkthrough reports source inspection and approval; new capture clarifies labels | [UT-01], [UT-02], [UT-11], [UT-12] |
| NS-1087 — conflicting policy | Initially blocked for 14-/30-day disagreement; effective v2.1 later produces $0, Version 2 | Reported pass after prepared fictional policy-owner clarification | [UT-03], [UT-04] |
| NS-1091 — missing payment | Initially blocked with payment unavailable; later $80 − $5 = $75, Version 2 | Reported pass after adding a prepared fictional payment record | [UT-05], [UT-06] |
| NS-1110 — incorrect proposal | $80 blocked; corrected $65 Version 2 awaits review, then appears approved; reset-labelled capture returns to blocked Version 1 | New captures extend the original walkthrough with corrected, approved and reset states | [UT-07], [UT-15], [UT-13], [UT-17] |

The NS-1042 banner reports **1.9 seconds** for that run [UT-01]. This is application-reported timing,
not a first-time participant measurement or evidence that the activation target was generally achieved.

The report describes a mandatory approval checkbox and an NS-1110 approval modal showing $65/Version 2.
Those modal states are not among the 16 captures, so their behavior remains report-only.
The original walkthrough cancelled NS-1110 approval; the later [UT-13] separately shows the $65 Version 2 approved.

The visible audit history retains the $80-to-$65 correction and rationale, and explicitly says it is
browser-local and not secure or tamper-proof [UT-09]. Reload persistence was not established by these images.

**Analysis:** The later captures show clearer amount/status labels and agreement across the settled corrected state.
They do not establish correct handler enforcement, authenticated policy verification or real payment safety.

## 4. Prioritized Usability Findings

These findings come from interface inspection and the supplied walkthrough, not attributed participant quotes.

| ID / Priority | Original Observation | User Impact | Iteration Evidence |
| --- | --- | --- | --- |
| UX-01 / P1 | Version 2 and the $65 rule check appear beside fading $80 recommendation content in a transition capture [UT-14] | Inconsistent visible evidence can undermine confidence during review | [UT-15] shows coherent $65 Version 2 content; atomic updates still need regression testing |
| UX-02 / P2 | The ticket card shows $110 without a visible Requested label, while the recommendation is $100 [UT-01] | Requested, paid and refundable amounts may be confused | [UT-11] adds Requested and distinguishes requested/paid $110 from approved $100 |
| UX-03 / P2 | Approved badge says Refund approved, while the footer says no payment was made [UT-12] | A quick scan could mistake decision approval for money movement | [UT-13] uses Recommendation approved and Approved decision amount; the footer says no payment was made |

P1 indicates meaningful risk to understanding a consequential workflow; P2 indicates clarity friction.
No actual participant confusion, incorrect settled amount or unsafe approval is demonstrated.
The transition screenshot shows a content mismatch; it does not establish the code-level root cause.

### UX-01 — Highest-priority acceptance condition

After correction, the recommendation, rule check, calculation, rationale, Version 2 and approval modal
must agree on $65, while preserving the original $80 in history. Keep approval unavailable during an
unfinished update and after validation/save failure. Revalidate the current revision before confirmation.
Apply the same consistency to missing-payment recovery and policy clarification.

### UX-02 and UX-03 — Clarity acceptance conditions

For NS-1042, show **Requested $110**, **Total paid $110** and **Recommended $100** with distinct labels.
Approval status must describe the reviewed recommendation, with an explicit no-payment demo notice.
Preserve recorded historical values, reviewer details and timestamps.

## 5. Before/After Changelog

| Issue | Before | After | Assessment |
| --- | --- | --- | --- |
| UX-01 | [Transition mismatch][UT-14] | [Coherent corrected state][UT-15] | $65, Version 2, discount, rationale and review readiness agree in the captured state; transition timing remains untested |
| UX-02 | [Unlabelled list amount][UT-01] | [Requested amount labelled][UT-11] | Requested/paid $110 is distinguishable from the approved $100 |
| UX-03 | [Ambiguous approval badge][UT-12] | [Recommendation approved][UT-13] | Header, ticket card and footer describe decision approval; no payment is claimed |
| Reset check | [Corrected][UT-15] / [approved][UT-13] Version 2 | [Reset-labelled capture][UT-17] | NS-1110 shows Version 1, $80 mismatch and locked approval again; reset scope and history clearing are not established |

**Iteration analysis:** The screenshots address the two wording issues and show a consistent settled correction.
A still image cannot show whether outdated content briefly appears during saving. [UT-17] supports the restored
blocked state for NS-1110; another ticket remains approved, so it does not prove a complete demo reset.

**This update:** Documentation and evidence organization only. Application files were not changed.
The images document visible changes in the supplied prototype; no local UI implementation or independent deployment check was performed.
This repository holds documentation and evidence; the six-scenario prototype is developed and hosted separately.

## 6. Remaining Post-Fix Verification

- NS-1042: $100 recommendation, $110 requested/paid, working source citation and mandatory confirmation.
- NS-1087: block the unresolved policy conflict; verified demo v2.1 clarification produces $0.
- NS-1091: block missing payment; added verified demo record produces a coherent $75 revision.
- NS-1110: block original $80, save $65 with a reason, and show the same Version 2 in review and confirmation.
- Reject missing reasons, invalid amounts, stale-version approval and unconfirmed submission.
- Verify double clicks, ticket switching/reset during an update and save failures cannot create false success.
- Confirm original/revised values remain in history; test refresh persistence explicitly.
- Exercise vague-request NS-1095, slow-analysis NS-1102, mobile layout and keyboard-only dialogs.
- Use the supplied after-images as visual evidence; verify the deployed revision and record actual regression outcomes.

These interaction checks remain pending. The four new captures document states, not a passed regression suite or a new human session.

## 7. Structured Human Follow-Up

Ask each founder to start a fresh session without being told the answer, then:

1. Determine Alex's refundable amount and inspect its source.
2. Resolve Jordan's policy uncertainty before deciding.
3. Identify Taylor's missing record and recover with the verified demo evidence.
4. Correct Jamie's amount and identify the current revision.
5. Find the change history and explain whether any money moved.

Record actual completion, assistance, errors and elapsed time; ask for confidence/ease ratings only
after the task. Obtain permission for any recording. Target first useful understanding under 120 seconds,
but do not report success without a measured session. Two participants provide qualitative learning.

## 8. Evidence Access and Limits

Open [all 16 screenshots][gallery], including the four after/reset captures. Direct references below open individual files.
No new participant recording, measured task timing or independently verified deployment result was supplied.
The public URL is supplied context; this update did not independently verify the current live deployment.

The demonstrated records and decisions are fictional. External retrieval, real payments, production
authorization, durable auditing and cross-user synchronization were not established.
Use [05 — Metrics and Experiment](05_metrics_and_experiment.md) for a later controlled evaluation.

[gallery]: assets/usability/evidence_index.md
[UT-01]: assets/usability/01-first-recommendation.jpg
[UT-02]: assets/usability/02-evidence-citation.jpg
[UT-03]: assets/usability/03-policy-conflict.jpg
[UT-04]: assets/usability/04-policy-resolved.jpg
[UT-05]: assets/usability/05-payment-missing.jpg
[UT-06]: assets/usability/06-payment-restored.jpg
[UT-07]: assets/usability/07-calculation-mismatch.jpg
[UT-08]: assets/usability/08-corrected-decision.jpg
[UT-09]: assets/usability/09-audit-history-settled.jpg
[UT-11]: assets/usability/11-requested-amount-after.jpg
[UT-12]: assets/usability/12-approval-status-before.jpg
[UT-13]: assets/usability/13-approval-status-after.jpg
[UT-14]: assets/usability/14-update-state-before.jpg
[UT-15]: assets/usability/15-update-state-after.jpg
[UT-16]: assets/usability/16-correction-form.jpg
[UT-17]: assets/usability/17-reset-retest.jpg
