# zarc-master-srs

The complete software requirements specification for the **`zarc-labs`** organization, version 7.0.0 release candidate: one
register, every capability the organization owns or intends to own, and no implementation code.

The register answers three questions for each capability: what is required, why it is required, and
what observable outcome would settle the question. It is written to be consumed by machines as well
as people — every table in the specification is generated from the CSVs in `registers/`, and a
fail-closed pipeline refuses a document that disagrees with its data.

## What is in here

| Path | Contents |
| --- | --- |
| [`SRS.md`](SRS.md) | The specification: scope and method, controlled vocabularies, stakeholder needs, every normative row, the verification model, coverage tables and annexes |
| [`TAXONOMY.md`](TAXONOMY.md) | The 57 domain boundaries, the part structure they group into, and the rules that assign a row to one |
| [`GOVERNANCE.md`](GOVERNANCE.md) | What authority a row here carries, what it deliberately does not, and the ceiling on agent-authored change |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | The row contract, the vocabulary rules, and the four reasons contributions get rejected |
| `registers/` | The machine form: `master.csv` plus the hand-maintained inputs (`domains.csv`, `parts.csv`, `vocabulary.csv`, `needs.csv`, `needs-bindings.csv`, `adopted.csv`, `clauses.csv`, `lanes/*.jsonl`) and every derived table |
| `annexes/` | Generated annex tables: lineage, domain-part summary, study coverage, vocabulary gaps |
| `census/` | Measured evidence about the estate repositories that authored rows cite; [`census/README.md`](census/README.md) states the method and the editing law |
| `studies/sdv/` | The software-defined-vehicle ecosystem study: landscape survey, per-technology dossiers, adjudication ledger and the register data behind them |
| `tools/` | `csv.js` → `build.js` → `check.js` → `render.js`. Node standard library only, no dependencies |
| `tests/` | Unit, invariant and fail-closed gate tests for the tools and the register |
| `.github/` | The verification workflow, the pull-request checklist, and the issue forms a report arrives through |

## Scale of the register

| Measurement | Value |
| --- | --- |
| Normative rows | **1,183** |
| Adopted from the estate's controlled register | 382 |
| Authored against measurement or the ecosystem study | 801 — 407 estate-census · 394 ecosystem study |
| Domains, and domains with at least one row | 57 · 57 |
| Parts | 12 |
| Controlled vocabulary values | 234 across nine kinds |
| Stakeholder needs, and needs served by at least one row | 62 · 62 |
| Sub-clauses | 46 |
| Verification records | 1,183 — one per row |
| Ecosystem-study objects cited by at least one row | 60 dossiers and 18 survey layers |
| Rows anchored to a file with a line reference | 742 |
| Identifiers issued in the authored block (ledger lines) | 802 |

Every figure above is reproducible: `npm run build` prints the same numbers from the registers, and
`node tools/check.js` compares this table itself against them — a figure here that the register no longer
supports fails the run, the same way a defective row does.

## Reproducing it

```bash
npm run build     # registers/master.csv and every derived table, from the register inputs
npm run check     # fail-closed validation; exit 1 on any error, exit 2 if it could not measure
npm run render    # SRS.md, from the registers only
npm test          # unit, invariant and fail-closed gate tests
npm run verify    # drift gate: build --verify, render --verify, check, test
```

Nothing in `SRS.md` is hand-numbered and no sentence in it is hand-written. `npm run verify` exits
non-zero when a committed artifact is not the exact byte output of its inputs, so the document
cannot quietly disagree with the register it describes.

The read-only `npm run verify` sequence runs on every push to `main`, every pull request and on demand in
[`.github/workflows/verify.yml`](.github/workflows/verify.yml) — three legs over two operating systems
and two Node majors, plus a derived verdict job. The toolchain has no dependencies, so there is nothing
to install and no supply chain to pin beyond the two actions the workflow names by commit.

One difference between a runner and a full workspace is deliberate. The estate repositories are usually
absent from a runner, and an absent checkout is not an absent file: `tools/check.js` then reports those
anchors as `citations unmeasured here: N` and still exits 0, because a machine that could not look cannot
pass or fail the question. Its report always names which repositories it could read, and
`node tools/check.js --strict-estate` turns the gap into an error for the environments that are supposed to
hold every checkout.

A passing run is not a silent one. `tools/check.js` prints a warning census before its verdict, and a
warning is the register's honest residue rather than a failure: a row carried verbatim from the estate
register whose text sits outside the bands this register authors to, an anchor fragment that names a line
without naming a file, a rationale that argues instead of pointing. Every class is counted and up to three
examples of each are printed, because a tally a reader cannot act on is how an honest residue turns into an
unfindable one. The census is derived on every run and deliberately not copied into these documents: a
number quoted out of a report is a number that can go stale.

## Reading conventions

- `ZRS-<DOM>-<nnn>` requirement · `ZRN-<nnn>` stakeholder need · `<master-id>.<k>` sub-clause · `V-<master-id>` verification record.
- Identifier blocks are permanent: `001-199` adopted rows, `200` reserved and always empty,
  `201-999` authored rows. Numbers are issued from the committed ledger `registers/allocations.csv`,
  keyed by lane and title, so adding or deleting a row can never renumber an existing identifier;
  overflow fails the build instead, and a retired number is never reissued.
- Every row is `Status=DRAFT` and `Evidence=NOT RUN`. **This repository makes no verification,
  qualification, approval, signature or acceptance claim about anything in it.** See
  [`GOVERNANCE.md`](GOVERNANCE.md) §2.
- Each authored row carries a `Source_Anchor`. A `GAP:` prefix means the row closes a defect that was
  measured and states where; a row citing the ecosystem study cites a dossier or survey file with a
  line range. A path outside this repository begins with the repository that holds it, and whether the
  checker could resolve it here is stated in its report rather than assumed from the path being present.
- Record identifiers are resolved, not remembered. Every id-shaped token in the tree — `ZRS-…`, `ZRN-…`,
  and the study registers' `L…`/`SW-L…`/`P-L…` forms — must name a row that exists. On the normative
  surface that is the only answer: a requirement citing a retired record is a broken reference. Inside
  `studies/`, a retired id is additionally accepted where the corpus itself declares it, in a live
  register row's merge or conflict field or in a succession record of
  [`studies/sdv/registers/corrections.json`](studies/sdv/registers/corrections.json), so a stale id stays
  traceable to the row that replaced it instead of becoming a pointer with no target.

## Relationship to the other repositories

| Repository | Relation to this register |
| --- | --- |
| `ZARC` | Source of the 382 adopted rows and of every controlled vocabulary. `annexes/lineage.csv` maps each adopted identifier to the identifier it carries there. |
| `ZARC-Studio` | Product surface; `census/studio.md` and `census/interfaces.md` are measured from it |
| `OAIF` | Interoperability contract family |
| `OAIF-verification` | Conformance mechanics whose `NOT_RUN` posture the rows here preserve |
| `.github` | Organization-wide community health files and reusable workflows |

Historical source anchors that no longer exist in the active contract tree are resolved through
`registers/genesis-sources.csv#HISTnn`. A numeric suffix addresses the pinned source blob's lines,
not the CSV. These pins preserve the origin of requirements without reinstating predecessor product
implementations. Their absence in a complete workspace is a failed source-identity check; retrieve
the listed exact commit before running `node tools/check.js --strict-estate`. They do not prove a
requirement is satisfied.

Requirements live here. Implementation, the estate's own CI configuration, baselines, releases and
evidence stay in those repositories — the workflow in this one verifies this register and has no
authority over anything else. A `Source_Anchor` names the file that motivated a row — that is a citation,
not a claim that the file satisfies it.

## Frozen contract baseline

The normative portable contract is the [frozen OAIF release](https://github.com/zarc-labs/OAIF/releases/tag/v7.0.0).
[registers/genesis-sources.csv](registers/genesis-sources.csv) records the exact
contract release, its pinned checker and the native consumer source identities.
These are evidence subjects, not approval of any product or runtime capability.
The register keeps requirement identifiers stable and does not infer a passed
requirement from the presence of a source file. Rows retain `Status=DRAFT` and
`Evidence=NOT RUN` unless reviewed evidence is actually recorded.

Hosted CI for this repository checks the requirements register only. Portable
contract conformance, product qualification, rights clearance and release
authorization are separate decisions.
