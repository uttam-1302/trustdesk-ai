# TrustDesk AI

An evidence-first simulated AI assistant for customer support refund decisions, built for the AntBox Product Intern assignment.

**Live Demo:** [Open TrustDesk AI](https://trustdeskdemo.netlify.app/)

**Repository:** [Assignment documentation and research evidence](https://github.com/uttam-1302/trustdesk-ai).
The working prototype is developed separately and hosted on Netlify. This repository does not build or deploy it.

## Problem Statement

AI-generated recommendations can be inaccurate, unsupported or based on outdated policies.
Customer support teams need reliable recommendations without losing human control over critical decisions.

## Solution

TrustDesk AI combines AI-assisted recommendations, evidence verification, policy validation and human approval into a transparent refund decision workflow.

## Three Core MVP Features

1. **Evidence-backed recommendations:** Inspect policy citations, payment records and refund calculations.
2. **Conflict detection and human review:** Resolve missing evidence, compare policies and correct recommendations.
3. **Approval and audit trail:** Explicitly review the current decision and retain correction/approval history.

## How It Works

1. Select a customer support ticket.
2. Review the AI-generated recommendation.
3. Inspect the supporting evidence and policy.
4. Resolve conflicts or missing information.
5. Approve or correct the recommendation.
6. Review the decision history.

## Demo Scenarios

| Scenario | Expected Outcome |
| --- | --- |
| Standard refund | Evidence-backed recommendation |
| Conflicting policies | Approval blocked until resolved |
| Missing payment evidence | Approval blocked until verified evidence is supplied |
| Incorrect AI calculation | Human correction required |
| Vague customer request | Clarification and human review |
| Slow analysis | Analysis reaches a reviewable result |

## Functional Verification

The project author confirms completed **human manual verification**, supported by an **AI-assisted desktop functional walkthrough**.
All six demo scenarios reach their expected review states, and direct ticket URLs work after refresh.
The reset retest completed without infinite loading; duplicate analysis events were not observed.
Requested/recommended amounts and approval labels are clear, the corrected $65 matches policy,
original/corrected decisions remain in history, and explicit human approval is required.
See [verification results and screenshots](04_usability_and_iteration.md). This is not an independent external usability study or a comprehensive automated regression suite.

## Product Documentation

| Deliverable | Review Focus |
| --- | --- |
| [01 — User Research](01_user_research.md) | Three reported interviews, 19 survey entries, pain points and invalidated assumptions |
| [02 — Competitive Teardown](02_competitive_teardown.md) | Two tasks across three tools; 17 genuine screenshots |
| [03 — PRD and Strategy](03_prd_and_strategy.md) | Three features, four cuts, four-week sprint and failure matrix |
| [04 — Usability and Iteration](04_usability_and_iteration.md) — optional stretch | Completed human manual verification, AI-assisted walkthrough and 16 screenshots |
| [05 — Metrics and Experiment](05_metrics_and_experiment.md) | Proposed metrics, Shadow → Assisted gate and staged rollout |

Supporting evidence:

- [Interview Evidence](assets/research/evidence_index.md) and [Interview Notes](assets/research/interviews/interview_notes.md)
- [Survey Results](assets/research/survey/survey_analysis.md) — 19 entries, complete answers and analysis
- [Original Survey ZIP](assets/research/survey/ai_workflow_trust_original_export.zip) and [Response CSV](assets/research/survey/ai_workflow_trust_original_responses.csv)
- [Competitive Screenshots](assets/competitive/evidence_index.md)
- [Usability Screenshots](assets/usability/evidence_index.md)
- [Evidence Manifest](assets/evidence_manifest.csv) — original filenames and checksums
- [Original Assignment Coverage Review](assets/review/assignment_checklist.md)

## Prototype Limitations

TrustDesk AI is a simulated prototype using fictional customer records and browser-local decision history.
It does not execute actual financial transactions. Local history is not a secure or tamper-proof audit system.

Named founder interviews, original WhatsApp screenshots and all 19 survey responses remain available.
Tripti Agarwal — IIM PlaceCom Coordinator: The original recording is retained privately and can be provided upon request, subject to participant consent.
Proposed experiment thresholds are not measured results.

## Author

**Buxi Uttam Sinha**

B.Tech, Computer Science and Engineering — KIIT

**Assignment:** AntBox Product Intern
