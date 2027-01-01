# Governance

What this register controls, what a row here is worth as evidence, and how a change to it is made. The
generated specification is [`SRS.md`](SRS.md); the domain model is [`TAXONOMY.md`](TAXONOMY.md).

## 1. Authority

This repository has authority over **requirements text and the controlled vocabularies that text may
use** — 1,183 rows, 57 domains, 12 parts, 62 stakeholder needs.

It has no authority over implementation, CI configuration, baselines, releases, tags, signatures,
conformance verdicts, or the acceptance state of anything in the estate. Every row is
`Status = DRAFT` and `Evidence = NOT RUN` (measured: `DRAFT` 1,183 of 1,183, `NOT RUN` 1,183 of 1,183).
**A row in this register is a sentence that is permitted to be written, not a thing that was done.**

## 2. The estate baseline ceiling

The estate's delegated-authority record holds that agent delegation *"does not and cannot change any
§30 baseline state"*. That ceiling is inherited here in full and is the reason §1 reads as it does:

| Estate item | Its state | This register's relation to it |
| --- | --- | --- |
| Baseline signature | NOT RECORDED | Untouched. No row claims a signature. |
| `approval.json` | Unsigned, `PENDING` | Untouched. |
| Acceptance run | NOT RUN | Untouched. All rows carry `Evidence = NOT RUN`. |
| Conformance band | C0 | Preserved, not advanced. |
| Release tags | ZARC `v1.0.0`, `v6.0.0`, `v6.0.1` — annotated, none signed | Untouched: this register mints no estate tag. Its own candidate identity is `7.0.0`, carried identically by `package.json`, `CHANGELOG.md` and the `SRS.md` header; a tag cut from this repository is annotated and unsigned, because no signing key is held here and the ceiling above is unchanged by releasing. |

Formal states (`PENDING`, `APPROVED`) belong to the controlled approval record, so a requirement may
*regulate* those tokens — rows `ZRS-CHG-201` through `ZRS-CHG-205` exist to do exactly that — but may
not *use* one as a claim about the world. `APPROVED` is therefore not available here as a loose
synonym for "agreed"; the estate keeps direction-confirmed and withdrawn in a different domain from
formal states, and that separation is preserved.

## 3. Vocabularies are data, and the validator reads them

Every closed set lives in [`registers/vocabulary.csv`](registers/vocabulary.csv) as
`Set,Value,Kind,Meaning` rows — 234 of them, in nine kinds under seven `Set` labels:

| Kind | Values | `Set` | Used by |
| --- | --- | --- | --- |
| role | 11 | `owner` | `Owner` |
| gate | 11 | `gate` | `Gate` |
| scope | 7 | `scope` | `Scope` |
| profile | 36 | `profile` | `Profile` |
| profile-atom | 20 | `profile` | the composite profile grammar |
| method | 13 | `method` | `Verification_Method` |
| claim | 4 | `claim` | `Claim_scope` |
| qualifier | 20 | `condition` | applicability conditions |
| activation | 112 | `condition` | `Applicability` |

`tools/check.js` **loads these sets at run time** and errors on any value that is not present. A
vocabulary and its validator therefore cannot drift apart, and an author who needs a value that does
not exist must amend the vocabulary as its own reviewed change rather than invent a token inside a row.
Where the estate's own text needed a value it had not registered, the gap is recorded rather than
papered over: [`annexes/vocabulary-gaps.csv`](annexes/vocabulary-gaps.csv).

The *meaning* of the gate ladder is a separate matter. The estate allocates gates and documents no
ladder, so `SRS.md` publishes the reading this register uses explicitly as a proposal for correction by
the owner who allocated them.

## 4. Identifier and structure law

- Grammar `ZRS-<DOM>-<nnn>`, where `<DOM>` is a 2–4 character code from
  [`registers/domains.csv`](registers/domains.csv). `ZRS` cannot collide with the estate's `ZARC-`
  namespace in any grep, schema regex or importer.
- Number blocks are **permanent**: `001–199` for rows carried in from the estate's own registers, `200`
  always empty and never allocated, `201–999` for rows authored here. Overflow throws during the build;
  it never renumbers, and a number is never reused. Because of the reserved `200` and the fixed blocks,
  adding or deleting a row **cannot change the meaning of an existing identifier**.
- An identifier that has been committed never changes meaning. Retiring a row changes `Status`, never
  the ID.
- One obligation per row. A row that states more than one is counted and flagged in `Split_candidate`
  rather than silently kept; §8 publishes both counts.
- Sub-clause grammar: a row may be specialised as `<master-id>.<k>`, and every sub-clause lives in
  [`registers/clauses.csv`](registers/clauses.csv) naming its parent in `Master_Parent` — 46 rows today,
  each resolving to a parent that exists (`clauses_without_parent = 0`). A sub-clause inherits its
  parent's domain and part and never receives its own number block.
- `V-<master-id>` is the verification record for a row, generated with it. Verification methods come
  from the `method` set; there are 1,183 verification records for 1,183 rows.
- The demand spine is `ZRN-<nnn>` in [`registers/needs.csv`](registers/needs.csv) (62 needs). A row is
  linked to needs in its own lane file, or through
  [`registers/needs-bindings.csv`](registers/needs-bindings.csv) (420 rows) for rows the lane text left
  unbound. `build.js` refuses: an unknown need, a binding with no need, more than three needs for one
  row, a duplicate binding for one row, a binding whose row no longer exists, and a binding for a row
  that already states its own need.

## 5. Evidence anchors

`Source_Anchor` is machine-checked, and `Anchor_grade` is assigned by where the anchor resolves:

| Grade | Rows | Meaning |
| --- | --- | --- |
| `register` | 382 | the estate register row that states the requirement is itself the source |
| `measured` | 742 | the anchor names a file whose tracked bytes were read |
| `cited` | 59 | the anchor points at a study document that reports the observation |
| `documentary` | 0 | nothing in this register rests on an uncited assertion |

Canonical form: a path inside this repository is written relative to its root; any other path must begin
with the name of the estate repository that holds it (`ZARC/`, `ZARC-Studio/`, `OAIF/`,
`OAIF-verification/`) followed by a path that exists in that repository's tracked files. A cited line
range is written `path:12-14`. `tools/check.js` resolves each cited path against the tracked index of
the repository it names and errors on an unresolved path, on a path whose repository prefix does not
hold it, and on a path that repeats a repository segment run — a doubled citation resolves to a file
that does not exist while still looking like one that does.

Resolution is a measurement, so it is reported as one. When an estate repository is not checked out
beside this one, a citation into it is neither resolved nor unresolved: the checker counts it under
`citations unmeasured here`, names the absent repositories on the same line, and still exits `0`, because
a workspace that cannot look has no evidence to offer. Four citation defects do not depend on what the
machine holds and stay errors everywhere: a path written against this repository's own tree that is not
there, a doubled repository segment, a basename two visible repositories publish, and a prefix that names
a repository which does not hold the file. `--strict-estate` converts the measurement gap into a failure
for an environment that is meant to hold every checkout, which is why a runner without the estate does not
use it — a green CI run is a register verdict, not a citation verdict.

## 6. Honesty markers are load-bearing

`NOT RUN`, `NOT_RECORDED`, `NOT_QUALIFIED`, `CANDIDATE_NOT_AUTHORIZED` and deny-by-default are carried
verbatim from the estate registers. Rows that *strengthen* a marker are in scope for this register;
rows that would remove one are wrong by construction. Three authored rows exist to make a marker
machine-checkable rather than merely polite: `ZRS-TST-208`, `ZRS-BRG-212`, `ZRS-EVI-201`.

The checker also refuses, in any row field, a named human actor, a completed act ("approved",
"signed", "reviewed by", "merged"), and a CI run identifier. `tests/registers.test.js` re-asserts that
sweep independently of the checker, so a relaxed predicate in one cannot silently pass.

## 7. What is deliberately not inherited

The estate's governance tooling is built for a repository that publishes a Python package, pins digests
on source-traced files, and ships a DOCX/PDF requirement product. Those mechanisms do not apply to a
register of text, and saying which ones were declined is part of the record:

| Estate mechanism | Adopted? | Reason |
| --- | --- | --- |
| `reviewed_files` digest pins | No | There is no published artifact set for a pin to protect. |
| Register regeneration as the final commit | **Equivalent adopted** | `--verify` is the drift gate; see §9. |
| Two-tier applicability law | Yes, as a closed gap | The estate's loose register validator and its typed resolver disagree. `ZRS-REG-206` requires one shared rule set; `ZRS-MET-206` requires the applied ruleset version to be recorded with the output. |
| Signed release artifacts | No | Signing authority sits with the owner; nothing here mints a key. |
| Generated DOCX/PDF requirement product | Deferred | `SRS.md` is the artifact until a writer exists. |

## 8. Domain assignment is judgement

Domain, part and need assignment are decisions, not measurements, and this register publishes their
error bar instead of hiding it: 45 rows state more than one obligation, 24 of those are explicitly
flagged for splitting, and 35 rows carry an applicability condition outside the estate's current
grammar. All three are counted in `registers/defect-metrics.csv` and enumerated as owner inputs in
§11 — they are the visible cost of assigning text to 57 domains.

## 9. Change control

A change to the register is a change to a CSV or a lane file plus a regenerated artifact, in this order:

```
edit registers/lanes/<lane>.jsonl  (or a register under registers/)
npm run build      # tools/build.js  -> registers/master.csv
npm run check      # tools/check.js  -> must exit 0
npm run render     # tools/render.js -> SRS.md, annexes/domain-part-summary.csv, annexes/study-coverage.csv
node tools/build.js --verify && node tools/render.js --verify
npm test
```

`npm test` is `node tools/test.js`, not a bare `node --test tests/`: a directory argument is scanned for test
files by the newest Node and resolved as a *module path* by Node 20 and Node 22, so the shorter form fails the
suite open on the pinned majors while passing on the machine that wrote it. The launcher names each file,
treats an empty discovery as a failure rather than a pass, and is the same command the workflow runs, so the
author and the runner cannot execute different suites.

`SRS.md`, `registers/master.csv` and the annexes are generated; editing them by hand is a defect. The
drift gate catches it: `build --verify` and `render --verify` exit `3` when a committed artifact is not
the byte output of its inputs. `check.js` exits `0` clean, `1` on a rule violation, and `2` when it
could not measure at all — an unreadable register is never reported as a passing one. The regeneration
is the **last** commit of a change, so the tree is never observed with data and artifact disagreeing.

The same sequence is what [`.github/workflows/verify.yml`](.github/workflows/verify.yml) runs: three legs
over two operating systems and two Node majors, each regenerating the artifacts, validating, running both
drift gates and the gate suite, then refusing a dirty tree — which is the machine form of "the regeneration
is the last commit". A final job derives one required context from those legs and fails closed on a leg
that is skipped, cancelled or timed out, not only on one that fails. The workflow declares `contents: read`
and no secrets because it publishes nothing; it verifies this register and has authority over no other
repository (§1). Because the toolchain has no dependencies, the run asserts that fact rather than relying
on the absence of an install step — a dependency added silently would make a green run mean only that the
runner happened to have it.

`--strict-estate` is deliberately **not** used by that workflow. A runner has no estate checkout, so the
estate anchors are unmeasured there (§5) and the leg records its own gap in the run summary. An environment
that is meant to hold every checkout should run it; `npm run verify` is the short form of the four checks
above without the estate switch.

These documents are checked as data, not exempted as prose, because a governance record that drifts from the
register it describes is worse than no record: `check.js` re-reads the scale table in `README.md`, the row
count in §1, the honesty-marker census in §1, the vocabulary table in §3, the anchor grades in §5, the error bar in §8, the line-coupling figures in §10 and in [`census/README.md`](census/README.md), and the script-file licence claim in §11, and compares `TAXONOMY.md`'s per-part counts against the register. Every figure named there is recomputed, not remembered, so a number that goes stale fails the same run as a row that goes wrong.

Lane files are one JSON object per line using exactly the authoring field set (`Domain, Title,
Requirement, Rationale, Acceptance, Verification_Method, Gate, Profile, Owner, Scope, Applicability,
Source_Anchor, Needs, Split_candidate, Notes, Claim_scope, Parent`). Fields the build mints — `ID`,
`Part`, `Status`, `Evidence`, `Origin`, `Basis`, `Anchor_grade` — must not appear in a lane file: a lane
that declares its own identifier can pick a number that another lane is about to take, and the block law
above only holds if numbering belongs to one place.

## 10. The study corpus

`studies/sdv/` is the evidence base the authored rows cite: `LANDSCAPE.md` (1,660 lines) with its
eighteen survey layers, 60 supplier dossiers plus a template, and the registers in
`studies/sdv/registers/`. `census/` is the seven-file measurement of the estate's own repositories
(3,547 lines). Both are committed deliberately: a requirement whose anchor points at a document that is
not in the tree cannot be falsified.

They are **reference material, not normative text**. Nothing in `SRS.md` is a quote from a study, and a
change to a study file never changes a requirement. They are also **line-number coupled** — 128 rows
cite a `LANDSCAPE.md` line and 323 cite a dossier line with a line number, so an inserted or deleted line
silently re-points a citation while leaving it resolvable. Edit them by substitution that preserves line
counts, never by re-wrapping, and run `npm run check` afterwards.
[`annexes/study-coverage.csv`](annexes/study-coverage.csv) lists, per study object, how many rows cite it
and which domains do so: all 60 dossiers and all 18 survey layers are cited; one heading span in
`LANDSCAPE.md` is not, and is reported as uncited rather than quietly excluded.

The study's data files are cited far less than its prose, and the transcript below is the honest form of
that rather than a summary of it: within `studies/sdv/registers/`, `corrections.json` carries three
anchors and `software.csv` one, while `METHOD.md`, `entities.csv` and `people.csv` are the
three study files cited by no row. They stay because the dossiers were built from them and a reader
checking a dossier's claim about an entity needs the entity table beneath it. The corpus is the study's
evidence, not this register's index, and a file is not deleted here for being uncited.

To re-measure the coupling from a clean checkout:

```
$ grep -c 'LANDSCAPE\.md:[0-9]' registers/master.csv
128
$ grep -c 'dossiers/[^:]*:[0-9]' registers/master.csv
323
$ for p in METHOD.md registers/entities.csv registers/people.csv registers/software.csv registers/corrections.json; do printf '%s %s\n' "$p" "$(grep -c "studies/sdv/$p" registers/master.csv)"; done
METHOD.md 0
registers/entities.csv 0
registers/people.csv 0
registers/software.csv 1
registers/corrections.json 3
```

Record identifiers are held to the same standard as paths and line numbers, because a corpus that says its
ids are "checked against the repository as it exists" is entitled to be believed only as far as its checker
implements the sentence. `tools/check.js` reads every id-shaped token in the tree and requires it to name a
row that exists; inside `studies/` only, a retired id is additionally accepted where the corpus itself
declares it — in a live register row's merge, conflict or supersession field, or in a succession record of
`corrections.json` (`reference_fixes`, `retire`, `explicit_merges`, `renames`, `split_operations`). That is
the enforced form of the study's own claim that a residue of stale register ids is left visible: each one is
a re-pointing to the canonical row, and a stale id that no row or ledger names is an error rather than
provenance. On the normative surface there is no such exemption, because a requirement that cites a retired
record is a broken reference whoever follows it. The resolutions the gate made are printed in its verdict
line as `record-ids` and `record-ids-retired`, and are deliberately not restated here: a number copied out
of a measurement is a number that can go stale.

## 11. Open owner inputs

These are gaps in the estate's own records that this register cannot close unilaterally. They are
enumerated with their measured counts at the end of `SRS.md`:

| Input | Measured |
| --- | --- |
| Profile catalogue reconciliation | 70 codes used in text vs 56 declared in the estate catalogue |
| Gate-ladder semantics | documented nowhere; 11 values allocated |
| Applicability normalization | 35 rows outside the current grammar |
| Multi-obligation splits | 45 rows, 24 flagged |
| Baseline signature and acceptance run | NOT RECORDED / NOT RUN (§2) |
| Private vulnerability reporting for this repository | measured `false`; see [`SECURITY.md`](SECURITY.md) |
| SPDX coverage across the estate | measured 2026-12-27: 0 of 168 tracked `*.py` files in `OAIF` carry an SPDX header (`git -C OAIF grep -l SPDX-License-Identifier -- '*.py' \| wc -l`); this repository's 9 script files do (`ls tools/*.js tests/*.js \| wc -l`, and `tools/check.js` refuses the sentence if either half stops being true) |

## 12. Licensing

Apache-2.0 only, matching `ZARC`, `ZARC-Studio`, `OAIF`, `OAIF-verification` and `.github`. There is no
second grant and no legacy dual-license carve-out: this repository holds no material whose terms differ.
The text is in [`LICENSE`](LICENSE), the attribution and third-party-text posture in [`NOTICE`](NOTICE), and
per-path SPDX data in [`REUSE.toml`](REUSE.toml); the nine files under `tools/` and `tests/` carry SPDX
headers of their own. The copyright holder named in `NOTICE` is the holder `REUSE.toml` declares, and the
source files say the same in their headers — one holder, stated three ways, which is why `tools/check.js`
re-reads all three rather than trusting the sentence. Requirements text and registers are data rather than
code, which is why they are covered by `REUSE.toml` instead of headers.

## 13. What a contribution may not claim

[`CONTRIBUTING.md`](CONTRIBUTING.md) states the authoring rules; [`SECURITY.md`](SECURITY.md) states how
to report a defect. Neither this file, nor a pull request, nor a commit message records a reviewer, an
approval or a passing verification on behalf of a human. If a check has not run, the change says so.

## 14. What the rendered surface and the corpus may not say

Three classes of text are refused by `tools/check.js` rather than left to review, because each one is a
sentence the register cannot afford to get wrong and a reader cannot audit without running something.

**A citation is never called evidence.** The row block that `SRS.md` renders under an obligation prints
`Applicability`, `Anchor` and `Notes`. The word `Evidence` belongs to the honesty marker of §6, whose only
value in this repository is `NOT RUN`; a line reading `Evidence: <path>` would assert, two lines under a row
that says nothing has been run, that the path is evidence of something. `checkGenerated()` counts the
rendered `Anchor` lines against the rows carrying a `Source_Anchor` and refuses any block that labels the
anchor otherwise — so the law holds over the artifact, not only over the tool that made it.

**Every shipped path is licensed, and every licence glob is used.** §12 states the rule; the gate reads
`REUSE.toml`, matches it against the tree, and accepts a path only if an entry covers it or the file carries
its own SPDX header. A glob that matches nothing is an error too: dead configuration reads like coverage
while protecting no file, and a directory removed from the tree is exactly when a stale entry is written.

**The harness that produced the corpus is not part of it.** A study line says what was retrieved and when.
It does not name the fetching or search tool that retrieved it, the runtime limits of the machine that wrote
the sentence, or the instruction a lane worked from: those describe the authoring process rather than the
subject of the finding, and none of them is resolvable by a reader of a published register. The patterns
`tools/check.js` refuses are named in its own `HARNESS` list, and the sweep runs over every markdown file
outside `tools/` and `tests/`, which are exempt so the gate can hold a fixture that names what it rejects.

## 15. Personal data in the corpus

The study reached its suppliers through public web pages, public commit metadata and downloaded
documents. All three carry mailboxes, and the register quotes from all three, so the corpus holds
addresses. It holds only one kind of them.

**An address is published when its own organisation publishes it as a route to a function** — a sales
channel, a security contact, the intake address a standards workshop names for proposals. Those appear in
the dossiers with the page that states them, because the finding is that the route exists.

**An address is withheld when it reached the register as authorship metadata.** A commit author field names
a person's mailbox whether or not anyone meant to publish it there. The finding such a line supports is
about the organisation behind the commit, so the dossier keeps the domain and withholds the local part, and
says that it has done so. Every such site in the corpus states its withholding in the sentence that carries
the evidence — `studies/sdv/dossiers/D15-eclipse-velocitas-chariott.md` §Bus factor and its source list, and
two commit-history lines in `studies/sdv/dossiers/D16-eclipse-tsf.md` — because the concentration measurements
they support are domain measurements, and a domain resolves an employer where a local part resolves a person.

`tools/check.js` grades both limbs. `CONTACTS` is the whole published set, each entry carrying the reason it
is published; an address the corpus states that the list does not name is an error, and a list entry whose
address no shipped file carries is an error too, because an allowlist that outlives its subject quietly
clears whatever is written into the corpus next. The sweep runs over every published path, and is exempt for
`tools/` and `tests/` for the same reason §14's sweep is: a gate has to be able to hold a fixture naming the
thing it refuses. The shape it refuses is an address, not a version pin — the pattern requires an alphabetic
top-level label, so a dependency written as `package@1.2.3` is not a mailbox and is not reported.
