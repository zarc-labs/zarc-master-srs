# Estate census

Seven files, 3,547 lines, holding what was read out of the estate's own repositories before the authored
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
(`ZARC/`, `ZARC-Studio/`, `OAIF/`, `OAIF-verification/`, `.github/`). A **command transcript** keeps the
form it was typed in, including a host root such as `C:\workspace` as the directory the command ran from —
rewriting a transcript would leave a command that no longer reproduces the output printed under it.

## Line-number coupling

400 register rows carry 445 anchors into these files, so a census line is addressed by number. **Inserting
or deleting a line silently re-points a citation while leaving it resolvable**, which is the one failure
mode a `path:line` register cannot detect for itself. Edit these files by substitution that preserves the
line count, then run `npm run check`. To re-measure the coupling:

```
$ for f in governance implementation interfaces interoperability oaif-verification requirement-model studio; do \
    printf '%s %s\n' "$f" "$(grep -c "census/$f\.md" registers/master.csv)"; done
governance 36
implementation 64
interfaces 103
interoperability 50
oaif-verification 0
requirement-model 68
studio 86
```

The zero is reported, not removed. `oaif-verification.md` measures the conformance mechanics of the
`OAIF-verification` repository, and every row that needed that finding was anchored to the repository's
own paths instead of to this summary of them — 3 rows cite `OAIF-verification/…` directly. The file stays
because a reader checking those rows needs the measurement it records, and it is listed here rather than in
`annexes/study-coverage.csv` because that annex enumerates the study corpus, not this one.

## What each file covers

| File | Lines | What it measured |
| --- | --- | --- |
| [`governance.md`](governance.md) | 759 | baseline and signature machinery, licence and security surface, CODEOWNERS, CI and branch protection across the estate |
| [`implementation.md`](implementation.md) | 96 | the `ZARC` source tree, tooling, test counts and build surface |
| [`interfaces.md`](interfaces.md) | 422 | the `ZARC` interface and schema families, their validator, and the identifier-pattern defects that became rows |
| [`interoperability.md`](interoperability.md) | 665 | `OAIF` contract generations, dialects, profile vocabulary and the binding surface |
| [`oaif-verification.md`](oaif-verification.md) | 177 | the conformance harness: how a candidate is staged, executed and reported |
| [`requirement-model.md`](requirement-model.md) | 925 | the requirement model itself — register schema, identifier law, traceability and the verifier's real behaviour |
| [`studio.md`](studio.md) | 503 | `ZARC-Studio`: product surface, runtime, packaging and what the release state actually is |

## Limits of this corpus

A census is a measurement of a tree at a moment. It does not track the estate: a line here that a later
change in another repository invalidates is a defect in this directory, and the fix is to re-measure and say
what was found, not to soften the sentence. Where a census recorded something the estate has since corrected,
the correction is noted in the file at the line that carries it.
