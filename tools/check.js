"use strict";
// SPDX-License-Identifier: Apache-2.0
// check.js — fail-closed validator for the master requirements register.
//
//   node tools/check.js             # vocabulary + inputs + drafts + master + generated tables
//   node tools/check.js --master    # registers/master.csv and its coverage obligations
//   node tools/check.js --drafts    # registers/drafts/*.jsonl only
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
const MODES = ["--drafts", "--master", "--docs", "--inputs"];
const ONLY = argv.find((a) => MODES.includes(a)) || null;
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
const JUDGEMENT = /(adequatw*|appropriatw*|sufficient|as needed|where necessary|reasonablw*|satisfactorw*|if necessary|properly|judgement|judgment|acceptable manner|generally|typically|ideally|should be|expected to|more or less|as appropriate)/i;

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
  const ids = new Set(adopted.map((a) => a.ID));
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
    if (o.authored && !/[\w-]+\.(md|csv|json|jsonl|py|js|mjs|ts|toml|yaml|yml)/.test(anchor)) warn("anchor-weak", `${where}: authored row cites no file path`);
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

function checkCitations(row, where) {
  const anchor = String(row.Source_Anchor || "");
  if (!anchor.trim()) return;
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

// ---------- drafts ----------
function checkDrafts() {
  const dir = R("registers", "drafts");
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".jsonl")).sort()) {
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    if (text.includes("\r\n")) err(`drafts/${f}: CRLF — drafts must use LF endings`);
    if (text.trim() === "") { warn("empty-draft-file", `drafts/${f}: file exists but holds no rows`); continue; }
    const body = text.split("\n");
    if (body[body.length - 1] === "") body.pop(); else err(`drafts/${f}: file must end with a newline`);
    const lane = f.replace(/\.jsonl$/, "");
    const seen = new Set();
    body.forEach((l, i) => {
      const where = `${f}:${i + 1}`;
      let o;
      try { o = JSON.parse(l); } catch (e) { err(`${where}: not valid JSON — ${e.message}`); return; }
      const extra = Object.keys(o).filter((k) => !DRAFT_FIELDS.includes(k));
      if (extra.length) err(`${where}: fields outside the draft contract: ${extra.join(",")}`);
      const minted = Object.keys(o).filter((k) => BUILD_MINTED.includes(k));
      if (minted.length) err(`${where}: draft emits build-minted fields: ${minted.join(",")}`);
      // Must agree with build.js BASIS(), which classifies on the leading letter alone; a stricter
      // pattern here would warn on a two-digit lane such as S10 whose basis build.js does classify.
      if (!/^[AS]/.test(lane)) warn("lane-name", `${f}: lane prefix is not an A* (estate census) or S* (study) lane; basis would be unclassified`);
      if (!DOMAIN_CODES.has(String(o.Domain || "").toUpperCase())) err(`${where}: Domain '${o.Domain}' is not in the catalogue`);
      const g = checkRow(o, where, { draft: true });
      if (g.anchor) checkCitations(o, where);
      for (const k of ["Title", "Requirement"]) {
        const key = `${o.Domain}|${String(o[k] || "").toLowerCase().replace(/\W+/g, " ").trim()}`;
        if (o[k] && seen.has(key)) warn("draft-duplicate", `${where}: repeats an earlier ${k} in ${f}`);
        seen.add(key);
      }
    });
  }
}

// ---------- master ----------
function checkMaster() {
  const rows = readCsv("registers/master.csv");
  if (!rows) { if (!ONLY) return; err("registers/master.csv is absent — run node tools/build.js first"); return; }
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
  const draftDir = R("registers", "drafts");
  for (const f of fs.existsSync(draftDir) ? fs.readdirSync(draftDir).filter((x) => x.endsWith(".jsonl")) : []) {
    for (const l of fs.readFileSync(path.join(draftDir, f), "utf8").split("\n")) {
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
    if (Number(id.split("-")[2]) === 200) err(`allocations.csv: ${id} occupies the reserved separator 200`);
    if (byId.has(id)) err(`allocations.csv: identifier ${id} is allocated twice`);
    if (byKey.has(key)) err(`allocations.csv: key '${key}' is allocated to both ${byKey.get(key)} and ${id}`);
    byId.set(id, key); byKey.set(key, id);
  }
  const laneTitles = new Map();
  const draftDir = R("registers", "drafts");
  for (const f of fs.existsSync(draftDir) ? fs.readdirSync(draftDir).filter((x) => x.endsWith(".jsonl")) : []) {
    const set = new Set();
    for (const l of fs.readFileSync(path.join(draftDir, f), "utf8").split("\n")) {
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
    if (!laneTitles.has(lane)) { err(`${r.ID}: ledger key names lane '${lane}', which has no draft file`); continue; }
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
    "tally-basis.csv", "tally-anchor-grade.csv", "tally-profile.csv", "tally-part.csv", "verification.csv"]) {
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
  expect("tally-gate.csv", parts("tally-gate.csv", "Rows"), master.length);
  expect("tally-owner.csv", parts("tally-owner.csv", "Rows"), master.length);
  expect("tally-scope.csv", parts("tally-scope.csv", "Rows"), master.length);
  expect("tally-method.csv", parts("tally-method.csv", "Rows"), master.length);
  expect("tally-origin.csv", parts("tally-origin.csv", "Rows"), master.length);
  expect("tally-basis.csv", parts("tally-basis.csv", "Rows"), master.length);
  expect("tally-anchor-grade.csv", parts("tally-anchor-grade.csv", "Rows"), master.length);
  expect("tally-part.csv", parts("tally-part.csv", "Rows"), master.length);
  expect("coverage-matrix.csv", parts("coverage-matrix.csv", "Rows"), master.length);
  expect("id-blocks.csv", parts("id-blocks.csv", "Rows"), master.length);
  expect("annexes/domain-part-summary.csv", (readCsv("annexes/domain-part-summary.csv") || []).length ? sum(readCsv("annexes/domain-part-summary.csv"), "Rows") : null, master.length);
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

  const cov = readCsv("annexes/study-coverage.csv");
  if (!cov) err("annexes/study-coverage.csv is absent — study consumption is unproven");
  else if (!cov.length) err("annexes/study-coverage.csv is empty");
  const lin = readCsv("annexes/lineage.csv");
  if (!lin) err("annexes/lineage.csv is absent — adopted rows would be unattributable");
  else {
    const bad = lin.filter((l) => !/^ZRS-/.test(l.ID) || !l.Prior_ID);
    if (bad.length) err(`annexes/lineage.csv: ${bad.length} rows lack an identifier or a prior identifier`);
    if (lin.length !== adopted.length) err(`annexes/lineage.csv holds ${lin.length} rows against ${adopted.length} adopted rows`);
  }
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
    if (!fs.existsSync(f)) continue;
    const text = fs.readFileSync(f, "utf8");
    if (text.includes("\r\n")) err(`${rel}: CRLF — committed documents must use LF endings`);
    for (const [re, why] of STALE) if (re.test(text)) err(`${rel}: ${why} (matched ${String(re).replace(/^\/|\/g$/g, "")})`);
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
  // The table that introduces each file carries its line count too.
  for (const [, n, claimed] of text.matchAll(/\|\s*\[`([\w-]+\.md)`\]\([\w-]+\.md\)\s*\|\s*([\d,]+)\s*\|/g)) {
    if (!files.includes(n)) { err(`census/README.md: the file table lists census/${n}, which is not in the directory`); continue; }
    const real = lineCount(n);
    agree(num(claimed) === real, `census/README.md: census/${n} is stated as ${claimed} lines, it holds ${real}`);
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

  // §5 — the anchor grades must each equal the register's own grade column.
  for (const [, grade, claimed] of text.matchAll(/^\| `(register|measured|cited|documentary)` \| ([\d,]+) \|/gm)) {
    const real = tally("Anchor_grade").get(grade) || 0;
    agree(num(claimed) === real, `GOVERNANCE.md: anchor grade \`${grade}\` is stated as ${claimed} rows, the register grades ${real} rows that way`);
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
    agree(printed.length === 7, `GOVERNANCE.md: the study-file transcript prints ${printed.length} lines, §10 names 7 corpus files`);
    for (const [, name, n] of printed) {
      const real = lines.filter((l) => l.includes(`studies/sdv/${name}`)).length;
      agree(num(n) === real, `GOVERNANCE.md: the transcript prints "${name} ${n}", the same grep now returns ${real}`);
    }
    // The prose says which of these are zero and which are not; that split is the disclosure, so it is
    // checked against the transcript it points at rather than left as a sentence.
    const uncited = printed.filter(([, , n]) => Number(n) === 0).map(([, name]) => name.replace(/^registers\//, ""));
    for (const name of uncited) agree(text.includes(`\`${name}\``), `GOVERNANCE.md: ${name} is uncited in the transcript but not named as such in §10`);
    agree(uncited.length === 4, `GOVERNANCE.md: §10's prose says four study files are cited by no row, the transcript shows ${uncited.length}`);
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
  note("licence-claims", figures);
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

// ---------- run ----------
checkVocab();
if (ONLY === "--drafts") checkDrafts();
else if (ONLY === "--master") checkMaster();
else if (ONLY === "--docs") checkDocs();
else if (ONLY === "--inputs") { /* vocabulary self-checks above */ }
else { checkDrafts(); checkMaster(); checkGenerated(); checkDocs(); }
if (ONLY === "--docs" || !ONLY) { checkPartTable(); checkCensusDoc(); checkStudyCoupling(); checkGapTallies(); checkLicenceClaims(); checkReadmeScale(); }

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
console.log(`measured: ${JSON.stringify({ mode: ONLY || "all", rows: stats.rows || 0, errors: errors.length, docs: stats.docs || 0, "census-figures": stats["census-figures"] || 0, "governance-figures": stats["governance-figures"] || 0, "changelog-figures": stats["changelog-figures"] || 0, "licence-claims": stats["licence-claims"] || 0, "readme-figures": stats["readme-figures"] || 0, "dossiers-cited": stats["dossiers-cited"] || 0, "layers-cited": stats["layers-cited"] || 0 })}`);
if (errors.length) process.exit(1);
console.log(ONLY === "--inputs" ? "inputs consistent" : "check clean");
