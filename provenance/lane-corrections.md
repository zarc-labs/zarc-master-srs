# Lane corrections

Orchestrator corrections applied to lane output after independent verification. A correction
never changes an obligation's meaning, gate, owner or vocabulary value; it fixes a citation that
measurement disproved, or records a claim that could not be reproduced.

| Date | Row | Lane said | Verified truth | Basis |
|---|---|---|---|---|
| 2026-12-26 | `ZRS-IFC-237` (A2) | `src/engineering/local_exchange/protocol_runtime.py:34` | `src/engineering/simulation/protocol_runtime.py:34` | `git ls-files` in ZARC returns exactly one `protocol_runtime.py`, under `simulation/`; line 34 is `def local_file(value, *, socket=False)` which enforces a 1–1024-byte local path with no declared authority prefix set — the obligation's premise holds, the directory did not. |
| 2026-12-26 | `ZRS-IMP-205` (A4) | `ZARC/publication/check_terminology.py:509-519` | `ZARC/src/engineering/tooling/publication/check_terminology.py:509-519` | `git ls-files` returns one `check_terminology.py`; lines 509–513 are the lowercase-stem `re.fullmatch(r"[a-z0-9_]+", path.stem)` grammar the row requires. |

## Claims checked and upheld without change

- **Formal-state-token rows** (`ZRS-CHG-201/203/204/205`, A1) use `PENDING`/`APPROVED` as *tokens being
  regulated*, not as a state the row asserts. Read in full, each is an obligation over the vocabulary
  ("shall admit only the formal approval states …"), which is the estate's own approval-vocabulary law.
- **Honesty-marker rows** (`ZRS-TST-208`, `ZRS-BRG-212`, `ZRS-EVI-201`) require the literal `NOT RUN` to
  survive in verdict and advertisement output. They *strengthen* an honesty marker; none removes one.
- **`file://` gap premise** (A2) reproduces: `git grep -n 'file://'` over ZARC returns exactly one hit, in
  `tests/simulation/test_virtual_lab.py:99`, and zero under `interfaces/` — consistent with
  `lanes/L1-interfaces.md:304` and its census table row C20.
- **A2 vocabulary-gap handling**: five rows declare `vocabulary-gap:SELECTED:INTERFACE_CONFORMANCE` inside
  `Source_Anchor` while `Applicability` uses only tokens that exist in `inherited-vocabulary.csv`. That is
  the contracted behaviour, not a violation.

## Register defects carried, not corrected

These are properties of the inherited legacy register. They are preserved verbatim in the master (an
inheritance that silently "cleans" the data would destroy the evidence) and listed in the SRS annex.

- 35 of 382 inherited rows state `Applicability` as one condition or as prose rather than
  `<activation> / <qualifier>` (`node tools/check.js --master`, class `inherited-applicability-arity`).
- 45 of 382 inherited rows carry more than one modal verb in `Requirement`, i.e. the legacy register
  itself does not obey the one-obligation rule (`registers/rows-inherited.csv` `Notes` field
  `multi-obligation:<n>`).
