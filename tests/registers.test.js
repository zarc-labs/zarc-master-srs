"use strict";
// SPDX-License-Identifier: Apache-2.0
// Invariant tests over the committed registers. tools/check.js grades values against the registers;
// these tests assert the structural facts the whole repository depends on, independently of the
// checker's own rule sets, so a loosened checker cannot silently move the floor.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const CSV = require("../tools/csv.js");

const ROOT = path.resolve(__dirname, "..");
const load = (rel) => CSV.read(path.join(ROOT, rel)).records;
const master = load("registers/master.csv");
const adopted = load("registers/adopted.csv");
const domains = load("registers/domains.csv");
const parts = load("registers/parts.csv");
const needs = load("registers/needs.csv");
const verification = load("registers/verification.csv");
const lineage = load("annexes/lineage.csv");
const idBlocks = load("registers/id-blocks.csv");

test("the register is non-empty and every row is identified", () => {
  assert.ok(master.length > 500, `expected a populated register, found ${master.length} rows`);
  assert.equal(new Set(master.map((r) => r.ID)).size, master.length, "duplicate identifier in master.csv");
});

test("identifier grammar and the permanent block law hold", () => {
  const codes = new Set(domains.map((d) => d.Domain));
  for (const r of master) {
    const m = /^ZRS-([A-Z]{2,4})-(\d{3})$/.exec(r.ID);
    assert.ok(m, `${r.ID} does not match ZRS-<DOM>-<nnn>`);
    assert.ok(codes.has(m[1]), `${r.ID} names an undeclared domain`);
    const n = Number(m[2]);
    assert.notEqual(n, 200, `${r.ID} sits in the block reserved to stay empty`);
    if (r.Origin === "ADOPTED") assert.ok(n >= 1 && n <= 199, `${r.ID} adopted row outside 001-199`);
    else assert.ok(n >= 201 && n <= 999, `${r.ID} authored row outside 201-999`);
  }
});

test("status and evidence stay at their honesty markers", () => {
  for (const r of master) {
    assert.equal(r.Status, "DRAFT", `${r.ID} is not DRAFT`);
    assert.equal(r.Evidence, "NOT RUN", `${r.ID} claims evidence`);
  }
});

test("no row claims an approval, a named actor, a run id or a completed act", () => {
  const NAMED = /\b(approved|signed|accepted|reviewed|verified|countersigned) by [A-Z][a-zA-Z]/;
  const DONE = /\b(was|were|has been|have been|is now)\s+(approved|signed|accepted|verified|qualified|waived)\b|\bsigned off\b|\breviewer\s*[:=]\s*[A-Za-z]|\b(?:run|workflow run|CI run) \d{6,}\b/i;
  for (const r of master) {
    const blob = [r.Title, r.Requirement, r.Rationale, r.Acceptance, r.Notes, r.Source_Anchor].join(" ");
    assert.ok(!NAMED.test(blob), `${r.ID} names an actor performing a formal act`);
    assert.ok(!DONE.test(blob), `${r.ID} asserts a completed act`);
  }
});

test("every declared domain is covered and every part in use is declared", () => {
  const inMaster = new Set(master.map((r) => r.Domain));
  for (const d of domains) assert.ok(inMaster.has(d.Domain), `domain ${d.Domain} has no row`);
  const declared = new Set(parts.map((p) => Number(p.Part)));
  for (const r of master) assert.ok(declared.has(Number(r.Part)), `${r.ID} uses undeclared part ${r.Part}`);
  const used = new Set(master.map((r) => Number(r.Part)));
  for (const p of parts) assert.ok(used.has(Number(p.Part)), `part ${p.Part} is declared but unused`);
});

test("every row serves at least one declared need", () => {
  const ids = new Set(needs.map((n) => n.ID));
  assert.ok(ids.size >= 50, `the need register looks truncated: ${ids.size} needs`);
  for (const r of master) {
    const bound = String(r.Needs || "").split(",").map((s) => s.trim()).filter(Boolean);
    assert.ok(bound.length, `${r.ID} is bound to no stakeholder need`);
    for (const n of bound) assert.ok(ids.has(n), `${r.ID} references unknown need ${n}`);
  }
});

test("the verification spine is one record per requirement", () => {
  assert.equal(verification.length, master.length, "verification.csv row count disagrees with master.csv");
  const byReq = new Set(verification.map((v) => v.Requirement_ID));
  assert.equal(byReq.size, verification.length, "verification.csv repeats a requirement");
  for (const r of master) assert.ok(byReq.has(r.ID), `${r.ID} has no verification record`);
  for (const v of verification) assert.equal(v.Evidence, "NOT RUN", `${v.ID} claims evidence`);
});

test("lineage names a prior identifier for exactly the adopted rows", () => {
  assert.equal(lineage.length, adopted.length, "lineage.csv row count disagrees with adopted.csv");
  const adoptedIds = new Set(adopted.map((r) => r.ID));
  for (const l of lineage) {
    assert.ok(adoptedIds.has(l.ID), `lineage row ${l.ID} is not an adopted row`);
    assert.ok(String(l.Prior_ID).trim(), `${l.ID} has an empty prior identifier`);
  }
});

test("id-block arithmetic agrees with the register", () => {
  assert.equal(idBlocks.length, domains.length, "id-blocks.csv covers a different domain set");
  let sum = 0;
  for (const b of idBlocks) {
    sum += Number(b.Rows);
    assert.equal(b.Separator_200_empty, "ok", `${b.Domain} has a row in the reserved 200 block`);
    assert.equal(Number(b.Rows), Number(b.Adopted_rows) + Number(b.Authored_rows), `${b.Domain} block split is wrong`);
  }
  assert.equal(sum, master.length, "id-block row sum disagrees with master.csv");
});

test("origin and basis are declared from a closed set", () => {
  const origins = new Set(master.map((r) => r.Origin));
  assert.deepEqual([...origins].sort(), ["ADOPTED", "AUTHORED"]);
  const basis = new Set(master.map((r) => r.Basis));
  for (const b of basis) assert.ok(["estate-register", "estate-census", "sdv-study"].includes(b), `unknown basis ${b}`);
  assert.equal(master.filter((r) => r.Origin === "ADOPTED").length, adopted.length, "adopted count moved without adopted.csv");
});

// ---------- Genesis release baseline ----------
// The directive fixes seven classes. That set is repeated here as a literal on purpose: check.js derives the
// allowed set from registers/genesis-rules.csv, so a ladder widened or narrowed in the data would keep
// agreeing with itself. This file is the independent floor the checker can be graded against.
const GENESIS_CLASSES = [
  "genesis-mandatory", "genesis-optional", "subsequent-product-release", "experimental-research",
  "hardware-dependent", "external-qualification-dependent", "not-applicable-to-initial-supported-release",
];
const genClass = load("registers/genesis-classification.csv");
const genRules = load("registers/genesis-rules.csv");
const genSel = load("registers/genesis-selections.csv");
const genSrc = load("registers/genesis-sources.csv");
const genAlloc = load("registers/genesis-allocation-matrix.csv");
const genTrace = load("registers/genesis-traceability.csv");
const genFuture = load("registers/genesis-future-development.csv");
const genMatrix = load("registers/genesis-applicability-matrix.csv");
const genTally = load("registers/tally-genesis-class.csv");

test("every requirement carries exactly one Genesis class", () => {
  const ids = genClass.map((r) => r.ID);
  assert.equal(new Set(ids).size, ids.length, "a requirement is classified more than once");
  assert.equal(ids.length, master.length, `the classification covers ${ids.length} of ${master.length} rows`);
  for (const id of master.map((r) => r.ID)) assert.ok(ids.includes(id), `${id} carries no Genesis class`);
  const declared = new Set(genRules.map((r) => r.Genesis_Class).filter((c) => c !== "explicit-selection")
    .concat(genSel.map((s) => s.Genesis_Class)));
  assert.deepEqual([...declared].sort(), [...GENESIS_CLASSES].sort(), "the ladder's class set is not the seven the directive fixes");
  for (const r of genClass) {
    assert.ok(GENESIS_CLASSES.includes(r.Genesis_Class), `${r.ID} carries class '${r.Genesis_Class}'`);
    assert.ok(String(r.Rule_ID).trim(), `${r.ID} states no rule, so its class is unsourced`);
    assert.ok(String(r.Matched_Signal).trim(), `${r.ID} states no matched signal`);
    assert.ok(["selection register", "rule ladder"].includes(r.Class_Source), `${r.ID} class source '${r.Class_Source}' is unknown`);
  }
});

test("the Genesis tallies and matrices add up against the classification", () => {
  const counts = {};
  for (const r of genClass) counts[r.Genesis_Class] = (counts[r.Genesis_Class] || 0) + 1;
  assert.equal(genTally.reduce((a, t) => a + Number(t.Rows), 0), master.length, "tally-genesis-class.csv does not sum to the register");
  assert.equal(genMatrix.length, GENESIS_CLASSES.length, "the applicability matrix does not list all seven classes");
  for (const m of genMatrix) assert.equal(Number(m.Rows), counts[m.Genesis_Class] || 0, `applicability matrix disagrees with the classification on ${m.Genesis_Class}`);
  const scoped = new Set(genClass.filter((r) => r.Release_Scoped === "yes").map((r) => r.ID));
  assert.equal(scoped.size, (counts["genesis-mandatory"] || 0) + (counts["genesis-optional"] || 0), "release scope is not mandatory plus optional");
  for (const [name, rows] of [["allocation matrix", genAlloc], ["traceability matrix", genTrace]]) {
    assert.equal(new Set(rows.map((r) => r.ID)).size, rows.length, `${name} repeats an identifier`);
    assert.deepEqual([...rows.map((r) => r.ID)].sort(), [...scoped].sort(), `${name} does not cover exactly the release-scoped rows`);
  }
  const outside = new Set(genClass.filter((r) => r.Release_Scoped !== "yes").map((r) => r.ID));
  assert.equal(genFuture.length, outside.size, "the future-development register does not cover the rows outside Genesis");
  assert.equal(outside.size + scoped.size, master.length, "the release scope and the future scope do not partition the register");
});

test("every release-scoped row carries the attributes the directive asks for", () => {
  const REQUIRED = ["ID", "Permanent_ID", "Genesis_Class", "Classification_Rule", "Decision_Status", "Source_Register",
    "Rationale_State", "Requirement_Text_State", "Acceptance_Criterion", "Verification_Method", "Verification_Reference",
    "Evidence_Disposition", "Maturity", "Stakeholder_Needs", "Open_Dependencies"];
  for (const t of genTrace) {
    for (const col of REQUIRED) assert.ok(String(t[col] ?? "").trim(), `${t.ID} has no ${col}`);
    assert.equal(t.Permanent_ID, t.ID, `${t.ID} was renumbered`);
    assert.equal(t.Evidence_Disposition, "NOT RUN", `${t.ID} claims an evidence disposition`);
    assert.ok(/^M[0-3]$/.test(t.Maturity), `${t.ID} claims maturity ${t.Maturity} while every verification record reads NOT RUN`);
    assert.equal(t.M4_verified, "no", `${t.ID} claims verified maturity`);
    assert.equal(t.M6_accepted, "no", `${t.ID} claims acceptance`);
    assert.match(t.Verification_Reference, /^V-ZRS-/);
    const spine = verification.find((v) => v.Requirement_ID === t.ID);
    assert.ok(spine, `${t.ID} has no verification record`);
    assert.equal(spine.ID, t.Verification_Reference, `${t.ID} traceability points at ${t.Verification_Reference}, the spine holds ${spine.ID}`);
    assert.match(t.Requirement_Text_State, /normative shall/, `${t.ID} is not a normative requirement`);
  }
  for (const a of genAlloc) {
    for (const col of ["ID", "Genesis_Class", "Responsible_Repository", "Architecture_Part", "Architecture_Domain", "Domain_Title", "Implementation_Reference", "Verification_Method", "Verification_Record", "Open_Dependencies"]) {
      assert.ok(String(a[col] ?? "").trim(), `${a.ID} has no ${col} in the allocation matrix`);
    }
    assert.ok(["UNASSIGNED", "ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github", "zarc-master-srs"].some((r) => a.Responsible_Repository.includes(r))
      || /^ZRS-/.test(a.Responsible_Repository), `${a.ID} responsible repository '${a.Responsible_Repository}' names no known repository`);
  }
});

test("the Genesis ladder is ordered, total, and speaks only in declared tokens", () => {
  const orders = genRules.map((r) => Number(r.Order));
  assert.deepEqual(orders, [...orders].sort((a, b) => a - b), "rules are not in application order");
  assert.equal(new Set(orders).size, orders.length, "rule order repeats");
  assert.equal(genRules[genRules.length - 1].Predicate, "predicate-default", "the ladder has no total fallback");
  const vocabValues = new Set(load("registers/vocabulary.csv").map((v) => v.Value));
  for (const r of genRules) {
    assert.ok(String(r.Rationale).trim(), `${r.Rule_ID} states no rationale`);
    assert.ok(String(r.Review_Status).trim(), `${r.Rule_ID} states no review status`);
    if (r.Predicate === "predicate-applicability-token") {
      for (const t of r.Values.split(";").filter(Boolean)) assert.ok(vocabValues.has(t), `${r.Rule_ID} matches '${t}', which the vocabulary does not declare`);
    }
  }
});

test("Genesis source pins are full object ids and resolve in the estate when the estate is present", (t) => {
  const keys = new Set();
  for (const s of genSrc) {
    assert.ok(!keys.has(s.Key), `source key ${s.Key} repeats`);
    keys.add(s.Key);
    assert.match(s.Revision, /^[0-9a-f]{40}$/, `${s.Key} revision is not a full object id`);
    assert.ok(String(s.Path).trim(), `${s.Key} names no path`);
    assert.ok(["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github", "zarc-master-srs"].includes(s.Repository), `${s.Key} repository ${s.Repository} is not an estate repository`);
  }
  for (const s of genSel) {
    for (const k of String(s.Source_Keys || "").split(",").map((x) => x.trim()).filter(Boolean)) {
      assert.ok(keys.has(k), `${s.ID} cites undeclared source key ${k}`);
    }
  }
  const ws = process.env.ZARC_WORKSPACE || path.resolve(ROOT, "..");
  const { execFileSync } = require("child_process");
  let measured = 0;
  for (const s of genSrc) {
    const dir = path.join(ws, s.Repository);
    if (!fs.existsSync(dir)) { t.skip(`${s.Repository} is not checked out beside this repository at ${ws}`); continue; }
    const out = execFileSync("git", ["-C", dir, "cat-file", "-s", `${s.Revision}:${s.Path}`], { encoding: "utf8" }).trim();
    assert.match(out, /^\d+$/, `${s.Key} ${s.Repository}@${s.Revision.slice(0, 12)}:${s.Path} did not resolve to a blob`);
    measured++;
  }
  t.diagnostic(`genesis source pins resolved against the estate: ${measured} of ${genSrc.length}`);
});

test("the Genesis baseline states its own draft status and records no approval", () => {
  for (const r of genClass) {
    assert.equal(r.Status, "DRAFT", `${r.ID} left DRAFT on the strength of a Genesis classification`);
    assert.equal(r.Evidence, "NOT RUN", `${r.ID} gained evidence from a classification`);
    assert.ok(["PROPOSED_UNREVIEWED", "DERIVED_UNREVIEWED"].includes(r.Decision_Status), `${r.ID} decision status '${r.Decision_Status}' claims a review that has not happened`);
  }
  const metrics = Object.fromEntries(load("registers/genesis-metrics.csv").map((m) => [m.Metric, m.Value]));
  assert.equal(Number(metrics.approved_classes), 0, "the Genesis metrics claim approved classes");
  assert.equal(Number(metrics.rows_total), master.length);
  assert.equal(Number(metrics.rows_exactly_one_class), master.length);
  assert.equal(Number(metrics.rows_maturity_m4_or_above), 0, "a row reached M4 without recorded evidence");
});

test("committed text files use LF endings", () => {
  const walk = (dir, out = []) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules") continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, out);
      else out.push(p);
    }
    return out;
  };
  // No extension filter. `.gitattributes` and `.gitignore` are as load-bearing for every byte-comparison
  // gate as the CSVs are, and the previous filter — which named the extensions in use plus every-uppercase
  // names — walked past both. A file is treated as text unless it carries a NUL in its first 8 KiB, the
  // ordinary binary marker; every tracked file here is text today, so adding a binary is a deliberate act.
  const offenders = [];
  for (const f of walk(ROOT)) {
    const b = fs.readFileSync(f);
    if (!b.subarray(0, 8192).includes(0) && b.includes(0x0d)) offenders.push(path.relative(ROOT, f));
  }
  assert.deepEqual(offenders, [], "CRLF found in committed text");
});
