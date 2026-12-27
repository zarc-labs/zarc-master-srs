## What changes

One sentence on the obligation added, amended, retired or corrected, and the domain or domains it belongs
to. If the change is only to a generated artifact, it is wrong: edit the register or lane file instead.

## Rows affected

List the `ZRS-…` identifiers. For a new row, name the domain code and say whether it is authored here or
carried in from an estate register; the build assigns the number and the number is not yours to choose.

- [ ] New rows sit in the block their origin requires (`001–199` carried in, `201–999` authored; `200` is
      never allocated)
- [ ] `registers/allocations.csv` gained one line per new row, keyed `<lane>#<Title>`
- [ ] No field asserts a named person, a completed act, an approval state or a CI run identifier
- [ ] Every row states exactly one obligation, or is marked `Split_candidate`

## Which register files moved

- [ ] `registers/drafts/<lane>.jsonl` and/or a file under `registers/`
- [ ] Regenerated artifacts are in this same change: `npm run build`, `npm run render`
- [ ] A vocabulary amendment is its own reviewed change; a row never invents a token

## Checks

Paste the actual tail of each run. A box may not be ticked for a check that did not run on this machine —
say what was not run and why instead.

```
npm run build && npm run check && npm run render
node tools/build.js --verify && node tools/render.js --verify
npm test
```

- [ ] `node tools/check.js` exits `0`
- [ ] Both `--verify` gates exit `0` (a generated artifact edited by hand exits `3`)
- [ ] `npm test` is green, including the fail-closed gate suite

## Citations

For each `Source_Anchor` added or changed, say which repository holds the path and, for a study citation,
confirm the file's line count did not change. A citation whose repository is not checked out here is
reported by the checker as unmeasured, not as passing — note it here rather than inferring a verdict.

- [ ] `npm run check` reports `citations unmeasured here: 0`, or the gap is described below

## Linked need and open inputs

Which stakeholder need (`ZRN-…`) the row serves, and whether this change closes or changes anything in the
open owner inputs at the end of `SRS.md`.

## Notes

Anything a reader needs that the diff does not show: a measurement that could not be repeated, an
assumption, a follow-up that belongs to the owner rather than to this repository.
