# Governance

How this register is controlled, which estate rules it adopts, and which it deliberately does not
inherit. Written so a reader in another repository can tell what authority a row here has.

## 1. What this repository has authority over

Requirements text and its controlled vocabularies. Nothing else.

It has **no** authority over: implementation, CI configuration, baselines, releases, tags,
signatures, conformance verdicts, or the acceptance state of any estate item. No row here is a
record that any of those happened.

## 2. The §30 ceiling, restated

The estate's delegated-authority record states that agent delegation *"does not and cannot change
any §30 baseline state"*. That ceiling applies to this repository in full:

| Item | State | This repository's relation to it |
| --- | --- | --- |
| Baseline signature | NOT RECORDED | Untouched. No row claims a signature. |
| `approval.json` | Unsigned, `PENDING` | Untouched. |
| Acceptance run | NOT RUN | Untouched. All 789 rows carry `Evidence=NOT RUN`. |
| Conformance band | C0 (ZARC) | Preserved, not advanced. |
| Release tags | `v1.0.0` unsigned only | No tag is minted here. |

An authoring lane that wrote a row claiming an approval, a reviewer, a signer, a dated assent or a
passing CI run would have been rejected by `tools/check.js`. None did: zero rows in the register
name a human actor, a run id or a dated approval (measured by the same checker that grades the
estate's own inherited text).

## 3. Vocabularies are inherited, not invented

| Vocabulary | Count | Source of truth |
| --- | --- | --- |
| Owner roles | 11 | `provenance/legacy-requirements.csv` |
| Gates | 11 | same |
| Scopes | 7 | same |
| Profiles | 36 | same |
| Verification methods | 13 | same |
| Applicability conditions | 132 | `registers/inherited-vocabulary.csv` |

`tools/check.js` **reads its allowed sets from these registers at run time.** A value not present is
an error, so amending a vocabulary and amending the validator cannot drift apart. If a needed value
does not exist, the correct act is a vocabulary amendment as its own reviewed change, not an
invented token in a row.

The gate ladder's *meaning* is a separate matter: the estate allocates gates but documents no ladder.
`SRS.md` §II.1 publishes the reading this register uses, explicitly as a proposal for correction by
the owner who allocated them.

## 4. Approval vocabulary law

Formal states (`PENDING`, `APPROVED`) belong to the controlled approval record. Two consequences:

1. A requirement may **regulate** those tokens (`ZRS-CHG-201` … `205` exist to do exactly that) but
   may not **use** one as a claim about the world.
2. `APPROVED` is not permitted as a loose synonym for "agreed" in prose. The estate's own records
   keep `OWNER_DIRECTION_CONFIRMED` / `WITHDRAWN` in a different domain from formal states, and this
   register preserves that separation.

## 5. Honesty markers are load-bearing

`NOT RUN`, `NOT_RECORDED`, `NOT_QUALIFIED`, `CANDIDATE_NOT_AUTHORIZED` and deny-by-default are
carried verbatim. Rows that *strengthen* a marker are in scope; rows that would remove one are
wrong by construction. Three authored rows exist specifically to make a marker machine-checkable:
`ZRS-TST-208`, `ZRS-BRG-212`, `ZRS-EVI-201`.

## 6. What this repository does not inherit from the estate

The estate's governance tooling is built for a repository with a published Python package, digest
pins on source-traced files, and a DOCX/PDF requirement product. Those mechanisms do not apply here,
and saying so is part of the record:

| Estate mechanism | Adopted? | Why |
| --- | --- | --- |
| `reviewed_files` digest pins | No | This repository has no published package whose artifact set a pin protects. |
| `--check` register regeneration as the last commit | **Equivalent adopted** | `build --verify` / `render --verify` are the drift gate; see §8. |
| Two-tier applicability law | Yes, as a closed gap | The estate's loose register validator and its typed resolver disagree; `ZRS-REG-206` requires one shared rule set and `ZRS-MET-206` requires the applied ruleset version to be recorded with the output. |
| Signed release artifacts | No | Signing authority sits with the owner under §8 of the estate record; nothing here mints a key. |
| Generated DOCX/PDF requirement product | Deferred | No writer exists in the estate (measured); `SRS.md` is the artifact for now. |

## 7. Identifier law

- Grammar `ZRS-<DOM>-<nnn>`; `<DOM>` is a 2-4 character code from `registers/domains.csv`.
- Blocks are permanent: `001-199` inherited, `200` reserved and empty, `201-999` authored.
  Overflow fails the build rather than renumbering.
- An identifier that has been committed never changes meaning. Retiring a row changes `Status`,
  never the ID, and never reuses a number.
- `ZRS` was chosen because it cannot collide with the legacy `ZARC-` namespace in any grep, schema
  regex or importer.

## 8. Change control

A change to the register is a change to a CSV plus a regenerated artifact, in that order:

```
edit registers/drafts/<lane>.jsonl  (or the source register)
node tools/crosswalk.js     # only if classification or overrides changed
node tools/build.js
node tools/check.js         # must exit 0
node tools/render.js
node tools/build.js --verify && node tools/render.js --verify
```

`SRS.md` and every derived table are generated. Editing them by hand is a defect the drift gate
catches: `build --verify` and `render --verify` exit 3 when a committed artifact is not the byte
output of its inputs.

## 9. Domain assignment is judgement, and its error bar is published

The orchestrator classified the 72-row `ADOPT` namespace blind, then compared with the lanes:
**58 of 72 agreed (81 %)**. The 14 disagreements are adjudicated one by one in
`provenance/crosswalk-overrides.csv`, the lane prevailed 13 times, and both the lane's original
value and the final value are kept in `registers/legacy-map.csv`. 185 inherited rows carry a
non-high domain confidence. Anyone who wants to move a row between domains has the measurement
needed to argue with.

## 10. Licensing

Apache-2.0, matching `ZARC`, `ZARC-Studio`, `OAIF`, `OAIF-verification` and `.github` (all five are
public under Apache-2.0). SPDX identifiers are in `tools/*.js`; `REUSE.toml` covers the registers,
lanes and generated documents, which are data rather than code.

## 11. Open owner inputs

Enumerated in `SRS.md` §V.5 with their measured counts. They are inputs, not decisions this
repository has taken: profile catalogue reconciliation (26 validator codes vs 21 published), the
gate ladder's semantics, applicability normalization (35 rows), need assignment for the 407 authored
rows, multi-obligation splits (46 rows), baseline signing, and estate-wide SPDX coverage.
