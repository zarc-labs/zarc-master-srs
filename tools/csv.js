"use strict";
// SPDX-License-Identifier: Apache-2.0
// Minimal RFC4180-style CSV used by every register in this repository.
// LF only. Windows text-mode writes would otherwise reflow the registers.

function parse(text) {
  if (text.includes("\r\n")) {
    throw new Error("CRLF detected in CSV source - registers must be LF (tools/csv.js)");
  }
  const rows = [];
  let field = "", row = [], q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else { q = false; }
      } else field += c;
      continue;
    }
    if (c === '"') { q = true; continue; }
    if (c === ",") { row.push(field); field = ""; continue; }
    if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; continue; }
    field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ""));
}

function read(file) {
  const rows = parse(require("fs").readFileSync(file, "utf8"));
  if (!rows.length) return { header: [], records: [] };
  const header = rows[0].map((h) => h.trim());
  const records = rows.slice(1).map((r) => {
    if (r.length !== header.length) {
      throw new Error(`row width ${r.length} != header ${header.length}: ${JSON.stringify(r[0])}`);
    }
    const o = {};
    header.forEach((h, i) => { o[h] = r[i].trim(); });
    return o;
  });
  return { header, records };
}

const needQuote = (v) => /[",\n]/.test(v);
function write(file, header, records, cols) {
  const colsToUse = cols || header;
  const out = [colsToUse.map((h) => needQuote(h) ? `"${h.replace(/"/g, '""')}"` : h).join(",")];
  for (const rec of records) {
    out.push(colsToUse.map((h) => {
      const v = rec[h] == null ? "" : String(rec[h]);
      return needQuote(v) ? `"${v.replace(/"/g, '""')}"` : v;
    }).join(","));
  }
  require("fs").writeFileSync(file, out.join("\n") + "\n");
  return { rows: records.length, cols: colsToUse.length };
}

module.exports = { parse, read, write };
