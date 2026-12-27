# Security reporting

This repository holds requirements text and the registers that generate it. It ships no code that runs
in a vehicle, no package, no service and no secret. That narrows what a security problem here can be,
and it does not narrow the reporting duty.

## How to report

Do not open a public issue for a suspected vulnerability.

The intended route is GitHub private vulnerability reporting on this repository:
<https://github.com/zarc-labs/zarc-master-srs/security/advisories/new>.

**That route is measured `false` at the revision this file was written, so today it is not a working
channel.** Private vulnerability reporting is a platform setting, not a property of the bytes in this
tree, and it can change without any commit here. Re-run the probe before relying on this section:

```
$ gh api repos/zarc-labs/zarc-master-srs/private-vulnerability-reporting --jq .enabled
false
```

Measured 2026-12-26 against the published repository. Enabling it is an owner act on the platform, and
this repository does not authorise that act for itself.

Until it is enabled, there is **no private intake for this repository.** This sentence is written as an
absence rather than filled with a substitute: the organisation publishes no contact address
(`gh api orgs/zarc-labs --jq .email` returns nothing), and no mailbox, on-call role or escalation
address is invented here. If you need to report something and the advisory route is still `false`, the
practical option is the enabled intake of the estate repository your finding is actually about — see
below — and to state that the finding concerns this register.

## Which repository a finding belongs to

Most findings about this repository are really findings about the estate it describes. Route them to the
repository that owns the artifact:

| The finding concerns | Report it against |
| --- | --- |
| A requirement row, a vocabulary value, an identifier, the generated `SRS.md` | this repository |
| The requirements, schemas, tooling or governance code of the ZARC register | `ZARC` — private vulnerability reporting measured `true` 2026-12-24 and re-measured 2026-12-25 |
| Studio, its SDK, its desktop surface or its published site | `ZARC-Studio` — measured `true` on the same two dates |
| An OAIF contract generation or its published schemas | `OAIF` — measured `true` on the same two dates |
| Conformance mechanics and their verdict records | `OAIF-verification` |
| An organization-wide file, reusable workflow or community health document | `.github` — measured `true` on the same two dates |

Those four `true` readings belong to the estate's own records and decay the same way the reading above
does. Re-run `gh api repos/zarc-labs/<repo>/private-vulnerability-reporting --jq .enabled` for the
repository you are about to file against.

## What a report about a register looks like

A security problem in a requirements register is a problem in what the register can be made to assert.
The classes that matter here, with the mechanism that resists each one:

| Class | The resistance, and how to test it |
| --- | --- |
| A row asserting an act that never happened — an approval, a signature, a reviewer, a passing CI run, a completed verification | `tools/check.js` refuses a named actor, a completed act and a run id in any row field, and `tests/registers.test.js` re-asserts the same sweep independently of the checker. A report showing a row that passes both and still reads as an approval is a real defect. |
| A generated artifact that disagrees with its data, so a false figure reaches a reader as a specification | `node tools/build.js --verify` and `node tools/render.js --verify` exit 3 when a committed artifact is not the byte output of its inputs. |
| A citation to a file that does not exist, which makes an unmeasured claim look measured | `tools/check.js` resolves every cited path against the estate repositories and errors on `citation-unresolved` and `citation-wrong-prefix`. Where the estate is not checked out, the run reports `citations unmeasured here` and names the absent repositories instead of scoring the paths either way; `--strict-estate` promotes that gap to an error where the checkouts are expected. |
| A published figure in a document that drifts from the register it describes | `check.js` recomputes the row totals, the per-part table, the vocabulary and anchor-grade tables and the census coupling counts from the registers, and resolves every relative link from the document that carries it, case-compared against the directory listing. |
| A weakened gate reported as a passing one — including in this repository's own tests | `tests/gates.test.js` mutates a defective input against each gate and requires the refusal; a validator that only ever passes is treated as broken, not green. |
| Supply-chain exposure in the tooling | None to date: the tools use the Node standard library only and the repository declares no runtime dependencies, so there is no lockfile to poison. The CI workflow installs nothing. |

Include, if you have them: the affected row identifier or file, the revision (`git rev-parse HEAD`),
what the register would let someone claim because of the defect, and how to reproduce it. Keep
credentials, supplier exports and vehicle data out of any report.

## Response

There is no acknowledgement target, triage rota or service-level commitment published for this
repository, and none is claimed here. The estate's organisation profile records the same absence for
itself, and copying an assurance sentence from another repository would be exactly the kind of
unsupported claim this register exists to prevent.
