"use strict";
// SPDX-License-Identifier: Apache-2.0
// check.js — fail-closed validator for the master requirements register.
//
//   node tools/check.js             # vocabulary + inputs + lanes + master + generated tables
//   node tools/check.js --master    # registers/master.csv and its coverage obligations
//   node tools/check.js --lanes    # registers/lanes/*.jsonl only
//   node tools/check.js --docs      # prose hygiene over the committed documents
//
// Design rules, learned the hard way:
//   1. Every allowed value set is READ from registers/vocabulary.csv at run time — never hardcoded
//      here — so a vocabulary amendment and the checker cannot silently desync.
//   2. A citation is a claim about a file. Every cited path is resolved against this repository or
//      the estate repositories, and a wrong prefix is reported separately from an unresolved path so
//      the author fixes the prefix instead of deleting the citation.
//   3. Generated tables are graded for vacuity and for arithmetic agreement with master.csv: a
//      well-formed but empty table parses cleanly, which is not the same thing as being correct.
//   4. Coverage is a gate, not a boast: a domain with no row, or a shipped study object that no
//      requirement cites, is an error.
//
// Exit 0 = clean · 1 = errors · 2 = the checker could not measure (never to be read as a pass).

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const CSV = require("./csv.js");

const ROOT = path.resolve(__dirname, "..");
// Where the estate checkouts live. Defaults to the parent of this repository, which is the layout the
// register is authored in; ZARC_WORKSPACE lets a CI runner place the sibling checkouts wherever it wants
// without the tool guessing.
const WS = process.env.ZARC_WORKSPACE ? path.resolve(process.env.ZARC_WORKSPACE) : path.resolve(ROOT, "..");
const R = (...p) => path.join(ROOT, ...p);
const argv = process.argv.slice(2);
// Mode flags are enumerated rather than "any --x", so a behaviour switch cannot be mistaken for a mode and
// silently run the whole check under a name that meant something else.
const MODES = ["--lanes", "--master", "--docs", "--inputs"];
const ONLY = argv.find((a) => MODES.includes(a)) || null;
// An argument nobody recognised used to be ignored, so a typo (--estates) ran the whole check and printed
// a clean verdict under a flag that meant nothing. Two modes used to silently run only the first one found.
const RECOGNISED = new Set([...MODES, "--strict-estate"]);
const unknownArgs = argv.filter((a) => !RECOGNISED.has(a));
const modeArgs = argv.filter((a) => MODES.includes(a));
if (unknownArgs.length || modeArgs.length > 1) {
  if (unknownArgs.length) console.error(`unknown argument(s): ${unknownArgs.join(" ")}\n  recognised: ${[...RECOGNISED].join(" ")}`);
  if (modeArgs.length > 1) console.error(`more than one mode given: ${modeArgs.join(" ")} — a run measures one layer`);
  process.exit(2);
}
// --strict-estate turns "the estate is not in this workspace" from a reported gap into a failure, for the
// environments where the sibling checkouts are expected to be present.
const STRICT_ESTATE = argv.includes("--strict-estate");

const errors = [];
const warns = [];
const stats = {};
const add = (arr, m) => arr.push(m);
const note = (k, v = 1) => (stats[k] = (stats[k] || 0) + v);
const err = (m) => { add(errors, m); note("errors"); };
const warn = (cls, m) => { add(warns, `${cls}: ${m}`); note(`warn:${cls}`); note("warnings"); };

function readCsv(rel) {
  const f = R(rel);
  if (!fs.existsSync(f)) return null;
  try { return CSV.read(f).records; } catch (e) { err(`${rel}: ${e.message}`); return null; }
}

// ---------- controlled vocabularies, read from the register ----------
const vocab = readCsv("registers/vocabulary.csv") || [];
const domains = readCsv("registers/domains.csv") || [];
const needsRows = readCsv("registers/needs.csv") || [];
const adopted = readCsv("registers/adopted.csv") || [];
const clausesIn = readCsv("registers/clauses.csv") || [];

const setOf = (s) => new Set(vocab.filter((v) => v.Set === s).map((v) => v.Value));
const OWNERS = setOf("owner");
const GATES = setOf("gate");
const SCOPES = setOf("scope");
const PROFILES = setOf("profile");
const METHODS = setOf("method");
const CLAIMS = setOf("claim");
const CONDS = setOf("condition");
// Profile law: a profile is a non-empty set of declared atoms joined by " / ". The estate publishes
// both atoms (Core, P-INTEROP) and frozen combinations ("P-PLATFORM / P-DATA"), so a value is valid if
// the whole string is declared OR every component is a declared atom. This is what lets a row address a
// combination the catalogue never anticipated without inventing a code.
const profileValid = (s) => {
  const v = String(s || "").replace(/\s*\/\s*/g, " / ").trim();
  if (!v) return false;
  if (PROFILES.has(v)) return true;
  const toks = v.split(" / ").filter(Boolean);
  return toks.length > 1 && toks.every((t) => PROFILES.has(t));
};
const DOMAIN_CODES = new Set(domains.map((d) => d.Domain));
const PART_OF = new Map(domains.map((d) => [d.Domain, Number(d.Part)]));
const NEED_IDS = new Set(needsRows.map((n) => n.ID));

// ---------- row text law ----------
const MODAL = /\b(shall|should|must|will)\b/gi;
const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;

// Judgement vocabulary: the words under which an acceptance criterion stops being decidable by an
// observer who was not present when the row was written.
// Judgement vocabulary: the words under which an acceptance criterion stops being decidable by an
// observer who was not present when the row was written. The word boundaries are literal \b: an
// earlier revision carried 0x08 backspace bytes there, which made the pattern unsatisfiable and the
// gate silently inert while the documents still claimed it ran.
const JUDGEMENT = /\b(adequa\w*|appropriat\w*|sufficient|as needed|where necessary|reasonabl\w*|satisfactor\w*|if necessary|properly|judgement|judgment|acceptable manner|generally|typically|ideally|should be|expected to|more or less|as appropriate)\b/i;

// Case-sensitivity is load-bearing here: `approved by Responsible` names an actor, while
// `accepted by one tier` does not. A trailing /i on the actor test produced false positives against
// the estate's own inherited text, so the two laws are deliberately separate.
const NAMED_ACTOR = /\b(approved|signed|accepted|reviewed|verified|countersigned) by [A-Z][a-zA-Z]/;
const COMPLETED_ACT = /\b(?:was|were|has been|have been|is now)\s+(?:approved|signed|accepted|verified|qualified|waived)\b|\bsigned off\b|\bapproved on 20\d\d-\d\d|\breviewer\s*[:=]\s*[A-Za-z]|\b(?:run|workflow run|CI run) \d{6,}\b/i;
const APPROVAL_CLAIM = (t) => NAMED_ACTOR.test(t) || COMPLETED_ACT.test(t);

const DRAFT_FIELDS = ["Domain", "Title", "Requirement", "Rationale", "Acceptance", "Verification_Method",
  "Gate", "Profile", "Owner", "Scope", "Applicability", "Source_Anchor", "Needs", "Split_candidate",
  "Notes", "Claim_scope", "Parent"];
const BUILD_MINTED = ["ID", "Part", "Status", "Evidence", "Origin", "Basis", "Anchor_grade",
  "Legacy_ID", "Source_Workstream", "Confidence"];

// ---------- vocabulary self-checks ----------
function checkVocab() {
  if (!vocab.length) { err("vocabulary.csv: absent or empty — no allowed value set can be derived"); return; }
  const seen = new Map();
  for (const v of vocab) {
    if (!v.Set || !v.Value) { err(`vocabulary.csv: row with empty Set or Value: ${JSON.stringify(v).slice(0, 80)}`); continue; }
    const k = `${v.Set}\u0000${v.Value}`;
    if (seen.has(k)) err(`vocabulary.csv: duplicate value '${v.Value}' in set '${v.Set}'`);
    seen.set(k, 1);
    if (v.Set === "condition" && !["activation", "qualifier"].includes(v.Kind)) err(`vocabulary.csv: condition '${v.Value}' has Kind '${v.Kind}', expected activation or qualifier`);
  }
  for (const [s, min] of [["owner", 5], ["gate", 5], ["scope", 3], ["profile", 10], ["method", 5], ["claim", 2], ["condition", 40]]) {
    const n = setOf(s).size;
    if (n < min) err(`vocabulary.csv: set '${s}' has ${n} values, expected at least ${min} — a truncated vocabulary silently approves nothing`);
  }
  const dups = new Set();
  for (const d of domains) {
    if (!/^[A-Z0-9]{2,4}$/.test(d.Domain)) err(`domains.csv: '${d.Domain}' is not a 2-4 character domain code`);
    if (dups.has(d.Domain)) err(`domains.csv: duplicate domain code ${d.Domain}`);
    dups.add(d.Domain);
    if (!Number.isInteger(Number(d.Part)) || Number(d.Part) < 1) err(`domains.csv: ${d.Domain} has Part '${d.Part}'`);
    if (!OWNERS.has(d.Owning_Role)) err(`domains.csv: ${d.Domain} owning role '${d.Owning_Role}' is not in the owner vocabulary`);
    if (!d.Intent_of_the_domain || wc(d.Intent_of_the_domain) < 4) err(`domains.csv: ${d.Domain} has no usable intent statement`);
  }
  const needIds = new Set();
  for (const n of needsRows) {
    if (!/^ZRN-\d{3}$/.test(n.ID)) err(`needs.csv: '${n.ID}' does not match ZRN-<nnn>`);
    if (needIds.has(n.ID)) err(`needs.csv: duplicate need ${n.ID}`);
    needIds.add(n.ID);
    if (n.ID === "ZRN-200") err("needs.csv: ZRN-200 is the reserved separator and must stay unused");
    if (!n.Need || wc(n.Need) < 2) err(`needs.csv: ${n.ID} has no need statement`);
  }
  for (const a of adopted) {
    if (!DOMAIN_CODES.has(a.Domain)) err(`adopted.csv: ${a.ID} domain '${a.Domain}' is not in the catalogue`);
    if (!/^(ZRS-[A-Z0-9]{2,4}-0(0[1-9]|[1-9][0-9])|ZRS-[A-Z0-9]{2,4}-1\d\d)$/.test(a.ID)) err(`adopted.csv: ${a.ID} is outside the adopted block 001-199`);
    if (!a.Prior_ID) err(`adopted.csv: ${a.ID} carries no Prior_ID — the row would be unattributable`);
  }
  // A clause hangs on a register row, and 801 of those rows are authored, not carried. build.js attaches
  // clauses by looking the parent up in every row it built (`byId` over `built` = adopted + authored) and
  // publishes `clauses_without_parent` from that same union, so grading the parent against adopted.csv alone
  // refused a legal authored parent as "absent" while the generator attached it and published zero orphans.
  const ids = new Set(adopted.map((a) => a.ID));
  const masterIn = readCsv("registers/master.csv");
  if (!masterIn) err("registers/master.csv is unread, so clause parents cannot be resolved against the authored rows build.js attaches them to");
  else for (const r of masterIn) ids.add(r.ID);
  for (const c of clausesIn) {
    if (!ids.has(c.Master_Parent)) err(`clauses.csv: ${c.ID} references absent parent ${c.Master_Parent}`);
    if (!/^\w+-[A-Z0-9]{2,4}-\d{3}\.\d+$/.test(c.ID)) err(`clauses.csv: ${c.ID} is not <master-id>.<k>`);
  }
}

// ---------- shared row grading ----------
function checkRow(row, where, opts) {
  const o = opts || {};
  const strict = !o.inherited;           // authored rows are held to the full grammar
  const g = (f) => String(row[f] == null ? "" : row[f]).trim();
  // A carried row's prose belongs to the estate's controlled register. Grading that text against this
  // register's authoring bands would declare the source data invalid — measured, not theoretical: 82
  // carried requirements are under 15 words and 97 acceptances under 12. So prose bands are errors for
  // authored rows and a counted warning class for carried ones, while every claim about register
  // integrity (vocabulary, identifier block, honesty markers, approval claims) stays an error either way.
  const band = (cls, msg) => (strict ? err(msg) : warn(cls, msg));

  const t = g("Title");
  if (!t) err(`${where}: empty Title`);
  else {
    const n = wc(t);
    if (n < 3 || n > 7) band("carried-out-of-band", `${where}: Title is ${n} words (3-7 expected): '${t}'`);
    if (/\b(shall|should|must|will)\b/i.test(t)) band("carried-title-modal", `${where}: Title carries a modal verb: '${t}'`);
    if (/[.;]$/.test(t)) band("carried-title-punctuation", `${where}: Title ends in punctuation: '${t}'`);
  }

  const r = g("Requirement");
  if (!r) err(`${where}: empty Requirement`);
  else {
    const modals = r.match(MODAL) || [];
    const shalls = modals.filter((m) => /^shall$/i.test(m)).length;
    if (shalls === 0) err(`${where}: Requirement contains no 'shall' and is therefore not normative`);
    else if (shalls !== 1) band("carried-multi-obligation", `${where}: Requirement has ${shalls} 'shall': '${r.slice(0, 70)}...'`);
    const others = modals.filter((m) => !/^shall$/i.test(m));
    if (others.length) {
      if (String(row.Split_candidate || "").toLowerCase() === "yes") warn("multi-obligation-declared", `${where}: carries '${others.join(",")}' as a declared split candidate`);
      else if (/must|should/i.test(r)) err(`${where}: Requirement uses '${others.join(",")}'; only 'shall' is normative here`);
      else warn("multi-obligation-undeclared", `${where}: carries '${others.join(",")}' without declaring Split_candidate`);
    }
    const n = wc(r);
    if (n < 15 || n > 45) band("carried-out-of-band", `${where}: Requirement is ${n} words (15-45 expected)`);
    if (APPROVAL_CLAIM(r)) err(`${where}: Requirement asserts an approval or completed act: '${r.slice(0, 80)}'`);
  }

  const ra = g("Rationale");
  if (!ra) { if (strict) err(`${where}: empty Rationale`); else warn("carried-rationale-absent", `${where}: the register this row was carried from states no rationale`); }
  else {
    const n = wc(ra);
    if (n < 8 || n > 30) band("carried-out-of-band", `${where}: Rationale is ${n} words (8-30 expected)`);
    if (!/[\w-]+\.\w|:\d|\b\d[\d.,]*\b/.test(ra)) warn("rationale-unpointed", `${where}: Rationale names neither a file, a line, nor a number: '${ra.slice(0, 60)}'`);
    if (APPROVAL_CLAIM(ra)) err(`${where}: Rationale asserts an approval or completed act`);
  }

  const ac = g("Acceptance");
  if (!ac) err(`${where}: empty Acceptance`);
  else {
    const n = wc(ac);
    if (n < 12 || n > 40) band("carried-out-of-band", `${where}: Acceptance is ${n} words (12-40 expected)`);
    // The contract is 'decidable without judgement', so the test looks for judgement vocabulary rather
    // than for a whitelist of outcome verbs. A whitelist manufactured findings three times over (it
    // missed 'rejects', 'returns' and 'carries') while naming no actual defect in a row.
    if (JUDGEMENT.test(ac)) band('carried-acceptance-undecidable', `${where}: Acceptance states a judgement rather than an observable outcome: '${ac.slice(0, 60)}'`);
    if (APPROVAL_CLAIM(ac)) err(`${where}: Acceptance asserts an approval or completed act`);
  }

  if (!METHODS.has(g("Verification_Method"))) err(`${where}: Verification_Method '${g("Verification_Method")}' is not in the method vocabulary`);
  if (!GATES.has(g("Gate"))) err(`${where}: Gate '${g("Gate")}' is not in the gate vocabulary`);
  if (!SCOPES.has(g("Scope"))) err(`${where}: Scope '${g("Scope")}' is not in the scope vocabulary`);
  if (!OWNERS.has(g("Owner"))) err(`${where}: Owner '${g("Owner")}' is not in the owner vocabulary`);
  const prof = g("Profile").replace(/\s*\/\s*/g, " / ").trim();
  if (!profileValid(prof)) {
    const bad = prof.split(" / ").filter((t) => !PROFILES.has(t));
    if (!prof) err(`${where}: empty Profile`);
    else err(`${where}: Profile '${prof}' is neither a declared combination nor a combination of declared atoms (unknown: ${bad.join(", ")})`);
  }
  if (row.Claim_scope && !CLAIMS.has(String(row.Claim_scope).trim())) err(`${where}: Claim_scope '${row.Claim_scope}' is not in the claim vocabulary`);
  // The split flag is a declaration, not a free-text field: `yes` or the field absent. The build
  // normalises every other form, so a row written `true`, `"no"` or `""` publishes correctly while
  // telling the next editor that three spellings of one state are acceptable. They are not.
  if ("Split_candidate" in row && typeof row.Split_candidate !== "string") err(`${where}: Split_candidate is ${typeof row.Split_candidate}, expected the string 'yes'`);
  else if (String(row.Split_candidate ?? "").trim() && !/^yes$/i.test(String(row.Split_candidate).trim())) err(`${where}: Split_candidate '${row.Split_candidate}' — the field is 'yes' or absent; a negative is the absence`);

  const ap = g("Applicability");
  if (!ap) err(`${where}: empty Applicability`);
  else {
    const halves = ap.split("/").map((s) => s.trim()).filter(Boolean);
    if (halves.length !== 2) {
      if (strict) err(`${where}: Applicability '${ap}' is not '<activation> / <qualifier>'`);
      else warn("inherited-applicability-arity", `${where}: Applicability '${ap.slice(0, 60)}' is not the two-token grammar`);
    }
    for (const h of halves) if (!CONDS.has(h)) err(`${where}: Applicability token '${h}' is not in the condition vocabulary`);
  }

  for (const n of g("Needs").split(",").map((s) => s.trim()).filter(Boolean)) {
    if (!NEED_IDS.has(n)) err(`${where}: Needs references unknown need '${n}'`);
  }

  if (row.Status && row.Status !== "DRAFT") err(`${where}: Status '${row.Status}' — a row in this register is DRAFT until the controlled approval record says otherwise`);
  if (row.Evidence && !/^(NOT RUN|NOT_RECORDED|NOT_QUALIFIED|CANDIDATE_NOT_AUTHORIZED)$/.test(String(row.Evidence).trim())) err(`${where}: Evidence '${row.Evidence}' is not an honesty marker; no completed verification may be recorded here`);
  const anchor = g("Source_Anchor");
  if (o.draft && !anchor) err(`${where}: authored rows must carry a Source_Anchor`);
  if (anchor && APPROVAL_CLAIM(anchor)) err(`${where}: Source_Anchor asserts an approval or completed act`);
  if (o.master) {
    const grade = g("Anchor_grade");
    if (!["measured", "cited", "documentary", "register", "none"].includes(grade)) err(`${where}: Anchor_grade '${grade}' is not a defined grade`);
    if (o.authored && grade === "none") err(`${where}: authored row with no graded anchor`);
    if (o.authored && !/[\w-]+\.(md|csv|json|jsonl|py|js|mjs|ts|toml|yaml|yml|sh|txt|html|repl|dbc|xosc|h|c|cpp|hpp|cc|go|rs|java|kt|m|mm|proto|properties|cfg|ini|xml)/.test(anchor)) warn("anchor-weak", `${where}: authored row cites no file path`);
  }
  return { anchor };
}

// ---------- citations ----------
const REPOS = ["", "ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github"].map((d) => (d ? path.join(WS, d) : ROOT)).filter((d) => fs.existsSync(d));
// Names a citation may legitimately use as a prefix. Derived from what is actually indexed, so a
// repository missing from the workspace cannot turn every prefixed citation into a false "unresolved".
const ESTATE_REPOS = REPOS.map((d) => path.basename(d)).filter((n) => n !== path.basename(ROOT));
// The estate names a citation is allowed to prefix. A repository that is not in this workspace is a
// measurement gap, never evidence that a path is absent, so its absence is tracked and reported instead of
// being converted into an error per citation.
const ESTATE_EXPECT = ["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github"];
const ESTATE_ABSENT = ESTATE_EXPECT.filter((n) => !ESTATE_REPOS.includes(n));
// Every repository name a citation is allowed to use, whether or not this workspace happens to hold it. The
// doubled-path defect is a property of the string, so it must be detected on a machine that cannot see the
// estate; deriving the list from what is indexed would make the gate depend on the checkout.
const REPO_NAMES = [...new Set([...ESTATE_REPOS, ...ESTATE_EXPECT])];
// Top-level entries of this repository. A citation whose first segment is one of these is written against
// this tree, so whether it resolves is measurable here whatever else the workspace holds.
const SELF_TOP = new Set(fs.readdirSync(ROOT).filter((n) => n !== ".git"));
let INDEX = null;
function indexRepos() {
  if (INDEX) return INDEX;
  INDEX = new Map();
  for (const repo of REPOS) {
    let listing = [];
    const walk = (dir, depth) => {
      if (depth > 5) return;
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.name === ".git" || e.name === "node_modules") continue;
        const full = path.join(dir, e.name);
        if (e.isDirectory()) walk(full, depth + 1);
        else listing.push(path.relative(repo, full).replace(/\\/g, "/"));
      }
    };
    if (repo === ROOT) {
      // This repository is indexed from the filesystem, not from `git ls-files`: a citation written in
      // the same change that adds the file must resolve before the file is committed.
      try { walk(repo, 0); } catch { INDEX = null; return null; }
    } else {
      try {
        listing = execFileSync("git", ["-C", repo, "ls-files"], { encoding: "utf8", maxBuffer: 1 << 27 }).split("\n").filter(Boolean);
      } catch {
        // Not a git checkout: fall back to a bounded walk. An empty listing from an unavailable
        // source is a measurement failure, never evidence that a path is absent.
        try { walk(repo, 0); } catch { INDEX = null; return null; }
      }
    }
    for (const rel of listing) {
      const base = path.basename(rel);
      if (!INDEX.has(base)) INDEX.set(base, []);
      INDEX.get(base).push({ repo: path.basename(repo) || ".", rel });
    }
  }
  return INDEX;
}

function resolveCitation(tok) {
  const idx = indexRepos();
  if (!idx) return { kind: "index-unavailable" };
  let s = tok.trim().replace(/^GAP:\s*/i, "").replace(/^[a-z][a-z0-9 -]{0,60}(?=[A-Z][a-z]{2,}\s)/, "").trim();
  if (!s) return { kind: "empty" };
  // `path.csv#ID` — the fragment is a row selector, not a file part.
  s = s.split("#")[0];
  const m = /^([\w./-]+?)(?::(\d+(?:[-,]\d+)*|L\d+|[A-Z][A-Z0-9-]*))?$/.exec(s);
  if (!m) return { kind: "not-a-path" };
  let p = m[1];
  if (!p || /^[A-Z]{2,}-[A-Z0-9]+-\d+$/.test(p)) return { kind: "not-a-path" };
  if (!/\./.test(p)) return { kind: "section-fragment" };
  // A vendored dependency path is a measurement of what the build resolves, not a claim that the
  // estate publishes the file; the same goes for a runtime artifact the estate deliberately does not
  // commit. Neither is resolvable from a source listing, and demanding it would be a fabricated finding.
  if (/node_modules|\.venv|dist\/|build\//.test(p) || /^(Node|TypeScript|JavaScript)\b/.test(s)) return { kind: "external" };
  const base = path.basename(p);
  const here = path.join(ROOT, p);
  if (fs.existsSync(here)) return { kind: "resolved", where: "self" };
  // A path whose first segment is a top-level entry of this repository is written against this tree, so
  // whether it resolves is measurable here whatever else the workspace holds. Without this, a machine with
  // no estate copy would downgrade a broken in-repo citation to "unmeasured" and report a clean run.
  const norm = p.replace(/^\.\//, "");
  const firstSeg = norm.split("/")[0];
  const namedEstate = ESTATE_REPOS.includes(firstSeg) || ESTATE_EXPECT.includes(firstSeg);
  // A path whose first segment is a top-level entry of this repository is written against this tree, so
  // whether it resolves is measurable here whatever else the workspace holds. Without this, a machine with
  // no estate copy would downgrade a broken in-repo citation to "unmeasured" and report a clean run.
  if (!namedEstate && norm.includes("/") && SELF_TOP.has(firstSeg)) return { kind: "self-missing", base };
  const cands = idx.get(base) || [];
  // A citation that names an estate repository must mean THAT repository's copy. Resolving it by basename
  // alone let `ZARC/.github/workflows/verify.yml` pass against the org repository's file of the same name,
  // which is a different file with different bytes. A repository this workspace does not hold cannot be
  // measured here at all: say so rather than calling the citation unresolved, because an absent checkout is
  // not an absent file.
  const prefix = namedEstate ? firstSeg : null;
  if (prefix && ESTATE_ABSENT.includes(prefix)) return { kind: "estate-absent", repo: prefix, base };
  if (prefix) {
    const rel = norm.slice(prefix.length + 1);
    const inRepo = cands.filter((c) => c.repo === prefix && (c.rel === rel || c.rel.endsWith("/" + rel)));
    if (inRepo.length) return { kind: "resolved", where: prefix };
    // The file exists elsewhere: the author named a repository that does not hold it. Say which does.
    if (cands.length) return { kind: "wrong-prefix", base, seen: cands.slice(0, 3).map((c) => `${c.repo}/${c.rel}`), named: prefix };
    return { kind: "unresolved", base, named: prefix };
  }

  // A path that repeats a repository's name mid-way (`docs/x/ZARC/docs/x.py`) is a citation written by
  // pasting a full path behind a descriptive prefix. It resolves to nothing, and the substring forms of
  // the test below would happily match it, so refuse it before matching anything. The names come from the
  // register's own convention, not from what this machine happens to hold: the defect is in the string.
  for (const r of REPO_NAMES) if (new RegExp(`(?:^|/)${r.replace(/[.]/g, "\\.")}/`).test(norm)) {
    return { kind: "doubled-repo", base, repo: r };
  }

  // No repository named. Resolve only when exactly one estate repository holds that file; a basename
  // shared by two repositories is a real ambiguity and must be written with its prefix.
  const holders = [...new Set(cands.map((c) => `${c.repo}/${c.rel}`))];
  if (holders.length === 1) {
    const [r] = cands;
    return { kind: "needs-prefix", where: r.repo, base, rel: `${r.repo}/${r.rel}` };
  }
  if (holders.length > 1) return { kind: "ambiguous", base, seen: holders.slice(0, 4), total: holders.length };
  // A different repository holds a file of that name, or the same file sits at another prefix:
  // report it separately so the author repairs the path rather than deleting the citation.
  if (cands.length) return { kind: "wrong-prefix", base, seen: cands.slice(0, 3).map((c) => `${c.repo}/${c.rel}`) };
  return { kind: "unresolved", base };
}

const EXT = "md|csv|tsv|json|jsonl|py|js|mjs|cjs|ts|tsx|txt|toml|yaml|yml|jsonc|html|css|scss|sh|bash|ps1|c|h|cc|cpp|hpp|rs|go|java|kt|proto|adoc|rst|xml|ini|cfg|service|conf|gitignore|dockerfile";
// Prose anchors contain URLs, hostnames and abbreviated paths that are not file citations. Matching a
// known extension instead of "any dot with 1-5 letters" stops `https://x/re/search` and `zarc.host`
// being reported as unresolved files, which is how a checker manufactures its own findings.
const PATH_RE = new RegExp(`\\.?[\\w][\\w./-]*\\.(?:${EXT})\\b(?::\\d+(?:[-,]\\d+)?)?`, "gi");
function extractPaths(text) {
  return String(text)
    .replace(/\bhttps?:\/\/\S+/gi, " ")
    .replace(/\b(?:www|ftp)\.\S+/gi, " ")
    .match(PATH_RE) || [];
}

// Historical citations use the existing pinned source register, not a mutable checkout path.
// A numbered suffix addresses the frozen blob's lines, never the source-register CSV's lines.
const PIN_REF_RE = /registers\/genesis-sources\.csv#([\w-]+)(?::([^\s]*?)(?=,\s|\s|$))?/g;
let sourceKeys;
function checkPinnedAnchorKeys(anchor, where) {
  const refs = [...anchor.matchAll(PIN_REF_RE)];
  if (!refs.length) return;
  if (!sourceKeys) sourceKeys = new Set((readCsv("registers/genesis-sources.csv") || []).map((r) => r.Key));
  for (const [, key, spans] of refs) {
    if (!sourceKeys.has(key)) err(`${where}: source anchor cites unknown pin '${key}'`);
    if (spans !== undefined && spans.split(",").some((x) => {
      if (!/^\d+(?:-\d+)?$/.test(x)) return true;
      const [a, b = a] = x.split("-").map(Number);
      return !Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 1 || b < a;
    })) err(`${where}: pinned source '${key}' has invalid line range '${spans}'`);
  }
}

function checkCitations(row, where) {
  const anchor = String(row.Source_Anchor || "");
  if (!anchor.trim()) return;
  checkPinnedAnchorKeys(anchor, where);
  // Split on ' + ' and on ', ' only. Splitting on a bare comma shredded identifiers such as
  // 'annexes/lineage.csv#ZARC-HOST-004,009' into fragments that could not resolve.
  const toks = anchor.split(/\s\+\s|,\s/).map((s) => s.trim()).filter(Boolean);
  const seen = new Set();
  // A verdict about a file that cannot be opened is not a finding about that file. When part of the estate
  // is not in this workspace, a basename search proves nothing and is reported as an unmeasured citation.
  // What the gap does NOT excuse: a path written against this repository's own tree, a citation that repeats
  // a repository name, and an ambiguity proved by two files that were both found. Those are properties of the
  // string or positive evidence, and neither depends on which checkouts this machine happens to hold.
  // `--strict-estate` turns the remaining gap into a failure for the environments that should hold everything.
  const gap = (msg) => {
    note("citation-unmeasured");
    if (STRICT_ESTATE) err(`${msg} — the estate checkout is missing and --strict-estate was given`);
    else warn("citation-unmeasured", msg);
  };
  const partial = ESTATE_ABSENT.length > 0;
  for (const t of toks) {
    if (/^(profile-gap|vocabulary-gap):/.test(t)) { note("declared-vocabulary-gap"); continue; }
    const paths = extractPaths(t);
    if (!paths.length) { warn("anchor-no-path", `${where}: anchor fragment carries no file path: '${t.slice(0, 60)}'`); continue; }
    for (const p of paths) {
      if (seen.has(p.toLowerCase())) continue;
      seen.add(p.toLowerCase());
      const res = resolveCitation(p);
      const bare = p.split(":")[0];
      if (res.kind === "estate-absent") gap(`${where}: '${bare}' cites ${res.repo}, which this workspace does not hold`);
      else if (res.kind === "self-missing") err(`${where}: citation does not resolve in this repository: '${bare}' — the path is written against this tree, so its absence here is the finding`);
      else if (res.kind === "unresolved" && !res.named && partial) gap(`${where}: '${bare}' could not be found, and ${ESTATE_ABSENT.length} estate repository(ies) are absent`);
      else if (res.kind === "unresolved") err(`${where}: citation does not resolve: '${bare}'${res.named ? ` inside ${res.named}` : ""}`);
      else if (res.kind === "wrong-prefix" && !res.named && partial) gap(`${where}: '${bare}' is not held by the repositories this workspace can see`);
      else if (res.kind === "wrong-prefix") err(`${where}: citation has the wrong prefix: '${bare}' exists as ${res.seen.join(" | ")}`);
      else if (res.kind === "doubled-repo") err(`${where}: citation repeats the repository name '${res.repo}' inside the path: '${bare}' — write the repository once, as the prefix`);
      else if (res.kind === "ambiguous") err(`${where}: citation names no repository and ${res.total} files match '${res.base}': ${res.seen.join(" | ")}${res.total > res.seen.length ? ` (+${res.total - res.seen.length} more)` : ""} — write the path you mean, with its repository prefix`);
      else if (res.kind === "needs-prefix") warn("citation-unprefixed", `${where}: '${bare}' resolves only in ${res.where}; write it as '${res.rel}'`);
      else if (res.kind === "index-unavailable") { err("citation index unavailable — this is a measurement failure, not a pass"); return; }
    }
  }
}

// ---------- lane files ----------
function checkLanes() {
  const dir = R("registers", "lanes");
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".jsonl")).sort()) {
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    if (text.includes("\r\n")) err(`lanes/${f}: CRLF — lane files must use LF endings`);
    if (text.trim() === "") { warn("empty-lane-file", `lanes/${f}: file exists but holds no rows`); continue; }
    const body = text.split("\n");
    if (body[body.length - 1] === "") body.pop(); else err(`lanes/${f}: file must end with a newline`);
    const lane = f.replace(/\.jsonl$/, "");
    const seen = new Set();
    body.forEach((l, i) => {
      const where = `${f}:${i + 1}`;
      let o;
      try { o = JSON.parse(l); } catch (e) { err(`${where}: not valid JSON — ${e.message}`); return; }
      const extra = Object.keys(o).filter((k) => !DRAFT_FIELDS.includes(k));
      if (extra.length) err(`${where}: fields outside the lane contract: ${extra.join(",")}`);
      const minted = Object.keys(o).filter((k) => BUILD_MINTED.includes(k));
      if (minted.length) err(`${where}: a lane file emits build-minted fields: ${minted.join(",")}`);
      // Must agree with build.js BASIS(), which classifies on the leading letter alone; a stricter
      // pattern here would warn on a two-digit lane such as S10 whose basis build.js does classify.
      if (!/^[AS]/.test(lane)) warn("lane-name", `${f}: lane prefix is not an A* (estate census) or S* (study) lane; basis would be unclassified`);
      if (!DOMAIN_CODES.has(String(o.Domain || "").toUpperCase())) err(`${where}: Domain '${o.Domain}' is not in the catalogue`);
      const g = checkRow(o, where, { draft: true });
      if (g.anchor) checkCitations(o, where);
      for (const k of ["Title", "Requirement"]) {
        const key = `${o.Domain}|${String(o[k] || "").toLowerCase().replace(/\W+/g, " ").trim()}`;
        if (o[k] && seen.has(key)) warn("lane-duplicate", `${where}: repeats an earlier ${k} in ${f}`);
        seen.add(key);
      }
    });
  }
}

// ---------- master ----------
function checkMaster() {
  const rows = readCsv("registers/master.csv");
  // An absent register is the most severe finding this tool can make, so it is an error in every mode.
  // It used to return silently unless a mode flag was given, which made "no register at all" read as a
  // clean run in the default mode that CI uses.
  if (!rows) { err("registers/master.csv is absent — run node tools/build.js first"); return; }
  const ids = new Set();
  const seq = {};
  for (const r of rows) {
    const where = r.ID || "(row without ID)";
    if (!/^ZRS-[A-Z0-9]{2,4}-\d{3}$/.test(String(r.ID || ""))) { err(`${where}: ID does not match ZRS-<DOM>-<nnn>`); continue; }
    if (ids.has(r.ID)) err(`${where}: duplicate identifier`);
    ids.add(r.ID);
    const dom = r.ID.split("-")[1];
    const n = Number(r.ID.split("-")[2]);
    if (r.Domain !== dom) err(`${where}: domain '${r.Domain}' disagrees with the identifier`);
    if (!DOMAIN_CODES.has(dom)) err(`${where}: domain '${dom}' is not in the catalogue`);
    if (Number(r.Part) !== PART_OF.get(dom)) err(`${where}: Part ${r.Part} disagrees with the domain catalogue (${PART_OF.get(dom)})`);
    if (n === 200) err(`${where}: identifier occupies the reserved separator block 200`);
    if (r.Origin === "ADOPTED" && n > 199) err(`${where}: adopted row sits outside the permanent 001-199 block`);
    if (r.Origin === "AUTHORED" && n < 201) err(`${where}: authored row sits below the reserved separator 200`);
    if (!["ADOPTED", "AUTHORED"].includes(r.Origin)) err(`${where}: Origin '${r.Origin}' is undefined`);
    if (!["estate-register", "estate-census", "sdv-study"].includes(r.Basis)) err(`${where}: Basis '${r.Basis}' is undefined`);
    if (r.Origin === "ADOPTED" && r.Basis !== "estate-register") err(`${where}: adopted row must carry basis estate-register`);
    if (r.Origin === "AUTHORED" && r.Basis === "estate-register") err(`${where}: authored row cannot carry basis estate-register`);
    if (r.Status !== "DRAFT") err(`${where}: Status must be DRAFT`);
    if (r.Evidence !== "NOT RUN") err(`${where}: Evidence must be NOT RUN`);
    const isAdopted = r.Origin === "ADOPTED";
    checkRow(r, where, { master: true, inherited: isAdopted, authored: !isAdopted });
    if (!isAdopted) checkCitations(r, where);
    if (/multi-obligation/.test(String(r.Notes || ""))) warn("multi-obligation-declared", `${where}: Notes record more than one modal verb`);
    seq[dom] = Math.max(seq[dom] || 0, n);
    note("rows");
  }

  for (const d of domains) {
    if (!seq[d.Domain]) err(`domain ${d.Domain} (${d.Title}) has no requirement at all — the catalogue promises coverage it does not deliver`);
    else note("domains-covered");
  }
  checkNeedsSpine(rows);
  checkLedger(rows);
  if (!ONLY || ONLY === "--master") checkStudyCoverage(rows);
}

// ---------- the demand spine ----------
// A requirement that serves no stated stakeholder condition is decoration; a need no requirement serves
// is a promise nobody keeps. Both are errors, and the binding register that completes the spine is
// checked against the rows it claims to complete rather than trusted.
function checkNeedsSpine(rows) {
  const bind = readCsv("registers/needs-bindings.csv");
  const live = new Set(rows.map((r) => r.ID));
  const bound = new Map();
  for (const b of bind || []) {
    const id = String(b.ID || "").trim();
    if (!/^ZRS-[A-Z0-9]{2,4}-\d{3}$/.test(id)) { err(`needs-bindings.csv: '${id}' is not a master identifier`); continue; }
    if (bound.has(id)) err(`needs-bindings.csv: ${id} is bound twice`);
    bound.set(id, b);
    if (!live.has(id)) err(`needs-bindings.csv: ${id} is bound but no such row exists`);
    const list = String(b.Needs || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!list.length) err(`needs-bindings.csv: ${id} binds no need`);
    if (list.length > 3) err(`needs-bindings.csv: ${id} binds ${list.length} needs; the spine allows three`);
    for (const n of list) if (!NEED_IDS.has(n)) err(`needs-bindings.csv: ${id} names unknown need ${n}`);
    if (!String(b.Reason || "").trim()) err(`needs-bindings.csv: ${id} states no stakeholder condition`);
  }
  // What the lane files themselves claim, so a register that completes the spine cannot contradict the
  // lane it is completing: build.js gives the lane precedence, so a bound row must be a lane row that
  // left its need unstated.
  const laneNeeds = new Map();
  const laneDir = R("registers", "lanes");
  for (const f of fs.existsSync(laneDir) ? fs.readdirSync(laneDir).filter((x) => x.endsWith(".jsonl")) : []) {
    for (const l of fs.readFileSync(path.join(laneDir, f), "utf8").split("\n")) {
      if (!l.trim()) continue;
      let o; try { o = JSON.parse(l); } catch { continue; }
      laneNeeds.set(`${String(o.Domain || "").toUpperCase()}#${String(o.Title || "").trim()}`, String(o.Needs || "").trim());
    }
  }
  const served = new Map();
  for (const r of rows) {
    const list = String(r.Needs || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!list.length) err(`${r.ID}: serves no stakeholder need — the demand spine is broken at this row`);
    if (list.length > 3) err(`${r.ID}: names ${list.length} needs; a row may serve at most three`);
    for (const n of list) {
      if (!NEED_IDS.has(n)) err(`${r.ID}: unknown need ${n}`);
      served.set(n, (served.get(n) || 0) + 1);
    }
    const b = bound.get(r.ID);
    if (b) {
      const own = laneNeeds.get(`${r.Domain}#${String(r.Title || "").trim()}`);
      if (own) err(`${r.ID}: the lane states Needs '${own}' and needs-bindings.csv also binds it to '${b.Needs}' — remove the binding, not the lane value`);
      const bl = String(b.Needs || "").split(",").map((s) => s.trim()).filter(Boolean);
      if (bl.join(",") !== list.join(",")) err(`${r.ID}: register says it serves '${list.join(",")}' but needs-bindings.csv says '${b.Needs}'`);
    }
    note(list.length ? "rows-with-need" : "rows-without-need");
  }
  for (const n of needsRows) if (!served.has(n.ID)) err(`need ${n.ID} is declared and served by no requirement`);
}

// ---------- the identifier ledger ----------
// An identifier is only permanent if something outside the row's position records it. This gate proves
// the ledger is that thing: unique in both directions, complete over the authored rows, and still
// describing the sentence it issued the number for.
function checkLedger(rows) {
  const led = readCsv("registers/allocations.csv");
  if (!led) { err("registers/allocations.csv is absent — identifiers would be positional and would move when any row is added"); return; }
  const byId = new Map(); const byKey = new Map();
  for (const a of led) {
    const id = String(a.ID || "");
    if (!/^ZRS-[A-Z0-9]{2,4}-\d{3}$/.test(id)) { err(`allocations.csv: '${id}' is not a master identifier`); continue; }
    const key = String(a.Key || "");
    const h = key.indexOf("#");
    if (h < 2 || !key.slice(h + 1).trim()) { err(`allocations.csv: ${id} has no '<lane>#<Title>' key`); continue; }
    const n = Number(id.split("-")[2]);
    if (n === 200) err(`allocations.csv: ${id} occupies the reserved separator 200`);
    // Only the separator limb existed, so a carried-block number (001-199) written into the ledger passed as
    // authored spend. build.js enforces the same law when it reads this file; the register's block law says
    // the ledger records authored allocations 201-999. 200 is reported as the separator it is, not twice.
    else if (n < 201) err(`allocations.csv: ${id} is below the authored block 201-999 — carried identifiers 001-199 are not allocated here`);
    if (byId.has(id)) err(`allocations.csv: identifier ${id} is allocated twice`);
    if (byKey.has(key)) err(`allocations.csv: key '${key}' is allocated to both ${byKey.get(key)} and ${id}`);
    byId.set(id, key); byKey.set(key, id);
  }
  const laneTitles = new Map();
  const laneDir = R("registers", "lanes");
  for (const f of fs.existsSync(laneDir) ? fs.readdirSync(laneDir).filter((x) => x.endsWith(".jsonl")) : []) {
    const set = new Set();
    for (const l of fs.readFileSync(path.join(laneDir, f), "utf8").split("\n")) {
      if (!l.trim()) continue;
      let o; try { o = JSON.parse(l); } catch { continue; }
      set.add(`${String(o.Domain || "").toUpperCase()}#${String(o.Title || "").trim()}`);
    }
    laneTitles.set(f.replace(/\.jsonl$/, ""), set);
  }
  const live = new Set(rows.map((r) => r.ID));
  for (const r of rows) {
    if (r.Origin !== "AUTHORED") { if (byId.has(r.ID)) err(`${r.ID}: a carried-in row appears in the authored allocation ledger`); continue; }
    const key = byId.get(r.ID);
    if (!key) { err(`${r.ID}: authored row has no allocation line — its identifier is positional and will move`); continue; }
    const h = key.indexOf("#"); const lane = key.slice(0, h), title = key.slice(h + 1);
    if (!laneTitles.has(lane)) { err(`${r.ID}: ledger key names lane '${lane}', which has no lane file`); continue; }
    if (title !== String(r.Title || "").trim()) err(`${r.ID}: ledger key says the sentence is titled '${title}' but the row is titled '${r.Title}' — a retitle re-keys a row, it does not move its identifier`);
    if (!laneTitles.get(lane).has(`${r.Domain}#${String(r.Title || "").trim()}`)) err(`${r.ID}: ledger key '${key}' matches no row in ${lane}.jsonl`);
  }
  const tombstoned = [...byId.keys()].filter((id) => !live.has(id));
  note("allocations-ledger", byId.size);
  note("allocations-tombstoned", tombstoned.length);
  const metrics = readCsv("registers/defect-metrics.csv") || [];
  const m = metrics.find((x) => x.Metric === "allocations_tombstoned");
  if (m && Number(m.Value) !== tombstoned.length) err(`defect-metrics.csv reports ${m.Value} tombstoned allocations; the ledger has ${tombstoned.length}`);
}

// ---------- study coverage: the "we consumed the evidence" gate ----------
function checkStudyCoverage(rows) {
  const dossierDir = R("studies", "sdv", "dossiers");
  if (!fs.existsSync(dossierDir)) { err("studies/sdv/dossiers is absent — the register claims study coverage it cannot show"); return; }
  const blobs = rows.map((r) => String(r.Source_Anchor || ""));
  const citedBy = (frag) => blobs.filter((b) => b.includes(frag)).length;

  const dossiers = fs.readdirSync(dossierDir).filter((x) => /^D\d+.*\.md$/.test(x)).sort();
  if (!dossiers.length) { err("no dossiers found under studies/sdv/dossiers — an empty census is a measurement failure"); return; }
  for (const d of dossiers) {
    const n = citedBy(`dossiers/${d.replace(/\.md$/, "")}`);
    if (!n) err(`study dossier ${d} is cited by zero requirements — the study was shipped but not consumed`);
  }
  note("dossiers-cited", dossiers.length);

  const ls = R("studies", "sdv", "LANDSCAPE.md");
  if (fs.existsSync(ls)) {
    const text = fs.readFileSync(ls, "utf8").split("\n");
    const layers = [];
    text.forEach((l, i) => {
      const m = /^#{2,3} (L\d\d)\b/.exec(l);
      if (m) layers.push({ code: m[1], start: i + 1 });
    });
    layers.forEach((L, i) => { L.end = i + 1 < layers.length ? layers[i + 1].start - 1 : text.length; });
    if (!layers.length) err("LANDSCAPE.md exposes no L01-L18 layer headings — cannot measure study coverage");
    for (const L of layers) {
      let hits = 0;
      for (const r of rows) {
        const a = String(r.Source_Anchor || "");
        if (!a.includes("LANDSCAPE.md")) continue;
        for (const mm of a.matchAll(/LANDSCAPE\.md:(\d+)/g)) {
          const line = Number(mm[1]);
          if (line >= L.start && line <= L.end) { hits++; break; }
        }
      }
      if (!hits) warn("study-layer-uncited", `study layer ${L.code} (lines ${L.start}-${L.end}) is cited by zero requirements`);
      else note("layers-cited");
    }
  }
}

// ---------- generated-table integrity ----------
function checkGenerated() {
  const master = readCsv("registers/master.csv");
  if (!master) return;
  const single = (f) => readCsv(`registers/${f}`);
  for (const t of ["coverage-matrix.csv", "id-blocks.csv", "needs-coverage.csv", "defect-metrics.csv",
    "tally-gate.csv", "tally-owner.csv", "tally-scope.csv", "tally-method.csv", "tally-origin.csv",
    "tally-basis.csv", "tally-anchor-grade.csv", "tally-profile.csv", "tally-part.csv", "verification.csv",
    "genesis-classification.csv", "genesis-applicability-matrix.csv", "genesis-applicability-by-part.csv",
    "genesis-allocation-matrix.csv", "genesis-traceability.csv", "genesis-verification-applicability.csv",
    "genesis-future-development.csv", "genesis-open-decisions.csv", "genesis-metrics.csv", "tally-genesis-class.csv"]) {
    const recs = single(t);
    if (!recs) { err(`registers/${t}: absent — build did not generate it`); continue; }
    if (!recs.length) { err(`registers/${t}: generated table is empty`); continue; }
    const cols = Object.keys(recs[0]);
    if (!cols.length) { err(`registers/${t}: no columns`); continue; }
    const blankFirst = recs.filter((r) => !String(r[cols[0]] || "").trim()).length;
    if (blankFirst) err(`registers/${t}: ${blankFirst} rows have an empty ${cols[0]} column`);
    const fullyBlank = recs.filter((r) => cols.every((c) => !String(r[c] || "").trim())).length;
    if (fullyBlank) err(`registers/${t}: ${fullyBlank} wholly empty rows`);
    note("generated-tables");
  }
  const sum = (recs, col) => recs.reduce((a, r) => {
    const v = Number(String(r[col] || "").trim());
    if (!Number.isFinite(v)) { err(`generated table carries a non-integer ${col}: ${JSON.stringify(r).slice(0, 80)}`); return a; }
    return a + v;
  }, 0);

  const parts = (f, col) => { const r = single(f); return r ? sum(r, col) : null; };
  const expect = (label, got, want) => {
    if (got === null) return;
    if (got !== want) err(`${label} sums to ${got} but master.csv holds ${want} rows`);
  };
  // The generated annexes carry the same integrity obligation as the generated registers, and this limb
  // used to be written so that it could not fail on the two states that matter most: with
  // `annexes/domain-part-summary.csv` deleted, or reduced to its header, the expression below handed
  // `expect` a `null` and `expect` returned without a word, so "the annex is not there" read as a clean
  // run; and `annexes/vocabulary-gaps.csv` was graded for nothing at all. Absence and vacuity are refused
  // here the way they are refused for `registers/*.csv` above. One annex is exempt from the non-empty
  // rule on purpose: `vocabulary-gaps.csv` holds one row per declared token gap, and render.js publishes
  // the empty case as the sentence "*No gaps declared.*", so zero rows is a measurement there, not a
  // missing one.
  const ANNEXES = [
    ["annexes/domain-part-summary.csv", "the per-domain census that backs every row count in Part I.3 is unpublished", false],
    ["annexes/study-coverage.csv", "study consumption is unproven", false],
    ["annexes/vocabulary-gaps.csv", "the declared token gaps awaiting an owner amendment are unpublished", true],
    ["annexes/lineage.csv", "adopted rows would be unattributable", false],
  ];
  for (const [t, why, mayBeEmpty] of ANNEXES) {
    const recs = readCsv(t);
    if (!recs) { err(`${t} is absent — build did not generate it, so ${why}`); continue; }
    if (!recs.length) {
      if (!mayBeEmpty) err(`${t} is empty — an annex with no rows states nothing about the register it summarizes`);
      continue;
    }
    const cols = Object.keys(recs[0]);
    if (!cols.length) { err(`${t}: no columns`); continue; }
    const blankFirst = recs.filter((r) => !String(r[cols[0]] || "").trim()).length;
    if (blankFirst) err(`${t}: ${blankFirst} rows have an empty ${cols[0]} column`);
    const fullyBlank = recs.filter((r) => cols.every((c) => !String(r[c] || "").trim())).length;
    if (fullyBlank) err(`${t}: ${fullyBlank} wholly empty rows`);
    note("generated-annexes");
  }

  expect("tally-gate.csv", parts("tally-gate.csv", "Rows"), master.length);
  expect("tally-owner.csv", parts("tally-owner.csv", "Rows"), master.length);
  expect("tally-scope.csv", parts("tally-scope.csv", "Rows"), master.length);
  expect("tally-method.csv", parts("tally-method.csv", "Rows"), master.length);
  expect("tally-origin.csv", parts("tally-origin.csv", "Rows"), master.length);
  expect("tally-basis.csv", parts("tally-basis.csv", "Rows"), master.length);
  expect("tally-anchor-grade.csv", parts("tally-anchor-grade.csv", "Rows"), master.length);
  expect("tally-part.csv", parts("tally-part.csv", "Rows"), master.length);
  expect("tally-genesis-class.csv", parts("tally-genesis-class.csv", "Rows"), master.length);
  expect("genesis-classification.csv", master.length, master.length);
  expect("genesis-applicability-matrix.csv", sum(readCsv("registers/genesis-applicability-matrix.csv") || [], "Rows"), master.length);
  expect("coverage-matrix.csv", parts("coverage-matrix.csv", "Rows"), master.length);
  expect("id-blocks.csv", parts("id-blocks.csv", "Rows"), master.length);
  // Unconditional now that the loop above refuses an absent or vacuous annex: the sum of the per-domain
  // row counts is the register length, and a table that cannot be added up is a finding whether or not it
  // has rows in it.
  const dps = readCsv("annexes/domain-part-summary.csv");
  expect("annexes/domain-part-summary.csv", dps && dps.length ? sum(dps, "Rows") : null, master.length);
  // A row may serve several needs, so the table counts (row, need) pairs — not rows. Comparing it to
  // the row count would be a predicate mismatch, which is what most "the numbers disagree" findings are.
  const pairs = master.reduce((a, r) => a + String(r.Needs || "").split(",").map((s) => s.trim()).filter(Boolean).length, 0);
  const nc = single("needs-coverage.csv");
  if (nc) expect("needs-coverage.csv (Rows)", sum(nc, "Rows"), pairs);
  if (nc) {
    const declared = new Set(needsRows.map((n) => n.ID));
    for (const n of nc) if (!declared.has(n.ID)) err(`needs-coverage.csv lists ${n.ID}, which needs.csv does not declare`);
    if (nc.length !== needsRows.length) err(`needs-coverage.csv has ${nc.length} rows against ${needsRows.length} declared needs`);
  }
  const ver = single("verification.csv");
  if (ver && ver.length !== master.length) err(`verification.csv holds ${ver.length} records against ${master.length} rows — the spine must be one-to-one`);
  const prof = single("tally-profile.csv");
  if (prof) {
    for (const p of prof) if (!profileValid(String(p.Profile))) err(`tally-profile.csv lists '${p.Profile}', which no declared profile or atom combination produces`);
    expect("tally-profile.csv", sum(prof, "Rows"), master.length);
  }
  const ib = single("id-blocks.csv");
  if (ib) for (const b of ib) if (String(b.Separator_200_empty) !== "ok") err(`id-blocks.csv: ${b.Domain} reports separator ${b.Separator_200_empty}`);

  const lin = readCsv("annexes/lineage.csv") || [];
  const badLineage = lin.filter((l) => !/^ZRS-/.test(l.ID) || !l.Prior_ID);
  if (badLineage.length) err(`annexes/lineage.csv: ${badLineage.length} rows lack an identifier or a prior identifier`);
  if (lin.length !== adopted.length) err(`annexes/lineage.csv holds ${lin.length} rows against ${adopted.length} adopted rows`);
}

// ---------- prose hygiene ----------
const STALE = [
  [/rows-inherited\.csv/g, "references a removed register input"],
  [/legacy-map\.csv/g, "references a removed mapping file"],
  [/\bcrosswalk\.js\b/g, "references a removed tool"],
  [/\blanes\/L\d/g, "references the removed classification lanes"],
  [/\bprovenance\//g, "references the removed provenance directory"],
  [/\bLegacy_ID\b/g, "publishes a retired register column"],
  [/\bSource_Workstream\b/g, "publishes a retired register column"],
  [/\btools\/survey\b/g, "references removed one-shot probes"],
  [/\bdocs\/briefs\b/g, "references removed lane briefs"],
];
function checkDocs() {
  // A hand-typed total is the one number in this repository the generated-surface drift gate cannot
  // protect, so the documents are compared against the register instead: any four-digit count written as a
  // row or record total must equal the register as built. Smaller counts are excluded because they name
  // their own file (a binding register, a citation census), and a match preceded within 48 characters by a
  // filename is that case, so the gate cannot invent a defect out of a sub-register.
  let rowTotal = null;
  const mf = R("registers", "master.csv");
  if (fs.existsSync(mf)) { const m = CSV.read(mf); rowTotal = m && m.records ? m.records.length : null; }
  for (const rel of ["README.md", "GOVERNANCE.md", "CONTRIBUTING.md", "CHANGELOG.md", "SRS.md", "TAXONOMY.md", "SECURITY.md", "census/README.md", ".github/pull_request_template.md"]) {
    const f = R(rel);
    // Skipping an absent document made the prose sweep vacuous: deleting CHANGELOG.md or the pull-request
    // checklist reported "check clean". Every path here is tracked, so absence is a finding.
    if (!fs.existsSync(f)) { err(`${rel}: tracked document is absent — the prose sweep cannot grade it`); continue; }
    const text = fs.readFileSync(f, "utf8");
    if (text.includes("\r\n")) err(`${rel}: CRLF — committed documents must use LF endings`);
      // String.search ignores lastIndex, so a /g pattern cannot leak state from one document
      // to the next and hide the second hit (which is how one stale token in README suppressed the
      // matching error in GOVERNANCE).
      for (const [re, why] of STALE) if (text.search(re) !== -1) err(`${rel}: ${why} (matched ${String(re).replace(/^\/|\/g$/g, "")})`);
    if (rowTotal !== null) {
      const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      for (const m of text.matchAll(/(\d{1,3}(?:,\d{3})+)(?: normative)? (?:rows|row|verification records|records|requirements)/g)) {
        const n = Number(m[1].replace(/,/g, ""));
        if (n < 1000) continue;
        if (/\.csv\b|\.jsonl\b|\.md\b|\.json\b/.test(text.slice(Math.max(0, m.index - 48), m.index))) continue;
        if (n !== rowTotal) err(`${rel}: states '${m[0].trim()}' but the register holds ${fmt(rowTotal)} rows`);
      }
    }
    // A relative link is resolved from the document that carries it, not from the repository root:
    // census/README.md links to its siblings, and resolving "governance.md" from the root would match
    // GOVERNANCE.md on a case-insensitive filesystem and report a link that points nowhere as good.
    const dir = path.dirname(f);
    const paths = [...text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)].map((m) => m[1]).filter((u) => !/^https?:|^mailto:/.test(u));
    for (const p of new Set(paths)) {
      const target = path.resolve(dir, p);
      // A wrongly-cased segment resolves on Windows and not on Linux, so the case is compared against the
      // directory listing rather than trusting existence. Reported as its own defect on both filesystems:
      // on Linux a case error otherwise surfaces as "does not exist", which is true but sends the author to
      // the wrong file, and a link that works on one operating system and fails on the other is a defect in
      // the document, not in the reader's machine.
      const segs = p.split("/").filter(Boolean);
      let cur = dir;
      let bad = null;
      for (let i = 0; i < segs.length; i++) {
        let listing = [];
        try { listing = fs.readdirSync(cur); } catch { break; }
        const real = listing.find((n) => n.toLowerCase() === segs[i].toLowerCase());
        if (real === undefined) break;
        if (real !== segs[i]) { bad = real; break; }
        cur = path.join(cur, real);
      }
      if (bad) err(`${rel}: link case does not match the file on disk: ${p} (the file is ${bad})`);
      else if (!fs.existsSync(target)) err(`${rel}: link target does not exist: ${p}`);
    }
    note("docs");
  }
}

// census/README.md publishes the size of the corpus and how tightly the register is coupled to it, by hand.
// Those numbers tell a reader whether re-measuring is worth the trouble, and none of them is a row total,
// so the four-digit rule in checkDocs cannot protect them. Each is recomputed here from the files it names:
// the file count and line total, the per-file citation census, and the row/anchor coupling claim.
function checkCensusDoc() {
  const f = R("census", "README.md");
  const master = readCsv("registers/master.csv");
  if (!master) return;
  if (!fs.existsSync(f)) { err("census/README.md: the corpus document that publishes the census figures is absent, so nothing can be checked against it"); return; }
  const text = fs.readFileSync(f, "utf8");
  const num = (s) => Number(String(s).replace(/,/g, ""));
  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const files = fs.readdirSync(R("census")).filter((n) => n.endsWith(".md") && n !== "README.md").sort();
  let figures = 0;
  const lineCount = (n) => {
    const s = fs.readFileSync(R("census", n), "utf8");
    return s.split("\n").length - (s.endsWith("\n") ? 1 : 0);
  };
  const total = files.reduce((a, n) => a + lineCount(n), 0);

  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const head = text.match(/([A-Za-z]+|[\d,]+) files?, ([\d,]+) lines/);
  if (!head) err("census/README.md: states no file count and line total to check against the directory");
  else {
    const nf = /^\d/.test(head[1]) ? num(head[1]) : WORDS[head[1].toLowerCase()];
    agree(nf === files.length, `census/README.md: states ${head[1]} files, census/ holds ${files.length}`);
    agree(num(head[2]) === total, `census/README.md: states ${head[2]} lines, the census files hold ${total}`);
  }

  // The two coupling figures count, respectively, register rows that cite the corpus at all and citation
  // occurrences inside them — a row may name two census files, and prose outside Source_Anchor may name one.
  let rows = 0, anchors = 0;
  const RE = /census\/[A-Za-z0-9._-]+\.md(?::[0-9]+(?:-[0-9]+)?)?/g;
  for (const r of master) {
    let hit = false;
    for (const k in r) {
      const m = String(r[k] || "").match(RE);
      if (m) { anchors += m.length; hit = true; }
    }
    if (hit) rows++;
  }
  const coup = text.match(/([\d,]+) register rows carry ([\d,]+) anchors/);
  if (!coup) err("census/README.md: states no row/anchor coupling figure");
  else agree(num(coup[1]) === rows && num(coup[2]) === anchors, `census/README.md: states ${coup[1]} rows carrying ${coup[2]} anchors, the register holds ${rows} rows carrying ${anchors} anchors`);

  // The per-file census in the "Line-number coupling" block is a grep over master.csv lines, so the gate
  // reproduces that predicate — lines, not occurrences — rather than the row count above.
  for (const n of files) {
    const stem = n.replace(/\.md$/, "");
    const claim = text.match(new RegExp(`^${stem} ([\\d,]+)$`, "m"));
    if (!claim) { err(`census/README.md: publishes no citation count for census/${n}`); continue; }
    const real = fs.readFileSync(R("registers", "master.csv"), "utf8").replace(/\r/g, "")
      .split("\n").filter((l) => l.includes(`census/${n}`)).length;
    agree(num(claim[1]) === real, `census/README.md: states ${claim[1]} lines citing census/${n}, master.csv has ${real}`);
  }
  // The table that introduces each file carries its line count too. The match is format-coupled — a row is
  // read only when the filename is a bracketed link to a bare .md — so a reformatting that drops the links
  // removes every claim from the gate's view while the document still prints them. Grade the table against
  // the directory: each census file is expected exactly once, and a table that yields no row at all is the
  // vacuous-clean case this repository refuses elsewhere (`check.js`, `if (!figures) err(...)`).
  const listed = [];
  for (const [, n, claimed] of text.matchAll(/\|\s*\[`([\w-]+\.md)`\]\([\w-]+\.md\)\s*\|\s*([\d,]+)\s*\|/g)) {
    listed.push(n);
    if (!files.includes(n)) { err(`census/README.md: the file table lists census/${n}, which is not in the directory`); continue; }
    const real = lineCount(n);
    agree(num(claimed) === real, `census/README.md: census/${n} is stated as ${claimed} lines, it holds ${real}`);
  }
  if (!listed.length) {
    err(`census/README.md: the file table publishes no line counts in the form the gate reads, so all ${files.length} per-file figures are unchecked`);
  } else {
    const missing = files.filter((n) => !listed.includes(n));
    if (missing.length) err(`census/README.md: the file table states line counts for ${listed.length} of the ${files.length} census files, omitting ${missing.join(", ")}`);
    const dupes = [...new Set(listed.filter((n, i) => listed.indexOf(n) !== i))];
    if (dupes.length) err(`census/README.md: the file table lists ${dupes.join(", ")} more than once, so its figures are ambiguous`);
  }

  // CHANGELOG.md restates this corpus size for a reader who never opens census/. That copy was stale by 122
  // lines against a directory whose own figure was gated, because checkDocs polices only four-digit totals
  // followed by `rows|row|records|requirements`, and a line count is none of those. Measured here, against
  // the same predicate, so the two published places cannot drift apart from the tree or from each other.
  const cf = R("CHANGELOG.md");
  if (!fs.existsSync(cf)) err("CHANGELOG.md is absent, so the census corpus figure it publishes cannot be re-read");
  else {
    const m = fs.readFileSync(cf, "utf8").match(/`census\/` — ([\w,]+) files?, ([\d,]+) lines/);
    if (!m) err("CHANGELOG.md: no longer states the census corpus file count and line total in the form the gate reads, so the published figure is unpinnable");
    else {
      const nf = /^\d/.test(m[1]) ? num(m[1]) : WORDS[m[1].toLowerCase()];
      agree(nf === files.length && num(m[2]) === total,
        `CHANGELOG.md: states ${m[1]} files, ${m[2]} lines for census/, the directory holds ${files.length} files and ${total} lines`);
    }
  }
  note("census-figures", figures);
}

// GOVERNANCE.md publishes register tallies inside prose it holds out as authority: the vocabulary kinds and
// where they live (§3), the anchor grades (§5), the honesty-marker census (§1), the judgement error bar (§8)
// and the study corpus's line coupling (§10). checkDocs can police only a four-digit row total, so a table
// of small numbers in that file can disagree with the registers it describes and nothing would notice. Each
// published figure is recomputed from the register here, against the predicate the document states.
function checkStudyCoupling() {
  const f = R("GOVERNANCE.md");
  const master = readCsv("registers/master.csv");
  if (!master) return;
  if (!fs.existsSync(f)) { err("GOVERNANCE.md: the document that publishes the tallies is absent, so nothing can be checked against it"); return; }
  const text = fs.readFileSync(f, "utf8");
  const raw = fs.readFileSync(R("registers", "master.csv"), "utf8").replace(/\r/g, "");
  const num = (s) => Number(String(s).replace(/,/g, ""));
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const tally = (col) => {
    const m = new Map();
    for (const r of master) m.set(String(r[col]), (m.get(String(r[col])) || 0) + 1);
    return m;
  };

  // §1 — the honesty markers, stated as "X of Y".
  for (const col of ["Status", "Evidence"]) {
    const want = col === "Status" ? "DRAFT" : "NOT RUN";
    const re = new RegExp(String.raw`\`(?:${want})\` ([\d,]+) of ([\d,]+)`);
    const m = text.match(re);
    const real = tally(col).get(want) || 0;
    if (!m) err(`GOVERNANCE.md: no measured "${want}" figure for the ${col} column`);
    else agree(num(m[1]) === real && num(m[2]) === master.length, `GOVERNANCE.md: states \`${want}\` ${m[1]} of ${m[2]}, the register holds ${real} of ${master.length}`);
  }

  // §5 — the anchor grades must each equal the register's own grade column. The match is format-coupled (the
  // grade name must sit in backticks inside a table cell), so reformatting the table drops all four claims
  // from the gate's view while the document keeps publishing them. Read the accepted names from one list —
  // the pattern is built from it, so the names the gate looks for and the names it demands cannot drift
  // apart — and refuse a table that yields no row, one that quietly loses a grade, and one that states a
  // grade twice. Same doctrine as the `if (!figures)` guard below.
  const PUBLISHED_GRADES = ["register", "measured", "cited", "documentary"];
  const gradeRow = new RegExp(`^\\| \`(${PUBLISHED_GRADES.join("|")})\` \\| ([\\d,]+) \\|`, "gm");
  const seenGrades = [];
  for (const [, grade, claimed] of text.matchAll(gradeRow)) {
    seenGrades.push(grade);
    const real = tally("Anchor_grade").get(grade) || 0;
    agree(num(claimed) === real, `GOVERNANCE.md: anchor grade \`${grade}\` is stated as ${claimed} rows, the register grades ${real} rows that way`);
  }
  if (!seenGrades.length) {
    err("GOVERNANCE.md: the anchor-grade table states no grade in the form this gate reads, so every published grade figure is unchecked");
  } else {
    for (const g of PUBLISHED_GRADES) {
      if (!seenGrades.includes(g)) err(`GOVERNANCE.md: the anchor-grade table no longer states a row for grade \`${g}\`, so its published figure is unpinnable`);
      if (seenGrades.filter((x) => x === g).length > 1) err(`GOVERNANCE.md: the anchor-grade table states grade \`${g}\` more than once, so its figure is ambiguous`);
    }
  }

  // §3 — each published vocabulary kind, its count, and the `Set` label it is filed under.
  const kindCount = new Map();
  const kindSet = new Map();
  for (const v of vocab) {
    kindCount.set(v.Kind, (kindCount.get(v.Kind) || 0) + 1);
    if (kindSet.has(v.Kind) && kindSet.get(v.Kind) !== v.Set) err(`vocabulary.csv: kind ${v.Kind} appears under two Set labels`);
    else kindSet.set(v.Kind, v.Set);
  }
  const declared = [...text.matchAll(/^\| ([a-z-]+) \| (\d+) \| `([a-z-]+)` \|/gm)];
  for (const [, kind, claimed, set] of declared) {
    if (!kindCount.has(kind)) { err(`GOVERNANCE.md: publishes vocabulary kind \`${kind}\`, which registers/vocabulary.csv has no row for`); continue; }
    agree(num(claimed) === kindCount.get(kind), `GOVERNANCE.md: kind \`${kind}\` is stated as ${claimed} values, the register has ${kindCount.get(kind)}`);
    agree(kindSet.get(kind) === set, `GOVERNANCE.md: kind \`${kind}\` is published under Set \`${set}\`, the register files it under \`${kindSet.get(kind)}\``);
  }
  agree(declared.length === kindCount.size, `GOVERNANCE.md: the vocabulary table lists ${declared.length} kinds, registers/vocabulary.csv has ${kindCount.size}`);
  const sum = declared.reduce((a, m) => a + (kindCount.get(m[1]) || 0), 0);
  const tot = text.match(/`Set,Value,Kind,Meaning` rows — (\d+) of them/);
  if (!tot) err("GOVERNANCE.md: states no vocabulary row total to check");
  else agree(num(tot[1]) === vocab.length && sum === vocab.length, `GOVERNANCE.md: vocabulary table sums to ${sum} of the ${vocab.length} rows the file holds (stated ${tot[1]})`);

  // §10 — the line coupling that makes the study corpus edit-hostile, measured by grep predicate.
  const lines = raw.split("\n");
  const land = lines.filter((l) => /LANDSCAPE\.md:[0-9]/.test(l)).length;
  const doss = lines.filter((l) => /dossiers\/[^:]*:[0-9]/.test(l)).length;
  const coup = text.match(/(\d+) rows\s+cite a `LANDSCAPE\.md` line and (\d+) cite a dossier line/);
  if (!coup) err("GOVERNANCE.md: states no study line-coupling figures");
  else agree(num(coup[1]) === land && num(coup[2]) === doss, `GOVERNANCE.md: states ${coup[1]} LANDSCAPE and ${coup[2]} dossier line citations, the register carries ${land} and ${doss}`);
  // §10 publishes its re-measurement commands with their output, so every printed number there is a claim
  // about the register as it stands. Each transcript line is located by the plain-text prefix of its command
  // rather than by a regex quoting a bracket expression: a matcher that silently stops matching is how a
  // transcript gate would go vacuous, and the failure would look like a passing document.
  const printedAfter = (prefix) => {
    const at = text.indexOf(prefix);
    if (at === -1) return null;
    const m = /\n(\d+)/.exec(text.slice(at, at + 200));
    return m ? Number(m[1]) : null;
  };
  for (const [what, prefix, real] of [
    ["LANDSCAPE", "grep -c 'LANDSCAPE", land],
    ["dossier", "grep -c 'dossiers/", doss],
  ]) {
    const printed = printedAfter(prefix);
    if (printed === null) err(`GOVERNANCE.md: §10 carries no "${what}" transcript with its own output`);
    else agree(printed === real, `GOVERNANCE.md: the ${what} transcript prints ${printed}, the same grep now returns ${real}`);
  }
  const block = text.indexOf("$ for p in METHOD.md");
  if (block === -1) err("GOVERNANCE.md: §10 no longer carries the study-file citation transcript");
  else {
    const body = text.slice(block, text.indexOf("```", block));
    const printed = [...body.matchAll(/^([A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)?) (-?\d+)$/gm)];
    // The corpus file list is a fact about the tree, not a number to remember. Deriving it means the
    // transcript cannot quietly fall behind the study directory the way a hand-typed count does.
    const regDir = R("studies", "sdv", "registers");
    const corpusFiles = ["METHOD.md", ...(fs.existsSync(regDir) ? fs.readdirSync(regDir).filter((x) => /\.(csv|json)$/.test(x)).sort().map((x) => "registers/" + x) : [])];
    const named = printed.map((p) => p[1]).sort();
    agree(named.join(" ") === corpusFiles.join(" "),
      `GOVERNANCE.md: the study-file transcript names [${named.join(" ")}], the study corpus holds [${corpusFiles.join(" ")}]`);
    for (const [, name, n] of printed) {
      const real = lines.filter((l) => l.includes(`studies/sdv/${name}`)).length;
      agree(num(n) === real, `GOVERNANCE.md: the transcript prints "${name} ${n}", the same grep now returns ${real}`);
    }
    // The prose says which of these are zero and which are not; that split is the disclosure, so it is
    // checked against the transcript it points at rather than left as a sentence.
    const WORD0 = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
    const uncited = printed.filter(([, , n]) => Number(n) === 0).map(([, name]) => name.replace(/^registers\//, ""));
    for (const name of uncited) agree(text.includes(`\`${name}\``), `GOVERNANCE.md: ${name} is uncited in the transcript but not named as such in §10`);
    const said = /are the\s+(\w+)\s+study\s+files\s+cited\s+by\s+no\s+row/.exec(text);
    if (!said) err("GOVERNANCE.md: §10 names the uncited study files but states no count of them");
    else agree((WORD0[said[1].toLowerCase()] ?? Number(said[1])) === uncited.length, `GOVERNANCE.md: §10's prose says ${said[1]} study files are cited by no row, the transcript shows ${uncited.length}`);
  }

  // §8 — the judgement error bar, which is defect-metrics.csv restated.
  const dm = readCsv("registers/defect-metrics.csv");
  const metric = (k) => (dm || []).filter((r) => r.Metric === k).map((r) => r.Value)[0];
  const bar = text.match(/(\d+) rows state more than one obligation, (\d+) of those are explicitly\s+flagged for splitting, and (\d+) rows carry an applicability condition/);
  if (!bar) err("GOVERNANCE.md: states no multi-obligation error bar");
  else for (const [i, key] of [[1, "rows_multi_obligation"], [2, "rows_split_candidate"], [3, "rows_applicability_out_of_grammar"]]) {
    agree(num(bar[i]) === Number(metric(key)), `GOVERNANCE.md: ${bar[i]} for "${key}" disagrees with registers/defect-metrics.csv (${metric(key)})`);
  }
  note("governance-figures", figures);
}

// CHANGELOG.md's "Recorded as measured gaps" list says of itself that each count is machine-derived. That
// sentence is a claim about this file, so it is checked: every figure in that section is re-read against
// registers/defect-metrics.csv, which the build regenerates. A changelog that keeps a number after the
// register stopped holding it is the ordinary failure of a written index, and here it is a refusal.
function checkGapTallies() {
  const f = R("CHANGELOG.md");
  const dm = readCsv("registers/defect-metrics.csv");
  const master = readCsv("registers/master.csv");
  if (!fs.existsSync(f) || !dm || !master) return;
  const text = fs.readFileSync(f, "utf8");
  const section = text.split(/^### /m).find((s) => s.startsWith("Recorded as measured gaps"));
  if (!section) { err("CHANGELOG.md: the measured-gaps section is gone, so its counts cannot be checked"); return; }
  const metric = (k) => (dm.filter((r) => r.Metric === k).map((r) => r.Value)[0] ?? null);
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  for (const [re, key] of [
    [/^-\s+(\d+) rows state `Applicability`/m, "rows_applicability_out_of_grammar"],
    [/^-\s+(\d+) rows carry more than one obligation;/m, "rows_multi_obligation"],
    [/(\d+) of those are declared split candidates/, "rows_split_candidate"],
    [/^-\s+(\d+) authored rows state no `Claim_scope`/m, "rows_claim_scope_absent"],
    [/^-\s+(\d+) carried-in rows state no rationale/m, "rows_without_rationale"],
    [/^-\s+(\d+) rows name an owner role other than/m, "rows_owner_differs_from_domain_role"],
  ]) {
    if (!key) continue;
    const m = section.match(re);
    if (!m) { err(`CHANGELOG.md: no longer states the "${key}" count in its measured-gaps section`); continue; }
    agree(Number(m[1]) === Number(metric(key)), `CHANGELOG.md: states ${m[1]} for "${key}", registers/defect-metrics.csv holds ${metric(key)}`);
  }
  const prof = section.match(/(\d+) profile tokens appear on rows against (\d+) declared/);
  if (!prof) err('CHANGELOG.md: states no profile divergence figures');
  else {
    agree(Number(prof[1]) === Number(metric("profile_codes_used")), `CHANGELOG.md: states ${prof[1]} profile tokens used, registers/defect-metrics.csv holds ${metric("profile_codes_used")}`);
    agree(Number(prof[2]) === Number(metric("profile_codes_declared")), `CHANGELOG.md: states ${prof[2]} declared profiles, registers/defect-metrics.csv holds ${metric("profile_codes_declared")}`);
  }
  const unc = section.match(/(\w+|-?\d+) section of `LANDSCAPE\.md` is cited by no row/);
  if (!unc) err("CHANGELOG.md: states no uncited-study-section figure");
  else {
    const n = /^\d+$/.test(unc[1]) ? Number(unc[1]) : ({ one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 })[unc[1].toLowerCase()] ?? NaN;
    agree(n === Number(metric("study_objects_uncited")), `CHANGELOG.md: says ${unc[1]} study section is uncited, registers/defect-metrics.csv counts ${metric("study_objects_uncited")}`);
  }
  // The vocabulary and register totals the "Created" list publishes.
  const created = text.split(/^### /m).find((s) => s.startsWith("Created")) || "";
  const vocabTotal = created.match(/`registers\/vocabulary\.csv` — (\d+) controlled values across nine kinds/);
  if (!vocabTotal) err("CHANGELOG.md: states no vocabulary total in the Created list");
  else agree(Number(vocabTotal[1].replace(/,/g, "")) === vocab.length, `CHANGELOG.md: states ${vocabTotal[1]} controlled values, registers/vocabulary.csv has ${vocab.length}`);
  const kinds = new Set(vocab.map((v) => v.Kind)).size;
  const kindWord = created.match(/across nine kinds/) ? 9 : null;
  agree(kindWord === kinds, `CHANGELOG.md: says "nine kinds", registers/vocabulary.csv has ${kinds} kinds`);
  const rowsClaim = created.match(/`registers\/master\.csv` — ([\d,]+) requirements over (\d+) domains in (\d+) parts/);
  if (!rowsClaim) err("CHANGELOG.md: states no register size in the Created list");
  else {
    agree(Number(rowsClaim[1].replace(/,/g, "")) === master.length, `CHANGELOG.md: states ${rowsClaim[1]} requirements, the register holds ${master.length}`);
    const dom = new Set(master.map((r) => r.Domain)).size;
    const part = new Set(fs.readdirSync(R("registers")).includes("parts.csv") ? readCsv("registers/parts.csv").map((p) => p.Part) : []).size;
    agree(Number(rowsClaim[2]) === dom, `CHANGELOG.md: states ${rowsClaim[2]} domains, the register uses ${dom}`);
    agree(Number(rowsClaim[3]) === part, `CHANGELOG.md: states ${rowsClaim[3]} parts, registers/parts.csv declares ${part}`);
  }
  note("changelog-figures", figures);
}

// GOVERNANCE.md §11 makes two claims about this repository's own files: that every script carries an SPDX
// header, and how many scripts there are. The estate half of that row is a measurement against another
// repository and is handed back to its owner; this half is checkable here, and a licence claim that quietly
// stops being true is the kind of figure a reader repeats into a compliance document. The count is derived
// from the directories a contribution can add a script to, not from a number written in this file.
function checkLicenceClaims() {
  const f = R("GOVERNANCE.md");
  if (!fs.existsSync(f)) return;
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const scripts = [];
  for (const d of ["tools", "tests"]) {
    const abs = R(d);
    if (!fs.existsSync(abs)) { err(`GOVERNANCE.md §11: cannot measure licence coverage, ${d}/ is absent`); continue; }
    for (const n of fs.readdirSync(abs).sort()) if (n.endsWith(".js")) scripts.push(path.join(d, n));
  }
  if (!scripts.length) { err("GOVERNANCE.md §11: no script files found under tools/ or tests/ — the licence claim cannot be measured"); return; }
  const missing = [];
  for (const s of scripts) {
    const head = fs.readFileSync(R(...s.split(path.sep)), "utf8").split("\n").slice(0, 14).join("\n");
    if (!/SPDX-License-Identifier:/.test(head)) missing.push(s);
  }
  agree(missing.length === 0, `GOVERNANCE.md §11: claims every script carries an SPDX header, these do not: ${missing.join(", ")}`);
  const m = /this repository's ([\d,]+) script files do/.exec(fs.readFileSync(f, "utf8"));
  if (!m) {
    err("GOVERNANCE.md §11: states no script-file licence count, so the coverage claim above is unpublished");
  } else {
    const stated = Number(m[1].replace(/,/g, ""));
    agree(stated === scripts.length, `GOVERNANCE.md §11: states ${stated} script files, tools/ and tests/ hold ${scripts.length}`);
  }
  // NOTICE and GOVERNANCE §12 restate the same count as prose a reader may copy into a compliance
  // document. Neither was pinned, so the gated figure in §11 could go stale in the two places that quote
  // it while the gate stayed green. Both are now matched against the one measurement above.
  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
  const numeral = (s) => (/^\d+$/.test(s) ? Number(s) : WORDS[String(s).toLowerCase()] ?? NaN);
  const gov = fs.readFileSync(f, "utf8");
  const mg = /the (\w+) files under `tools\/` and `tests\/` carry\s+SPDX/.exec(gov);
  if (!mg) err("GOVERNANCE.md §12 states no script-file count, so its SPDX header claim cannot be checked");
  else agree(numeral(mg[1]) === scripts.length, `GOVERNANCE.md §12: states ${mg[1]} files under tools/ and tests/ carry SPDX headers, the directories hold ${scripts.length}`);
  if (!fs.existsSync(R("NOTICE"))) {
    err("NOTICE is absent — the licence coverage claimed above has no published notice");
  } else {
    const mn = /the (\w+) script files under tools\/ and tests\//.exec(fs.readFileSync(R("NOTICE"), "utf8"));
    if (!mn) err("NOTICE states no script-file count, so its SPDX claim cannot be checked");
    else agree(numeral(mn[1]) === scripts.length, `NOTICE: states ${mn[1]} script files under tools/ and tests/, the directories hold ${scripts.length}`);
  }
  note("licence-claims", figures);
}

// NOTICE and REUSE.toml are the licence surface a customer reads first, and the notice this repository
// shipped was the estate's sibling: a personal holder, a second licence whose text was not in the tree, and
// four paths that do not exist here. Every path the notice relies on is now resolved, the holder is
// cross-checked against what REUSE.toml declares, and a licence named without its text is a refusal.
function checkNotice() {
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const read = (p) => {
    const f = R(p);
    if (!fs.existsSync(f)) { err(`${p} is absent — the release surface cannot state its own licence`); return null; }
    return fs.readFileSync(f, "utf8");
  };
  const n = read("NOTICE"), t = read("REUSE.toml"), l = read("LICENSE");
  if (n === null || t === null || l === null) return;
  agree(/Apache License/.test(l) && /Version 2\.0/.test(l), "LICENSE is not the Apache-2.0 text that NOTICE and REUSE.toml declare");
  const holders = [...new Set([...t.matchAll(/^SPDX-FileCopyrightText\s*=\s*"([^"]+)"/gm)].map((m) => m[1]))];
  if (!holders.length) err('REUSE.toml declares no SPDX-FileCopyrightText, so the notice cannot be cross-checked against it');
  for (const h of holders) agree(n.includes(h), `NOTICE does not name the copyright holder REUSE.toml declares: ${h}`);
  agree(/\bApache-2\.0\b|Apache License, Version 2\.0/.test(n), "NOTICE does not name the Apache-2.0 licence that REUSE.toml declares");
  for (const other of [...new Set([...n.matchAll(/\b(MIT|GPL-\d[\w.-]*|LGPL-\d[\w.-]*|MPL-\d\.\d|BSD[\dA-Za-z.-]*|EPL-\d\.\d|AGPL-\d\.\d)\b/g)].map((m) => m[1]))]) {
    err(`NOTICE names ${other}, but this repository ships no such licence text, so the notice asserts a grant it cannot make`);
  }
  const body = n.replace(/https?:\/\/\S+/g, " ");
  const named = new Set([
    ...[...body.matchAll(/(?:^|[\s(`])([A-Za-z][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9_.-]*)*\/?)(?=$|[\s).,`])/g)].map((m) => m[1]),
  ].map((p) => p.replace(/\/$/, "")).filter((p) => p.includes("/") || /\.(md|toml|json|js|txt|yml|yaml)$/.test(p)));
  for (const p of named) {
    if (p.startsWith("http") || /^[A-Z]+$/i.test(p)) continue;
    if (!fs.existsSync(R(p))) err(`NOTICE refers to ${p}, which this repository does not contain`);
  }
  agree(named.size > 0, "NOTICE names no path at all, so the coupling above was measured against nothing");
  note("notice-claims", figures);
}

// One version, three carriers: package.json, the newest CHANGELOG section, and the header row render.js
// publishes from them. render.js already refuses a package version the changelog has no section for; this
// closes the third leg and the ordering, so a released document cannot disagree with its own identity or
// name a version that is not the newest section in the file that records it.
function checkReleaseIdentity() {
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  let pkg = null;
  try { pkg = JSON.parse(fs.readFileSync(R("package.json"), "utf8")); } catch (e) {
    err(`package.json cannot be read, so the release identity cannot be measured: ${e.message}`); return;
  }
  const v = String(pkg.version || "");
  if (!/^\d+\.\d+\.\d+$/.test(v)) { err(`package.json version '${v}' is not a release identifier`); return; }
  if (!fs.existsSync(R("CHANGELOG.md"))) { err("CHANGELOG.md is absent — the release identity has no record"); return; }
  const secs = fs.readFileSync(R("CHANGELOG.md"), "utf8").split("\n")
    .filter((l) => /^##\s+\[?\d+\.\d+\.\d+/.test(l));
  if (!secs.length) { err("CHANGELOG.md declares no version section, so this repository has no release identity to verify"); return; }
  const key = (s) => s.split(".").map(Number);
  const cmpS = (a, b) => key(a).reduce((n, x, i) => n || (x - (key(b)[i] || 0)), 0);
  const newest = secs.map((l) => /(\d+\.\d+\.\d+)/.exec(l)[1]).sort(cmpS).pop();
  const topV = /(\d+\.\d+\.\d+)/.exec(secs[0])[1];
  agree(topV === newest, `CHANGELOG.md lists ${topV} first but its highest section is ${newest}; the file states "newest first"`);
  agree(topV === v, `package.json declares ${v}, the newest CHANGELOG.md section is ${topV}`);
  agree(/\d{4}-\d{2}-\d{2}/.test(secs[0]), `CHANGELOG.md section ${topV} carries no release date`);
  if (!fs.existsSync(R("SRS.md"))) { err("SRS.md is absent — nothing publishes the release identity to a reader"); return; }
  const row = fs.readFileSync(R("SRS.md"), "utf8").split("\n").find((l) => /^\| \*\*Document version\*\* \|/.test(l)) || null;
  if (!row) {
    err("SRS.md publishes no Document version row, so the released document cannot be identified from itself");
  } else {
    agree(row.split("|")[2].trim().split(/\s+/)[0] === v, `SRS.md's Document version row does not carry ${v}: ${row.trim()}`);
    const d = (/(\d{4}-\d{2}-\d{2})/.exec(row) || [])[1] || null;
    agree(d === (/(\d{4}-\d{2}-\d{2})/.exec(secs[0]) || [])[1], "SRS.md and CHANGELOG.md give different release dates");
  }
  // The entry document a reader lands on before any of the above has been opened.
  const rd = fs.existsSync(R("README.md")) ? fs.readFileSync(R("README.md"), "utf8") : null;
  if (!rd) err("README.md is absent, so the document a reader opens first states no release identity");
  else agree(new RegExp("\\b" + v.replace(/\./g, "\\.") + "\\b").test(rd.split("\n").slice(0, 12).join("\n")),
    `README.md's opening lines do not carry version ${v}; a reader cannot tell from the entry page which release they are looking at`);
  note("release-identity", figures);
}

// TAXONOMY.md §2 carries a hand-written row count per part. Everything else about the parts is generated
// (`registers/parts.csv`, `annexes/domain-part-summary.csv`), so this table is the one place where the prose
// can disagree with the register without the drift gate noticing. It is compared, part by part.
function checkPartTable() {
  const f = R("TAXONOMY.md");
  const mf = R("registers", "master.csv");
  if (!fs.existsSync(f) || !fs.existsSync(mf)) return;
  const m = CSV.read(mf);
  if (!m || !m.records) return;
  const per = {};
  for (const r of m.records) per[r.Part] = (per[r.Part] || 0) + 1;
  const text = fs.readFileSync(f, "utf8");
  const rows = [...text.matchAll(/^\| (\d+) \| [^|]*\| (\d+) \|$/gm)];
  if (rows.length !== Object.keys(per).length) {
    err(`TAXONOMY.md: the part table lists ${rows.length} parts, the register uses ${Object.keys(per).length}`);
    return;
  }
  for (const [, p, n] of rows) {
    if (+n !== per[p]) err(`TAXONOMY.md: part ${p} is stated as ${n} rows, the register holds ${per[p]}`);
  }
}

// README.md is the first page a stranger reads and its "Scale of the register" table is typed by hand.
// No other part of this repository is allowed to publish a figure no gate recomputes, so this one is
// measured too. Rows are looked up by their label rather than by position: a renamed or deleted label is
// an error, because a gate that silently stops matching is indistinguishable from a gate that passed.
function checkReadmeScale() {
  const f = R("README.md");
  const master = readCsv("registers/master.csv");
  if (!fs.existsSync(f) || !master || !master.length) return;
  const text = fs.readFileSync(f, "utf8");
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const cell = (label) => {
    const m = text.match(new RegExp(`^\\| ${esc(label)} \\| ([^|]*)\\|$`, "m"));
    if (!m) { err(`README.md: the scale table no longer states "${label}", so its figure cannot be checked`); return null; }
    return m[1];
  };
  const nums = (s) => (s === null ? [] : (s.match(/\d[\d,]*/g) || []).map((x) => Number(x.replace(/,/g, ""))));
  // Each entry is [label, [measured values in the order the sentence states them]].
  const csv = (p) => readCsv(p) || [];
  const needsRef = new Set();
  for (const r of master) {
    for (const t of String(r.Needs || "").split(/[;, ]+/)) if (/^ZRN-\d+$/.test(t)) needsRef.add(t);
  }
  for (const row of csv("registers/needs-bindings.csv")) {
    for (const v of Object.values(row)) if (/^ZRN-\d+$/.test(String(v))) needsRef.add(String(v));
  }
  const dossierDir = R("studies", "sdv", "dossiers");
  const anchors = master.map((r) => String(r.Source_Anchor || ""));
  let dossiers = 0;
  if (fs.existsSync(dossierDir)) {
    dossiers = fs.readdirSync(dossierDir).filter((x) => /^D\d+.*\.md$/.test(x) && anchors.some((a) => a.includes(`dossiers/${x.replace(/\.md$/, "")}`))).length;
  } else err("README.md: cannot measure dossier coverage, studies/sdv/dossiers is absent");
  let layers = 0;
  const ls = R("studies", "sdv", "LANDSCAPE.md");
  if (fs.existsSync(ls)) {
    const lines = fs.readFileSync(ls, "utf8").split("\n");
    const heads = [];
    lines.forEach((l, i) => { const m = /^#{2,3} (L\d\d)\b/.exec(l); if (m) heads.push({ code: m[1], start: i + 1 }); });
    heads.forEach((L, i) => {
      L.end = i + 1 < heads.length ? heads[i + 1].start - 1 : lines.length;
      if (anchors.some((a) => [...a.matchAll(/LANDSCAPE\.md:(\d+)/g)].some((mm) => +mm[1] >= L.start && +mm[1] <= L.end))) layers++;
    });
  } else err("README.md: cannot measure survey coverage, studies/sdv/LANDSCAPE.md is absent");
  const kinds = new Set(vocab.map((v) => v.Kind)).size;

  for (const [label, want] of [
    ["Normative rows", [master.length]],
    ["Adopted from the estate's controlled register", [master.filter((r) => r.Origin === "ADOPTED").length]],
    ["Authored against measurement or the ecosystem study", [
      master.filter((r) => r.Origin === "AUTHORED").length,
      master.filter((r) => r.Basis === "estate-census").length,
      master.filter((r) => r.Basis === "sdv-study").length]],
    ["Domains, and domains with at least one row", [csv("registers/domains.csv").length, new Set(master.map((r) => r.Domain)).size]],
    ["Parts", [csv("registers/parts.csv").length]],
    ["Controlled vocabulary values", [vocab.length]],
    ["Stakeholder needs, and needs served by at least one row", [csv("registers/needs.csv").length, needsRef.size]],
    ["Sub-clauses", [csv("registers/clauses.csv").length]],
    ["Verification records", [csv("registers/verification.csv").length]],
    ["Ecosystem-study objects cited by at least one row", [dossiers, layers]],
    ["Rows anchored to a file with a line reference", [master.filter((r) => /:\d+/.test(String(r.Source_Anchor || ""))).length]],
    ["Identifiers issued in the authored block (ledger lines)", [csv("registers/allocations.csv").length]],
  ]) {
    const got = nums(cell(label));
    // "nine kinds" is a word, not a digit, so it is matched separately against the same measurement.
    if (label === "Controlled vocabulary values") {
      const word = (/(\w+) kinds/.exec(cell(label)) || [])[1];
      const map = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
      agree(map[String(word).toLowerCase()] === kinds, `README.md: states "${word} kinds", registers/vocabulary.csv has ${kinds}`);
    }
    agree(got.length === want.length && got.every((g, i) => g === want[i]),
      `README.md: the "${label}" row states [${got.join(", ")}], the registers hold [${want.join(", ")}]`);
  }
  note("readme-figures", figures);
}

// ---------- the study method document, checked as data ----------
// studies/sdv/METHOD.md is the file a reviewer uses to falsify the study corpus, and every figure in it is a
// measurement of editable files. Those figures rotted once already — a register column that had been dropped,
// a ledger that had been deleted, a heading count that had never been measured — because nothing re-read them.
// So each stated figure is re-derived from the tree here, in the same form as the governance and census gates,
// and the document's own "nothing points outside this repository" claim is tested by walking the corpus rather
// than by trusting the sentence.
function checkStudyMethod() {
  const SDV = path.join("studies", "sdv");
  const f = R(SDV, "METHOD.md");
  if (!fs.existsSync(f)) return;
  const text = fs.readFileSync(f, "utf8");
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, sixteen: 16, eighteen: 18 };
  const asNum = (s) => (/^\d+$/.test(s) ? Number(s) : NUMW[String(s).toLowerCase()]);
  const miss = (label) => { err(`studies/sdv/METHOD.md: no longer states ${label}, so the corpus cannot check it`); return null; };
  const near = (re, want, label) => {
    const m = text.match(re);
    if (!m) return miss(label);
    agree(asNum(m[1].replace(/,/g, "")) === want, `studies/sdv/METHOD.md: states ${m[1]} for ${label}, the corpus measures ${want}`);
    return m;
  };
  const h2 = (p) => fs.readFileSync(R(p), "utf8").split("\n").filter((l) => l.startsWith("## ")).length;
  const tally = (rs, k) => rs.reduce((m2, r) => { const v = String(r[k] ?? "").trim() || "·"; m2[v] = (m2[v] || 0) + 1; return m2; }, {});
  const filled = (rs, k) => rs.filter((r) => String(r[k] ?? "").trim()).length;

  const landPath = path.join(SDV, "LANDSCAPE.md");
  if (!fs.existsSync(R(landPath))) { err("studies/sdv/METHOD.md: describes a synthesis that is not in the tree"); return; }
  const landLines = fs.readFileSync(R(landPath), "utf8").split("\n");
  while (landLines.length && landLines[landLines.length - 1] === "") landLines.pop();
  near(/the synthesis,\s*([\d,]+)\s*lines/, landLines.length, "the `LANDSCAPE.md` line count");
  const hd = text.match(/(Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|\d+)\s*`##`\s*headings/);
  if (!hd) miss("the `LANDSCAPE.md` heading count");
  else agree(asNum(hd[1]) === h2(landPath), `studies/sdv/METHOD.md: states ${hd[1]} \`##\` headings, ${landPath} has ${h2(landPath)}`);

  const dosDir = R(SDV, "dossiers");
  const dossiers = fs.readdirSync(dosDir).filter((x) => /^D\d.*\.md$/.test(x));
  near(/holds\s+([\d,]+)\s+technical dossiers/, dossiers.length, "the dossier count");
  const tmplH2 = h2(path.join(SDV, "dossiers", "TEMPLATE.md"));
  const tmplNums = text.match(/(Thirteen|Twelve|\d+)\s*because\s*the\s*template's\s*(twelve|thirteen|\d+)\s*numbered\s*sections/);
  if (!tmplNums) miss("the template heading counts");
  else {
    const numbered = fs.readFileSync(R(path.join(SDV, "dossiers", "TEMPLATE.md")), "utf8").split("\n").filter((l) => /^##\s*\d+\./.test(l)).length;
    agree(asNum(tmplNums[1]) === tmplH2, `studies/sdv/METHOD.md: states ${tmplNums[1]} \`##\` headings in TEMPLATE.md, it has ${tmplH2}`);
    agree(asNum(tmplNums[2]) === numbered, `studies/sdv/METHOD.md: states ${tmplNums[2]} numbered template sections, TEMPLATE.md has ${numbered}`);
  }
  const withBlock = dossiers.filter((d) => /^## Machine-readable summary/m.test(fs.readFileSync(path.join(dosDir, d), "utf8"))).length;
  const blk = text.match(/(\d+) of the (\d+)\s+dossiers carry that block/);
  if (!blk) miss("how many dossiers carry a machine block");
  else agree(Number(blk[1]) === withBlock && Number(blk[2]) === dossiers.length, `studies/sdv/METHOD.md: states ${blk[1]} of ${blk[2]} dossiers add the machine block, measured ${withBlock} of ${dossiers.length}`);

  const heads = {}, regRows = {};
  for (const name of ["entities", "software", "people"]) {
    const parsed = CSV.read(R(SDV, "registers", name + ".csv"));
    heads[name] = parsed.header;
    regRows[name] = parsed.records;
    near(new RegExp("`" + name + `\\.csv` + "`\\s*\\((\\d+)"), regRows[name].length, `the ${name}.csv row count`);
  }
  const all = [...regRows.entities, ...regRows.software, ...regRows.people];
  near(/sum\s+to\s+([\d,]+)\s*—\s*the register's canonical active-record/, all.length, "the active-record total");
  near(/Measured across the\s+([\d,]+)\s+active rows/, all.length, "the active-row total in the axes section");
  // "the comments are the output of these, executed before publication" is a claim the file makes about
  // itself, so the transcript is executed rather than re-read: the node block runs in the same interpreter
  // as this checker and each printed line must equal the comment that documents it.
  const blocks = [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]);
  const script = blocks.map((b) => (b.match(/^node -e '([\s\S]*?)'\n?$/) || [])[1]).filter(Boolean)[0];
  if (!script) err("studies/sdv/METHOD.md: the re-measuring transcript no longer holds an executable node block");
  else {
    let printed = null;
    try { printed = execFileSync(process.execPath, ["-e", script], { cwd: ROOT, encoding: "utf8" }).trim().split("\n"); } catch (e) {
      err(`studies/sdv/METHOD.md: its own re-measuring script does not run — ${e.message.split("\n")[0]}`);
    }
    if (printed) {
      const asserted = [...script.matchAll(/\/\/\s*(.+)$/gm)].map((m) => m[1].trim());
      agree(asserted.length === printed.length, `studies/sdv/METHOD.md: the transcript prints ${printed.length} lines and comments ${asserted.length}`);
      for (let i = 0; i < Math.min(asserted.length, printed.length); i++) {
        const got = printed[i].replace(/^[^:]+:\s*/, "").trim();
        agree(got === asserted[i], `studies/sdv/METHOD.md: transcript line ${i + 1} is commented "${asserted[i]}", the corpus prints "${got}"`);
      }
    }
  }
  const bashWants = [
    [/wc -l studies\/sdv\/LANDSCAPE\.md\s*#\s*([\d,]+)/, landLines.length, "the transcript line count"],
    [/grep -c "\^## " studies\/sdv\/LANDSCAPE\.md\s*#\s*(\d+)/, h2(landPath), "the transcript heading count"],
    [/ls studies\/sdv\/dossiers\/D\*\.md \| wc -l\s*#\s*(\d+)/, dossiers.length, "the transcript dossier count"],
    [/tail -n \+2 studies\/sdv\/registers\/entities\.csv \| wc -l\s*#\s*(\d+)/, regRows.entities.length, "the transcript entities count"],
    [/tail -n \+2 studies\/sdv\/registers\/software\.csv \| wc -l\s*#\s*(\d+)/, regRows.software.length, "the transcript software count"],
    [/tail -n \+2 studies\/sdv\/registers\/people\.csv \| wc -l\s*#\s*(\d+)/, regRows.people.length, "the transcript people count"],
    [/head -1 studies\/sdv\/registers\/entities\.csv \| tr -cd , \| wc -c\s*#\s*(\d+)/, heads.entities.length - 1, "the transcript column-separator count"],
    [/grep -c "\^## " studies\/sdv\/dossiers\/TEMPLATE\.md\s*#\s*(\d+)/, tmplH2, "the transcript template heading count"],
    [/grep -rniE '[^\n]*studies\/sdv \| wc -l\s*#\s*(\d+)/, 0, "the transcript residue count"],
  ];
  const bashBlock = blocks.join("\n");
  for (const [re, want, label] of bashWants) {
    const m = bashBlock.match(re);
    if (!m) { miss(label); continue; }
    agree(Number(m[1].replace(/,/g, "")) === want, `studies/sdv/METHOD.md: the transcript comments ${m[1]} for ${label}, the corpus measures ${want}`);
  }
  agree(JSON.stringify(heads.entities) === JSON.stringify(heads.software), "studies/sdv/METHOD.md: calls entities.csv and software.csv one shared header, and they differ");
  near(/share one\s+(\d+)-column header/, heads.entities.length, "the shared header width");
  near(/is\s+a\s+(\d+)-column role schema/, heads.people.length, "the people.csv schema width");
  // The two header enumerations the document quotes have to be real columns, in the real order: that is what
  // makes a dropped or renamed column fail the run instead of quietly leaving a plausible sentence.
  const colRuns = [
    [/header\s*\(`([^`]+)`\s*through/, heads.entities, "entities/software"],
    [/through\s+`([^`]+)`/, heads.entities, "entities/software tail"],
    [/role schema keyed on\s+`([^`]+)`/, heads.people, "people"],
  ];
  for (const [re, hdr, label] of colRuns) {
    const m = text.match(re);
    if (!m) { miss(`the ${label} column enumeration`); continue; }
    const cols = m[1].replace(/…/g, "").split(",").map((s) => s.trim()).filter(Boolean);
    let at = -1, ok = true;
    for (const c of cols) {
      const i = hdr.indexOf(c);
      if (i < 0) { err(`studies/sdv/METHOD.md: the ${label} enumeration names \`${c}\`, which the register header does not have`); ok = false; break; }
      if (i <= at) { err(`studies/sdv/METHOD.md: the ${label} enumeration puts \`${c}\` after a column that follows it in the real header`); ok = false; break; }
      at = i;
    }
    if (ok) figures++;
    if (label === "people") agree(at === cols.length - 1, "studies/sdv/METHOD.md: people.csv is described as keyed on columns that are not its leading ones");
  }
  const st = tally(all, "status");
  const stKeys = Object.keys(st).filter((k) => k !== "active");
  agree(/every row in all three files carries `status = active`/.test(text), "studies/sdv/METHOD.md: does not state the status census of the study registers");
  agree(stKeys.length === 0, `studies/sdv/METHOD.md: claims every study register row is active; other statuses present: ${stKeys.join(", ")}`);

  const conf = tally(all, "confidence");
  const cm = text.match(/\*\*high\s+(\d+),\s*medium\s+(\d+),\s*low\s+(\d+)\*\*/);
  if (!cm) miss("the confidence split");
  else {
    agree(Number(cm[1]) === (conf.high || 0) && Number(cm[2]) === (conf.medium || 0) && Number(cm[3]) === (conf.low || 0),
      `studies/sdv/METHOD.md: states high ${cm[1]} / medium ${cm[2]} / low ${cm[3]}, the registers measure high ${conf.high || 0} / medium ${conf.medium || 0} / low ${conf.low || 0}`);
  }
  const per = text.match(/\(entities\s+(\d+)\/(\d+)\/(\d+),\s*software\s+(\d+)\/(\d+)\/(\d+),\s*people\s+(\d+)\/(\d+)\/(\d+)\)/);
  if (!per) miss("the per-file confidence split");
  else {
    for (const [base, name] of [[1, "entities"], [4, "software"], [7, "people"]]) {
      const t = tally(regRows[name], "confidence");
      const got = [Number(per[base]), Number(per[base + 1]), Number(per[base + 2])];
      agree(got[0] === (t.high || 0) && got[1] === (t.medium || 0) && got[2] === (t.low || 0), `studies/sdv/METHOD.md: states ${name} high/medium/low ${got.join("/")}, the register measures ${(t.high || 0)}/${(t.medium || 0)}/${(t.low || 0)}`);
    }
  }
  const kinds = tally(all, "kind");
  delete kinds["·"];
  const kindList = Object.keys(kinds);
  near(/holds\s+(\d+)\s+distinct values/, kindList.length, "the distinct `kind` count");
  near(/blank on\s+(\d+)\s+rows/, all.length - kindList.reduce((n, k) => n + kinds[k], 0), "the blank-`kind` row count");
  const singletons = kindList.filter((k) => kinds[k] === 1).length;
  agree(new RegExp(`${singletons} of the values occur once`).test(text), `studies/sdv/METHOD.md: does not state that ${singletons} kind values occur once`);
  for (const m2 of text.matchAll(/`([a-z][a-z0-9_-]*)`\s+(\d+),\s*(?=`[a-z][a-z0-9_-]*`\s+\d+)/g)) {
    agree(kinds[m2[1]] === Number(m2[2]), `studies/sdv/METHOD.md: states kind \`${m2[1]}\` ${m2[2]}, the registers hold ${kinds[m2[1]] === undefined ? "no such label" : kinds[m2[1]]}`);
  }
  const lastKind = text.match(/`chip`\s+(\d+);/);
  if (!lastKind) miss("the last label of the kind frequency list");
  else agree(kinds.chip === Number(lastKind[1]), `studies/sdv/METHOD.md: states kind \`chip\` ${lastKind[1]}, the registers hold ${kinds.chip}`);
  for (const odd of ["interface stack (proprietary SerDes)", "in_vehicle_ai_agent", "market-factor"]) {
    agree(odd in kinds, `studies/sdv/METHOD.md: cites \`${odd}\` as a kind label, which the registers no longer hold`);
  }
  near(/`needs_verification`\s+is populated on\s+(\d+)\s+rows/, filled(all, "needs_verification"), "the needs_verification count");
  near(/\((\d+)\s+entities,\s+(\d+)\s+software\)/, filled(regRows.entities, "needs_verification"), "the entities needs_verification count");
  const nv = text.match(/\((\d+)\s+entities,\s+(\d+)\s+software\)/);
  if (nv) agree(Number(nv[2]) === filled(regRows.software, "needs_verification"), `studies/sdv/METHOD.md: states ${nv[2]} software rows need verification, the register holds ${filled(regRows.software, "needs_verification")}`);
  near(/`unresolved`\s+on\s+(\d+)/, filled(all, "unresolved"), "the unresolved count");
  near(/(\d+)\s+rows carry a `maturity_note`/, filled(all, "maturity_note"), "the maturity_note count");

  const corrPath = path.join(SDV, "registers", "corrections.json");
  let corr = null;
  try { corr = JSON.parse(fs.readFileSync(R(corrPath), "utf8")); } catch (e) { err(`corrections.json cannot be parsed: ${e.message}`); }
  if (corr) {
    const para = (text.split("## What `corrections.json` records")[1] || "").split("\n## ")[0];
    const enumerated = [...para.matchAll(/`([a-z_]+)`[\s\n]*(\d+)/g)].map((m2) => [m2[1], Number(m2[2])]);
    const derived = Object.entries(corr).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.length]);
    agree(derived.length === enumerated.length && derived.every(([k, n]) => {
      const hit = enumerated.find((e) => e[0] === k);
      return hit && hit[1] === n;
    }), `studies/sdv/METHOD.md: the corrections.json key census disagrees with the file — stated [${enumerated.map((e) => e.join("=")).join(" ")}], measured [${derived.map((e) => e.join("=")).join(" ")}]`);
    near(/\*\*(\d+)\s+with a status starting with `open`\*\*/, (corr.verification_tasks || []).filter((t) => String(t.status ?? "").startsWith("open")).length, "the open verification tasks");
    near(/(\d+)\s+verification tasks remain\s+`open`/, (corr.verification_tasks || []).filter((t) => String(t.status ?? "").startsWith("open")).length, "the closing open-task figure");
  }
  const layerSection = text.split("**`dossiers/`**")[0];
  const statedCounts = [...layerSection.matchAll(/\((\d{2,3})\)/g)].map((m2) => Number(m2[1]));
  const wantCounts = [];
  for (let i = 1; i <= 18; i++) wantCounts.push(all.filter((r) => String(r.layer ?? "").toUpperCase() === "L" + String(i).padStart(2, "0")).length);
  agree(statedCounts.length === 18, `studies/sdv/METHOD.md: lists ${statedCounts.length} parenthesised layer counts where the eighteen survey layers should give 18`);
  agree(statedCounts.length === wantCounts.length && statedCounts.every((n, i) => n === wantCounts[i]),
    `studies/sdv/METHOD.md: the per-layer counts disagree with the registers — stated [${statedCounts.join(" ")}], measured [${wantCounts.join(" ")}]`);
  agree(statedCounts.reduce((a, b) => a + b, 0) === all.length, "studies/sdv/METHOD.md: its own per-layer counts do not sum to the register total");

  // The document's final claim is a zero: no study file names a document that is not in this repository. The
  // bracket classes in METHOD.md's own probe keep its pattern text from matching itself, so this walk covers
  // the whole corpus including the file that states the rule.
  const DEAD = /C:\/[w]orkspace|\/[m]nt\/|[M]ASTER\.md|[C]ONSOLIDATION\.md|[a]djudications\.md|[b]uild-stats/i;
  const hits = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (/\.(md|csv|json|txt|yaml|yml)$/.test(e.name) && DEAD.test(fs.readFileSync(p, "utf8"))) hits.push(path.relative(ROOT, p).replace(/\\/g, "/"));
    }
  };
  walk(R("studies"));
  agree(hits.length === 0, `studies/sdv/METHOD.md: states that nothing in the study corpus points at a document outside this repository; ${hits.length} file(s) do: ${hits.slice(0, 5).join(", ")}`);
  note("study-method-figures", figures);
}

// ---------- study register-trail figures ----------
// `studies/sdv/LANDSCAPE.md` publishes how the three registers were adjudicated: how many records carry a
// correction trail, how many entries those trails hold, and what `corrections.json` records. Those numbers
// are the audit path a customer follows from a register row back to the dossier that changed it, and until
// now they were hand-maintained: a row gaining a trail left the prose silently short. So they are read from
// the CSVs and the ledger here, the same way every other published figure in this repository is.
function checkStudyTrailFigures() {
  const SDV = path.join("studies", "sdv");
  const land = R(SDV, "LANDSCAPE.md");
  const corrFile = R(SDV, "registers", "corrections.json");
  if (!fs.existsSync(land) || !fs.existsSync(corrFile)) return;
  const text = fs.readFileSync(land, "utf8");
  let corr;
  try { corr = JSON.parse(fs.readFileSync(corrFile, "utf8")); } catch (e) { err(`studies/sdv/registers/corrections.json: unparsable (${e.message}), so its published counts cannot be checked`); return; }
  const num = (s) => Number(String(s).replace(/,/g, ""));
  let figures = 0;
  const agree = (ok, msg) => { if (ok) figures++; else err(msg); };
  const rows = {};
  for (const f of ["entities", "software", "people"]) {
    const rs = readCsv(path.join(SDV, "registers", `${f}.csv`));
    if (!rs) { err(`studies/sdv/registers/${f}.csv is unreadable, so the trail census cannot be computed`); return; }
    rows[f] = rs;
  }
  const all = [...rows.entities, ...rows.software, ...rows.people];
  const active = all.filter((r) => !/retired/i.test(String(r.status || "")));
  const withTrail = active.filter((r) => String(r.corrections || "").trim());
  const entries = withTrail.reduce((n, r) => {
    try { const a = JSON.parse(r.corrections); return n + (Array.isArray(a) ? a.length : 1); } catch { return n + 1; }
  }, 0);
  const withMerge = active.filter((r) => String(r.merged_from || "").trim() || String(r.conflicts_seen || "").trim());
  const openTasks = (corr.verification_tasks || []).filter((t) => /^open\b/i.test(String(t.status)));

  const trail = text.match(/(\d+) active records carry\s*\n?`merged_from`\/`conflicts_seen` and (\d+) carry a `corrections` trail/);
  if (!trail) err("LANDSCAPE.md: no longer states the register-trail census, so the audit path is unpublished");
  else {
    agree(num(trail[1]) === withMerge.length, `LANDSCAPE.md: states ${trail[1]} records carry a merge trail, the registers hold ${withMerge.length}`);
    agree(num(trail[2]) === withTrail.length, `LANDSCAPE.md: states ${trail[2]} records carry a correction trail, the registers hold ${withTrail.length}`);
  }
  const ent = text.match(/(\d+) correction entries in all/);
  if (!ent) err("LANDSCAPE.md: states no correction-entry total");
  else agree(num(ent[1]) === entries, `LANDSCAPE.md: states ${ent[1]} correction entries, the trails hold ${entries}`);
  const led = text.match(/\*\*(\d+) field-correction records over (\d+) distinct ids\*\*/);
  if (!led) err("LANDSCAPE.md: states no field-correction record count");
  else {
    agree(num(led[1]) === (corr.field_corrections || []).length, `LANDSCAPE.md: states ${led[1]} field-correction records, corrections.json holds ${(corr.field_corrections || []).length}`);
    const ids = new Set((corr.field_corrections || []).map((r) => r.id)).size;
    agree(num(led[2]) === ids, `LANDSCAPE.md: states ${led[2]} distinct correction ids, the ledger names ${ids}`);
  }
  const unres = text.match(/\*\*(\d+) fields remain genuinely unresolved\*\*/);
  if (!unres) err("LANDSCAPE.md: states no unresolved-field count");
  else agree(num(unres[1]) === (corr.unresolved_fields || []).length, `LANDSCAPE.md: states ${unres[1]} unresolved fields, corrections.json carries ${(corr.unresolved_fields || []).length}`);
  const scale = text.match(/\*\*([\d,]+) canonical active\s*\nrecords\*\* \((\d+) entities, (\d+) software\/firmware artifacts, (\d+) people\)/);
  if (!scale) err("LANDSCAPE.md: the canonical-active record split is no longer in the form the gate reads");
  else {
    agree(num(scale[1]) === active.length, `LANDSCAPE.md: states ${scale[1]} canonical active records, the registers hold ${active.length}`);
    agree(num(scale[2]) === rows.entities.length, `LANDSCAPE.md: states ${scale[2]} entities, entities.csv has ${rows.entities.length}`);
    agree(num(scale[3]) === rows.software.length, `LANDSCAPE.md: states ${scale[3]} software records, software.csv has ${rows.software.length}`);
    agree(num(scale[4]) === rows.people.length, `LANDSCAPE.md: states ${scale[4]} people, people.csv has ${rows.people.length}`);
  }
  // The `registers/` inventory row of the §1 table, which is the ledger's own shape in one sentence.
  const inv = text.match(/data: \*\*(\d+) field corrections, (\d+) renames, (\d+) retirements, (\d+) drop, (\d+) explicit cross-name merges, (\d+) blocked merges, (\d+) split, (\d+) recovered line, (\d+) link additions, (\d+) verification tasks \((\d+) open\), (\d+) premise corrections, (\d+) dossier-pass follow-ups\*\*/);
  if (!inv) err("LANDSCAPE.md: the corrections.json inventory row is gone, so the ledger cannot be checked against its published shape");
  else {
    const want = [
      (corr.field_corrections || []).length, (corr.renames || []).length, (corr.retire || []).length,
      (corr.drop || []).length, (corr.explicit_merges || []).length, (corr.no_merge_groups || []).length,
      (corr.split_operations || []).length, (corr.recover_lines || []).length, (corr.link_additions || []).length,
      (corr.verification_tasks || []).length, openTasks.length, (corr.premise_corrections || []).length,
      (corr.census_pass_followups || []).length
    ];
    for (let i = 0; i < want.length; i++) {
      agree(num(inv[i + 1]) === want[i], `LANDSCAPE.md: the inventory row states ${inv[i + 1]} for ledger item ${i + 1}, corrections.json holds ${want[i]}`);
    }
  }
  if (!figures) { err("the register-trail gate graded no figure, so its clean exit measured nothing"); return; }
  note("trail-figures", figures);
}

// ---------- anchor line truth ----------
// Whether a citation lands on a line that exists and carries text is measurable from the string and the
// file, so it is an error rather than a warning. A bare basename that also happens to exist in this
// repository binds here silently, and the tell-tale of that mis-binding is a blank target line.
const anchorFileCache = new Map();
function checkAnchorLines() {
  const rows = readCsv("registers/master.csv");
  if (!rows) return;
  let n = 0;
  for (const r of rows) {
    const anchor = String(r.Source_Anchor || "");
    for (const m of anchor.matchAll(/((?:census|studies|annexes|registers|tools|tests)\/[\w\/.\-]+\.(?:md|csv|json|jsonl|py|js|toml|yaml|yml)):(\d+)(?:-(\d+))?/g)) {
      const rel = m[1];
      if (!fs.existsSync(R(rel))) continue;
      if (!anchorFileCache.has(rel)) anchorFileCache.set(rel, fs.readFileSync(R(rel), "utf8").split("\n"));
      const ls = anchorFileCache.get(rel);
      const a = Number(m[2]), b = Number(m[3] || m[2]);
      n++;
      if (a < 1 || b > ls.length) { err(`${r.ID}: anchor '${m[0]}' is past the end of ${rel} (${ls.length} lines)`); continue; }
      let any = false;
      for (let i = a; i <= b; i++) if (String(ls[i - 1] || "").trim()) { any = true; break; }
      if (!any) err(`${r.ID}: anchor '${m[0]}' lands on a blank line in ${rel}`);
    }
  }
  if (!n) { err("no Source_Anchor cites a numbered line in a path this repository holds, so the anchor-line gate measured nothing"); return; }
  note("anchor-lines", n);
}

// ---------- citations into this repository's own mutable source ----------
// A line number into studies/, census/ or annexes/ is a citation of frozen evidence and is checked for
// existence above. A line number into tools/, tests/ or registers/ is a citation of something the
// repository itself edits: the tooling, the tests and the hand-maintained registers all move, and the
// line gate above cannot tell a re-pointed span from a stale one because the new line is usually
// non-blank too. So those three trees are cited by NAME instead: a block heading, a declared symbol,
// or a row identifier. Both forms are resolvable from the file, so a renamed block is an error rather
// than a silently wrong pointer.
function checkMutableAnchors() {
  const rows = readCsv("registers/master.csv");
  if (!rows) return;
  let named = 0;
  for (const r of rows) {
    const anchor = String(r.Source_Anchor || "");
    for (const m of anchor.matchAll(new RegExp(`(?:^|(?<=[ ,;+]))((?:tools|tests|registers)\\/[\\w.\\/-]+\\.(?:md|csv|json|jsonl|py|js|toml|yaml|yml)):(\\d+)`, "g"))) {
      err(`${r.ID}: '${m[0]}' cites a line number in the repository's own mutable source; cite the block heading, the declared symbol, or — for a register — the row identifier`);
    }
    const blocks = [...anchor.matchAll(/(?:^|(?<=[ ,;+]))(tools|tests)\/([\w.-]+\.(?:js|py))(?:,\s*)block '([^']+)'/g)];
    for (const b of blocks) {
      named++;
      const rel = `${b[1]}/${b[2]}`;
      if (!fs.existsSync(R(rel))) { err(`${r.ID}: cites ${rel}, which is not in the repository`); continue; }
      const t = fs.readFileSync(R(rel), "utf8");
      if (!t.includes(`---------- ${b[3]} ----------`)) err(`${r.ID}: '${b[0]}' names no block in ${rel}`);
    }
    const syms = [...anchor.replace(/(?:^|(?<=[ ,;+]))(?:tools|tests)\/[\w.-]+\.(?:js|py)(?:,\s*)block '[^']+'/g, "")
      .matchAll(/(?:^|(?<=[ ,;+]))(tools|tests)\/([\w.-]+\.(?:js|py)),\s+([A-Za-z_$][\w$]*)\b/g)];
    for (const s of syms) {
      named++;
      const rel = `${s[1]}/${s[2]}`;
      if (!fs.existsSync(R(rel))) { err(`${r.ID}: cites ${rel}, which is not in the repository`); continue; }
      const t = fs.readFileSync(R(rel), "utf8");
      if (!new RegExp(`\\b${s[3].replace(/[$]/g, "\\$")}\\b`).test(t)) err(`${r.ID}: '${s[0]}' names ${s[3]}, which ${rel} does not declare`);
    }
    for (const n of anchor.matchAll(/registers\/needs\.csv/g)) {
      const ids = [...anchor.matchAll(/ZRN-\d{3}/g)].map((x) => x[0]);
      if (!ids.length) err(`${r.ID}: cites registers/needs.csv without naming the ZRN identifier it means`);
      for (const id of new Set(ids)) if (!NEED_IDS.has(id)) err(`${r.ID}: cites registers/needs.csv ${id}, which is not a declared need`);
    }
  }
  note("named-source-anchors", named);
}

// ---------- record identifiers are resolved, not remembered ----------
// studies/sdv/METHOD.md asks a reviewer to trust one rule: "a citation is a claim about a file: every
// path, line number and record id is checked against the repository as it exists, not from memory".
// Paths and line numbers were checked here; record ids were not, so the sentence described an intention
// rather than a gate. This closes it: every id-shaped token in the tracked tree must resolve. Two
// resolutions are accepted, and they are accepted in different places. On the normative surface — the
// registers, SRS.md, the annexes, the census and the root documents — only a row that exists counts,
// because a requirement pointing at a retired record is a broken reference whoever reads it. Inside
// studies/, a retired id is additionally accepted where the corpus itself declares it: a live register
// row that names it (`merged_from`, a conflict, a supersession note) or the adjudication ledger's own
// from/to, retire, merge, rename and split records. That is what makes "a residue of stale register ids
// is deliberately left visible" a measurement instead of an excuse: the string must be traceable to the
// row that replaced it. `tools/` and `tests/` are out of scope because they carry fixture ids that name
// no real row, and `registers/allocations.csv` is the ledger of retired identifiers itself — its retired
// lines are the record, not a citation, which is why §4 forbids reusing a number rather than deleting it.
function checkRecordIds() {
  const ID = /\b(?:SW|P|E)-L\d{2}-\d{3}[a-z]?\b|\bL\d{2}-\d{3}[a-z]?\b|\bZRS-[A-Z]{2,4}-\d{3}(?:\.\d+)?\b|\bZRN-\d{3}\b/g;
  const live = new Set();
  const retired = new Set();
  const put = (v) => { const s = String(v == null ? "" : v).trim(); if (s) live.add(s); };
  for (const [f, col] of [["registers/master.csv", "ID"], ["registers/needs.csv", "ID"], ["registers/verification.csv", "ID"],
    ["registers/clauses.csv", "ID"], ["registers/domains.csv", "Code"], ["registers/adopted.csv", "ID"]]) {
    for (const r of readCsv(f) || []) put(r[col]);
  }
  for (const f of ["studies/sdv/registers/entities.csv", "studies/sdv/registers/software.csv", "studies/sdv/registers/people.csv"]) {
    for (const r of readCsv(f) || []) {
      put(r.id);
      for (const [k, v] of Object.entries(r)) {
        if (k === "id" || !v) continue;
        for (const m of String(v).matchAll(ID)) if (m[0] !== r.id) retired.add(m[0]);
      }
    }
  }
  // The ledger's structured succession records, not its prose: a reason string may quote anything.
  let led = null;
  try { led = JSON.parse(fs.readFileSync(R("studies", "sdv", "registers", "corrections.json"), "utf8")); } catch (e) { led = null; }
  if (!led) { err(`corrections.json cannot be parsed, so retired record ids cannot be resolved: ${e.message}`); return; }
  let ledgerRecords = 0;
  const SUCCESSION_KEYS = /^(from|to|id|superseded_by|canonical|record|target|use|plan_canonical)$/;
  const walkLedger = (node) => {
    if (Array.isArray(node)) { for (const x of node) walkLedger(x); return; }
    if (!node || typeof node !== "object") return;
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === "string") { if (SUCCESSION_KEYS.test(k)) { retired.add(v); ledgerRecords++; } }
      else walkLedger(v);
    }
  };
  for (const key of ["renames", "reference_fixes", "explicit_merges", "retire", "split_operations", "canonical_overrides", "field_corrections", "verification_tasks", "unresolved_fields"]) {
    if (led[key]) walkLedger(led[key]);
  }
  if (!ledgerRecords) { err("corrections.json carries no succession record, so retired record ids have nothing to resolve against"); return; }

  const files = [];
  const walk = (dir, depth) => {
    if (depth > 5) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules" || e.name === "tools" || e.name === "tests") continue;
      const full = path.join(dir, e.name);
      const rel = path.relative(ROOT, full).replace(/\\/g, "/");
      if (rel === "registers/allocations.csv") continue;
      if (e.isDirectory()) { walk(full, depth + 1); continue; }
      if (/\.(md|csv|json|jsonl)$/.test(e.name)) files.push(rel);
    }
  };
  walk(ROOT, 0);
  let resolvedLive = 0, resolvedRetired = 0;
  const dangling = [];
  for (const rel of files) {
    const lines = fs.readFileSync(R(rel), "utf8").split("\n");
    const normative = !rel.startsWith("studies/");
    lines.forEach((line, i) => {
      for (const m of line.matchAll(ID)) {
        if (live.has(m[0])) { resolvedLive++; continue; }
        if (!normative && retired.has(m[0])) { resolvedRetired++; continue; }
        dangling.push(`${rel}:${i + 1}: record id ${m[0]} resolves to no row${normative ? " and sits on the normative surface, where a retired id is a broken reference rather than provenance" : ` and no live register row or succession record names it`}`);
      }
    });
  }
  for (const d of dangling.slice(0, 20)) err(d);
  if (dangling.length > 20) err(`... ${dangling.length - 20} more unresolved record identifiers`);
  // Vacuity probe: a scan that found nothing is a measurement failure, not a pass.
  if (!resolvedLive) { err(`the record-identifier gate resolved nothing across ${files.length} files, so it measured no citation`); return; }
  note("record-ids", resolvedLive + resolvedRetired);
  note("record-ids-retired", resolvedRetired);
}

// ---------- every shipped path is licensed, and every glob is used ----------
// REUSE.toml's own comment states the rule: "A file is covered either by its own header or by an entry
// below". Nothing enforced it, so a path added later could ship with no licence at all, and a glob whose
// target had been deleted could survive as dead configuration that still looked like coverage. Both are
// measured here. Dot-files are excluded from the requirement because they are repository machinery rather
// than shipped content, except the three the file names by hand. A scratch file left in the tree is
// refused rather than skipped: an artifact that is not licensed is an artifact that was not meant to ship.
function checkLicenceCoverage() {
  const txt = (p) => { try { return fs.readFileSync(R(p), "utf8"); } catch { return null; } };
  const raw = txt("REUSE.toml");
  if (raw == null) { err("REUSE.toml cannot be read, so licence coverage cannot be measured"); return; }
  const globs = [];
  for (const m of raw.matchAll(/^\s*path\s*=\s*"([^"]+)"/gm)) globs.push(m[1]);
  for (const block of raw.matchAll(/path\s*=\s*\[([^\]]*)\]/gs)) {
    for (const m of block[1].matchAll(/"([^"]+)"/g)) globs.push(m[1]);
  }
  if (!globs.length) { err("REUSE.toml declares no paths, so nothing in this repository is licensed"); return; }
  const toRe = (g) => new RegExp("^" + g.split("/").map((seg) =>
    seg === "**" ? ".*" : seg.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")).join("/") + "$");
  const matchers = globs.map((g) => ({ g, re: toRe(g.endsWith("/**") ? g : g) }));
  const files = [];
  const walk = (dir, depth) => {
    if (depth > 5) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules") continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { walk(full, depth + 1); continue; }
      files.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  };
  walk(ROOT, 0);
  const licensed = new Set([".gitignore", ".editorconfig", ".gitattributes"]);
  let covered = 0;
  const uncovered = [];
  const used = new Set();
  for (const rel of files) {
    const hit = matchers.find((m) => m.re.test(rel) || (licensed.has(rel) && m.g === rel));
    if (hit) { used.add(hit.g); covered++; continue; }
    let head = "";
    try { head = fs.readFileSync(R(rel), "utf8").split("\n").slice(0, 12).join("\n"); } catch { head = ""; }
    if (/SPDX-License-Identifier:/.test(head)) { covered++; continue; }
    if (rel.startsWith(".")) continue;
    uncovered.push(rel);
  }
  for (const u of uncovered.slice(0, 20)) err(`licence: ${u} is covered by no REUSE.toml path and carries no SPDX header`);
  if (uncovered.length > 20) err(`licence: ... ${uncovered.length - 20} more unlicensed paths`);
  for (const m of matchers) if (!used.has(m.g) && !licensed.has(m.g)) err(`licence: REUSE.toml names '${m.g}', which matches no file in this tree — a glob whose target is gone is dead configuration, not coverage`);
  if (!covered) { err(`the licence gate matched no path in ${files.length} files, so it measured nothing`); return; }
  note("licence-paths", files.length);
  note("licence-covered", covered);
}

// ---------- personal data: a published route may be named, a scraped mailbox may not ----------
// The corpus reached supplier organisations through public pages, commit metadata and downloaded
// documents, and all three carry mailboxes. An address is shipped only when the organisation itself
// publishes it as the way to reach a function — sales intake, security contact, a workshop's proposal
// address. An address that reached this register as commit-author or document-author metadata is contact
// data about a person, and the finding it supports is about the organisation, so the domain is kept and
// the local part is withheld. The list is the whole published set: an address absent from it is refused,
// and an entry whose address has left the corpus is refused too, because a stale allowlist reads as
// clearance for anything written into the corpus later.
const CONTACTS = {
  "info@rti.com": "RTI's published company contact, cited in D19 as the only general route to a vendor that publishes no pricing",
  "market_dept@hirain.com": "iNTWORK's site footer sales route, cited in D08 as the only pre-sales channel",
  "purchase@hirain.com": "iNTWORK's site footer purchase route, cited in D08 beside the sales channel",
  "QiankunCommunity@yinwang.com": "Yinwang's developer-community intake, cited in D29 as the published community channel",
  "ci@trustedfirmware.org": "TrustedFirmware-A's machine committer identity, cited in D51 as release-committer evidence",
  "capisecurity@autosar.org": "AUTOSAR CAPI's published security contact, cited in D09 as a governance fact",
  "capi@autosar.org": "AUTOSAR CAPI's functional project address, cited in D09 as the single squashed commit author",
  "bernd.wenzel@asam.net": "ASAM's own published proposal address for its SOVD workshop, cited in D14 as an intake route rather than as authorship"
};

function checkContactData() {
  const files = [];
  const walk = (dir, depth) => {
    if (depth > 5) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules") continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { walk(full, depth + 1); continue; }
      files.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  };
  walk(ROOT, 0);
  // `[A-Za-z]{2,}` at the tail is what keeps `axe-core@4.10.3` and `playwright@1.58.2` out of this sweep:
  // a version pin is a package identity, not a mailbox, and a gate that flags it trains authors to widen it.
  const RE = /[A-Za-z0-9][A-Za-z0-9._+\-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  const seen = new Set();
  let tokens = 0;
  for (const rel of files) {
    if (rel.startsWith("tools/") || rel.startsWith("tests/")) continue;
    let text = null;
    try { text = fs.readFileSync(R(rel), "utf8"); } catch { continue; }
    for (const m of text.matchAll(RE)) {
      tokens++;
      const addr = m[0];
      seen.add(addr);
      if (!CONTACTS[addr]) err(`${rel}: '${addr}' is shipped as contact data for no stated reason — publish it only as an organisation's own published route and name that route in CONTACTS, otherwise withhold the local part and keep the domain`);
    }
  }
  for (const addr of Object.keys(CONTACTS)) if (!seen.has(addr)) err(`CONTACTS names '${addr}', which no shipped file carries — an allowlist entry whose target is gone is clearance without a subject`);
  if (!tokens) { err(`the contact-data gate found no address in ${files.length} files, so it measured nothing`); return; }
  note("contact-mails", seen.size);
}

// ---------- the harness that wrote the corpus is not part of the corpus ----------
// A published study names its method, not its tooling: "retrieved 2026-12-26" is evidence, "WebFetch
// refused" and "so pass 3 does not re-burn turns" describe the machine that produced the sentence. Two
// such strings survived the prose sweep, so the class is now refused tree-wide rather than remembered.
// `tools/` and `tests/` are exempt because the gate's own fixtures must be able to name what it rejects.
const HARNESS = [
  [/\bWebFetch\b/, "names the fetching tool instead of the method"],
  [/\bWebSearch\b/, "names the search tool instead of the method"],
  [/\bturn[- ](?:cap|budget|limit)s?\b/i, "describes the agent harness rather than the subject"],
  [/\bre-?burn(?:ing)? (?:a |my |the )?turns?\b/i, "describes the agent harness rather than the subject"],
  [/\bsub-?agents?\b/i, "describes the authoring process rather than the subject"],
  [/\blane (?:brief|artefact|artifact)s?\b/i, "describes the authoring campaign rather than the subject"],
  [/\bthe brief\b/i, "cites an authoring brief that is not in the repository"],
];
function checkHarnessVocab() {
  const files = [];
  const walk = (dir, depth) => {
    if (depth > 6) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules" || e.name === "tools" || e.name === "tests") continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { walk(full, depth + 1); continue; }
      if (/\.md$/.test(e.name)) files.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  };
  walk(ROOT, 0);
  let hits = 0, graded = 0;
  for (const rel of files) {
    let text = "";
    try { text = fs.readFileSync(R(rel), "utf8"); } catch { continue; }
    graded++;
    text.split("\n").forEach((line, i) => {
      for (const [re, why] of HARNESS) {
        const m = re.exec(line);
        if (m) { hits++; err(`${rel}:${i + 1}: harness vocabulary — ${why}: '${m[0]}'`); }
      }
    });
  }
  if (!graded) { err(`the harness-vocabulary sweep opened no markdown file of ${files.length}, so it measured nothing`); return; }
  note("harness-files", graded);
}

// ---------- the rendered row block says what it is ----------
// GOVERNANCE.md §6 reserves the word `Evidence` for the honesty marker whose only value here is `NOT RUN`.
// A row block that titles its citation `Evidence: <path>` therefore asserts, two lines under a row stating
// that nothing has been run, that the path evidences something — and the document contradicts itself in the
// reader's face. The law is graded against `SRS.md` rather than against `render.js`, so a hand edit of the
// artifact is caught as surely as a change to the tool, and the anchor count is compared with the register
// so a silently dropped label cannot pass by making the offending line disappear.
function checkRenderedLabels() {
  const master = readCsv("registers/master.csv");
  if (!master) { err("registers/master.csv is unreadable, so the rendered anchor count cannot be checked"); return; }
  const srs = fs.existsSync(R("SRS.md")) ? fs.readFileSync(R("SRS.md"), "utf8") : null;
  if (srs === null) { err("SRS.md is absent — the rendered surface cannot be graded"); return; }
  const mislabeled = (srs.match(/^- Evidence:/gm) || []).length;
  if (mislabeled) err(`SRS.md: ${mislabeled} row blocks label their Source_Anchor "Evidence"; the rendered label is "Anchor", because "Evidence" names the honesty marker and nothing else in this document`);
  const withAnchor = master.filter((r) => String(r.Source_Anchor || "").trim()).length;
  const rendered = (srs.match(/^- Anchor: /gm) || []).length;
  if (rendered !== withAnchor) err(`SRS.md renders ${rendered} anchor lines against ${withAnchor} rows that carry a Source_Anchor`);
  if (!/^- \*\*Row labels\.\*\*/m.test(srs)) err("SRS.md renders anchors without stating what the label means; the reading conventions must define it");
  note("srs-anchors", rendered);
}

// ---------- Genesis release baseline ----------
// The Genesis class of a row is a claim about the register, so it is graded here rather than trusted:
// one class per row, classes drawn from the ladder's own declared set, rule tokens the vocabulary actually
// publishes, and metrics that agree with the classification they summarize. Pinned estate references are
// resolved with git at the recorded revision; an absent sibling checkout is reported as a measurement gap
// (same law as the citation gate above), while a revision this workspace holds and a path it does not is a
// defect in the register and fails.
const GEN_PREDICATES = ["predicate-explicit-selection", "predicate-scope-in", "predicate-gate-in",
  "predicate-claim-in", "predicate-part-in", "predicate-method-contains", "predicate-applicability-token",
  "predicate-conjunction", "predicate-default"];
function resolvePinned(repo, revision, p) {
  const dir = path.join(WS, repo);
  if (!fs.existsSync(dir)) return { state: "CHECKOUT-ABSENT" };
  const run = (args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  try { run(["cat-file", "-e", `${revision}^{commit}`]); } catch { return { state: "COMMIT-ABSENT" }; }
  try { return { state: "RESOLVED", bytes: Number(run(["cat-file", "-s", `${revision}:${p}`]).trim()) }; }
  catch { return { state: "PATH-ABSENT" }; }
}
function checkGenesis() {
  const master = readCsv("registers/master.csv") || [];
  const rules = readCsv("registers/genesis-rules.csv");
  const sel = readCsv("registers/genesis-selections.csv");
  const src = readCsv("registers/genesis-sources.csv");
  const cls = readCsv("registers/genesis-classification.csv");
  const alloc = readCsv("registers/genesis-allocation-matrix.csv");
  const trace = readCsv("registers/genesis-traceability.csv");
  const matrix = readCsv("registers/genesis-applicability-matrix.csv");
  const future = readCsv("registers/genesis-future-development.csv");
  const metrics = readCsv("registers/genesis-metrics.csv");
  const tally = readCsv("registers/tally-genesis-class.csv");
  for (const [name, rows] of [["genesis-rules.csv", rules], ["genesis-selections.csv", sel], ["genesis-sources.csv", src],
    ["genesis-classification.csv", cls], ["genesis-allocation-matrix.csv", alloc], ["genesis-traceability.csv", trace],
    ["genesis-applicability-matrix.csv", matrix], ["genesis-future-development.csv", future],
    ["genesis-metrics.csv", metrics], ["tally-genesis-class.csv", tally]]) {
    if (!rows) { err(`registers/${name}: absent, so the Genesis baseline cannot be graded`); return; }
    if (!rows.length) err(`registers/${name}: generated table is empty`);
  }
  if (!master.length || !rules || !sel || !src || !cls) return;
  const metric = (k) => (metrics.find((m) => m.Metric === k) || {}).Value;
  // 1. the class set is what the ladder declares, not what a reader expects
  const classes = [...new Set(rules.map((r) => r.Genesis_Class).filter((c) => c !== "explicit-selection"))]
    .concat(sel.map((s) => s.Genesis_Class)).filter(Boolean);
  const closed = [...new Set(classes)].sort();
  if (closed.length !== 7) err(`registers/genesis-rules.csv: declares ${closed.length} Genesis classes (${closed.join(", ")}); the Genesis directive fixes seven`);
  // 2. rule table integrity
  const orders = rules.map((r) => Number(r.Order));
  if (new Set(orders).size !== orders.length) err("registers/genesis-rules.csv: rule orders repeat, so the ladder is not deterministic");
  if (orders.join(",") !== [...orders].sort((a, b) => a - b).join(",")) err("registers/genesis-rules.csv: rules are not listed in the order the ladder applies them");
  if (rules[rules.length - 1].Predicate !== "predicate-default") err("registers/genesis-rules.csv: the last rule is not the fallback, so a row can fall through unclassified");
  const vocabValues = new Set((readCsv("registers/vocabulary.csv") || []).map((v) => v.Value));
  for (const r of rules) {
    if (!GEN_PREDICATES.includes(r.Predicate)) err(`registers/genesis-rules.csv: ${r.Rule_ID} names predicate '${r.Predicate}', which tools/build.js does not implement`);
    if (!r.Rationale.trim()) err(`registers/genesis-rules.csv: ${r.Rule_ID} states no rationale, so the class it assigns is unarguable`);
    if (r.Predicate === "predicate-applicability-token") {
      for (const t of r.Values.split(";").filter(Boolean)) if (!vocabValues.has(t)) err(`registers/genesis-rules.csv: ${r.Rule_ID} matches token '${t}', which registers/vocabulary.csv does not declare`);
    }
  }
  // 3. exactly one class per row, and only the declared classes
  const ids = new Set(master.map((r) => r.ID));
  const seen = new Map();
  for (const c of cls) {
    if (!ids.has(c.ID)) err(`registers/genesis-classification.csv: ${c.ID} is not a row in registers/master.csv`);
    if (seen.has(c.ID)) err(`registers/genesis-classification.csv: ${c.ID} is classified ${seen.get(c.ID)} and again ${c.Genesis_Class}`);
    if (!closed.includes(c.Genesis_Class)) err(`registers/genesis-classification.csv: ${c.ID} carries class '${c.Genesis_Class}', outside the ladder's set`);
    if (!String(c.Rule_ID || "").trim()) err(`registers/genesis-classification.csv: ${c.ID} states no rule, so its class is unsourced`);
    if (!String(c.Matched_Signal || "").trim()) err(`registers/genesis-classification.csv: ${c.ID} states no matched signal`);
    seen.set(c.ID, c.Genesis_Class);
  }
  for (const r of master) if (!seen.has(r.ID)) err(`registers/genesis-classification.csv: ${r.ID} carries no Genesis class`);
  if (cls.length !== master.length) err(`registers/genesis-classification.csv holds ${cls.length} rows against ${master.length} in registers/master.csv`);
  // 4. selections and sources
  const selIds = new Set();
  for (const s of sel) {
    if (!ids.has(s.ID)) err(`registers/genesis-selections.csv: ${s.ID} is not a register row`);
    if (selIds.has(s.ID)) err(`registers/genesis-selections.csv: ${s.ID} is selected twice`);
    selIds.add(s.ID);
    if (!closed.includes(s.Genesis_Class)) err(`registers/genesis-selections.csv: ${s.ID} class '${s.Genesis_Class}' is outside the ladder's set`);
    if (!s.Decision_Status.trim()) err(`registers/genesis-selections.csv: ${s.ID} carries no decision status`);
    const c = cls.find((x) => x.ID === s.ID);
    if (c && c.Genesis_Class !== s.Genesis_Class) err(`registers/genesis-classification.csv: ${s.ID} classified '${c.Genesis_Class}' against the selection's '${s.Genesis_Class}'`);
    for (const k of String(s.Source_Keys || "").split(",").map((x) => x.trim()).filter(Boolean)) {
      if (!src.some((x) => x.Key === k)) err(`registers/genesis-selections.csv: ${s.ID} cites source key '${k}', which registers/genesis-sources.csv does not declare`);
    }
  }
  const keys = new Set();
  const pinnedSpans = new Map();
  for (const row of master) for (const [, key, spans] of String(row.Source_Anchor || "").matchAll(PIN_REF_RE)) {
    if (!pinnedSpans.has(key)) pinnedSpans.set(key, []);
    if (spans) pinnedSpans.get(key).push({ id: row.ID, spans });
  }
  let resolved = 0, unmeasured = 0;
  for (const s of src) {
    if (keys.has(s.Key)) err(`registers/genesis-sources.csv: source key '${s.Key}' repeats`);
    keys.add(s.Key);
    if (!/^[0-9a-f]{40}$/.test(s.Revision)) err(`registers/genesis-sources.csv: ${s.Key} revision '${s.Revision}' is not a full 40-character object id`);
    if (!s.Path.trim()) err(`registers/genesis-sources.csv: ${s.Key} names no path`);
    const r = resolvePinned(s.Repository, s.Revision, s.Path);
    if (r.state === "RESOLVED") {
      resolved++; note("genesis-refs-resolved");
      if (pinnedSpans.get(s.Key)?.length) {
        try {
          const bytes = execFileSync("git", ["-C", path.join(WS, s.Repository), "show", `${s.Revision}:${s.Path}`], { encoding: "utf8", maxBuffer: 1 << 24 });
          const lines = bytes.split("\n");
          if (lines[lines.length - 1] === "") lines.pop();
          for (const ref of pinnedSpans.get(s.Key)) for (const span of ref.spans.split(",")) {
            const [a, b = a] = span.split("-").map(Number);
            if (!/^\d+(?:-\d+)?$/.test(span) || a < 1 || b < a || b > lines.length) err(`${ref.id}: pinned source '${s.Key}' range ${span} is outside ${lines.length} lines`);
          }
        } catch { err(`registers/genesis-sources.csv: cannot read resolved source '${s.Key}'`); }
      }
    }
    else if (r.state === "CHECKOUT-ABSENT") { unmeasured++; note("genesis-refs-unmeasured"); warn("genesis-ref-unmeasured", `${s.Key}: ${s.Repository} is not in this workspace, so ${s.Path} was not resolved`); continue; }
    else if (STRICT_ESTATE) err(`registers/genesis-sources.csv: ${s.Key} ${s.Repository}@${s.Revision.slice(0, 12)}:${s.Path} is ${r.state} (--strict-estate)`);
    else err(`registers/genesis-sources.csv: ${s.Key} ${s.Repository}@${s.Revision.slice(0, 12)}:${s.Path} is ${r.state}`);
  }
  // 5. the matrices cover exactly the release-scoped rows, and the metrics agree with the classification
  const scoped = cls.filter((c) => c.Release_Scoped === "yes").map((c) => c.ID);
  const scopedClass = new Set(scoped);
  for (const [name, rows] of [["genesis-allocation-matrix.csv", alloc], ["genesis-traceability.csv", trace]]) {
    const listed = new Set(rows.map((r) => r.ID));
    if (listed.size !== rows.length) err(`registers/${name}: an identifier appears twice`);
    for (const id of scoped) if (!listed.has(id)) err(`registers/${name}: release-scoped ${id} is missing`);
    for (const id of listed) if (!scopedClass.has(id)) err(`registers/${name}: ${id} is listed but its class is not release-scoped`);
  }
  const out = cls.filter((c) => c.Release_Scoped !== "yes").map((c) => c.ID);
  if (new Set(future.map((f) => f.ID)).size !== out.length || out.some((id) => !future.some((f) => f.ID === id))) err(`registers/genesis-future-development.csv does not hold exactly the ${out.length} rows outside the release scope`);
  const counts = {};
  for (const c of cls) counts[c.Genesis_Class] = (counts[c.Genesis_Class] || 0) + 1;
  for (const m of matrix) if (Number(m.Rows) !== (counts[m.Genesis_Class] || 0)) err(`registers/genesis-applicability-matrix.csv: ${m.Genesis_Class} states ${m.Rows} rows, the classification holds ${counts[m.Genesis_Class] || 0}`);
  if (matrix.length !== closed.length) err(`registers/genesis-applicability-matrix.csv lists ${matrix.length} classes, the ladder declares ${closed.length}`);
  const sum = tally.reduce((a, t) => a + Number(t.Rows || 0), 0);
  if (sum !== master.length) err(`registers/tally-genesis-class.csv sums to ${sum}, the register holds ${master.length} rows`);
  for (const k of ["rows_total", "rows_exactly_one_class"]) if (Number(metric(k)) !== master.length) err(`registers/genesis-metrics.csv: ${k} states ${metric(k)}, the register holds ${master.length}`);
  if (Number(metric("approved_classes")) !== 0) err(`registers/genesis-metrics.csv: approved_classes is ${metric("approved_classes")}; no approval process exists in this repository, so it must read 0`);
  for (const [cls2, key] of [["genesis-mandatory", "genesis_mandatory"], ["genesis-optional", "genesis_optional"], ["subsequent-product-release", "subsequent_product_release"], ["experimental-research", "experimental_research"], ["hardware-dependent", "hardware_dependent"], ["external-qualification-dependent", "external_qualification_dependent"], ["not-applicable-to-initial-supported-release", "not_applicable_initial_release"]]) {
    if (Number(metric(key)) !== (counts[cls2] || 0)) err(`registers/genesis-metrics.csv: ${key} states ${metric(key)}, the classification holds ${counts[cls2] || 0}`);
  }
  if (Number(metric("release_scoped")) !== scoped.length) err(`registers/genesis-metrics.csv: release_scoped states ${metric("release_scoped")}, the classification holds ${scoped.length}`);
  // 6. nothing may be promoted on the strength of this classification
  for (const c of cls) {
    if (c.Status !== "DRAFT") err(`registers/genesis-classification.csv: ${c.ID} is ${c.Status}; the Genesis baseline is proposed and stays DRAFT until an approval process completes`);
    if (c.Evidence !== "NOT RUN") err(`registers/genesis-classification.csv: ${c.ID} carries Evidence=${c.Evidence}; classification is not evidence`);
  }
  for (const t of trace) {
    if (t.Evidence_Disposition !== "NOT RUN") err(`registers/genesis-traceability.csv: ${t.ID} evidence disposition '${t.Evidence_Disposition}' — nothing has been run`);
    if (/^M[456]$/.test(t.Maturity)) err(`registers/genesis-traceability.csv: ${t.ID} claims maturity ${t.Maturity} while its evidence state is NOT RUN`);
  }
  note("genesis-classes", closed.length);
  stats.genesis = { classes: closed, rows: cls.length, release_scoped: scoped.length, "refs-resolved": resolved, "refs-unmeasured": unmeasured };
}

// ---------- run ----------
checkVocab();
if (ONLY === "--lanes") checkLanes();
else if (ONLY === "--master") { checkMaster(); checkAnchorLines(); checkMutableAnchors(); }
else if (ONLY === "--docs") checkDocs();
else if (ONLY === "--inputs") { /* vocabulary self-checks above */ }
else { checkLanes(); checkMaster(); checkGenerated(); checkGenesis(); checkDocs(); checkAnchorLines(); checkMutableAnchors(); }
if (ONLY === "--docs" || !ONLY) { checkPartTable(); checkCensusDoc(); checkStudyCoupling(); checkGapTallies(); checkLicenceClaims(); checkNotice(); checkReleaseIdentity(); checkReadmeScale(); checkStudyMethod(); checkRecordIds(); checkStudyTrailFigures(); checkLicenceCoverage(); checkContactData(); checkHarnessVocab(); checkRenderedLabels(); }

const byClass = {};
for (const w of warns) { const k = w.split(":")[0]; byClass[k] = (byClass[k] || 0) + 1; }
// A tally alone cannot be acted on, so the report carries up to three examples of each class. Warnings
// are not failures; they are the register's honest residue, and they have to be findable.
const warnSample = {};
for (const w of warns) { const k = w.split(":")[0]; (warnSample[k] = warnSample[k] || []).push(w); }
for (const k of Object.keys(warnSample)) warnSample[k] = warnSample[k].slice(0, 3);
const report = { at: new Date().toISOString(), only: ONLY || "all", errors: errors.length, warnings: warns.length, warningClasses: byClass, stats, estate: { present: ESTATE_REPOS, absent: ESTATE_ABSENT, strict: STRICT_ESTATE } };
try { fs.writeFileSync(R("tools", ".last-check.json"), JSON.stringify({ ...report, errorSample: errors, warnSample }, null, 2) + "\n"); } catch { /* a report is not a verdict */ }

if (errors.length) {
  console.error(`ERRORS (${errors.length}):`);
  for (const e of errors.slice(0, 60)) console.error("  " + e);
  if (errors.length > 60) console.error(`  ... ${errors.length - 60} more`);
}
console.log(`warnings (${warns.length}): ${Object.entries(byClass).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`);
// A clean verdict has to say which layer it actually measured. Without this line a run on a machine that
// holds no estate checkout reads as "citations verified", which is exactly the false assurance this
// repository exists to refuse.
console.log(`estate: ${ESTATE_REPOS.length ? ESTATE_REPOS.join(", ") : "none"} readable · citations unmeasured here: ${stats["citation-unmeasured"] || 0}${ESTATE_ABSENT.length ? ` · absent: ${ESTATE_ABSENT.join(", ")}` : ""}`);
// The comment above the sample is a promise: a tally no one can act on is how an honest residue turns
// into an unfindable one. Print the examples, not just the counts.
for (const k of Object.keys(warnSample).sort()) for (const w of warnSample[k]) console.log("  ~ " + w);
console.log(`measured: ${JSON.stringify({ mode: ONLY || "all", rows: stats.rows || 0, errors: errors.length, docs: stats.docs || 0, "census-figures": stats["census-figures"] || 0, "governance-figures": stats["governance-figures"] || 0, "changelog-figures": stats["changelog-figures"] || 0, "licence-claims": stats["licence-claims"] || 0, "notice-claims": stats["notice-claims"] || 0, "release-identity": stats["release-identity"] || 0, "named-source-anchors": stats["named-source-anchors"] || 0, "readme-figures": stats["readme-figures"] || 0, "study-method-figures": stats["study-method-figures"] || 0, "dossiers-cited": stats["dossiers-cited"] || 0, "layers-cited": stats["layers-cited"] || 0, "record-ids": stats["record-ids"] || 0, "record-ids-retired": stats["record-ids-retired"] || 0, "licence-paths": stats["licence-paths"] || 0, "licence-covered": stats["licence-covered"] || 0, "harness-files": stats["harness-files"] || 0, "srs-anchors": stats["srs-anchors"] || 0, "anchor-lines": stats["anchor-lines"] || 0, "contact-mails": stats["contact-mails"] || 0, "trail-figures": stats["trail-figures"] || 0 })}`);
// A verdict produced without the inputs it claims to grade is not a pass, and it is not the same thing as
// a rule violation either. Exit 2 is reserved for that state: the checker could not measure.
const REQUIRED_INPUTS = ["registers/vocabulary.csv", "registers/domains.csv", "registers/master.csv"];
const unmeasurable = REQUIRED_INPUTS.filter((rel) => {
  if (!fs.existsSync(R(rel))) return true;
  try { CSV.read(R(rel)); return false; } catch { return true; }
});
if (unmeasurable.length) {
  console.error(`CANNOT MEASURE (${unmeasurable.length}): required inputs absent or unparsable`);
  for (const u of unmeasurable) console.error("  " + u);
  process.exit(2);
}
if (errors.length) process.exit(1);
console.log(ONLY === "--inputs" ? "inputs consistent" : "check clean");
