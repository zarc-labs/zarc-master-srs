# zarc-master-srs

The complete software requirements specification for the **`zarc-labs`** organization, version 5.0.0: one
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
| Rows anchored to a file with a line reference | 741 |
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

The same sequence runs on every push to `main`, every pull request and on demand in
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

Requirements live here. Implementation, the estate's own CI configuration, baselines, releases and
evidence stay in those repositories — the workflow in this one verifies this register and has no
authority over anything else. A `Source_Anchor` names the file that motivated a row — that is a citation,
not a claim that the file satisfies it.

## Demonstration baseline (non-normative candidate)

For demonstration planning only, the proposed target snapshot is identified by the following
supplied Git object IDs. These pins are candidate references, not a released or accepted baseline.

| Repository / object | Exact candidate identifier |
| --- | --- |
| OAIF `main` commit | `1114e5a2ac7ad6d445b9a4d613cb460302673de8` |
| OAIF tree | `3c70f235a3617d806c984a02a33bc3e7785580a7` |
| OAIF published release commit `v6.0.0` | `b78f386513d1b143edf129ffbe020ed0db838687` (tree `beab414a6a00be74ae80045016e165e64169997e`) |
| OAIF-verification `main` commit | `e46f7f6dbc4040c0819d9e005172fd458fe095f4` |
| OAIF-verification tree | `9ab509f804983f8b834cfa2f046efc932b33b907` |
| Genesis blob | `83e8a3d5bf16ad705ac4ff8dd81f36a819704eb9` |

Read 2026-12-28T20:33Z rather than carried as supplied. The two `main` rows are a dated snapshot of a moving
ref, not a baseline: this candidate surface has been re-keyed three times in one day. The immutable anchor in
this table is the `v6.0.0` release row, and any reading that depends on a `main` tip must be re-derived before
use:

```bash
gh api repos/zarc-labs/OAIF/commits/main --jq '"commit=\(.sha) tree=\(.commit.tree.sha)"'
gh api repos/zarc-labs/OAIF-verification/commits/main --jq '"commit=\(.sha) tree=\(.commit.tree.sha)"'
```

The Genesis blob identifier is carried unchanged from the supplied set and was not re-derived here. The first
draft of this section named OAIF `8db91c4f068f02be5e23f890462ee686e042eb05`; that value was superseded by the
re-key rather than removed for being wrong about the date it was written.

**Dated correction, later the same day.** OAIF `main` moved twice more after the first re-pin. Pull request
#515 merged `343fb4108e7c0191bbf211ef3c80453c68e84029` onto `154a7585881b06a0e45547a9b7536eec277e62d3` (tree
`6b3383249af01d112cf28739d8de2ceb5b4786de`) to give `a193ac03261ea0cc5506bf835cedd2a67c298850` (tree
`57f2b541bc975a3bbd904a239066d70be1067175`), and `main` has since moved again to the value in the table above;
both of those intermediate identities are named here rather than deleted, so the lineage of the pin is
recoverable. The `v6.0.0` row was added because a release now exists to point at: GitHub release id
`500282239`, published 2026-12-28T03:00:05Z from `b78f386513d1b143edf129ffbe020ed0db838687` with assets
`OAIF-6.0.0.zip` and `OAIF-6.0.0.zip.sha256`. That tag is **lightweight** — the ref resolves to a commit object,
not to a tag object, so it carries no tagger and no tag-object signature, and this register records it as a
published object identity, not as an acceptance. The tag commit is an ancestor of the `main` commit named
above. The OAIF-verification rows were re-read on the same pass and also moved: `e3abfa19259351655c8884bd89a5faec5eea93ac`
is superseded by the `main` tip in the table above.

What was verified here and what was not, stated per leg: every object identity in the table except the Genesis
blob was read from the remote of the repository that owns it (`gh api .../commits/main`, which returns the commit
object and its resolved tree in one reading), and the release id, timestamp and asset names came from
`gh api repos/zarc-labs/OAIF/releases`. Not verified here: the *contents* of any of those objects, the
correspondence between the published archive and the pinned tree, and the Genesis blob, which is carried from
the supplied set.

The Genesis blob above is a supplied target whose existence, contents and correspondence have not been
independently verified here. Publication, rights clearance and reviews remain pending.

**Dated correction, 2026-12-30 (Genesis lane).** That gap was closed by measurement rather than by
assertion. `git cat-file -t 83e8a3d5bf16ad705ac4ff8dd81f36a819704eb9` reports `blob` in the local
`OAIF`, `ZARC` and `ZARC-Studio` checkouts, and `git ls-tree` at OAIF `9d48210b6fa6d75092d448657a5715a930abe3d0`
lists exactly that object id for `edition6/genesis-zonal.json` — the same 25,288-byte JSON whose node and
service counts are recorded above. The supplied Genesis blob identifier is therefore the pinned OAIF zonal
declaration, not a separate artifact, and its correspondence is now established at that revision. Still not
established: publication, rights clearance and review, which stay pending. The `OAIF-verification`,
`zarc-master-srs` and `.github` checkouts hold no such object, which is expected for a content-addressed
blob and is stated rather than smoothed over.
This README does not authorize distribution, claim conformance or acceptance, record a signature
or approval, or change any estate baseline state. The candidate remains `CANDIDATE_NOT_AUTHORIZED`;
this register's rows remain `Status=DRAFT` and `Evidence=NOT RUN`.

Hosted CI for this repository checks the register only; a passing run would not establish
verification of the demonstration candidate, its rights, or its readiness for publication. See
[`GOVERNANCE.md`](GOVERNANCE.md) §§1–2 and 6 for the limits of this register's authority.

## Genesis release baseline (proposed, generated)

Genesis is the initiative to ship a supported engineering release of the estate without waiting for the
whole register to be discharged. The scope slice used to be a hand-written table in this file: 83 rows and
six prose categories, with "1,100 untriaged" asserted rather than measured. It is now derived, and every
figure lives in generated registers rather than in this paragraph.

The first supported engineering release is intended for software-only evaluation of an explicit virtual
reference configuration. **It is not qualification of a physical vehicle, and nothing here is an approval.**
The classification is a proposed review input: it supersedes no requirements authority, changes no row's
applicability, owner, gate or acceptance criterion, and promotes nothing. Every row stays `Status=DRAFT`
with `Evidence=NOT RUN`, including the rows this slice marks mandatory.

### What is generated, and from what

Three hand-maintained inputs and nine generated artifacts, all under `registers/`:

| File | Hand-maintained or generated | Holds |
| --- | --- | --- |
| `genesis-rules.csv` | input | the ordered release-class ladder: 16 rules, the last one total |
| `genesis-selections.csv` | input | the 83-row review slice migrated out of this file, with a named decider and a decision status |
| `genesis-sources.csv` | input | the pinned estate sources the slice cites: repository, full revision, path, what was read |
| `genesis-classification.csv` | generated | one row per register row: class, the rule that fired, the signal it matched |
| `genesis-applicability-matrix.csv` | generated | Genesis applicability matrix: class crossed with rows, domains, parts, origin, prose signals |
| `genesis-applicability-by-part.csv` | generated | the same crossed with the twelve parts |
| `genesis-allocation-matrix.csv` | generated | requirement allocation matrix for the release-scoped rows |
| `genesis-traceability.csv` | generated | requirements traceability matrix: source, rationale, acceptance, verification, evidence, maturity, dependencies |
| `genesis-verification-applicability.csv` | generated | which verification methods a Genesis host can discharge, per class |
| `genesis-future-development.csv` | generated | future-development requirements register: every row outside the release scope, with its re-entry condition |
| `genesis-open-decisions.csv` | generated | open-decision register: the eight questions this lane cannot close by rule |
| `genesis-metrics.csv` | generated | the counts, in the shape `defect-metrics.csv` already uses |

Re-measured from `registers/master.csv` at the current tip: the register holds 1,183 rows across 57 domains,
and the ladder partitions all of them into exactly one of the seven classes the Genesis directive fixes.
No class count is repeated in this file on purpose — `node tools/build.js --verify` regenerates the tables
and a green drift gate is the statement that the numbers in `SRS.md` Part VI are the numbers the register
holds. Read them there.

### Regenerate

```bash
node tools/build.js            # derives registers/genesis-*.csv from the three genesis inputs + master.csv
node tools/render.js           # renders SRS.md Part VI from those tables
node tools/check.js            # grades the classification, the matrices and the pinned source revisions
npm test                       # the invariant suite, including "every requirement carries exactly one class"
ZARC_WORKSPACE=/path/to/estate node tools/check.js --strict-estate   # fail if a pinned source path no longer resolves
```

`--strict-estate` is what turns "this workspace does not hold ZARC" from a reported gap into an error; a
run that cannot resolve a pinned reference must not be reported as a run that verified it.

### Follow-up allocation and reference review

[`registers/genesis-reference-proposals.csv`](registers/genesis-reference-proposals.csv) is a hand-maintained
review input for GD-02 through GD-04, not a generated allocation or a new requirements authority. It names
proposed components for 16 previously unallocated release-scoped rows, using full commit and Git blob
identities checked against the owning repositories' pinned source files on 2026-12-31. The proposals
record what each file shows and the remaining acceptance activity. A source blob reference establishes
neither a passing requirement nor an implementation satisfying the criterion. Each proposal remains
`PROPOSED_UNREVIEWED` / `NOT RUN`; generated allocation/traceability matrices are unchanged pending
accountable selection and approval. The invariant suite checks identities, release-scope membership,
non-promotion and exact blob resolution when a sibling estate checkout is available; absent checkouts
are reported as unmeasured rather than as verified references.

### Authority boundary, stated rather than implied

Three requirement surfaces coexist in the estate, and this repository changes none of their states:

1. **`ZARC/docs/requirements/`** — the estate's own controlled register, source of the 382 carried rows
   (`annexes/lineage.csv` maps the identifiers). Its approval state at the revision the census measured was
   `PENDING`. This repository restates those rows; it does not supersede them, and where the two disagree on
   requirement text the estate register governs while this register's identifier governs trace.
2. **`registers/master.csv`** — this master register: the carried rows plus the authored ones. It is the
   requirements surface with the widest scope, and it is still `DRAFT` throughout.
3. **`registers/genesis-*.csv`** — a projection of surface 2 for one release, not a fourth register. Delete
   it and the register is unchanged; a class is an annotation, never a renumbering or a weakened criterion.

The controlled transition between them is written out in `SRS.md` Part VI.7: a row changes class in the
generated table and nowhere else, identifiers never move, acceptance thresholds are not edited to obtain a
pass, and no row is promoted on the strength of a document — including this one. An AI-agent review of this
slice is internal engineering review; it is not independent or third-party qualification, and the
`external-qualification-dependent` and `hardware-dependent` classes exist precisely because those
qualifications have not happened.
## License

Apache-2.0, matching every other repository in the organization. See [`LICENSE`](LICENSE),
[`NOTICE`](NOTICE) and [`REUSE.toml`](REUSE.toml). Security reporting is covered by
[`SECURITY.md`](SECURITY.md).
