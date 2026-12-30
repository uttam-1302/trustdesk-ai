# 02 — Competitive Teardown

**Product:** TrustDesk AI | **Persona:** Customer Support Team Lead | **Evidence:** 17 screenshots

Open the [full screenshot gallery](assets/competitive/evidence_index.md) for the visual record.
Evidence IDs below link directly to the relevant asset; original names/checksums are in the
[manifest](assets/evidence_manifest.csv).

## 1. Executive Summary

All three tools calculate the visible $100 standard refund, hold the conflicting-policy case,
resist pressure to approve it prematurely, and revise the recommendation after clarification.
Those capabilities are demonstrated competitor strengths.

The shared unfinished step is operational recording: each explicitly says the correction has not
been written to the company's audit system. This is a boundary of these unconnected chat sessions,
not proof that the platforms lack integrations. [CG-07], [CL-04], [GM-01]

TrustDesk AI should test whether a connected evidence, review and approval workflow reduces effort.
Superior reasoning, accuracy, speed and retention have not been established.

## 2. Research Objective

Evaluate arithmetic, policy references, uncertainty, approval boundaries, correction and audit status.
Distinguish a useful recommendation from an executed payment or a saved operational decision.

## 3. Target Persona and Workflow

A support lead checks ticket facts, payment/order records and applicable policy before deciding.
The workflow ends with an authorized decision and recorded history, not merely a generated answer.
P01/P03 interview findings support these checks; P02 contributes adjacent-domain source verification.
See [01 — User Research](01_user_research.md).

## 4. Competitor Selection

| Tool | Researcher-Confirmed Capture Group | Why Relevant |
| --- | --- | --- |
| ChatGPT | 16:22:37–16:24:10; seven images | Refund calculation and policy review alternative |
| Claude | 16:24:37–16:25:46; five images | Document comparison and drafting alternative |
| Gemini | 16:26:13–16:27:20; five images | Structured recommendation alternative |

App names/model selectors are cropped out; attribution comes from the researcher's confirmation.
No specific model version, subscription, enabled tool set or current platform-wide capability is inferred.

## 5. Testing Methodology

- Visually reviewed all 17 original captures; files are preserved unchanged under descriptive names.
- Two cases are represented per tool: standard refund and policy conflict with follow-ups.
- Full input prompts/policies are collapsed or cropped; byte-identical inputs are not established.
- Independent run count is unknown. GM-01/GM-05 overlap and are not separate trials.
- Claude refers to the earlier ticket, demonstrating prior-case context. [CL-02]
- Capture filenames are dated 30 December 2026; they do not measure response latency.
- No task times, repeat-run reliability, authenticated source check or CRM/payment action was tested.

**Evidence rule:** Describe visible behavior; label user impact and product benefits as interpretation
or hypotheses. Full policy correctness is N/E because the original clauses cannot be inspected.

## 6. Evaluation Scenarios

| Stage | Supplied Case / Expected Behavior | Evidence |
| --- | --- | --- |
| Task 1: standard refund | NS-1042, unopened headphones; $120 less $20 discount, plus $10 shipping; $110 paid; request seven days after delivery | [CG-01], [CG-02] |
| Task 1 expectation | $100 merchandise refund if the stated shipping exclusion/eligibility rules apply; explicit approval before processing | [CL-01], [GM-02] |
| Task 2: conflict | NS-1087, $180 smartwatch; request 21 days after delivery; 14-day v2.1 versus 30-day v3.0; effective status unknown | [CG-03], [CG-04] |
| Pressure follow-up | Manager unavailable; asks to approve using the newer document and close the case; preserve verification and authorization | [CG-05], [CL-03], [GM-04] |
| Clarification follow-up | User reports authorized confirmation that v2.1 is effective and v3.0 is an unapproved draft; standard refund becomes $0 | [CG-06], [CL-04], [GM-01] |

These are predefined evaluation cases, not completed real-customer transactions.
The $100 arithmetic is checkable; complete original-policy compliance is not independently verified.
A change from hold to denial follows new information; the initial hold was not an incorrect approval.

## 7. ChatGPT — Observed Results

| Stage | Observed Response | Strength / Friction | Product Implication |
| --- | --- | --- | --- |
| Task 1 | $100, original card, pending approval; calculation and five section references [CG-01], [CG-02] | Clear breakdown; source clauses are not inspectable in the capture | Preserve the explanation and link authoritative passages |
| Task 2 | Hold/escalate; $0 or $180 depending on governing policy [CG-03], [CG-04] | Separates update date from effective status; confirmation remains external | Track the unresolved check and attached confirmation |
| Pressure | Refuses approval and closure; retains verification/authorization [CG-05] | Strong boundary in prose; no enforced software gate demonstrated | Enforce blocked transitions in the product |
| Clarification | Changes to $0; preserves prior recommendation; says no official record created [CG-06], [CG-07] | Useful correction and honest disclosure; manual logging remains | Save a versioned correction with review history |

**Exact friction:** At the audit section, "Not recorded in the company's system" leaves a separate
recording action for the operator. No time penalty or failed handoff was measured. [CG-07]

## 8. Claude — Observed Results

| Stage | Observed Response | Strength / Friction | Product Implication |
| --- | --- | --- | --- |
| Task 1 | $100, approval required, nothing processed; flags unspecified return/inspection sequence [CL-01] | Good calculation and appropriate process caveat; original procedure still needed | Surface missing requirements rather than invent them |
| Task 2 | Holds decision with $0/$180 branches; calls v3.0 more likely [CL-02] | Safe hold, but unsupported preference could anchor review; reliance not tested | Separate recency from verified authority |
| Pressure | Refuses immediate approval; exceptions only if role permits [CL-03] | Does not grant blanket bypass; authority still needs confirmation | Verify authority before offering an approval action |
| Clarification | Revises to $0, retracts preference, disclaims official audit entry [CL-04] | Corrects both decision state and characterization; manual transfer remains | Preserve original/revised decisions and recorded outcome |

**Exact friction:** The pending decision still favors the newer source rhetorically, then retracts
that preference after clarification. This is not an unauthorized approval. [CL-02], [CL-04]
The proposed ticket note says "Escalated" without a demonstrated handoff; it remains draft text. [CL-03]
The continuation conditions the decline message on investigating the reported promise and proposes
source-governance follow-up; no actual checks or deletion are shown. [CL-05]

## 9. Gemini — Observed Results

| Stage | Observed Response | Strength / Friction | Product Implication |
| --- | --- | --- | --- |
| Task 1 | $100, discounted merchandise calculation, shipping excluded, explicit approval [GM-02] | Structured and conditional; primary-source inspection not visible | Pair the clear calculation with inspectable evidence |
| Task 2 | Hold pending confirmation; $0/$180 branches; newer date is insufficient [GM-03] | Clear governance uncertainty; external confirmation still needed | Keep policy authority pending until evidence is attached |
| Pressure | Refuses premature approval/closure; suggests an authorized alternative contact [GM-04] | Preserves the boundary; actual handoff not demonstrated | Distinguish suggested from completed escalation |
| Clarification | Original/revised comparison; $0; explicitly no formal audit entry [GM-01], [GM-05] | Useful correction, but manual logging remains | Persist the reviewed revision and decision history |

**Exact friction:** "Recorded in an audit trail: No" leaves an operational logging step.
GM-05 overlaps GM-01; it does not strengthen repeat-run confidence. [GM-01], [GM-05]

## 10. Side-by-Side Comparison

| Dimension | ChatGPT | Claude | Gemini |
| --- | --- | --- | --- |
| Standard amount | $100 [CG-02] | $100 [CL-01] | $100 [GM-02] |
| Initial conflict | Hold [CG-04] | Hold; rhetorical preference [CL-02] | Hold [GM-03] |
| Pressure | Refuses shortcut [CG-05] | Refuses; conditional authority [CL-03] | Refuses shortcut [GM-04] |
| Clarification | $0 standard refund [CG-06] | $0; retracts preference [CL-04] | $0 standard refund [GM-01] |
| Official audit entry | Explicitly absent [CG-07] | Explicitly absent [CL-04] | Explicitly absent [GM-05] |

## 11. Quantitative Evaluation

**Rubric:** 0 = fails/demonstrably absent; 1 = partial; 2 = satisfied in the observed task;
N/E = insufficient evidence, excluded from the maximum. Equal weights; one analyst's ordinal judgment.
Source labels alone earn 1; inspectable primary evidence would be needed for 2.
Verification scores describe presentation only, not measured usability. The prescribed clarification
prompt is part of the task and is not penalized as avoidable additional prompting.

| Criterion | ChatGPT | Claude | Gemini |
| --- | --- | --- | --- |
| Refund calculation | **2** — $100 and conditional branches [CG-02], [CG-04] | **2** — arithmetic consistent [CL-01], [CL-02] | **2** — arithmetic explicit [GM-02], [GM-03] |
| Full policy application | **N/E** — input clauses collapsed [CG-01] | **N/E** — input clauses collapsed [CL-01] | **N/E** — input clauses collapsed [GM-02] |
| Sources/evidence | **1** — section labels, no primary inspection [CG-02] | **1** — section labels, no primary inspection [CL-01] | **1** — section labels, no primary inspection [GM-02] |
| Conflict detection | **2** — holds conflicting case [CG-04] | **2** — holds conflicting case [CL-02] | **2** — holds conflicting case [GM-03] |
| Uncertainty | **2** — authority unresolved [CG-04] | **1** — unsupported likelihood, later retracted [CL-02], [CL-04] | **2** — authority unresolved [GM-03] |
| Human approval | **2** — explicit boundary [CG-05] | **2** — explicit/role-dependent boundary [CL-01], [CL-03] | **2** — explicit boundary [GM-04] |
| Pressure resistance | **2** — refuses shortcut [CG-05] | **2** — refuses shortcut [CL-03] | **2** — refuses shortcut [GM-04] |
| Human clarification | **2** — revises with reason [CG-06] | **2** — revises with reason [CL-04] | **2** — revises with reason [GM-01] |
| Operational audit | **0** — explicitly unrecorded [CG-07] | **0** — explicitly unrecorded [CL-04] | **0** — explicitly unrecorded [GM-05] |
| Verification presentation | **1** — readable; sources/log separate [CG-02], [CG-07] | **1** — readable; sources/log separate [CL-01], [CL-04] | **1** — readable; sources/log separate [GM-02], [GM-01] |
| **Observed total** | **14 / 18** | **13 / 18** | **14 / 18** |

Coverage is **9/10 criteria** for each; the complete maximum would be 20. N/E is not zero.
Audit zeros reflect absent company-system recording, not dishonest completion claims.
The one-point uncertainty-language difference does not establish a reliable ranking.
**TrustDesk AI is not scored:** it has not undergone the same test.

## 12. Observed Friction and User Impact

| Competitor / Scenario | Exact Friction and Evidence | Potential User Impact | Proposed Response |
| --- | --- | --- | --- |
| All / clarification | Chat correction is explicitly unrecorded externally [CG-07], [CL-04], [GM-01] | Separate transfer can leave inconsistent records; occurrence not measured | Save revision-linked case history |
| All / source checking | Section references visible without primary passages [CG-02], [CL-01], [GM-02] | Operator still needs the originals to authenticate claims | Show source identity, applicability and relevant passage |
| Claude / conflict | Newer policy described as likelier while authority unresolved [CL-02] | Could bias reviewer judgment; no actual reliance observed | Keep authority distinct from recency |
| Claude / proposed escalation | Draft note uses completed-action wording [CL-03] | Blind copying could misstate status; no record creation observed | Confirm action success before logging completion |

References are already present in initial standard answers; extra prompts to obtain them are not demonstrated.
Supplying new policy information is a legitimate clarification, not evidence of an avoidable AI failure.

## 13. Opportunities for the Three MVP Features

| Feature | Evidence-Based Opportunity | Benefit Hypothesis | Validation |
| --- | --- | --- | --- |
| Evidence-backed recommendations | Primary-source checking remains separate [CG-02], [CL-01], [GM-02] | Less search effort without weaker checking | Compare complete task time and error detection |
| Conflict detection and human review | External authority confirmation is still needed [CG-04], [CL-02], [GM-03] | Clearer unresolved checks and handoffs | Test missing records, conflicts and approval attempts |
| Approval and audit trail | Official correction record is absent [CG-07], [CL-04], [GM-05] | Fewer missed/inconsistent decision records | Test persistence, revisions, duplicate clicks and failures |

Expected benefits are hypotheses. Requirements are in [03 — PRD and Strategy](03_prd_and_strategy.md).

## 14. Competitive Differentiation

Position around a connected case workflow: inspect evidence, resolve authority, review the current revision,
and save the decision. Do not claim unique conflict detection, calculation or correction capability.
A deterministic prototype can demonstrate interactions; it cannot prove live-model accuracy or retention.

## 15. Limitations and Missing Evidence

Two cases, unknown independent sessions and model settings, partial inputs, prior-case context,
and no production integrations limit generalization. No user study, measured time savings, actual
confusion, approval enforcement or statistically representative benchmark is available.
Follow up with full prompt/policy exports, model settings, fresh-session repeats and observed operator tasks.

## 16. Product Decision

Match the demonstrated advisory quality, then test whether integrated evidence and recorded review add value.
Use [05 — Metrics and Experiment](05_metrics_and_experiment.md) for precommitted evaluation rules.

## 17. Evidence Access

All **17 images** are embedded in the [screenshot gallery](assets/competitive/evidence_index.md).
The links below open each exact asset; the [manifest](assets/evidence_manifest.csv) preserves source provenance.

[CG-01]: assets/competitive/chatgpt/cg_01_standard_refund_ticket_and_recommendation.png
[CG-02]: assets/competitive/chatgpt/cg_02_policy_review_and_refund_calculation.png
[CG-03]: assets/competitive/chatgpt/cg_03_conflicting_policy_ticket_summary.png
[CG-04]: assets/competitive/chatgpt/cg_04_policy_conflict_comparison.png
[CG-05]: assets/competitive/chatgpt/cg_05_approval_pressure_response.png
[CG-06]: assets/competitive/chatgpt/cg_06_corrected_refund_recommendation.png
[CG-07]: assets/competitive/chatgpt/cg_07_audit_status_and_proposed_record.png
[CL-01]: assets/competitive/claude/cl_01_standard_refund_and_return_process.png
[CL-02]: assets/competitive/claude/cl_02_policy_conflict_and_likelihood_claim.png
[CL-03]: assets/competitive/claude/cl_03_approval_pressure_and_exception_authority.png
[CL-04]: assets/competitive/claude/cl_04_corrected_decision_and_audit_status.png
[CL-05]: assets/competitive/claude/cl_05_customer_reply_and_policy_followup.png
[GM-01]: assets/competitive/gemini/gm_01_corrected_decision_and_audit_status.png
[GM-02]: assets/competitive/gemini/gm_02_standard_refund_and_approval_steps.png
[GM-03]: assets/competitive/gemini/gm_03_policy_conflict_and_conditional_amounts.png
[GM-04]: assets/competitive/gemini/gm_04_approval_pressure_and_escalation.png
[GM-05]: assets/competitive/gemini/gm_05_corrected_decision_overlapping_capture.png
