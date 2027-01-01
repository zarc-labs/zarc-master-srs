# Estate census

Seven files, 3,669 lines, holding what was read out of the estate's own repositories before the authored
rows in this register were written. They are **reference material, not normative text**: nothing in
[`SRS.md`](../SRS.md) quotes a census, and changing a census line never changes a requirement.

## Method

Each file is the record of one read-only pass over one part of the estate. A pass was allowed to write
nothing outside its own census file, and the rule it wrote under is the rule the reader should apply to it:

- A claim names a file and a line — `ZARC/docs/verify_requirements.py:41` — or it is not a claim.
- A count carries the command that produced it and that command's real output. A number without its command
  is an estimate, and estimates here are labelled as such.
- A question the pass could not settle is kept as an unresolved item rather than dropped. Silence reads as
  absence, which is the failure this whole repository exists to avoid.
- No git command was used to produce these measurements. Where a revision matters it is named because a
  file in the tree states it, and a number bound to a revision is written beside that revision.

## Path convention

A path that identifies a **file** is repository-relative and begins with the repository that holds it
(`ZARC/`, `ZARC-Studio/`, `OAIF/`, `OAIF-verification/`, `.github/`). A **command transcript** names the
checkout the same way: the command shape, its flags and the output printed under it are exactly as
measured, and only the host root the command ran from is dropped — the repository name stands in for it.

## Line-number coupling

396 register rows carry 487 anchors into these files, so a census line is addressed by number. **Inserting
or deleting a line silently re-points a citation while leaving it resolvable**, which is the one failure
mode a `path:line` register cannot detect for itself. Edit these files by substitution that preserves the
line count, then run `npm run check`. To re-measure the coupling:

```
$ for f in governance implementation interfaces interoperability oaif-verification requirement-model studio; do \
    printf '%s %s\n' "$f" "$(grep -c "census/$f\.md" registers/master.csv)"; done
governance 36
implementation 64
interfaces 103
interoperability 46
oaif-verification 0
requirement-model 68
studio 86
```

The zero is reported, not removed. `oaif-verification.md` measures the conformance mechanics of the
`OAIF-verification` repository, and every row that needed that finding was anchored to the repository's
own paths instead of to this summary of them — 10 rows cite `OAIF-verification/…` directly. The file stays
because a reader checking those rows needs the measurement it records, and it is listed here rather than in
`annexes/study-coverage.csv` because that annex enumerates the study corpus, not this one.

## What each file covers

| File | Lines | What it measured |
| --- | --- | --- |
| [`governance.md`](governance.md) | 759 | baseline and signature machinery, licence and security surface, CODEOWNERS, CI and branch protection across the estate |
| [`implementation.md`](implementation.md) | 96 | the `ZARC` source tree, tooling, test counts and build surface |
| [`interfaces.md`](interfaces.md) | 422 | the `ZARC` interface and schema families, their validator, and the identifier-pattern defects that became rows |
| [`interoperability.md`](interoperability.md) | 787 | `OAIF` contract generations, dialects, profile vocabulary and the binding surface; §E and §F are 2026-12-29 dated corrections appended after the pass |
| [`oaif-verification.md`](oaif-verification.md) | 177 | the conformance harness: how a candidate is staged, executed and reported |
| [`requirement-model.md`](requirement-model.md) | 925 | the requirement model itself — register schema, identifier law, traceability and the verifier's real behaviour |
| [`studio.md`](studio.md) | 503 | `ZARC-Studio`: product surface, runtime, packaging and what the release state actually is |

## Limits of this corpus

A census is a measurement of a tree at a moment. It does not track the estate: a line here that a later
change in another repository invalidates is a defect in this directory, and the fix is to re-measure and say
what was found, not to soften the sentence. Where a census recorded something the estate has since corrected,
the correction is noted in the file at the line that carries it.

## When these were read

Every figure here is a measurement of a tree at a moment, and the moment is part of the figure. A date
written in a census line is the day the command ran, unless the sentence says the date belongs to the
document being quoted. The register rows these files support were written under the study date stated at
[`../studies/sdv/LANDSCAPE.md`](../studies/sdv/LANDSCAPE.md):3; a pass that ran earlier keeps its own
earlier dates rather than being restated to match.

A line re-measured after its pass says so where it sits, and names the revision it was re-measured against,
because a bare number cannot be distinguished from a stale one. `interoperability.md` §A.6 carries such a
line; `interfaces.md` §D-CORRECTION and `studio.md` §B.3 carry the two others. `interoperability.md` §E and
§F are a third kind: they were appended on 2026-12-29 rather than substituted, because the estate had moved
under them, and they leave the sentences they correct exactly as written. Where a census recorded something
the estate has since corrected, the correction is noted at the line that carries it rather than in a
changelog nobody reads; where the correction would renumber lines that 487 register anchors address, it is
appended instead.
