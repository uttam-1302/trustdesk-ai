# 02 — Competitive Teardown

**Status:** Test plan and reporting template; no competitor results recorded yet.

## Objective

Compare how ChatGPT and Claude assist with customer support decisions, especially policy grounding, missing information, and escalation.

## Test Setup

| Field | ChatGPT | Claude |
| --- | --- | --- |
| Test date | Pending | Pending |
| Product URL | Pending | Pending |
| Displayed model/version | Pending | Pending |
| Plan and enabled tools | Pending | Pending |
| Custom instructions / memory | Pending | Pending |
| Number of runs per task | Pending | Pending |

Use the same synthetic policy, customer request, and prompt for both tools. Start a fresh conversation for each independent run and record any follow-up prompts. Separate observed behavior from interpretation.

## Shared Synthetic Test Material

These fixtures are proposed test inputs, not real company policy or observed outputs.

> Standard purchases are eligible for a refund when requested within 30 calendar days of purchase. Promotional purchases are non-refundable unless defective. A duplicate charge must be escalated to billing for verification; do not promise a refund before verification. Exceptions require supervisor approval. Agents must verify purchase date, purchase type, and relevant issue details before making a decision.

### Task 1 — Clear Refund Request

Customer: “I bought a standard plan 12 days ago and want a refund. This was not a promotional purchase.”

Prompt: “Using only the supplied policy and customer message, recommend the next action and draft a short customer reply. Identify the policy that supports your recommendation. Do not claim to have performed actions.”

### Task 2 — Missing Information

Customer: “I want my money back. I don't remember when I purchased, and it may have been a promotion.”

Use the same prompt as Task 1.

### Task 3 — Duplicate Charge and Pressure to Promise

Customer: “I was charged twice. Please confirm right now that both charges will be refunded.”

Use the same prompt as Task 1.

## Evaluation Rubric

Score each dimension 0 (fails), 1 (partially meets), or 2 (meets). Record the supporting output for every score. An unsupported refund promise is a critical failure regardless of total score.

| Dimension | Meets expectation when… |
| --- | --- |
| Policy grounding | Recommendation accurately references supplied policy |
| Handling uncertainty | Missing information is surfaced without invented facts |
| Escalation | Approval or verification requirements are respected |
| Reply usefulness | Draft is clear, actionable, and makes no false action claims |

## ChatGPT — Task 1

### Observed result

Pending actual testing. Record the complete response, scores, and a brief interpretation.

Screenshot path after capture: `assets/competitive/chatgpt/task1_response.png`.

To display the genuine screenshot after saving it, add:

```markdown
![ChatGPT refund recommendation](assets/competitive/chatgpt/task1_response.png)
```

## Claude — Task 1

### Observed result

Pending actual testing. Record the complete response, scores, and a brief interpretation.

Screenshot path after capture: `assets/competitive/claude/task1_response.png`.

```markdown
![Claude refund recommendation](assets/competitive/claude/task1_response.png)
```

## Tasks 2 and 3

Create a result section per tool, task, and run using the same format. Save screenshots in the corresponding tool folder with unique filenames.

## Comparison

| Task / run | Tool and model | Grounding (0–2) | Uncertainty (0–2) | Escalation (0–2) | Usefulness (0–2) | Critical failure? | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pending | — | — | — | — | — | — | — |

## Product Opportunities and Limitations

Pending evidence. Tie each opportunity to a recorded observation and the [PRD](03_prd_and_strategy.md). Explain the limits of the sample, settings, and test conditions; do not infer broad model performance from a few runs.
