"use strict";
// SPDX-License-Identifier: Apache-2.0
// Unit tests for the register CSV layer. Every register in this repository is read and written
// through tools/csv.js, so its quoting, LF enforcement and width refusal are load-bearing.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const CSV = require("../tools/csv.js");

test("parse keeps commas and quotes inside a quoted field", () => {
  const rows = CSV.parse('A,B\n"x, y","say ""hi"""\n');
  assert.deepEqual(rows, [["A", "B"], ["x, y", 'say "hi"']]);
});

test("parse keeps a newline inside a quoted field", () => {
  const rows = CSV.parse('A,B\n"line1\nline2",z\n');
  assert.equal(rows.length, 2);
  assert.equal(rows[1][0], "line1\nline2");
});

test("parse refuses CRLF rather than silently reflowing a register", () => {
  assert.throws(() => CSV.parse("A,B\r\n1,2\r\n"), /CRLF detected/);
});

test("read maps header to records and refuses a ragged row by width", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-csv-"));
  const good = path.join(dir, "good.csv");
  fs.writeFileSync(good, 'ID,Needs\nZRS-A-201,"ZRN-003, ZRN-014"\n', "utf8");
  const r = CSV.read(good);
  assert.deepEqual(r.header, ["ID", "Needs"]);
  assert.equal(r.records.length, 1);
  assert.equal(r.records[0].Needs, "ZRN-003, ZRN-014");

  const bad = path.join(dir, "bad.csv");
  fs.writeFileSync(bad, "ID,Needs\nZRS-A-201\n", "utf8");
  assert.throws(() => CSV.read(bad), /row width 1 != header 2/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("write then read round-trips values that need quoting", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-csv-"));
  const f = path.join(dir, "rt.csv");
  const records = [
    { ID: "1", Text: 'has, a comma' },
    { ID: "2", Text: 'has "quotes" inside' },
    { ID: "3", Text: "" },
  ];
  CSV.write(f, ["ID", "Text"], records);
  const bytes = fs.readFileSync(f, "utf8");
  assert.ok(!bytes.includes("\r"), "writer must emit LF only");
  assert.ok(bytes.endsWith("\n"), "writer must terminate the last line");
  const back = CSV.read(f).records;
  assert.deepEqual(back.map((x) => x.Text), ['has, a comma', 'has "quotes" inside', ""]);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("write emits one row per record and never a ragged line", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zrs-csv-"));
  const f = path.join(dir, "w.csv");
  const out = CSV.write(f, ["A", "B"], [{ A: "1", B: "2" }, { A: "3", B: "4,5" }]);
  assert.deepEqual(out, { rows: 2, cols: 2 });
  assert.equal(fs.readFileSync(f, "utf8").trimEnd().split("\n").length, 3);
  assert.doesNotThrow(() => CSV.read(f));
  fs.rmSync(dir, { recursive: true, force: true });
});
