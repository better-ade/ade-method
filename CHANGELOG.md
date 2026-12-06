# Changelog

## Unreleased

- Brainstorms default to Creative Partner: one creative technique, then a new adversarial technique, Verification Advocate, which asks how each idea would be proven (story M4). `scripts/validate.mjs` checks it.
- The brainstorm page shows the ADE mascot in its heading (story M5). `scripts/validate.mjs` checks it.

## 2.3.0

- Rule: a skill, plugin or specialist is installed only after the owner says yes; the coordinator names it and says why (story M3). `scripts/validate.mjs` checks it.
- Specialists come from ade-agent-registry v1.1.0 (adds `forward-deployed`), the tag ade-cli already reads.

## 2.2.0

- Rule: AI attribution in commits and PRs follows the project's setting (`HUB_AI_ATTRIBUTION`; off unless the owner turns it on), instead of the fixed "no AI attribution" (owner decision 2026-11-23).
- `scripts/validate.mjs` checks that the rule names the setting.

## 2.1.0

- Rule: every commit and PR has the standard shape (overview, implementation, verification, Definition of Done checklist, related).
- Templates: `.github/pull_request_template.md` and `.ade/commit-template.txt`, listed in `ade.json` `install_templates`.

## 2.0.0

- Rebuilt small: four core roles, BMAD v6 only (pinned), specialists from ade-agent-registry v1.0.0, review scaled to risk, a section for people who don't write code.
