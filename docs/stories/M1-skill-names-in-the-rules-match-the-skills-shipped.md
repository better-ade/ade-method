# M1: every skill the method names is a skill the hub ships

Status: **Draft** (owner approved the idea, 2026-11-30). Risk: **low** (a check in the validator; text only).
Verification: `node scripts/validate.mjs` (CI runs it). Note: ade-method has no `docs/stories/` yet; this folder is new.

## Today
A client's rules named a BMAD skill (`bmad-create-epics-and-stories`) that no hub ships, so agents were told to run something
that was not there. `scripts/validate.mjs` checks `bmad-*` names only inside each role file's "## BMAD tasks (v6)" section,
against `ade.json` `default_skills` and `on_demand_skills`. `rules.md`, the templates and the README are never scanned. (No
current file here has that name; it came from an older copy, so the check guards the next one.)

## The change
`validate.mjs` scans every shipped text file (`rules.md`, `agents/*.md`, `templates/`, `bmad/custom/`, `README.md`) for
`bmad-<word>` names that are skill names (not `bmad-output` or paths), and fails if one is not listed in `ade.json`
(`default_skills` or `on_demand_skills`). The failure names the file, line and name.

## Acceptance criteria (`scripts/validate.mjs` self-tests)
1. **rules_unknown_skill_fails**: a `bmad-x` in `rules.md` not in `ade.json` fails, naming file and line.
2. **listed_skill_passes**: a name in `default_skills` or `on_demand_skills` passes anywhere.
3. **non_skill_words_ignored**: `bmad-output` and a `_bmad/` path do not fail.
4. **role_section_check_kept**: the existing role-file check still runs.
5. **repo_passes**: the repository as shipped passes.

## Out of scope
Checking the skills a given hub has installed (ade-brain's `bin/doctor`); renaming skills.
Not found: where the client's stale name came from.

Source: field report 2026-11-30, item 3b.
