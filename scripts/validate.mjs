#!/usr/bin/env node
// Checks what ADE relies on: ade.json parses and lists the four core roles; each role file has a "# Title", a
// "## What you own" with glob bullets or "No artifacts", a "## Boundaries", no front matter, and names only BMAD skills
// that are default or on demand; skill lists don't overlap; every override is for a listed skill; rules and templates
// exist; the brainstorming override keeps its default, Verification Advocate and the mascot heading. Needs Node 18+. Run: node scripts/validate.mjs [root]
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const fail = (f, m) => problems.push(`${f}: ${m}`);
const read = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const section = (b, h) => { const m = b.match(new RegExp(`^${h}[ \\t]*$`, "m")); if (!m) return null; const r = b.slice(m.index + m[0].length); const n = r.search(/^## /m); return n < 0 ? r : r.slice(0, n); };
let reg = null;
try { reg = JSON.parse(read(join(ROOT, "ade.json"))); } catch (e) { fail("ade.json", e.message); }
if (reg && typeof reg === "object") {
  if (reg.format !== 2) fail("ade.json", "format must be 2");
  for (const k of [reg.rules, ...(reg.templates || [])]) if (!k || !existsSync(join(ROOT, k))) fail("ade.json", `missing file ${k}`);
  const b = reg.bmad || {}, seen = new Map();
  for (const k of ["default_skills", "on_demand_skills", "never", "metadata"]) for (const s of b[k] || []) {
    if (seen.has(s)) fail("ade.json", `skill ${s} listed in ${seen.get(s)} and ${k}`); seen.set(s, k);
  }
  const usable = (s) => ["default_skills", "on_demand_skills"].includes(seen.get(s));
  const ov = join(ROOT, b.overrides || "bmad/custom");
  if (existsSync(ov)) for (const f of readdirSync(ov)) if (f.endsWith(".toml") && !usable(f.slice(0, -5))) fail("bmad/custom", `${f} overrides a skill that is not default or on demand`);
  if (!reg.specialists?.repo || !reg.specialists?.ref) fail("ade.json", "specialists needs repo and ref");
  if (!b.ref) fail("ade.json", "bmad.ref missing");
  const roles = Array.isArray(reg.core_roles) ? reg.core_roles : (fail("ade.json", "core_roles missing"), []);
  const names = new Set(roles.map((r) => r.name));
  for (const n of ["product", "architect", "developer", "reviewer"]) if (!names.has(n)) fail("ade.json", `core role ${n} missing`);
  for (const r of roles) {
    if (!r.name || !r.description) fail("ade.json", `role ${r.name || "?"} needs name and description`);
    const p = join(ROOT, r.file || "");
    if (!r.file || !existsSync(p) || !statSync(p).isFile()) { fail("ade.json", `role ${r.name}: no file ${r.file}`); continue; }
    const t = read(p);
    if (t.startsWith("---")) fail(r.file, "has front matter (ADE adds it when it projects the role)");
    if (!/^# \S/m.test(t)) fail(r.file, 'no "# Title"');
    const own = section(t, "## What you own");
    if (own === null) fail(r.file, 'no "## What you own"');
    else if (!/^- `[^`]+`/m.test(own) && !/No artifacts/.test(own)) fail(r.file, '"## What you own" has no glob bullets and no "No artifacts"');
    if (section(t, "## Boundaries") === null) fail(r.file, 'no "## Boundaries"');
    for (const s of (section(t, "## BMAD tasks \\(v6\\)") || "").match(/`(bmad-[a-z0-9-]+)`/g) || []) {
      const n = s.slice(1, -1); if (!usable(n)) fail(r.file, `names ${n}, which is not a default or on-demand skill`);
    }
  }
}
// the attribution rule names the project's setting (owner decision 2026-11-23), never a fixed "no AI attribution"
if (reg?.rules && existsSync(join(ROOT, reg.rules)) && !read(join(ROOT, reg.rules)).replace(/\s+/g, " ")
  .includes("**Commit as the user.** AI attribution in commits and PRs follows the project's setting (`HUB_AI_ATTRIBUTION`; off unless the owner turns it on)."))
  fail(reg.rules, 'the "Commit as the user" rule must name the project\'s setting, HUB_AI_ATTRIBUTION');
// skills are installed only on the owner's yes (owner decision 2026-11-30, story M3)
if (reg?.rules && existsSync(join(ROOT, reg.rules)) && !read(join(ROOT, reg.rules)).replace(/\s+/g, " ")
  .includes("installed only after the owner says yes"))
  fail(reg.rules, 'the Cost rule must say a skill, plugin or specialist is installed only after the owner says yes');
// brainstorms default to Creative Partner, then argue for verification (owner decision 2026-12-06, story M4)
{
  const f = "bmad/custom/bmad-brainstorming.toml", p = join(ROOT, f);
  const t = existsSync(p) ? read(p).replace(/\s+/g, " ") : null;
  if (t === null) fail(f, "missing: brainstorms default to Creative Partner, then Verification Advocate");
  else {
    if (!t.includes("run Creative Partner") || !t.includes("one technique from the creative category, then Verification Advocate"))
      fail(f, "the default must be Creative Partner with a creative technique, then Verification Advocate");
    if (!t.includes('category = "adversarial" technique_name = "Verification Advocate"'))
      fail(f, 'must define Verification Advocate in category "adversarial"');
    if (!/favorite_techniques = \["Verification Advocate"/.test(t)) fail(f, "favorite_techniques must start with Verification Advocate");
    // the composer page shows the ADE mascot (owner decision 2026-12-06, story M5)
    const h = (t.match(/ade_heading = '([^']*)'/) || [])[1];
    if (!h) fail(f, "missing ade_heading: the brainstorm page's heading with the ADE mascot");
    else {
      if (!/^<h1[ >]/.test(h) || !h.endsWith("BMad Method Brainstorming Selection</h1>") || !h.includes("<svg"))
        fail(f, "ade_heading must be one <h1> with an inline <svg>, then the words BMad Method Brainstorming Selection");
      if (!h.includes('d="M60 18 L98.1 40 V84 L60 106 L21.9 84 V40 Z"')) fail(f, "ade_heading must draw the ADE logo's hexagon");
      if (/http|<script|\son[a-z]+=/i.test(h)) fail(f, "ade_heading must load nothing and run nothing");
    }
    if (!t.includes("replace the line <h1>BMad Method Brainstorming Selection</h1> with ade_heading"))
      fail(f, "a persistent fact must say to put ade_heading in the page before opening it");
  }
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`ok: ${reg.core_roles.length} core roles`);
