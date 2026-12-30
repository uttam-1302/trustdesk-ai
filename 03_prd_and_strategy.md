# TrustDesk AI — Product Requirements Document & Strategy

| Planning Field | Value |
|---|---|
| Assignment | AntBox Product Intern Assignment |
| Prepared by | Buxi Uttam Sinha |
| Version | 1.1 |
| Product | TrustDesk AI |
| Development timeline | 4 weeks |
| Engineering resources | 1 AI engineer + 1 full-stack engineer |
| Status | Proposed MVP specification; implementation pending |

**Planning basis:** Four weeks and two engineers are the resource assumptions supplied for this plan. The current repository contains a Vite/TypeScript starter; the workflows below are requirements, not shipped capabilities. Interview analysis is available, survey analysis is deferred, and competitor testing has not yet been completed.

---

## 1. Executive Summary

TrustDesk AI is an AI-powered decision-support copilot designed for customer support team leads who manage refund requests, payment-related complaints and customer escalations.

The intended product value is a recommendation that the reviewer can inspect, correct and approve, with the supporting records and policy visible in the same workspace. Whether this offers an advantage over existing tools remains to be tested.

The product addresses three fundamental problems:

- AI recommendations that appear confident despite being incorrect.
- Excessive manual verification that reduces productivity.
- Lack of human control over sensitive operational decisions.

The proposed MVP introduces evidence-backed recommendations, structured human review and an approval-based audit trail.

The objective is not to replace customer support professionals but to reduce their repetitive workload while preserving their authority over consequential decisions.

### Product Vision

To make AI-assisted operational decisions trustworthy enough for teams to use consistently in their everyday workflows.

### Product Principle

A fast recommendation is valuable only when the user can verify it, correct it and safely act on it.

---

## 2. Problem Statement

### 2.1 Assignment Context

The supplied assignment scenario describes a Week-3 AI Trust Cliff in which 68% of users discontinue using an AI workflow copilot.

The scenario identifies three major causes:

1. Confident but incorrect AI recommendations.
2. Increased manual verification effort.
3. Slow and complicated initial setup.

The 68% figure is provided by the assignment scenario and is not a measured result from our primary research.

### 2.2 Operational Problem

Customer support team leads regularly handle requests involving refunds, payment disputes, policy exceptions and escalations.

Resolving these requests requires reviewing multiple sources, including:

- Customer support tickets.
- Order information.
- Payment records.
- Refund policies.
- Previous communication.
- Internal approval requirements.

P01 reports generic or irrelevant generated content, while P02 and P03 describe the need to check important information against original records and policies. These interview findings motivate a workflow that distinguishes available evidence, missing information and assumptions; they do not establish comparative failure rates for any AI product.

This creates a situation where users spend additional time validating AI outputs before making decisions.

When verification becomes more expensive than completing the original task manually, the perceived value of AI decreases.

### 2.3 Core Product Hypothesis

Customer support team leads will be more willing to continue using an AI copilot when its recommendations are supported by inspectable evidence, uncertainty is communicated clearly and sensitive decisions remain under human control.

This hypothesis will be evaluated through the experiment planned in [05 — Metrics and Experiment](05_metrics_and_experiment.md). The numeric thresholds proposed here must be reconciled with that document before an experiment begins.

---

## 3. Research and Product Discovery

### 3.1 Primary Research

The research activities conducted for this assignment include:

| Participant | Role | Research Method |
|---|---|---|
| P01 | E-commerce startup founder | WhatsApp interview |
| P02 | Placement committee coordinator | Phone interview |
| P03 | Student-platform founder | Phone interview |
| Survey | AI Workflow Trust questionnaire; response characteristics not yet analyzed | Google Forms; responses to be added later |

The researcher reports more than 20 survey responses. No response data or survey statistics have been analyzed. P01's answers are transcribed from screenshots; P02 and P03 are interviewer-confirmed paraphrases, not independent audio transcriptions.

The three interview write-ups, evidence boundaries and qualitative analysis are documented in:

[01 — User Research](01_user_research.md)

### 3.2 Research Questions

The research investigates:

- Which operational tasks are repetitive?
- What creates friction in existing workflows?
- How do users verify AI-generated information?
- What causes users to lose trust in AI?
- Which decisions require human approval?
- What prevents users from adopting new AI tools?
- What information is necessary to trust an AI recommendation?

### 3.3 Research-to-Product Mapping

The needs below are supported by the interview material in [01 — User Research](01_user_research.md). The proposed features are design hypotheses: the interviews do not establish that those features improve performance or retention.

| Interview Evidence | Supported Need | Proposed Product Response | Remaining Validation |
|---|---|---|---|
| P01 Q2–Q3; P02 Q2–Q3; P03 Q2 | Reduce recurring questions and manual preparation | Draft a recommendation and response using the supplied case context | Observe task completion and correction effort |
| P01 Q9; P02 Q7; P03 Q3 and Q10 | Inspect the relevant records and policy before deciding | Display supporting source passages and case facts inline | Test whether users find errors accurately and with less effort |
| P02 Q12; P03 Q11 | Recognize conflicting information | Compare sources and block approval until critical conflicts are resolved | Test conflict detection and the review interaction |
| P01 Q8–Q9; P02 Q10; P03 Q9 | Retain authority over consequential decisions | Require explicit approval for refund recommendations | Test whether approval controls prevent unsupported decisions |
| P03 Q12 | Reconstruct a past decision | Preserve recommendations, corrections and approval history | Validate usefulness with more target users |
| P02 Q11–Q12; P03 Q8 and Q13–Q14 | Avoid setup and verification effort that outweighs the benefit | Offer a guided demo case and inspectable evidence | Measure onboarding and complete checked-task time |

### 3.4 Competitive Research

ChatGPT and Claude are selected for competitive evaluation.

Both tools will be evaluated using identical customer support scenarios involving:

- Standard refund eligibility.
- Refund amount calculation.
- Evidence and policy grounding.
- Conflicting policy documents.
- Human correction.
- Approval boundaries.
- Decision traceability.

The current test plan is documented in the file below. It has no observed results yet; refund calculations, conflicting policies and correction/traceability checks are proposed extensions to its initial tasks:

[02 — Competitive Teardown](02_competitive_teardown.md)

Competitive weaknesses will only be claimed when supported by observed test results.

### 3.5 Research Limitations

The research includes participants from adjacent operational roles rather than exclusively customer support team leads.

Their experiences can help identify transferable problems involving repetitive work, verification and accountability.

However, the findings cannot automatically be generalized to all customer support teams.

Further validation with dedicated customer support team leads would be required before commercial deployment.

---

## 4. Target User Persona

### Primary Persona: Customer Support Team Lead

| Attribute | Description |
|---|---|
| Role | Customer Support Team Lead |
| Organization | Small or medium-sized e-commerce business |
| Responsibilities | Refund approvals, escalations and policy compliance |
| Technical Expertise | Comfortable with operational software |
| Current Tools | Support tickets, spreadsheets, email and payment dashboards |
| Primary Goal | Resolve customer requests efficiently and accurately |
| Primary Frustration | Repeated verification across multiple sources |
| Primary Risk | Incorrect financial or customer-facing decisions |
| Success Criteria | Faster decisions without reduced accuracy |

### 4.1 User Characteristics

The target user:

- Handles repetitive customer support decisions.
- Reviews requests escalated by support agents.
- Works under time and customer satisfaction pressure.
- Needs to follow company-specific refund policies.
- Is accountable for incorrect approvals.
- Requires visibility into the reasoning behind recommendations.

### 4.2 Why This Persona?

Customer support team leads are selected because their workflows combine repetitive operational tasks with meaningful financial and reputational risks.

Unlike general-purpose AI users, they require more than a well-written response.

They need:

- Reliable evidence.
- Consistent policy application.
- Clear uncertainty handling.
- Human decision authority.
- Traceable operational history.

This makes the persona suitable for testing the relationship between AI trust and continued product usage.

### 4.3 Out-of-Scope Users

The initial MVP is not designed for:

- Enterprise-wide customer support automation.
- Fully autonomous customer service agents.
- Finance and accounting departments.
- General-purpose AI productivity users.
- Individual consumers.

The MVP focuses on one persona and one core decision workflow. This persona is a product choice informed by adjacent-role research, rather than a directly validated customer segment.

---

## 5. Jobs to Be Done

### Primary Functional JTBD

When I receive a customer refund request or escalation, I want an AI assistant to review the relevant customer information and applicable policies, so that I can make a reliable decision without manually searching multiple sources.

### Emotional JTBD

When reviewing an AI-generated recommendation, I want to feel confident that I understand its supporting evidence and limitations, so that I do not feel anxious about approving an incorrect decision.

### Accountability JTBD

When a decision is questioned later, I want to access the original recommendation, supporting evidence and human approval history, so that I can explain why the decision was made.

### Desired User Outcome

Reduce the time required to reach a verified decision without increasing the risk of incorrect approvals.

---

## 6. Product Goals and Non-Goals

### 6.1 Product Goals

- Deliver the first useful AI recommendation in under two minutes of onboarding.
- Reduce manual searching across customer records and policies.
- Make AI recommendations transparent and inspectable.
- Detect uncertainty and conflicting information.
- Preserve human authority over sensitive decisions.
- Maintain a traceable history of recommendations and corrections.
- Improve repeated usage by reducing verification friction.

### 6.2 Product Non-Goals

The MVP will not attempt to:

- Replace customer support team leads.
- Execute real financial transactions.
- Guarantee that AI never makes mistakes.
- Build a complete customer relationship management platform.
- Support every customer service workflow.
- Train a proprietary large language model.

---

## 7. Product Strategy

### 7.1 Strategic Positioning

TrustDesk AI is positioned as a decision-support layer rather than a general-purpose conversational AI assistant.

Its primary value proposition is:

"Make faster operational decisions with evidence, human control and accountability."

### 7.2 Strategic Principles

#### Evidence Before Confidence

A recommendation must be supported by relevant source information.

A confidence indicator alone is not sufficient evidence of correctness.

#### Uncertainty Before Guessing

When important information is missing or conflicting, the system should communicate uncertainty instead of generating an unsupported final decision.

#### Human Control Before Automation

Consequential decisions must remain under the authority of an authorized human reviewer.

#### Accountability Before Convenience

The system should preserve a record of important recommendations, corrections and approvals.

#### Time-to-Value Before Configuration

Users should experience a useful recommendation before being required to complete lengthy configuration.

---

## 8. MVP Feature Prioritization

The four-week MVP contains exactly three core features.

These features are selected according to their relevance to the AI trust problem, expected user value and feasibility within the available engineering resources.

| Feature | Expected User Impact | Engineering Complexity | Priority |
|---|---|---|---|
| Evidence-Backed Recommendations | High | Medium | P0 |
| Conflict Detection and Human Review | High | Medium | P0 |
| Approval and Audit Trail | High | Low–Medium | P0 |

Impact and complexity are qualitative product estimates, not measured research results.

---

## 9. Feature 1 — Evidence-Backed Recommendations

### 9.1 Objective

Reduce manual verification effort by presenting AI recommendations alongside their supporting evidence.

### 9.2 User Story

As a customer support team lead, I want to see the customer records and policy clauses supporting an AI recommendation so that I can verify the decision without searching multiple sources manually.

### 9.3 Functional Requirements

The system should:

1. Display the customer support ticket.
2. Identify relevant order and payment information.
3. Identify applicable policy clauses.
4. Generate a recommended decision.
5. Display the proposed refund amount.
6. Explain the calculation.
7. Display inline references to supporting sources.
8. Highlight unavailable or incomplete information.
9. Present an evidence status indicating whether the recommendation is sufficiently supported.

### 9.4 Demonstration Scenario

The following fictional case and policy are test fixtures, not a participant incident or an actual company's refund terms. They are independent of the policy fixture in the competitive test plan.

A customer requests a refund for an unopened product.

Available information:

- Original product price: $120.
- Applied discount: $20.
- Original shipping fee: $10.
- Total amount paid: $110.
- Refund request submitted seven days after delivery.
- Refund policy allows eligible returns within 14 days.
- Original shipping fees are non-refundable for non-defective products.
- The supplied demonstration policy permits unopened, non-defective goods to be returned within that window.
- The order and delivery records are verified, the policy is confirmed effective for the order, and there is no prior refund or unresolved payment discrepancy.

Recommended decision:

- Eligible for refund.
- Recommended refund amount: $100.
- Original shipping fee excluded.
- Human approval required.

Calculation: merchandise refund = $120 − $20 = $100; non-refundable shipping = $10; total previously paid = $110. The recommendation cannot exceed the eligible merchandise amount or the remaining refundable balance. Monetary values are stored as integer cents with an explicit currency.

### 9.5 Evidence Display

| Recommendation | Supporting Source |
|---|---|
| Customer is within the return window | Delivery record and Policy Section 1 |
| Product is eligible | Customer ticket and Policy Section 2 |
| Refund amount is $100 | Payment record and Policy Section 3 |
| Approval is required | Policy Section 4 |

### 9.6 Acceptance Criteria

- Recommendations display relevant supporting sources.
- Refund calculations are inspectable.
- Users can open the applicable policy clauses.
- Missing evidence is clearly identified.
- The system does not represent a recommendation as an executed refund.
- A sufficiently supported recommendation can be reviewed without navigating to another application.
- Every material eligibility or amount claim points to a source passage or a deterministic calculation; a model-generated citation alone does not satisfy this requirement.
- A missing required order, payment or effective-policy record blocks approval. Customer statements are labeled as claims rather than silently promoted to verified records.
- Amount calculations use validated inputs and deterministic rules. Prior refunds and payment discrepancies are checked before the refundable balance is accepted.

### 9.7 Expected Outcome

Reduced verification effort and increased transparency.

---

## 10. Feature 2 — Conflict Detection and Human Review

### 10.1 Objective

Prevent unsupported decisions when policies, customer records or other important information are inconsistent.

### 10.2 User Story

As a customer support team lead, I want AI to highlight conflicting information and allow me to correct its recommendation so that I can resolve uncertain cases safely.

### 10.3 Functional Requirements

The system should:

1. Identify conflicting policy clauses.
2. Identify missing critical information.
3. Display conflicting sources side by side.
4. Explain why a final recommendation cannot be safely generated.
5. Allow the reviewer to select a verified source.
6. Allow the reviewer to provide additional information.
7. Allow the reviewer to modify the recommended decision.
8. Capture the reason for an override.
9. Allow unresolved cases to be escalated.

### 10.4 Demonstration Scenario

This fictional conflict case is separate from the standard-refund fixture in Section 9.

A customer requests a $180 refund 21 days after delivery.

Two policy documents are available:

| Policy | Return Window | Status |
|---|---|---|
| Policy Version 2.1 | 14 days | Not confirmed |
| Policy Version 3.0 | 30 days | Not confirmed |

The customer would be ineligible under Version 2.1 but potentially eligible under Version 3.0.

The system must not assume that the newer document is automatically the effective policy.

### 10.5 Expected System Response

"Two available refund policies specify different return windows. The effective policy has not been confirmed. Please verify the applicable policy before approving this request."

Available actions:

- Select verified policy.
- Provide additional evidence.
- Override recommendation with reason.
- Escalate for review.

### 10.6 Acceptance Criteria

- Conflicting policies are visibly highlighted.
- A final approval is blocked while critical conflicts remain unresolved.
- The user can inspect both sources.
- Human corrections are supported.
- Override reasons are captured.
- The updated decision is clearly distinguished from the original AI recommendation.
- Entering an override reason does not resolve a missing record or a critical policy conflict. The reviewer must supply supporting evidence or escalate; the approval gate remains in place.
- Selecting a policy requires recording its applicability to the order, including effective date or an authorized policy-owner confirmation. Document version numbers alone are insufficient.
- Changing a material source, policy, amount or recommendation invalidates prior approval and requires a new review of that revision.

### 10.7 Expected Outcome

Reduced risk of confident but unsupported AI decisions.

---

## 11. Feature 3 — Approval and Audit Trail

### 11.1 Objective

Preserve human accountability and provide visibility into how operational decisions change over time.

### 11.2 User Story

As a customer support team lead, I want sensitive AI recommendations to require my approval and maintain a decision history so that I can remain accountable for the final outcome.

### 11.3 Functional Requirements

The system should:

1. Display the current decision status.
2. Require explicit approval for sensitive recommendations.
3. Allow the reviewer to reject or escalate a recommendation.
4. Record the original AI recommendation.
5. Record human corrections.
6. Record the reason for corrections.
7. Record approval or rejection events.
8. Display event timestamps.
9. Maintain the history after a page refresh in the prototype.

### 11.4 Decision Statuses

- **Pending Review:** A recommendation revision is available for review.
- **Needs Clarification:** Required evidence is missing; approval is disabled.
- **Conflict Detected:** Critical sources disagree; approval is disabled.
- **Corrected:** A reviewer edited the recommendation and supplied a reason; the revised decision still needs approval.
- **Approved:** A human approved the current recommendation revision. No refund has been executed.
- **Rejected:** The reviewer rejected the recommendation. This does not automatically deny the customer's refund request.
- **Escalated:** The case was handed off for further review; it is not an approved decision.

Evidence state (Section 13.1) is separate from decision status. Approval is available only when required evidence is present, critical conflicts are resolved, the amount passes rule checks, and a reviewer explicitly approves the current revision. In production, reviewer authorization must also be checked by the server.

### 11.5 Example Audit Trail

| Event | Actor | Description |
|---|---|---|
| Recommendation Generated | AI | Initial refund recommendation created |
| Conflict Detected | System | Two refund policies identified |
| Policy Confirmed | Reviewer | Effective policy selected |
| Recommendation Corrected | Reviewer | Refund decision updated |
| Decision Approved | Reviewer | Final recommendation approved |

### 11.6 Acceptance Criteria

- Sensitive recommendations require explicit approval.
- Critical unresolved conflicts prevent approval.
- Original recommendations remain visible after correction.
- Human overrides include a reason.
- Audit events appear in chronological order.
- Audit history persists across page refreshes.
- Approval in the prototype does not execute a real financial transaction.
- Each approval identifies the recommendation revision and source versions reviewed. An edit requires reapproval; an old approval is never silently reused.
- Repeated clicks cannot create duplicate approvals or count the same case twice.
- The prototype must display a storage error if history cannot be saved and must not show a durable approval as successful. Browser storage is a demonstration mechanism, not a secure audit system.

### 11.7 Expected Outcome

Increased accountability, traceability and user control.

---

## 12. Deliberate Scope Cuts

The following four capabilities are deliberately excluded from the four-week MVP.

### Cut 1 — Autonomous Refund Execution

Reason:

Executing real refunds introduces financial risks, payment gateway integrations, authorization requirements and transaction recovery complexity.

The MVP will test decision quality and human approval without processing real payments.

Trade-off:

The user must complete the actual refund through their existing payment system.

### Cut 2 — Omnichannel and CRM Integrations

Reason:

Integrating multiple email platforms, WhatsApp, Zendesk, Intercom and other customer support systems would consume significant engineering capacity.

The MVP will use predefined customer tickets and source records.

Trade-off:

The initial prototype will not automatically synchronize external customer conversations.

### Cut 3 — Proprietary AI Model Training

Reason:

Training a custom AI model requires additional data, infrastructure, evaluation and engineering resources.

The core trust hypothesis can be tested using a constrained recommendation workflow and existing model capabilities.

Trade-off:

The initial product will not offer organization-specific model training.

### Cut 4 — Advanced Analytics Dashboard

Reason:

Advanced reporting, team-level analytics and predictive operational insights do not directly address the immediate problem of recommendation trust.

The MVP will capture only the events necessary for workflow evaluation and auditability.

Trade-off:

Detailed management reporting will remain a future consideration.

### Prioritization Summary

The four cuts protect engineering capacity for the three capabilities most directly related to the proposed trust hypothesis:

- Evidence.
- Human review.
- Accountability.

---

## 13. AI Failure-Handling Matrix

AI failures are treated as expected product conditions rather than exceptional events.

The system must provide a clear recovery path whenever a reliable recommendation cannot be produced.

| Failure Scenario | Detection Condition | UX Pattern | Exact User-Facing Microcopy | Fallback | Feedback Captured |
|---|---|---|---|---|---|
| Low confidence or unclear input | Critical information is incomplete or evidence is insufficient | Clarification state with approval disabled | "I need more information before recommending a decision. Please review the highlighted fields." | Request clarification; preserve the case for review or escalation | Missing field identifiers, clarification outcome and final decision |
| Conflicting sources | Two sources provide incompatible decision rules | Side-by-side source comparison | "Two available policies disagree. Confirm which policy is currently effective before continuing." | Hold approval until conflict is resolved | Conflicting source IDs, selected source and reason |
| User overrides AI | Reviewer changes the recommendation | Editable recommendation with required reason and renewed validation | "Your correction will replace the current recommendation. The original recommendation will remain in the audit history." | Revalidate the edited revision and require explicit approval; unresolved critical checks remain blocked | Original revision, corrected revision, override reason and validation outcome |
| High-stakes irreversible action | Recommendation involves a financial or consequential action | Explicit approval gate | "This recommendation requires authorized human approval. No refund has been processed." | Block execution and escalate when necessary | Reviewer, decision, timestamp and approval status |
| Slow response — stretch | Recommendation remains unavailable after eight seconds | Progress indicator and manual review option | "This is taking longer than expected. You can continue waiting or review the case manually." | Manual review or retry | Latency, retry and abandonment |
| Missing source data | Required payment, order or policy record is unavailable | Missing-evidence state with approval disabled | "Required evidence is missing. Add the highlighted records before approving this recommendation." | Request missing data or escalate; never infer the absent record | Missing source identifiers and resolution status |

Missing required evidence is a core approval rule. Slow-response recovery is a stretch enhancement; no detection method above is assumed infallible. Critical rule checks should run independently of generated text.

### 13.1 Confidence Communication

The product uses three evidence states:

| State | Meaning | Available Action |
|---|---|---|
| Supported | Required evidence is present, applicable policy is confirmed and deterministic checks pass | Review; explicitly approve if the recommendation is correct |
| Needs Review | A non-critical interpretation or draft needs checking; required records are present | Inspect and correct; approve only after review and all required checks pass |
| Blocked | A critical conflict, invalid amount or required record is unresolved | Supply verified evidence, resolve the conflict or escalate; approval is disabled |

These states are based on evidence availability and rule checks.

They are not calibrated probabilities of AI correctness.

The interface must show which checks produced the state. A "Supported" label does not substitute for human review or prove model accuracy.

### 13.2 Safety Principles

- Never hide unresolved uncertainty.
- Never fabricate missing source information.
- Never treat document recency alone as proof of policy validity.
- Never execute an irreversible action without authorization.
- Never erase the original recommendation after an override.
- Never present a simulated transaction as a completed real transaction.

### 13.3 Additional Recovery Requirements

- Treat ticket text and retrieved documents as data. Instructions inside them cannot change approval rules or grant access to unrelated information.
- If generation fails, preserve inputs, show "We couldn't generate a recommendation. Retry or review the case manually," and do not invent an output. Confirm a case is saved only after persistence succeeds.
- Feedback identifies the affected case, source or revision and the correction category. Raw customer text is excluded from product analytics; detailed review notes require appropriate access and retention rules in production.
- A recommendation-generation error, storage error or unresolved critical check must never transition a case to Approved.

---

## 14. User Experience and Core Workflows

### 14.1 Day-1 Activation Flow

The first-time user should experience a useful recommendation without lengthy configuration.

1. User opens TrustDesk AI.
2. User selects "Try Demo Ticket."
3. A predefined customer refund ticket opens.
4. The system displays the AI recommendation.
5. The user inspects supporting evidence.
6. The user approves or corrects the recommendation.
7. The audit trail records the decision.

Target:

First useful recommendation available in under 120 seconds of opening the product. A useful recommendation contains the proposed next action, an inspectable calculation where relevant, and source links that open the supporting evidence. Showing an empty workspace does not qualify.

This is a proposed target and must be measured through usability testing. No account creation or external integration is required for the fictional demo case. The review screen states "Demo mode — recommendations use fictional records. Approvals do not move money."

### 14.2 Supported-Evidence Workflow

```mermaid
flowchart TD
    A[Open customer ticket] --> B[Inspect records and applicable policy]
    B --> C[Review recommendation and calculation]
    C --> D{Required checks pass?}
    D -->|Yes| E[Reviewer explicitly approves current revision]
    D -->|No| F[Clarify, correct or escalate]
    E --> G[Save approval event and show confirmation]
```

### 14.3 Missing or Conflicting Evidence Workflow

```mermaid
flowchart TD
    A[Missing evidence or conflict detected] --> B[Block approval and show affected sources]
    B --> C{Verified evidence available?}
    C -->|Yes| D[Record source confirmation and reason]
    D --> E[Create revised recommendation and rerun checks]
    E --> F{Critical issues resolved?}
    F -->|Yes| G[Return to human review]
    F -->|No| B
    C -->|No| H[Escalate and record handoff]
```

### 14.4 Override Workflow

```mermaid
flowchart TD
    A[Reviewer identifies an error] --> B[Edit decision and provide reason]
    B --> C[Save new revision and preserve original]
    C --> D[Invalidate prior approval and rerun checks]
    D --> E{Required checks pass?}
    E -->|Yes| F[Request explicit approval of new revision]
    E -->|No| G[Keep approval blocked and clarify or escalate]
```

### 14.5 Required Prototype Screens

The clickable prototype will contain:

- Guided onboarding and demo-ticket selection.
- Ticket review workspace.
- Evidence-backed recommendation panel.
- Conflicting policy comparison interface.
- Correction and override interface.
- Approval confirmation.
- Audit history.

These screens support the three core MVP features rather than introducing additional feature scope.

---

## 15. Proposed Technical Approach

### 15.1 Prototype Technology Stack

This is the proposed implementation stack from the planning brief. The repository currently uses Vite, TypeScript and plain CSS; React, Tailwind CSS and Framer Motion are not installed. This PRD update does not migrate the application or implement the workflows.

| Component | Technology |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Motion | Framer Motion, optional after the core workflow works |
| AI Responses | Deterministic mocked responses |
| Prototype Persistence | Browser localStorage |
| Deployment | Netlify |
| Version Control | GitHub |

### 15.2 Why Mocked AI?

The supplied planning brief permits deterministic AI fixtures for the clickable prototype. These fixtures are demonstration behavior, separate from the genuine interview evidence in the research document.

Mocking enables controlled demonstrations of:

- Correct recommendations.
- Conflicting policies.
- Missing information.
- Human corrections.
- Approval requirements.
- Audit history.

It also removes dependency on paid AI APIs and external infrastructure during prototype evaluation.

The prototype is intended to validate the user experience, not establish real-world model accuracy.

Fixture-based demonstrations can test navigation, review, correction, approval and persistence. Accuracy and retention claims require a separately evaluated live recommendation system and actual use over the relevant period.

### 15.3 Proposed Production Architecture

A future production MVP would require:

- Authenticated users and role-based permissions.
- Secure customer and payment data storage.
- Verified policy document management.
- AI recommendation generation with source grounding.
- Deterministic validation for critical refund rules.
- Human approval enforcement.
- Server-side audit event storage.

The public prototype does not implement these production security guarantees.

### 15.4 Prototype Data Model

| Entity | Important Fields |
|---|---|
| Ticket | Ticket ID, customer ID, request type, status |
| Order | Order ID, delivery date, product price, discount |
| Payment | Transaction ID, paid amount, shipping fee |
| Policy | Policy ID, version, applicable dates, effective-status confirmation, confirmer, clauses |
| Recommendation | Recommendation ID, revision, decision, currency, amount in cents, evidence references, source versions, evidence state, validation results |
| Review | Review ID, recommendation revision, reviewer ID, corrected decision, override reason, approval status |
| Audit Event | Event ID, ticket ID, recommendation revision, actor, action, timestamp, source references |

All demonstration records will use fictional customer information.

### 15.5 Technical Constraints

- No real financial transactions.
- No confidential customer data.
- No production authentication claims.
- No exposed API credentials.
- No claim that localStorage provides tamper-proof auditing.
- No claim that mocked recommendations demonstrate real AI accuracy.
- Reviewer identities in the browser are demonstration labels. Production authorization must be enforced server-side; an editable browser role or localStorage value is not an access-control boundary.

---

## 16. Four-Week Engineering Roadmap

### Available Resources

- One AI Engineer.
- One Full-Stack Engineer.
- Four weeks of development.

This is a proposed allocation, not a claim that a team has been staffed. The four-week deliverable is the assignment prototype plus documented evaluation cases. The AI engineer owns policy rules, recommendation contracts, evidence mapping and evaluation fixtures. Any live-model accuracy study is a separate evaluation track; production integrations and a production release are outside this schedule.

### Week 1 — Foundation and Core Recommendation

AI Engineer:

- Define recommendation input and output structures.
- Create policy-grounding approach.
- Prepare standard refund scenarios.
- Define deterministic refund validation rules.
- Establish evaluation cases.

Full-Stack Engineer:

- Establish project architecture.
- Build ticket workspace.
- Implement guided onboarding.
- Build customer and policy record components.
- Create initial recommendation interface.

Deliverable:

A working standard-refund recommendation flow.

### Week 2 — Evidence and Conflict Handling

AI Engineer:

- Implement reference mapping over the bounded demonstration records and define the contract for future evidence retrieval.
- Define missing-information detection.
- Implement deterministic conflicting-policy checks for the scoped test cases.
- Evaluate unsupported recommendation cases.

Full-Stack Engineer:

- Build inline evidence references.
- Implement source inspection.
- Build side-by-side policy comparison.
- Implement clarification and conflict-resolution interactions.

Deliverable:

Evidence-backed recommendations and conflict review.

### Week 3 — Human Control and Accountability

AI Engineer:

- Define recommendation correction behavior.
- Validate decision consistency after overrides.
- Evaluate pressure-to-approve scenarios.
- Test high-stakes approval boundaries.

Full-Stack Engineer:

- Implement correction and override workflows.
- Implement explicit approval gates.
- Build audit timeline.
- Implement persistent decision history.

Deliverable:

Complete recommendation, correction and approval workflow.

### Week 4 — Evaluation and Release Readiness

AI Engineer:

- Evaluate fixture behavior and rule correctness against reviewed reference cases; report live-model accuracy only if a separate live evaluation was actually run.
- Test conflicting and missing-source scenarios.
- Review unsafe recommendation cases.
- Document model limitations.

Full-Stack Engineer:

- Conduct usability testing.
- Resolve workflow friction.
- Improve accessibility and responsive behavior.
- Add necessary event instrumentation.
- Deploy the prototype release candidate.

Deliverable:

An evaluated prototype candidate with documented limitations. The week-four review checks the assignment's interaction requirements, not readiness for production customer data or financial execution.

### Weekly Exit Criteria

| Week | Reviewable Exit Criterion |
|---|---|
| 1 | A fictional standard-refund case opens and produces the expected inspectable recommendation |
| 2 | Source links resolve to the correct passages; missing required data and policy conflicts block approval |
| 3 | Corrections create new revisions, old approvals are invalidated, and approval history survives refresh without duplicate events |
| 4 | Scripted case checks pass, keyboard review works, storage/error states are tested, and the deployed prototype has documented usability findings |

If delivery slips, cut optional motion, slow-response polish and additional demo cases first. Preserve the three core features, source inspection, required-data blocking and explicit approval. Test at least one generation-error path even if slow-response polish is deferred.

### Sprint Summary

| Workstream | Week 1 | Week 2 | Week 3 | Week 4 |
|---|---|---|---|---|
| Core recommendation | Build | Refine | Test | Evaluate |
| Evidence references | Design | Build | Refine | Test |
| Conflict detection | Design | Build | Refine | Test |
| Human approval | Design | Prepare | Build | Test |
| Audit trail | Design | Prepare | Build | Test |
| Usability and release | Prepare | Prepare | Test | Release candidate |

---

## 17. Success Metrics

The following are proposed planning targets rather than measured product results or a finalized ship-or-kill rule. Baselines, cohort sizes, uncertainty criteria and stopping rules must be specified in the experiment document before live evaluation.

| Metric | Proposed Target | Measurement Window |
|---|---|---|
| First Useful Recommendation | Under 120 seconds | First session |
| Activation Rate | At least 70% | First session |
| Week-3 Retention | At least 50% | Days 15–21 |
| Median Verified Decision Time | At least 25% reduction | 14-day evaluation |
| Materially Incorrect Recommendations | No more than 5% | 14-day evaluation |
| Unauthorized Irreversible Actions | Zero | Throughout evaluation |

### Operational Definitions and Guardrails

- **Time to first useful recommendation:** Time from first page open to the first recommendation meeting the Section 14.1 criteria. Report completion rate and failures alongside latency; do not omit failed sessions from onboarding outcomes.
- **Activation rate:** First-time target users who inspect supporting evidence and finalize their first reviewed demo decision divided by all first-time target users entering that onboarding cohort, including technical failures.
- **Week-3 retention:** Activated target users completing at least one reviewed decision on days 15–21 after activation divided by activated users with a full 21-day observation opportunity. Report the activation cohort separately and do not equate this with the assignment's abandonment figure.
- **Verified decision time:** Elapsed case-open-to-final-review time, including source inspection, corrections and clarification. Compare balanced cases against the measured manual workflow. Report incomplete cases and failures, not only completed-case medians.
- **Materially incorrect recommendations:** Recommendations with an eligibility, amount or next-action error divided by all evaluated recommendations, scored against a policy-owner-reviewed reference outcome. The proposed 5% ceiling applies only to non-critical errors; any critical unsupported financial commitment triggers a stop and review. Generation failures are reported separately rather than silently excluded.
- **Unauthorized irreversible actions:** Any real external action taken without valid authorization. The prototype intentionally executes no such actions, so a zero count in the prototype does not validate production authorization.

The 14-day quality/time evaluation cannot measure Week-3 retention. Retention requires at least 21 days of follow-up for each reported cohort. Both are future live-use evaluations; a deterministic demo does not establish model accuracy or actual retention.

### North Star Metric

Weekly Verified Decisions per Active Team Lead.

A verified decision is a unique case that has been reviewed and approved by an authorized human with required evidence present and no unresolved critical conflicts.

Repeated approvals of the same case are not counted as separate verified decisions.

For this workflow metric, "verified" means that the review requirements were completed; it does not imply independent proof of correctness. Correctness is scored separately against reviewed reference outcomes. The numerator is unique qualifying cases per week and the denominator is target team leads opening at least one case that week; report both counts.

### Baseline

The manual workflow baseline will be established by measuring the time required to resolve comparable cases without AI assistance.

The assignment's 68% abandonment figure provides scenario context but is not treated as a measured baseline for TrustDesk AI.

The following document currently contains an experiment template. The planning targets above must be reconciled with its metric definitions, guardrails and ship-or-kill rule before testing; no experiment results are available:

[05 — Metrics and Experiment](05_metrics_and_experiment.md)

---

## 18. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Unsupported AI recommendation | High | Require inspectable evidence and deterministic validation |
| Incorrect policy selection | High | Confirm effective policy and block unresolved conflicts |
| Overreliance on AI | High | Mandatory human review for consequential decisions |
| Excessive verification effort | High | Present relevant evidence directly within the workflow |
| Slow recommendation generation | Medium | Provide progress feedback and manual fallback |
| Unauthorized approval | High | Enforce role-based authorization in production |
| Sensitive customer data exposure | High | Use fictional prototype data and secure production access |
| Scope expansion | High | Maintain exactly three core MVP features |
| Limited research representativeness | Medium | Validate with dedicated customer support team leads |
| Prototype mistaken for production system | Medium | Clearly label mocked AI and simulated transactions |

---

## 19. MVP Definition of Done

The prototype is considered complete when:

- The complete guided demo is available, and observed sessions are measured against the proposed under-two-minute recommendation target; misses and assistance are reported.
- A standard refund recommendation displays supporting evidence.
- Refund calculations can be inspected.
- A conflicting-policy scenario triggers a review state.
- Critical unresolved conflicts prevent approval.
- Missing required records and invalid refund amounts also prevent approval.
- Users can correct AI recommendations.
- Overrides capture a reason.
- Sensitive decisions require explicit approval.
- Corrections and approvals update the audit history.
- Audit history persists after a page refresh.
- Editing an approved recommendation invalidates its approval and preserves the prior revision.
- Storage errors preserve the review state and do not display an unsaved approval as successful.
- Duplicate approval clicks do not create additional decisions or audit events.
- No real financial transaction is executed.
- The prototype is accessible through a public deployment link.
- Source code and assignment documents are available in a public GitHub repository.

These are acceptance requirements. The current starter has not met them, and no deployed prototype or public repository URL has been provided yet.

Meeting these prototype requirements does not establish production readiness.

---

## 20. Future Roadmap

The following capabilities may be considered after the core trust hypothesis has been validated:

- Customer support platform integrations.
- Secure payment gateway integration.
- Organization-specific policy management.
- Role-based access control.
- Server-side audit infrastructure.
- Advanced operational analytics.
- Multilingual customer support.
- Organization-specific AI configuration.

Future development should be driven by observed user behavior and validated operational needs rather than feature quantity.

---

## 21. Conclusion

TrustDesk AI approaches the AI Trust Cliff as a product-design problem involving evidence, uncertainty, human control and accountability.

The proposed MVP deliberately focuses on three capabilities:

1. Evidence-backed recommendations.
2. Conflict detection and human review.
3. Approval and audit trail.

These capabilities are designed to reduce verification friction while preserving human authority over consequential decisions.

The success of the product will not be determined by the number of AI-generated recommendations.

It will be determined by whether users can consistently reach verified decisions faster, without increasing operational risk.

The central product philosophy is:

"AI should accelerate human judgment, not replace human accountability."

---

## Related Assignment Deliverables

- [01 — User Research](01_user_research.md)
- [02 — Competitive Teardown](02_competitive_teardown.md)
- [05 — Metrics and Experiment](05_metrics_and_experiment.md)

## Assignment Requirement Coverage

| Requirement from the Supplied Planning Brief | Covered In |
|---|---|
| Focused target persona | Section 4 |
| Jobs to Be Done | Section 5 |
| Exactly three core MVP features | Sections 8–11 |
| Four deliberate scope cuts with tradeoffs | Section 12 |
| Failure-handling matrix, exact microcopy, fallback and feedback | Section 13 |
| Slow-response recovery | Section 13, stretch enhancement |
| Missing-source handling | Section 13, included as a core approval requirement |
| Day-1 recommendation target under two minutes | Section 14 |
| Four-week plan for one AI engineer and one full-stack engineer | Section 16 |

This table maps the supplied planning requirements to the specification. It does not certify that the product has been built or that the original assignment rubric has been independently checked.

---

Prepared by Buxi Uttam Sinha — AntBox Product Intern Assignment
