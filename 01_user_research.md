# 01 — User Research

**Project:** TrustDesk AI | **Researcher:** Buxi Uttam Sinha | **Updated:** 31 December 2026

**Evidence:** Three interviews, four founder screenshots, one privately retained call recording and **19 survey responses**.
Survey proof and complete question-level results are available in the [survey analysis][survey].

## 1. Main Finding

Participants want help with repetitive work while retaining control over consequential decisions.
They identify specific checks—records, policy, eligibility and payment details—before acting.
The opportunity is to reduce preparation and verification effort within a reviewable workflow.
The interviews do not establish time savings or demand for a fully autonomous assistant.

**Product direction:** Begin with a support lead reviewing a refund recommendation, its evidence,
and the final approval. Test whether this makes the complete checked task easier.

## 2. Participants and Method

Semi-structured interviews covered responsibilities, repeated tasks, AI use, verification and approval.
Participants came from different operational roles; they are not three dedicated support team leads.
The survey export covers 19 response entries collected on 30 December 2026; recruitment is not documented.

| ID | Participant / Context | Method | Evidence |
| --- | --- | --- | --- |
| P01 | **Mahima Srivastava**, co-founder, **edhaaa.com**; products, orders and customer communication | WhatsApp | [Four original screenshots][research-index] |
| P02 | **Tripti Agarwal — IIM PlaceCom Coordinator** | Phone | [Confirmed notes][P02-notes]; original recording retained privately |
| P03 | **Kishan**, founder, **Kampus Companion**; operations reportedly involving 10,000+ students | Phone | [Confirmed notes][P03-notes]; no recording supplied |

### Evidence quality

- P01 quotations below preserve screenshot wording; spacing is normalized.
- P02/P03 summaries are interviewer-confirmed paraphrases of the actual conversations.
- The P02 recording is retained privately; no independent transcript or timestamp alignment was completed.
- Interview dates and durations for P01/P03 are not established; P02 is about 10 minutes, against the brief's roughly 15-minute interview guidance.
- The platform's 10,000+ reach is reported context, not the number of research participants.
- Participant names and roles are provided by the researcher; survey entries are not matched to interviewees.
- The applicant confirms consent for retaining both founders' names, businesses and original screenshots.

All **36 answers** remain available in the [interview notes][all-notes].
Use the [evidence index][research-index] to inspect sources and provenance.

## 3. Interview Findings

### P01 — Mahima Srivastava, edhaaa.com co-founder

**Workflow:** Product management, customer communication, orders, marketing and vendor coordination.
**Sources:** [Responsibilities][P01-01], [queries and AI use][P01-02], [review and refunds][P01-03].

> Responding to customer queries and managing product information is repetitive

Customers repeatedly ask about availability, prices, delivery and customization.
AI is sometimes used for descriptions and promotional content, but output can be generic or irrelevant.

> For basic questions probably I would allow but for complicated ones I would prefer to review the response

For a proposed refund, the founder would check order details, the reason and company policy.
The answer describes a hypothetical approval boundary, not a documented AI refund incident.

**Analysis:** Automation comfort depends on consequence and complexity.
Routine drafting is a reasonable starting point; refund decisions need visible checks and approval.
Variable workload was reported without a numeric daily time estimate.

**Design implication:** Supply business context, distinguish simple queries from exceptions,
and present the evidence required for a refund beside the recommendation.

### P02 — Tripti Agarwal — IIM PlaceCom Coordinator

**Workflow:** Recruiter coordination, student records, eligibility, scheduling and communication.
**Source:** [12 confirmed answers][P02-notes]; the original call is about 10 minutes 7 seconds.
The original recording is retained privately and can be provided upon request, subject to participant consent.

| Reported Need | Interpretation |
| --- | --- |
| Repeated spreadsheet updates, reminders and student questions | Preparation and communication are useful assistance opportunities |
| Information spread across Sheets, Forms, email and WhatsApp | Faster drafting alone does not solve source-finding effort |
| Important details checked against recruiter emails, job descriptions and guidelines | Users need the authoritative source, not only a fluent summary |
| Final eligibility and official decisions require human approval | Preliminary filtering must remain distinct from final exclusion |

The notes describe the risk of omitting an eligibility condition, but identify no dated incident.
Verification effort varies with complexity; no numeric estimate was supplied.
The retention answer describes reasons a tool could become unhelpful, not a named abandonment event.

**Analysis:** A small communication error can affect a student's opportunity.
The useful boundary is between preparing information and deciding an official outcome.
This is adjacent-domain evidence for source checking and accountability, not validation of a placement MVP.

**Design implication:** Expose the original requirement, flag conflicts and retain an accountable reviewer.

### P03 — Kishan, Kampus Companion founder

**Workflow:** Registrations, repeated student queries, payments and operational exceptions.
**Source:** [15 interviewer-confirmed answers][P03-notes].

| Reported Need | Interpretation |
| --- | --- |
| Repeated confirmation, payment, eligibility and certificate queries | A focused recurring-query workflow may reduce preparation work |
| Deducted payment without confirmed registration | Resolution needs comparison of records, not just a polished response |
| Refunds require transaction, status and policy checks | Recommendations should expose those checks before approval |
| Conflicting sources should be highlighted | Unresolved authority needs a visible pending state |
| Later complaints require a decision history | Preserve recommendations, changes and approver information |

The founder favors recommendations with evidence while keeping financial approval with an authorized person.
Setup, correction and verification can offset the benefit of AI.
No P03 recording, production tool-usage frequency or measured error rate was provided.

**Analysis:** Exception handling and traceability are stronger opportunities than generic content generation.
Decision history is directly supported by this participant and still needs wider validation.

**Design implication:** Connect evidence, exception handling and approval in one case workflow.

## 4. Findings Across the Interviews

These are patterns within three interviews, not estimates of market prevalence.
Question references resolve to the retained [interview notes][all-notes].

| Finding | Supporting Answers | Product Meaning |
| --- | --- | --- |
| Repeated communication creates work | P01 Q2–Q3; P02 Q2–Q3; P03 Q2 | Start with a narrow recurring workflow |
| Consequential decisions need accountability | P01 Q8–Q9; P02 Q10; P03 Q9 | Separate recommendation from authorized action |
| Important claims need inspectable sources | P01 Q9; P02 Q7; P03 Q3/Q10 | Show records and policy beside the output |
| Checking can reduce AI's time advantage | P02 Q8; P03 Q8 | Measure complete checked-task time |
| Conflicts and setup affect usefulness | P02 Q11–Q12; P03 Q11/Q13–Q14 | Make missing authority explicit and onboarding short |
| History helps explain past decisions | P03 Q12 | Validate a revision and approval log |

## 5. Prioritized Problems

Priority reflects potential consequence and relevance to a first refund workflow, not a revenue score.

| Priority | Problem | First Product Response |
| --- | --- | --- |
| P0 | Unsupported financial or eligibility decision | Require evidence checks and explicit review |
| P0 | Recommendation cannot be checked against the applicable source | Show the governing passage and case facts |
| P1 | Repeated preparation and scattered information | Group context and generate a reviewable draft |
| P1 | Missing or conflicting information | Keep approval blocked until critical issues are resolved |
| P1 | Setup and correction outweigh saved effort | Test onboarding and total task effort |
| P2 | Past decision is difficult to reconstruct | Validate revision history with additional operators |

P0 safeguards should remain in scope even if delivery time requires cutting visual polish.

## 6. Assumptions Invalidated

The applicant confirmed these were beliefs held before the research. Findings changed the product decisions below.

| Assumption | Contrary Evidence | Product Change |
| --- | --- | --- |
| People seeking less repetitive work also want autonomous consequential decisions | P01/P02/P03 retain consequential approval; survey: 12/19 prefer review of every action or exceptions, 5/19 prefer manual work, 1/19 automatic execution | Separate drafting from execution; validate review-led assistance |
| Faster generation alone makes AI useful | P01 reports irrelevant content; P02/P03 describe checking effort; among survey AI users, four select inaccurate answers and two each select checking/setup as their biggest reduction concern | Measure the complete checked task and bring supporting evidence into review |

The evidence challenges these assumptions in the interviewed contexts.
It does not show that every user rejects automation or that citations alone solve trust.

## 7. Product Decisions Informed by Research

**Working problem:** Operators need help reaching a correct, explainable decision without repeatedly
searching records, correcting generic output or surrendering responsibility for the outcome.

| Decision | Evidence | Validation Needed |
| --- | --- | --- |
| Start with refund review for a support lead | P01 refund checks; P03 payment/refund verification | Recruit dedicated support leads and observe real workflow needs |
| Show policy and case evidence with each recommendation | P01 Q9; P02 Q7; P03 Q10 | Can users detect errors accurately with less effort? |
| Separate supported, review-needed and blocked cases | P02 Q12; P03 Q11 | Do users understand unresolved authority and act appropriately? |
| Require approval of the current recommendation revision | P01 Q8–Q9; P02 Q10; P03 Q9 | Does the control prevent unsupported decisions? |
| Explore a decision history | P03 Q12 | What history do additional operators actually need? |

The [PRD](03_prd_and_strategy.md) translates these decisions into three features.
The [competitive teardown](02_competitive_teardown.md) tests how existing tools handle similar cases.

## 8. Survey Findings — 19 Exported Responses

**Questionnaire:** [AI Workflow Trust — User Research](https://forms.gle/FidnrwDDAYg7jGKU9).
**Collection:** 30 December 2026 (IST). This supplied export has **19 entries**, replacing
the earlier 20+ estimate for this analysis. No additional responses are assumed.

| Finding | Count / Denominator | Share | Interpretation |
| --- | --- | --- | --- |
| Repetitive tasks daily or several times weekly | 10/19 | 52.6% | Frequent operational work is present, but roles vary |
| Human approval for every action or exceptions | 12/19 | 63.2% | Supports testing a review-led workflow |
| Prefers manual high-stakes work | 5/19 | 26.3% | AI adoption cannot be assumed |
| Prefers automatic execution within limits | 1/19 | 5.3% | Full execution is a minority preference here |
| Original-source link as most helpful action aid | 6/19 | 31.6% | Largest single choice, not a majority |
| Verifies every/most times among work-AI users | 9/18 | 50.0% | Source checking remains important |
| First useful result under two minutes among work-AI users | 8/18 | 44.4% | Test onboarding speed; this is not TrustDesk activation |
| Inaccurate answers as biggest reduction concern among work-AI users | 4/18 | 22.2% | Reliability is one friction, alongside setup, checking and privacy |
| More than three weeks and still using, among work-AI users | 13/18 | 72.2% | Continued use is common; this is not measured cohort retention |

**Denominators:** All 19 entries inform role/preference questions. S10 reports never using AI for work
but also answers AI-use questions; retain it in the deidentified data and exclude it from applicable AI-use metrics (n=18).
No structured response cells are empty. Percentages are rounded; interviewees are not added to the total.
Only 13 entries select clearly relevant role categories; six None of these entries do not establish eligibility
for the brief's 15+ relevant-survey route. The three reported interviews remain the primary research route.

**Role limitation:** Only 1/19 selects customer support, and that entry is S10. The survey does not
validate adoption among experienced support leads. Six select student coordination, six None of these,
four Other repetitive work, and one each finance/operations and administration.

**Analysis:** Human control and source inspection support the interview direction, but preferences differ.
Editing/approval and uncertainty indicators each receive 4/19 selections; source links alone will not satisfy everyone.
Free-text S07 describes textbook checking and rewriting; S19 reports repeated review and tracing difficulties;
S18 reports no complaints. These are respondent accounts, not independently verified product incidents.

Proof: [original survey ZIP][survey-zip] · [original response CSV][survey-raw]
· [complete timestamp-free answers][survey-responses] · [selected exact excerpts][survey-excerpts]
· [all question frequencies][survey-frequencies] · [full analysis and limitations][survey].

## 9. Limits and Next Validation

- Three different operational roles provide depth but do not establish a validated customer segment.
- Accounts are self-reported; no live operational tasks or support records were audited.
- Hypothetical and leading questions may affect expressed automation preferences.
- No measured workload, error frequency, financial impact or time-saving baseline is available.
- Survey entries are heterogeneous and self-reported; the export does not establish unique individuals or cohort retention.
- P02/P03 wording is approximate; concerns are not counted as verified incident rates.
- Original founder screenshots, names and survey evidence remain public; the P02 recording is retained privately.

Next, test the review flow with representative support operators and strengthen role-specific recruitment.
Measure correctness, checking/correction time and whether users notice missing facts or conflicts.
Use comparable cases and the existing workflow as a baseline; set experiment rules in
[05 — Metrics and Experiment](05_metrics_and_experiment.md) before collecting outcomes.

## 10. Evidence Quick Access

| Reference | Open |
| --- | --- |
| P01-01 / P01-02 | [Consent and responsibilities][P01-01] — [Queries and AI use][P01-02] |
| P01-03 / P01-04 | [AI limits and refund checks][P01-03] — [Closing and survey][P01-04] |
| P02 | Tripti Agarwal — IIM PlaceCom Coordinator: [confirmed answers][P02-notes]; recording available upon request, subject to participant consent |
| P03 | Kishan: [confirmed founder answers][P03-notes] |
| Survey | [Original ZIP][survey-zip] · [Original CSV][survey-raw] · [Complete analysis][survey] |
| Source detail | [All 36 answers][all-notes] — [Evidence index][research-index] — [Original filenames and checksums][manifest] |

[P01-01]: assets/research/evidence/p01_edhaaa_founder_01_consent_and_responsibilities.png
[P01-02]: assets/research/evidence/p01_edhaaa_founder_02_customer_queries_and_ai_usage.png
[P01-03]: assets/research/evidence/p01_edhaaa_founder_03_ai_limitations_and_refund_checks.png
[P01-04]: assets/research/evidence/p01_edhaaa_founder_04_interview_closing_and_survey.png
[P02-notes]: assets/research/interviews/interview_notes.md#p02
[P03-notes]: assets/research/interviews/interview_notes.md#p03
[all-notes]: assets/research/interviews/interview_notes.md
[research-index]: assets/research/evidence_index.md
[manifest]: assets/evidence_manifest.csv
[survey]: assets/research/survey/survey_analysis.md
[survey-zip]: assets/research/survey/ai_workflow_trust_original_export.zip
[survey-raw]: assets/research/survey/ai_workflow_trust_original_responses.csv
[survey-responses]: assets/research/survey/ai_workflow_trust_anonymized_responses.csv
[survey-frequencies]: assets/research/survey/ai_workflow_trust_question_frequencies.csv
[survey-excerpts]: assets/research/survey/survey_free_text_excerpts.md
