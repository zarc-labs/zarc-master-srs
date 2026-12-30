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
This README does not authorize distribution, claim conformance or acceptance, record a signature
or approval, or change any estate baseline state. The candidate remains `CANDIDATE_NOT_AUTHORIZED`;
this register's rows remain `Status=DRAFT` and `Evidence=NOT RUN`.

Hosted CI for this repository checks the register only; a passing run would not establish
verification of the demonstration candidate, its rights, or its readiness for publication. See
[`GOVERNANCE.md`](GOVERNANCE.md) §§1–2 and 6 for the limits of this register's authority.

## Genesis scope selection (non-normative planning slice)

The first supported engineering release is intended for software-only evaluation of an
explicit virtual reference configuration, not qualification of a physical vehicle. The
following proposed allocations are an initial review input for the Genesis coordinator,
not a new baseline, an acceptance record, or a replacement for any estate-approved
requirements authority. The source of full obligation text and acceptance criteria is
[`registers/master.csv`](registers/master.csv); each selected identifier retains its existing
verification method and its generated verification record. All evidence states here remain
`NOT RUN`.

Measured from the master register at
[`ef6cad19c9208d24748ed598e08681115f039dc4`](https://github.com/zarc-labs/zarc-master-srs/tree/ef6cad19c9208d24748ed598e08681115f039dc4):
1,183 data rows, 57 distinct domains and 23 fields per row; every row is DRAFT / NOT RUN.
The following slice is deliberately incomplete and does not infer a disposition for the
unlisted rows.

| Proposed allocation | Requirement | Proposed owner repository | Acceptance evidence to collect (see full criterion in register) |
| --- | --- | --- | --- |
| Genesis mandatory candidate | ZRS-CHG-005 | .github, ZARC | Scope by supported configuration and an explicit unresolved-allocation review |
| Genesis mandatory candidate | ZRS-TRC-008 | zarc-master-srs, ZARC | Bidirectional trace audit for each applicable stable identifier |
| Genesis mandatory candidate | ZRS-BLD-206 | ZARC | Clean-environment installed distribution version command and repository-only refusal |
| Genesis mandatory candidate | ZRS-CLI-204 | ZARC | Every version spelling agrees with distribution metadata |
| Genesis mandatory candidate | ZRS-TST-010 | ZARC | Admitted configurations, interaction coverage and actual CI evidence |
| Genesis mandatory candidate | ZRS-SIM-001 | ZARC | Deterministic reference scenario results under the register criterion |
| Genesis mandatory candidate | ZRS-SIM-008 | ZARC | Virtual model scope, physical correlation plan and explicit simulation limits |
| Genesis mandatory candidate | ZRS-STU-202 | ZARC-Studio | Distinct planned and recorded task artifact fields, with missing results preserved |
| Genesis mandatory candidate | ZRS-STU-203 | ZARC-Studio | Explicit verdict field in every trace record |
| Genesis mandatory candidate | ZRS-STU-214 | ZARC-Studio | Dated core keyboard workflow results or NOT MEASURED |
| Genesis mandatory candidate | ZRS-EVI-005 | .github, ZARC | Claim scope reconciled with supported configurations and limitations |
| Genesis mandatory candidate | ZRS-EVI-020 | ZARC | Evidence round-trip preserves each execution state separately from acceptance |
| External evidence-dependent | ZRS-IFC-011 | OAIF, OAIF-verification, ZARC | Second implementation and recorded fixture verdicts; local declarations alone insufficient |
| Hardware-dependent | ZRS-HWP-005 | ZARC | Reference-port evidence for selected silicon families; virtual-only results do not settle physical claims |
| Hardware-dependent | ZRS-SIM-005 | ZARC | Virtual-to-physical comparison on named conditions against predefined tolerances |

The remaining 1,168 rows require individual applicability review; their omission from the
table is not a decision to defer, delete or satisfy them. Record selected profiles, source
revision, responsible component, implementation reference, existing acceptance criterion,
verification record and actual observed result for each applicable row before freezing a
scope. The coordinator must distinguish later release, optional, research, hardware,
external-evaluation and not-applicable allocations with rationale; any unknown critical
allocation remains unresolved rather than accepted.

The Genesis candidate must be reviewed in dependency order: master requirements,
OAIF contract, OAIF-verification, ZARC realization, ZARC-Studio evaluation and organization
release documentation. A project-level candidate cannot advance merely because register
validation succeeds. Preserve all earlier dated demonstration references above and resolve
the final manifest from exact component revisions after the integrated tree exists.

## License

Apache-2.0, matching every other repository in the organization. See [`LICENSE`](LICENSE),
[`NOTICE`](NOTICE) and [`REUSE.toml`](REUSE.toml). Security reporting is covered by
[`SECURITY.md`](SECURITY.md).
