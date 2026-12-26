# Changelog

All notable changes to this register. The format is a record of what the data does, not of who
approved it; reviewer identity belongs to the estate's controlled approval record.

## 0.1.0 — initial register (unreleased)

Status: **not released**. No tag, no signature and no acceptance run is claimed by this repository.

### Created

- `registers/master.csv` — 789 requirements over 44 domains in 10 parts, with the identifier law
  `ZRS-<DOM>-<nnn>` and permanent blocks `001-199` inherited / `200` reserved / `201-999` authored.
- `registers/needs.csv` — 54 stakeholder needs (`ZRN-<nnn>`). The legacy register's `Parent` column
  targets this register, so the demand spine is now explicit instead of implicit.
- `registers/clauses.csv` — 46 legacy sub-clauses re-keyed onto master identifiers.
- `registers/verification.csv` — one `V-<master-id>` record per requirement, `Evidence=NOT RUN`.
- Derived tables: `coverage-matrix.csv`, `id-blocks.csv`, `needs-coverage.csv`, `defect-metrics.csv`,
  six `tally-*.csv`, `annexes/domain-part-summary.csv`, `annexes/legacy-namespace-scatter.csv`.
- `tools/csv.js` — RFC4180 reader/writer, LF-only, refuses CRLF and ragged rows.
- `tools/crosswalk.js` — re-baselines the legacy register; fails closed unless the classification set
  equals the legacy row set exactly.
- `tools/build.js` — assembles the master register and every derived table; `--verify` is the drift gate.
- `tools/check.js` — fail-closed validator; reads its allowed sets from the registers at run time,
  resolves every cited path, and grades generated tables for vacuity and arithmetic agreement.
- `tools/render.js` — generates `SRS.md`; no count in the document is hand-written.
- `TAXONOMY.md`, `GOVERNANCE.md`, `CONTRIBUTING.md`, `docs/briefs/`, `lanes/` (7 census files,
  3,547 lines of measured evidence), `provenance/` (legacy registers unmodified + classification
  lanes + blind control + adjudications + corrections).

### Inherited

- 382 controlled rows from `zarc-requirements@4499ea7f`, text preserved verbatim, re-identified.
- All controlled vocabularies: 11 owners, 11 gates, 7 scopes, 36 profiles, 13 verification methods,
  132 applicability conditions.

### Recorded as measured defects, not corrected

- 35 inherited rows state `Applicability` outside the `<activation> / <qualifier>` grammar.
- 46 rows (inherited and authored) carry more than one modal verb; 56 are declared split candidates.
- 185 inherited rows carry a non-high domain confidence.
- Three domains (`CLI`, `BND`, `STU`) have no inherited row; their coverage is entirely authored.
- The estate's profile catalogue diverges: 26 validator codes against 21 published.

### Corrections after verification

- Two authored citations carried a wrong directory prefix; both corrected against
  `git ls-files` and logged with their basis in `provenance/lane-corrections.md`.
- Two invented values were removed from the orchestrator's own control classification before any
  tool consumed it (a nonexistent legacy ID and a domain code outside the catalog).
