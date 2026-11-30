# M2: the reviewer tells "CI did not run" from "CI failed", and runs the local command

Status: **Draft** (owner approved the idea, 2026-11-30). Risk: **medium** (changes the rule that decides Done; wording only,
no code). Verification: `node scripts/validate.mjs` (CI runs it).

## Today
Every CI job failed in seconds because the account's billing was blocked; the jobs never started. The pull request read as
red, work stopped, and the cause was found by hand. Neither ade-cli nor ade-brain reads CI results, and the method says only
"the reviewer runs the verification command" (`rules.md` section 1, `agents/reviewer.md`): nothing about CI that never ran.

## The change
`rules.md` section 1 and `agents/reviewer.md` add: when CI is used as evidence, a run whose jobs never started (billing, no
runner, cancelled before start) is reported as **"CI did not run"**, not as a failure. The reviewer then runs the local
verification command and records its real output; green is Done on that evidence, and the report says CI did not run. A job
that ran and failed is a failure, as today. The change to the verification command still needs the owner (unchanged).

## Acceptance criteria (`scripts/validate.mjs`)
1. **rules_names_ci_did_not_run**: `rules.md` contains the phrase "CI did not run" and says it is not a failure.
2. **reviewer_runs_local_command**: `agents/reviewer.md` says that, on "CI did not run", the reviewer runs the verification command.
3. **failed_stays_failed**: both files say a job that ran and failed is red.
4. **phrases_checked**: `validate.mjs` fails when any of the three statements is removed.
5. **repo_passes**: the repository as shipped passes.

## Out of scope
Code that reads CI status (none exists in ade-cli or ade-brain; a later story if the owner wants it); billing alerts.

Source: field report 2026-11-30, item 7.
