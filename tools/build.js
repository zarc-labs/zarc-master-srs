"use strict";
// SPDX-License-Identifier: Apache-2.0
// build.js — assemble the master register and every derived table from CSV/JSONL sources.
//
//   node tools/build.js            # write registers/master.csv + derived tables
//   node tools/build.js --verify   # regenerate in memory, compare bytes, exit 3 on drift
//
// Determinism contract: output depends only on the source files and on stable sort keys
// (part, domain, sequence) — never on mtime, hash order or lane file arrival order. Any
// number in the SRS is generated from these files, so prose cannot drift from the register.
//
// Identifier blocks are pre-allocated and never move:
//   001-199 inherited   200 reserved (stays empty)   201-999 authored
// Namespaces: ZRS-<DOM>-<nnn> requirements · ZRN-<nnn> needs · <master-id>.<k> clauses ·
//             V-<master-id> verification records.

const fs = require("fs");
const path = require("path");
const CSV = require("./csv.js");

const ROOT = path.resolve(__dirname, "..");
const REG = path.join(ROOT, "registers");
const PROV = path.join(ROOT, "provenance");
const DRAFTS = path.join(REG, "drafts");
const verify = process.argv.includes("--verify");

const MASTER_COLS = [
  "ID", "Domain", "Part", "Title", "Requirement", "Rationale", "Acceptance", "Verification_Method",
  "Gate", "Profile", "Owner", "Scope", "Applicability", "Claim_scope", "Needs", "Parent", "Status",
  "Evidence", "Origin", "Source_Workstream", "Source_Anchor", "Legacy_ID", "Split_candidate",
  "Confidence", "Notes",
];

const readCsv = (dir, name) => CSV.read(path.join(dir, name)).records;
const rows = [];
const say = (m) => { rows.push(m); if (!verify) console.log(m); };

// ---------- sources ----------
const domains = readCsv(REG, "domains.csv");
const PART = new Map(domains.map((d) => [d.Domain, Number(d.Part)]));
const inherited = readCsv(REG, "rows-inherited.csv");
const legacyMap = readCsv(REG, "legacy-map.csv");
const needsLegacy = readCsv(PROV, "legacy-needs.csv");
const clausesLegacy = readCsv(PROV, "legacy-clauses.csv");
const traceLegacy = readCsv(PROV, "legacy-trace.csv");

const byLegacy = new Map(legacyMap.map((r) => [r.Legacy_ID, r]));
const unmapped = inherited.filter((r) => !byLegacy.has(r.Legacy_ID));
if (unmapped.length) throw new Error(`legacy-map.csv is missing ${unmapped.length} inherited rows: ${unmapped.slice(0, 5).map((r) => r.Legacy_ID).join(", ")}`);

// needs: stable ZRN ids in the legacy N-order, so a need number never moves either
const needId = new Map();
const needs = needsLegacy.map((n, i) => {
  const id = `ZRN-${String(i + 1).padStart(3, "0")}`;
  needId.set(n.ID.trim(), id);
  return { ID: id, Legacy_Need: n.ID.trim(), Need: n.Need };
});

// ---------- authored rows ----------
const draftFiles = fs.existsSync(DRAFTS) ? fs.readdirSync(DRAFTS).filter((f) => f.endsWith(".jsonl")).sort() : [];
const authored = [];
const malformed = [];
for (const f of draftFiles) {
  const text = fs.readFileSync(path.join(DRAFTS, f), "utf8");
  if (text.includes("\r\n")) throw new Error(`${f}: CRLF — drafts must be LF`);
  const lines = text.split("\n").filter((l) => l.trim());
  const lane = f.replace(/\.jsonl$/, "");
  lines.forEach((l, i) => {
    let o;
    try { o = JSON.parse(l); } catch (e) { malformed.push(`${f}:${i + 1} ${e.message}`); return; }
    const d = String(o.Domain || "").trim().toUpperCase();
    if (!PART.has(d)) { malformed.push(`${f}:${i + 1} unknown Domain '${d}'`); return; }
    o._lane = lane; o._seq = i + 1; o._domain = d;
    authored.push(o);
  });
}
if (malformed.length) {
  console.error("REFUSING to build — malformed draft rows:\n  " + malformed.slice(0, 12).join("\n  "));
  if (malformed.length > 12) console.error(`  ... ${malformed.length - 12} more`);
  process.exit(2);
}

// Deterministic order: part, domain, lane, line-in-lane. Independent of readdir surprises.
authored.sort((a, b) =>
  (PART.get(a._domain) - PART.get(b._domain)) ||
  a._domain.localeCompare(b._domain) ||
  a._lane.localeCompare(b._lane) ||
  a._seq - b._seq);

const used = {};
inherited.forEach((r) => {
  const n = Number(r.ID.match(/-(\d{3})$/)[1]);
  used[r.Domain] = Math.max(used[r.Domain] || 0, n);
});
const built = [];
for (const r of inherited) {
  built.push({
    ID: r.ID, Domain: r.Domain, Part: PART.get(r.Domain), Title: r.Title, Requirement: r.Requirement,
    Rationale: r.Rationale, Acceptance: r.Acceptance, Verification_Method: r.Verification_Method,
    Gate: r.Gate, Profile: r.Profile, Owner: r.Owner, Scope: r.Scope, Applicability: r.Applicability,
    Claim_scope: r.Claim_scope,
    Needs: needId.get(r.Parent) || "", Parent: needId.get(r.Parent) || "",
    Status: r.Status, Evidence: r.Evidence, Origin: "inherited",
    Source_Workstream: r.Source_Workstream, Source_Anchor: "", Legacy_ID: r.Legacy_ID,
    Split_candidate: (/split_candidate/.test(r.Notes) ? "yes" : ""),
    Confidence: (/domain-confidence:(\w+)/.exec(r.Notes) || [])[1] || "high",
    Notes: [r.Notes, r.Parent ? `legacy-parent:${r.Parent}` : ""].filter(Boolean).join("; "),
  });
}
const blocks = {};
for (const o of authored) {
  const d = o._domain;
  const n = (blocks[d] = Math.max((blocks[d] || 200), used[d] || 0) + 1);
  if (n === 200) throw new Error(`domain ${d}: attempted to occupy the reserved separator 200`);
  if (n > 999) throw new Error(`domain ${d} overflowed the authored block (999)`);
  built.push({
    ID: `ZRS-${d}-${String(n).padStart(3, "0")}`, Domain: d, Part: PART.get(d), Title: o.Title,
    Requirement: o.Requirement, Rationale: o.Rationale, Acceptance: o.Acceptance,
    Verification_Method: o.Verification_Method, Gate: o.Gate, Profile: o.Profile, Owner: o.Owner,
    Scope: o.Scope, Applicability: o.Applicability, Claim_scope: o.Claim_scope || "",
    Needs: "", Parent: o.Parent || "",
    Status: "DRAFT", Evidence: "NOT RUN", Origin: `authored:${o._lane}`,
    Source_Workstream: "zarc-master-srs/0.1.0",
    Source_Anchor: o.Source_Anchor, Legacy_ID: o.Legacy_ID || "",
    Split_candidate: /^(yes|true)$/i.test(String(o.Split_candidate || "")) ? "yes" : "",
    Confidence: "authored",
    Notes: [
      "authored",
      (o.Requirement.match(/\b(shall|should|must|will)\b/gi) || []).length > 1
        ? `multi-obligation:${(o.Requirement.match(/\b(shall|should|must|will)\b/gi) || []).length}` : "",
    ].filter(Boolean).join("; "),
  });
}
built.sort((a, b) => (a.Part - b.Part) || a.Domain.localeCompare(b.Domain) || Number(a.ID.match(/-(\d{3})$/)[1]) - Number(b.ID.match(/-(\d{3})$/)[1]));

// ---------- clauses ----------
const clauseOut = [];
const clauseOrphans = [];
for (const c of clausesLegacy) {
  const p = byLegacy.get((c.Parent_ID || "").trim());
  if (!p) { clauseOrphans.push(c.Clause_ID); continue; }
  const suffix = (c.Clause_ID || "").split(".")[1] || "";
  clauseOut.push({
    ID: `${p.Master_ID}.${suffix}`, Master_Parent: p.Master_ID, Legacy_Clause_ID: c.Clause_ID,
    Domain: p.Domain, Part: PART.get(p.Domain), Scope: c.Scope, Requirement: c.Requirement,
    Acceptance: c.Acceptance, Status: "DRAFT", Origin: "inherited",
  });
}
clauseOut.sort((a, b) => a.ID.localeCompare(b.ID, undefined, { numeric: true }));

// ---------- verification spine ----------
const traceByLegacy = new Map(traceLegacy.map((t) => [(t.Requirement_ID || "").trim(), t]));
const verification = built.map((r) => {
  const t = r.Legacy_ID ? traceByLegacy.get(r.Legacy_ID) : null;
  return {
    ID: `V-${r.ID}`, Requirement_ID: r.ID, Domain: r.Domain, Gate: r.Gate,
    Method: (t && t.Method) || r.Verification_Method,
    Evidence: (t && t.Evidence) || "NOT RUN",
    Status: "NOT RUN", Origin: r.Origin,
    Legacy_Verification_ID: t ? `V-${t.Requirement_ID}` : "",
  };
});

// ---------- derived tables ----------
const tally = (key, subset = built) => {
  const m = new Map();
  for (const r of subset) m.set(r[key] || "(empty)", (m.get(r[key] || "(empty)") || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
};
const profileUsage = () => {
  const m = new Map();
  for (const r of built) for (const p of String(r.Profile).split("/").map((s) => s.trim()).filter(Boolean)) {
    m.set(p, (m.get(p) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};
const idBlocks = () => domains.map((d) => {
  const ns = built.filter((r) => r.Domain === d.Domain).map((r) => Number(r.ID.match(/-(\d{3})$/)[1])).sort((a, b) => a - b);
  const inh = ns.filter((n) => n <= 199), auth = ns.filter((n) => n >= 201);
  return {
    Domain: d.Domain, Part: d.Part, Title: d.Title,
    Inherited_rows: inh.length, Inherited_max: inh.length ? String(inh[inh.length - 1]).padStart(3, "0") : "-",
    Authored_rows: auth.length, Authored_min: auth.length ? String(auth[0]).padStart(3, "0") : "-",
    Authored_max: auth.length ? String(auth[auth.length - 1]).padStart(3, "0") : "-",
    Next_free: String((ns.length ? ns[ns.length - 1] : 0) + 1).padStart(3, "0"),
    Headroom: 999 - (ns.length ? ns[ns.length - 1] : 0),
    Separator_200_empty: ns.includes(200) ? "VIOLATION" : "ok",
  };
});
const needsCoverage = needs.map((n) => {
  const hits = built.filter((r) => r.Needs === n.ID);
  return {
    ID: n.ID, Legacy_Need: n.Legacy_Need, Need: n.Need,
    Rows: hits.length,
    Inherited: hits.filter((h) => h.Origin === "inherited").length,
    Authored: hits.filter((h) => h.Origin !== "inherited").length,
    Gates: [...new Set(hits.map((h) => h.Gate))].sort().join(" "),
    Parts: [...new Set(hits.map((h) => h.Part))].sort((a, b) => a - b).join(" "),
  };
});
const matrix = domains.map((d) => {
  const rs = built.filter((r) => r.Domain === d.Domain);
  const row = { Domain: d.Domain, Part: d.Part, Title: d.Title, Rows: rs.length };
  for (const g of tally("Gate").map((x) => x[0])) row[g] = rs.filter((r) => r.Gate === g).length || 0;
  return row;
});
const GATE_COLS = tally("Gate").map((x) => x[0]);
const defectList = [
  { Metric: "inherited_rows", Value: inherited.length, Meaning: "controlled legacy rows carried under new IDs" },
  { Metric: "authored_rows", Value: authored.length, Meaning: "new rows closing measured coverage gaps" },
  { Metric: "multi_obligation_rows", Value: built.filter((r) => /multi-obligation/.test(r.Notes)).length, Meaning: "rows carrying more than one modal verb; split candidates" },
  { Metric: "split_candidate_rows", Value: built.filter((r) => r.Split_candidate === "yes").length, Meaning: "explicitly declared split candidates" },
  { Metric: "applicability_non_grammar_inherited", Value: inherited.filter((r) => String(r.Applicability).split("/").length !== 2).length, Meaning: "legacy rows whose Applicability is one token or prose" },
  { Metric: "authored_rows_without_need_link", Value: built.filter((r) => r.Origin !== "inherited" && !r.Needs).length, Meaning: "new rows not yet bound to a stakeholder need (owner assignment pending)" },
  { Metric: "clause_rows_without_parent", Value: clauseOrphans.length, Meaning: "legacy sub-clauses whose parent is not in the controlled 382" },
  { Metric: "rows_with_low_confidence_domain", Value: built.filter((r) => r.Confidence === "low" || r.Confidence === "medium").length, Meaning: "domain assignment the lanes were unsure about" },
  { Metric: "needs_with_zero_rows", Value: needsCoverage.filter((n) => !n.Rows).length, Meaning: "stakeholder needs no requirement currently serves" },
  { Metric: "profile_codes_inherited", Value: new Set(inherited.flatMap((r) => String(r.Profile).split("/").map((s) => s.trim()).filter(Boolean))).size, Meaning: "controlled profile codes carried from the legacy register" },
  { Metric: "profile_codes_unused_by_authored_rows", Value: [...new Set(inherited.flatMap((r) => String(r.Profile).split("/").map((s) => s.trim()).filter(Boolean)))].filter((p) => !authored.some((o) => String(o.Profile).split("/").map((s) => s.trim()).includes(p))).length, Meaning: "profiles no new row touches" },
];

// ---------- write ----------
const out = [];
const put = (file, header, recs) => {
  const target = path.join(REG, file);
  if (verify) {
    const cols = header;
    const lines = [cols.join(",")].concat(recs.map((rec) => cols.map((h) => {
      const v = rec[h] == null ? "" : String(rec[h]);
      return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
    }).join(",")));
    const want = lines.join("\n") + "\n";
    const have = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (have !== want) out.push(`DRIFT ${file} (${have === null ? "absent" : `${Math.abs(have.length - want.length)} bytes differ`})`);
    return;
  }
  const r = CSV.write(target, header, recs);
  out.push(`wrote registers/${file} rows=${r.rows} cols=${r.cols}`);
};

put("master.csv", MASTER_COLS, built);
put("needs.csv", ["ID", "Legacy_Need", "Need"], needs);
put("needs-coverage.csv", ["ID", "Legacy_Need", "Need", "Rows", "Inherited", "Authored", "Gates", "Parts"], needsCoverage);
put("clauses.csv", ["ID", "Master_Parent", "Legacy_Clause_ID", "Domain", "Part", "Scope", "Requirement", "Acceptance", "Status", "Origin"], clauseOut);
put("verification.csv", ["ID", "Requirement_ID", "Domain", "Gate", "Method", "Evidence", "Status", "Origin", "Legacy_Verification_ID"], verification);
put("id-blocks.csv", ["Domain", "Part", "Title", "Inherited_rows", "Inherited_max", "Authored_rows", "Authored_min", "Authored_max", "Next_free", "Headroom", "Separator_200_empty"], idBlocks());
put("coverage-matrix.csv", ["Domain", "Part", "Title", "Rows", ...GATE_COLS], matrix);
// CSV.write takes records keyed by column name; a tally is a [value,count] array, so it must be
// projected. Writing the raw arrays produced six well-formed but EMPTY tables — a generator bug
// that parses cleanly, which is exactly why tools/check.js now gates generated tables for emptiness.
const putTally = (file, key, pairs) => put(file, [key, "Rows"], pairs.map(([value, Rows]) => ({ [key]: value, Rows: String(Rows) })));
putTally("tally-gate.csv", "Gate", tally("Gate"));
putTally("tally-owner.csv", "Owner", tally("Owner"));
putTally("tally-scope.csv", "Scope", tally("Scope"));
putTally("tally-method.csv", "Verification_Method", tally("Verification_Method"));
putTally("tally-origin.csv", "Origin", tally("Origin"));
putTally("tally-profile.csv", "Profile", profileUsage());
put("defect-metrics.csv", ["Metric", "Value", "Meaning"], defectList.map((d) => ({ ...d, Value: String(d.Value) })));

// ---- annexes: the measurement that justified re-baselining ----
const scatter = new Map();
for (const m of legacyMap) {
  const ns = m.Legacy_Namespace;
  if (!scatter.has(ns)) scatter.set(ns, { rows: 0, domains: new Set(), parts: new Set() });
  const s = scatter.get(ns);
  s.rows++; s.domains.add(m.Domain); s.parts.add(m.Part);
}
const ANNEX = path.join(ROOT, "annexes");
const putAnnex = (file, header, recs) => {
  const target = path.join(ANNEX, file);
  if (verify) {
    const lines = [header.join(",")].concat(recs.map((rec) => header.map((h) => {
      const v = rec[h] == null ? "" : String(rec[h]);
      return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
    }).join(",")));
    const want = lines.join("\n") + "\n";
    const have = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (have !== want) out.push(`DRIFT annexes/${file}`);
    return;
  }
  fs.mkdirSync(ANNEX, { recursive: true });
  CSV.write(target, header, recs);
};
putAnnex("legacy-namespace-scatter.csv", ["Legacy_Namespace", "Rows", "Master_domains", "Parts", "Domain_list"],
  [...scatter.entries()].map(([ns, s]) => ({
    Legacy_Namespace: ns, Rows: String(s.rows), Master_domains: String(s.domains.size), Parts: [...s.parts].sort((a, b) => a - b).join(" "),
    Domain_list: [...s.domains].sort().join(","),
  })).sort((a, b) => Number(b.Master_domains) - Number(a.Master_domains) || Number(b.Rows) - Number(a.Rows)));
putAnnex("domain-part-summary.csv", ["Domain", "Part", "Title", "Rows", "Inherited", "Authored", "Gates_used", "Owners_used"],
  domains.map((d) => {
    const rs = built.filter((r) => r.Domain === d.Domain);
    return {
      Domain: d.Domain, Part: d.Part, Title: d.Title, Rows: String(rs.length),
      Inherited: String(rs.filter((r) => r.Origin === "inherited").length), Authored: String(rs.filter((r) => r.Origin !== "inherited").length),
      Gates_used: [...new Set(rs.map((r) => r.Gate))].sort().join(" "), Owners_used: [...new Set(rs.map((r) => r.Owner))].sort().join(" "),
    };
  }));

if (verify) {
  if (out.length) { console.error("build drift detected:\n  " + out.join("\n  ")); process.exit(3); }
  console.log("build --verify: no drift");
  process.exit(0);
}

say(`master rows=${built.length} (inherited=${inherited.length} authored=${authored.length})`);
say(`needs=${needs.length} clauses=${clauseOut.length} (orphans=${clauseOrphans.length}) verification=${verification.length}`);
say(`domains with rows=${new Set(built.map((r) => r.Domain)).size} of ${domains.length}`);
say(out.join("\n"));
