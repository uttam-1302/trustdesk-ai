# 04 — Usability Evaluation and Iteration

**Product:** TrustDesk AI | **Author:** Buxi Uttam Sinha | **Updated:** 31 December 2026 (IST)

**Prototype:** [trustdeskdemo.netlify.app](https://trustdeskdemo.netlify.app/)

**Status:** Human manual functional verification of the updated prototype is complete, as confirmed by the project author.
It is supported by the AI-assisted desktop functional walkthrough and **16 original screenshots**, including four after/reset captures.

## 1. Objective and Method

Check whether a support lead can inspect sources, distinguish refund amounts, resolve blocked cases,
correct a recommendation, approve explicitly and understand decision history.

| Evidence | Available Record | Scope |
| --- | --- | --- |
| Human manual verification | The project author confirms the completed outcomes in section 3 | Functional checks of the updated prototype; no independent external study claimed |
| AI-assisted functional walkthrough | Supplied desktop-browser report using fictional demo cases | Supports interface and workflow inspection |
| Visual evidence | [16 unchanged JPEGs][gallery], including UT-11, UT-13, UT-15 and UT-17 | Screenshots support visible states; interaction outcomes also rely on the author's confirmation |
| Founder feedback | Two broad founder reviews reported by the applicant | No task logs, timings, ratings or participant quotations supplied |

The original 12 images came from `TrustDesk_MD04_Proof_and_Iteration.zip`; four after/reset images were supplied separately.
All original filenames and checksums are in the [evidence manifest](assets/evidence_manifest.csv).
The captures include resets and do not represent one continuous participant session.

## 2. Founder Review Context

Participant IDs match [01 — User Research](01_user_research.md). Founder identification is retained with confirmed consent.

| ID | Participant | Relevant Perspective | Recorded Feedback |
| --- | --- | --- | --- |
| P01 | Mahima Srivastava, co-founder, edhaaa.com | Customer communication, refund checks and e-commerce operations | Broadly consistent with walkthrough findings, according to the applicant |
| P03 | Kishan, founder, Kampus Companion | Student operations, payments and verification | Broadly consistent with walkthrough findings, according to the applicant |

These founder reviews are separate from the author's completed manual functional verification.
No specific quotation, issue discovery, timed task or preference is attributed to either founder without a record.
The discovery interviews remain research evidence rather than usability-session transcripts.

## 3. Completed Manual Verification

The project author confirms the following outcomes on the updated prototype, in addition to the AI-assisted walkthrough.
No new test session count, duration or quantitative usability score is inferred.

| Check | Verified Outcome | Supporting Evidence |
| --- | --- | --- |
| Ticket reset | Reset completes without infinite loading | Author-confirmed reset retest; [UT-17] shows the restored blocked Version 1 state |
| Duplicate analysis events | Duplicate analysis events were not observed in the reset retest | Author-confirmed interaction result; [UT-17] is supporting state evidence, not an event log |
| Amount labels | Requested and recommended refund amounts are clearly differentiated | [UT-11]: requested/paid $110 versus the $100 approved recommendation |
| Approval terminology | Approval labels now describe the recommendation/decision, with no payment claim | [UT-13]: Recommendation approved, Approved decision amount and no-payment footer |
| Corrected calculation | The corrected $65 recommendation matches the policy calculation | [UT-15]: $80 product price minus $15 discount; $5 original shipping excluded |
| Decision history | Original and corrected recommendations are preserved | [UT-09] and [UT-15]: original $80 retained with the $65 correction and reason |
| Human approval | Explicit human approval is required for the current recommendation | Author-confirmed interaction; [UT-15] awaits approval and [UT-13] shows the approved state |
| Scenario coverage | All six demo scenarios reach their expected review states | Author-confirmed manual verification; scenario details below |
| Direct navigation | Direct ticket URLs work after refreshing | Author-confirmed navigation check; screenshots do not independently demonstrate refresh behavior |

**Interpretation:** The reported reset/loading issue was not reproduced in the completed retest,
and no duplicate analysis events were observed in that retest. This is scoped functional verification,
not a guarantee about every possible interaction or a comprehensive automated regression suite.

## 4. Six-Scenario Review

| Scenario | Expected Review Outcome Verified | Evidence |
| --- | --- | --- |
| NS-1042 — standard refund | $100 recommendation; $110 requested/paid; explicit review and decision approval | Author confirmation; [UT-01], [UT-02], [UT-11] |
| NS-1087 — conflicting policies | Approval blocked while policy authority is unresolved; prepared v2.1 clarification produces $0, Version 2 | Author confirmation; [UT-03], [UT-04] |
| NS-1091 — missing payment | Approval blocked without payment evidence; prepared payment record produces the $75 revision | Author confirmation; [UT-05], [UT-06] |
| NS-1110 — incorrect calculation | $80 proposal blocked; corrected $65 Version 2 retained with history and explicit approval | Author confirmation; [UT-07], [UT-09], [UT-15], [UT-13], [UT-17] |
| NS-1095 — vague request | Expected review state reached, with clarification and human review required before a supported decision | Author-confirmed manual check; no dedicated open-ticket capture supplied |
| NS-1102 — slow analysis | Analysis reaches its expected review state | Author-confirmed manual check; no measured latency or dedicated open-ticket capture supplied |

The NS-1042 banner reports **1.9 seconds** for one run [UT-01]. This application-reported value is not a timed human task or general activation result.
The original walkthrough cancelled the NS-1110 approval modal; the later [UT-13] shows an approved $65 Version 2.
The author now confirms explicit approval behavior; still images alone do not establish the confirmation interaction.

## 5. Findings and Before/After Iteration

These findings come from interface inspection and the supplied walkthrough. They are not invented participant quotes.

| Finding | Before | After / Verification | Product Effect |
| --- | --- | --- | --- |
| UX-01 / P1 — correction consistency | [UT-14] shows old $80 content beside a Version 2 header and $65 rule check | [UT-15] shows a coherent $65 Version 2, calculation, reason and review state; author confirms the corrected amount matches policy | Makes the current decision easier to inspect |
| UX-02 / P2 — amount labels | [UT-01] lists $110 without a Requested label beside a $100 recommendation | [UT-11] clearly labels requested/paid $110 and approved $100; manually verified | Separates customer demand, payment and decision amounts |
| UX-03 / P2 — approval wording | [UT-12] says Refund approved despite no payment being made | [UT-13] uses Recommendation approved and an explicit no-payment footer; manually verified | Clarifies decision approval versus financial execution |
| Reset retest | Corrected [UT-15] and approved [UT-13] states need a reliable return to the initial case | [UT-17] supports the initial mismatch state; author confirms reset completes without infinite loading or observed duplicate analysis events | Supports repeatable demo review |

**Analysis:** The updated labels resolve the documented wording ambiguity, while the corrected state exposes
both calculation and revision history. Completed human manual verification adds interaction evidence to the screenshots.
UT-17 shows NS-1110 restored to Version 1 with $80 flagged against $65 and approval locked; another ticket remains approved.
It supports ticket reset, not a claim that every ticket or all decision history was cleared globally.

### Acceptance Boundaries

- Keep the current recommendation, rule check, calculation, rationale and approved revision consistent.
- Preserve original values and correction reasons rather than overwrite decision history.
- Require explicit approval and keep unresolved critical conflicts or missing evidence blocked.
- Keep recommendation approval distinct from actual payment; this prototype never transfers funds.

## 6. Visual Evidence Quick Access

| Capture | What to Inspect |
| --- | --- |
| [UT-11 — Requested amount after][UT-11] | Requested/paid $110 and approved $100 with discount/shipping breakdown |
| [UT-13 — Approval status after][UT-13] | Approved $65 Version 2, revised terminology and no-payment footer |
| [UT-15 — Update state after][UT-15] | Consistent $65 correction, original $80, reviewer reason and approval still required |
| [UT-17 — Reset retest][UT-17] | Reset NS-1110 at Version 1, mismatch warning and locked approval |

Open [the complete 16-image gallery][gallery] for all before/after, citation, conflict, missing-data and history evidence.
All four new captures support the completed verification record without substituting images for event logs.

## 7. Scope and Limits

This is **human manual verification supported by an AI-assisted functional walkthrough**.
It is not independent external usability testing, a measured usability study or comprehensive automated regression testing.
No participant quotations, test durations, ratings, additional sessions or measured error rates are invented.
Broader accessibility/mobile coverage, failure injection and exhaustive concurrency testing are outside the confirmed checks.

The records are fictional; decisions and history are browser-local, with no real payments or production authorization.
The history is not a secure or tamper-proof audit system [UT-09]. Direct-ticket refresh verification does not establish durable cross-user storage.
This cleanup changes documentation only; it does not modify or redeploy the separate prototype.
Use [05 — Metrics and Experiment](05_metrics_and_experiment.md) for a future controlled evaluation.

[gallery]: assets/usability/evidence_index.md
[UT-01]: assets/usability/01-first-recommendation.jpg
[UT-02]: assets/usability/02-evidence-citation.jpg
[UT-03]: assets/usability/03-policy-conflict.jpg
[UT-04]: assets/usability/04-policy-resolved.jpg
[UT-05]: assets/usability/05-payment-missing.jpg
[UT-06]: assets/usability/06-payment-restored.jpg
[UT-07]: assets/usability/07-calculation-mismatch.jpg
[UT-09]: assets/usability/09-audit-history-settled.jpg
[UT-11]: assets/usability/11-requested-amount-after.jpg
[UT-12]: assets/usability/12-approval-status-before.jpg
[UT-13]: assets/usability/13-approval-status-after.jpg
[UT-14]: assets/usability/14-update-state-before.jpg
[UT-15]: assets/usability/15-update-state-after.jpg
[UT-17]: assets/usability/17-reset-retest.jpg
