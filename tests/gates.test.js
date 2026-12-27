"use strict";
// SPDX-License-Identifier: Apache-2.0
// Fail-closed tests. A validator that only ever passes proves nothing, so each gate in this
// repository is exercised against a deliberately defective input and must refuse it. Every mutation
// is applied to a saved copy of the file's bytes and restored in a finally block, and the restore is
// itself asserted byte-for-byte — a test that could leave the register dirty would be worse than one
// that does not run.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const rel = (p) => path.join(ROOT, p);

function run(nodeArgs, opts) {
  return spawnSync(process.execPath, nodeArgs, { cwd: ROOT, encoding: "utf8", ...opts });
}

// check.js writes its tally to stdout and its error detail to stderr, which is where a reader of a
// failing validator looks. A gate test that read only stdout would assert against the warning census and
// pass or fail for reasons unrelated to the gate under test, so every assertion below takes both streams.
const both = (r) => (r.stdout || "") + (r.stderr || "");

function withMutation(file, mutate, body) {
  const p = rel(file);
  const original = fs.readFileSync(p, "utf8");
  try {
    fs.writeFileSync(p, mutate(original), "utf8");
    return body();
  } finally {
    fs.writeFileSync(p, original, "utf8");
    assert.equal(fs.readFileSync(p, "utf8"), original, `restore failed for ${file}`);
  }
}

// Replace the Nth line of a JSONL lane file through the parsed object, so the test does not depend
// on where a token happens to sit in the line.
function editDraft(text, lineIndex, field, value) {
  const lines = text.split("\n");
  const o = JSON.parse(lines[lineIndex]);
  o[field] = value;
  lines[lineIndex] = JSON.stringify(o);
  return lines.join("\n");
}

const DRAFT = "registers/drafts/S1.jsonl";
const draftLine = () => {
  const t = fs.readFileSync(rel(DRAFT), "utf8").split("\n").filter(Boolean);
  return t.findIndex((l) => JSON.parse(l).Requirement);
};

// ---------- a synthetic estate for the citation-form gates ----------
// Three gates decide what a citation string means: whether a basename is published by more than one
// repository, whether exactly one holds it, and whether the repository a citation names is the one that
// actually holds the path. Asserting those against whatever checkouts happen to sit beside a clone makes the
// gate depend on the machine, and a runner that holds no estate would report a green gate that had measured
// nothing. So the fixture is built here rather than inherited: every estate-prefixed path the lane files cite,
// materialized as an empty file, plus four probe files that create the two-holder, one-holder and wrong-holder
// shapes deliberately. Building it from the citations themselves is what keeps it quiet — a fixture that held
// only the probe files would turn every other `ZARC/…` citation into an error about a repository it can see,
// and a probe would then pass for the wrong reason. The last assertion is the check on that construction: if
// the derivation had missed a path, the fixture is not quiet and the test says so instead of proceeding.
const ESTATE_NAMES = ["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github"];
const FIXTURE_PROBES = [
  "ZARC/probe/zz-estate-probe-ambiguous.md",
  "OAIF/probe/zz-estate-probe-ambiguous.md",
  "OAIF-verification/probe/zz-estate-probe-sole-holder.json",
  "OAIF/probe/zz-estate-probe-held-elsewhere.mjs",
];
const CITED_RE = new RegExp(`((?:${ESTATE_NAMES.join("|")})/[\\w./-]*\\w\\.\\w+)`, "g");
const writeEstateFile = (ws, p) => {
  const full = path.join(ws, p.replace(/[\\:]+$/, ""));
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, "", "utf8");
};
let FIXTURE = null;
function estateFixture() {
  if (FIXTURE) return FIXTURE;
  const ws = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-estate-"));
  const dir = rel("registers/drafts");
  const cited = new Set();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".jsonl")).sort()) {
    for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n").filter(Boolean)) {
      const anchor = String(JSON.parse(line).Source_Anchor || "");
      for (const t of anchor.split(/\s\+\s|,\s/)) for (const m of t.matchAll(CITED_RE)) cited.add(m[1].replace(/:.*$/, ""));
    }
  }
  assert.ok(cited.size > 20, `the lane files yielded ${cited.size} estate-prefixed citations — the derivation is broken, not empty`);
  for (const p of [...cited, ...FIXTURE_PROBES]) writeEstateFile(ws, p);
  // The extraction above is a guess about the checker's own token rules, so the fixture is repaired against
  // the measurement rather than against the guess: whatever the checker still calls an unresolvable path is
  // added and the run is repeated. The repair reads `tools/.last-check.json`, which carries every error,
  // because the console listing is capped and a capped list would converge on a partial fixture. Three
  // rounds, then the failure names what is left.
  let quiet = run(["tools/check.js", "--drafts"], { env: { ...process.env, ZARC_WORKSPACE: ws } });
  for (let round = 0; quiet.status !== 0 && round < 3; round++) {
    const report = JSON.parse(fs.readFileSync(rel("tools", ".last-check.json"), "utf8"));
    const missed = (report.errorSample || []).map((e) => (/citation does not resolve: '([\w./-]+)'/.exec(e) || /wrong prefix: '([\w./-]+)'/.exec(e) || [])[1]).filter(Boolean);
    if (!missed.length) break;
    for (const p of missed) writeEstateFile(ws, p);
    quiet = run(["tools/check.js", "--drafts"], { env: { ...process.env, ZARC_WORKSPACE: ws } });
  }
  if (quiet.status !== 0) {
    fs.rmSync(ws, { recursive: true, force: true });
    assert.fail(`the synthetic estate is not quiet, so a probe could pass for an unrelated reason:\n${both(quiet).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 12).join("\n")}`);
  }
  FIXTURE = ws;
  process.on("exit", () => fs.rmSync(FIXTURE, { recursive: true, force: true }));
  return FIXTURE;
}
const estateEnv = () => ({ ...process.env, ZARC_WORKSPACE: estateFixture() });
// The row under test, addressed by name: an assertion on the exit status alone can be satisfied by an
// unrelated error, so every citation probe matches its own row's message.
const rowAt = (i) => `S1\\.jsonl:${i + 1}`;
const rx = (s) => new RegExp(s);

test("build --verify refuses a generated table edited by hand, and rebuild restores it", () => {
  const f = "registers/master.csv";
  const original = fs.readFileSync(rel(f), "utf8");
  fs.writeFileSync(rel(f), original.replace(/\n$/, "\nZRS-MET-900,MET,1,Drift Probe,x,y,z,Review,D,Core,Quality Owner,P,ALL / ALL_PROFILES,,DRAFT,NOT RUN,AUTHORED,estate-census,studies/sdv/LANDSCAPE.md:1,cited,,\n"), "utf8");
  try {
    const drift = run(["tools/build.js", "--verify"]);
    assert.equal(drift.status, 3, `drift gate exited ${drift.status}: ${drift.stdout}${drift.stderr}`);
    assert.match(drift.stdout + drift.stderr, /drift/i);
  } finally {
    const rebuild = run(["tools/build.js"]);
    assert.equal(rebuild.status, 0, `rebuild after probe failed: ${rebuild.stdout}${rebuild.stderr}`);
    assert.equal(fs.readFileSync(rel(f), "utf8"), original, "build did not restore master.csv byte-for-byte");
  }
  assert.equal(run(["tools/build.js", "--verify"]).status, 0, "drift gate still red after rebuild");
});

test("render --verify refuses an edited SRS.md and re-render restores it", () => {
  const f = "SRS.md";
  const original = fs.readFileSync(rel(f), "utf8");
  fs.writeFileSync(rel(f), original.replace(/\n$/, "\n\nManually inserted sentence.\n"), "utf8");
  try {
    const drift = run(["tools/render.js", "--verify"]);
    assert.equal(drift.status, 3, `render drift gate exited ${drift.status}`);
  } finally {
    assert.equal(run(["tools/render.js"]).status, 0, "re-render failed");
    assert.equal(fs.readFileSync(rel(f), "utf8"), original, "render did not restore SRS.md byte-for-byte");
  }
});

test("the checker refuses a requirement that asserts a named approval", () => {
  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Requirement", "The register shall record that the change was approved by J. Doe before release."),
    () => run(["tools/check.js", "--drafts"]));
  assert.equal(out.status, 1, `approval claim accepted: ${both(out)}`);
  assert.match(both(out), /asserts an approval or completed act/);
});

test("the checker refuses a profile value the vocabulary does not declare", () => {
  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Profile", "P-DEFINITELY-NOT-DECLARED"),
    () => run(["tools/check.js", "--drafts"]));
  assert.equal(out.status, 1, `invented profile accepted: ${both(out)}`);
  assert.match(both(out), /neither a declared combination/);
});

test("the checker refuses a requirement carrying two obligations", () => {
  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Requirement",
    "The build shall reject an undeclared token and the register shall list every rejected token in its report."),
    () => run(["tools/check.js", "--drafts"]));
  assert.equal(out.status, 1, `double obligation accepted: ${both(out)}`);
  assert.match(both(out), /Requirement has 2 'shall'/);
});

test("the checker refuses an unknown stakeholder need reference", () => {
  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Needs", "ZRN-999"),
    () => run(["tools/check.js", "--drafts"]));
  assert.equal(out.status, 1, `unknown need accepted: ${both(out)}`);
  assert.match(both(out), /unknown need/);
});

// ---------- citation law: the doubled, ambiguous and mis-prefixed forms ----------
// These three classes are the ones a register accumulates silently: a citation that contains a whole
// second path still "resolves" under a substring test, and a bare filename that two repositories publish
// resolves to whichever checkout happened to be indexed first. Each mutation must be refused, and each is
// proved against the synthetic estate built above so the verdict does not depend on which repositories the
// machine running this suite happens to hold.

test("the checker refuses a citation that repeats a repository name inside the path", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Source_Anchor",
    "docs/architecture/ZARC/docs/architecture/interfaces.csv:12"), () => run(["tools/check.js", "--drafts"], { env: estateEnv() }));
  assert.equal(out.status, 1, `doubled citation accepted: ${both(out)}`);
  assert.match(both(out), rx(`${rowAt(i)}: citation repeats the repository name 'ZARC' inside the path`));
});

test("the checker refuses a bare filename that two repositories publish", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Source_Anchor", "zz-estate-probe-ambiguous.md:4"),
    () => run(["tools/check.js", "--drafts"], { env: estateEnv() }));
  assert.equal(out.status, 1, `ambiguous citation accepted: ${both(out)}`);
  // The fixture publishes this basename under ZARC and under OAIF, so the count in the message is the gate's
  // evidence rather than a guess: two files were found and the row named neither repository.
  assert.match(both(out), rx(`${rowAt(i)}: citation names no repository and 2 files match 'zz-estate-probe-ambiguous\\.md'`));
});

test("a repository prefix that does not hold the file is a wrong prefix, not a resolution", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Source_Anchor", "ZARC/probe/zz-estate-probe-held-elsewhere.mjs:120"),
    () => run(["tools/check.js", "--drafts"], { env: estateEnv() }));
  assert.equal(out.status, 1, `mis-prefixed citation accepted: ${both(out)}`);
  assert.match(both(out), rx(`${rowAt(i)}: citation has the wrong prefix: 'ZARC/probe/zz-estate-probe-held-elsewhere\\.mjs' exists as OAIF/probe/zz-estate-probe-held-elsewhere\\.mjs`));
});

test("a citation naming one holder is a warning about form, never an error about truth", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = draftLine();
  const out = withMutation(DRAFT, (t) => editDraft(t, i, "Source_Anchor", "zz-estate-probe-sole-holder.json:3"),
    () => run(["tools/check.js", "--drafts"], { env: estateEnv() }));
  assert.equal(out.status, 0, `sole-holder citation rejected: ${both(out)}`);
  // The class alone would prove nothing — it is already non-zero from live rows — so assert this row's
  // own warning line, which names the single holder the bare path resolves to.
  assert.match(both(out), rx(`${rowAt(i)}: 'zz-estate-probe-sole-holder\\.json' resolves only in OAIF-verification; write it as 'OAIF-verification/probe/zz-estate-probe-sole-holder\\.json'`));
});

// The one citation defect a machine without the estate must still refuse: a path written against this
// repository's own tree is measurable here, so its absence is the finding rather than a gap in coverage.
// Asserted twice on purpose — with the estate visible and with a workspace holding nothing — because the
// failure mode being guarded is a runner reporting a clean citation layer that it never measured.
test("an in-repo citation that does not resolve is an error on any machine", () => {
  const i = draftLine();
  const mutate = (t) => editDraft(t, i, "Source_Anchor", "studies/sdv/dossiers/D99-no-such-dossier.md:10");
  const here = withMutation(DRAFT, mutate, () => run(["tools/check.js", "--drafts"]));
  assert.equal(here.status, 1, `broken in-repo citation accepted: ${both(here)}`);
  assert.match(both(here), rx(`${rowAt(i)}: citation does not resolve in this repository: 'studies/sdv/dossiers/D99-no-such-dossier\\.md'`));
  const bare = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-bare-"));
  try {
    const nowhere = withMutation(DRAFT, mutate, () => run(["tools/check.js", "--drafts"], { env: { ...process.env, ZARC_WORKSPACE: bare } }));
    assert.equal(nowhere.status, 1, `an estate-less machine excused a broken in-repo citation: ${both(nowhere)}`);
    assert.match(both(nowhere), rx(`${rowAt(i)}: citation does not resolve in this repository`));
  } finally {
    fs.rmSync(bare, { recursive: true, force: true });
  }
});

// ---------- the demand spine ----------

test("the spine gate refuses a row that serves no stakeholder need", () => {
  const f = "registers/master.csv";
  const original = fs.readFileSync(rel(f), "utf8");
  const lines = original.split("\n");
  const hdr = lines[0].split(",");
  const ni = hdr.indexOf("Needs");
  // Choose a row whose need comes from its lane, not from needs-bindings.csv, so blanking it leaves the
  // register internally consistent and isolates the gate under test.
  const bind = new Set((fs.readFileSync(rel("registers/needs-bindings.csv"), "utf8").match(/^ZRS-[A-Z]{2,4}-\d{3}/gm) || []));
  const idx = lines.findIndex((l, n) => n > 0 && l.startsWith("ZRS-") && !bind.has(l.slice(0, l.indexOf(","))) && (() => {
    const o = CSVLINE(l, hdr); return o && o.Needs; })());
  assert.ok(idx > 0, "no lane-bound row found to probe — the spine would be untested, not passing");
  const o = CSVLINE(lines[idx], hdr);
  o.Needs = "";
  lines[idx] = hdr.map((h) => o[h]).join(",");
  fs.writeFileSync(rel(f), lines.join("\n"), "utf8");
  try {
    const out = run(["tools/check.js", "--master"]);
    assert.equal(out.status, 1, `unbound row accepted: ${both(out)}`);
    assert.match(both(out), /serves no stakeholder need/);
  } finally {
    assert.equal(run(["tools/build.js"]).status, 0, "rebuild after spine probe failed");
    assert.equal(fs.readFileSync(rel(f), "utf8"), original, "build did not restore master.csv byte-for-byte");
  }
});

test("the spine gate refuses a binding above the three-need ceiling", () => {
  const f = "registers/needs-bindings.csv";
  // Four declared need ids, read from the need register rather than written here, so the probe cannot
  // become an unknown-need failure dressed up as a ceiling failure.
  const needs = fs.readFileSync(rel("registers/needs.csv"), "utf8").split("\n").slice(1)
    .map((l) => /^ZRN-\d{3}/.exec(l)).filter(Boolean).map((m) => m[0]).slice(0, 4);
  assert.equal(needs.length, 4, "needs.csv yielded fewer than four ids — the ceiling would be untested, not passing");
  const out = withMutation(f, (t) => {
    const lines = t.split("\n");
    const id = lines[1].split(",")[0];
    lines[1] = `${id},"${needs.join(", ")}",Probe against the three-need ceiling`;
    return lines.join("\n");
  }, () => run(["tools/check.js", "--master"]));
  assert.equal(out.status, 1, `over-bound row accepted: ${both(out)}`);
  assert.match(both(out), new RegExp(`binds ${needs.length} needs; the spine allows three`));
});

// The other limb of the same gate: a binding register that disagrees with the rows it claims to complete.
// Without it, needs-bindings.csv becomes a second source of truth the register cannot be audited against.
test("the spine gate refuses a binding that contradicts the row it completes", () => {
  const f = "registers/needs-bindings.csv";
  const b = fs.readFileSync(rel(f), "utf8").split("\n");
  const id = b[1].split(",")[0];
  // A declared need this row provably does not serve, so the refusal can only come from the agreement
  // limb of the gate and not from an unknown-id typo in the probe itself.
  const declared = fs.readFileSync(rel("registers/needs.csv"), "utf8").split("\n").slice(1)
    .map((l) => /^ZRN-\d{3}/.exec(l)).filter(Boolean).map((m) => m[0]);
  const hdr = fs.readFileSync(rel("registers/master.csv"), "utf8").split("\n")[0].split(",");
  const row = fs.readFileSync(rel("registers/master.csv"), "utf8").split("\n")
    .find((l) => l.startsWith(id + ",")) || "";
  const serves = new Set(CSVLINE(row, hdr) ? (CSVLINE(row, hdr).Needs || "").split(",").map((s) => s.trim()) : []);
  const other = declared.find((n) => !serves.has(n));
  assert.ok(other, `no declared need outside ${id}'s own — the contradiction gate would be untested`);
  const out = withMutation(f, (t) => {
    const lines = t.split("\n");
    lines[1] = `${id},"${other}",A need the register does not say this row serves`;
    return lines.join("\n");
  }, () => run(["tools/check.js", "--master"]));
  assert.equal(out.status, 1, `contradicting binding accepted: ${both(out)}`);
  assert.match(both(out), new RegExp(`${id}: (register says it serves|the lane states Needs)`));
});

// ---------- the identifier ledger ----------

test("the ledger gate refuses an allocation whose key no longer describes its row", () => {
  const f = "registers/allocations.csv";
  const out = withMutation(f, (t) => {
    const lines = t.split("\n");
    const i = lines.findIndex((l, n) => n > 0 && l.includes("#"));
    lines[i] = lines[i].replace(/#.+/, "#A Title That Belongs To No Row");
    return lines.join("\n");
  }, () => run(["tools/check.js", "--master"]));
  assert.equal(out.status, 1, `mis-keyed allocation accepted: ${both(out)}`);
  assert.match(both(out), /ledger key says the sentence is titled/);
});

test("an authored row without a ledger line is positional, and the gate says so", () => {
  const f = "registers/allocations.csv";
  const out = withMutation(f, (t) => t.split("\n")[0] + "\n", () => run(["tools/check.js", "--master"]));
  assert.equal(out.status, 1, "an emptied ledger passed as a clean register");
  assert.match(both(out), /has no allocation line/);
});

// ---------- what the checker must refuse about itself ----------
// These three gates protect the documents and the toolchain rather than the rows. Without them a stale
// sentence can outlive the register it describes, and a run on a machine without the estate can be read as
// a citation verdict.

test("a hand-typed row total in a document is refused against the register", () => {
  const f = "GOVERNANCE.md";
  const out = withMutation(f, (t) => t.replace(/1,183 rows/, "1,164 rows"), () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `a stale total passed as prose: ${both(out)}`);
  assert.match(both(out), /states '1,164 rows' but the register holds 1,183 rows/);
});

test("the part table in TAXONOMY.md is compared with the register, part by part", () => {
  const f = "TAXONOMY.md";
  const out = withMutation(f, (t) => t.replace(/^\| 7 \| [^|]*\| 39 \|$/m, "| 7 | What does a person actually see and do, and how long until their first working result? | 99 |"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `an edited part count passed: ${both(out)}`);
  assert.match(both(out), /part 7 is stated as 99 rows, the register holds 39/);
});

test("the generator sorts by code unit, not by locale collation", () => {
  // The sort key of a generated table is the byte order of a committed artifact. `localeCompare` consults
  // the runtime's ICU data, so its presence would make the drift gate depend on the host rather than the data.
  for (const f of ["tools/build.js", "tools/render.js", "tools/check.js"]) {
    assert.ok(!/localeCompare\(/.test(fs.readFileSync(rel(f), "utf8")), `${f} sorts by collation; generated bytes would depend on the host`);
  }
});

test("an estate that is not in this workspace is a measurement gap, never a defect", () => {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), "no-estate-"));
  // Which branch this machine is on is a fact about the machine, so it is measured rather than assumed, and
  // both branches are asserted: a suite that quietly accepted either outcome would not notice the day the
  // gap logic stops distinguishing them.
  const ws = process.env.ZARC_WORKSPACE ? path.resolve(process.env.ZARC_WORKSPACE) : path.resolve(ROOT, "..");
  const estateHere = ESTATE_NAMES.filter((n) => fs.existsSync(path.join(ws, n)));
  try {
    const lenient = run(["tools/check.js", "--master"], { env: { ...process.env, ZARC_WORKSPACE: empty } });
    assert.equal(lenient.status, 0, `missing checkouts were reported as register errors: ${both(lenient)}`);
    assert.match(both(lenient), /citations unmeasured here: [1-9]/);
    assert.match(both(lenient), new RegExp(`absent: ${ESTATE_NAMES.map((n) => n.replace(/\./g, "\\.")).join(", ")}`));
    const strict = run(["tools/check.js", "--master", "--strict-estate"], { env: { ...process.env, ZARC_WORKSPACE: empty } });
    assert.equal(strict.status, 1, "--strict-estate passed a run that measured no estate citation");
    assert.match(both(strict), /--strict-estate was given/);
    const local = run(["tools/check.js", "--master"]);
    assert.equal(local.status, 0, `the run on this machine regressed: ${both(local)}`);
    // Matched against the estate line alone: `absent` is also a warning-class suffix in this report, so a
    // bare substring test on the whole output would fail for a reason that has nothing to do with the gate.
    const estateLine = (out) => (both(out).split("\n").find((l) => l.startsWith("estate:")) || "estate line absent from the report");
    if (estateHere.length === ESTATE_NAMES.length) {
      assert.match(estateLine(local), /citations unmeasured here: 0/);
      assert.doesNotMatch(estateLine(local), / · absent: /);
    } else {
      assert.match(estateLine(local), /citations unmeasured here: [1-9]/);
      assert.match(estateLine(local), / · absent: /);
    }
  } finally {
    fs.rmSync(empty, { recursive: true, force: true });
  }
});

// The document gates below perturb a published figure rather than a register row, because their whole
// purpose is to refuse prose that disagrees with the data. A mutation of the register would exercise the
// register gates instead and could leave this class of defect untested. The perturbation is always "+1 to
// the number the gate reads", never a literal value, so a test cannot go red merely because a row was added.
function bump(text, re, why) {
  const m = re.exec(text);
  assert.ok(m, `the probe target is gone from the document: ${String(re)} (${why})`);
  const d = /\d[\d,]*/.exec(m[0]);
  assert.ok(d, `no number to perturb inside ${String(re)}`);
  const start = m.index + d.index;
  const wrong = String(Number(d[0].replace(/,/g, "")) + 1);
  return { text: text.slice(0, start) + wrong + text.slice(start + d[0].length), wrong };
}

test("the docs gate refuses a census coupling figure the register does not support", () => {
  const source = fs.readFileSync(rel("census/README.md"), "utf8");
  const m = /([\d,]+) register rows carry ([\d,]+) anchors/.exec(source);
  assert.ok(m, "the row/anchor coupling sentence is gone from census/README.md");
  const wrong = String(Number(m[1].replace(/,/g, "")) + 1);
  const out = withMutation("census/README.md", (t) => t.replace(m[0], `${wrong} register rows carry ${m[2]} anchors`),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `a wrong census coupling figure passed the docs gate:\n${both(out)}`);
  const g = both(out).match(new RegExp(`census/README\\.md: states ${wrong} rows carrying ${m[2]} anchors, the register holds (\\d+) rows carrying (\\d+) anchors`));
  assert.ok(g, `the census coupling figure was refused for some reason other than the row count:\n${both(out)}`);
  assert.notEqual(Number(g[1]), Number(wrong), "the gate reported the perturbed figure as its own measurement");
  assert.equal(Number(g[1]), Number(m[1].replace(/,/g, "")), "the gate's recount disagrees with the unmutated document it claims to check");
  assert.equal(Number(g[2]), Number(m[2].replace(/,/g, "")), "the gate's anchor recount disagrees with the committed register");
});

test("the docs gate refuses a census file table that misstates its own directory", () => {
  const mutated = bump(fs.readFileSync(rel("census/README.md"), "utf8"), /\| \[`studio\.md`\]\(studio\.md\) \| \d+ \|/, "studio line count");
  const out = withMutation("census/README.md", () => mutated.text, () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `a wrong census line count passed the docs gate:\n${both(out)}`);
  assert.match(both(out), new RegExp(`census/README\\.md: census/studio\\.md is stated as ${mutated.wrong} lines, it holds \\d+`));
});

test("the docs gate refuses governance tallies the registers disagree with", () => {
  const probes = [
    ["an anchor grade", /\| `measured` \| \d+ \|/, /anchor grade `measured` is stated as (\d+) rows, the register grades (\d+) rows/],
    ["a vocabulary kind count", /\| profile \| \d+ \|/, /kind `profile` is stated as (\d+) values, the register has (\d+)/],
    ["the multi-obligation bar", /\d+ rows state more than one obligation/, /(\d+) for "rows_multi_obligation" disagrees with registers\/defect-metrics\.csv \((\d+)\)/],
    ["the honesty marker census", /`DRAFT` [\d,]+ of [\d,]+/, /states `DRAFT` ([\d,]+) of [\d,]+, the register holds (\d+) of/],
  ];
  const source = fs.readFileSync(rel("GOVERNANCE.md"), "utf8");
  for (const [what, target, expected] of probes) {
    const mutated = bump(source, target, what);
    const out = withMutation("GOVERNANCE.md", () => mutated.text, () => run(["tools/check.js", "--docs"]));
    assert.equal(out.status, 1, `the docs gate accepted a wrong ${what}:\n${both(out)}`);
    const m = both(out).match(expected);
    assert.ok(m, `the wrong ${what} was refused for some reason other than the figure:\n${both(out)}`);
    assert.equal(Number(m[1]), Number(mutated.wrong), `the gate reported ${m[1]} for a figure perturbed to ${mutated.wrong}`);
    assert.notEqual(Number(m[1].replace(/,/g, "")), Number(m[2].replace(/,/g, "")), "the gate called a figure wrong while agreeing with the register");
  }
});

test("a vocabulary kind published under the wrong Set is refused", () => {
  const out = withMutation("GOVERNANCE.md", (t) => t.replace("| role | 11 | `owner` |", "| role | 11 | `role` |"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `a kind published under a Set the register does not use passed the docs gate:\n${both(out)}`);
  assert.match(both(out), /kind `role` is published under Set `role`, the register files it under `owner`/);
});

test("the docs gate refuses a changelog gap count the register no longer holds", () => {
  const source = fs.readFileSync(rel("CHANGELOG.md"), "utf8");
  const probes = [
    ["the applicability count", /^- \d+ rows state `Applicability`/m, /"rows_applicability_out_of_grammar"/],    ["the split-candidate count", /\d+ of those are declared split candidates/, /"rows_split_candidate"/],
    ["the claim-scope count", /^- \d+ authored rows state no `Claim_scope`/m, /"rows_claim_scope_absent"/],
  ];
  for (const [what, re, expected] of probes) {
    const m = re.exec(source);
    assert.ok(m, `the probe target is gone from CHANGELOG.md: ${String(re)} (${what})`);
    const digits = /\d+/.exec(m[0]);
    const wrong = String(Number(digits[0]) + 7);
    const patched = m[0].slice(0, digits.index) + wrong + m[0].slice(digits.index + digits[0].length);
    const out = withMutation("CHANGELOG.md", (t) => t.replace(m[0], patched), () => run(["tools/check.js", "--docs"]));
    assert.equal(out.status, 1, `the docs gate accepted ${what} perturbed to ${wrong}:\n${both(out)}`);
    assert.match(both(out), expected, `${what} was refused for some reason other than the count`);
    assert.match(both(out), new RegExp(`states ${wrong} for`) , `${what}: the gate did not report the figure it refused`);
  }
});

test("the docs gate refuses a study transcript whose printed output no longer reproduces", () => {
  const source = fs.readFileSync(rel("GOVERNANCE.md"), "utf8");
  const at = source.indexOf("grep -c 'LANDSCAPE");
  assert.notEqual(at, -1, "GOVERNANCE.md §10 no longer carries the LANDSCAPE transcript, so the gate below would prove nothing");
  const m = /\n(\d+)/.exec(source.slice(at, at + 200));
  assert.ok(m, "the LANDSCAPE transcript shows no output line to check");
  const wrong = Number(m[1]) + 3;
  const out = withMutation("GOVERNANCE.md", (t) => {
    const i = t.indexOf("grep -c 'LANDSCAPE");
    const mm = /\n(\d+)/.exec(t.slice(i, i + 200));
    return t.slice(0, i + mm.index + 1) + String(wrong) + t.slice(i + mm.index + 1 + mm[1].length);
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(out.status, 1, `a stale transcript output passed the docs gate:\n${both(out)}`);
  assert.match(both(out), new RegExp(`the LANDSCAPE transcript prints ${wrong}, the same grep now returns \\d+`));

  const fileLine = withMutation("GOVERNANCE.md", (t) => t.replace("registers/corrections.json 3", "registers/corrections.json 9"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(fileLine.status, 1, `a wrong study-file count in the transcript passed the docs gate:\n${both(fileLine)}`);
  assert.match(both(fileLine), /the transcript prints "registers\/corrections\.json 9", the same grep now returns \d+/);

  // The vacuity probe: if the transcript cannot be located, the gate must say so rather than skip quietly.
  const gone = withMutation("GOVERNANCE.md", (t) => t.replace("grep -c 'LANDSCAPE", "grep -cX LANDSCAPE"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(gone.status, 1, `the transcript gate passed while matching nothing:\n${both(gone)}`);
  assert.match(both(gone), /GOVERNANCE\.md: §10 carries no "LANDSCAPE" transcript/);
});

test("a document's relative links resolve from that document, and a dead one is an error", () => {
  // Positive control first: census/README.md links to its siblings by bare name, which resolves from the
  // root only by accident on a case-insensitive filesystem. A clean run therefore proves the resolution is
  // document-relative; without it the negative below could pass because the whole check had been skipped.
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed documents do not pass their own link gate:\n${both(clean)}`);

  const dead = withMutation("census/README.md", (t) => t.replace("| [`studio.md`](studio.md) |", "| [`studio.md`](zz-not-a-census-file.md) |"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(dead.status, 1, `a dead link inside census/ passed the docs gate:\n${both(dead)}`);
  assert.match(both(dead), /census\/README\.md: link target does not exist: zz-not-a-census-file\.md/);

  // The case probe is the one that only bites on a case-insensitive filesystem, which is where the author's
  // own machine is most likely to accept a link the Linux legs would then refuse. It is asserted with the
  // same message on both: a gate that reports "does not exist" on Linux and "wrong case" on Windows would
  // send a reader to the wrong file, and an assertion that accepts only the Windows wording is what made
  // this suite red on the ubuntu legs while green everywhere else.
  const cased = withMutation("README.md", (t) => t.replace("[`SRS.md`](SRS.md)", "[`SRS.md`](srs.md)"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(cased.status, 1, `a link whose case does not match the file on disk passed the docs gate:\n${both(cased)}`);
  assert.match(both(cased), /README\.md: link case does not match the file on disk: srs\.md \(the file is SRS\.md\)/);
  assert.doesNotMatch(both(cased), /README\.md: link target does not exist: srs\.md/,
    "a case error was reported as a missing file, which is the Linux-only reading this gate exists to avoid");

  // A miscased intermediate directory is the second shape, and the one a per-segment walk is needed for.
  const nested = withMutation("README.md", (t) => t.replace("[`CONTRIBUTING.md`](CONTRIBUTING.md)", "[`annexes`](Annexes/lineage.csv)"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(nested.status, 1, `a link through a miscased directory passed the docs gate:\n${both(nested)}`);
  assert.match(both(nested), /README\.md: link case does not match the file on disk: Annexes\/lineage\.csv \(the file is annexes\)/);
});


function CSVLINE(line, hdr) {
  if (line.includes('"')) return null;            // quoted fields: refuse to guess, so the probe cannot lie
  const v = line.split(",");
  if (v.length !== hdr.length) return null;
  return Object.fromEntries(hdr.map((h, i) => [h, v[i]]));
}

// ---------------------------------------------------------------- the runner contract
// The first red on the published repository was not a register defect: `node --test tests/` is accepted by
// Node 24 and resolved as a module path by Node 20 and Node 22, so every pinned leg died with
// MODULE_NOT_FOUND before a single gate ran while the author's machine reported 44 passing tests. A suite
// whose invocation is only correct on one Node major is a suite that is not running. These gates hold the
// launcher and the workflow to the same entry point the author uses.

test("the suite is run through a launcher that sees every test file, on the same command CI uses", () => {
  const pkg = JSON.parse(fs.readFileSync(rel("package.json"), "utf8"));
  assert.equal(pkg.scripts.test, "node tools/test.js",
    `package.json runs the suite as "${pkg.scripts.test}"; a bare directory argument is resolved as a module path on Node 20 and 22`);
  assert.ok(pkg.scripts.verify.includes("node tools/test.js"),
    `package.json verify must run the same launcher, got "${pkg.scripts.verify}"`);

  const listed = run(["tools/test.js", "--list"]);
  assert.equal(listed.status, 0, `the launcher could not list its own suite:\n${both(listed)}`);
  const found = listed.stdout.trim().split("\n").filter(Boolean);
  const onDisk = fs.readdirSync(rel("tests")).filter((f) => f.endsWith(".test.js")).sort();
  assert.deepEqual(found, onDisk, "the launcher and the tests directory disagree about which files are the suite");
  assert.ok(found.length >= 3, `the launcher discovered ${found.length} test files; an empty or partial suite is not a pass`);

  // CI must run the command above rather than its own copy of it, or the two can drift exactly as they did
  // when the workflow and the author's shell each spelled `node --test` by hand.
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "verify.yml"), "utf8");
  assert.match(wf, /run: npm test/, "verify.yml does not run npm test, so CI and the author execute different suites");
  assert.doesNotMatch(wf, /node --test/, "verify.yml spells the test runner itself instead of going through the launcher");
});

test("a script that loses its SPDX header fails the licence claim in GOVERNANCE §11", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed licence claim does not pass its own gate:\n${both(clean)}`);

  const r = withMutation("tools/csv.js", (t) => t.replace("// SPDX-License-Identifier: Apache-2.0\n", ""),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(r.status, 1, `a script without an SPDX header passed the licence gate:\n${both(r)}`);
  assert.match(both(r), /claims every script carries an SPDX header, these do not: tools/);
  assert.match(both(r), /csv\.js/);
});

test("a script count in GOVERNANCE §11 that stops matching the tree fails the gate", () => {
  // +1 on the published figure: the sentence must still be true of the repository it describes.
  const r = withMutation("GOVERNANCE.md", (t) => t.replace(/this repository's (\d+) script files do/, (m, n) => `this repository's ${Number(n) + 1} script files do`),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(r.status, 1, `a stale script count in GOVERNANCE §11 passed the licence gate:\n${both(r)}`);
  assert.match(both(r), /GOVERNANCE\.md §11: states (\d+) script files, tools\/ and tests\/ hold (\d+)/);
  const nums = /GOVERNANCE\.md §11: states (\d+) script files, tools\/ and tests\/ hold (\d+)/.exec(both(r));
  assert.notEqual(nums[1], nums[2], `the gate reported the perturbed figure as agreeing with the tree: ${nums[0]}`);
  const truth = fs.readdirSync(rel("tools")).filter((f) => f.endsWith(".js")).length +
    fs.readdirSync(rel("tests")).filter((f) => f.endsWith(".js")).length;
  assert.equal(Number(nums[2]), truth, `the gate's own script count disagrees with the tree: said ${nums[2]}, tree holds ${truth}`);
});

test("the README scale table is checked as data, and a figure the register no longer holds is refused", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed README figures do not pass their own gate:\n${both(clean)}`);
  assert.match(both(clean), /"readme-figures":\s*1[0-9]/, "the README gate reported no comparisons, so it checked nothing");

  // Perturb the headline row count in the scale table only. A vacuous gate — one whose label lookup no
  // longer matches — would pass this, so the assertion names both numbers.
  const r = withMutation("README.md", (t) => t.replace("| Normative rows | **1,183** |", "| Normative rows | **1,184** |"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(r.status, 1, `a stale row count in README.md passed the scale gate:\n${both(r)}`);
  assert.match(both(r), /README\.md: the "Normative rows" row states \[1184\], the registers hold \[1183\]/);

  // A removed label is a failure, not a skipped measurement: the gate must not be able to go quiet.
  const gone = withMutation("README.md", (t) => t.replace("| Sub-clauses | 46 |", "| Sub-clauses somewhere else | 46 |"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(gone.status, 1, `a renamed scale label passed the README gate:\n${both(gone)}`);
  assert.match(both(gone), /README\.md: the scale table no longer states "Sub-clauses"/);
});
