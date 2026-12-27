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
