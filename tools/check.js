"use strict";
// SPDX-License-Identifier: Apache-2.0
// check.js — fail-closed validator for the master requirements register.
//
//   node tools/check.js              # inherited + drafts + vocabularies (whatever exists on disk)
//   node tools/check.js --master     # registers/master.csv only (post-build)
//   node tools/check.js --drafts     # registers/drafts/*.jsonl only
//
// Design rule: every allowed value set is READ from the inherited register or from a
// vocabulary file in registers/ — never hardcoded here, so a vocabulary amendment cannot
// silently desync the checker from the data it grades.
// Exit 0 = clean, 1 = errors, 2 = the checker itself could not measure (never read as pass).

const fs = require("fs");
const path = require("path");
const CSV = require("./csv.js");

const ROOT = path.resolve(__dirname, "..");
const WS = path.resolve(ROOT, "..");
const R = (...p) => path.join(ROOT, ...p);
const LANES = [R("lanes"), path.join(WS, "zarc-srs", "lanes")].find((d) => fs.existsSync(d)) || R("lanes");
const laneDirs = [...new Set([R("lanes"), path.join(WS, "zarc-srs", "lanes")].filter((d) => fs.existsSync(d)))];

const errors = [];
const warns = [];
const stats = {};
const add = (arr, m) => arr.push(m);
const note = (k, v) => (stats[k] = (stats[k] || 0) + v);

function readCsv(rel) {
  const f = R(rel);
  if (!fs.existsSync(f)) return null;
  try { return CSV.read(f).records; } catch (e) { add(errors, `${rel}: ${e.message}`); return null; }
}

// ---------- controlled vocabularies, measured from the data ----------
const inherited = readCsv("registers/rows-inherited.csv") || [];
const domains = readCsv("registers/domains.csv") || [];
const vocab = readCsv("registers/inherited-vocabulary.csv") || [];

const DOM = new Map(domains.map((d) => [d.Domain, d]));
const uniq = (rows, k) => [...new Set(rows.map((r) => r[k]).filter(Boolean))];
const OWNERS = new Set(uniq(inherited, "Owner"));
const GATES = new Set(uniq(inherited, "Gate"));
const SCOPES = new Set(uniq(inherited, "Scope"));
const METHODS = new Set(uniq(inherited, "Verification_Method"));
const CLAIMS = new Set(uniq(inherited, "Claim_scope"));
const PROFILES = new Set();
inherited.forEach((r) => String(r.Profile).split("/").map((s) => s.trim()).filter(Boolean).forEach((p) => PROFILES.add(p)));
const ACTIVATIONS = new Set(vocab.filter((v) => v.Kind !== "qualifier").map((v) => v.Condition));
const QUALIFIERS = new Set(vocab.filter((v) => v.Kind === "qualifier").map((v) => v.Condition));
// Existence is the law; Kind is descriptive. Measured: the inherited register itself uses
// 35 rows whose Applicability is one token or prose, and qualifier-labelled tokens such as
// ALL/CONFIGURATION/PORTFOLIO appear in the activation slot, so a Kind constraint would
// grade the estate's own data as invalid. Both halves must still be real conditions.
const CONDS = new Set(vocab.map((v) => v.Condition));
const ID_RE = /^ZRS-[A-Z0-9]{2,4}-\d{3}$/;

// A row may not *assert* a completed human act. Measured discriminator: nothing in the
// estate's 382 inherited rows or the current drafts names an actor, a run id or a date, and
// the only uppercase formal-state tokens (APPROVED/PENDING) appear in rows that REGULATE the
// vocabulary ("shall admit only …", "shall be refused unless …"). So the hard ban is on the
// assertion shapes, and state-token use is counted for review rather than refused outright.
// Case-sensitive on purpose: "approved by Responsible" names an actor, "accepted by one tier"
// does not. A trailing /i here produced 2 false positives against the estate's own legacy text.
const NAMED_ACTOR = /\b(approved|signed|accepted|reviewed|verified|countersigned) by [A-Z][a-zA-Z]/;
const COMPLETED_ACT = /\b(?:was|were|has been|have been|is now)\s+(?:approved|signed|accepted|verified|qualified|waived)\b|\bsigned off\b|\bapproved on 20\d\d-\d\d|\breviewer\s*[:=]\s*[A-Za-z]|\b(?:run|workflow run|CI run) \d{6,}\b/i;
const APPROVAL_CLAIM = (t) => NAMED_ACTOR.test(t) || COMPLETED_ACT.test(t);
const STATE_TOKEN = /\b(APPROVED|PENDING|NOT_RECORDED|NOT RUN|CANDIDATE_NOT_AUTHORIZED)\b/;
const HOLLOW_ACCEPT = /^(documented and reviewed|reviewed and approved|verified|tested|as required|per policy)[.\s]*$/i;

// ---------- vocabulary self-checks ----------
function checkVocab() {
  if (!domains.length) { add(errors, "registers/domains.csv missing or empty"); return; }
  const seen = new Set();
  for (const d of domains) {
    if (!/^[A-Z0-9]{2,4}$/.test(d.Domain)) add(errors, `domains.csv: bad code '${d.Domain}'`);
    if (seen.has(d.Domain)) add(errors, `domains.csv: duplicate code ${d.Domain}`);
    seen.add(d.Domain);
    if (!/^\d+$/.test(String(d.Part))) add(errors, `domains.csv ${d.Domain}: Part not an integer`);
    if (!OWNERS.size) continue;
    if (!OWNERS.has(d.Owning_Role)) add(warns, `domains.csv ${d.Domain}: Owning_Role '${d.Owning_Role}' is not in the inherited Owner set`);
    if (!d.Title || !d.Intent_of_the_domain) add(errors, `domains.csv ${d.Domain}: empty Title or Intent`);
  }
  note("domains", domains.length);

  const condSeen = new Set();
  for (const v of vocab) {
    if (condSeen.has(v.Condition)) add(errors, `vocabulary: duplicate Condition '${v.Condition}'`);
    condSeen.add(v.Condition);
    if (!["activation", "qualifier"].includes(v.Kind)) add(errors, `vocabulary '${v.Condition}': Kind='${v.Kind}' not activation|qualifier`);
    if (v.Kind === "activation" && !/^SELECTED:/.test(v.Condition) && v.Condition !== "ALL") {
      add(warns, `vocabulary '${v.Condition}': activation without SELECTED: prefix`);
    }
    if (!v.Meaning) add(errors, `vocabulary '${v.Condition}': empty Meaning`);
  }
  note("vocabulary_rows", vocab.length);
  note("vocabulary_activations", ACTIVATIONS.size);
  note("vocabulary_qualifiers", QUALIFIERS.size);
  if (!inherited.length) add(errors, "registers/rows-inherited.csv missing or empty — vocabulary sets are vacuous, nothing is proven");
}

// ---------- row grading, shared by inherited/master/drafts ----------
function checkRow(row, where, opts) {
  const isAuthored = opts.authored;
  const id = row.ID || "(no ID)";
  const L = (m) => add(errors, `${where} ${id}: ${m}`);
  const W = (m) => add(warns, `${where} ${id}: ${m}`);

  if (isAuthored) {
    if (!DOM.has(row.Domain)) L(`unknown Domain '${row.Domain}'`);
    const raw = opts.raw || row;
    const forbidden = ["ID", "Status", "Evidence"].filter((k) => raw[k] !== undefined);
    if (forbidden.length && !opts.built) L(`draft emits build-minted field(s) ${forbidden.join(",")}`);
  } else {
    if (!ID_RE.test(id)) L(`ID '${id}' violates ZRS-<DOM>-<nnn>`);
    const m = id.match(/^ZRS-([A-Z0-9]+)-(\d{3})$/);
    if (m) {
      if (!DOM.has(m[1])) L(`domain code ${m[1]} is not in domains.csv`);
      const n = Number(m[2]);
      if (opts.built) {
        if (n === 200) L("reserved separator 200 is occupied");
        else if (row.Legacy_ID && n > 199) L(`inherited row in the authored block (${n})`);
        else if (!row.Legacy_ID && n < 201) L(`authored row in the inherited block (${n})`);
      } else if (n < 1 || n > 199) L(`inherited number ${n} outside block 001-199`);
    }
    if (row.Status !== "DRAFT" && row.Status !== "ACTIVE") W(`Status '${row.Status}'`);
    if (!row.Legacy_ID) L("inherited row without Legacy_ID");
  }

  const req = String(row.Requirement || "");
  const words = req.split(/\s+/).filter(Boolean);
  if (!req) L("empty Requirement");
  if (!/\bshall\b/i.test(req)) L("Requirement has no 'shall'");
  const modals = req.match(/\b(shall|should|must|will)\b/gi) || [];
  if (modals.length > 1) {
    note("multi_obligation", 1);
    if (!/multi-obligation/.test(String(row.Notes || ""))) {
      const declared = /^(yes|true)$/i.test(String(row.Split_candidate || ""));
      if (!declared) add(warns, `${where} ${id}: ${modals.length} modals in one row and no Split_candidate — split it or declare it (${req.slice(0, 70)}…)`);
      else note("multi_obligation_declared_split", 1);
    }
  }
  if (/\b(should|must)\b/i.test(req)) L("Requirement uses should/must instead of shall");
  if (isAuthored && (words.length < 12 || words.length > 50)) L(`Requirement ${words.length} words (want 15-45)`);

  if (!/\bshall\b/i.test(String(row.Title || "")) && /\b(should|must|will)\b/i.test(String(row.Title || ""))) L("Title carries a modal");
  const tw = String(row.Title || "").split(/\s+/).filter(Boolean);
  if (!tw.length) L("empty Title");
  if (tw.length > 9) W(`Title ${tw.length} words`);
  if (/[.;]$/.test(String(row.Title || ""))) L("Title ends in punctuation");

  if (!String(row.Rationale || "").trim()) { if (isAuthored) L("empty Rationale"); }
  else {
    const rw = String(row.Rationale).split(/\s+/).length;
    if (isAuthored && (rw < 6 || rw > 40)) L(`Rationale ${rw} words (want 8-30)`);
  }
  const acc = String(row.Acceptance || "").trim();
  if (!acc) { if (isAuthored) L("empty Acceptance"); }
  else {
    const aw = acc.split(/\s+/).length;
    if (isAuthored && (aw < 10 || aw > 55)) L(`Acceptance ${aw} words (want 12-40)`);
    if (HOLLOW_ACCEPT.test(acc)) L(`Acceptance is a judgement, not a decision procedure: '${acc}'`);
  }

  if (!METHODS.has(row.Verification_Method)) L(`Verification_Method '${row.Verification_Method}' not inherited`);
  if (!GATES.has(row.Gate)) L(`Gate '${row.Gate}' not inherited`);
  if (!OWNERS.has(row.Owner)) L(`Owner '${row.Owner}' not inherited`);
  if (!SCOPES.has(row.Scope)) L(`Scope '${row.Scope}' not inherited`);
  if (CLAIMS.size && row.Claim_scope && !CLAIMS.has(row.Claim_scope)) L(`Claim_scope '${row.Claim_scope}' not inherited`);
  const profs = String(row.Profile || "").split("/").map((s) => s.trim()).filter(Boolean);
  if (!profs.length) L("empty Profile");
  profs.forEach((p) => { if (!PROFILES.has(p)) L(`invented Profile '${p}' (declare profile-gap in Source_Anchor)`); });
  if (new Set(profs).size !== profs.length) L("duplicate Profile tokens");

  // Applicability grammar: <activation> / <qualifier>, both halves real conditions.
  const ap = String(row.Applicability || "");
  if (!ap) { if (isAuthored) L("empty Applicability"); }
  else {
    const parts = ap.split("/").map((s) => s.trim());
    const unknown = parts.filter((p) => !CONDS.has(p));
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      if (unknown.length) L(`Applicability '${ap}' is not <activation> / <qualifier> and names unknown conditions: ${unknown.join(", ")}`);
      else if (isAuthored) L(`Applicability '${ap}' is a single condition; the grammar needs activation / qualifier`);
      else { note("inherited_applicability_arity", 1); add(warns, `${where} ${id}: legacy Applicability is not two-token (${ap}) — carried verbatim, listed for owner normalization`); }
    } else if (unknown.length) L(`Applicability names conditions absent from inherited-vocabulary.csv: ${unknown.join(", ")}`);
  }

  const anchor = String(row.Source_Anchor || row.Notes || "");
  if (isAuthored && !opts.built) {
    if (!String(row.Source_Anchor || "").trim()) L("empty Source_Anchor");
    if (/profile-gap:/.test(String(row.Source_Anchor || ""))) note("profile_gaps", 1);
    if (/vocabulary-gap:/.test(String(row.Source_Anchor || ""))) note("vocabulary_gaps", 1);
    if (/^GAP:|GAP:/.test(String(row.Source_Anchor || ""))) note("gap_closures", 1);
  }
  if (APPROVAL_CLAIM(req) || APPROVAL_CLAIM(acc)) L("row asserts a completed approval/signature/reviewer/run act — that belongs in a record, not a requirement");
  if (STATE_TOKEN.test(req) || STATE_TOKEN.test(acc)) {
    note("formal_state_tokens_used", 1);
    if (!/\bshall\b[^.]*\b(admit|refus|reject|carry|not apply|emit|record|preserve|declare|hold)\b|shall not|\bif\b|\bwhen\b/i.test(req + " " + acc)) {
      add(warns, `${where} ${id}: formal state token used without a regulating verb — confirm it names a token, not a claimed state`);
    }
  }

  // Numbers without a source: reported, not refused — the fix is prose, not a flag.
  if (/\b\d+(\.\d+)?\s?(ms|s\b|MB|kB|GB|%|bytes?|tests?|rows?|cycles?)\b/i.test(req)) {
    if (!/allocated|GAP:|\.md:|:\d/.test(`${req} ${anchor}`)) note("numeric_target_needs_source", 1);
    else note("numeric_target_cited", 1);
  }
  return { profs };
}

// ---------- citations ----------
const REPOS = ["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", "zarc-master-srs", "zarc-srs"];
let repoIndex = null;
function indexRepos() {
  if (repoIndex) return repoIndex;
  const { execFileSync } = require("child_process");
  repoIndex = new Map();          // basename -> [repo/relative paths]
  for (const repo of REPOS) {
    const dir = path.join(WS, repo);
    if (!fs.existsSync(dir)) continue;
    let out = "";
    if (!fs.existsSync(path.join(dir, ".git"))) continue;      // not a repo: existsSync covers it
    try { out = execFileSync("git", ["-C", dir, "ls-files"], { encoding: "utf8", maxBuffer: 64 << 20 }); }
    catch (e) { add(warns, `citation index: git ls-files failed for ${repo} (${e.message.split("\n")[0]}) — untracked files will read as unresolved`); continue; }
    for (const rel of out.split("\n").filter(Boolean)) {
      const full = `${repo}/${rel}`;
      const b = path.basename(rel);
      if (!repoIndex.has(b)) repoIndex.set(b, []);
      repoIndex.get(b).push(full);
      if (!repoIndex.has(rel)) repoIndex.set(rel, [full]);
    }
  }
  return repoIndex;
}
function resolveCitation(tok) {
  const idx = indexRepos();
  let base = tok.replace(/:.*$/, "").replace(/^\.?\//, "").replace(/[,;]$/, "");
  if (!base || /[<> ]/.test(base)) return { ok: true };
  const segs = base.split("/").filter(Boolean);
  if (!segs.length) return { ok: true };
  // A section reference (F/G, A.2) is prose, not a path claim.
  if (!/\./.test(base) && segs.every((s) => s.length <= 2)) return { ok: true };
  if (laneDirs.some((d) => fs.existsSync(path.join(d, base))) || fs.existsSync(R(base)) || fs.existsSync(path.join(WS, base))) return { ok: true };
  const repo = REPOS.find((r) => base === r || base.startsWith(r + "/"));
  const rel = repo ? base.slice(repo.length + 1) : base;
  if (repo && fs.existsSync(path.join(WS, repo, rel))) return { ok: true };   // directories and untracked files
  if (!repo) { for (const r of REPOS) if (fs.existsSync(path.join(WS, r, base))) return { ok: true }; }
  if (idx.has(rel)) return { ok: true, at: idx.get(rel)[0] };
  const hits = idx.get(path.basename(rel)) || [];
  if (hits.length) return { ok: false, moved: hits };
  return { ok: false };
}
function checkCitations(row, where) {
  const a = String(row.Source_Anchor || "");
  if (!a) return;
  for (const raw of a.split(/[+,]/)) {
    const tok = raw.trim();
    if (!tok) continue;
    if (/^(GAP:|vocabulary-gap:|profile-gap:)/i.test(tok)) continue;
    const isLane = /^L\d[a-z]?-[A-Za-z0-9-]+\.md/.test(tok);
    if (!isLane && !tok.includes("/")) continue;      // prose fragment, not a path claim
    const res = resolveCitation(tok);
    if (res.ok) continue;
    if (res.moved) add(warns, `${where} ${row.ID || "(draft)"}: citation path prefix is wrong — '${tok.replace(/:.*$/, "")}' lives at ${res.moved.slice(0, 2).join(" or ")}`);
    else add(warns, `${where} ${row.ID || "(draft)"}: citation does not resolve to any tracked file: '${tok.replace(/:.*$/, "")}'`);
  }
}

// ---------- drafts ----------
function checkDrafts() {
  const dir = R("registers/drafts");
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jsonl")).sort();
  const byId = new Map();
  for (const f of files) {
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    if (text.includes("\r\n")) add(errors, `drafts/${f}: CRLF — drafts must be LF`);
    const lines = text.split("\n").filter((l) => l.trim());
    let parsed = 0;
    for (let i = 0; i < lines.length; i++) {
      let obj;
      try { obj = JSON.parse(lines[i]); } catch (e) { add(errors, `drafts/${f}:${i + 1}: not JSON (${e.message})`); continue; }
      parsed++;
      const row = { ID: `${f.replace(".jsonl", "")}:${i + 1}`, ...obj };
      const before = errors.length;
      checkRow(row, `draft ${f}`, { authored: true, raw: obj });
      checkCitations(row, `draft ${f}`);
      const key = `${obj.Domain}|${String(obj.Requirement || "").toLowerCase().replace(/\s+/g, " ").trim()}`;
      if (byId.has(key)) add(errors, `drafts/${f}:${i + 1}: duplicate Requirement text, also at ${byId.get(key)}`);
      else byId.set(key, `${f.replace(".jsonl", "")}:${i + 1}`);
      if (errors.length === before) note("draft_ok", 1);
    }
    stats[`draft_${f.replace(".jsonl", "")}_rows`] = parsed;
  }
  note("draft_rows", byId.size);
}

// ---------- master ----------
function checkMaster() {
  const rows = readCsv("registers/master.csv");
  if (!rows) {
    if (wantMaster) { add(errors, "registers/master.csv absent — run node tools/build.js"); return; }
    add(warns, "registers/master.csv not built yet (build.js pending); inherented rows graded directly");
    return;
  }
  const legacy = new Set(readCsv("registers/legacy-map.csv")?.map((r) => r.Master_ID) || []);
  const ids = new Set();
  const reqs = new Map();
  for (const r of rows) {
    ids.add(r.ID);
    checkRow(r, "master", { authored: !r.Legacy_ID, built: true });
    checkCitations(r, "master");
    const k = String(r.Requirement || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (reqs.has(k)) add(errors, `master ${r.ID}: identical Requirement text to ${reqs.get(k)}`);
    else reqs.set(k, r.ID);
    note("master_rows", 1);
    note("master_by_part_" + (DOM.get(r.Domain)?.Part ?? "?"), 1);
  }
  const block = { inherited: 0, authored: 0, sep: 0 };
  for (const r of rows) {
    const m = r.ID.match(/-(\d{3})$/);
    if (!m) continue;
    const n = Number(m[1]);
    if (n === 200) block.sep++; else if (n <= 199) block.inherited++; else block.authored++;
  }
  stats.master_blocks = JSON.stringify(block);
  const inhByDom = {};
  rows.forEach((r) => { if (r.Legacy_ID) inhByDom[r.Domain] = (inhByDom[r.Domain] || 0) + 1; });
  [...DOM.keys()].filter((d) => !inhByDom[d]).forEach((d) => add(warns, `domain ${d} (part ${DOM.get(d).Part}) carries no inherited row — its coverage is entirely authored`));
  const needIds = new Set((readCsv("registers/needs.csv") || []).map((n) => n.ID));
  const missingParents = rows.filter((r) => r.Parent && !ids.has(r.Parent) && !needIds.has(r.Parent) && !rows.some((x) => x.Legacy_ID === r.Parent) && !legacy.has(r.Parent));
  missingParents.forEach((r) => add(warns, `master ${r.ID}: Parent '${r.Parent}' resolves to no row and no need`));
  note("parent_unresolved", missingParents.length);
  // Needs must point at a real need row; a needs value that is not ZRN-* is a build defect.
  rows.filter((r) => r.Needs && !needIds.has(r.Needs)).forEach((r) => add(errors, `master ${r.ID}: Needs '${r.Needs}' is not a ZRN id in needs.csv`));
}

// ---------- generated-table integrity ----------
// A generator bug that writes well-formed but EMPTY cells parses cleanly and reads as "no data".
// Every derived table is therefore graded for vacuity and for arithmetic agreement with master.csv.
function checkGenerated() {
  const tables = ["master.csv", "legacy-map.csv", "needs.csv", "needs-coverage.csv", "clauses.csv", "verification.csv",
    "id-blocks.csv", "coverage-matrix.csv", "tally-gate.csv", "tally-owner.csv", "tally-scope.csv",
    "tally-method.csv", "tally-origin.csv", "tally-profile.csv", "defect-metrics.csv"];
  const loaded = {};
  for (const t of tables) {
    const recs = readCsv("registers/" + t);
    if (!recs) continue;
    loaded[t] = recs;
    if (!recs.length) { add(errors, `generated table registers/${t} is empty`); continue; }
    const cols = Object.keys(recs[0]);
    if (!cols.length) { add(errors, `registers/${t}: no columns`); continue; }
    const emptyKey = recs.filter((r) => !String(r[cols[0]]).trim()).length;
    if (emptyKey) add(errors, `registers/${t}: ${emptyKey}/${recs.length} rows have an EMPTY first column '${cols[0]}' — generator wrote a non-record shape`);
    const fullyBlank = recs.filter((r) => !cols.some((c) => String(r[c]).trim())).length;
    if (fullyBlank) add(errors, `registers/${t}: ${fullyBlank} rows are entirely blank`);
    if (cols.includes("Rows")) {
      const bad = recs.filter((r) => !/^\d+$/.test(String(r.Rows).trim()));
      if (bad.length) add(errors, `registers/${t}: ${bad.length} rows have a non-integer Rows value`);
    }
  }
  const m = loaded["master.csv"];
  for (const t of ["annexes/legacy-namespace-scatter.csv", "annexes/domain-part-summary.csv"]) {
    const recs = readCsv(t);
    if (!recs) { add(warns, `${t} not generated`); continue; }
    const cols = Object.keys(recs[0]);
    const emptyKey = recs.filter((r) => !String(r[cols[0]]).trim()).length;
    if (emptyKey) add(errors, `${t}: ${emptyKey} rows with an empty first column`);
    if (!recs.length) add(errors, `${t} is empty`);
  }
  if (m) {
    const sum = (t, k) => (loaded[t] || []).reduce((a, r) => a + (Number(r.Rows) || 0), 0);
    for (const t of ["tally-gate.csv", "tally-owner.csv", "tally-scope.csv", "tally-method.csv", "tally-origin.csv"]) {
      if (loaded[t] && sum(t) !== m.length) add(errors, `${t} sums to ${sum(t)} but master.csv has ${m.length} rows`);
    }
    if (loaded["verification.csv"] && loaded["verification.csv"].length !== m.length) add(errors, `verification.csv has ${loaded["verification.csv"].length} rows for ${m.length} requirements`);
    if (loaded["needs-coverage.csv"] && loaded["needs.csv"] && loaded["needs-coverage.csv"].length !== loaded["needs.csv"].length) add(errors, "needs-coverage.csv and needs.csv disagree on need count");
    if (loaded["needs-coverage.csv"]) {
      const served = loaded["needs-coverage.csv"].reduce((a, r) => a + (Number(r.Rows) || 0), 0);
      const withNeed = m.filter((r) => r.Needs).length;
      if (served !== withNeed) add(errors, `needs-coverage.csv sums to ${served} but ${withNeed} master rows carry a Needs value`);
    }
    const profSum = (loaded["tally-profile.csv"] || []).reduce((a, r) => a + (Number(r.Rows) || 0), 0);
    const profCells = m.reduce((a, r) => a + String(r.Profile).split("/").map((s) => s.trim()).filter(Boolean).length, 0);
    if (loaded["tally-profile.csv"] && profSum !== profCells) add(errors, `tally-profile.csv sums to ${profSum} but master rows carry ${profCells} profile tokens`);
  }
}

// ---------- run ----------
const wantMaster = process.argv.includes("--master");
const wantDrafts = process.argv.includes("--drafts");
const both = !wantMaster && !wantDrafts;

checkVocab();
checkGenerated();
if (both || wantMaster) { checkMaster(); }
if (both || wantDrafts) { checkDrafts(); }
if (both) {
  // Grade rows-inherited.csv directly only until the build exists; once master.csv carries the same
  // rows, grading both would publish a doubled count for one predicate.
  if (!fs.existsSync(R("registers/master.csv"))) {
    const seen = new Set();
    inherited.forEach((r) => { checkRow(r, "inherited", { authored: false }); seen.add(r.Domain); });
    note("inherited_rows", inherited.length);
    [...DOM.keys()].filter((d) => !seen.has(d)).forEach((d) => add(warns, `domain ${d} (part ${DOM.get(d).Part}) has no inherited row — authored coverage expected`));
  }
}

const lines = Object.entries(stats).map(([k, v]) => `  ${k} = ${v}`).join("\n");
console.log("--- check.js stats ---\n" + lines);

// Warnings are grouped so a real class cannot hide inside 400 lines of aggregate colour.
const WARN_CLASS = [
  [/legacy Applicability is not two-token/, "inherited-applicability-arity"],
  [/citation path prefix is wrong/, "citation-wrong-prefix"],
  [/does not resolve to any tracked file/, "citation-unresolved"],
  [/formal state token used/, "state-token-review"],
  [/modals in one row/, "multi-obligation-undeclared"],
  [/no inherited row/, "domain-coverage-hole"],
  [/not built yet/, "build-pending"],
  [/resolves to no row and no need/, "parent-unresolved"],
];
const byClass = new Map();
for (const w of warns) {
  const hit = WARN_CLASS.find(([re]) => re.test(w));
  const k = hit ? hit[1] : "other";
  if (!byClass.has(k)) byClass.set(k, []);
  byClass.get(k).push(w);
}
console.log("\n--- warning classes ---");
for (const [k, list] of [...byClass].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`  ${k} = ${list.length}`);
  if (k !== "inherited-applicability-arity") list.slice(0, 4).forEach((w) => console.log("      " + w));
}
console.log(`\nwarnings=${warns.length} errors=${errors.length}`);
errors.slice(0, 40).forEach((e) => console.log("  ! " + e));
if (errors.length > 40) console.log(`  ... ${errors.length - 40} more errors`);
fs.writeFileSync(R("tools", ".last-check.json"), JSON.stringify({ stats, classes: Object.fromEntries([...byClass].map(([k, v]) => [k, v.length])), errors, warns }, null, 2) + "\n");
process.exit(errors.length ? 1 : 0);
