# Contributing

This repository is a register, not a codebase. Almost every contribution is a row.

## Adding a row

Write it as a JSON object in `registers/drafts/<lane>.jsonl` — one object per line, UTF-8, LF — then
run the chain. Do not write into `master.csv` or `SRS.md`; both are generated.

```json
{"Domain":"IFC","Title":"Provider Capability Advertisement Binding","Requirement":"The provider protocol document shall bind each advertised capability to the schema version that defines it.","Rationale":"Measured: the provider protocol advertises capabilities by name with no schema reference, so a consumer cannot tell which definition governs a name.","Acceptance":"A capability entry whose named schema is absent from the package is refused at load; a valid entry resolves.","Verification_Method":"Test and Inspection","Gate":"G1","Profile":"Core","Owner":"Platform Owner","Scope":"P","Applicability":"SELECTED:INTEROPERABILITY / CONFIGURATION","Source_Anchor":"GAP: capability names unbound + lanes/L1-interfaces.md:355 + interfaces/schemas/studio-bridge/provider-protocol.json"}
```

Field contract — `tools/check.js` enforces all of it:

| Field | Contract |
| --- | --- |
| `Title` | 3–7 words, noun phrase, no modal verb, no trailing period |
| `Requirement` | exactly one obligation, contains `shall`, 15–45 words, no `must`/`should`/`will` |
| `Rationale` | 8–30 words, must point at the measured condition (name a file or a number) |
| `Acceptance` | 12–40 words, decidable without judgement — a command, an artifact comparison, or a refusal that must occur |
| `Verification_Method` | one of the 13 inherited values, verbatim |
| `Gate` / `Scope` / `Owner` / `Profile` | inherited enumerations only; no invented values |
| `Applicability` | `<activation> / <qualifier>`, both halves present in `registers/inherited-vocabulary.csv` |
| `Source_Anchor` | `lane-file:section + repo/path`; prefix `GAP:` when the row closes a measured defect |

Do **not** emit `ID`, `Status` or `Evidence`. The build mints identifiers and sets `Status=DRAFT`,
`Evidence=NOT RUN`.

## The four rules that get contributions rejected

1. **No quantity without a source.** A numeric target is either quoted from a file (cite it) or
   written as `the allocated <thing>`. Inventing a number is the fastest way to fail review.
2. **No claim of a completed act.** A row may not name an approver, signer, reviewer, CI run id, or
   a dated assent, and may not assert that anything is verified, qualified or accepted.
3. **No invented vocabulary.** A profile code, owner role or applicability token that does not exist
   is a vocabulary amendment, which is its own reviewed change. Declare `profile-gap:<name>` or
   `vocabulary-gap:<TOKEN>` inside `Source_Anchor` instead of using a token as if it existed.
4. **A citation is a claim about a file.** If the path does not exist, the row is wrong even when its
   obligation is right. `tools/check.js` resolves every cited path against the estate repositories
   and reports `citation-wrong-prefix` separately from `citation-unresolved` — fix the prefix, do not
   delete the citation.

## Domains

Pick the domain by the **object of the obligation**, not by the team that would do the work.
`TAXONOMY.md` gives each domain's boundary and its neighbours; the classification lanes' reasoning is
preserved per row in `registers/legacy-map.csv` (`Reason`, `Confidence`, `Classified_By`).

## Before you open a pull request

```bash
npm run build && npm run check          # check must exit 0
npm run render && npm run verify        # no drift in generated artifacts
```

If `check` reports your row in `multi-obligation-undeclared`, split it or set
`"Split_candidate":"yes"` with both halves stated.

## Reviews

A register change is reviewed on three questions only: is the obligation singular and falsifiable;
does the cited evidence exist; does the domain match the object. Gate, owner and profile choices are
the owning role's, not the author's. No reviewer name is recorded in this repository — reviewer
identity belongs to the estate's controlled approval record.
