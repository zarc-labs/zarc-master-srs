# Method — how this corpus was built and how to check it

Method section of the software-defined-vehicle ecosystem study under `studies/sdv/`; every
count below is measured by the commands near the end.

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

**`adjudications.md`** — the consolidation ledger, 1,747 lines, 23 `##` sections: one dated
section per survey layer plus close-out, self-audit and correction sections; dossier prose
quotes it by line number and that numbering was preserved and still resolves.

**`registers/`** — the machine form: `entities.csv` (650 rows), `software.csv` (493), `people.csv` (116), `build-stats.json`, `corrections.json`.

## The axes that carry judgement

`entities.csv` and `software.csv` share one 53-column header (`id,rec,name,layer,layer_ref,
layer_tag,kind,kind_seen,…` through `confidence,maturity,maturity_note,unresolved,
needs_verification,merged_from,corrections,as_of,notes,sources,lane,status`); `people.csv` is
a narrower role schema keyed on `id,name,layer,org,role,former,…`. Measured across the 1,259
active rows:

- `confidence` takes exactly three values — **high 409, medium 708, low 142**
  (entities 189/363/98, software 174/277/42, people 46/68/2).
- `kind` is a controlled label where present (`vendor`, `oem`, `tier1`, `chipmaker`;
  `platform_stack`, `protocol`, `toolchain`), with `kind_seen` preserving merged-away labels.
- Verification axis: `needs_verification` is populated on 21 rows (5 entities, 16 software),
  `unresolved` on 4, and 94 rows carry a `maturity_note` holding evidence prose.

## What the two JSON files record

`build-stats.json` holds the build's measured counters: `lane_rows` — line/parsed/repaired/
unparsed counts for all 18 layers, summing to the 1,332 parsed rows — `per_layer` kind,
confidence and maturity splits summing to 1,259, and build totals: 69 merged away, 4 retired,
1 dropped, 98 field corrections applied, 22 id renames, 0 dangling references.

`corrections.json` is the machine-readable record of every judgement not mechanically
derivable from the build tools. Its list keys and entry counts, as measured:
`canonical_overrides` 2 · `no_merge_groups` 2 · `person_merge_allow` 7 · `field_corrections`
97 · `unresolved_fields` 4 · `retire` 4 · `drop` 1 · `link_additions` 2 · `renames` 10 ·
`split_operations` 1 · `recover_lines` 1 · `reference_fixes` 1 · `verification_tasks` 24
(**16 with a status starting with `open`**) · `premise_corrections_this_build` 26 ·
`dossier_wave_followups` 8 · `explicit_merges` 3. Each field-level correction names the
record id, changed fields and source, so a judgement is auditable without re-running anything.

## Re-measuring this document

Run from the repository root; the comments are the output of these, executed before publication:

```bash
wc -l studies/sdv/LANDSCAPE.md studies/sdv/adjudications.md   # 1660 / 1747
grep -c "^## " studies/sdv/LANDSCAPE.md                       # 6
grep -c "^## " studies/sdv/adjudications.md                   # 23
ls studies/sdv/dossiers/D*.md | wc -l                         # 60
tail -n +2 studies/sdv/registers/entities.csv | wc -l         # 650
tail -n +2 studies/sdv/registers/software.csv | wc -l         # 493
tail -n +2 studies/sdv/registers/people.csv | wc -l           # 116
python - <<'EOF'
import csv, io, json, collections
rows = []
for f in ['entities', 'software', 'people']:
    rows += list(csv.DictReader(io.open('studies/sdv/registers/%s.csv' % f, encoding='utf-8')))
print('active rows:', len(rows))
print('confidence:', dict(collections.Counter(r['confidence'] for r in rows)))
print('maturity_note rows:', sum(1 for r in rows if (r.get('maturity_note') or '').strip()))
print('needs_verification rows:', sum(1 for r in rows if (r.get('needs_verification') or '').strip()))
corr = json.load(io.open('studies/sdv/registers/corrections.json', encoding='utf-8'))
print('corrections keys:', {k: len(v) for k, v in corr.items() if isinstance(v, list)})
print('verification_tasks open:', sum(1 for t in corr['verification_tasks']
      if str(t.get('status', '')).startswith('open')))
EOF
```

## Pointer residue that is deliberately left standing

Two machine files in `registers/` still name documents that are not part of this repository:
`corrections.json` cites `CONSOLIDATION.md` (6 lines) and `MASTER.md` (3 lines) as the authority for
individual adjudications — including its own `purpose` field and several `recorded_in` fields — and refers
to per-layer `lanes/` files on 3 lines; `software.csv` does the same on 1 line. They are **not**
rewritten, for one reason: those strings are quotations of the state of the record at the moment the
judgement was made. Re-pointing them would edit the history the file exists to preserve, and the corpus's
second rule — an unresolved or superseded thing stays labelled as one — forbids that more than it forbids
a dead name.

Everything a reader or a requirement might *follow* has been repaired: no absolute workspace URL remains
in any study document or dossier, and the prose pointers that were live (`MASTER.md` → `LANDSCAPE.md`,
`CONSOLIDATION.md line N` → `adjudications.md line N`, per-layer row counts → `registers/build-stats.json`,
record-level citations → `registers/corrections.json`) now resolve inside this repository. To re-check:

```bash
grep -rn 'C:/workspace' studies/sdv | grep -v METHOD.md | wc -l   # 0 outside this file's own probe
grep -rln 'MASTER\.md\|CONSOLIDATION\.md' studies/sdv             # corrections.json, software.csv, here
```

## The two rules the corpus enforces on itself

A citation is a claim about a file: every path, line number and record id is checked with
`grep` against the repository as it exists, not from memory — when a pointer's target moves
or disappears, the pointer is repaired, as the ledger's dated retractions record. And an
unresolved question stays labelled unresolved rather than being smoothed into a finding: the
16 open verification tasks, the 4 unresolved fields and every dossier §12 entry state
exactly what could not be settled and what evidence would settle it. That is what entitles
this corpus to be cited.
