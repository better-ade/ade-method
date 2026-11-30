# M3: ask the owner before installing a skill or specialist

Status: **Approved** (owner, 2026-11-30: "if we think the user needs a skill, we need to ask the user if they want to
install"). Risk: **medium** (changes a rule; wording and a check, no code). Verification: `node scripts/validate.mjs`
(CI runs it).

## Today
`rules.md` section 4 says on-demand BMAD skills are "installed only when a task calls for them". It does not say who
decides, so an agent can install a skill, plugin or specialist on its own when it thinks a task needs one.

## The change
Section 4 says: when a task seems to need a skill, plugin or specialist that isn't installed, the coordinator names it,
says why, and asks the owner; it is installed only on the owner's yes. A no is fine: the work goes on without it.

## Acceptance criteria (`scripts/validate.mjs`)
1. **rules_ask_before_install**: `rules.md` says a skill, plugin or specialist is installed only after the owner says yes.
2. **phrase_checked**: `validate.mjs` fails when that statement is removed.
3. **repo_passes**: the repository as shipped passes.

## Out of scope
Code in ade-cli or ade-skills (`ade skills add` already confirms; the `ade` skill already says "ask first").
