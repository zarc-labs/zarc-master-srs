#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
/*
  Runs the gate suite.

  Why this file exists: `node --test tests/` behaves differently by Node major. On Node 24 a directory
  argument is scanned for test files; on Node 20 and Node 22 the same argument is resolved as a module
  path, so the run dies with MODULE_NOT_FOUND before a single test executes — a red the pinned majors
  report and the development machine never sees. Explicit file paths are the form every supported major
  accepts, so the launcher discovers them here rather than the command line guessing a shell-dependent
  glob.

  The file list is read from disk, never written out by hand, so a new test file is picked up without an
  edit and a deleted one cannot leave a stale entry. Zero files is a failure, not a pass: a launcher that
  finds nothing would otherwise report success on an empty suite, which is the same trap as a validator
  that only ever passes.

*/
"use strict";
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const dir = path.join(__dirname, "..", "tests");
let files;
try {
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".test.js")).sort();
} catch (e) {
  console.error(`cannot read the tests directory at ${dir}: ${e.message}`);
  process.exit(2);
}

// `--list` prints what the launcher found and exits, so the suite can assert that the runner and the
// directory on disk can never disagree about which files are the suite. Without it, a deleted or renamed
// test file would shrink the run silently, and a green run over fewer files would look like the same green
// run.
const args = process.argv.slice(2);
for (const a of args) if (a !== "--list") {
  console.error(`test.js: unknown argument '${a}'. Usage: node tools/test.js [--list]`);
  process.exit(2);
}
if (args.includes("--list")) {
  if (files.length === 0) {
    console.error(`no *.test.js files found in ${dir}`);
    process.exit(2);
  }
  for (const f of files) console.log(f);
  process.exit(0);
}

if (files.length === 0) {
  console.error(`no *.test.js files found in ${dir} — an empty suite is not a pass`);
  process.exit(2);
}
console.log(`gate suite: ${files.length} test files on Node ${process.version} (${files.join(", ")})`);

const r = spawnSync(process.execPath, ["--test", "--test-concurrency=1", ...files.map((f) => path.join(dir, f))], {
  stdio: "inherit",
  cwd: path.join(__dirname, ".."),
});
if (r.error) {
  console.error(`could not start the test runner: ${r.error.message}`);
  process.exit(2);
}
process.exit(r.status === null || r.status === undefined ? 2 : r.status);
