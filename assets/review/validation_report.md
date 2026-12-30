# Final Documentation Validation

**Reviewed:** 31 December 2026 (IST). Documentation and repository evidence only; the separately deployed prototype was not modified.

## Changed Files

| File | Cleanup |
| --- | --- |
| [README](../../README.md) | Concise completed-verification summary; private recording notice; public audio link removed |
| [01 - User Research](../../01_user_research.md) | Consistent participant identity, private recording notice and preserved interview/survey findings |
| [04 - Usability and Iteration](../../04_usability_and_iteration.md) | Nine author-confirmed manual outcomes, all six scenarios and four after/reset captures; stale pending statements removed |
| [Research evidence index](../research/evidence_index.md) | Founder evidence retained; P02 recording replaced with notes and consent-qualified private availability |
| [Interview notes](../research/interviews/interview_notes.md) | P02 identification and private recording notice updated; all 36 questions/answers preserved |
| [Usability evidence index](../usability/evidence_index.md) | Completed manual-verification context and captions aligned with supplied evidence |
| [Evidence manifest](../evidence_manifest.csv) | Public audio entry removed; changed-document hashes refreshed |
| [Assignment coverage review](assignment_checklist.md) | Current evidence, author-confirmed verification and remaining study limitations aligned |
| [This validation report](validation_report.md) | Cleanup results, preservation checks and Git-history follow-up |
| [.gitignore](../../.gitignore) | Interview audio formats excluded to reduce accidental republication |

**Removed file:** The repository's P02 interview WAV (9,706,044 bytes). The privately stored original and separate private backup remain untouched.
Public audio links and manifest metadata were removed, and the previous institution-specific wording was removed from current files and filenames.
Participant identification is consistently **Tripti Agarwal — IIM PlaceCom Coordinator**.
The original recording is retained privately and can be provided upon request, subject to participant consent.

## Completed Validation

- All five assignment documents, the README and the live prototype URL are retained.
- All 184 local Markdown targets/anchors resolve; reference definitions, screenshot paths, tables and code fences pass validation.
- Read-only HTTP checks returned 200 for all four external links: Google Forms (following its redirect), GitHub, the live prototype and the official GitHub history-removal guide.
- All four original Edhaaa WhatsApp screenshots remain unchanged and unmasked. Mahima Srivastava, edhaaa.com, Kishan and Kampus Companion remain identified with consent confirmed by the applicant.
- All 36 interview questions/answers are preserved; P02/P03 remain interviewer-confirmed paraphrases rather than verbatim transcripts.
- All existing survey files remain byte-for-byte unchanged: 19 response entries, aggregate results, frequencies, source exports and analysis. Applicable AI-use questions still use n=18.
- Survey CSVs and the source ZIP contain no email-address or phone-number pattern matches; no contact-data edits or statistical changes were needed.
- All 17 competitive screenshots and all 16 usability screenshots remain unchanged, including the four after/reset captures.
- The evidence manifest covers all 51 remaining asset files other than itself; every listed size and SHA-256 matches its file.
- Current files and filenames contain no obsolete institution-specific wording, public interview audio file or broken audio hyperlink.
- The private original recording matches its pre-cleanup SHA-256; its contents were not modified.
- Git whitespace checks pass. Documentation-only changes require no application build, and no prototype code or deployment was changed.

## Verification Attribution

The project author confirms completed **human manual verification**, supported by the **AI-assisted desktop functional walkthrough**:
reset completes without infinite loading; duplicate analysis events were not observed in the reset retest; amounts are differentiated;
approval wording is corrected; $65 matches policy; original/corrected decisions remain in history; explicit approval is required;
all six scenarios reach expected review states; direct ticket URLs work after refresh.
See [04](../../04_usability_and_iteration.md) for evidence and scope.
This cleanup does not claim that the documentation reviewer independently repeated those interactions.
No external usability study, comprehensive automated regression suite, participant quotations, test durations, ratings or extra sessions are invented.
Interview-duration and survey-eligibility limitations remain explicit. Proposed experiment targets remain proposed.

## Git History and Private Recording

The recording was introduced in commit `dd63b86` and is present in the previously published commit `9ac4c6e`.
Removing its current file does **not** remove historical audio or previous institution wording from earlier commits.
No history rewrite, force-push or repository-visibility change was performed.

If historical removal is approved separately:

1. Preserve the private original and a private repository backup; coordinate with collaborators before rewriting.
2. In a fresh clone, use `git-filter-repo` to remove every historical recording path and replace obsolete institution text across affected historical documents/metadata.
3. Verify all branches/tags, retained founder/survey evidence and the resulting history before any remote update; commit IDs will change.
4. Only with explicit approval, update affected remote refs using the reviewed history-rewrite procedure and have collaborators clean or replace old clones.
5. Review forks, pull-request references and cached views. For eligible sensitive-data cases, request GitHub Support guidance; a rewrite alone cannot erase other people's copies.

These are proposed follow-up steps, not actions taken. See [GitHub's official sensitive-data removal guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
