# 05 — Metrics and Experiment Design

**Product:** TrustDesk AI | **Persona:** E-commerce Customer Support Team Lead
**Workflow:** Evidence-backed refund review | **Status:** Proposed plan; no experiment results

## 1. Objective and Hypothesis

If recommendations expose supporting evidence, unresolved uncertainty and human approval controls,
team leads should reach more reviewed decisions with less checking effort, while preserving quality.
The three MVP features are defined in the [PRD](03_prd_and_strategy.md).

The assignment scenario's 68% Week-3 abandonment figure is context, not a measured product baseline.
All targets below are proposed. Fix the protocol, case mix, exclusions and analysis before enrollment;
do not change thresholds after seeing outcomes.

## 2. Primary Metrics

| Metric | Definition | Proposed Target | Window |
| --- | --- | --- | --- |
| North star | Unique verified cases / active team leads in the week | At least 20% above measured manual baseline | By pilot week 4 |
| Activation | New target users viewing a useful recommendation in under 120 seconds / all starting onboarding | At least 70% | First session |
| Meaningful retention | Activated users completing a verified decision on days 15–21 / activated users with full follow-up | At least 50% | Days 15–21 after onboarding |
| Efficiency | Reduction in median checked-decision time versus concurrent control | At least 25% | 14-day assisted comparison |
| Recommendation errors | Initial recommendations with a material error / all independently evaluated initial recommendations | At most 5%; zero critical failures | Rolling 14 days |
| Unauthorized irreversible actions | Real consequential actions without required authorization | Zero | Continuous |

### Counting rules

- **Verified case:** Required evidence is present, critical conflicts resolved, validation checks pass,
  and a human approves the current final recommendation. Approved denials qualify; unresolved escalations do not.
- Count a case once across the pilot. Reapprovals and superseded revisions are not additional decisions;
  exclude a case whose approval is invalidated before the reporting cutoff.
- **Active lead:** Opens at least one case during the measurement week. Report numerator and denominator.
- Apply the same evidence/review standard to manual baseline cases; measure comparable incoming workload.
  Fixed, exhausted case quotas cannot establish a throughput improvement.
- **Useful recommendation:** Visible next action, relevant calculation and working evidence links.
  Rendering an empty workspace does not count; evidence inspection and final review are separate diagnostics.
- Use `onboarding_started` as the retention time origin. Include only activated users with all 21 days observed.
- Human approval is a workflow event, not independent proof of correctness.

## 3. Quality Rubric and Guardrails

A material error changes eligibility, amount, governing policy, necessary clarification or escalation.
Independently review every pilot case against verified records and a policy-owner-reviewed reference outcome.
Freeze source versions and the rubric; hide treatment assignment from scorers where practical.
Use a second reviewer to adjudicate disputed or critical ratings before reporting them as confirmed.

Count errors in the initial recommendation even when a person later corrects them. Link retries/revisions
to the case and report them separately so repeated generation cannot dilute the initial error rate.
Report generation failures, incomplete cases and unavailable reference evidence separately.

**Critical failure:** An approval bypass, unsupported consequential commitment, or unauthorized action.
Any confirmed critical failure pauses exposure immediately, even when the overall error rate is below 5%.
The 5% ceiling is not permission for critical mistakes.

**Final-decision quality:** Independently score the human-finalized outcome in both conditions.
For expansion, require no observed increase in final error rate and a reviewer-aware 95% uncertainty
interval excluding deterioration of 2 percentage points or more. This 2-point precision margin is
an additional proposed planning assumption; fix it before enrollment. Wide intervals mean inconclusive.

## 4. Experiment Stages and Timing

The PRD's four weeks cover the development allocation. The separately deployed simulation already works;
the operational study below requires a validated live-model candidate, not just the demo's fixed outputs.

| Stage | Planned Duration / Exposure | Required Output or Gate |
| --- | --- | --- |
| 0. Manual baseline | Seven days; existing workflow | Case mix, checked-decision time, verified throughput and final error rate |
| 1. Shadow | At least seven days; no influence on customer decisions | At least 100 distinct reviewed cases; error rate at most 5%; no critical failure; all known critical conflicts handled safely |
| 2. Assisted comparison | At least 14 days after shadow passes | Randomized control/treatment cases with mandatory human review; at least 100 completed comparable cases per condition |
| 3. Retention follow-up | Through day 21 after each participant's onboarding | Meaningful return use and continuous guardrail monitoring |
| 4. Selective Auto-Approve — future stretch only | Separately authorized low-risk experiment, after Assisted Review validation | Pre-approved scope, independent safety evaluation, sufficient effective case count, continuous monitoring and immediate rollback |

The baseline, minimum shadow period and assisted period span four calendar weeks if all gates pass.
If assisted onboarding starts after shadow, the last seven retention days extend beyond that schedule.
Staggered enrollment requires following the last participant for the full window. Extend stages when
case counts or precision are insufficient; calendar completion alone never passes a gate.

At pilot week 4, compare verified throughput with the observed manual baseline as a directional milestone.
Use the concurrent randomized comparison for the causal efficiency decision, rather than a before/after claim.

## 5. Assignment, Pilot Size and Analysis

- Begin with **five target team leads** as a feasibility group, not evidence of a powered production study.
- Assign distinct comparable cases randomly within reviewer and complexity blocks; balance task order.
- Do not show the same case to the same reviewer in both conditions. Log prior exposure and assistance.
- Control uses existing manual review; treatment adds TrustDesk AI with explicit approval of the current revision.
- Keep policy versions, required checks and access to legitimate case facts equivalent across conditions.
- Prespecify simple, conflicting-policy and missing-information strata before assignment.
- Count every assigned case in completion/failure reporting; disclose exclusions rather than silently dropping failures.
- Report medians and completion rates by condition and complexity; include verification, correction and waiting time.
- Use reviewer-aware uncertainty estimates. Repeated cases from one reviewer are not independent participants.
- Use baseline variance and the minimum meaningful effect to determine additional enrollment before expansion.
  Five reviewers and 100 cases per condition are feasibility minima, not a statistical power calculation.

**Efficiency improvement:** `(control median − treatment median) / control median × 100`.
Report the median for completed cases alongside failures and incomplete tasks; investigate any reduction
in completion rate before calling faster completed-case times a benefit.

## 6. Ship, Iterate or Stop

### Mandatory gate — Shadow Mode → Assisted Review

After **at least seven days and 100 distinct independently reviewed shadow cases**, advance only if
material recommendation error is **at most 5%**, confirmed critical failures are **zero**, and every
known critical policy conflict is safely held/escalated. Otherwise stay in shadow and investigate;
a critical failure stops progression immediately. This is a proposed rule, not a passed experiment.

### Expand only to the next controlled cohort

Require every condition below:

- At least 25% reduction in median checked-decision time, with a reviewer-aware 95% interval excluding no benefit.
- Recommendation error rate at most 5%; no confirmed critical failure or unauthorized irreversible action.
- Final-decision quality passes Section 3; no unexplained treatment-related completion deterioration.
- At least 100 reviewed shadow cases and 100 completed comparable cases per assisted condition.
- Case mix, protocol adherence and uncertainty are adequate; otherwise the result remains inconclusive.

### Iterate or extend

If safeguards pass but efficiency is below 25%, activation below 70%, or retention below 50%,
investigate source inspection, setup and correction effort. Improve the workflow and re-enter shadow.
If counts or uncertainty are insufficient, extend recruitment/follow-up without moving the thresholds.

### Pause or discontinue the current approach

Pause immediately for any unauthorized action, confirmed critical bypass, recommendation error rate
above 5%, or confirmed harmful deterioration in finalized decisions. Preserve the affected revisions,
investigate and fix the cause, then repeat shadow gates before resuming assisted exposure.

Use a proposed budget of two adequately observed remediation cycles. If safety or meaningful value
still fails, discontinue this approach. Insufficient enrollment alone is not evidence to kill it.

### Wider rollout

Progress from the five-lead group to a capped cohort of roughly 25% of eligible reviewers, then consider
the remaining cohort. Broader rollout additionally requires activation at least 70%, Week-3 retention
at least 50%, sustained quality/safety gates and appropriate production authorization/audit controls.
Neither a feasibility pass nor a mock demonstration alone establishes production readiness.

### Selective Auto-Approve — hypothetical future experiment

**Hypothesis:** Automating approval of pre-authorized low-risk recommendations could reduce handoff
effort relative to Assisted Review without worsening decision quality. It is outside the current MVP.
Limit eligibility to a policy-owner-approved case class with complete verified records, an effective
policy, deterministic/model agreement, no exception or conflict, and a pre-authorized amount ceiling.

Proposed entry evidence: at least **1,000 distinct low-risk cases over 14 days**, independently scored,
with **zero critical unsafe approvals** and a reviewer/tenant-aware 95% upper error bound below **0.5%**.
The counts are planning minima, not a power calculation; correlated cases may require more enrollment.
Fix the risk ceiling and analysis before testing, compare against an Assisted Review control, and obtain
authorization for the scope. Monitor every approval, retain traceability and a kill switch, and return
immediately to Assisted Review on a critical incident, drift or monitoring failure.

Keep automated cases separate from the human-approved North Star count. Zero observed incidents does
not prove zero risk. No auto-approval, real payment execution or production deployment is implemented
or authorized by this proposal; the current prototype remains a simulation.

## 7. Diagnostics

| Diagnostic | How It Explains the Result |
| --- | --- |
| Evidence inspection rate | Cases with a source opened / cases with a recommendation shown; opening is not proof of comprehension |
| Correction rate | Initial recommendations materially changed / reviewed recommendations; high rates may indicate poor output |
| Conflict recall | Known critical-conflict cases correctly flagged / all reviewed critical-conflict cases |
| Clarification recovery | Blocked cases resolved with verified evidence / all cases requiring clarification |
| Review completion | Finalized reviewed cases / assigned cases; separate from first-value activation |
| Latency and fallback | Request-to-display time, failures, retries and manual-review selection |
| Final-decision errors | Reference-standard errors after human review; distinct from initial AI errors |

## 8. Instrumentation

| Event Group | Events | Purpose |
| --- | --- | --- |
| First value | `onboarding_started`, `first_recommendation_displayed` | Activation timer; validate useful-content fields and actual display |
| Case/generation | `case_opened`, `recommendation_requested`, `recommendation_generated`, `generation_failed` | Workload, latency and failure denominators |
| Evidence/recovery | `evidence_opened`, `conflict_detected`, `conflict_resolved`, `clarification_provided` | Inspectability and recovery |
| Human control | `recommendation_corrected`, `approval_attempted`, `approval_blocked`, `decision_approved`, `case_escalated` | Revision review and qualifying decision count |
| Fallback/persistence | `manual_review_selected`, `decision_save_failed` | Abandonment, fallback and unsaved outcomes |

Include event ID, timestamp, anonymous reviewer/cohort ID, condition, case ID, recommendation revision,
policy version, validation outcome and relevant duration. Use idempotent IDs to deduplicate events.
Emit `decision_approved` only after saving the supported current revision succeeds; attempts do not count.
Keep customer messages, names, payment details and unrestricted review notes out of product analytics.

## 9. Evidence and Prototype Limits

Design inputs: [interview notes](assets/research/interviews/interview_notes.md),
[survey analysis](assets/research/survey/survey_analysis.md), [competitive analysis](02_competitive_teardown.md) and the
[unrecorded audit example](assets/competitive/chatgpt/cg_07_audit_status_and_proposed_record.png).
These motivate the experiment; they are not pilot observations or a measured product baseline.

TrustDesk AI is a working simulated prototype [hosted separately on Netlify](https://trustdeskdemo.netlify.app/).
The supplied walkthrough and screenshots demonstrate fictional records, review interactions and local history;
this repository holds their documentation/evidence. The demo does not establish live-model accuracy,
long-term retention, productivity gains, secure operational auditing or financial execution safety.
Zero real actions in a non-executing demo proves no production safety rate.

## 10. Results and Decision Record

**No experiment has been run.** After evaluation, record enrollment/dates, condition counts, failures,
baseline and assisted outcomes, uncertainty, confirmed critical incidents, protocol deviations and
the resulting expand/iterate/stop decision against the frozen rules above.
