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
const CSV = require("../tools/csv.js");

const ROOT = path.resolve(__dirname, "..");
// Variadic on purpose. With a single parameter, a call like rel("tools", ".last-check.json") silently
// returned the `tools` DIRECTORY, and the one place that made that call — the estate fixture's repair
// round — threw EISDIR exactly when the fixture was noisy, which is the only time it runs. A reader
// diagnosing that crash as an environment problem would "fix" it by weakening the fixture.
const rel = (...p) => path.join(ROOT, ...p);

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

// A validator limb that treats "the file is not here" as "nothing to check" can only be proved against an
// actual absence, which withMutation cannot produce because it always writes the file back. The bytes are
// moved OUTSIDE the repository rather than to a sibling name: the tree is scanned by the licence, record-id
// and harness sweeps, so a stash left inside it would be graded as shipped content and could fail the probe
// for a reason that has nothing to do with the gate under test.
function withAbsent(file, body) {
  const p = rel(file);
  const original = fs.readFileSync(p);
  const ws = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-absent-"));
  const stash = path.join(ws, path.basename(file));
  // renameSync cannot cross volumes. On the windows CI runner the checkout lives on D: while
  // os.tmpdir() lives on C:, so the move threw EXDEV and the probe never reached the gate under
  // test; the same helper passed on a host where both paths share a volume. Copy-then-remove works
  // on one volume or two, and comparing the stash bytes before deleting the tracked original means
  // a truncated copy can never destroy the file it was stashing.
  fs.writeFileSync(stash, original);
  assert.ok(fs.readFileSync(stash).equals(original), `stash is not byte-identical for ${file}`);
  fs.rmSync(p);
  try {
    assert.ok(!fs.existsSync(p), `the probe did not actually remove ${file}`);
    return body();
  } finally {
    let restored = false;
    try {
      fs.writeFileSync(p, fs.readFileSync(stash));
      restored = fs.readFileSync(p).equals(original);
    } catch {
      restored = false;
    }
    if (!restored) {
      throw new Error(
        `restore failed for ${file}; the original bytes remain at ${stash}`,
      );
    }
    fs.rmSync(ws, { recursive: true, force: true });
  }
}

// Replace the Nth line of a JSONL lane file through the parsed object, so the test does not depend
// on where a token happens to sit in the line.
function editLane(text, lineIndex, field, value) {
  const lines = text.split("\n");
  const o = JSON.parse(lines[lineIndex]);
  o[field] = value;
  lines[lineIndex] = JSON.stringify(o);
  return lines.join("\n");
}

const LANE = "registers/lanes/S1.jsonl";
const laneLine = () => {
  const t = fs.readFileSync(rel(LANE), "utf8").split("\n").filter(Boolean);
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
  const dir = rel("registers/lanes");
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
  let quiet = run(["tools/check.js", "--lanes"], { env: { ...process.env, ZARC_WORKSPACE: ws } });
  for (let round = 0; quiet.status !== 0 && round < 3; round++) {
    const report = JSON.parse(fs.readFileSync(rel("tools", ".last-check.json"), "utf8"));
    const missed = (report.errorSample || []).map((e) => (/citation does not resolve: '([\w./-]+)'/.exec(e) || /wrong prefix: '([\w./-]+)'/.exec(e) || [])[1]).filter(Boolean);
    if (!missed.length) break;
    for (const p of missed) writeEstateFile(ws, p);
    quiet = run(["tools/check.js", "--lanes"], { env: { ...process.env, ZARC_WORKSPACE: ws } });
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
  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Requirement", "The register shall record that the change was approved by J. Doe before release."),
    () => run(["tools/check.js", "--lanes"]));
  assert.equal(out.status, 1, `approval claim accepted: ${both(out)}`);
  assert.match(both(out), /asserts an approval or completed act/);
});

test("the checker refuses a profile value the vocabulary does not declare", () => {
  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Profile", "P-DEFINITELY-NOT-DECLARED"),
    () => run(["tools/check.js", "--lanes"]));
  assert.equal(out.status, 1, `invented profile accepted: ${both(out)}`);
  assert.match(both(out), /neither a declared combination/);
});

test("the checker refuses a requirement carrying two obligations", () => {
  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Requirement",
    "The build shall reject an undeclared token and the register shall list every rejected token in its report."),
    () => run(["tools/check.js", "--lanes"]));
  assert.equal(out.status, 1, `double obligation accepted: ${both(out)}`);
  assert.match(both(out), /Requirement has 2 'shall'/);
});

test("the checker refuses an unknown stakeholder need reference", () => {
  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Needs", "ZRN-999"),
    () => run(["tools/check.js", "--lanes"]));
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

  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor",
    "docs/architecture/ZARC/docs/architecture/interfaces.csv:12"), () => run(["tools/check.js", "--lanes"], { env: estateEnv() }));
  assert.equal(out.status, 1, `doubled citation accepted: ${both(out)}`);
  assert.match(both(out), rx(`${rowAt(i)}: citation repeats the repository name 'ZARC' inside the path`));
});

test("the checker refuses a bare filename that two repositories publish", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor", "zz-estate-probe-ambiguous.md:4"),
    () => run(["tools/check.js", "--lanes"], { env: estateEnv() }));
  assert.equal(out.status, 1, `ambiguous citation accepted: ${both(out)}`);
  // The fixture publishes this basename under ZARC and under OAIF, so the count in the message is the gate's
  // evidence rather than a guess: two files were found and the row named neither repository.
  assert.match(both(out), rx(`${rowAt(i)}: citation names no repository and 2 files match 'zz-estate-probe-ambiguous\\.md'`));
});

test("a repository prefix that does not hold the file is a wrong prefix, not a resolution", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor", "ZARC/probe/zz-estate-probe-held-elsewhere.mjs:120"),
    () => run(["tools/check.js", "--lanes"], { env: estateEnv() }));
  assert.equal(out.status, 1, `mis-prefixed citation accepted: ${both(out)}`);
  assert.match(both(out), rx(`${rowAt(i)}: citation has the wrong prefix: 'ZARC/probe/zz-estate-probe-held-elsewhere\\.mjs' exists as OAIF/probe/zz-estate-probe-held-elsewhere\\.mjs`));
});

test("a citation naming one holder is a warning about form, never an error about truth", () => {
  estateFixture();  // built while no lane file is mutated: the fixture is derived from the lanes, so a probe token must not leak into it

  const i = laneLine();
  const out = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor", "zz-estate-probe-sole-holder.json:3"),
    () => run(["tools/check.js", "--lanes"], { env: estateEnv() }));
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
  const i = laneLine();
  const mutate = (t) => editLane(t, i, "Source_Anchor", "studies/sdv/dossiers/D99-no-such-dossier.md:10");
  const here = withMutation(LANE, mutate, () => run(["tools/check.js", "--lanes"]));
  assert.equal(here.status, 1, `broken in-repo citation accepted: ${both(here)}`);
  assert.match(both(here), rx(`${rowAt(i)}: citation does not resolve in this repository: 'studies/sdv/dossiers/D99-no-such-dossier\\.md'`));
  const bare = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-bare-"));
  try {
    const nowhere = withMutation(LANE, mutate, () => run(["tools/check.js", "--lanes"], { env: { ...process.env, ZARC_WORKSPACE: bare } }));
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

// ---------- citations into the repository's own mutable source ----------
// A line number into studies/, census/ or annexes/ is a frozen citation; a line number into tools/,
// tests/ or registers/ points at something this repository edits. Each probe below isolates one limb:
// the mutated register must stay otherwise consistent, so a red run names the gate under test and not an
// incidental complaint. The rebuild in each test also proves master.csv is derived, because it restores
// the edited cell byte-for-byte from the lane file.

const editMasterRow = (id, field, value) => (t) => {
  const r = CSV.read(rel("registers/master.csv"));
  const rec = r.records.find((x) => x.ID === id);
  assert.ok(rec, `probe target ${id} is not in the register — the gate would be untested, not passing`);
  assert.ok(field in rec, `${id} has no ${field} column`);
  rec[field] = value;
  // Rewritten through the repository's own CSV writer rather than by joining cells with commas: the
  // register quotes any field holding a comma, and a hand-joined line would corrupt neighbouring cells
  // and make an unrelated gate the reason the probe went red.
  const tmp = path.join(os.tmpdir(), "zarc-probe-master.csv");
  CSV.write(tmp, r.header, r.records);
  const text = fs.readFileSync(tmp, "utf8");
  fs.unlinkSync(tmp);
  assert.equal(text.split("\n").length, t.split("\n").length, "the probe rewrote the register's row count");
  return text;
};

const probeMaster = (mutate, file = "registers/master.csv") => withMutation(file, mutate, () => run(["tools/check.js", "--master"]));

test("a citation into the repository's own tooling must not carry a line number", () => {
  const out = probeMaster(editMasterRow("ZRS-REG-201", "Source_Anchor", "census/requirement-model.md:25-28 + tools/build.js:22-26"));
  assert.equal(out.status, 1, `a line citation into tools/ was accepted: ${both(out)}`);
  assert.match(both(out), /cites a line number in the repository's own mutable source/);
  assert.equal(run(["tools/build.js"]).status, 0, "rebuild after the line-citation probe failed");
});

test("a block citation must name a block the tool actually declares", () => {
  const out = probeMaster(editMasterRow("ZRS-TRC-202", "Source_Anchor", "census/requirement-model.md:66 + tools/build.js, block 'the block nobody wrote'"));
  assert.equal(out.status, 1, `an invented block name was accepted: ${both(out)}`);
  assert.match(both(out), /names no block in tools\/build\.js/);
  assert.equal(run(["tools/build.js"]).status, 0, "rebuild after the block-name probe failed");
});

test("a symbol citation must be a name the tool declares", () => {
  const out = probeMaster(editMasterRow("ZRS-REG-201", "Source_Anchor", "census/requirement-model.md:30 + tools/build.js, MASTER_ROW_COLS"));
  assert.equal(out.status, 1, `an invented symbol was accepted: ${both(out)}`);
  assert.match(both(out), /MASTER_ROW_COLS, which tools\/build\.js does not declare/);
  assert.equal(run(["tools/build.js"]).status, 0, "rebuild after the symbol probe failed");
});

test("citing the need register without a need identifier is refused", () => {
  const out = probeMaster(editMasterRow("ZRS-COM-202", "Source_Anchor", "studies/sdv/LANDSCAPE.md:1161 + registers/needs.csv"));
  assert.equal(out.status, 1, `a needs.csv citation with no ZRN was accepted: ${both(out)}`);
  assert.match(both(out), /without naming the ZRN identifier/);
  // Positive control: the same leg carrying the real identifier is not what fails.
  const ok = probeMaster(editMasterRow("ZRS-COM-202", "Source_Anchor", "studies/sdv/LANDSCAPE.md:1161 + registers/needs.csv (ZRN-206)"));
  assert.equal(ok.status, 0, `the corrected citation was refused: ${both(ok)}`);
  assert.equal(run(["tools/build.js"]).status, 0, "rebuild after the needs-citation probes failed");
});

// ---------- the block law's two refusal limbs ----------
// ZRS-TRC-202 states the obligation; these two probes show the build refuses it. Both limbs are reached
// by editing one number in the allocation ledger, which is the only way a published identifier moves.

const renumberAllocation = (target) => (t) => {
  const lines = t.split("\n");
  const i = lines.findIndex((l, n) => n > 0 && /^ZRS-[A-Z]{2,4}-\d{3},/.test(l));
  assert.ok(i > 0, "no allocation line found to probe — the overflow gate would be untested, not passing");
  lines[i] = lines[i].replace(/^(ZRS-[A-Z]{2,4})-\d{3}/, `$1-${String(target).padStart(3, "0")}`);
  return lines.join("\n");
};

test("the build refuses an identifier on the reserved separator", () => {
  const out = withMutation("registers/allocations.csv", renumberAllocation(200), () => run(["tools/build.js"]));
  assert.notEqual(out.status, 0, "a row landed on the reserved separator 200");
  assert.match(both(out), /occupies the reserved separator 200/);
});

test("the build refuses an identifier wider than the authored block", () => {
  const out = withMutation("registers/allocations.csv", renumberAllocation(1000), () => run(["tools/build.js"]));
  assert.notEqual(out.status, 0, "a four-digit identifier passed the block law");
  assert.match(both(out), /is not a master identifier/);
});

// ---------- the lane field law ----------

test("a split flag written as a negative is refused rather than published as blank", () => {
  const out = withMutation(LANE, (t) => editLane(t, laneLine(), "Split_candidate", "no"), () => run(["tools/check.js", "--lanes"]));
  assert.equal(out.status, 1, `Split_candidate 'no' passed the lane field law: ${both(out)}`);
  assert.match(both(out), /a negative is the absence/);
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
// `node --test tests/` is accepted by some Node majors and resolved as a module path by others, which
// kills the run with MODULE_NOT_FOUND before a single gate executes while still looking like an invocation
// problem. A suite whose entry point is correct on only one major is a suite that is not running, so the
// launcher names its files explicitly and these gates hold the package script and the workflow to it.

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

  // The assertion above can only compare what discovery is able to see, so it stays green when a test file
  // stops being part of the suite without being deleted. Close both ways that happens: a name the launcher
  // never collects, and a directory below tests/ that discovery does not descend into.
  const entries = fs.readdirSync(rel("tests"), { withFileTypes: true });
  const strays = entries.filter((e) => e.isFile() && !e.name.endsWith(".test.js")).map((e) => e.name).sort();
  assert.deepEqual(strays, [], `tests/ carries files the launcher cannot collect: ${strays.join(", ")}`);
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
  assert.deepEqual(dirs, [], `tests/ carries subdirectories the launcher does not descend into: ${dirs.join(", ")}`);

  // CI must run the command above rather than its own copy of it, or the two can drift exactly as they did
  // when the workflow and the author's shell each spelled `node --test` by hand.
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "verify.yml"), "utf8");
  assert.match(wf, /run: npm test/, "verify.yml does not run npm test, so CI and the author execute different suites");
  assert.doesNotMatch(wf, /node --test/, "verify.yml spells the test runner itself instead of going through the launcher");
});

test("the estate fixture's repair round can read the checker's report", () => {
  // estateFixture adds whatever the checker still cannot resolve and re-runs, up to three rounds. That loop
  // is entered only when the synthetic estate is noisy, so no other gate proves the path it reads is a file
  // rather than a directory — and when it was not, the fixture died with EISDIR inside the recovery path
  // instead of reporting the honest refusal its own comment promises.
  const r = run(["tools/check.js", "--lanes"]);
  assert.notEqual(r.status, 2, `check.js --lanes could not measure at all:\n${both(r)}`);
  const f = rel("tools", ".last-check.json");
  assert.ok(fs.existsSync(f) && fs.statSync(f).isFile(),
    `${f} is not a file, so the repair round throws EISDIR the first time the fixture needs it`);
  const rep = JSON.parse(fs.readFileSync(f, "utf8"));
  assert.ok(Array.isArray(rep.errorSample), "the check report carries no errorSample array to repair against");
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

test("a record identifier that resolves to no row is refused, and a retired one is excused only inside the study corpus", () => {
  // Positive control: the gate must report the resolutions it made, and it must have made a lot of them.
  // A scan that walked nothing would print no error, so the family count is asserted alongside the clean
  // exit — this is the same vacuity standard the other document gates hold themselves to.
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed corpus cites a record id that resolves to no row:\n${both(clean)}`);
  assert.match(both(clean), /"record-ids":\s*\d{3,}[,}]/, "the record-identifier gate resolved almost nothing, so it checked almost no citation");
  assert.match(both(clean), /"record-ids-retired":\s*[1-9]\d{2,}/, "no retired id resolved through a register row or the corrections ledger, so the study corpus's succession claims went unmeasured");

  // A live id rewritten to a string no row carries must be caught in prose, where a reader would follow it.
  const dead = withMutation("studies/sdv/dossiers/D31-autbus.md", (t) => t.replace("SW-L15-003", "SW-L99-999"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(dead.status, 1, `a record id naming no row passed the citation gate:\n${both(dead)}`);
  assert.match(both(dead), /D31-autbus\.md:\d+: record id SW-L99-999 resolves to no row/);

  // The exemption is scoped to studies/, where a retired id is provenance. The same retired id written on
  // the normative surface is a broken reference, so this asserts the limb and not only the exemption: it
  // proves both that retired ids really do resolve in the corpus and that the corpus boundary is enforced.
  const normative = withMutation("GOVERNANCE.md", (t) => t.replace("`ZRS-TST-208`", "`SW-L11-019`"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(normative.status, 1, `a retired study id cited by GOVERNANCE.md passed the citation gate:\n${both(normative)}`);
  assert.match(both(normative), /GOVERNANCE\.md:\d+: record id SW-L11-019 resolves to no row and sits on the normative surface/);
});

test("the rendered row block labels its citation as an anchor, never as evidence", () => {
  // The committed artifact is the thing a customer reads, so the gate grades SRS.md and not the tool.
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed SRS.md fails the rendered-label gate:\n${both(clean)}`);
  assert.match(both(clean), /"srs-anchors":\s*1[12]\d\d[,}]/, "the rendered-anchor count was not measured against the register, so the label gate could pass on an empty document");

  // GOVERNANCE §6 reserves the word: a line that titles a path "Evidence" makes a verification claim the
  // row two lines above denies. The mutation is applied to the artifact, which is where the claim lives.
  const mislabeled = withMutation("SRS.md", (t) => t.replace("- Anchor: annexes/lineage.csv", "- Evidence: annexes/lineage.csv"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(mislabeled.status, 1, `an anchor rendered under the word "Evidence" passed the label gate:\n${both(mislabeled)}`);
  assert.match(both(mislabeled), /label their Source_Anchor "Evidence"/);

  // The other limb: a dropped label must not read as cleanliness. Deleting one anchor line leaves the
  // rendered count short of the rows that carry an anchor.
  const dropped = withMutation("SRS.md", (t) => t.replace(/^- Anchor: .*\n/m, ""),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(dropped.status, 1, `SRS.md with a missing anchor line passed the rendered-anchor count:\n${both(dropped)}`);
  assert.match(both(dropped), /anchor lines against \d+ rows that carry a Source_Anchor/);
});

test("every shipped path is licensed and every licence glob is used", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed tree fails its own licence-coverage gate:\n${both(clean)}`);
  const out = both(clean);
  const paths = Number((out.match(/"licence-paths":\s*(\d+)/) || [])[1]);
  const covered = Number((out.match(/"licence-covered":\s*(\d+)/) || [])[1]);
  assert.ok(paths > 100 && covered === paths, `the licence gate covered ${covered} of ${paths} paths, so it either measured almost nothing or left paths unlicensed`);

  // Remove a glob: the files under it stop being licensed, and the gate must say which one.
  const narrowed = withMutation("REUSE.toml", (t) => t.replace('  "annexes/**",\n', ""),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(narrowed.status, 1, `dropping the annexes glob from REUSE.toml left the tree licensed:\n${both(narrowed)}`);
  assert.match(both(narrowed), /licence: annexes\/[^ ]+ is covered by no REUSE\.toml path/);

  // Add a glob for a directory that does not exist: dead configuration reads like coverage, so it is a
  // finding even though every real file stays licensed.
  const dead = withMutation("REUSE.toml", (t) => t.replace('  "annexes/**",', '  "annexes/**",\n  "docs/**",'),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(dead.status, 1, `REUSE.toml naming a directory that holds no file passed as coverage:\n${both(dead)}`);
  assert.match(both(dead), /licence: REUSE\.toml names 'docs\/\*\*', which matches no file in this tree/);
});

test("the corpus describes its method and not the harness that wrote it", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed corpus carries harness vocabulary:\n${both(clean)}`);
  assert.match(both(clean), /"harness-files":\s*[1-9]\d[,}]/, "the harness sweep graded no markdown file, so its clean exit measured nothing");

  const mutated = withMutation("studies/sdv/dossiers/D02-green-hills-integrity.md",
    (t) => t.replace("**Confidence**", "**Confidence** (WebFetch)"),
    () => run(["tools/check.js", "--docs"]));
  assert.equal(mutated.status, 1, `a dossier naming the fetching tool passed the harness sweep:\n${both(mutated)}`);
  assert.match(both(mutated), /D02-green-hills-integrity\.md:\d+: harness vocabulary — names the fetching tool instead of the method/);
});

test("every numbered anchor lands on a written line inside this repository", () => {
  const clean = run(["tools/check.js", "--master"]);
  assert.equal(clean.status, 0, `a committed anchor points at a blank or absent line:\n${both(clean)}`);
  // Positive control: the gate is only meaningful if it actually graded anchors. A regex that matched no
  // citation would exit 0 for the same reason a missing directory does.
  const m = /"anchor-lines":\s*(\d+)/.exec(both(clean));
  assert.ok(m && Number(m[1]) > 500, `the anchor-line gate graded ${m && m[1]} anchors, which is not a sweep`);

  // A blank target line: the citation is real, the anchor is not.
  const blank = withMutation("registers/master.csv", (t) => t.replace("census/requirement-model.md:398", "census/requirement-model.md:403"),
    () => run(["tools/check.js", "--master"]));
  assert.equal(blank.status, 1, `an anchor moved onto a blank line passed the gate:\n${both(blank)}`);
  assert.match(both(blank), /anchor 'census\/requirement-model\.md:403' lands on a blank line/);

  // A target past the end of the file: the line was there once, or never was.
  const oob = withMutation("registers/master.csv", (t) => t.replace("census/requirement-model.md:398", "census/requirement-model.md:99999"),
    () => run(["tools/check.js", "--master"]));
  assert.equal(oob.status, 1, `an anchor beyond the end of its file passed the gate:\n${both(oob)}`);
  assert.match(both(oob), /anchor 'census\/requirement-model\.md:99999' is past the end of census\/requirement-model\.md \(\d+ lines\)/);
});

test("the corpus publishes organisation routes and withholds scraped mailboxes", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `a shipped address is refused by the committed register:\n${both(clean)}`);
  const m = /"contact-mails":\s*(\d+)/.exec(both(clean));
  assert.ok(m && Number(m[1]) >= 5, `the contact-data gate graded ${m && m[1]} addresses, which is not a sweep`);

  // An address stated in a dossier and cleared by nothing.
  const added = withMutation("studies/sdv/dossiers/D19-dds-family.md", (t) => {
    assert.ok(t.includes("info@rti.com"), "the fixture address is gone from D19, so this mutation would prove nothing");
    return t.replace("info@rti.com", "info@rti.com — or liu.wei@acme-robotics.example for a named quote");
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(added.status, 1, `a dossier stating an uncleared mailbox passed the contact gate:\n${both(added)}`);
  assert.match(both(added), /'liu\.wei@acme-robotics\.example' is shipped as contact data for no stated reason/);

  // The other limb: an allowlist entry whose address is gone clears nothing, and a list that only grows
  // is how a published set silently becomes a licence to publish.
  const stale = withMutation("tools/check.js", (t) => {
    assert.ok(t.includes('"purchase@hirain.com":'), "the fixture key is gone from the checker, so this mutation would prove nothing");
    return t.replace('"purchase@hirain.com":', '"nobody@vacant.example":');
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(stale.status, 1, `CONTACTS holding an address no file carries passed as a clean allowlist:\n${both(stale)}`);
  assert.match(both(stale), /CONTACTS names 'nobody@vacant\.example', which no shipped file carries/);
  // Both limbs fire together, which is also the proof that the substitution landed: had it not, neither
  // address would be reported at all.
  assert.match(both(stale), /'purchase@hirain\.com' is shipped as contact data for no stated reason/);
});

test("the register-trail census in the study is recomputed from the registers", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed study disagrees with its registers:\n${both(clean)}`);
  const m = /"trail-figures":\s*(\d+)/.exec(both(clean));
  assert.ok(m && Number(m[1]) >= 10, `the trail gate graded ${m && m[1]} figures, which is not a census`);

  // The prose side: one inventory number stated above the ledger it summarises.
  const off = withMutation("studies/sdv/LANDSCAPE.md", (t) => {
    assert.ok(t.includes("26 premise corrections, 8 dossier-pass follow-ups"), "the inventory row moved, so this mutation would prove nothing");
    return t.replace("26 premise corrections, 8 dossier-pass follow-ups", "27 premise corrections, 9 dossier-pass follow-ups");
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(off.status, 1, `an inventory row stated one above corrections.json passed:\n${both(off)}`);
  assert.match(both(off), /the inventory row states 27 for ledger item 12, corrections\.json holds 26/);

  // The data side: a record enters the ledger and the audit-path sentence goes stale without a gate.
  const grown = withMutation("studies/sdv/registers/corrections.json", (t) => {
    assert.ok(t.includes('"field_corrections": ['), "the ledger array header moved, so this mutation would prove nothing");
    return t.replace('"field_corrections": [', '"field_corrections": [\n    { "id": "L12-001", "group": "gate fixture", "ops": [], "source": "fixture", "basis": "fixture" },');
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(grown.status, 1, `a ledger record the study count does not carry passed:\n${both(grown)}`);
  assert.match(both(grown), /states 101 field-correction records, corrections\.json holds 102/);
});

test("the release identity is one value that four published places must agree on", () => {
  const clean = run(["tools/check.js", "--docs"]);
  assert.equal(clean.status, 0, `the committed tree disagrees about its own release identity:\n${both(clean)}`);
  const m = /"release-identity":\s*(\d+)/.exec(both(clean));
  assert.ok(m && Number(m[1]) >= 5, `the identity gate graded ${m && m[1]} figures, which is not a binding`);
  const v = JSON.parse(fs.readFileSync(rel("package.json"), "utf8")).version;

  // The declared version moving away from the record that dates it.
  const ahead = withMutation("package.json", (t) => {
    assert.ok(t.includes(`"version": "${v}"`), "package.json no longer carries the version the gate reads");
    return t.replace(`"version": "${v}"`, `"version": "9.9.9"`);
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(ahead.status, 1, `a package version the CHANGELOG does not record passed as a release identity:\n${both(ahead)}`);
  assert.match(both(ahead), /package\.json declares 9\.9\.9, the newest CHANGELOG\.md section is /);

  const wrongHeader = withMutation("SRS.md", (t) => t.replace(
    `| **Document version** | ${v} `, `| **Document version** | ${v}1 `
  ), () => run(["tools/check.js", "--docs"]));
  assert.equal(wrongHeader.status, 1, `a prefix-matching document version passed:\n${both(wrongHeader)}`);
  assert.match(both(wrongHeader), /Document version row does not carry/);

  // The entry page dropping the identity, which is the limb most likely to decay in an edit.
  const blind = withMutation("README.md", (t) => {
    assert.ok(t.includes(`version ${v}`), "the README version statement moved, so this mutation would prove nothing");
    return t.replace(`version ${v}`, "version 0.0.0");
  }, () => run(["tools/check.js", "--docs"]));
  assert.equal(blind.status, 1, `a README that states no release identity passed the identity gate:\n${both(blind)}`);
  assert.match(both(blind), new RegExp(`README\.md's opening lines do not carry version ${v.replace(/\./g, "\.")}`));
});

test("historical source anchors refuse unknown pins and invalid ranges", () => {
  const i = laneLine();
  const unknown = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor", "registers/genesis-sources.csv#HIST_UNKNOWN:1"), () => run(["tools/check.js", "--lanes"]));
  assert.equal(unknown.status, 1);
  assert.match(both(unknown), /source anchor cites unknown pin 'HIST_UNKNOWN'/);
  for (const suffix of ["4-2", "abc", "1x", "", "0", "1,", "1,,3", "9007199254740992"]) {
    const invalid = withMutation(LANE, (t) => editLane(t, i, "Source_Anchor", "registers/genesis-sources.csv#HIST01:" + suffix), () => run(["tools/check.js", "--lanes"]));
    assert.equal(invalid.status, 1, "invalid citation suffix: " + JSON.stringify(suffix));
    assert.match(both(invalid), /pinned source 'HIST01' has invalid line range/);
  }
});

// ---------- the generated annexes must be there, and must say something ----------
// registers/*.csv were graded for absence and vacuity from the start; the four annexes under annexes/ were
// not, and the one arithmetic check that touched them was written so that a missing file produced `null`
// and the comparison returned without an error. Deleting an entire annex therefore printed "check clean".

test("the annex gate refuses a generated annex that is absent, and one that holds only a header", () => {
  const clean = run(["tools/check.js"]);
  assert.equal(clean.status, 0, `the committed tree is not clean, so these probes would prove nothing:\n${both(clean).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n")}`);

  // The sum limb: pre-fix, an absent annex handed `expect` a null and the gate said nothing at all.
  const gone = withAbsent("annexes/domain-part-summary.csv", () => run(["tools/check.js"]));
  assert.equal(gone.status, 1, `deleting annexes/domain-part-summary.csv passed as a clean verdict:\n${both(gone).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n")}`);
  assert.match(both(gone), /annexes\/domain-part-summary\.csv is absent/);

  const header = withMutation("annexes/domain-part-summary.csv", (t) => t.split("\n")[0] + "\n", () => run(["tools/check.js"]));
  assert.equal(header.status, 1, `a header-only annex — well-formed CSV that states nothing — passed the gate:\n${both(header).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n")}`);
  assert.match(both(header), /annexes\/domain-part-summary\.csv is empty/);

  // The two annexes that had no presence check of their own. vocabulary-gaps.csv was only ever caught
  // indirectly, by the dead link its removal leaves in GOVERNANCE.md, so the finding named a document
  // problem instead of the missing artifact.
  const gaps = withAbsent("annexes/vocabulary-gaps.csv", () => run(["tools/check.js"]));
  assert.equal(gaps.status, 1, `deleting annexes/vocabulary-gaps.csv passed:\n${both(gaps)}`);
  assert.match(both(gaps), /annexes\/vocabulary-gaps\.csv is absent — build did not generate it/);

  const lin = withAbsent("annexes/lineage.csv", () => run(["tools/check.js"]));
  assert.equal(lin.status, 1, `deleting annexes/lineage.csv passed:\n${both(lin)}`);
  assert.match(both(lin), /annexes\/lineage\.csv is absent — build did not generate it/);

  // The exemption is deliberate and must stay an exemption: render.js publishes an empty gap register as
  // the sentence "*No gaps declared.*", so zero declared gaps is a measurement, not a missing one.
  const emptyGaps = withMutation("annexes/vocabulary-gaps.csv", (t) => t.split("\n")[0] + "\n", () => run(["tools/check.js"]));
  assert.doesNotMatch(both(emptyGaps), /annexes\/vocabulary-gaps\.csv is empty/);
});

// ---------- the corpus size the changelog advertises ----------
// census/README.md's own file count and line total have been gated for a while. The copy in CHANGELOG.md is
// what a reader of the release notes repeats, and it had fallen 122 lines behind the directory: nothing
// re-read it, because checkDocs polices only four-digit totals followed by rows|row|records|requirements,
// and a line count is none of those. The pinning predicate is the OTHER document's figure, which the census
// gate already holds against the tree, so this test does not measure the number the way the gate does and
// then agree with itself.

test("the census corpus size CHANGELOG.md publishes is the figure the census gate holds to the directory", () => {
  const CHANGE = fs.readFileSync(rel("CHANGELOG.md"), "utf8");
  const README = fs.readFileSync(rel("census", "README.md"), "utf8");
  const claimed = /`census\/` — ([A-Za-z]+|[\d,]+) files?, ([\d,]+) lines/.exec(CHANGE);
  const stated = /([A-Za-z]+|[\d,]+) files?, ([\d,]+) lines/.exec(README);
  assert.ok(claimed, "CHANGELOG.md no longer states the census corpus size, so the published figure is unpinnable");
  assert.ok(stated, "census/README.md no longer states the census corpus size, so there is no cross-check");
  assert.equal(claimed[1].toLowerCase(), stated[1].toLowerCase(), "CHANGELOG.md and census/README.md state different file counts for one directory");
  assert.equal(claimed[2], stated[2], "CHANGELOG.md and census/README.md state different line totals for one directory");

  const docs = () => run(["tools/check.js", "--docs"]);
  assert.equal(docs().status, 0, "the committed changelog figure does not match the census directory");

  const N = (s) => Number(String(s).replace(/,/g, ""));
  const errs = (r) => both(r).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n");
  const trueLines = N(stated[2]);

  const off = withMutation("CHANGELOG.md", (x) => x.replace(claimed[0], claimed[0].replace(claimed[2], String(trueLines + 1))), docs);
  assert.equal(off.status, 1, "a changelog corpus line total one off the directory passed as prose:\n" + errs(off));
  assert.ok(both(off).includes("CHANGELOG.md: states " + claimed[1] + " files, " + (trueLines + 1) + " lines for census/"),
    "the refusal did not name the stale figure it read:\n" + both(off));
  const recount = /the directory holds (\d+) files and (\d+) lines/.exec(both(off));
  assert.ok(recount, "the refusal did not carry the gate's own recount of the directory:\n" + both(off));
  assert.equal(Number(recount[2]), trueLines, "the gate recounted a different line total than census/README.md holds against the tree");
  assert.ok(N(recount[1]) >= 1, "the gate recounted an empty census directory:\n" + both(off));

  // The shipped sentence spells the file count as a word, so a gate reading only digits would pass a wrong
  // word. Perturb the word form and require the same refusal.
  const word = withMutation("CHANGELOG.md", (x) => x.replace(claimed[0], claimed[0].replace(claimed[1], claimed[1] === "seven" ? "six" : "seven")), docs);
  assert.equal(word.status, 1, "a wrong word-form file count in CHANGELOG.md passed as prose:\n" + errs(word));
  assert.ok(both(word).includes("CHANGELOG.md: states "), "the word-form figure was refused for some other reason:\n" + both(word));

  // And deleting the sentence must not fall through as clean prose.
  const gone = withMutation("CHANGELOG.md", (x) => x.replace(claimed[0], "the census corpus"), docs);
  assert.equal(gone.status, 1, "removing the census sentence silenced the gate instead of failing it:\n" + both(gone));
  assert.match(both(gone), /no longer states the census corpus file count/);
});

// ---------- a docs table that stops matching the gate ----------
// Two limbs of the prose gates read hand-written markdown tables by an exact cell shape. When the shape
// moves, matchAll yields nothing, the loop body never runs, and the gate reports the figures it was built
// to protect as unchecked — with exit 0. A wrong number in the shipped form was already refused (the
// probes above); a reformatted document was not. Both are fixed by refusing a table that yields no row.

test("the anchor-grade table is refused when its cells move out of the form the gate reads", () => {
  const src = fs.readFileSync(rel("GOVERNANCE.md"), "utf8");
  const rows = (src.match(/^\| `(register|measured|cited|documentary)` \| [\d,]+ \|/gm) || []).length;
  assert.equal(rows, 4, "GOVERNANCE.md no longer publishes the four graded rows in the form the gate reads, so this test measures nothing");

  const docs = () => run(["tools/check.js", "--docs"]);
  assert.equal(docs().status, 0, "the committed governance tables do not pass the docs gate");

  // Perturbation: drop the backticks from the grade name in all four rows. The figures stay in the file and
  // stay wrong-or-right, but no row matches, so pre-fix the gate graded zero claims and exited clean.
  const bare = src.replace(/^(\| )`(register|measured|cited|documentary)`( \| [\d,]+ \|)/gm, "$1$2$3");
  assert.equal((bare.match(/^\| `(register|measured|cited|documentary)` \| [\d,]+ \|/gm) || []).length, 0,
    "the mutation left a matching row, so it does not exercise the vacuous case");
  const out = withMutation("GOVERNANCE.md", () => bare, docs);
  assert.equal(out.status, 1, `a grade table whose cells moved out of the read form passed as clean:\n${both(out).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n")}`);
  assert.match(both(out), /anchor-grade table states no grade in the form this gate reads/);

  // Perturbation 2: delete one grade row (the `documentary` grade, which is stated as 0 and so has no
  // arithmetic to fail). Pre-fix the loop simply saw three grades.
  const lost = src.replace(/^\| `documentary` \| [\d,]+ \|[^\n]*\n/m, "");
  assert.notEqual(lost, src, "the documentary row was not removed");
  const out2 = withMutation("GOVERNANCE.md", () => lost, docs);
  assert.equal(out2.status, 1, `a grade table that silently lost the documentary row passed:\n${both(out2)}`);
  assert.match(both(out2), /anchor-grade table no longer states a row for grade `documentary`/);

  // Positive control: the shipped form with a wrong figure is still refused by the arithmetic limb, so the
  // new guard did not become the only thing that runs.
  const wrong = bump(src, /^\| `measured` \| [\d,]+ \|/m, "the measured grade");
  const out3 = withMutation("GOVERNANCE.md", () => wrong.text, docs);
  assert.equal(out3.status, 1, `a wrong measured grade count passed:\n${both(out3)}`);
  assert.match(both(out3), /anchor grade `measured` is stated as \d+ rows, the register grades \d+ rows/);
});

test("the census file table is refused when its rows move out of the form the gate reads", () => {
  const src = fs.readFileSync(rel("census/README.md"), "utf8");
  const shaped = /\|\s*\[`([\w-]+\.md)`\]\([\w-]+\.md\)\s*\|\s*([\d,]+)\s*\|/g;
  assert.equal((src.match(shaped) || []).length, 7, "the census file table no longer has seven rows in the form the gate reads");
  const docs = () => run(["tools/check.js", "--docs"]);

  // Perturbation: unlink the filenames. The line counts remain in the document, unread.
  const unlinked = src.replace(/\|\s*\[`([\w-]+\.md)`\]\([\w-]+\.md\)\s*\|/g, "| $1 |");
  assert.equal((unlinked.match(shaped) || []).length, 0, "the mutation left a matching row");
  const out = withMutation("census/README.md", () => unlinked, docs);
  assert.equal(out.status, 1, `a de-linked census table passed as clean:\n${both(out).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 6).join("\n")}`);
  assert.match(both(out), /file table publishes no line counts in the form the gate reads, so all 7 per-file figures are unchecked/);

  // Perturbation 2: one row unlinked — six of seven still checked, and the gate must say which one went dark.
  const one = src.replace(/\|\s*\[`studio\.md`\]\(studio\.md\)\s*\|/, "| studio.md |");
  assert.notEqual(one, src, "the studio.md row was not unlinked");
  const out2 = withMutation("census/README.md", () => one, docs);
  assert.equal(out2.status, 1, `a census table that lost one row from the gate's view passed:\n${both(out2)}`);
  assert.match(both(out2), /file table states line counts for 6 of the 7 census files, omitting studio\.md/);

  // Positive control: a wrong line count in the shipped form is still refused arithmetically.
  const wrong = bump(src, /\|\s*\[`studio\.md`\]\(studio\.md\)\s*\|\s*[\d,]+\s*\|/, "studio line count");
  const out3 = withMutation("census/README.md", () => wrong.text, docs);
  assert.equal(out3.status, 1, `a wrong census line count passed:\n${both(out3)}`);
  assert.match(both(out3), /census\/studio\.md is stated as \d+ lines, it holds \d+/);
});

// ---------- the ledger's block law ----------
// registers/allocations.csv is the AUTHORED-block ledger: README publishes its line count as "Identifiers
// issued in the authored block", defect-metrics.csv calls the same figure `identifiers spent in the authored
// block`, and the numbers it seeds are what keep a retired identifier from being reissued. Both readers of
// the file refused only the reserved separator 200 and a malformed width, so a carried-block number (001-199)
// written into the ledger counted as authored spend and moved the domain high-water into the adopted range.

test("an identifier below the authored block is refused in the ledger by both readers", () => {
  const below = (t) => {
    const lines = t.split("\n");
    const i = lines.findIndex((l, n) => n > 0 && /^ZRS-[A-Z]{2,4}-\d{3},/.test(l));
    assert.ok(i > 0, "no allocation line found to probe — the block gate would be untested, not passing");
    lines[i] = lines[i].replace(/^(ZRS-[A-Z]{2,4})-\d{3}/, "$1-150");
    return lines.join("\n");
  };
  const built = withMutation("registers/allocations.csv", below, () => run(["tools/build.js"]));
  assert.notEqual(built.status, 0, "a carried-block identifier written into the authored ledger built anyway:\n" + both(built).split("\n").slice(0, 4).join("\n"));
  assert.match(both(built), /is below the authored block 201-999/);

  const checked = withMutation("registers/allocations.csv", below, () => run(["tools/check.js", "--master"]));
  assert.equal(checked.status, 1, "check.js accepted a carried-block identifier in the authored ledger:\n" + both(checked).split("\n").slice(-6).join("\n"));
  assert.match(both(checked), /ZRS-[A-Z]{2,4}-150 is below the authored block 201-999/);

  // The separator limb must survive the new one: 200 is still refused, and by the sentence that says why.
  const sep = withMutation("registers/allocations.csv", renumberAllocation(200), () => run(["tools/check.js", "--master"]));
  assert.equal(sep.status, 1, "the reserved separator passed the ledger gate:\n" + both(sep));
  assert.match(both(sep), /occupies the reserved separator 200/);
  assert.doesNotMatch(both(sep), /is below the authored block/, "200 was reported as a block error instead of the separator it is");
});

// ---------- the sub-clause parent law resolves against the rows the generator resolves against ----------
// build.js attaches a clause by looking its Master_Parent up in `byId` over `built` — adopted AND authored
// rows — and publishes clauses_without_parent from that same union. checkVocab graded the parent against
// adopted.csv only, so a clause on one of the 801 authored rows was refused as "references absent parent"
// by a gate whose own generator had just attached it and counted no orphan.

test("a clause hanging on an authored row is a legal parent, not an absent one", () => {
  const reg = CSV.read(rel("registers", "master.csv"));
  const parent = reg.records.find((r) => /^ZRS-[A-Z0-9]{2,4}-(2\d\d|[3-9]\d\d)$/.test(r.ID) && /^[A-Z0-9]{2,4}$/.test(r.Domain));
  assert.ok(parent, "the register holds no authored row to hang a clause on, so this limb is untested rather than passing");
  const row = (pid, kid) => `${kid},${pid},${parent.Domain},D,"Each expanded obligation is stated once, with its own acceptance sentence.","A reviewer reads the clause and the parent and finds one duty between them."`;
  const inputs = () => run(["tools/check.js", "--inputs"]);

  assert.equal(inputs().status, 0, "the committed inputs do not pass the input layer, so this probe measures nothing");

  const legal = withMutation("registers/clauses.csv", (t) => (t.endsWith("\n") ? t : t + "\n") + row(parent.ID, `${parent.ID}.1`) + "\n", inputs);
  assert.equal(legal.status, 0, `a clause on the authored row ${parent.ID} was refused:\n${both(legal).split("\n").filter((l) => /^\s{2}\w/.test(l)).slice(0, 5).join("\n")}`);
  assert.doesNotMatch(both(legal), /references absent parent/);

  // Positive control: a parent that exists in NEITHER block is still refused, so the union did not become
  // "any identifier-shaped string".
  const ghost = withMutation("registers/clauses.csv", (t) => (t.endsWith("\n") ? t : t + "\n") + row("ZRS-QQQ-999", "ZRS-QQQ-999.1") + "\n", inputs);
  assert.equal(ghost.status, 1, "a clause with no parent anywhere passed the input layer:\n" + both(ghost));
  assert.match(both(ghost), /clauses\.csv: ZRS-QQQ-999\.1 references absent parent ZRS-QQQ-999/);
});
