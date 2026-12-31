"use strict";
// SPDX-License-Identifier: Apache-2.0
// build.js — assemble the master register and every derived table from the register inputs.
//
//   node tools/build.js            # write registers/master.csv + every derived table
//   node tools/build.js --verify   # regenerate in memory, compare bytes, exit 3 on drift
//
// Inputs (hand-maintained, committed):
//   registers/domains.csv        the domain catalogue: code, part, title, owning role, intent
//   registers/parts.csv          the twelve parts and the question each answers
//   registers/vocabulary.csv     the controlled sets: owner, gate, scope, profile, method, claim, condition
//   registers/needs.csv          stakeholder needs (ZRN-<nnn>)
//   registers/needs-bindings.csv row -> need bindings for rows whose lane text left the need unstated
//   registers/adopted.csv        rows carried in from the estate's controlled register
//   registers/clauses.csv        sub-clauses (<master-id>.<k>)
//   registers/lanes/*.jsonl      authored rows; A* = measured against the estate, S* = derived from the SDV study
//
// Also committed, also an input, but generated rather than hand-maintained:
//   registers/allocations.csv    the permanent identifier ledger (`ID,Key` with Key = `<lane>#<Title>`)
// It seeds itself from positional numbering on a repository with no ledger, then freezes: every later
// build resolves an existing row's number from the ledger instead of from its position, so adding a row
// anywhere cannot renumber a row anywhere else. See the block headed `---------- identifier allocation`.
//
// Determinism contract: output depends only on these files and on stable sort keys
// (part, domain, sequence) — never on mtime, hash order or file arrival order. Every number in
// SRS.md is generated from these files, so prose cannot drift from the register it describes.
//
// Identifier law: ZRS-<DOM>-<nnn>. Blocks are permanent and never move:
//   001-199 adopted   200 reserved and empty   201-999 authored
// so adding or deleting an authored row can never renumber an existing identifier. Overflow fails
// the build rather than renumbering. Namespaces: ZRN-<nnn> needs (001-199 estate programme,
// 200 reserved, 201-999 ecosystem-wide) · <master-id>.<k> sub-clauses · V-<master-id> verification.

const fs = require("fs");
const path = require("path");
// Deterministic ordering. A sort key in this file is the byte order of a committed artifact, and the
// stock string comparator consults the runtime's ICU collation: two environments could then build the
// same register into different bytes, and the drift gate would fire on the toolchain instead of the data.
// Code-unit comparison has no locale; the numeric variant replaces the collator's numeric option with an
// explicit digit-run walk.
const cmp = (a, b) => (String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0);
const RUNS = /(\d+)|(\D+)/g;
const cmpNum = (a, b) => {
  const x = String(a), y = String(b);
  const rx = x.match(RUNS) || [], ry = y.match(RUNS) || [];
  for (let i = 0; i < Math.max(rx.length, ry.length); i++) {
    const p = rx[i], q = ry[i];
    if (p === undefined) return -1;
    if (q === undefined) return 1;
    const bothNum = /^\d/.test(p) && /^\d/.test(q);
    const c = bothNum ? (Number(p) - Number(q) || p.length - q.length) : cmp(p, q);
    if (c) return c;
  }
  return cmp(x, y);
};
const CSV = require("./csv.js");

const ROOT = path.resolve(__dirname, "..");
const REG = path.join(ROOT, "registers");
const LANES = path.join(REG, "lanes");
// Fail closed on an argument this file does not implement. `includes("--verify")` read a typo
// (`--verfiy`) as "not verifying", which writes the artifacts while the caller believes it is only
// comparing them — the reverse of the safe direction for a generator that CI gates on.
const argv = process.argv.slice(2);
for (const a of argv) if (a !== "--verify") {
  console.error(`build.js: unknown argument '${a}'. Usage: node tools/build.js [--verify]`);
  process.exit(2);
}
const verify = argv.includes("--verify");

const MASTER_COLS = [
  "ID", "Domain", "Part", "Title", "Requirement", "Rationale", "Acceptance", "Verification_Method",
  "Gate", "Profile", "Owner", "Scope", "Applicability", "Claim_scope", "Needs", "Status", "Evidence",
  "Origin", "Basis", "Source_Anchor", "Anchor_grade", "Split_candidate", "Notes",
];

// Lane basis by file prefix: A<lane> = measured against the estate repositories,
// S<lane> = derived from the ecosystem study shipped under studies/.
const BASIS = (lane) => (/^A/.test(lane) ? "estate-census" : /^S/.test(lane) ? "sdv-study" : "unclassified");
// The profile vocabulary declares combinations as values ("P-INTEROP / P-BROKER"), so spacing is
// normalized at build time rather than left to each author: one spelling per declared value means a
// grep, an importer and the tally all agree about which profile a row carries.
const canonProf = (v) => String(v == null ? "" : v).replace(/\s*\/\s*/g, " / ").trim();

const readCsv = (dir, name) => CSV.read(path.join(dir, name)).records;
const lines = [];
const say = (m) => { lines.push(m); if (!verify) console.log(m); };

// ---------- inputs ----------
const domains = readCsv(REG, "domains.csv");
const PART = new Map(domains.map((d) => [d.Domain, Number(d.Part)]));
const ROLE = new Map(domains.map((d) => [d.Domain, String(d.Owning_Role || "").trim()]));
const parts = readCsv(REG, "parts.csv");            // part titles and the question each part answers
const vocab = readCsv(REG, "vocabulary.csv");
// A domain whose part is undeclared would render into a heading that does not exist, so the
// catalogue is cross-checked here rather than left for the reader to notice.
const PART_CODES = new Set(parts.map((x) => Number(x.Part)));
for (const d of domains) if (!PART_CODES.has(Number(d.Part))) throw new Error(`domains.csv: ${d.Domain} has Part ${d.Part}, which parts.csv does not declare`);
for (const x of parts) if (!domains.some((d) => Number(d.Part) === Number(x.Part))) throw new Error(`parts.csv: part ${x.Part} (${x.Title}) contains no domain — an empty part is an authoring error`);
const needs = readCsv(REG, "needs.csv");
const adopted = readCsv(REG, "adopted.csv");
const clausesIn = readCsv(REG, "clauses.csv");
const NEED_IDS = new Set(needs.map((n) => n.ID));

// ---------- the demand spine ----------
// `registers/needs-bindings.csv` completes the need column for rows whose source register or lane file
// states none. It is a register in its own right, and it is deliberately narrower than the row data:
// one row per requirement, the needs it serves, and the stakeholder condition that justifies it.
// A lane file or the carried register always wins, so a binding that duplicates a row which already
// names its own need is a stale row and fails the build rather than being silently ignored.
const bindings = readCsv(REG, "needs-bindings.csv");
const BIND = new Map();
for (const b of bindings) {
  const list = String(b.Needs || "").split(",").map((s) => s.trim()).filter(Boolean);
  const id = String(b.ID || "").trim();
  if (!/^ZRS-[A-Z]{2,4}-\d{3}$/.test(id)) throw new Error(`needs-bindings.csv: '${id}' is not a master identifier`);
  if (!list.length) throw new Error(`needs-bindings.csv: ${id} binds no need`);
  if (list.length > 3) throw new Error(`needs-bindings.csv: ${id} binds ${list.length} needs; the spine allows three`);
  for (const n of list) if (!NEED_IDS.has(n)) throw new Error(`needs-bindings.csv: ${id} names unknown need ${n}`);
  if (!String(b.Reason || "").trim()) throw new Error(`needs-bindings.csv: ${id} states no stakeholder condition`);
  if (BIND.has(id)) throw new Error(`needs-bindings.csv: ${id} is bound twice`);
  BIND.set(id, list);
}
const boundFromRegister = new Set();
function needsFor(id, own) {
  const list = String(own || "").split(",").map((s) => s.trim()).filter(Boolean);
  for (const n of list) if (!NEED_IDS.has(n)) throw new Error(`${id}: lane names unknown need ${n}`);
  if (list.length) return list.join(",");
  if (!BIND.has(id)) return "";
  boundFromRegister.add(id);
  return BIND.get(id).join(",");
}

const condSet = new Set(vocab.filter((v) => v.Set === "condition").map((v) => v.Value));

// ---------- authored rows ----------
const authored = [];
const malformed = [];
const laneDir = fs.existsSync(LANES) ? fs.readdirSync(LANES) : [];
const laneFiles = laneDir.filter((f) => f.endsWith(".jsonl")).sort();
// Refuse an unrecognised name outright. The A/S prefix is what assigns a row its Basis, so a scratch
// file left in this directory would otherwise be ingested and published as register evidence with an
// undeclared basis — and one filtered out by the `.jsonl` test would be invisible instead of refused.
for (const f of laneFiles) if (!/^[AS]\d+\.jsonl$/.test(f)) {
  console.error(`REFUSING to build — ${path.join(LANES, f)} is not a lane file. Names are A<number>.jsonl (rows measured against the estate repositories) or S<number>.jsonl (rows derived from the ecosystem study); the prefix sets each row's Basis.`);
  process.exit(2);
}
for (const f of laneDir) if (!f.endsWith(".jsonl")) {
  console.error(`REFUSING to build — ${path.join(LANES, f)} is not a lane file and is being ignored by the build. Anything authored belongs in an A<number>.jsonl or S<number>.jsonl lane; anything else does not belong in ${LANES}.`);
  process.exit(2);
}
for (const f of laneFiles) {
  const text = fs.readFileSync(path.join(LANES, f), "utf8");
  if (text.includes("\r\n")) throw new Error(`${f}: CRLF — lane files must use LF endings`);
  const lane = f.replace(/\.jsonl$/, "");
  const body = text.split("\n");
  if (body.length && body[body.length - 1] === "") body.pop();   // a text file ends with one LF
  body.forEach((l, i) => {
    if (!l.trim()) { malformed.push(`${f}:${i + 1} blank line inside the file`); return; }
    let o;
    try { o = JSON.parse(l); } catch (e) { malformed.push(`${f}:${i + 1} ${e.message}`); return; }
    const d = String(o.Domain || "").trim().toUpperCase();
    if (!PART.has(d)) { malformed.push(`${f}:${i + 1} unknown Domain '${d}'`); return; }
    for (const n of String(o.Needs || "").split(",").map((s) => s.trim()).filter(Boolean)) {
      if (!NEED_IDS.has(n)) malformed.push(`${f}:${i + 1} unknown Need '${n}'`);
    }
    o._lane = lane; o._seq = i + 1; o._domain = d;
    authored.push(o);
  });
}
if (malformed.length) {
  console.error("REFUSING to build — malformed lane rows:\n  " + malformed.slice(0, 12).join("\n  "));
  if (malformed.length > 12) console.error(`  ... ${malformed.length - 12} more`);
  process.exit(2);
}

// Deterministic order: part, domain, lane file, line-in-lane. Independent of readdir surprises.
authored.sort((a, b) =>
  (PART.get(a._domain) - PART.get(b._domain)) ||
  cmp(a._domain, b._domain) ||
  cmp(a._lane, b._lane) ||
  a._seq - b._seq);

// ---------- anchor grading ----------
// A graded anchor says how directly the citation supports the row; it is a statement about the
// citation, never about whether the obligation is true. Computed from the anchor text only, so the
// grade cannot depend on which repository happens to be checked out.
function anchorGrade(anchor) {
  const t = String(anchor || "");
  if (!t.trim()) return "none";
  if (/[\w.)\]/]:\d+(?:-\d+)?/.test(t)) return "measured";
  if (/[\w-]+\.(md|csv|json|jsonl|py|js|mjs|ts|txt|toml|yaml|yml)\b/.test(t)) return "cited";
  return "documentary";
}

// ---------- identifier allocation ----------
// An identifier is bound to a SENTENCE, not to a position in a file. registers/allocations.csv is the
// append-only ledger of that binding: `ID,Key`, where `Key` is `<lane>#<Title>`. A row already in the
// ledger keeps its number whatever else is added, removed or re-sorted; a row that is not in it takes
// the next free number above the high-water mark of its domain's authored block. Deleting a row leaves
// its line in the ledger, so the number is never reissued. Without this table the block law in the
// header is only true while nobody adds a lane file: positional numbering moves every later row in the
// domain when an earlier one appears.
//
// Renaming a Title re-keys the row, which retires its number and issues a new one. That is deliberate:
// it makes "same identifier, different sentence" impossible, and it is visible as a ledger line whose
// key no longer resolves (`allocations_tombstoned` in defect-metrics.csv).
const ALLOC_FILE = "allocations.csv";
const allocIn = fs.existsSync(path.join(REG, ALLOC_FILE)) ? readCsv(REG, ALLOC_FILE) : null;
const ALLOC = new Map();
const high = {};                              // domain -> highest number ever issued (seeded from `used` below)
const allocKeyOf = (o) => `${o._lane}#${String(o.Title || "").trim()}`;
const ID_SHAPE = /^ZRS-([A-Z]{2,4})-(\d{3})$/;
if (allocIn) {
  for (const a of allocIn) {
    const m = ID_SHAPE.exec(String(a.ID || ""));
    if (!m) throw new Error(`${ALLOC_FILE}: '${a.ID}' is not a master identifier`);
    if (!/^[A-Za-z0-9-]+#.+/.test(String(a.Key || ""))) throw new Error(`${ALLOC_FILE}: '${a.ID}' has no lane#Title key`);
    if (!PART.has(m[1])) throw new Error(`${ALLOC_FILE}: ${a.ID} names unknown domain ${m[1]}`);
    if (ALLOC.has(a.Key)) throw new Error(`${ALLOC_FILE}: key '${a.Key}' is allocated twice (${ALLOC.get(a.Key)} and ${a.ID})`);
    const num = Number(m[2]);
    if (num === 200) throw new Error(`${ALLOC_FILE}: ${a.ID} occupies the reserved separator 200`);
    // The ledger is the authored-block ledger (README: "Identifiers issued in the authored block";
    // defect-metrics: `identifiers spent in the authored block`), and it is what makes a retired number
    // unrecoverable. A carried-block number written here would be counted as authored spend and would
    // seed the domain high-water from the wrong population, so the block law is graded, not assumed.
    if (num < 201) throw new Error(`${ALLOC_FILE}: ${a.ID} is below the authored block 201-999 — carried identifiers 001-199 are not allocated here`);
    ALLOC.set(a.Key, a.ID);
    high[m[1]] = Math.max(high[m[1]] || 0, Number(m[2]));
  }
}
const newAllocations = [];
const used = {};
for (const r of adopted) {
  const n = Number((r.ID.match(/-(\d{3})$/) || [])[1]);
  if (!Number.isFinite(n)) throw new Error(`adopted.csv: malformed ID ${r.ID}`);
  used[r.Domain] = Math.max(used[r.Domain] || 0, n);
}
for (const d of Object.keys(used)) high[d] = Math.max(high[d] || 0, used[d]);

const built = adopted.map((r) => ({
  ID: r.ID, Domain: r.Domain, Part: PART.get(r.Domain), Title: r.Title, Requirement: r.Requirement,
  Rationale: r.Rationale, Acceptance: r.Acceptance, Verification_Method: r.Verification_Method,
  Gate: r.Gate, Profile: canonProf(r.Profile), Owner: r.Owner, Scope: r.Scope, Applicability: r.Applicability,
  Claim_scope: r.Claim_scope, Needs: needsFor(r.ID, r.Needs), Status: "DRAFT", Evidence: "NOT RUN",
  Origin: "ADOPTED", Basis: "estate-register",
  Source_Anchor: `annexes/lineage.csv#${r.Prior_ID}`, Anchor_grade: "register",
  Split_candidate: /^(yes|true)$/i.test(String(r.Split_candidate || "")) ? "yes" : "",
  Notes: r.Notes,
}));

const blocks = {};
const seenKeys = new Map();
const resolvedKeys = new Set();
for (const o of authored) {
  const d = o._domain;
  const key = allocKeyOf(o);
  if (seenKeys.has(key)) {
    throw new Error(`duplicate row identity '${key}' — ${seenKeys.get(key)} and line ${o._seq} of ${o._lane}.jsonl are the same Title twice; a Title must be unique inside its lane, because it is half of the identifier's key`);
  }
  seenKeys.set(key, `${o._lane}:${o._seq}`);
  let n;
  if (!allocIn) {
    n = (blocks[d] = Math.max(blocks[d] || 200, used[d] || 0) + 1);   // seeding: positional
  } else if (ALLOC.has(key)) {
    const id = ALLOC.get(key);
    const m = ID_SHAPE.exec(id);
    resolvedKeys.add(key);
    if (m[1] !== d) {
      throw new Error(`allocations.csv: '${key}' is allocated to ${id}, a ${m[1]} row, but its Domain field now says ${d}. An identifier never changes meaning: retire ${id} and let this row take a new number.`);
    }
    n = Number(m[2]);
  } else {
    n = (high[d] = Math.max(high[d] || 200, used[d] || 0) + 1);       // append above the high-water mark
  }
  if (n === 200) throw new Error(`domain ${d}: an authored row attempted to occupy the reserved separator 200`);
  if (n > 999) throw new Error(`domain ${d} overflowed the authored block (999)`);
  const anchor = String(o.Source_Anchor || "");
  const id = `ZRS-${d}-${String(n).padStart(3, "0")}`;
  newAllocations.push({ ID: id, Key: key });
  const nds = needsFor(id, o.Needs);
  built.push({
    ID: id, Domain: d, Part: PART.get(d), Title: o.Title,
    Requirement: o.Requirement, Rationale: o.Rationale, Acceptance: o.Acceptance,
    Verification_Method: o.Verification_Method, Gate: o.Gate, Profile: canonProf(o.Profile), Owner: o.Owner,
    Scope: o.Scope, Applicability: o.Applicability, Claim_scope: o.Claim_scope || "",
    Needs: nds,
    Status: "DRAFT", Evidence: "NOT RUN", Origin: "AUTHORED", Basis: BASIS(o._lane),
    Source_Anchor: anchor, Anchor_grade: anchorGrade(anchor),
    Split_candidate: /^(yes|true)$/i.test(String(o.Split_candidate || "")) ? "yes" : "",
    Notes: nds ? o.Notes || "" : [o.Notes, "need-unassigned"].filter(Boolean).join("; "),
  });
}
// A binding whose row already carries its own need, or whose row no longer exists, is a register that
// has fallen out of step with the data it completes. Failing here is what keeps the spine honest.
const staleBindings = [...BIND.keys()].filter((id) => !boundFromRegister.has(id));
if (staleBindings.length) {
  throw new Error(`needs-bindings.csv binds ${staleBindings.length} row(s) that already state their own need or no longer exist: ${staleBindings.slice(0, 6).join(" ")}`);
}
// A ledger line whose key no longer resolves is a tombstone: the number is spent. It is kept so no
// later row can take it, and counted so a rename cannot pass unnoticed as stability.
const tombstoned = allocIn ? allocIn.filter((a) => !resolvedKeys.has(a.Key)) : [];
// The ledger is the union of what was committed and what this run resolved or issued, so it only ever
// grows. A line whose row was retitled stays forever; the reissued row appears beside it.
const ledger = new Map();
if (allocIn) for (const a of allocIn) ledger.set(a.ID, { ID: a.ID, Key: a.Key });
for (const a of newAllocations) ledger.set(a.ID, a);
const ledgerRows = [...ledger.values()].sort((a, b) => cmpNum(a.ID, b.ID));

built.sort((a, b) => (a.Part - b.Part) || cmp(a.Domain, b.Domain)
  || Number(a.ID.match(/-(\d{3})$/)[1]) - Number(b.ID.match(/-(\d{3})$/)[1]));

// ---------- clauses ----------
const byId = new Map(built.map((r) => [r.ID, r]));
const clauseOut = [];
const clauseOrphans = [];
for (const c of clausesIn) {
  const p = byId.get((c.Master_Parent || "").trim());
  if (!p) { clauseOrphans.push(c.ID); continue; }
  clauseOut.push({
    ID: c.ID, Master_Parent: p.ID, Domain: p.Domain, Part: p.Part, Scope: c.Scope,
    Requirement: c.Requirement, Acceptance: c.Acceptance, Status: "DRAFT",
  });
}
clauseOut.sort((a, b) => cmpNum(a.ID, b.ID));

// ---------- verification spine ----------
const verification = built.map((r) => ({
  ID: `V-${r.ID}`, Requirement_ID: r.ID, Domain: r.Domain, Part: r.Part, Gate: r.Gate,
  Method: r.Verification_Method, Evidence: "NOT RUN", Status: "NOT RUN", Origin: r.Origin,
}));

// ---------- derived tables ----------
const tally = (key, subset = built) => {
  const m = new Map();
  for (const r of subset) m.set(r[key] || "(empty)", (m.get(r[key] || "(empty)") || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || cmp(a[0], b[0]));
};
// Tally the Profile value as written. The vocabulary declares combinations ("P-INTEROP / P-BROKER") as
// values in their own right, so splitting them here would generate tokens the vocabulary does not
// contain and the checker would (correctly) refuse the table.
const profileTokens = () => {
  const m = new Map();
  for (const r of built) { const p = String(r.Profile || "").trim(); if (p) m.set(p, (m.get(p) || 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || cmp(a[0], b[0]));
};
const idBlocks = () => domains.map((d) => {
  const ns = built.filter((r) => r.Domain === d.Domain)
    .map((r) => Number(r.ID.match(/-(\d{3})$/)[1])).sort((a, b) => a - b);
  // Named `carried`/`authored`: calling the second list `high` shadowed the module-level ledger map of
  // the same name, so the guard below read `high[d.Domain]` off an *array*, always got `undefined`, and
  // published the live maximum as the next free number — which would re-offer a retired row's number.
  const carried = ns.filter((n) => n <= 199), authored = ns.filter((n) => n >= 201);
  // The next free number is the high-water mark of the LEDGER, not of the live rows: a retired row has
  // spent its number, so `Next_free` must not offer it again.
  const last = Math.max(ns.length ? ns[ns.length - 1] : 0, high[d.Domain] || 0);
  return {
    Domain: d.Domain, Part: d.Part, Title: d.Title, Rows: ns.length,
    Adopted_rows: carried.length, Adopted_max: carried.length ? String(carried[carried.length - 1]).padStart(3, "0") : "-",
    Authored_rows: authored.length, Authored_min: authored.length ? String(authored[0]).padStart(3, "0") : "-",
    Authored_max: authored.length ? String(authored[authored.length - 1]).padStart(3, "0") : "-",
    Next_free: String(last + 1).padStart(3, "0"), Headroom: 999 - last,
    Separator_200_empty: ns.includes(200) ? "VIOLATION" : "ok",
  };
});
const needsCoverage = needs.map((n) => {
  const hits = built.filter((r) => String(r.Needs).split(",").map((s) => s.trim()).includes(n.ID));
  return {
    ID: n.ID, Need: n.Need, Rows: hits.length,
    Adopted: hits.filter((h) => h.Origin === "ADOPTED").length,
    Authored: hits.filter((h) => h.Origin === "AUTHORED").length,
    Gates: [...new Set(hits.map((h) => h.Gate))].sort().join(" "),
    Parts: [...new Set(hits.map((h) => h.Part))].sort((a, b) => a - b).join(" "),
  };
});
const GATE_COLS = tally("Gate").map((x) => x[0]);
const coverageMatrix = domains.map((d) => {
  const rs = built.filter((r) => r.Domain === d.Domain);
  const row = { Domain: d.Domain, Part: d.Part, Title: d.Title, Rows: rs.length };
  for (const g of GATE_COLS) row[g] = rs.filter((r) => r.Gate === g).length || 0;
  return row;
});

// ---------- study coverage ----------
// Proves the register actually consumed the shipped study: one row per dossier and per LANDSCAPE
// section, with the number of requirements citing it. tools/check.js turns a zero into an error.
const DOSSIER_DIR = path.join(ROOT, "studies", "sdv", "dossiers");
const LANDSCAPE = path.join(ROOT, "studies", "sdv", "LANDSCAPE.md");
const anchorsOf = built.map((r) => `${r.ID}\u0000${r.Source_Anchor}`);
function citesFile(rel, lineRe) {
  let n = 0;
  for (const a of anchorsOf) {
    const anchor = a.split("\u0000")[1];
    if (!anchor.includes(rel)) continue;
    if (lineRe && !lineRe.test(anchor)) continue;
    n++;
  }
  return n;
}
const studyCoverage = [];
if (fs.existsSync(DOSSIER_DIR)) {
  for (const f of fs.readdirSync(DOSSIER_DIR).filter((x) => /^D\d+.*\.md$/.test(x)).sort()) {
    const rel = `studies/sdv/dossiers/${f}`;
    const cited = citesFile(rel);
    const hits = [...new Set(built.filter((r) => String(r.Source_Anchor).includes(rel)).map((r) => r.Domain))].sort();
    // A row that cites a dossier must contribute a domain; if the projection is wrong the table is
    // still well-formed CSV, which is precisely how a generator once shipped six empty tally tables.
    if (cited && !hits.length) throw new Error(`study-coverage: ${f} has ${cited} citing rows but no domains — the projection is broken`);
    studyCoverage.push({ Object: f.replace(/\.md$/, ""), Kind: "dossier", Rows_citing: cited, Domains: hits.join(" ") });
  }
}
if (fs.existsSync(LANDSCAPE)) {
  // Split LANDSCAPE.md into heading spans so a line-ref resolves to the section it sits in.
  const text = fs.readFileSync(LANDSCAPE, "utf8").split("\n");
  const spans = [];
  text.forEach((l, i) => {
    const m = /^#{2,3} (.+)$/.exec(l);
    if (m) spans.push({ title: m[1], start: i + 1, end: Infinity });
    if (spans.length) spans[spans.length - 1].end = i + 1;
  });
  for (const s of spans) {
    if (!/^(L\d\d|##?\s*\d+\.|\d+\.)/.test(s.title) && !/^L\d\d/.test(s.title)) continue;
    const re = new RegExp(`LANDSCAPE\\.md:(\\d{1,4})`);
    let n = 0;
    for (const a of anchorsOf) {
      for (const mm of String(a.split("\u0000")[1]).matchAll(new RegExp(`studies/sdv/LANDSCAPE\\.md:(\\d+)`, "g"))) {
        const line = Number(mm[1]);
        if (line >= s.start && line <= s.end) { n++; break; }
      }
    }
    studyCoverage.push({ Object: `LANDSCAPE ${s.title}`, Kind: "study-section", Rows_citing: n, Domains: "" });
  }
}
studyCoverage.sort((a, b) => cmp(a.Kind, b.Kind) || cmp(a.Object, b.Object));

// Declared vocabulary gaps. A lane that needs a token the estate does not publish declares it inside
// Source_Anchor instead of using it as if it existed; the census is what an owner decision consumes.
const GAP_RE = /\b(profile-gap|vocabulary-gap):\s*([A-Za-z0-9_\/ .:-]+?)(?=\s+(?:[A-Z][a-z]+\s|$)|[,;]|$)/g;
const gapMap = new Map();
for (const r of built) {
  const a = String(r.Source_Anchor || "");
  if (!a.includes("gap:")) continue;
  for (const m of a.matchAll(GAP_RE)) {
    const key = `${m[1]}|${m[2].trim().replace(/\s+/g, " ")}`;
    if (!gapMap.has(key)) gapMap.set(key, { kind: m[1], token: m[2].trim().replace(/\s+/g, " "), rows: [], domains: new Set() });
    const g = gapMap.get(key);
    if (!g.rows.includes(r.ID)) g.rows.push(r.ID);
    g.domains.add(r.Domain);
  }
}
const vocabularyGaps = [...gapMap.values()].map((g) => ({
  Kind: g.kind, Token: g.token, Rows: g.rows.length, Domains: [...g.domains].sort().join(" "),
  Row_ids: g.rows.slice(0, 12).join(" ") + (g.rows.length > 12 ? " …" : ""),
})).sort((a, b) => b.Rows - a.Rows || cmp(a.Token, b.Token));

const domainPartSummary = domains.map((d) => {
  const rs = built.filter((r) => r.Domain === d.Domain);
  return {
    Domain: d.Domain, Part: d.Part, Title: d.Title, Owning_Role: d.Owning_Role, Rows: rs.length,
    Adopted: rs.filter((r) => r.Origin === "ADOPTED").length,
    Authored: rs.filter((r) => r.Origin === "AUTHORED").length,
    From_study: rs.filter((r) => r.Basis === "sdv-study").length,
    Measured: rs.filter((r) => r.Anchor_grade === "measured").length,
    Gates: [...new Set(rs.map((r) => r.Gate))].sort().join(" "),
  };
});

const lineage = adopted.map((r) => ({ ID: r.ID, Prior_ID: r.Prior_ID, Domain: r.Domain }));
lineage.sort((a, b) => cmpNum(a.ID, b.ID));

const defectList = [
  { Metric: "rows_total", Value: built.length, Meaning: "normative rows in the register" },
  { Metric: "rows_adopted", Value: built.filter((r) => r.Origin === "ADOPTED").length, Meaning: "rows carried in from the estate's controlled register" },
  { Metric: "rows_authored", Value: built.filter((r) => r.Origin === "AUTHORED").length, Meaning: "rows authored against measurement or the ecosystem study" },
  { Metric: "rows_from_estate_census", Value: built.filter((r) => r.Basis === "estate-census").length, Meaning: "authored rows closing gaps measured in the estate repositories" },
  { Metric: "rows_from_ecosystem_study", Value: built.filter((r) => r.Basis === "sdv-study").length, Meaning: "authored rows derived from the SDV ecosystem study" },
  { Metric: "domains_covered", Value: `${domains.filter((d) => built.some((r) => r.Domain === d.Domain)).length} of ${domains.length}`, Meaning: "domains with at least one row" },
  { Metric: "allocation_ledger_lines", Value: ledgerRows.length, Meaning: "identifiers spent in the authored block, including retired ones that may never be reissued" },
  { Metric: "allocations_tombstoned", Value: tombstoned.length, Meaning: "ledger lines whose row is gone or retitled; their identifiers are retired, not reused" },
  { Metric: "rows_owner_differs_from_domain_role", Value: built.filter((r) => r.Owner && ROLE.get(r.Domain) && r.Owner !== ROLE.get(r.Domain)).length, Meaning: "rows whose Owner is a deliberate cross-role assignment rather than the domain's owning role" },
  { Metric: "rows_claim_scope_absent", Value: built.filter((r) => !String(r.Claim_scope || "").trim()).length, Meaning: "rows that state no publication claim scope" },
  { Metric: "rows_multi_obligation", Value: built.filter((r) => /multi-obligation/.test(r.Notes)).length, Meaning: "rows carrying more than one modal verb" },
  { Metric: "rows_split_candidate", Value: built.filter((r) => r.Split_candidate === "yes").length, Meaning: "rows explicitly declared split candidates" },
  { Metric: "rows_applicability_out_of_grammar", Value: built.filter((r) => String(r.Applicability).split("/").length !== 2).length, Meaning: "rows whose Applicability is one token or prose rather than activation / qualifier" },
  { Metric: "rows_need_unassigned", Value: built.filter((r) => !r.Needs).length, Meaning: "rows not yet bound to a stakeholder need" },
  { Metric: "needs_with_zero_rows", Value: needsCoverage.filter((n) => !n.Rows).length, Meaning: "stakeholder needs no requirement currently serves" },
  { Metric: "clauses_without_parent", Value: clauseOrphans.length, Meaning: "sub-clauses whose parent row is absent" },
  { Metric: "rows_anchor_measured", Value: built.filter((r) => r.Anchor_grade === "measured").length, Meaning: "rows citing a file with a line reference" },
  { Metric: "rows_anchor_cited", Value: built.filter((r) => r.Anchor_grade === "cited").length, Meaning: "rows citing a file without a line reference" },
  { Metric: "rows_anchor_documentary", Value: built.filter((r) => r.Anchor_grade === "documentary").length, Meaning: "rows citing prose or a section only" },
  { Metric: "rows_anchor_register", Value: built.filter((r) => r.Anchor_grade === "register").length, Meaning: "rows whose anchor is the lineage register" },
  { Metric: "rows_without_rationale", Value: built.filter((r) => !String(r.Rationale || "").trim()).length, Meaning: "rows whose source register states no rationale; carried verbatim rather than back-filled" },
  { Metric: "profile_codes_used", Value: profileTokens().length, Meaning: "profile tokens appearing on at least one row" },
  { Metric: "profile_codes_declared", Value: vocab.filter((v) => v.Set === "profile").length, Meaning: "profile tokens declared in the vocabulary" },
  { Metric: "study_objects_uncited", Value: studyCoverage.filter((s) => !Number(s.Rows_citing)).length, Meaning: "study dossiers or study sections no requirement cites" },
  { Metric: "vocabulary_gap_tokens_declared", Value: vocabularyGaps.length, Meaning: "tokens authors declared instead of using as if published" },
  { Metric: "vocabulary_gap_rows", Value: vocabularyGaps.reduce((a, g) => a + Number(g.Rows), 0), Meaning: "rows awaiting a vocabulary amendment" },
];

// ---------- write ----------
const out = [];
let compared = 0;
const put = (file, header, recs) => {
  const target = path.join(REG, file);
  const cols = header;
  const render = (r) => cols.map((h) => {
    const v = r[h] == null ? "" : String(r[h]);
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  }).join(",");
  const want = [cols.join(",")].concat(recs.map(render)).join("\n") + "\n";
  if (verify) {
    const have = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    compared++;
    if (have !== want) {
      // A byte-count delta alone is not a diagnosis: two artifacts of equal length that differ in the
      // middle reported "0 bytes differ", which read as though nothing was wrong. Show where they split.
      let at = 0;
      if (have !== null) while (at < want.length && have[at] === want[at]) at++;
      const where = have === null
        ? "absent on disk"
        : `first difference at offset ${at}: on disk ${JSON.stringify(have.slice(at, at + 40))}, built ${JSON.stringify(want.slice(at, at + 40))}`;
      out.push(`DRIFT ${file} (${where})`);
    }
    return;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, want);
};
// CSV.write takes records keyed by column name, so a [value, count] tally must be projected first:
// writing the raw arrays yields well-formed but EMPTY tables, which is why check.js grades every
// generated table for vacuity and arithmetic agreement.
const putTally = (file, key, pairs) => put(file, [key, "Rows"], pairs.map(([value, Rows]) => ({ [key]: value, Rows: String(Rows) })));
const putAnnex = (file, header, recs) => put(path.join("..", "annexes", file), header, recs);

put("master.csv", MASTER_COLS, built);
put("allocations.csv", ["ID", "Key"], ledgerRows);
put("verification.csv", Object.keys(verification[0]), verification);
put("coverage-matrix.csv", ["Domain", "Part", "Title", "Rows", ...GATE_COLS], coverageMatrix);
put("id-blocks.csv", Object.keys(idBlocks()[0]), idBlocks());
put("needs-coverage.csv", Object.keys(needsCoverage[0]), needsCoverage);
put("defect-metrics.csv", ["Metric", "Value", "Meaning"], defectList);
putTally("tally-gate.csv", "Gate", tally("Gate"));
putTally("tally-owner.csv", "Owner", tally("Owner"));
putTally("tally-scope.csv", "Scope", tally("Scope"));
putTally("tally-method.csv", "Verification_Method", tally("Verification_Method"));
putTally("tally-origin.csv", "Origin", tally("Origin"));
putTally("tally-basis.csv", "Basis", tally("Basis"));
putTally("tally-anchor-grade.csv", "Anchor_grade", tally("Anchor_grade"));
putTally("tally-profile.csv", "Profile", profileTokens());
putTally("tally-part.csv", "Part", tally("Part"));
putAnnex("domain-part-summary.csv", Object.keys(domainPartSummary[0]), domainPartSummary);
putAnnex("lineage.csv", ["ID", "Prior_ID", "Domain"], lineage);
putAnnex("study-coverage.csv", Object.keys(studyCoverage[0] || { Object: "", Kind: "", Rows_citing: "", Domains: "" }), studyCoverage);
putAnnex("vocabulary-gaps.csv", ["Kind", "Token", "Rows", "Domains", "Row_ids"], vocabularyGaps);

// ---------- Genesis release baseline (derived; registers/genesis-*.csv) ----------
// The Genesis classification is a projection of the register through a declared rule ladder, never a second
// list of rows somebody typed. Two properties are load-bearing here and both are mechanical:
//   1. every row receives EXACTLY ONE class — the ladder is ordered and total, so the last rule is a
//      fallback and no rule may fire twice;
//   2. the class of a row is reproducible from committed data alone. The rule that fired and the signal it
//      matched are recorded per row, so a reviewer can dispute one rule instead of re-reading 1,183 rows.
// Nothing in this block may depend on the estate checkouts: build.js output is byte-gated by --verify, and a
// verdict that changed with the workspace would make the gate measure the machine. Reference resolution
// therefore lives in check.js and tests/, which report an absent estate as a gap rather than as a defect.
const GEN_READ = (f) => {
  const p = path.join(REG, f);
  if (!fs.existsSync(p)) throw new Error(`genesis input absent: registers/${f}`);
  return CSV.read(p).records;
};
const GEN_CLASSES = [
  "genesis-mandatory", "genesis-optional", "subsequent-product-release", "experimental-research",
  "hardware-dependent", "external-qualification-dependent", "not-applicable-to-initial-supported-release",
];
const genRules = GEN_READ("genesis-rules.csv");
const genSel = GEN_READ("genesis-selections.csv");
const genSrc = GEN_READ("genesis-sources.csv");
const selById = new Map(genSel.map((s) => [s.ID, s]));
const srcByKey = new Map(genSrc.map((s) => [s.Key, s]));
const genTokens = (r) => String(r.Applicability || "").split(" / ").map((t) => t.trim()).filter(Boolean);
// Predicate names are enumerated; an unrecognised name in registers/genesis-rules.csv fails the build rather
// than classifying nothing, which would silently send every row to the fallback bucket.
const GEN_PRED = {
  "predicate-explicit-selection": (r, _v, ctx) => (ctx.sel.has(r.ID) ? "selection " + ctx.sel.get(r.ID).Genesis_Class : ""),
  "predicate-scope-in": (r, v) => (v.includes(r.Scope) ? "Scope=" + r.Scope : ""),
  "predicate-gate-in": (r, v) => (v.includes(r.Gate) ? "Gate=" + r.Gate : ""),
  "predicate-claim-in": (r, v) => (v.includes(r.Claim_scope) ? "Claim_scope=" + r.Claim_scope : ""),
  "predicate-part-in": (r, v) => (v.includes(r.Part) ? "Part=" + r.Part : ""),
  "predicate-method-contains": (r, v) => (v.filter((t) => String(r.Verification_Method || "").includes(t))[0] || ""),
  "predicate-applicability-token": (r, v) => (genTokens(r).filter((t) => v.includes(t)).join("+")),
  "predicate-conjunction": (r) => (r.Scope === "P" && (r.Gate === "G0" || r.Gate === "G1") && r.Claim_scope === "Core configuration"
    ? `Scope=P + Gate=${r.Gate} + Claim_scope=Core configuration` : ""),
  "predicate-default": () => "fallback",
};
// Prose signals for an external actor. Deliberately NOT a classification input: the class ladder reads only
// structured columns, and a phrase such as "independently revised engineering inputs" would otherwise put a
// row into the qualification bucket by accident. Rows carrying the signal are counted and listed as review
// candidates, which is where the disagreement between the columns and the prose becomes visible.
const GEN_EXT_TEXT = /\b(third[- ]party|certification|certified|homologation|regulator|regulatory|assessor|assessor-approved|licensed standard|external partner|authority)\b/i;
const classify = (r) => {
  const tokens = genTokens(r);
  const ext = GEN_EXT_TEXT.test([r.Requirement, r.Acceptance, r.Rationale, r.Notes].join(" "));
  const base = { External_Signal: ext ? "yes" : "no", Applicability_Tokens: String(r.Applicability || "") };
  for (const rule of [...genRules].sort((a, b) => Number(a.Order) - Number(b.Order))) {
    const fn = GEN_PRED[rule.Predicate];
    if (!fn) throw new Error(`genesis rule ${rule.Rule_ID}: unknown predicate '${rule.Predicate}'`);
    const values = String(rule.Values || "").split(";").map((s) => s.trim()).filter(Boolean);
    const matched = fn(r, rule.Predicate === "predicate-applicability-token" ? values.filter((v) => tokens.includes(v)) : values, { sel: selById });
    if (!matched) continue;
    const cls = rule.Genesis_Class === "explicit-selection" ? (selById.get(r.ID) || {}).Genesis_Class : rule.Genesis_Class;
    if (!GEN_CLASSES.includes(cls)) throw new Error(`${r.ID}: rule ${rule.Rule_ID} produced class '${cls}', outside the controlled set`);
    const s = selById.get(r.ID);
    return { ...base, Genesis_Class: cls, Rule_ID: rule.Rule_ID, Rule_Order: rule.Order, Matched_Signal: matched,
      Class_Source: s ? "selection register" : "rule ladder", Decision_Status: s ? s.Decision_Status : "DERIVED_UNREVIEWED" };
  }
  throw new Error(`${r.ID}: the rule ladder classified no row — it is not total`);
};
// An implementation reference is only worth recording if the row itself names it. Two real sources exist: the
// row's own Source_Anchor when it carries an estate repository prefix, and a source key on a selection row.
const ESTATE_REPOS = ["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github", "zarc-master-srs"];
const anchorRef = (r) => {
  const a = String(r.Source_Anchor || "");
  const hit = ESTATE_REPOS.find((p) => a.startsWith(p + "/") || a.startsWith("./" + p + "/"));
  if (!hit) return { repo: "", path: "", kind: a.startsWith("annexes/") || a.startsWith("registers/") ? "in-repo" : a ? "other" : "none" };
  const bare = a.replace(/^\.\//, "");
  return { repo: hit, path: bare.slice(hit.length + 1).split("#")[0], kind: "estate-anchor" };
};
const releaseScoped = new Set(["genesis-mandatory", "genesis-optional"]);
const classified = built.map((r) => ({ row: r, ...classify(r) }));

// maturity: the highest level whose predicate is mechanically true. M4..M6 are gated on recorded evidence and
// approval, which this register does not contain for any row, so the scale states its ceiling rather than
// inventing a level a row cannot reach.
const maturityOf = (r, c) => {
  const sel = selById.get(r.ID);
  const ref = anchorRef(r);
  const s = {
    M0: true,
    M1: !!(String(r.Requirement).trim() && String(r.Acceptance).trim()),
    M2: !!(c.Genesis_Class && (sel || {}).Responsible_Repository && String(r.Part) && String(r.Domain)),
    M3: !!((sel && String(sel.Source_Keys || "").trim()) || ref.kind === "estate-anchor"),
    M4: r.Evidence !== "NOT RUN",
    M5: r.Evidence !== "NOT RUN" && String(r.Evidence || "").trim() !== "",
    M6: r.Status !== "DRAFT",
  };
  let level = "M0";
  for (const k of ["M1", "M2", "M3", "M4", "M5", "M6"]) if (s[k]) level = k;
  const ceiling = s.M4 ? "" : "M3 — registers/verification.csv holds Evidence=NOT RUN for every row, so no row reaches M4 (verified) from this register alone";
  return { level, ceiling, flags: s };
};
const depIds = (r) => String(r.Needs || "").split(",").map((x) => x.trim()).filter(Boolean).join(";");
const needTitles = new Map((CSV.read(path.join(REG, "needs.csv")).records).map((n) => [n.ID, n.Need]));

// 1. the classification itself: one row per register row, with the rule that produced the class
const classification = classified.map(({ row: r, ...c }) => {
  const sel = selById.get(r.ID);
  const ref = anchorRef(r);
  return {
    ID: r.ID, Domain: r.Domain, Part: r.Part, Genesis_Class: c.Genesis_Class, Rule_ID: c.Rule_ID,
    Rule_Order: c.Rule_Order, Matched_Signal: c.Matched_Signal, Class_Source: c.Class_Source,
    Decision_Status: c.Decision_Status, Release_Scoped: releaseScoped.has(c.Genesis_Class) ? "yes" : "no",
    Origin: r.Origin, Status: r.Status, Evidence: r.Evidence, Gate: r.Gate, Scope: r.Scope,
    Claim_scope: r.Claim_scope, Basis: r.Basis, Anchor_grade: r.Anchor_grade,
    Anchor_Repository: ref.repo || "none", Anchor_Kind: ref.kind,
    External_Text_Signal: c.External_Signal, Responsible_Repository: (sel || {}).Responsible_Repository || "UNASSIGNED",
    Source_Keys: (sel || {}).Source_Keys || "", README_Label: (sel || {}).README_Label || "",
  };
});
put("genesis-classification.csv", Object.keys(classification[0]), classification);

// 2. Genesis applicability matrix: class x register counts, and the same class crossed with each part
const classRows = (cls) => classified.filter((c) => c.Genesis_Class === cls);
const applicabilityMatrix = GEN_CLASSES.map((cls) => {
  const rs = classRows(cls);
  return {
    Genesis_Class: cls, Rows: String(rs.length),
    Percent_of_register: (rs.length ? Math.round((rs.length / classified.length) * 1000) / 10 : 0).toFixed(1),
    Domains: String(new Set(rs.map((c) => c.row.Domain)).size), Parts: String(new Set(rs.map((c) => c.row.Part)).size),
    Adopted_rows: String(rs.filter((c) => c.row.Origin === "ADOPTED").length),
    Authored_rows: String(rs.filter((c) => c.row.Origin === "AUTHORED").length),
    Rows_with_external_text_signal: String(rs.filter((c) => c.External_Signal === "yes").length),
    Decision: rs.length && rs.every((c) => c.Class_Source === "selection register") ? "selection register" : "mixed",
  };
});
put("genesis-applicability-matrix.csv", Object.keys(applicabilityMatrix[0]), applicabilityMatrix);
const applicabilityByPart = [];
for (const p of [...new Set(built.map((r) => Number(r.Part)))].sort((a, b) => a - b)) {
  const row = { Part: String(p) };
  for (const cls of GEN_CLASSES) row[cls] = String(classified.filter((c) => Number(c.row.Part) === p && c.Genesis_Class === cls).length);
  row.Total = String(classified.filter((c) => Number(c.row.Part) === p).length);
  applicabilityByPart.push(row);
}
put("genesis-applicability-by-part.csv", Object.keys(applicabilityByPart[0]), applicabilityByPart);

// 3. requirement allocation matrix — every release-scoped row, with what is actually recorded for it
const allocationMatrix = classified.filter((c) => releaseScoped.has(c.Genesis_Class)).map(({ row: r, ...c }) => {
  const sel = selById.get(r.ID);
  const ref = anchorRef(r);
  const keys = String((sel || {}).Source_Keys || "").split(",").map((k) => k.trim()).filter(Boolean);
  const pinned = keys.map((k) => srcByKey.get(k)).filter(Boolean);
  const repos = (sel || {}).Responsible_Repository || "UNASSIGNED";
  return {
    ID: r.ID, Genesis_Class: c.Genesis_Class, Responsible_Repository: repos,
    Proposed_Repository: repos !== "UNASSIGNED" ? "recorded" : ref.repo || "UNRESOLVED",
    Architecture_Part: r.Part, Architecture_Domain: r.Domain, Domain_Title: (domains.find((d) => d.Domain === r.Domain) || {}).Title || "",
    Architecture_Allocation_Basis: "registers/master.csv Part+Domain columns",
    Responsible_Component: pinned.length ? [...new Set(pinned.map((s) => s.Path.split("/").slice(0, 2).join("/")))].join(";") : "UNASSIGNED",
    Implementation_Reference: pinned.length ? [...new Set(pinned.map((s) => `${s.Repository}@${s.Revision.slice(0, 12)}:${s.Path}`))].join(" · ")
      : ref.kind === "estate-anchor" ? `${ref.repo}:${ref.path}` : "NONE RECORDED",
    Reference_Source_Keys: keys.join(";") || "none",
    Verification_Method: r.Verification_Method, Verification_Record: `V-${r.ID}`,
    Open_Dependencies: depIds(r) || "none",
  };
}).sort((a, b) => cmpNum(a.ID, b.ID));
put("genesis-allocation-matrix.csv", Object.keys(allocationMatrix[0]), allocationMatrix);

// 4. requirements traceability matrix — source -> requirement -> acceptance -> verification -> evidence
const traceability = classified.filter((c) => releaseScoped.has(c.Genesis_Class)).map(({ row: r, ...c }) => {
  const sel = selById.get(r.ID);
  const ref = anchorRef(r);
  const m = maturityOf(r, c);
  const needIds = depIds(r).split(";").filter(Boolean);
  return {
    ID: r.ID, Permanent_ID: r.ID, Genesis_Class: c.Genesis_Class, Classification_Rule: c.Rule_ID,
    Decision_Status: c.Decision_Status,
    Source_Register: r.Basis === "estate-register" ? "ZARC/docs/requirements (carried)" : r.Basis === "estate-census" ? "census/ measurement passes" : "studies/sdv ecosystem study",
    Source_Anchor: r.Source_Anchor, Anchor_Grade: r.Anchor_grade, Anchor_Kind: ref.kind,
    Source_Keys: (sel || {}).Source_Keys || "",
    Rationale_State: String(r.Rationale || "").trim() ? "stated in register" : "absent in source register — carried verbatim, not back-filled",
    Requirement_Text_State: String(r.Requirement || "").includes("shall") ? "normative shall" : "no shall — flagged",
    Acceptance_Criterion: String(r.Acceptance || "").trim() ? "present in registers/master.csv" : "ABSENT",
    Verification_Method: r.Verification_Method, Verification_Reference: `V-${r.ID}`,
    Verification_Record_Status: (verification.find((v) => v.Requirement_ID === r.ID) || {}).Status || "missing",
    Evidence_Disposition: r.Evidence, Maturity: m.level, Maturity_Ceiling: m.ceiling,
    M0_identified: m.flags.M0 ? "yes" : "no", M1_specified: m.flags.M1 ? "yes" : "no", M2_allocated: m.flags.M2 ? "yes" : "no",
    M3_referenced: m.flags.M3 ? "yes" : "no", M4_verified: m.flags.M4 ? "yes" : "no", M5_evidenced: m.flags.M5 ? "yes" : "no",
    M6_accepted: m.flags.M6 ? "yes" : "no",
    Stakeholder_Needs: needIds.map((n) => `${n} (${needTitles.get(n) || "unknown need"})`).join(" · "),
    Open_Dependencies: depIds(r) || "none",
  };
}).sort((a, b) => cmpNum(a.ID, b.ID));
put("genesis-traceability.csv", Object.keys(traceability[0]), traceability);

// 5. verification applicability register — which verification methods a Genesis host can actually discharge
const HOSTABLE = { Review: "yes", Analysis: "yes", Test: "yes", Inspection: "yes", Simulation: "conditional", HIL: "no" };
const verificationApplicability = [];
for (const cls of GEN_CLASSES) {
  const t = {};
  for (const c of classRows(cls)) t[c.row.Verification_Method] = (t[c.row.Verification_Method] || 0) + 1;
  for (const method of Object.keys(t).sort(cmp)) {
    const parts = method.split(/ and |, /).map((s) => s.trim());
    const verdicts = parts.map((p) => HOSTABLE[p] === undefined ? "unknown-atom" : HOSTABLE[p]);
    verificationApplicability.push({
      Genesis_Class: cls, Verification_Method: method, Rows: String(t[method]),
      Dischargeable_On_Genesis_Host: verdicts.includes("no") ? "no" : verdicts.includes("conditional") ? "conditional" : verdicts.includes("unknown-atom") ? "unknown" : "yes",
      Limiting_Atomic_Method: verdicts.includes("no") ? "HIL" : verdicts.includes("unknown-atom") ? parts.find((p, i) => verdicts[i] === "unknown-atom") || "" : "",
      Note: cls === "hardware-dependent" ? "class is outside a software-only release regardless of method" : "",
    });
  }
}
put("genesis-verification-applicability.csv", Object.keys(verificationApplicability[0]), verificationApplicability);

// 6. future-development requirements register — everything not taken into Genesis, with its route back
const futureDevelopment = classified.filter((c) => !releaseScoped.has(c.Genesis_Class)).map(({ row: r, ...c }) => ({
  ID: r.ID, Genesis_Class: c.Genesis_Class, Rule_ID: c.Rule_ID, Matched_Signal: c.Matched_Signal,
  Domain: r.Domain, Part: r.Part, Gate: r.Gate, Scope: r.Scope, Origin: r.Origin,
  Reentry_Condition: c.Genesis_Class === "hardware-dependent" ? "a physical target and an instrumented fixture are allocated and the row's method can run against it"
    : c.Genesis_Class === "external-qualification-dependent" ? "an external actor's evidence, authorization or pilot agreement exists and is recorded"
    : c.Genesis_Class === "experimental-research" ? "the capability is allocated to a product configuration rather than studied"
    : c.Genesis_Class === "not-applicable-to-initial-supported-release" ? "the row's portfolio or commercial scope becomes a release obligation, or the capability is allocated"
    : "a later product release takes the obligation; the Genesis class ladder then re-grades it",
  Status: r.Status, Evidence: r.Evidence, External_Text_Signal: c.External_Signal,
})).sort((a, b) => cmpNum(a.ID, b.ID));
put("genesis-future-development.csv", Object.keys(futureDevelopment[0]), futureDevelopment);

// 7. open-decision register — the questions this lane can settle by rule and the ones it cannot
const needsReleaseRepo = allocationMatrix.filter((a) => a.Responsible_Repository === "UNASSIGNED").length;
const needsComponent = allocationMatrix.filter((a) => a.Responsible_Component === "UNASSIGNED").length;
const noImplRef = allocationMatrix.filter((a) => a.Implementation_Reference === "NONE RECORDED").length;
const extSignalRows = classified.filter((c) => c.External_Signal === "yes").length;
const extSignalRelease = classified.filter((c) => releaseScoped.has(c.Genesis_Class) && c.External_Signal === "yes").map((c) => c.row.ID);
const openDecisions = [
  { Decision_ID: "GD-01", Question: "Does the Genesis review slice (83 rows) become the approved scope, or is it superseded by owner review?", Blocks: String(classified.filter((c) => c.Class_Source === "selection register").length), Owner_Role: "Program Owner", Status: "OPEN", Evidence_Needed: "an accountable approval against a named register revision; none exists in this repository" },
  { Decision_ID: "GD-02", Question: "Which repository is responsible for each rule-derived release-scoped row?", Blocks: String(needsReleaseRepo), Owner_Role: "Program Owner", Status: "OPEN", Evidence_Needed: "a recorded allocation; this lane records the anchor repository as a proposal only" },
  { Decision_ID: "GD-03", Question: "Which component within the responsible repository carries each release-scoped row?", Blocks: String(needsComponent), Owner_Role: "Platform Owner", Status: "OPEN", Evidence_Needed: "a component register; registers/allocations.csv is an identifier ledger and holds no component column" },
  { Decision_ID: "GD-04", Question: "Which release-scoped rows still lack any implementation reference into an estate repository?", Blocks: String(noImplRef), Owner_Role: "Verification Owner", Status: "OPEN", Evidence_Needed: "a reference verified to resolve at a pinned revision, or an explicit statement that none exists" },
  { Decision_ID: "GD-05", Question: "Rows whose prose names an external actor while their structured columns do not: are they qualification-dependent?", Blocks: String(extSignalRelease.length), Owner_Role: "Quality Owner", Status: "OPEN", Evidence_Needed: "row-by-row review; the class ladder deliberately reads columns, not prose" },
  { Decision_ID: "GD-06", Question: "Is the M0-M6 scale defined anywhere the estate publishes it?", Blocks: String(classified.length), Owner_Role: "Quality Owner", Status: "OPEN", Evidence_Needed: "the pinned coordination record states maturity_target M4 and maturity_achieved NOT_ASSESSED but publishes no scale; this register defines one and marks it as this lane's reading" },
  { Decision_ID: "GD-07", Question: "Who approves the Genesis baseline, and against which register revision?", Blocks: String(classified.length), Owner_Role: "Program Owner", Status: "OPEN", Evidence_Needed: "an approval process that does not exist yet in this repository; every row stays DRAFT until it does" },
  { Decision_ID: "GD-08", Question: "Does the master SRS supersede the estate's own controlled requirements register?", Blocks: "382", Owner_Role: "Program Owner", Status: "OPEN", Evidence_Needed: "the carried rows remain the estate's text; the estate register's approval state is PENDING at its own revision, so neither document is approved and no supersession is recorded here" },
];
put("genesis-open-decisions.csv", Object.keys(openDecisions[0]), openDecisions);

// 8. Genesis metrics, in the shape defect-metrics.csv already uses
const genMetric = (Metric, Value, Meaning) => ({ Metric, Value: String(Value), Meaning });
const genesisMetrics = [
  genMetric("rows_total", classified.length, "register rows the Genesis ladder graded"),
  genMetric("rows_exactly_one_class", classified.length, "rows carrying exactly one Genesis class"),
  genMetric("genesis_mandatory", classRows("genesis-mandatory").length, "rows proposed as mandatory for the Genesis release baseline"),
  genMetric("genesis_optional", classRows("genesis-optional").length, "rows proposed as optional for Genesis"),
  genMetric("release_scoped", classified.filter((c) => releaseScoped.has(c.Genesis_Class)).length, "rows the allocation and traceability matrices cover"),
  genMetric("subsequent_product_release", classRows("subsequent-product-release").length, "product objectives Genesis does not take on"),
  genMetric("experimental_research", classRows("experimental-research").length, "research-scope rows kept as objectives rather than release obligations"),
  genMetric("hardware_dependent", classRows("hardware-dependent").length, "rows that a software-only virtual configuration cannot discharge"),
  genMetric("external_qualification_dependent", classRows("external-qualification-dependent").length, "rows gated on an act by a party outside this organization"),
  genMetric("not_applicable_initial_release", classRows("not-applicable-to-initial-supported-release").length, "portfolio and commercial-envelope rows that make no release claim"),
  genMetric("selection_register_rows", selById.size, "rows whose class came from registers/genesis-selections.csv"),
  genMetric("rule_ladder_rows", classified.length - selById.size, "rows whose class was derived by rule and is unreviewed"),
  genMetric("external_text_signal_rows", extSignalRows, "rows whose prose names an external actor while the ladder reads only columns"),
  genMetric("approved_classes", 0, "classifications carrying an accountable approval — none, because no approval process exists in this repository"),
  genMetric("rows_maturity_m4_or_above", classified.filter((c) => maturityOf(c.row, c).flags.M4).length, "rows with recorded verification evidence in this register"),
  genMetric("rows_maturity_m3", classified.filter((c) => maturityOf(c.row, c).level === "M3").length, "rows with a recorded reference but no evidence"),
  genMetric("genesis_sources_declared", genSrc.length, "pinned estate sources recorded in registers/genesis-sources.csv"),
  genMetric("genesis_rules_declared", genRules.length, "rules in the Genesis ladder, last one total"),
];
put("genesis-metrics.csv", ["Metric", "Value", "Meaning"], genesisMetrics);
// A class-by-class ledger a reviewer can mark up without touching the ladder.
const genTally = (k) => GEN_CLASSES.map((cls) => ({ Genesis_Class: cls, Rows: String(classRows(cls).length) }));
put("tally-genesis-class.csv", ["Genesis_Class", "Rows"], genTally());

if (verify) {
  if (out.length) { console.error("DRIFT — committed artifacts are not the byte output of the inputs:\n  " + out.join("\n  ")); process.exit(3); }
  console.log(`no drift: ${built.length} rows, ${compared} generated files byte-identical to their inputs`);
  process.exit(0);
}
say(`built ${built.length} rows (${built.filter((r) => r.Origin === "ADOPTED").length} adopted, ${built.filter((r) => r.Origin === "AUTHORED").length} authored) across ${domains.length} domains`);
say(`basis: ${built.filter((r) => r.Basis === "estate-register").length} estate-register · ${built.filter((r) => r.Basis === "estate-census").length} estate-census · ${built.filter((r) => r.Basis === "sdv-study").length} sdv-study`);
say(`anchors: ${built.filter((r) => r.Anchor_grade === "measured").length} measured · ${built.filter((r) => r.Anchor_grade === "cited").length} cited · ${built.filter((r) => r.Anchor_grade === "documentary").length} documentary · ${built.filter((r) => r.Anchor_grade === "register").length} register`);
say(`needs: ${needs.length} declared, ${needsCoverage.filter((n) => n.Rows).length} served, ${needsCoverage.filter((n) => !n.Rows).length} with no row`);
say(`study coverage: ${studyCoverage.filter((s) => s.Kind === "dossier" && Number(s.Rows_citing)).length} dossiers cited of ${studyCoverage.filter((s) => s.Kind === "dossier").length}`);
say(`clauses: ${clauseOut.length} attached, ${clauseOrphans.length} orphans · verification spine: ${verification.length} records`);
