# M4: brainstorms trade ideas, then argue for verification

Status: **Approved** (owner, 2026-12-06: "for ade-method, when brainstorming - let's default it to creative, ideate and
adverserial"; "advocate for verification"; "creative yes trade ideas and adverserialt oo"; "go"). Risk: **low**
(config for an on-demand skill, plus a check; no code that runs in a hub). Verification: `node scripts/validate.mjs`
(CI runs it).

## Today
ade-method ships no override for `bmad-brainstorming`, so the skill's own defaults apply: `favorite_techniques = []`,
`additional_techniques = []`, and the person picks the stance and techniques on the composer page or in chat. No
technique asks how an idea would be proven.

## The change
A new `bmad/custom/bmad-brainstorming.toml`:
- **Default.** When the person names no stance and no techniques, the session starts as **Creative Partner** (the
  agent trades ideas with them) with this batch, in order: one technique from the creative category, then
  **Verification Advocate**. The agent says the default in one line and offers the composer page for anything else.
- **Verification Advocate**, a new technique in a new `adversarial` category: for each idea, name the test or evidence
  that would prove it works and what Done looks like; attack any idea that has none, rework it until it can be
  checked, or set it aside. It is the first favourite technique.

`scripts/validate.mjs` checks that the override keeps both.

## Acceptance criteria (`scripts/validate.mjs`)
1. **brainstorm_default**: the override says the default is Creative Partner with a creative technique, then
   Verification Advocate.
2. **verification_advocate**: the override defines Verification Advocate in category `adversarial` and lists it in
   `favorite_techniques`.
3. **phrase_checked**: `validate.mjs` fails when the file, the default or the technique is missing.
4. **repo_passes**: the repository as shipped passes.

## Out of scope
Changing the vendored skill or its technique library; the hub's picker for converging (ade-brain story PK1).

## Verification
Reviewer, 2026-12-06: `node scripts/validate.mjs` -> "ok: 4 core roles", exit 0. On a scratch copy, breaking each guarded phrase (default, category, favourite, ade_heading, hexagon, fact, words, script, on-attribute, http) made validate exit 1.
