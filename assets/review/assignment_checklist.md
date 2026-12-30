# Original Assignment Coverage Review

Reviewed against the three-page `AntBox_Product_Intern_Assignment.pdf` supplied locally.
SHA-256: `b100f423088ce067823b3e5451ef32e9f483e1678e1eef757ace46d1134d471d`.
The brief requires readable Markdown/evidence plus one public repository and one live prototype link;
application source in this repository is not required. The prototype remains independently hosted.

## Mandatory Requirements

| Brief / Marks | Evidence in This Repository | Status and Caveat |
| --- | --- | --- |
| A - Real research / 20 | [01](../../01_user_research.md), named interview notes, exact P01 quotes, 19 structured survey entries and two confirmed initial assumptions | Three interviews are reported. P02's recording is about 10 minutes, versus roughly 15-minute guidance; P01/P03 durations are unrecorded. Only 13 survey entries select clearly relevant roles, so the survey is not presented as an independently sufficient 15+ eligible-response route |
| B - Two tools, two persona tasks / 10 | [02](../../02_competitive_teardown.md); standard refund and policy conflict; 17 captures across ChatGPT, Claude and Gemini | Covered by supplied screenshots. Full model settings/input exports are unavailable; no representative benchmark claimed |
| C - Persona, JTBD, three features, four cuts, four-week/two-engineer scope and four required failure cases / 20 | [03](../../03_prd_and_strategy.md) | Documented; exact microcopy, fallbacks and captured signals retained |
| D - Public clickable prototype / 15 | [Netlify demo](https://trustdeskdemo.netlify.app/), [16 screenshots](../usability/evidence_index.md), [04 report](../../04_usability_and_iteration.md) | Anonymous HTTP access verified and live bundle contains demo scenarios. Supplied captures support settled workflows. Fresh interactive/private-browser retest is not claimed |
| E - North Star, activation, retention, two AI guardrails and Shadow-to-Assisted rule / 5 | [05](../../05_metrics_and_experiment.md) | Proposed metrics and a seven-day/minimum-100-case threshold gate are explicit; no results fabricated |

Part A's duration/role-eligibility caveats need the applicant's honest explanation; findings were not altered to claim compliance.
Both prior assumptions were explicitly confirmed by the applicant before the table was labeled Assumptions Invalidated.

## Optional Stretch - Up to 30 Marks Total

| Stretch Item | Evidence | Status |
| --- | --- | --- |
| Two-person usability review, fixes, redeployment and before/after screenshots | [04](../../04_usability_and_iteration.md) | Applicant reports two broad founder reviews. Three after-images and one reset-labelled capture document visible revisions; structured human retest, transition regression and redeployment verification remain pending |
| Third competitor | [02](../../02_competitive_teardown.md) | Three tools represented; supported by the original 17 screenshots |
| Slow response over eight seconds and missing data | [03 failure matrix](../../03_prd_and_strategy.md) | Both retained; no new code implementation claimed |
| Shadow, Assisted Review, future Selective Auto-Approve with hypothesis and size logic | [05](../../05_metrics_and_experiment.md) | Documented as a future controlled experiment; simulation never executes real payments |

## Remaining Submission Checks

- Review the research-duration/eligibility caveats rather than presenting 19 entries as 19 eligible operational respondents.
- Perform a fresh private-browser click-through of the public links; anonymous HTTP reachability alone does not validate every UI workflow.
- Use the supplied usability after-images for visible changes; keep interaction regression, structured human retest and deployed-revision verification pending.
- The brief requests anonymized notes; this edition includes participant names and original evidence at the applicant's explicit request, so it does not claim anonymization compliance.
- Staged documentation is not a published update. No commit, push, deployment or repository-visibility change is performed by this review.
