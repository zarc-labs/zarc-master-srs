# Contributing

This repository is a register, not a codebase. Almost every contribution is a row of requirements text.
The governance rules are in [GOVERNANCE.md](GOVERNANCE.md); the domain boundaries are in
[TAXONOMY.md](TAXONOMY.md); report a defect in the register itself per [SECURITY.md](SECURITY.md).

## Adding a row

Write it as a JSON object in `registers/drafts/<lane>.jsonl` — one object per line, UTF-8, LF endings —
then run the chain in [GOVERNANCE.md §9](GOVERNANCE.md). Never write into `registers/master.csv`,
`registers/allocations.csv`, `registers/verification.csv` or `SRS.md`; all four are generated.

```json
{"Domain":"IFC","Title":"Provider Capability Advertisement Binding","Requirement":"The provider protocol document shall bind each advertised capability to the schema version that defines it.","Rationale":"Measured: the provider protocol advertises capabilities by name with no schema reference, so a consumer cannot tell which definition governs a name.","Acceptance":"A capability entry whose named schema is absent from the package is refused at load; a valid entry resolves.","Verification_Method":"Test and Inspection","Gate":"G1","Profile":"Core","Owner":"Platform Owner","Scope":"P","Applicability":"SELECTED:INTEROPERABILITY / CONFIGURATION","Source_Anchor":"GAP: capability names carry no per-name schema reference + census/interfaces.md:250-251 + ZARC/interfaces/schemas/studio-bridge/provider-protocol.json:2","Needs":"ZRN-014"}
```

Field contract — `tools/check.js` enforces every line of it:

| Field | Contract |
| --- | --- |
| `Domain` | a 2–4 character code from `registers/domains.csv` |
| `Title` | 3–7 words, a noun phrase, no modal verb, no trailing period, **unique within the lane file** — it is half of the row's permanent identifier key |
| `Requirement` | exactly one obligation; contains `shall`; 15–45 words; never `must`, `should` or `will` |
| `Rationale` | 8–30 words, pointing at the measured condition — it names a file or a number |
| `Acceptance` | 12–40 words, decidable without judgement: a command, an artifact comparison, or a refusal that must occur |
| `Verification_Method` | one of the 13 values in the `method` set of `registers/vocabulary.csv`, verbatim |
| `Gate` / `Scope` / `Owner` / `Profile` | values from `registers/vocabulary.csv` only — 11 gates, 7 scopes, 11 roles, 36 profiles |
| `Applicability` | `<activation> / <qualifier>`, both halves present in `registers/vocabulary.csv` |
| `Source_Anchor` | `GAP: <the measured defect> + <repo/path:lines>`; see "Citations" below |
| `Needs` | one to three `ZRN-<nnn>` from `registers/needs.csv` |
| `Split_candidate` | `yes` when the row states more than one obligation |
| `Claim_scope` | one of the 4 `claim` values, when the row's claim is bounded by configuration |
| `Notes` | free text, no judgement vocabulary |

Do **not** emit `ID`, `Part`, `Status`, `Evidence`, `Origin`, `Basis` or `Anchor_grade`. The build mints
them: it allocates the identifier from the ledger, sets `Status = DRAFT` and `Evidence = NOT RUN`, and
grades the anchor from its own text.

## How an identifier is issued

`ZRS-<DOM>-<nnn>`: `001–199` are carried-in rows, `200` is reserved and always empty, `201–999` are
authored. Numbers are **not** positional. `registers/allocations.csv` is a committed ledger mapping each
row's key (`<lane>#<Title>`) to its number; a row already in the ledger keeps its number whatever else
changes, and a new row takes the next free number above its domain's high-water mark. Consequences:

- Adding a row anywhere cannot renumber a row anywhere else.
- Deleting a row leaves its ledger line, so its number is never reissued.
- **Renaming a `Title` re-keys the row**: it loses its identifier and gets a new one, and the count in
  `allocations_tombstoned` rises. Treat a title as part of the specification, not as prose.
- Moving a row to another domain is refused by the build. Retire it and author the new row; an
  identifier's domain code is part of its meaning.

## Citations

A citation is a claim about a file, and it is machine-checked: if the path does not exist, the row is
wrong even when the obligation is right.

- A file in this repository is written relative to its root: `census/studio.md:355`,
  `studies/sdv/dossiers/D06-…md:188`.
- A file in another estate repository **must** begin with that repository's name:
  `ZARC/docs/governance/…json`, `ZARC-Studio/runtime/bridge.mjs:120`, `OAIF/schemas/4/…json`,
  `OAIF-verification/…`. A repository-local path with no prefix is read as a path in the organization
  repository and fails `citation-wrong-prefix`.
- A line reference is `path:12-14`. `check.js` re-resolves it, so an edited target file moves the
  citation rather than silently invalidating it.
- Several sources are joined with ` + `; a `GAP:` clause names the measured defect the row closes.
- Never cite a path you have not read. The checker proves the path exists; only you can prove the line
  says what the row claims.

### When the estate is not on your machine

A citation into `ZARC/`, `ZARC-Studio/`, `OAIF/`, `OAIF-verification/` or `.github/` is resolved against
that repository's tracked files, which requires it to be checked out beside this one. When it is not, the
checker does not guess: it counts those anchors under `citations unmeasured here`, names the absent
repositories on the same line, and still exits `0`. Run `node tools/check.js --strict-estate` where every
checkout is expected, and that gap becomes an error.

Four citation defects do not depend on what your machine holds, so they are errors everywhere and the gate
suite reproduces each one against a synthetic estate fixture: a path written against this repository's own
tree that is not there, a repository segment repeated inside the path, a basename two visible repositories
publish, and a prefix naming a repository that does not hold the file. The last three depend on which
repositories are *visible*, which is why the fixture exists — a check that can only fire next to the estate
would be silent in the environment that most needs it.

## The four rules that get contributions rejected

1. **No quantity without a source.** A numeric target is either quoted from a cited file or written as
   `the allocated <thing>`. Inventing a number is the fastest way to fail.
2. **No claim of a completed act.** A row may not name an approver, signer, reviewer or CI run id, and
   may not assert that anything was approved, signed, verified, qualified or accepted. The patterns are
   case-sensitive on purpose: `approved by Responsible` names an actor, `accepted by one tier` does not.
3. **No invented vocabulary.** A code, role or applicability token that does not exist is a vocabulary
   amendment — its own reviewed change to `registers/vocabulary.csv`. Declare
   `profile-gap:<name>` or `vocabulary-gap:<TOKEN>` inside `Source_Anchor` instead of using a token as
   though it were published; those declarations are counted in `annexes/vocabulary-gaps.csv`.
4. **One obligation per row.** If a sentence has two, split it or flag `Split_candidate`. A row flagged
   `multi-obligation-undeclared` by the checker must be split or declared.

## Before you open a pull request

```bash
npm run build          # registers/master.csv + allocations.csv + every derived table
npm run check          # must exit 0; exit 2 means the checker could not measure, not that it passed
npm run render         # SRS.md + annexes
npm run verify         # build --verify, render --verify, check, and the test suite
```

`verify` exits `3` when a committed artifact is not the byte output of its inputs. Regenerate as the
**last** commit of a change so no one ever sees data and artifact disagreeing.

`npm test` runs `node tools/test.js`, which names every `tests/*.test.js` file instead of handing the
directory to `node --test`. That is not decoration: the workflow pins Node 20 and Node 22, where a directory
argument is resolved as a module path and the suite dies before its first gate, while a newer Node scans the
directory and reports everything passing. If you add a test file, the launcher finds it; if the launcher
would find none, it exits `2` rather than reporting a green run over an empty suite.

The same chain is what [`.github/workflows/verify.yml`](.github/workflows/verify.yml) runs on every push to
`main` and every pull request — three legs over two operating systems and two Node majors, then a derived
verdict job — with one step added at the end: the tree must be clean after regeneration, which is the
machine form of "regenerate last". The suite is deliberately independent of what else is checked out on
your machine: the citation-form gates build their own synthetic estate, so a run that passes here passes on
a runner that holds nothing but this repository. If you change citation handling in `tools/check.js`, prove
it by running the suite against an empty workspace:

```bash
ZARC_WORKSPACE=/tmp/nothing-here npm test    # must be the same pass count as npm test
```

The documents are checked as data, not exempted as prose: `check.js` re-verifies the scale table in
[README.md](README.md), the row totals, the per-part table in `TAXONOMY.md`, the vocabulary and anchor-grade
tables in this file and in [GOVERNANCE.md](GOVERNANCE.md), the corpus figures in
[census/README.md](census/README.md), the script-file licence claim in GOVERNANCE.md §11, and every relative
link — resolved from the document that carries it, and case-compared segment by segment against the directory
listing so a miscased path is named as a case error on Linux as well as on Windows.

## Reviews

A register change is reviewed on three questions: is the obligation singular and falsifiable; does the
cited evidence exist; does the domain match the object of the obligation. Gate, owner and profile
choices belong to the owning role, not to the author.

This repository records no reviewer names, approval dates or verdicts — those belong to the estate's
controlled approval record, and a register that could assert its own approval would be worthless as
evidence. If your change fixes something a row claimed, the row's text and the register counts are the
record; there is no separate approval log here.
