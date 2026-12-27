# Method — how this corpus was built and how to check it

Method section of the software-defined-vehicle ecosystem study under `studies/sdv/`; every
count below is measured by the commands near the end, and `tools/check.js` re-derives each one
from the files themselves on every run — a figure in this document that stops matching the
corpus fails `npm run check`.

## The parts of the corpus

**`LANDSCAPE.md`** — the synthesis, 1,660 lines (`wc -l`). Six `##` headings: *How to use
this library*, then §1 *The layer model*, §2 *Cross-cutting findings*, §3 *Where the
industry's own narrative is wrong*, §4 *What this study did not reach*, §5 *Open questions*.
§1 defines the eighteen survey layers L01–L18 — each an evidence regime, not a value-chain
step — subjects and active-record counts: L01 OEM in-house software & vehicle OS (79),
L02 China SDV stack (110), L03 Tier-1 integrators, zonal & domain compute (47), L04 Safety
OS, RTOS, hypervisor, virtualization (71), L05 Middleware, comms, vehicle APIs, AUTOSAR
(77), L06 Silicon, BSP and firmware (68), L07 OTA, diagnostics, telematics, cloud, twin
(90), L08 Cybersecurity and functional-safety assurance (66), L09 ADAS/AD software,
simulation, HIL/SIL (88), L10 Cockpit, HMI, connectivity, audio, maps (58), L11 Engineering
toolchain and ALM (73), L12 Standards, foundations, open-source projects (58), L13 Services,
engineering partners, analysts (80), L14 People, academia, research institutions (93), L15
E/E architecture, networking, Tier-2/3 (77), L16 Non-passenger SDV: trucks, off-highway
(47), L17 Monetisation, licensing, business models (47), L18 Japan, Korea and India SDV
stacks (30). The per-layer counts sum to 1,259 — the register's canonical active-record
total.

**`dossiers/`** holds 60 technical dossiers (`D01`–`D60`), one artifact each, built from
`dossiers/TEMPLATE.md`, which fixes the section list: §1 What it actually is, §2
Version and release reality, §3 Interfaces a developer touches, §4 Standards and
conformance, §5 Certification and safety posture, §6 Hardware and OS reach, §7 Licensing
and commercial terms, §8 Adoption evidence, §9 Lock-in mechanics, §10 Integration risk and
known failure modes, §11 Alternatives and the actual trade, §12 Open questions, plus a dated
**Sources** list (enumerated, primary first) and a machine block. Its evidence rules are
binding: no invented version numbers, dates, ASIL claims or customer names; every
load-bearing statement carries a source; trade-press-only facts and unverifiable vendor
claims say so; primary documents beat news. §4 keeps *conformant*, *certified* and
*compatible* separate; §8 separates design win, announced, in production and discontinued.

**`registers/`** — the machine form: `entities.csv` (650 rows), `software.csv` (493),
`people.csv` (116) and `corrections.json`, the adjudication record described below.

## How a record is named

An entity id is `L<layer>-<seq>`, a software id `SW-L<layer>-<seq>`, a people id
`P-L<layer>-<seq>`; the layer segment is the survey layer above, so `SW-L07-024` is a
connectivity-and-cloud artifact record and the sequence number carries no meaning beyond
order of adoption. A dossier is `D<nn>-<slug>`, numbered independently of the layers because a
dossier is one artifact examined in depth rather than a row. The reading passes that built the
corpus are **census passes**, numbered `Pass 1`, `Pass 2`, … in the study prose and in
`corrections.json`; a pass is a sweep over the layers, not a partition of them, and no register
field records a pass — the surviving pass references are prose and the follow-up list below.

## The axes that carry judgement

`entities.csv` and `software.csv` share one 49-column header (`id,rec,name,layer,layer_ref,
layer_tag,kind,kind_seen,…` through `confidence,confidence_raw,org,role,former,programs,
products,competes_with,product_of,sdv_role,unresolved,needs_verification,merged_from,
conflicts_seen,corrections,sources_n,as_of,notes,sources,status`); `people.csv` is
a 14-column role schema keyed on `id,name,layer,org,role,former,…`. Measured across the 1,259
active rows — every row in all three files carries `status = active`:

- `confidence` takes exactly three values — **high 409, medium 708, low 142**
  (entities 189/363/98, software 174/277/42, people 46/68/2).
- `kind` is **not** a closed set. It holds 100 distinct values across the three files, is left
  blank on 154 rows, and 42 of the values occur once. The common labels are `vendor` 149,
  `oem` 85, `platform_stack` 80, `protocol` 68, `services` 59, `toolchain` 58, `tier1` 46,
  `chip` 43; the rest are as-specific-as-the-record-needed (`interface stack (proprietary
  SerDes)`, `in_vehicle_ai_agent`, `market-factor`). Normalising this axis into a declared
  taxonomy is an open owner input, not a solved thing, and `kind_seen` preserves the labels a
  merged record used before its merge.
- Verification axis: `needs_verification` is populated on 21 rows (5 entities, 16 software),
  `unresolved` on 4, and 94 rows carry a `maturity_note` holding evidence prose.

## What `corrections.json` records

The machine-readable record of every judgement not mechanically derivable from the build tools.
Its `purpose` field names the authority it is read against: the eighteen layer sections of
`LANDSCAPE.md` and the records they adjudicate in the three CSVs — and it states that no
section of `LANDSCAPE.md` is edited by any of this. Its list keys and entry counts, as measured:
`canonical_overrides` 2 · `no_merge_groups` 2 · `person_merge_allow` 7 · `field_corrections`
101 · `unresolved_fields` 4 · `retire` 4 · `drop` 1 · `link_additions` 2 · `renames` 10 ·
`split_operations` 1 · `recover_lines` 1 · `reference_fixes` 1 · `verification_tasks` 24
(**16 with a status starting with `open`**) · `premise_corrections` 26 ·
`census_pass_followups` 8 · `explicit_merges` 3. Each field-level correction names the
record id, changed fields and source, so a judgement is auditable without re-running anything.

## Re-measuring this document

Run from the repository root; the comments are the output of these, executed before publication:

```bash
wc -l studies/sdv/LANDSCAPE.md                              # 1660
grep -c "^## " studies/sdv/LANDSCAPE.md                     # 6
ls studies/sdv/dossiers/D*.md | wc -l                       # 60
tail -n +2 studies/sdv/registers/entities.csv | wc -l        # 650
tail -n +2 studies/sdv/registers/software.csv | wc -l        # 493
tail -n +2 studies/sdv/registers/people.csv | wc -l          # 116
head -1 studies/sdv/registers/entities.csv | tr -cd , | wc -c # 48
grep -c "^## " studies/sdv/dossiers/TEMPLATE.md             # 13
```

Thirteen because the template's twelve numbered sections are followed by `## Sources`; the dossier
then adds a `## Machine-readable summary` YAML block after it, carrying `id`, `record`,
`artifact`, `owner`, `buildable`, `evidence_grade`, `cert_refs_found`, `licence_model`,
`adoption_grade`, `lock_in` and `open_questions`; 59 of the 60 dossiers carry that block, and `D08` is the
one that stops at its **Sources** list.

The judgement axes and the adjudication counts need the parsed CSV, so they are one Node script
(no third-party package, and no second language in a repository whose toolchain is Node
standard library only):

```bash
node -e '
const { read } = require("./tools/csv.js");
const r = (f) => read("studies/sdv/registers/" + f + ".csv").records;
const rows = [...r("entities"), ...r("software"), ...r("people")];
const filled = (k) => rows.filter((x) => String(x[k] ?? "").trim()).length;
const count = (k) => rows.reduce((m, x) => ((m[x[k] || "·"] = (m[x[k] || "·"] || 0) + 1), m), {});
const corr = require("./studies/sdv/registers/corrections.json");
console.log("active rows:", rows.length);                                        // 1259
console.log("confidence:", count("confidence"));                                 // { high: 409, medium: 708, low: 142 }
console.log("distinct kind:", new Set(rows.map((x) => String(x.kind ?? "").trim()).filter(Boolean)).size); // 100
console.log("kind blank:", rows.length - filled("kind"));                        // 154
console.log("kind once:", Object.values(count("kind")).filter((n) => n === 1).length); // 42
console.log("maturity_note:", filled("maturity_note"));                           // 94
console.log("needs_verification:", filled("needs_verification"));                 // 21
console.log("unresolved:", filled("unresolved"));                                  // 4
console.log("verification_tasks open:", corr.verification_tasks.filter((t) =>
  String(t.status ?? "").startsWith("open")).length);                             // 16
'
```

`tools/check.js` runs that block, in the same Node that runs the checker, and compares what it prints with
every comment above; the bash lines are re-derived the same way from the files they name.

## What the corpus does not carry

No file under `studies/` points at a document that is not in this repository. The working names
the study used while it was being assembled — the consolidation ledger, the master index, the
per-layer scratch files, and the host paths of the machines that wrote them — appear nowhere in
it, and the records they once named are reachable by their own ids in `registers/` instead. The
probe is exact and not exclusion-filtered — the bracket classes keep the pattern from matching its
own text, so the file that states the rule is tested by it:

```bash
grep -rniE 'C:/[w]orkspace|/[m]nt/|[M]ASTER\.md|[C]ONSOLIDATION\.md|[a]djudications\.md|[b]uild-stats' studies/sdv | wc -l # 0
```

`tools/check.js` runs that test itself over the tracked files under `studies/`, so a pointer that
outlives its target cannot be committed. What *is* left open is recorded as open rather than
smoothed over: the `kind` axis has no declared taxonomy (above), 16 verification tasks remain
`open` in `corrections.json`, 4 rows carry an `unresolved` field, and every dossier §12 states
what could not be settled and what evidence would settle it.

## The two rules the corpus enforces on itself

A citation is a claim about a file: every path, line number and record id is checked against the
repository as it exists, not from memory — when a pointer's target moves or disappears, the
pointer is repaired or the citation dies with it, and the checker refuses a dead name. And an
unresolved question stays labelled unresolved rather than being smoothed into a finding: the
16 open verification tasks, the 4 unresolved fields and the 100-value `kind` axis state exactly
what could not be settled. That is what entitles this corpus to be cited.
