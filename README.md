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
The 83 individually selected rows below supersede the 15-row initial planning slice; all 15
original selections are retained with their proposed category. This is a **proposed review
allocation**, not a change to the master register's applicability or owner vocabulary. The
full, unchanged obligation and acceptance criterion are in the master CSV. The table lists its
existing verification method and a concise planning reason, which does not weaken any criterion.
Every selected row stays DRAFT / NOT RUN, irrespective of statuses recorded in other repositories.

| Proposed allocation | Rows |
| --- | ---: |
| Genesis mandatory candidate | 62 |
| Genesis optional candidate | 3 |
| Later release candidate | 3 |
| Hardware-dependent | 8 |
| External evidence-dependent | 7 |
| Untriaged (no decision) | 1,100 |
| Total register | 1,183 |

### Pinned source observations

Each source below was read at the listed immutable revision on 2026-12-30. These observations
provide trace entry points for the proposed allocations, **not verification outcomes**. Multiple
sources in a row identify distinct things to reconcile; none is declared sufficient on its own.

| Source key | Exact source | Observation / limitation |
| --- | --- | --- |
| SR | [Pinned record](https://github.com/zarc-labs/zarc-master-srs/blob/ef6cad19c9208d24748ed598e08681115f039dc4/registers/master.csv) | Master register — normative source text and stable IDs (planning decisions below are not normative changes). |
| CO | [Pinned record](https://github.com/zarc-labs/.github/blob/6bcac9e3f2381d60f10b3af1e22f33823e68f106/genesis/candidate-manifest.json) | Coordination manifest: unverified compatibility and incomplete gates. |
| CL | [Pinned record](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/src/engineering/cli.py) | Source command dispatcher; actual installed behavior still needs execution. |
| PK | [Pinned record](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/tests/test_distribution_packaging.py) | Distribution boundary tests; metadata in [pyproject](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/pyproject.toml). Neither source proves a clean install. |
| SC | [Pinned record](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/docs/guides/getting-started.md) | Reference evaluator guide and [scenario snapshot tests](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/tests/test_scenario_snapshot.py). Results not measured. |
| EV | [Pinned record](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/interfaces/schemas/local-engineering/evidence.schema.json) | Evidence envelope distinguishes result_state from source_verdict, but schema presence does not establish a round trip or acceptance. |
| OA | [Pinned record](https://github.com/zarc-labs/OAIF/blob/9d48210b6fa6d75092d448657a5715a930abe3d0/edition6/release.json) | Edition 6 candidate (6.0.1); [Genesis declaration](https://github.com/zarc-labs/OAIF/blob/9d48210b6fa6d75092d448657a5715a930abe3d0/edition6/genesis-zonal.json) has six abstract nodes and 21 members. Publication blocked. |
| VC | [Pinned record](https://github.com/zarc-labs/OAIF-verification/blob/57d9a5b7ed79c84a6f92f178fbe8c1d0b9369efb/README.md) | Reference semantics commands; separate from independent conformance. |
| CX | [Pinned record](https://github.com/zarc-labs/ZARC/blob/db30a2c40c27776c9d7abac4e8741415ff5444fe/src/engineering/integration/oaif/edition6_candidate.py) | ZARC candidate constants and [Studio pin](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/docs/oaif-6.0.0-release-pin.json) use spec 154a7585881b06a0e45547a9b7536eec277e62d3 and verifier e3abfa19259351655c8884bd89a5faec5eea93ac. OAIF current candidate uses verifier e46f7f6dbc4040c0819d9e005172fd458fe095f4. Exact-subject mismatch remains open. |
| DE | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/docs/virtual-demo-coverage.md) | Documented local evaluator flow; screenshots and runtime results still to collect. |
| TA | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/requirements/tasks.json) | 1,207 rows: 82 TESTED, 1,111 IMPLEMENTED, 1 NOT_APPLICABLE, 4 NOT_STARTED and 9 BLOCKED; zero VERIFIED or ACCEPTED. |
| TR | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/requirements/trace.json) | 71 records, all lack verdict key; upstream allocation NOT ASSESSED. |
| BE | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/requirements/benchmark.json) | All six benchmark targets state not measured. |
| PS | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/package.json) | Package 6.0.0, workspace paths; [README](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/README.md) declares prerequisites, not an installed acceptance result. |
| PL | [Pinned record](https://github.com/zarc-labs/ZARC-Studio/blob/4286b4ad343657459018ff1a55fa96d4982f25ee/docs/platform-support-declaration.json) | Platform file records Linux x64 VERIFIED, remaining five targets PENDING; these are recorded states, not fresh measurements. |

### Row-level review queue

| Requirement | Proposed allocation | Proposed responsible repository | Source key(s) | Existing verification method | Planning reason / outstanding checkpoint |
| --- | --- | --- | --- | --- | --- |
| ZRS-CHG-005 | Genesis mandatory candidate | .github, ZARC | CO | Review and Analysis | Scope manifest must reconcile admitted configurations before claims. |
| ZRS-TRC-008 | Genesis mandatory candidate | zarc-master-srs, ZARC | SR, CO | Review and Test | Applicable rows still need trace audit and accountable allocation. |
| ZRS-TRC-003 | Genesis mandatory candidate | ZARC | EV | Review and Analysis | Fact provenance review is necessary for evidence exchange. |
| ZRS-TRC-006 | Genesis mandatory candidate | ZARC | EV | Review and Test | Preserve change history separately from observed evidence. |
| ZRS-TRC-007 | Genesis mandatory candidate | ZARC-Studio, ZARC | TR, EV | Analysis and Test | Require linked engineering graph assessment for the demo. |
| ZRS-TRC-201 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Stable identifiers must survive the planning change. |
| ZRS-TRC-202 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Record identifier capacity behavior before claiming stable IDs. |
| ZRS-TRC-203 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Adopted row alias must stay resolved. |
| ZRS-TRC-204 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Reconcile alias set coverage. |
| ZRS-TRC-207 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Require generated verification record identity per selected row. |
| ZRS-TRC-208 | Genesis mandatory candidate | zarc-master-srs | SR | Test and Inspection | Keep stakeholder need enumeration as data. |
| ZRS-TRC-209 | Genesis mandatory candidate | zarc-master-srs | SR | Review and Analysis | Scope review cannot renumber split candidates. |
| ZRS-BLD-001 | Genesis mandatory candidate | ZARC | PK | Review and Analysis | Release distribution requires lawful reconstructable inputs. |
| ZRS-BLD-004 | Genesis mandatory candidate | ZARC | PK, CO | Test and Inspection | Release target inputs must be reproducible. |
| ZRS-BLD-201 | Genesis mandatory candidate | ZARC | PK | Test and Inspection | Compare actual wheel inventory with declared package contents. |
| ZRS-BLD-202 | Genesis mandatory candidate | ZARC | PK | Test and Analysis | Check isolated build backend agreement. |
| ZRS-BLD-203 | Genesis mandatory candidate | ZARC | PK | Test and Analysis | Compare reconstructed artifact digests and timestamp source. |
| ZRS-BLD-204 | Genesis mandatory candidate | ZARC | PK | Test and Inspection | Check typing-marker packaging disposition. |
| ZRS-BLD-205 | Genesis mandatory candidate | ZARC | PK | Test and Analysis | Collect package licensing references for evaluation. |
| ZRS-BLD-206 | Genesis mandatory candidate | ZARC | PK, CL | Independent review and test when the acceptance criterion specifies a fixture | Clean wheel install and checkout-only command distinction. |
| ZRS-BLD-207 | Genesis mandatory candidate | ZARC | PK | Test and Inspection | Reconcile package identity with build declarations. |
| ZRS-BLD-208 | Later release candidate | ZARC | SR | Test and Inspection | Generated normative document output remains separate from software evaluator distribution. |
| ZRS-CLI-201 | Genesis mandatory candidate | ZARC | CL | Test | Evaluator needs deterministic unknown-command outcome. |
| ZRS-CLI-202 | Genesis mandatory candidate | ZARC | CL, PK | Test | Installed artifact cannot imply checkout-only file support. |
| ZRS-CLI-203 | Genesis mandatory candidate | ZARC | CL | Test | Environment diagnosis belongs in install verification. |
| ZRS-CLI-204 | Genesis mandatory candidate | ZARC | CL, PK | Test and Inspection | Reported version must agree with metadata. |
| ZRS-CLI-205 | Genesis mandatory candidate | ZARC | CL | Test and Inspection | Command discovery must match executable catalog. |
| ZRS-CLI-206 | Genesis mandatory candidate | ZARC | CL | Test and Inspection | Evidence exchange envelope must preserve defined fields. |
| ZRS-TST-010 | Genesis mandatory candidate | ZARC | PK, CO | Review and Test | Need actual CI results for admitted software configurations. |
| ZRS-SIM-001 | Genesis mandatory candidate | ZARC | SC | Simulation | Same virtual inputs need repeatable normalized observations. |
| ZRS-SIM-002 | Hardware-dependent | ZARC | SC | Simulation | Virtual orchestration alone cannot establish physical bench portability. |
| ZRS-SIM-003 | Genesis mandatory candidate | ZARC | SC | Simulation | Virtual provider capabilities and limitations need documented outcomes. |
| ZRS-SIM-004 | External evidence-dependent | ZARC | SC | Simulation | Two independent providers are required by the existing criterion. |
| ZRS-SIM-005 | Hardware-dependent | ZARC | SC | Simulation | Compare physical and virtual fixtures under predefined conditions. |
| ZRS-SIM-006 | Genesis mandatory candidate | ZARC | SC, OA | Simulation | Record ordering and logical time on the admitted software scenario. |
| ZRS-SIM-007 | External evidence-dependent | ZARC | SC | Review and Analysis | Equivalent scenarios across independent providers need new measurements; physical bench is conditional. |
| ZRS-SIM-008 | Genesis mandatory candidate | ZARC | SC | Simulation | Publish model boundaries and differential plan. |
| ZRS-SIM-009 | External evidence-dependent | ZARC | SC | Simulation | Independent simulator comparison remains separate from the self-demonstration. |
| ZRS-SIM-201 | Hardware-dependent | ZARC | SC, SR | Test and Inspection | Physical-case floor is not settled by virtual simulation. |
| ZRS-SIM-202 | Later release candidate | ZARC | SR | Test and Inspection | Renode-specific inventory remains an additional provider lane unless selected. |
| ZRS-SIM-203 | Genesis mandatory candidate | ZARC | SC | Test and Inspection | Preserve observed step outcomes in any evaluation report. |
| ZRS-SIM-204 | Genesis optional candidate | ZARC-Studio | DE | Independent review and test when the acceptance criterion specifies a fixture | Scenario-import subset needs evidence if advertised; not assumed necessary for the core native-free example. |
| ZRS-SIM-205 | External evidence-dependent | ZARC, ZARC-Studio | DE, SC | Test and Simulation | Multiple format engines require pairwise results before equivalence claim. |
| ZRS-SIM-206 | Hardware-dependent | ZARC | SR | Test and Review | Vendor HIL rig equivalence not demonstrated in a virtual-only release. |
| ZRS-SIM-207 | Hardware-dependent | ZARC | SR | Test and Inspection | Bench format-removal disposition needs real affected rigs. |
| ZRS-SIM-208 | Later release candidate | ZARC | SC | Test and Simulation | Provider semantic-change comparisons need a separate versioned tool campaign. |
| ZRS-SIM-209 | Genesis optional candidate | ZARC | SC | Test and HIL | Co-simulation binaries need platform-attributed results if selected. |
| ZRS-SIM-210 | Hardware-dependent | ZARC | SC | Analysis, Test and HIL | Physical/emulated fidelity comparison needs bench records. |
| ZRS-SIM-211 | Hardware-dependent | ZARC | SR | Test and Review | Bench automation edition attribution requires the actual bench tool. |
| ZRS-HWP-005 | Hardware-dependent | ZARC | SC, SR | Test and Inspection | Real silicon-family port evidence absent in virtual scope. |
| ZRS-IFC-011 | External evidence-dependent | OAIF, OAIF-verification, ZARC | OA, VC | Review and Test | Second implementation and observed fixture results are required. |
| ZRS-OAIF-201 | Genesis mandatory candidate | OAIF, ZARC, ZARC-Studio | OA, CX | Test and Inspection | Separate contract-format, release and consumer pin identities. |
| ZRS-OAIF-203 | Genesis mandatory candidate | OAIF | OA | Test and Inspection | Schema-index agreement is a relevant publication check. |
| ZRS-OAIF-204 | Genesis mandatory candidate | OAIF | OA | Test and Inspection | Derive dialect counts from exact current artifacts. |
| ZRS-OAIF-209 | Genesis mandatory candidate | ZARC-Studio | CX | Test and Inspection | Consumer pin must resolve at one authoritative source. |
| ZRS-OAIF-210 | Genesis mandatory candidate | ZARC, ZARC-Studio | CX | Test and Inspection | Record measured revision drift without changing pins. |
| ZRS-OAIF-219 | Genesis mandatory candidate | OAIF-verification | VC, OA | Independent review and test when the acceptance criterion specifies a fixture | Record exact verifier and specification subjects per result. |
| ZRS-OAIF-001 | External evidence-dependent | OAIF, ZARC | OA, VC, CX | Test and Inspection | Transport qualification requires corresponding fixture and independent evidence; local evaluation is insufficient. |
| ZRS-STU-201 | Genesis mandatory candidate | ZARC-Studio | TA | Test and Inspection | Candidate register has no accepted tasks; no release acceptance claim. |
| ZRS-STU-202 | Genesis mandatory candidate | ZARC-Studio | TA | Test and Inspection | Planned and recorded artifacts must remain distinct. |
| ZRS-STU-203 | Genesis mandatory candidate | ZARC-Studio | TR | Test and Inspection | Trace records need explicit verdict disposition. |
| ZRS-STU-204 | Genesis mandatory candidate | ZARC-Studio | TR | Test and Inspection | Upstream allocation is explicitly not assessed; reconcile selected rows. |
| ZRS-STU-205 | Genesis mandatory candidate | ZARC-Studio | BE | Test and Analysis | First-load observations needed for scope-bounded delivery. |
| ZRS-STU-213 | Genesis mandatory candidate | ZARC-Studio | BE | Test and Inspection | Accessibility engine scope needs actual artifacts. |
| ZRS-STU-214 | Genesis mandatory candidate | ZARC-Studio | BE | Test and Inspection | Record keyboard workflow results or NOT MEASURED. |
| ZRS-STU-215 | Genesis mandatory candidate | ZARC-Studio | DE | Test | Served product must state its scope honestly. |
| ZRS-STU-216 | Genesis mandatory candidate | ZARC-Studio | PS, CO | Test and Inspection | Reconcile package, release and requirement versions without conflating axes. |
| ZRS-STU-217 | Genesis mandatory candidate | ZARC-Studio | PS | Test and Inspection | Declared entrypoint must be launchable in selected distribution. |
| ZRS-STU-221 | Genesis mandatory candidate | ZARC-Studio | BE | Test and Analysis | Do not claim frame-rate qualification without named measurement. |
| ZRS-DXP-001 | Genesis mandatory candidate | ZARC, ZARC-Studio | CL, PS | Test and Inspection | Clean evaluation tutorial needs timed, reproducible execution. |
| ZRS-DXP-002 | External evidence-dependent | ZARC, ZARC-Studio | DE, SC | Review and Analysis | Independent first-use evaluation requires a participant and agreed budget. |
| ZRS-DXP-201 | Genesis mandatory candidate | ZARC-Studio | PS | Test and Inspection | Reconcile declared runtime floors with prerequisites. |
| ZRS-DXP-202 | Genesis mandatory candidate | ZARC-Studio | PS | Test | Document second interpreter prerequisite where test entry requires it. |
| ZRS-DXP-203 | Genesis mandatory candidate | ZARC-Studio | PS, DE | Test | Clean clone must reach the documented workspace. |
| ZRS-DXP-205 | Genesis mandatory candidate | ZARC-Studio | PS, DE | Test | Check onboarding sequence outcomes per step. |
| ZRS-DXP-206 | Genesis optional candidate | ZARC-Studio | PS | Test | Compressed host is a selected optional serving path only if claimed. |
| ZRS-WEB-001 | Genesis mandatory candidate | ZARC, ZARC-Studio | SC, DE | Test and Inspection | Architecture and inventory observations must agree with selected model. |
| ZRS-WEB-202 | Genesis mandatory candidate | .github, ZARC-Studio | CO, DE | Test and Inspection | Published evidence references need pinned candidate subject. |
| ZRS-WEB-203 | Genesis mandatory candidate | .github, ZARC-Studio | CO, DE | Test | Public wording should stay within actually observed scope. |
| ZRS-WEB-204 | Genesis mandatory candidate | .github, ZARC-Studio | CO, DE | Test and Inspection | Scope markers must agree across publication surfaces. |
| ZRS-WEB-207 | Genesis mandatory candidate | ZARC-Studio | PL | Test and Inspection | Publish target-specific support states without upgrading them. |
| ZRS-EVI-005 | Genesis mandatory candidate | .github, ZARC | CO, EV | Review | Scope and limitations must derive from the current configuration evidence. |
| ZRS-EVI-020 | Genesis mandatory candidate | ZARC | EV | Review and Test | Round-trip distinct execution result states before making evidence claims. |

Every untriaged row remains unresolved, not implicitly deferred, deleted, optional or satisfied.
The review queue includes 62 proposed mandatory candidates whose complete existing criteria must
be reconciled before scope freeze. Attach the selected configuration and implementing component,
trace every stable identifier bidirectionally, collect the existing verification record and actual
execution outcome, and document open allocation gaps. External and hardware-dependent rows need
their own results even where the virtual example carries similar declarations. Optional and later
release candidates require corresponding claim limitations; they do not grant an exemption if the
capability is subsequently advertised. Unknown critical scope remains unresolved rather than accepted.

The Genesis candidate must be reviewed in dependency order: master requirements,
OAIF contract, OAIF-verification, ZARC realization, ZARC-Studio evaluation and organization
release documentation. A project-level candidate cannot advance merely because register
validation succeeds. Preserve all earlier dated demonstration references above and resolve
the final manifest from exact component revisions after the integrated tree exists.

## License

Apache-2.0, matching every other repository in the organization. See [`LICENSE`](LICENSE),
[`NOTICE`](NOTICE) and [`REUSE.toml`](REUSE.toml). Security reporting is covered by
[`SECURITY.md`](SECURITY.md).
