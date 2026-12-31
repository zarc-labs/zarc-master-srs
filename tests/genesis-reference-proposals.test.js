"use strict";
// SPDX-License-Identifier: Apache-2.0
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const CSV = require("../tools/csv.js");

const root = path.resolve(__dirname, "..");
const load = (name) => CSV.read(path.join(root, "registers", name)).records;
const proposals = load("genesis-reference-proposals.csv");
const allocation = new Map(load("genesis-allocation-matrix.csv").map((r) => [r.ID, r]));
const classes = new Map(load("genesis-classification.csv").map((r) => [r.ID, r]));
const allowedRepos = new Set(["ZARC", "ZARC-Studio", "OAIF", "OAIF-verification", ".github", "zarc-master-srs"]);
const fullHash = /^[a-f0-9]{40}$/;

test("reference proposals remain scoped, unique and non-promoting", () => {
  assert.ok(proposals.length > 0, "empty proposal review");
  assert.equal(new Set(proposals.map((r) => r.ID)).size, proposals.length, "duplicate proposed allocation");
  for (const p of proposals) {
    const row = allocation.get(p.ID), cls = classes.get(p.ID);
    assert.ok(row && cls && cls.Release_Scoped === "yes", p.ID+" is not a release-scoped requirement");
    assert.equal(row.Responsible_Repository, "UNASSIGNED", p.ID+" is not awaiting allocation");
    assert.equal(cls.Status, "DRAFT");
    assert.equal(cls.Evidence, "NOT RUN");
    assert.ok(allowedRepos.has(p.Proposed_Repository), p.ID+" unknown repository");
    assert.ok(fullHash.test(p.Revision) && fullHash.test(p.Blob), p.ID+" invalid source object identity");
    assert.ok(p.Path && !p.Path.startsWith("/") && !p.Path.endsWith("/") && !p.Path.includes("\\") &&
      !p.Path.split("/").includes(".."), p.ID+" unsafe path");
    assert.ok(p.Proposed_Component.trim() && p.Observation.trim() && p.Remaining_Verification.trim());
    assert.equal(p.Reference_Status, "BLOB_RESOLVED_INTERNAL_REFERENCE");
    assert.equal(p.Owner_Disposition, "PROPOSED_UNREVIEWED");
    assert.equal(p.Evidence_Disposition, "NOT RUN");
  }
});

test("proposal blob references resolve exactly where an estate checkout is available", (t) => {
  const workspace = process.env.ZARC_WORKSPACE || path.dirname(root);
  let checked = 0, unmeasured = 0;
  for (const p of proposals) {
    const dir = p.Proposed_Repository === "zarc-master-srs" ? root : path.join(workspace, p.Proposed_Repository);
    if (!fs.existsSync(path.join(dir, ".git"))) {
      unmeasured++;
      continue;
    }
    const git = (...args) => execFileSync("git", ["-C", dir, ...args], {encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
    assert.equal(git("cat-file", "-t", p.Revision), "commit", p.ID+" revision not a commit");
    assert.equal(git("rev-parse", p.Revision+":"+p.Path), p.Blob, p.ID+" exact blob mismatch");
    assert.equal(git("cat-file", "-t", p.Blob), "blob", p.ID+" source is not a blob");
    checked++;
  }
  t.diagnostic("Source blob checks: "+checked+" exact; "+unmeasured+" NOT MEASURED (checkout absent). Structural proposal test is not requirement acceptance.");
  assert.equal(checked+unmeasured, proposals.length);
});
