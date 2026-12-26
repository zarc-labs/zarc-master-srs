"use strict";
// SPDX-License-Identifier: Apache-2.0
// crosswalk.js — re-baselines the inherited ZARC register into master IDs.
//
//   node tools/crosswalk.js            # write registers/rows-inherited.csv + legacy-map.csv
//   node tools/crosswalk.js --report   # print per-domain counts and ADOPT control disagreement
//
// ID blocks are pre-allocated so that an identifier never moves:
//   001-199  inherited rows (one per controlled ZARC row)
//   201-999  newly authored rows
//   200      reserved separator, must stay empty
// The tool fails closed instead of renumbering if a domain overflows its block.

const fs = require("fs");
const path = require("path");
const CSV = require("./csv.js");

const ROOT = path.resolve(__dirname, "..");
const LEGACY = path.join(ROOT, "provenance", "legacy-requirements.csv");
const CLS_DIR = path.join(ROOT, "provenance");
const SRC = "zarc-requirements@4499ea7f";

const MASTER_COLS = [
  "ID", "Domain", "Title", "Requirement", "Rationale", "Acceptance", "Verification_Method",
  "Gate", "Profile", "Owner", "Scope", "Applicability", "Claim_scope", "Stakeholder_Needs",
  "Parent", "Status", "Evidence", "Source_Workstream", "Legacy_ID", "Notes",
];

function domains() {
  const { records } = CSV.read(path.join(ROOT, "registers", "domains.csv"));
  return Object.fromEntries(records.map((d) => [d.Domain, { part: Number(d.Part), title: d.Title }]));
}

// Title derivation is mechanical and labelled as such in Notes.
const TRAILING_STOP = /\b(and|the|a|an|of|for|to|in|on|with|that|from|by|between|each|every|its|is|are|as|at|under|over|when|where|not)$/i;
const MODAL = /\b(shall|should|must|will)\b\s*/i;
function deriveTitle(req) {
  // The obligation clause, not the subject clause: cut at the first modal verb.
  let s = req;
  const m = s.match(MODAL);
  if (m && m.index > 0 && m.index < 90) s = s.slice(m.index + m[0].length);
  s = s
    .replace(/^(the|this|a|an)\s+/i, "")
    .replace(/^[A-Z][A-Za-z0-9-]+\s+(shall|will|should|must)\s+/i, "")
    .trim();
  let words = s.split(/\s+/).slice(0, 7);
  // A second modal means the legacy row carries two obligations; keep the first clause only.
  const second = words.findIndex((w) => /^(shall|should|must|will)[,;:]?$/i.test(w));
  if (second > 1) words = words.slice(0, second);
  while (words.length > 2 && TRAILING_STOP.test(words[words.length - 1])) words.pop();
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(" ").replace(/[.,;:]$/, "");
}

// Orchestrator adjudication of lane classifications. Applied after the lane files, never rewriting them.
function loadOverrides() {
  const f = path.join(CLS_DIR, "crosswalk-overrides.csv");
  if (!fs.existsSync(f)) return new Map();
  const { records } = CSV.read(f);
  const bad = [];
  const DOM = domains();
  for (const r of records) {
    if (!DOM[r.Domain]) bad.push(`override ${r.Legacy_ID}: unknown domain ${r.Domain}`);
  }
  if (bad.length) throw new Error("crosswalk-overrides.csv invalid:\n  " + bad.join("\n  "));
  return new Map(records.map((r) => [r.Legacy_ID, r]));
}

function loadClassifications(DOM) {
  const files = fs.readdirSync(CLS_DIR).filter((f) => /^classify-C\d+\.csv$/.test(f)).sort();
  const map = new Map();
  const bad = [];
  for (const f of files) {
    const { records } = CSV.read(path.join(CLS_DIR, f));
    for (const r of records) {
      const id = (r.Legacy_ID || "").trim();
      const d = (r.Domain || "").trim().toUpperCase();
      if (!id || !/^ZARC-[A-Z0-9]+-.+$/.test(id)) { bad.push(`${f}: malformed Legacy_ID '${id}'`); continue; }
      if (!DOM[d]) { bad.push(`${f}: ${id} has unknown domain '${d}'`); continue; }
      if (map.has(id)) bad.push(`${f}: duplicate classification for ${id}`);
      map.set(id, {
        domain: d,
        confidence: (r.Confidence || "").toLowerCase(),
        split: (r.Split_candidate || "").toLowerCase(),
        reason: r.Reason || "",
        file: f,
      });
    }
  }
  return { map, bad, files };
}

function main() {
  const reportOnly = process.argv.includes("--report");
  const DOM = domains();
  const { records: legacy } = CSV.read(LEGACY);
  const { map: cls, bad, files } = loadClassifications(DOM);
  const overrides = loadOverrides();
  let adjudicated = 0;
  for (const [id, ov] of overrides) {
    const c = cls.get(id);
    if (!c) continue;
    if (c.domain !== ov.Domain) adjudicated++;
    c.raw_domain = c.raw_domain || c.domain;
    c.domain = ov.Domain;
    c.adjudication = ov.Adjudication;
    c.reason = ov.Note;
  }
  if (adjudicated) console.log(`overrides applied: ${overrides.size} rows read, ${adjudicated} domain changed`);

  const missing = legacy.filter((r) => !cls.has(r.ID)).map((r) => r.ID);
  const extra = [...cls.keys()].filter((k) => !legacy.some((r) => r.ID === k));

  console.log(`legacy rows=${legacy.length} classified=${cls.size} classify_files=[${files.join(",")}]`);
  console.log(`unclassified=${missing.length} unknown_to_legacy=${extra.length} malformed=${bad.length}`);
  if (missing.length) console.log("  first unclassified: " + missing.slice(0, 12).join(", "));
  if (extra.length) console.log("  first unknown: " + extra.slice(0, 12).join(", "));
  bad.slice(0, 10).forEach((b) => console.log("  ! " + b));

  // Control comparison: my own independent ADOPT pass, kept as a disagreement measurement.
  const ctrlFile = path.join(CLS_DIR, "orchestrator-adopt-control.csv");
  if (fs.existsSync(ctrlFile)) {
    const { records: ctrl } = CSV.read(ctrlFile);
    let agree = 0, differ = 0;
    const diffs = [];
    for (const c of ctrl) {
      const mine = c.Domain.trim().toUpperCase();
      const theirs = cls.get(c.Legacy_ID.trim());
      if (!theirs) continue;
      const lane = theirs.raw_domain || theirs.domain;
      if (lane === mine) agree++;
      else { differ++; diffs.push(`${c.Legacy_ID}: orchestrator=${mine} lane=${lane} final=${theirs.domain}${theirs.adjudication ? " (" + theirs.adjudication + ")" : ""}`); }
    }
    console.log(`ADOPT control: rows=${ctrl.length} agree=${agree} differ=${differ}`);
    diffs.slice(0, 25).forEach((d) => console.log("  ~ " + d));
  }

  const perDomain = {};
  for (const r of legacy) { const c = cls.get(r.ID); if (c) (perDomain[c.domain] = perDomain[c.domain] || []).push(r.ID); }
  console.log("--- inherited rows per domain ---");
  for (const [d, ids] of Object.entries(perDomain).sort((a, b) => DOM[a[0]].part - DOM[b[0]].part || b[1].length - a[1].length)) {
    console.log(`  ${d} (part ${DOM[d].part}) ${ids.length}${ids.length > 199 ? "  << OVERFLOW" : ""}`);
  }
  const unused = Object.keys(DOM).filter((d) => !perDomain[d]);
  console.log("domains with no inherited row: " + (unused.length ? unused.join(",") : "none"));
  const mo = legacy.filter((r) => (r.Requirement.match(/\b(shall|should|must|will)\b/gi) || []).length > 1);
  console.log(`legacy rows with >1 modal (multi-obligation candidates): ${mo.length} of ${legacy.length}`);
  mo.slice(0, 8).forEach((r) => console.log("  * " + r.ID + " :: " + r.Requirement.slice(0, 96)));

  if (reportOnly) return;
  if (missing.length || extra.length || bad.length) {
    console.error("REFUSING to write: classification set is not exactly the legacy row set");
    process.exit(2);
  }

  // Deterministic ordering: part, domain, then legacy ID — independent of lane file order.
  const ordered = legacy.slice().sort((a, b) => {
    const da = cls.get(a.ID).domain, db = cls.get(b.ID).domain;
    if (da !== db) return DOM[da].part - DOM[db].part || da.localeCompare(db);
    return a.ID.localeCompare(b.ID);
  });

  const used = {};
  const multiObligation = [];
  const out = [];
  for (const r of ordered) {
    const c = cls.get(r.ID);
    const n = (used[c.domain] = (used[c.domain] || 0) + 1);
    if (n > 199) throw new Error(`domain ${c.domain} overflowed the inherited block (199)`);
    const modals = (r.Requirement.match(/\b(shall|should|must|will)\b/gi) || []).length;
    if (modals > 1) multiObligation.push(`ZRS-${c.domain}-${String(n).padStart(3, "0")}`);
    out.push({
      ID: `ZRS-${c.domain}-${String(n).padStart(3, "0")}`,
      Domain: c.domain,
      Title: deriveTitle(r.Requirement),
      Requirement: r.Requirement,
      Rationale: "",
      Acceptance: r.Acceptance,
      Verification_Method: r.Verification_method,
      Gate: r.Gate,
      Profile: r.Profile,
      Owner: r.Owner,
      Scope: r.Scope,
      Applicability: r.Applicability,
      Claim_scope: r.Claim_scope,
      Stakeholder_Needs: r.Stakeholder_needs,
      Parent: r.Parent,
      Status: r.Status,
      Evidence: r.Evidence,
      Source_Workstream: SRC,
      Legacy_ID: r.ID,
      Notes: [
        "title:derived",
        modals > 1 ? `multi-obligation:${modals}` : "",
        c.confidence && c.confidence !== "high" ? `domain-confidence:${c.confidence}` : "",
        c.split === "yes" ? "split_candidate" : "",
        c.reason ? `domain-reason:${c.reason}` : "",
      ].filter(Boolean).join("; "),
    });
  }

  const legacyMapCols = ["Legacy_ID", "Master_ID", "Legacy_Namespace", "Domain", "Part", "Lane_Domain", "Confidence", "Adjudication", "Split_candidate", "Reason", "Classified_By"];
  const legacyMap = out.map((m) => ({
    Legacy_ID: m.Legacy_ID,
    Master_ID: m.ID,
    Legacy_Namespace: m.Legacy_ID.split("-")[1],
    Domain: m.Domain,
    Part: DOM[m.Domain].part,
    Lane_Domain: cls.get(m.Legacy_ID).raw_domain || cls.get(m.Legacy_ID).domain,
    Confidence: cls.get(m.Legacy_ID).confidence,
    Adjudication: cls.get(m.Legacy_ID).adjudication || "",
    Split_candidate: cls.get(m.Legacy_ID).split,
    Reason: cls.get(m.Legacy_ID).reason,
    Classified_By: cls.get(m.Legacy_ID).file,
  }));

  const a = CSV.write(path.join(ROOT, "registers", "rows-inherited.csv"), MASTER_COLS, out);
  const b = CSV.write(path.join(ROOT, "registers", "legacy-map.csv"), legacyMapCols, legacyMap);
  console.log(`wrote registers/rows-inherited.csv rows=${a.rows} and registers/legacy-map.csv rows=${b.rows}`);
  const spread = {};
  for (const m of legacyMap) {
    const ns = m.Legacy_Namespace, d = m.Domain;
    (spread[ns] = spread[ns] || new Set()).add(d);
  }
  console.log("--- legacy namespaces that scatter across >3 master domains ---");
  Object.entries(spread).filter(([, s]) => s.size > 3).sort((x, y) => y[1].size - x[1].size)
    .forEach(([ns, s]) => console.log(`  ${ns}: ${s.size} domains -> ${[...s].sort().join(",")}`));
}

main();
