# zarc-master-srs

The complete requirements specification for the **`zarc-labs`** organization — one register, every
capability, no implementation code.

This repository exists because the estate's controlled register could not serve as the
organization-wide one. That is a measured statement, not an opinion:

| Measurement | Result |
| --- | --- |
| Legacy controlled rows inherited | 382 |
| Legacy rows mentioning `oaif` / `studio` / `plugin` / `i18n` / `spdx` / `agent` / `docker` | 0 · 0 · 0 · 0 · 0 · 0 · 0 |
| Legacy `ADOPT` namespace scattered across master domains | 72 rows → 29 domains |
| Widest legacy namespace scatter | `ADOPT` 29 · `ENG` 17 · `SVC` 12 · `CON` 11 · `VER` 11 |
| Master rows after re-baseline + authoring | **789** = 382 inherited + 407 authored |
| Domains with coverage | 44 of 44, in 10 parts |
| Stakeholder needs carried | 54 (`ZRN-001…`, the legacy `Parent` column's real target) |

The scatter table is generated in [`annexes/legacy-namespace-scatter.csv`](annexes/legacy-namespace-scatter.csv) —
a legacy namespace is not a domain, so identifiers had to be re-minted rather than re-used.

## What is in here

| Path | Contents |
| --- | --- |
| [`SRS.md`](SRS.md) | The specification itself: scope, vocabularies, needs, all 789 normative rows, verification model, annexes |
| [`TAXONOMY.md`](TAXONOMY.md) | The 44-domain boundary definitions and the disambiguation rules that assigned every inherited row |
| `registers/` | Machine form: `master.csv` plus every derived table (coverage matrix, id blocks, needs coverage, tallies, defect metrics) |
| `provenance/` | The legacy registers copied unmodified, the four classification lanes, the blind control classification, the adjudications, and the corrections log |
| `lanes/` | The census evidence every authored row cites — 3,547 lines of measurement from the four estate repositories |
| `tools/` | `crosswalk.js` → `build.js` → `check.js` → `render.js`, Node standard library only |
| `docs/briefs/` | The briefs the authoring and classification lanes worked to, kept so the provenance of a row's *wording rules* is auditable |

## Reproducing it

```bash
npm run crosswalk   # legacy 382 -> registers/rows-inherited.csv + legacy-map.csv
npm run build       # -> registers/master.csv and every derived table
npm run check       # fail-closed validation; exit 1 on any error
npm run render      # -> SRS.md from the registers
npm run verify      # drift gate: build --verify && render --verify && check
```

Nothing in `SRS.md` is hand-numbered. Every count, range and table in it is computed from the CSVs
by [`tools/render.js`](tools/render.js), so the document cannot disagree with the register it
describes, and `npm run verify` fails if anyone tries to make it.

## Reading conventions

- `ZRS-<DOM>-<nnn>` requirement · `ZRN-<nnn>` stakeholder need · `<master-id>.<k>` sub-clause · `V-<master-id>` verification record.
- Identifier blocks never move: `001-199` inherited, `200` reserved and empty, `201-999` authored.
- Every row is `Status=DRAFT` and `Evidence=NOT RUN`. **This repository makes no verification,
  approval, signature or acceptance claim about anything.** See [`GOVERNANCE.md`](GOVERNANCE.md).
- Authored rows carry a `Source_Anchor`; a `GAP:` prefix means the row closes a measured defect and
  states it.

## Relationship to the other repositories

| Repository | Role relative to this register |
| --- | --- |
| `ZARC` | Source of the 382 inherited rows (`zarc-requirements@4499ea7f`) and of every controlled vocabulary |
| `ZARC-Studio` | Product surface; previously named in zero legacy rows |
| `OAIF` | Interoperability contract family; previously named in zero legacy rows |
| `OAIF-verification` | Conformance mechanics whose `qualification: NOT_RUN` state rows here preserve |

Requirements live here; implementation, CI and evidence stay in those repositories. A row's
`Source_Anchor` names the file that motivated it — that is a citation, not a claim that the file
satisfies the row.

## License

Apache-2.0, matching every other repository in the organization. See [`LICENSE`](LICENSE),
[`NOTICE`](NOTICE) and [`REUSE.toml`](REUSE.toml).
