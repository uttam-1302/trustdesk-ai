# Original Assignment Coverage Review

Reviewed against the three-page `AntBox_Product_Intern_Assignment.pdf` supplied locally.
SHA-256: `b100f423088ce067823b3e5451ef32e9f483e1678e1eef757ace46d1134d471d`.
The brief requires readable Markdown/evidence plus one public repository and one live prototype link;
application source in this repository is not required. The prototype remains independently hosted.

## Mandatory Requirements

| Brief / Marks | Evidence in This Repository | Status and Caveat |
| --- | --- | --- |
| A - Real research / 20 | [01](../../01_user_research.md), named interview notes, exact P01 quotes, 19 structured survey entries and two confirmed initial assumptions | Three interviews are reported. P02's privately retained recording is about 10 minutes, versus roughly 15-minute guidance; P01/P03 durations are unrecorded. Only 13 survey entries select clearly relevant roles, so the survey is not presented as an independently sufficient 15+ eligible-response route |
| B - Two tools, two persona tasks / 10 | [02](../../02_competitive_teardown.md); standard refund and policy conflict; 17 captures across ChatGPT, Claude and Gemini | Covered by supplied screenshots. Full model settings/input exports are unavailable; no representative benchmark claimed |
| C - Persona, JTBD, three features, four cuts, four-week/two-engineer scope and four required failure cases / 20 | [03](../../03_prd_and_strategy.md) | Documented; exact microcopy, fallbacks and captured signals retained |
| D - Public clickable prototype / 15 | [Netlify demo](https://trustdeskdemo.netlify.app/), [16 screenshots](../usability/evidence_index.md), [04 report](../../04_usability_and_iteration.md) | The author confirms human manual verification of all six review states, reset, approval/history and direct-ticket refresh, supported by the AI-assisted walkthrough and 16 captures |
| E - North Star, activation, retention, two AI guardrails and Shadow-to-Assisted rule / 5 | [05](../../05_metrics_and_experiment.md) | Proposed metrics and a seven-day/minimum-100-case threshold gate are explicit; no results fabricated |

Part A's duration/role-eligibility caveats need the applicant's honest explanation; findings were not altered to claim compliance.
Both prior assumptions were explicitly confirmed by the applicant before the table was labeled Assumptions Invalidated.

## Optional Stretch - Up to 30 Marks Total

| Stretch Item | Evidence | Status |
| --- | --- | --- |
| Two-person usability review, fixes, redeployment and before/after screenshots | [04](../../04_usability_and_iteration.md) | Applicant reports two broad founder reviews and confirms completed manual functional verification on the updated prototype. Before/after/reset captures are present; no independent external study, timed participant tasks or comprehensive automated regression suite is claimed |
| Third competitor | [02](../../02_competitive_teardown.md) | Three tools represented; supported by the original 17 screenshots |
| Slow response over eight seconds and missing data | [03 failure matrix](../../03_prd_and_strategy.md) | Both retained; no new code implementation claimed |
| Shadow, Assisted Review, future Selective Auto-Approve with hypothesis and size logic | [05](../../05_metrics_and_experiment.md) | Documented as a future controlled experiment; simulation never executes real payments |

## Remaining Submission Checks

- Review the research-duration/eligibility caveats rather than presenting 19 entries as 19 eligible operational respondents.
- Completed manual functional checks are author-confirmed; they are not an independent external usability study or proof of every possible interaction.
- Keep all four after/reset captures with the completed verification record; quantitative usability and automated regression results are not claimed.
- Founder identities and original screenshots are retained with confirmed consent. Tripti Agarwal — IIM PlaceCom Coordinator is identified consistently; her recording is private and available upon request, subject to participant consent.
- Audio removal from the current tree does not remove earlier Git copies. See [history findings and safe follow-up](validation_report.md#git-history-and-private-recording); history rewriting and force-pushing require separate approval.
