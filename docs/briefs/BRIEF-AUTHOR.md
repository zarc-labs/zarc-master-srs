# Shared brief — requirement authoring lanes (A1–A8)

## Mission

`C:\workspace\zarc-master-srs` is a new repository holding the **complete requirements set for the
`zarc-labs` organization**: ZARC core, universal interfaces, implementation, binding, interoperability,
ZARC-Studio, governance and verification. It re-baselines the 382 controlled ZARC rows under new
identifiers and **adds the families the legacy register does not cover**.

Measured justification for adding rows (orchestrator's census over `Requirement`, `Acceptance`,
`Claim_scope`, `Applicability`, `Verification_method`, `Stakeholder_needs` of all 382 rows; predicate =
case-insensitive substring): substring `oaif` **0** hits · `studio` **0** · `plugin` **0** · `i18n` **0** ·
`spdx` **0** · `agent` **0** · `docker` **0** · `website` **0** · `$id` **0** · `dds` 2 · `sbom` 1 ·
`interoperab` 8 · `sdk` 8 · `api` 7 · `endpoint` 5 · `binding` 17.

You are writing rows in the domains assigned to you. Your output is machine-ingested; nobody will read
your chat message, only your file.

## Read before writing anything

1. `C:\workspace\zarc-master-srs\TAXONOMY.md` — your domain's boundary and its neighbours.
2. Your evidence lane file(s), named in your lane prompt. **Every row you write must be motivated by a
   measured fact in those files or by a gap they prove.** Cite the anchor in `Source_Anchor`.
3. `C:\workspace\zarc-master-srs\registers\domains.csv` — domain titles and owning roles.

## Output contract

One JSON Lines file per lane: `C:\workspace\zarc-master-srs\registers\drafts\<LANE>.jsonl`
(one JSON object per line, UTF-8, LF, no array wrapper, no markdown fence). Create the file empty at the
start, then **append roughly 10 rows per write**. Never accumulate the whole lane for one final write —
you may be cut off at a turn limit and a partial file is worth far more than a complete one in your head.

Each object:

```json
{"Domain":"IFC","Title":"…","Requirement":"…","Rationale":"…","Acceptance":"…",
 "Verification_Method":"Test and Inspection","Gate":"G2","Profile":"Core",
 "Owner":"Platform Owner","Scope":"P","Applicability":"ALL / CONFIGURATION",
 "Source_Anchor":"L1-interfaces.md:355 + interfaces/schemas/studio-bridge/provider-protocol.json"}
```

Fields, all required:

- `Title` — 3–7 words, a noun phrase, no verb, no trailing period.
- `Requirement` — **exactly one obligation**, contains the word `shall`, 15–45 words. One obligation only:
  if you find yourself writing a second `shall` or an `and then`, that is two rows.
- `Rationale` — why this exists, 8–30 words, and it must point at the measured condition (name the file or
  the measured number). Never restate the requirement.
- `Acceptance` — how an observer decides pass/fail **without judgement**, 12–40 words. Prefer a command,
  an artifact comparison, or a refusal that must occur. "Documented and reviewed" is not acceptance.
- `Verification_Method` — exactly one of the 13 inherited values, verbatim:
  `Review and Analysis` · `Review and Test` · `Test` · `Test and Inspection` · `Test and Review` · `Review` ·
  `Independent review and test when the acceptance criterion specifies a fixture` · `Test and Analysis` ·
  `Analysis and Test` · `Simulation` · `Analysis, Test and HIL` · `Test and Simulation` · `Test and HIL`.
  Do not invent a method name; if none fits, use `Review and Analysis` and say so in `Source_Anchor`.
- `Gate` — one of `D H0 H1 G0 G1 G2 G3 G4 G5 P R`. Meaning ladder used by this estate:
  `H0/H1` = first adoptable handoff increments, `D` = document/governance-only, `P` = programme/portfolio,
  `R` = release-scoped, `G0/G1` = lab-level core behaviour and contract semantics,
  `G2–G5` = product level (expanded profiles, host integration, safety/security profiles, release evidence).
  A row whose object is a register or document rule is usually `D`; a row an automated check can decide is
  usually `G1`; a row needing a target or fixture is `G2`+.
- `Scope` — one of `P LAB PORT D H0 H1 R`. Use `LAB` for what the lab image demonstrates, `P` for product,
  `PORT` for portability across targets, `D` for document-only.
- `Profile` — one or more of the 36 inherited values joined by ` / `, ascending and distinct:
  `Core` `Engineering handoff` `Standard governance and interoperability` `Public specification`
  `Programme` `Governance` `Adoption` `Economics` `Manufacturing` `Supplier` ·
  `P-PLATFORM` `P-AI` `P-SAFETY` `P-SECURITY` `P-VIRTUAL` `P-INTEROP` `P-UPDATE` `P-HPC` `P-TOOLING`
  `P-DIAG` `P-POWER` `P-ACCEL` `P-SDV` `P-BROKER` `P-LEGACY` `P-AAOS` `P-ZONAL` `P-CALIBRATION` `P-DATA`
  `P-PROVIDER` `P-ZBUS` `P-SMP` `P-COMPANION` `P-INDUSTRIAL` `P-FLEET` `P-MIGRATION`.
  If your requirement needs a profile that does not exist, do **not** invent a code — use `Core` and record
  `profile-gap:<name>` inside `Source_Anchor`. Invented codes are the single most expensive defect here
  because the estate validator has 26 codes while the published catalogue advertises 21.
- `Owner` — exactly one of the 11 inherited roles: `Platform Owner` `Quality Owner` `Program Owner`
  `Product Owner` `AI Owner` `Safety Owner` `Security Owner` `Verification Owner`
  `Developer Experience Owner` `Safety and Security Owner` `Tooling Owner`. Do not invent a role.
- `Applicability` — grammar `<activation> / <qualifier>`; **both tokens must exist** in
  `C:\workspace\zarc-master-srs\registers\inherited-vocabulary.csv` (112 activation conditions, all of the
  form `SELECTED:<TOKEN>`, plus non-`SELECTED` conditions; 20 qualifiers). Safe defaults:
  `ALL / CONFIGURATION`, `ALL / ALL_PROFILES`, `ALL / PORTFOLIO`, `ALL / RELEASE`, `ALL / REFERENCE`,
  `SELECTED:INTEROPERABILITY / CONFIGURATION`, `SELECTED:SAFETY_SCOPE / CONFIGURATION`.
  Reuse an existing `SELECTED:` token whenever the activation is already expressible; a new activation
  condition needs a vocabulary amendment and must be declared as `vocabulary-gap:<TOKEN>` in
  `Source_Anchor` instead of being used as if it existed.
- `Source_Anchor` — the evidence. Format: `lane-file:section or line + repo/path`. If the row is a
  **closure of a measured gap**, prefix it `GAP:` and state the measured defect in a few words
  (e.g. `GAP: coverage-manifest self-size 34916 vs 41049 measured`).

Do not emit `ID`, `Status` or `Evidence` — the build mints identifiers and every new row is
`Status=DRAFT`, `Evidence=NOT RUN` until an owner records otherwise. **Never write a row that claims an
approval, a signature, a reviewer, a passing run or a measured result that no file records.** Rows asserting
that something is approved, verified, signed or accepted are rejected at build.

## Style law (these are the estate's own recorded rules, applied to this repo)

1. Normative voice is `shall`. `must`/`should`/`will` are not permitted in `Requirement`.
2. One obligation per row. A row with two independently falsifiable halves gets `Split_candidate:true`.
3. No quantity without a source. A numeric target must be either quoted from an existing file (cite it) or
   explicitly framed as an allocation the owner must set — in the latter case write the value as
   `the allocated <thing>` rather than inventing a number, per the estate rule
   "a quantitative value appears only when an active requirement states it or a derivation is exact".
4. Name artifacts as they are actually named (`coverage-manifest.json`, `provider-protocol.json`,
   `configuration_applicability.py`), never a fictional file. A citation is a claim about a file: if you
   cannot point at it, write the row as a gap-closing obligation instead.
5. Do not restate a legacy requirement. If the legacy register already carries the obligation, emit no row
   and list the legacy ID in your final message as `already covered by …`.
6. Interface and binding rows are about the **contract**, not about the tool that writes it. Implementation
   rows are about the artifact the repo produces. If both apply, split across the correct domains.
7. Honesty states are preserved verbatim where relevant: `NOT RUN`, `NOT_RECORDED`, `NOT_QUALIFIED`,
   `CANDIDATE_NOT_AUTHORIZED`, `deny` by default. A requirement that would *remove* an honesty marker is
   almost always wrong; a requirement that makes it machine-checkable is right.

## Hard rules

1. Write ONLY your own `registers/drafts/<LANE>.jsonl`, plus at most one scratch extractor
   `C:\workspace\zarc-srs\tools\tmp-<LANE>.js`. Nothing else, anywhere.
2. No git commands. No writes under `C:\workspace\ZARC`, `C:\workspace\ZARC-Studio`, `C:\workspace\OAIF`.
   Reads are unrestricted.
3. Stay inside your assigned domains. A row for another domain is a collision, not a contribution.
4. Aim for the row count in your lane prompt ±20 %. Depth over volume: 45 rows that each change a decision
   beat 80 rows of restated intent. Do not pad.
5. Validate before you finish: every line parses as JSON, every `Domain` is yours, every `Owner`/`Gate`/
   `Scope`/`Verification_Method` is from the lists above, and `Requirement` contains `shall`. Paste your
   validator's output into your final message.

Final message to me, under 120 words: row count, per-domain counts, how many rows you tagged
`Split_candidate`, and the list of `profile-gap` / `vocabulary-gap` declarations you emitted.
