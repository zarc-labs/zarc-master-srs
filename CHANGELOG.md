# Changelog

Notable changes to this register. The format records **what the data does**, not who approved it: this
repository keeps no reviewer, approver or verdict log, because a register that could record its own
approval would be worthless as evidence. Change history is Git history; this file is a readable index of
it.

## 7.0.0 — 2027-01-01

Coordinated production-baseline candidate. This identity aligns the requirements register with the sole
normative OAIF 7.0.0 contract; it does not assert release authorization or verification of requirements.
Every row retains `Status = DRAFT` and `Evidence = NOT RUN`. Historical source observations and stable
requirement identifiers remain engineering evidence, not alternative product baselines. See
[`GOVERNANCE.md`](GOVERNANCE.md) for controlled approval and evidence boundaries.

Measured against `5.0.0` at this branch's base, so the scope of this identity is auditable rather than
asserted: `registers/master.csv` holds 1,183 rows before and after, with zero rows added, zero removed,
and zero differences in `Title`, `Requirement`, `Acceptance`, `Status`, `Evidence`, `Gate`, `Scope`,
`Owner` or `Domain`. What changed is the citation surface and the verification order, not the evidence
state:

- 26 rows re-expressed their `Source_Anchor` to cite retired estate paths through the pinned blobs
  `HIST01`–`HIST17` in `registers/genesis-sources.csv`, so a historical citation resolves against the
  exact revision it was measured at instead of a path that no longer exists. A pin records where a
  requirement came from; it proves nothing about satisfaction.
- `node tools/check.js` refuses an unknown pin key, a malformed line range, and a range that runs past
  the end of the resolved blob.
- CI now verifies generated artifacts read-only (`tools/build.js --verify`, `tools/render.js --verify`)
  instead of regenerating them and then comparing, which graded the same bytes twice.

## 5.0.0 — 2026-12-27

First published version. The version number is the estate's publication identity for this register, not
the fifth revision of this file: nothing was released before it, and there is no earlier section to read
backwards to. Row status is unchanged by the release — every row is still `Status = DRAFT` and
`Evidence = NOT RUN`, because this document is the demand side of the estate and no delegated authority can
record an acceptance against it (§1 and §2 of [`GOVERNANCE.md`](GOVERNANCE.md) state the ceiling).

### Created

- `registers/master.csv` — 1,183 requirements over 57 domains in 12 parts, under the identifier law
  `ZRS-<DOM>-<nnn>` with permanent blocks (`001–199` carried in · `200` reserved and always empty ·
  `201–999` authored).
- `registers/allocations.csv` — the permanent identifier ledger (`ID,Key`, key = `<lane>#<Title>`) that
  makes an identifier outlive its position, so adding or deleting a row never renumbers another row.
- `registers/domains.csv` (57) and `registers/parts.csv` (12) — the model documented in
  [`TAXONOMY.md`](TAXONOMY.md).
- `registers/vocabulary.csv` — 234 controlled values across nine kinds: 11 owner roles, 11 gates,
  7 scopes, 36 profiles plus 20 profile atoms, 13 verification methods, 4 claim scopes, 20 qualifiers,
  112 activation conditions. `tools/check.js` loads them at run time, so a vocabulary and its validator
  cannot drift apart.
- `registers/needs.csv` (62 stakeholder needs) and `registers/needs-bindings.csv` (420 rows) — the demand
  spine; every row names at least one need and every need is named by at least one row.
- `registers/adopted.csv` — 382 rows carried in from the estate's controlled register, text preserved,
  re-identified, with the prior identifier recorded in `annexes/lineage.csv`.
- `registers/clauses.csv` — 46 sub-clauses, each resolving to a parent row that exists.
- `registers/verification.csv` — one `V-<master-id>` record per requirement, 1,183 records, each with
  `Evidence = NOT RUN`.
- `registers/lanes/` — 20 authored lanes: eight measured against the estate (`A1`–`A8`) and twelve
  derived from the ecosystem study (`S1`–`S12`), using the field contract in
  [`CONTRIBUTING.md`](CONTRIBUTING.md).
- Derived tables: `coverage-matrix.csv`, `id-blocks.csv`, `needs-coverage.csv`, `defect-metrics.csv`,
  nine `tally-*.csv`, and `annexes/domain-part-summary.csv`, `annexes/study-coverage.csv`,
  `annexes/vocabulary-gaps.csv`.
- `tools/csv.js` — RFC4180 reader and writer; LF-only; refuses CRLF and ragged rows.
- `tools/build.js` — assembles the master register, the identifier ledger and every derived table;
  `--verify` exits 3 when a committed artifact is not the byte output of its inputs.
- `tools/check.js` — fail-closed validator. Text bands, vocabulary legality, identifier law, citation
  resolution against the estate repositories, the line an anchor lands on, actor and completed-act refusal,
  licence coverage per shipped path together with a refusal of any licence glob that matches no file, the
  published set of contact addresses against the rule in [`GOVERNANCE.md`](GOVERNANCE.md) §15, the
  register-trail and ledger-inventory figures `studies/sdv/LANDSCAPE.md` publishes, a sweep of the
  study and census prose for vocabulary that describes the authoring process rather than the subject, the
  label the rendered row block puts on a citation, and a vacuity plus arithmetic grade on every generated
  table. An estate repository that is not checked out
  beside this one is reported as `citations unmeasured here` rather than scored either way; `--strict-estate`
  promotes that gap to an error for environments expected to hold every checkout, and the four citation defects
  that depend on the shape of a path rather than on the machine stay errors everywhere. Exits 0 clean, 1 on a
  violation, 2 when it could not measure.
- `tools/render.js` — generates `SRS.md` and the coverage annexes; no count in that document is
  hand-written, and the version and date in its header are read from `package.json` and `CHANGELOG.md`
  rather than typed into either.
- `tools/test.js` — runs the gate suite by naming each `tests/*.test.js` file. The shorter
  `node --test tests/` is scanned as a directory by one Node major and resolved as a module path by the two
  the workflow pins, so a directory argument can report a passing suite on the author's machine and no suite
  at all on a runner. An empty discovery exits `2` rather than `0`, `--list` prints what was found, and
  `npm test` is the same command CI runs.
- Documentation is validated as data: `check.js` recomputes the scale table in `README.md`, the figures in
  this file and in [`GOVERNANCE.md`](GOVERNANCE.md) §1, §3, §5, §8, §10 and §11, and the corpus figures in
  [`census/README.md`](census/README.md) from the registers, and refuses a number the register no longer
  holds. Relative links resolve from the document that carries them and are compared segment by segment
  against the directory listing, so a miscased path is reported as a case error on a case-sensitive
  filesystem too rather than as a missing file.
- `tests/` — the register contract (`registers.test.js`), the generated-surface drift gate, and
  `gates.test.js`, which mutates a defective input against each validator and requires the refusal. The
  citation-form gates build a synthetic estate rather than reading whatever checkouts sit beside this one,
  so the suite has the same result count on a machine that holds the estate and a machine that holds none —
  which is what makes a runner's green leg mean something. The suite also holds its own harness to account:
  the launcher must discover every test file on disk, the workflow must invoke `npm test` rather than its own
  copy of the runner, and the licence claim in `GOVERNANCE.md` §11 must still be true of the tree. Five of its
  gates grade the published surface rather than the tool that wrote it: that a rendered row block calls a
  citation an anchor, that every numbered anchor lands on a written line, that every shipped path is licensed
  and every licence glob is used, that no study line describes the machine that wrote it, and that no
  published address is a scraped mailbox. Each is proved by mutation, and each clean run prints the size of
  the population it measured, because a gate that matched nothing also exits zero.
- Documentation: [`README.md`](README.md), [`TAXONOMY.md`](TAXONOMY.md), [`GOVERNANCE.md`](GOVERNANCE.md),
  [`CONTRIBUTING.md`](CONTRIBUTING.md), [`SECURITY.md`](SECURITY.md), [`census/README.md`](census/README.md)
  for the evidence corpus, `.editorconfig`, and under `.github/`: the verification workflow, a pull-request
  checklist, and two issue forms with their configuration.
- Evidence corpus: `census/` — seven files, 3,669 lines measuring the estate's own repositories — and
  `studies/sdv/` — `LANDSCAPE.md` with eighteen survey layers plus sixty supplier dossiers. Anchors in
  the register point into these files, so they are committed with it. Mailboxes appear only as an
  organisation's published route; an address that reached a dossier as commit-author metadata is recorded at
  domain level with its local part withheld, as `GOVERNANCE.md` §15 states and the contact gate enforces.

### Recorded as measured gaps, not corrected

These are counts of what the register does not yet settle. Each is machine-derived
(`registers/defect-metrics.csv`) and each is an owner input listed in `SRS.md`:

- 35 rows state `Applicability` outside the `<activation> / <qualifier>` grammar.
- 45 rows carry more than one obligation; 24 of those are declared split candidates.
- 801 authored rows state no `Claim_scope`.
- 382 carried-in rows state no rationale; they are carried verbatim rather than back-filled with a
  sentence the estate register does not hold.
- 194 rows name an owner role other than their domain's owning role (deliberate cross-role assignment;
  it is counted, not gated).
- The estate's profile catalogue diverges: 70 profile tokens appear on rows against 56 declared.
- One section of `LANDSCAPE.md` is cited by no row; all 60 dossiers and all 18 survey layers are cited.
- `vocabulary-gaps.csv` declares the tokens authors refused to invent.
- Private vulnerability reporting is measured `false` for this repository; see [`SECURITY.md`](SECURITY.md).

## Adding an entry

One release per section, newest first, with the measured counts stated as counts and the command that
re-derives them nearby. The counts in this file are not taken on trust: `tools/check.js` re-reads the
Created list and the measured-gaps section against `registers/master.csv`, `registers/vocabulary.csv` and
`registers/defect-metrics.csv` on every run and refuses a figure the register no longer holds, so a bullet
that goes stale fails the same check as a row that goes wrong. What no gate can protect is a number that
appears in no register — write those with the command that derives them, and drop the sentence rather than
softening it when the measurement changes.
