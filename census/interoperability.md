# Interoperability and binding evidence census

Scope: `OAIF`, `OAIF-verification`, and the ZARC interoperability-facing documents.
All claims are `path:line` + exact quote. Read-only census; no file outside this census written.

## A. OAIF contract generations

Repo version token: `OAIF/VERSION:1` = `4.0.0`.

### A.1 Published schema JSON set (normative-adjacent root `schemas/`)

`schemas/` holds 16 `*.json` + 1 `*.md` (`find schemas -type f | wc -l` -> 17).

Every `$id` in `schemas/` carries the **major-4 site namespace** (`https://zarc-labs.github.io/OAIF/schemas/4/...`):

| file:line | `$id` |
|---|---|
| `OAIF/schemas/architecture-deployment.schema.json:3` | `.../schemas/4/architecture-deployment.schema.json` |
| `OAIF/schemas/baseline.schema.json:3` | `.../schemas/4/baseline.schema.json` |
| `OAIF/schemas/binding-catalog.schema.json:3` | `.../schemas/4/binding-catalog.schema.json` |
| `OAIF/schemas/binding.schema.json:3` | `.../schemas/4/binding.schema.json` |
| `OAIF/schemas/composition.schema.json:3` | `.../schemas/4/composition.schema.json` |
| `OAIF/schemas/consumer-requirement.schema.json:3` | `.../schemas/4/consumer-requirement.schema.json` |
| `OAIF/schemas/interface.schema.json:3` | `.../schemas/4/interface.schema.json` |
| `OAIF/schemas/model-plan.schema.json:3` | `.../schemas/4/model-plan.schema.json` |
| `OAIF/schemas/native-plan.schema.json:3` | `.../schemas/4/native-plan.schema.json` |
| `OAIF/schemas/profiles.json:2` | `.../schemas/4/profiles.json` |
| `OAIF/schemas/profiles.schema.json:3` | `.../schemas/4/profiles.schema.json` |
| `OAIF/schemas/provider-offer.schema.json:3` | `.../schemas/4/provider-offer.schema.json` |
| `OAIF/schemas/qualification.schema.json:3` | `.../schemas/4/qualification.schema.json` |
| `OAIF/schemas/review-payload.schema.json:3` | `.../schemas/4/review-payload.schema.json` |
| `OAIF/schemas/value.schema.json:3` | `.../schemas/4/value.schema.json` |
| `OAIF/schemas/wire-plan.schema.json:3` | `.../schemas/4/wire-plan.schema.json` |

### A.2 The declared grammar identity disagrees with the `$id` namespace

`schemas/interface.schema.json:7` -> `"x-oaif-grammar-identity": "oaif/3.0.0"` and
`schemas/interface.schema.json:1459` -> `"const": "oaif/3.0.0"`.

The self-description at `schemas/interface.schema.json:5` is the load-bearing admission:

> "Compatibility grammar, not the normative one: owner decision G-1 of 2026-12-23 ... makes the dialect record language in `collection/dialect4/schema.json` ... the sole claimant to the `oaif/4.0.0` identity, and this document speaks its own token, `oaif/3.0.0` -- the value the 25 declarations under `collection/contracts/` have always carried. The `$id` major segment is the site namespace of the release series that publishes this file ... not a grammar identity ... Before that split the two were moved together by the 3.0.0-to-4.0.0 bump, which made this schema refuse 25 of the 25 records it is named after."

`OAIF/schemas/README.md:3` contradicts the file it indexes:
> "interface.schema.json: JSON Schema Draft 2020-12 structural definition of oaif/4.0.0."

So the README claims `oaif/4.0.0`; the schema const says `oaif/3.0.0`; the `$id` says namespace `4`.

### A.3 Version-token census (whole repo, `*.json`/`*.py`/`*.md`)

`grep -rno 'oaif/[0-9]\+\.[0-9]\+\.[0-9]\+' ... | awk -F: '{print $NF}' | sort | uniq -c | sort -rn`
```
    238 oaif/3.0.0
    236 oaif/4.0.0
     15 oaif/2.0.0
      3 oaif/1.0.0
      2 oaif/9.9.9
      2 oaif/9.9.8
      1 oaif/4.1.0
      1 oaif/1.4.0
```
Per top-level directory (files containing any `oaif/<semver>`): `collection` 59, `tck` 36, `governance` 20, `tests` 6, `grammar` 5, `conformance` 4, `docs` 3, `schemas` 2, `specification` 1, `oaif` 1, `examples` 1, `README.md` 1.

### A.4 Normative vs published directories

- Normative dialect language: `OAIF/collection/dialect4/schema.json` (sole `oaif/4.0.0` claimant per `schemas/interface.schema.json:5`).
- Compatibility language: `OAIF/schemas/interface.schema.json` (declares `oaif/3.0.0`).
- Relocated generation: `OAIF/governance/relocation/collection-relocation-2026-12-23.md:1` — "# Collection relocation as executed (owner decision G-2), 2026-12-23"; `:19` — "Owner decision G-2 refused the version-bearing segment of the address, not the lane and not its layout." Old version-bearing path was `collection-4.0.0/dialect4/schema.json` (quoted in `schemas/interface.schema.json:5`).
- Stale pointers survive the rename: `governance/relocation/release-acceptance-matrix-4.0.0.md:43` — "123 of them name a path under `collection-4.0.0/` that owner decision G-2 renamed".

### A.5 Generation-disagreement proof, mechanical

`tests/test_artifact_classes.py` binds the authority paths:
- `:33` `DIALECT_SCHEMA_PATH = (DIALECT_DIR / "schema.json").relative_to(ROOT).as_posix()` -> `collection/dialect4/schema.json`
- `:34` `INTERFACE_SCHEMA_PATH = "schemas/interface.schema.json"`
- `:38` `DIALECT_VALIDATOR_PATH = (DIALECT_DIR / "check_contracts.py")...` -> `collection/dialect4/check_contracts.py`
- `:39` `COMPATIBILITY_VALIDATOR_PATH = "oaif/contract.py"`
- `:49` `ID_BASE = f"https://zarc-labs.github.io/OAIF/schemas/{__version__.split('.')[0]}/"` — the `$id` major segment is derived from `oaif/__init__.py:25 __version__ = "4.0.0"`, proving namespace != grammar identity.

`tests/test_artifact_classes.py:162-165` is the declared authority table, pinned non-vacuous at `:525`:
```
GRAMMAR_AUTHORITY = {
    DIALECT_FORMAT: (DIALECT_SCHEMA_PATH, DIALECT_VALIDATOR_PATH, "normative"),
    COMPAT_FORMAT: (INTERFACE_SCHEMA_PATH, COMPATIBILITY_VALIDATOR_PATH, "compatibility"),
}
```
`:525` `self.assertEqual(len(GRAMMAR_AUTHORITY), 2, "the grammar authority table lost a row, so the checks above measured nothing")`

The two roots admit no common record (both `additionalProperties: false`):
- `collection/dialect4/schema.json` required = `['format','identity','revision','purpose','types','interactions']`
- `schemas/interface.schema.json` required = `['format','id','version','description','members']`

`grammar/identity-token-model.md:40` — "`collection/dialect4/schema.json` | `properties.format.const = \"oaif/4.0.0\"` | 1 declaration, **the same token, disjoint required set**".
`grammar/identity-token-model.md:71` — "So the schema that is *named after* the corpus's dialect rejects 25 of 25 files".
`governance/maturity-model.md:82` (cell D1) — "a walk over every tracked `.json` for a `const` matching `oaif/<semver>` returns exactly one file per token -- `oaif/4.0.0` in `collection/dialect4/schema.json`, `oaif/3.0.0` in `schemas/interface.schema.json`".

### A.6 Published (vendored) generation inside ZARC

`ZARC/docs/upstream/oaif-2.0.0/` is a frozen **copy of an older generation**, not a pointer.
`find ZARC/docs/upstream -type f | wc -l` -> **72** files (`oaif-2.0.0/schemas` 13, `examples` 41, `specification` 10, `governance` 5, `bindings` 2, `VENDOR-MANIFEST.json` 1; re-measured 2026-12-27 at ZARC `4499ea7f8`, where 71 imported upstream bytes plus the manifest is what the tree holds).

`docs/upstream/oaif-2.0.0/schemas/` holds 12 schema JSON + `README.md`: `baseline, binding-catalog, binding, composition, interface, model-plan, native-plan, profiles.json, qualification, review-payload, value, wire-plan` — the **pre-4.0.0 set**. Absent there, present in `OAIF/schemas/`: `architecture-deployment.schema.json`, `consumer-requirement.schema.json`, `provider-offer.schema.json`, `profiles.schema.json` (4 files).

`docs/upstream/oaif-2.0.0/governance/baseline-2.0.0.json` is the frozen baseline twin of `OAIF/governance/baseline-4.0.0.json`. `governance/relocation/release-acceptance-matrix-4.0.0.md:44` records that the intermediate `governance/baseline-3.0.0.json` was deleted: "the 11th, `governance/baseline-3.0.0.json`, is dispositioned SUPERSEDED rather than relocated".

## B. Dialects and profiles

### B.1 What a "dialect" is here

A dialect is a **record language selected by the bare `format` token**, each with its own schema file *and* its own validator — authority is per token, not per directory. `tests/test_artifact_classes.py:157-161`:
> "The published grammar authority: for each bare format dialect, the schema that defines it, the validator that applies it, and the standing owner decision G-1 gave it. This is now a declared fact a reader can consult instead of inferring from which directory a file sits in"

`grammar/identity-token-model.md:19` states the stakes: "A `format` value is a program version. Two grammars with one token is then a *lie*, not a disagreement -- and the live token collision is exactly that (F-4)".

### B.2 How many dialects exist: **2 bare format dialects** (pinned count)

```
grep -n "len(GRAMMAR_AUTHORITY), 2" OAIF/tests/test_artifact_classes.py
525:        self.assertEqual(len(GRAMMAR_AUTHORITY), 2,
```
1. **dialect4 — normative**: token `oaif/4.0.0`; `collection/dialect4/schema.json:4` title `"OAIF 4.0.0 offline authoring dialect"`, `:8` `"const": "oaif/4.0.0"`; validator `collection/dialect4/check_contracts.py`.
2. **interface — compatibility**: token `oaif/3.0.0`; `schemas/interface.schema.json:7` `"x-oaif-grammar-identity": "oaif/3.0.0"`, `:1459` `"const": "oaif/3.0.0"`; validator `oaif/contract.py`.

Adjacent (non-dialect) format namespaces in the same registry: `oaif.profiles/4.0.0` (`schemas/profiles.json:2 "format": "oaif.profiles/4.0.0"`), `oaif.binding-catalog/4.0.0` (`bindings/catalog.json`), plus review-value and review-payload formats asserted at `tests/test_artifact_classes.py:521-522`.

### B.3 Normative fields, dialect by dialect

| dialect | root `required` | closed root | identity field | revision field |
|---|---|---|---|---|
| dialect4 (normative) | `format, identity, revision, purpose, types, interactions` | `additionalProperties: false` | `identity`, pattern `^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$` (`collection/dialect4/schema.json:11`) | `revision` = strict semver pattern (`collection/dialect4/schema.json:15`) |
| interface (compatibility) | `format, id, version, description, members` | `additionalProperties: false` | `id` | `version` |

Optional interface-grammar members (`schemas/interface.schema.json` root properties): `description, extensions, facets, format, id, members, profiles, required_extensions, types, version`.
Type-name vocabulary in dialect4: `^[A-Za-z][A-Za-z0-9_]{0,79}$` (`collection/dialect4/schema.json:25`). Scalar byte bound ceiling `1048576` (`collection/dialect4/schema.json` `min_chars.maximum`; enforced at `collection/dialect4/model.py:319` `require(type(d["limit"]) is int and 1 <= d["limit"] <= 1048576, "invalid byte limit")` and `:325` for character bounds).

Representation narrowing 14 -> 5: `grammar/identity-token-model.md:128` — "the **value set** narrows from 14 to 5 -- `schemas/interface.schema.json` enumerates 14 `base` values, `dialect4/schema.json` enumerates 5 `representation` values (`int32, int64, rational, uint32, uint64`), and `collection/dialect4/model.py:15 PRIMITIVES` holds 6 because it also carries `bool`, which `collection/dialect4/model.py:282` excludes from the admitted representations."
Measured: `base` enum in `schemas/interface.schema.json` at `/$defs/namedType/oneOf/0/properties/base` = `['int8','int16','int32','int64','uint8','uint16','uint32','uint64','float16','float32','float64','bfloat16','decimal','rational']` -> **14**.

Projection is the only cross-dialect mapping and it **refuses** rather than drops: `collection/dialect4/project.py:9-59`; refusal rows at `grammar/identity-token-model.md:103` (`profiles`, `facets`, `extensions`, `required_extensions` -> "no target key | refused at `collection/dialect4/project.py:9`"), `:113` (`access` -> "read as a gate at `collection/dialect4/project.py:48` and then discarded"), `:114` (`unit`, `range` at member level -> "the projection refuses rather than drops them"). Cross-doc quote: `schemas/interface.schema.json:5` — "The supported mapping to the successor is the limited field projection documented in `governance/relocation/dialect4-contract-crosswalk.md`; it is not a semantic equivalence."

Capability gap register: `grammar/capability-matrix.md` (7 capabilities the interface grammar carries and dialect 4 does not — mandated by G-1, `governance/owner-decisions-2026-12-23.md:38` row G-1 binding consequence).

### B.4 Profiles — 19 declared, implicit core

`schemas/profiles.json`: `$id` `.../schemas/4/profiles.json` (`:2`), `"format": "oaif.profiles/4.0.0"` (`:3`), `"core": "implicit"` (`:4`).
Command `python -c "import json;p=json.load(open('schemas/profiles.json'));print(len(p['profiles']))"` -> **19**
`accelerated, adaptive, agent, ai, asynchronous, cloud, diagnostics, distributed, embedded, hpc, iot, realtime, robotics, safety, secure, simulation, stateful, stateless, streaming`.
Normative fields per profile: `required_facets` (list), `critical_path` (bool; true only for `realtime` and `safety`), plus `state_mode`+`conflicts_with` (only `stateful`/`stateless`) and `requires_member_kind` (only `streaming` -> `"stream"`).

### B.5 Binding catalog — 120 entries, 73 executable

`bindings/catalog.json`: `"format": "oaif.binding-catalog/4.0.0"`, `"scope": "Representative worldwide evaluation register; open-ended, not exhaustive. Regions are research scope, not market or regulatory claims. No row implies production certification."`
Measured layer/state/kind counts (python over the file):
- layer: automotive_model 27, data 13, vehicle_network 11, ai_hpc 8, industrial 6, vehicle_data 6, application 5, component 5, diagnostic 5, distributed 5, iot 5, v2x 5, event 4, charging 4, measurement 3, simulation 3, agent 2, timing 1, robotics 1, engineering 1 (=120)
- state: EXECUTABLE_SLICE 73, PLANNED_NOT_TESTED 47
- exercise_kind: NATIVE 50, WIRE 15, MODEL 8, absent 47
- evidence_basis: HOST_BINDING_ONLY 70, NO_SLICE_RECORDED 47, ABSENCE_REFUTED 3
Cross-check against the frozen baseline: `governance/baseline-4.0.0.json` `counts` = `{"catalog_entries": 120, "executable_slices": 73, "wire_slices": 15, "model_slices": 8, "native_slices": 50, "planned_not_tested": 47, "fully_qualified": 0}` — the catalog and the baseline agree; **`fully_qualified` is 0**.
Entry-level normative binding fields observed: `id, name, layer, regions[], reference, state, evidence_basis, profile, profile_version, scope, qualification, qualification_state, exercise_kind`.

## C. Type / DDS layer, topic typing, interchange payloads

### C.1 `oaif/dds_types.py` — the only vendor-bound module left inside the shipped package

Docstring `oaif/dds_types.py:1-2`: "CycloneDDS type declarations for the OAIF review slices. ... Importing this module requires the pinned middleware; the portable normative checker does not import it. DDS execution stays optional."
- Registered type/topic name: `oaif/dds_types.py:23` `IDL_TYPE_NAME = "OaifReviewObservation"`; single typed field `count: uint32` (`:27`).
- IDL identifier hygiene enforced at import: `:38-40` `check_idl_identifier(name, "dds_types." + where)` -> `{"status": "IDL_NAMES_ARE_UNRESERVED", ...}`.
- **Committed contradiction**, `governance/platforms/middleware-capability-matrix.md:81-83`: "`oaif/dds_types.py:5-6` states the pinned middleware is imported only during a DDS exercise; `oaif/dds_types.py:17-18` imports `cyclonedds.idl` at module scope. That is a committed contradiction (`architecture-02-target.md` §8.3), recorded here so no reader takes the docstring as the fact."

### C.2 PRESERVE / EXTERNALIZE / quarantine status of the type layer

`governance/normative-status.json` (`format: oaif.normative-status/4.0.0`, `actor: DELEGATED_AGENT`, `generated_by: governance/adr/derive-normative-status.py`), row `oaif/dds_types.py`:
> basis = "R12; ledger PRESERVE (OWNER DECISION G-3 SURVIVOR)/python-module -- reference checker / authoring code; specification/core.md:5 declares the checker is not a substitute for the specification", review_status = "NOT_RECORDED", status = "informative"

Contrast, row `tools/native.py`: "R12; ledger EXTERNALIZE (OWNER DECISION G-3 QUARANTINE ACCEPTED 2026-12-23)/python-module ...".

Quarantine record, `governance/relocation/native-quarantine-2026-12-23.md:51-58`: "oaif/dds_types.py did not move. It is the sole member of PACKAGE_SURVIVORS at `tests/test_layer_contract.py:136`, the sole CAMPAIGN_PACKAGE_SURVIVORS entry at `tests/test_cli_surface.py:99`, the sole MEASURED_CAMPAIGN_IN_PACKAGE value at `tests/test_release_gates.py:141` ... It carries the module-scope cyclonedds imports at `oaif/dds_types.py:17` and `:18`, which `tests/test_release_gates.py:161` records as data rather than arguing away. A survivor is not an externalisation waiting on a decision, and its register row said EXTERNALIZE with a destination of `archive/native-2026-12-22/oaif/dds_types.py` before this lane wrote the correction".

Fragile exemption, `governance/relocation/relocation-plan.md:114-116`: "**The exemption that must die.** `tests/test_release_gates.py:231` exempts `dds_types.py` **by** [literal string] ... inside `oaif/native.py`" — the guard is a text-literal match, so a rename silently drops it.
Lane census, `governance/relocation/relocation-plan.md:26`: "`oaif/dds_types.py` (counts as lane member) | 1 | module-scope `from cyclonedds.idl import IdlStruct` at `:17-18`"; `:40`: "'22 native modules' (21; `dds_types.py` is the 22nd only if the import is the [counting criterion])" — the module count for this lane is itself contested (21 vs 22).

Class-wide standing, measured from `governance/normative-status.json`: `counts` = `{"informative": 525, "normative": 29, "historical": 24, "rationale": 20, "compatibility": 1, "rows": 599}`. **Every Python module in the type/DDS layer is `informative`; `schemas/interface.schema.json` is the only `compatibility` row.** The 29 `normative` rows (command: python filter `status=="normative"`) are: `LICENSE`, `NOTICE`, `collection/dialect4/schema.json`, `schemas/{architecture-deployment,baseline,binding-catalog,binding,composition,consumer-requirement,model-plan,native-plan,profiles.json,profiles.schema,provider-offer,qualification,review-payload,value,wire-plan}`, and the 11 `specification/*.md` files. Nothing under `oaif/` or `tools/` is normative.

### C.4 Topic typing and interchange payloads in the reference implementation

`oaif/wire.py:1-3`: "Small, executable, review-only wire bindings for unsigned scalar observations. Each plan is pinned to one member and one exact contract. No runtime discovery, arbitrary target address, external code execution, or effectful member support."
Topic names are **synthetic**, not broker contracts: `oaif/wire.py:233` `topic=("oaif/synthetic/"+p["member"]).encode("ascii")`; `:234` `body=struct.pack(">H",len(topic))+topic+str(n).encode("ascii")`; `:331` "Read the payload of the one synthetic topic this plan's member can name."; `:335` `fail("wire","unsupported MQTT topic, flags or remaining length")`.

Profile/version coupling rule, `oaif/wire.py:11-16`: "Every reference slice in this candidate belongs to the interface grammar this package speaks, so the emitted ``profile_version`` is the grammar identity declared in ``oaif/__init__.py`` and not the release version: a patch release re-publishes the same profile set unchanged. It is also neither the pinned contract's own ``version`` nor a version of the external technology" -> bound as `from . import GRAMMAR_IDENTITY as PROFILE_VERSION`. Registry ownership moved to a leaf: `oaif/wire.py:19-23` "The registry table lives in the dependency leaf ``oaif/profile_registry.py`` (OAIF-QA-007)".

## D. Rules that constrain change

### D.1 The governance rules G-1..G-4 (owner decisions of 2026-12-23)

File: `OAIF/governance/owner-decisions-2026-12-23.md`, table at `:34-41` (`## 2. The decisions`).

**G-1** (`:38`, question cell): "Two schema documents declare `const \"oaif/4.0.0\"` at `/properties/format` with disjoint required sets, and the published `schemas/interface.schema.json` validates 0 of the 50 contract records in this repository. Which grammar does 4.0.0 ship?" -> decision: "**Split the tokens; dialect 4 is the normative grammar; the interface schema is historical/compatibility under its own token.** This supersedes row F-4 of 2026-12-22 in the one respect that F-4 said \"demote neither\"."
Binding consequence (`:38`) contains the protection clause: "**no record in the 3.0 corpus is rewritten to 4.0.0 and no file is deleted by this decision**" and "the demotion is of *standing*, never of bytes"; plus "The 7 capabilities the interface grammar carries and dialect 4 does not must each get a declared carrier or a documented successor in `grammar/capability-matrix.md`".
Note the internal disagreement: G-1's question says "50 contract records", its own consequence and `grammar/identity-token-model.md:71` measure **25** (`collection/contracts/` 25 + `collection/dialect4/contracts/` 25 = 50 files, one corpus per generation).

**G-2** (`:39`): "**Relocate now, with a full ledger.**" Consequence: "Every moved path gets a register row with its original identity, disposition, destination, preserved semantics and evidence pointer, and the derived records are regenerated rather than hand-edited" and — the consumer-protection rule — "**Where a path is a published URI (`schemas/…`, whose `$id` is `https://zarc-labs.github.io/OAIF/schemas/4/…` and which external consumers cite), the published path is retained and re-labelled instead of moved, because a moved published path is a silent break for a consumer this repository does not own.**"

**G-3** (`:40`): "**Accept tools/, and fix the readers first.**" Consequence: "The command-line entry point and the vocabulary generator may not reach a hardware-facing module at load time."

**G-4** (`:41`): "**Advance the candidate; no tag, no release.**" Consequence: "no artifact in this wave records a reviewer, an approver, a sign-off or a review date."
Reaffirmed as still binding on 2026-12-26: `governance/adr/normative-admission-2026-12-24.md:38` — "| `release_authorization` | `NOT_GRANTED` | owner decision G-4 of 2026-12-23 stands: no release is authorised, no `v4.0.0` tag, no GitHub Release |".

### D.2 Frozen baselines and "edit-forbidden" protections

`OAIF/governance/design-freeze.md:3`: "Owner-directed freeze of the complete clean-sheet review candidate, 2026-12-19. This is a fixed engineering reference point, **not an approved normative standard or production release**."
`:13` (integrity rule): "Every tracked artifact is pinned by path, byte size and SHA-256 in [baseline-4.0.0.json](baseline-4.0.0.json). The manifest excludes itself; the exact Git commit/tree pins the manifest. The manifest is an integrity record, not a signature, and must be obtained from a trusted revision. CI verifies the full tracked file inventory and all hashes. Run `python -m oaif baseline-verify` to check the artifact bytes offline."
`:104` (the change prohibition): "Do not silently edit the frozen candidate. Proposed corrections or new qualifications must identify the frozen revision, document impact and evidence, regenerate the manifest in a reviewed change, and produce a newly identifiable candidate revision with successful CI. **Once a normative version is published, changes require a new version.** Release authorization and any signed approval remain independent gates; a candidate freeze does not grant them."
Baseline status literal: `governance/baseline-4.0.0.json` `format: "oaif.baseline/4.0.0"`, `status: "FROZEN_REVIEW_CANDIDATE"`, `source_revision: "6c845eebfa715c7c4f68fb11203cacda46a24e47"`, `verdict_at_source_revision: false`, `verdict_revision_relation: "STRICT_ANCESTOR_OF_FROZEN_REVISION"`, `counts: {catalog_entries:120, executable_slices:73, wire_slices:15, model_slices:8, native_slices:50, planned_not_tested:47, fully_qualified:0}`.
Gate file is namespace-4 too: `governance/release-gates.json:1` `"format": "oaif.release-gates/4"`, `candidate_version: "4.0.0"`, `status: "FROZEN_REVIEW_CANDIDATE"`, and its own `gate_state_provenance.limitation` admits: "Every gate state in this file is enforced only by expected-value dicts in `tests/test_release_gates.py`, in the same editable tree, so a single commit can move both the claim and the check together ... every gate claim here is self-attested."

**Contradiction found (release authorization).** `governance/release-gates.json:22` now reads `"release_authorization": "GRANTED"` (moved by `governance/owner-decisions-2026-12-26.md:41` "One gate. `release_authorization` moves from `NOT_GRANTED` to `GRANTED`"), while `governance/adr/normative-admission-2026-12-24.md:38` still asserts "`NOT_GRANTED` | owner decision G-4 of 2026-12-23 stands: no release is authorised, no `v4.0.0` tag, no GitHub Release", and `governance/maturity-model.md:87` (D6) still says "**not met — and since 2026-12-23 the reason is a vacancy, not a question**".

### D.3 Publication limits (byte ceilings) — every bound, measured from code

| bound | value | declaring line |
|---|---|---|
| contract input census | `MAX_BYTES = 1_048_576` | `oaif/contract.py:38` (enforced `:298-299` `data = f.read(MAX_BYTES + 1)` / `if len(data) > MAX_BYTES`) |
| parse depth | `MAX_DEPTH = 48` | `oaif/contract.py:39` |
| node count | `MAX_NODES = 50_000` | `oaif/contract.py:40` |
| identifier token length | `MAX_TOKEN = 80` | `oaif/contract.py:44` |
| resolved roots | `MAX_RESOLVED_ROOTS = 8` | `oaif/contract.py:113`; `MAX_REGISTRY_ROOTS = 8` at `:410` |
| register publication cap | `PUBLICATION_LIMIT = 1_000_000` | `oaif/register.py:1641`; refusal at `:1754-1759` |
| site byte cap | `MAX_SITE_BYTES = 10 * MAX_BYTES` | `oaif/status.py:125` |
| site file cap | `MAX_SITE_FILES = 512` | `oaif/status.py:126` |
| early-warning file margin | `EARLY_WARNING_FILES = MAX_SITE_FILES * 4 // 5` = 409 | `oaif/status.py:136` |
| early-warning byte margin | `EARLY_WARNING_BYTES = MAX_SITE_BYTES * 4 // 5` = 8,388,608 | `oaif/status.py:137` (refusal path `:700-701`) |
| extension artifact bytes | `MAX_ARTIFACT_BYTES = 1_048_576` | `oaif/extensions.py:109` (also `KEY_MAX_LENGTH = 240` `:104`, `MAX_STATEMENTS = 16` `:106`, `MAX_LIST = 64` `:107`, `MAX_DEPENDENCIES = 12` `:108`, `MAX_SCAN_DEPTH = 24` `:110`) |
| interop caps | `MAX_OFFERS = 128`, `MAX_BINDINGS = 128` | `oaif/interop.py:46-47` |
| model projection | `MAX_PROJECTION_BYTES = 65536` | `oaif/models.py:65` |
| qualification evidence | `MAX_EVIDENCE_BYTES = 64 * 1024 * 1024`, `MAX_TOTAL_BYTES = 256 * 1024 * 1024` | `oaif/qualification.py:46-47` |
| architecture components | `MAX_COMPONENTS = 256` | `oaif/architecture.py:36` |
| SDK record fields | `MAX_RECORD_FIELDS = 32` | `oaif/sdk.py:696` |

Register bound rationale, quoted verbatim `oaif/register.py:1756-1759`: "the {PUBLICATION_LIMIT} byte limit this publisher sets for the register alone (the parser's input census at oaif/contract.py:38 is {MAX_BYTES} bytes, and **this bound is deliberately kept below it so a register that publishes can still be read back**)".
Early-warning rule as a *refusal*, `oaif/status.py:130-135`: "The margin is therefore also a refusal now, enforced at the one path that writes a site (``--site``). ``build()`` deliberately still computes past it ... Caps stay caps (``MAX_SITE_*`` refuse inside ``build``); this adds no bound and relaxes none, it makes an existing bound stick at publication." The cause is recorded at `oaif/status.py:127-130`: the four-fifths margin "was an assertion in ``tests/test_status.py`` and nothing more, which is exactly how the Pages job of run 51436563594 deployed a surface that its own verdict job had already failed".
**Stale citation:** `governance/relocation/published-surface-budget-2026-12-23.md:26` names the gate as "`test_published_surface_stays_inside_its_early_warning_margin` at `tests/test_status.py:524`, `file_ceiling` at `:533`" and `:27` "`byte_ceiling` at `:534`" — the test is actually at `tests/test_status.py:787` with `file_ceiling = status.EARLY_WARNING_FILES` at `:805` and `byte_ceiling` at `:806` (measured by grep). Companion refusal test: `tests/test_status.py:1843 test_publication_refuses_past_the_early_warning_margin`.

### D.4 The relocation register and the identity-preserving protections

`governance/relocation/collection-relocation-2026-12-23.md:9-16` (exact protection wording):
> "All 102 tracked paths under the collection lane root were renamed from the version-bearing directory name collection-4.0.0 to the version-independent name collection, in commit 5982410. **The relative path set is identical before and after: same 102 sub-paths, no additions, no deletions, no re-grouping.** Ninety-eight of the 102 blobs are byte-identical to their pre-move form. Four differ ... Nothing inside a contract, trace record, schema, fixture or generated corpus byte moved, and no digest, line count or record field changed."

`:28` — "**this wave forbids editing a published record to match a move**".
`:51-53` — "URI forms and every published schema id were left exactly as they were ... **never retires a published id**."
`:30` — "and this wave forbids editing a published record to match a move."

Register file `governance/relocation/relocation-register.csv`, columns: `path, artifact_class, lines, method_count, purpose, disposition, proposed_destination, blocking_couplings, what_breaks_if_moved, review_status`.
Measured (python/csv): **201 rows**, dispositions `MIGRATE (OWNER DECISION G-2 LANDED 2026-12-23) 102`, `EXTERNALIZE 52`, `EXTERNALIZE (OWNER DECISION G-3 QUARANTINE ACCEPTED 2026-12-23) 21`, `ARCHIVE 20`, `PRESERVE 3`, `CONSOLIDATE 2`, `PRESERVE (OWNER DECISION G-3: SURVIVOR) 1`; **`review_status: NOT_RECORDED` on all 201 rows**. So the ledger that authorises every move is unreviewed.
Cross-check `governance/relocation/release-acceptance-matrix-4.0.0.md:44` row A02: "`governance/relocation/relocation-register.csv`: 99 rows, dispositions EXTERNALIZE 73 / ARCHIVE 20 / PRESERVE 4 / CONSOLIDATE 2, none REMOVE, `review_status: NOT_RECORDED` on all 99 ... Measured again at ff74a03: 201 rows -- EXTERNALIZE 73, MIGRATE 102, ARCHIVE 20, PRESERVE 4, CONSOLIDATE 2, none REMOVE" — the matrix's own prose totals 199 vs the CSV's 201, and its EXTERNALIZE/PRESERVE splits disagree with the CSV strings above (the dispositions now carry owner-decision suffixes, so a naive count of `EXTERNALIZE` alone finds 52 not 73).

Retired-artifact ledger: `governance/relocation/retired-artifacts.json` `format: "oaif.retired-artifacts"`, `disposition: "Archived source, not a normative release input or qualification record. Reachability through source history does not replace a controlled independent evidence archive."` with per-artifact `blob_sha1`, `sha256`, `bytes`, `reason` (e.g. `SUPERSEDED_REVIEW_SNAPSHOT`).

Crosswalk register for the dialect change: `governance/relocation/dialect4-contract-crosswalk.md:11` — "to publish a per-contract field and semantic mapping. That word \"declared\" is retracted here"; `:19` — "the field-name correspondence between the two dialects is published as a vocabulary table"; `:132` — "published in the record under `vocabulary` and is **the only rewriting the gate performs**". Machine twin: `governance/relocation/dialect4-contract-crosswalk.json`.

### D.5 Change classes that constrain the contract itself

`governance/change-control.md:91-101` approval matrix, the rows that bind binding/interop:
- `normative`: "Covers | `specification/*.md`, `schemas/*.schema.json`, `schemas/profiles.json`, approved terms | consensus, else vote | owner + 2 maintainers, none an author | 1 cycle" (`:96`)
- `interface-breaking`: "Covers | **a `required` set, an identity token, a vocabulary member** | two-thirds vote after the window | owner | **next major**" (`:99`)
- `compatibility`: "a change a prior reader would feel | full review window, wide review encouraged | owner + 2 maintainers | 1 cycle" (`:98`)
- `conflict`: "two artifacts claiming one identity or one rule (§5.3) | named, minuted | owner decision; suspension until then | blocking" (`:97`)
- `release-gate`: "an agent may propose, never set" (`:100`); `standards-tracking`: "board | domain lead disposition, owner for any external claim | 30 days to disposition, not to closure" (`:101`)
`:103-104`: "Every acceptance in this matrix is a *role* acceptance. No row may be satisfied by naming a person who did not record it."

Release-gate rule `governance/change-control.md:125` — "**No unresolved CR that affects the proposed release may stand at the gate.**" with `:127-128` "*Affects* means: `affected_paths` intersects the release surface (the package, the schemas, specification/, conformance/, bindings/, the freeze manifest), **or** `blocks_release` is `true`, **or** the CR's disposition is `SUSPENDED` on an identity token the release declares." and `:131-132` "A CR whose `approver` is `NOT_RECORDED` cannot close a gate: an agent-authored acceptance is not a human approval".
Standards-change rule `governance/change-control.md:162-165` — "Until the primary text is in hand, every assertion derived from it carries `SECONDARY_ONLY ...` or `NOT_OBTAINED ...` **Inventing a clause number, an identifier or a requirement count is prohibited.**" and `:169-171` "`alignment-obligation` and `blocking-conflict` are D7/D3 acts: **only the owner may state that OAIF aligns with anything**".

## E. Consumers: every ZARC / Studio pin on an OAIF artifact

### E.1 ZARC's authoritative pin

`ZARC/docs/oaif-2.0.0-candidate-pin.json` is self-declared as the single source of truth (`:2`): "Single source of truth for the frozen OAIF 2.0.0 review-candidate reference consumed by ZARC and cited by ZARC-Studio. **Pin the immutable revision, never a branch URL**: the OAIF 2.0.0 clean sheet retired the candidates/0.1.0-candidate.1 tree and admits no backwards compatibility with it, so a tree/main link is not a contract reference."
Exact pinned values:
- `:7` `"repository": "zarc-labs/OAIF"`
- `:8` `"revision": "932cdee7d47ff94adbf844ca27daca90bb932a30"`
- `:9` `"revision_url": "https://github.com/zarc-labs/OAIF/tree/932cdee7d47ff94adbf844ca27daca90bb932a30"`
- `:10` `"kind": "freeze merge commit on OAIF main"`
- `docs/governance/oaif-2-0-0-candidate-pin.json:19` `"contract_format": "oaif/2.0.0"`
- `:52` `"manifest_source_revision": "0ba23e3cd3ebc0c19d977a0f68136360b3fefd78"`; `:227` `"oaif_revision": "9040bd3f0000dbefe908f42ac562205a54b2f9c0"`
- `authorization.consumer_cutover: "NOT_AUTHORIZED"`, `normative_admission: "NOT_APPROVED"`, `release_authorization: "NOT_GRANTED"`, `rights_clearance: "NOT_RECORDED"` (pin block), `license.spdx: "Apache-2.0"` with note "The 0.1.0-candidate.1 tree carried its own MIT LICENSE blob; that grant does not extend to this revision."
- staleness, measured: `"candidate_commits_behind_upstream_main": 130`, `"candidate_is_ancestor_of_upstream_main": true`, `"measured_utc": "2026-12-19T08:25:55Z"`.

### E.2 The older-generation pin, stated as a fact

ZARC validates **exactly one contract dialect, `oaif/2.0.0`**, while OAIF's published tip declares `oaif/4.0.0` (normative) and `oaif/3.0.0` (compatibility). Verbatim, `ZARC/docs/governance/oaif-200-compatibility-matrix-2026-12-19.json:285`: "None was accepted: **ZARC still validates exactly one contract dialect, `oaif/2.0.0`**, and the observed band is refused under rule **OAIF2-005**." And `:276` lists the 13 vendored tokens: "`oaif/2.0.0` is AGREE_MEASURED ... `oaif.baseline/2.0.0, oaif.binding-catalog/2.0.0, oaif.binding/2.0.0, oaif.composition/2.0.0, oaif.model-plan/2.0.0, oaif.profiles/2, oaif.release-gates/2, oaif.value/2.0.0 and oaif.wire-plan/2.0.0` are SINGLE_SIDE_MEASURED" and "**The three schema-only tokens `oaif.native-plan/2.0.0`, `oaif.qualification-report/2.0.0` and `oaif.review-payload/2.0.0` are NOT_RUN on both sides, which is an absence of attempt, not a pass.**"
Recorded pin field: `docs/governance/oaif-200-format-token-coverage-2026-12-19.json:1678` `"zarc_pinned_dialect": "oaif/2.0.0"`.
Production refusal table (named by governance prose; module owned by another census area): `KNOWN_UNPINNED_DIALECTS` in `ZARC/src/engineering/integration/oaif_candidate/contract.py` — "`docs/governance/oaif-200-compatibility-matrix-2026-12-19.md:276`: it **refuses** every one of them under rule OAIF2-005", and `src/engineering/tooling/verification/oaif_candidate_authority.py:23 FORMAT_TOKEN oaif/2.0.0, :25 STATUS FROZEN_REVIEW_CANDIDATE, :29 DISPOSITION CANDIDATE_NOT_AUTHORIZED` (quoted from `docs/governance/oaif-200-candidate-migration-register-2026-12-19.json:318`).
Observation revision constant: `docs/governance/oaif-200-cross-repo-inventory-2026-12-19.json:4213` — "Line 135 binds UPSTREAM_OBSERVATION_REVISION to `06a2948302943e924b780a64076124cd7983a967`".

### E.3 ZARC's vendored byte copy of the older generation

`ZARC/docs/upstream/oaif-2.0.0/VENDOR-MANIFEST.json`: `"schema": "zarc.oaif-vendor-subset/2.0.0"`, `"candidate_commit": "932cdee7d47ff94adbf844ca27daca90bb932a30"`, `"candidate_tree": "69285762bd0720a38ba51d8f2b89a501153d3cf2"`, `"file_count": 71`, `"total_bytes": 301724`, `"manifest_path": "governance/baseline-2.0.0.json"`.
Accounting prose, `ZARC/docs/governance/oaif-2.0.0-candidate-consumption-2026-12-19.md:286-290`: "That PR landed the Milestone-A vendoring: **72 tracked paths under `docs/upstream/oaif-2.0.0/`, of which 71 are imported upstream bytes and one is `VENDOR-MANIFEST.json`** (schema `zarc.oaif-vendor-subset/2.0.0`), plus `src/engineering/tooling/verification/oaif_vendor.py` and `tests/test_oaif_vendor_subset.py`."
Vendored examples still carry the old token, e.g. `ZARC/docs/upstream/oaif-2.0.0/examples/adaptive_provider.yaml:1` `format: oaif/2.0.0`.
`ZARC/docs/upstream/oaif-2.0.0/` physically holds 13 `schemas/*` files (see A.6) — i.e. ZARC ships a schema set whose `$id` namespace is `.../OAIF/schemas/2/...`, three majors behind the live `.../4/...`.

### E.4 ZARC's superseded review pin (still on disk)

`ZARC/docs/oaif-review-pin.json:2` — `"//": "SUPERSEDED for live consumption by the OAIF 2.0.0 candidate records named in superseding_records below. Agent-authored governance record; it is NOT an independent human review, and no reviewer, approver or review date is recorded here because none was supplied. Every historical value below is preserved unchanged so the superseded 0.1.0-candidate.1 claims stay auditable."` with `"superseded_by": "docs/oaif-2.0.0-candidate-pin.json"`, `"superseded_on": "2026-12-19"`.
`ZARC/docs/oaif-review-manifest.json:2-5` — `"schema": "oaif.review-candidate/1"`, `"version": "0.1.0-candidate.1"`, `"status": "REVIEW_CANDIDATE"`, `"normative_admission": false`, `"authority": "zarc-labs/ZARC"`, and its contracts pin ZARC commit `5e85dbdb...` path `interfaces/schemas/engineering-exchange/delivery.json` plus a `consumer_reference` to `zarc-labs/ZARC-Studio` commit `80f7603705200dae1499c56911008b54a870ee57`.
Third-generation residue register: `ZARC/docs/governance/oaif-200-legacy-format-tokens-2026-12-19.json` carries per-token dispositions (`RETIRE_AFTER_AUTHORIZATION 27, HISTORICAL_AUTHORIZED 4, CONSUMER_OWNED_RECORD_SCHEMA 5, INTENTIONAL_NEGATIVE_CONTROL 4->8, CURRENT_2_0_0 1, STALE_FIX 0` plus 31 `OBSERVED_NOT_ACCEPTED` upstream 4.0-band identifiers) and is gated by `tests/test_oaif200_legacy_token_adjudication.py` — "fails if a token appears in either tree without a disposition".

### E.5 Studio pins the identical frozen revision

`ZARC-Studio/core/oaif-revision.mjs:20-21`:
```
export const OAIF_UPSTREAM_REPOSITORY = 'zarc-labs/OAIF';
export const PINNED_OAIF_REVISION = '932cdee7d47ff94adbf844ca27daca90bb932a30';
```
Duplicated verbatim in the shipped SDK: `ZARC-Studio/sdk/core/oaif-revision.mjs:20-21` (same two literals), and re-asserted as a byte-expected string in `ZARC-Studio/tests/oaif200-stale-reference.test.mjs:254-255` and `:279-280`. `ZARC-Studio/core/oaif2-pin.mjs:31` `export const PINNED_OAIF_REVISION = OAIF_PINNED_REVISION;` (same in `sdk/core/oaif2-pin.mjs:31`).
Single-home rationale, `ZARC-Studio/architecture/reuse-catalog.json:2086`: "The module exports OAIF_UPSTREAM_REPOSITORY and PINNED_OAIF_REVISION and nothing else that decides anything ... **a cutover that used to be a hand-edited string in ten modules is now a one-line change here** ... Authority stays outside the repository: `docs/governance/oaif-2-0-0-candidate-pin.json` in zarc-labs/ZARC is the pin record and `docs/oaif-2-0-0-consumer-pin.json` is Studio's derived consumer pin."
Adapter scope, `reuse-catalog.json:2023`: "Adapter over the frozen OAIF 2.0.0 review candidate only ... Everything admitted stays CANDIDATE_NOT_AUTHORIZED with approval PENDING: no normative admission, no consumer cutover, no conformance or qualification claim."
Studio's own schema citation uses the **namespace-2** address, `ZARC-Studio/docs/oaif-unit-grammar-gradient-2026-12-24.md:29`: "grades against is `$id: https://zarc-labs.github.io/OAIF/schemas/2/interface.schema.json` with" — while OAIF's live file is `.../schemas/4/interface.schema.json` (`OAIF/schemas/interface.schema.json:3`).
Studio also carries the validator copy: `core/oaif200-validate.mjs:8` "(``schemas/interface.schema.json``), but Studio's contract dialect", `:33` "/** The five member kinds, from `schemas/interface.schema.json` `$defs.member`. */"; vendored schema at `docs/oaif-2.0.0-candidate-pin.json:336-337` `"path": "examples/oaif-2.0.0/schemas/interface.schema.json"`, `"originPath": "schemas/interface.schema.json"`, and `docs/oaif-2.0.0-candidate-reference.json:77,104` pin it with digest `7726c5039d35c3719054b2d72ae51bdb6ee7932cda558705fae5f7abdc61dd88`.
CI capability gate: `ZARC-Studio/docs/governance/ci-force-open-gates-2026-12-24.json:35-43` — variable `ZARC_REQUIRE_OAIF_SIBLING` needs "A verified sibling zarc-labs/OAIF checkout reachable from the Studio clone", and: "**No workflow in this repository checks out the OAIF sibling**: grep over .github/workflows/*.yml finds no zarc-labs/OAIF checkout and no OAIF_SOURCE-style variable." Residual risk stated: "A stale sibling-layout claim can reach main without any CI signal until a leg provisions the sibling checkout."

## F. Cross-org identifiers (ZARC IDs <-> OAIF identities)

### F.1 The two identity regexes, as published

| grammar | field | regex | effect |
|---|---|---|---|
| dialect4 (normative) | `identity` | `collection/dialect4/schema.json:11` `"pattern": "^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$"` | lowercase start, `[a-z0-9_]` segments, **>= 2 segments**, no hyphen, no uppercase |
| interface (compatibility) | `id` | `schemas/interface.schema.json:1465` `"pattern": "^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2,}(?![\s\S])"` | same alphabet, **>= 3 segments**, `maxLength 240`, `minLength 1` (`:1463-1464`) |
| member/type names | — | `schemas/interface.schema.json:14,20` `^[A-Za-z][A-Za-z0-9_]*(?![\s\S])` (case-insensitive first letter allowed here, no dots, no hyphen); dialect4 type keys `^[A-Za-z][A-Za-z0-9_]{0,79}$` (`collection/dialect4/schema.json:25`) | |

### F.2 Proof that ZARC requirement IDs are NOT acceptable as OAIF identities

Measured with the two compiled patterns (python re on the literals above):
```
'ZARC-SW-001'          | dialect4 identity: False | interface id(>=3 seg): False
'ZARC-SYS-ARCH-014'    | dialect4 identity: False | interface id(>=3 seg): False
'REQ-2026-001'         | dialect4 identity: False | interface id(>=3 seg): False
'org.zarc_labs.oaif.ext.unit_registry' | True | True
'oaif.review.observation'              | True | True
'zarc.oaif-vendor-subset'              | False | False   <- ZARC's own vendor-manifest schema id
```
Reason: uppercase `Z`, hyphen, and digit-leading tail segment are all outside `[a-z][a-z0-9_]`.

**Segment-count asymmetry (new finding)**: a two-segment identity legal in the normative dialect is illegal in the compatibility grammar:
```
'a.b'          D4: True  IF: False
'zarc.labs'    D4: True  IF: False
'oaif.review'  D4: True  IF: False
'a.b.c'        D4: True  IF: True
```
So a ZARC-side name of the shape `zarc.labs` cannot round-trip into an interface-grammar document without gaining a third segment.

### F.3 How ZARC IDs actually reach OAIF: prose only, never identity

`grep -rno "ZARC-[A-Z0-9]\{2,\}*" --include='*.md' --include='*.json' --include='*.py' .` over `OAIF` yields 15 distinct prefixes: `ZARC-ADOPT, ZARC-ASR, ZARC-CON, ZARC-ENG, ZARC-INT, ZARC-NET, ZARC-OUT, ZARC-PIN, ZARC-PL, ZARC-R3, ZARC-RT, ZARC-SEC, ZARC-SYS, ZARC-TEC` (+ bare `ZARC-`).
Every occurrence sits inside free-text `description`/`purpose` fields, e.g. `OAIF/collection/contracts/foundation_za_01.json:827` — `"description": "... **Evidence / existing work:** ZARC-SYS-009; ZARC-PL-018; ZARC-RT-029"` — and its dialect4 twin `OAIF/collection/dialect4/contracts/foundation_za_01.json:8` where the same string lives under `"purpose"`. The same rows embed a ZARC tree URL as evidence anchor: `**Audit baseline:** [ZARC remote main at 2026-12-22](https://github.com/zarc-labs/ZARC/tree/655ee67336199e307db7613a9b9b3ee7f43c2e18)`.
IDs with sub-dots also appear (`ZARC-ADOPT-029.1`, `ZARC-SEC-001.1` at `foundation_za_02.json:388`), i.e. ZARC itself uses a revision-suffix form no OAIF identity grammar can encode.

**Explicit negatives (commands run, nothing found):**
- `grep -rno "REQ-[A-Z0-9-]\{3,\}" --include='*.md' --include='*.json' --include='*.py' .` in `OAIF` -> **0 matches**: OAIF carries no `REQ-`-prefixed identifier at all.
- `grep -n "re.compile|^\[A-Z\]|ID_RE|PATTERN" ZARC/docs/verify_requirements.py` -> **no matches**: the requirements verifier in the docs tree defines no ID regex.
- `grep -rn "REQ-|\^[A-Z]|regex|pattern" ZARC/docs/standards/naming-conventions.md ZARC/docs/architecture/conventions.md` -> **no matches**: the naming standard states prefixes in prose only (`docs/standards/naming-conventions.md:38`), no machine-checkable pattern.

### F.4 ZARC's ID convention, quoted

`ZARC/docs/standards/naming-conventions.md:38`: "Use domain-specific stable identifiers. For new catalogs, use a namespace that is unique across the repository. **Existing requirement families use `ZARC-<FAMILY>`**; architecture records use `CAP`, `CMP`, `INT`, `ADR`, `DEP`, `RISK`, `CR`, `NFR` and `VIEW`. Do not create an unprefixed catalog that reuses `INT`, `ADR`, `SYS`, `SAF` or `SEC` ... New catalogs may use STK, SWR, SIM, COM, PERF, AI, UI, OPS, TC or DEF with a distinct catalog prefix. **Existing requirement identifiers, architecture IDs and schema keys require a complete migration map and updated references if renamed**; a changed requirements baseline requires coordinated publication, traceability and approval metadata. A textual improvement alone does not require renumbering a stable identifier."
The reverse direction works: OAIF carries ZARC-owned extension IDs that satisfy both grammars — `extensions/register.json:144` `"id": "org.zarc_labs.oaif.ext.derived_unit_composition"`, `:154` `"id": "org.zarc_labs.oaif.ext.diagnostics_coding"`, plus `org.zarc_labs.oaif.ext.unit_registry` and `org.example.oaif.ext.validator_delegate` (`extensions/records/`, `extensions/vectors/`). Extension URIs use a separate scheme: `extensions/register.json:149` `"uri": "oaif:artifact/extensions/records/org.zarc_labs.oaif.ext.derived_unit_composition.json"`.

## G. External standards named in the estate

Estate-wide file counts (command: `grep -rl "<term>" --include='*.md' --include='*.json' --include='*.py' OAIF ZARC/docs ZARC-Studio | grep -v node_modules | grep -v "ZARC/docs/requirements" | wc -l`):
```
ASPICE -> files: 6      ISO 26262 -> files: 54    21434 -> files: 61    SOTIF -> files: 47
AUTOSAR -> files: 109   ASAM -> files: 101        IEEE -> files: 41     SPDX -> files: 157
REUSE -> files: 52      R155 -> files: 28         R156 -> files: 26     J3016 -> files: 2
GDPR -> files: 2        AI Act -> files: 8        UNECE -> files: 28
```
Role-assigning register: `OAIF/specification/references.md` (classified **normative** in `governance/normative-status.json`). Header `:3`: "These public entry points support the design rationale. No full-text licensed standard is reproduced and no conformance or legal clearance is asserted. Edition and license must be pinned in each admitted binding ..."
`:5` (naming rights): "The right to describe conformance is separate from the licence above and is not granted by it. The name OAIF, this specification and its schema identifiers carry **no certification mark** ... MUST NOT state or imply that it is certified, approved, registered or unqualifiedly \"OAIF-conformant\". No body has been designated to receive such a claim and no tool in this repository evaluates one."
Crosswalk register: `OAIF/collection/standards-crosswalk.json` — `format: "oaif.collection.standards-crosswalk/4.0.0"`, `status: "RESEARCH_ONLY"`, `edition_policy: "Public catalogue/document descriptions only, rolling portals not pinned normative editions. Verify licensed requirements, rights, jurisdiction, exact semantic differences, loss/refusal and independent evidence before admitting any binding."`

### G.1 Standard-by-standard role and mapping status (first half)

- **ISO 26262** — named `OAIF/specification/references.md:48` (role: informative, edition `NOT_VERIFIED`: "A multi-part series cited here as a series: no part, edition or clause is asserted, because the licensed text is not in this repository"), `specification/assurance.md:23` ("For automotive safety, consider ISO 26262 and ISO 21448 ... Read the actual edition and scope before making a conformity claim"), `assurance.md:39,41` (`NOT_APPLICABLE` rows), `governance/attributes/regulatory-register.md:52,72`, `attributes/out-of-scope.md:90`. Mapping requirement: **none in OAIF**; `regulatory-register.md:72` records the carrier gap "**`ASIL` occurs 0 times** across `oaif/*.py`, `schemas/*.json`, `specification/*.md`" with disposition `NOT_OBTAINED`.
- **ISO 21448 / SOTIF** — `specification/assurance.md:23`; `governance/attributes/sotif-mapping.md`; `governance/change-control.md:243` (`NOT_OBTAINED`). Mapping requirement **exists on the ZARC side**: `ZARC/docs/governance/cr-017-sotif-applicability-direction.json` (`schema: zarc.sotif-applicability-direction/1`, `change_request: CR-017`, `status: OWNER_DIRECTION_CONFIRMED`) and `ZARC/docs/architecture/29-external-alignment.md:105` "No explicit ISO 21448/SOTIF requirement | Treat SOTIF as an analysis lens ... raise normative applicability | CR-017, 12-safety, 15-ai | Proposed".
- **ISO/SAE 21434** — `specification/assurance.md:56`; `specification/references.md:50` (`NOT_VERIFIED`, "Cited without a part or edition; not verified"); `governance/attributes/cyber-attributes.md:138,142-143,193,196`. Mapping: **explicitly disclaimed**, `cyber-attributes.schema.json:24` "NOT_VERIFIED — no licensed ISO/SAE 21434, UNECE R155/R156, GB 44495-2024 or EU Cyber Resilience Act text was available in this environment on 2026-12-22. No clause number is asserted by this schema."
- **AUTOSAR** — `specification/references.md:23` (`NOT_VERIFIED`; "a rolling portal, so an admitted binding must pin a release rather than this entry point"); `collection/standards-crosswalk.json` families `AUTOSAR` (`mapping_purpose: "Service/component and ARXML mapping, no wire equivalence"`) and `SOMEIP` (`public_edition_evidence: "R25-11 public document"`); 109 files estate-wide. Mapping: crosswalk row exists, both `conformance: NOT_ASSESSED`, `rights: NOT_RECORDED`.
- **ASAM (SOVD / OpenX / 17978-3)** — `specification/references.md:27` "Diagnostics, engineering, measurement and simulation; a standards portal, not one document"; `references.md:62` "as AUTOSAR or ASAM names no edition at all, and inventing one would be worse than admitting the gap"; `governance/terminology.md:87,111,128,182` (three separate `NOT_OBTAINED ... regional liaison (Europe)` rows). Mapping: **none**.
- **IEEE** — `specification/architecture.md:216` + `references.md:47` (`ISO/IEC/IEEE 42010:2022, 2nd ed. (catalogue 2026-12-20)`, the only edition pinned anywhere in the register); `governance/platforms/source-acquisition-list.md:31` `EXT-SPEC-IEEE8021` = `NOT_OBTAINED` + `HARDWARE_LAB_OWNER`; `specification/review-values.md:12` and `semantics.md:96` use "IEEE-style" as a *format* descriptor, not a normative reference. `architecture.md:216` disclaims: "It is not a conformance claim, and no body has assessed it as one."

### G.1 Standard-by-standard role and mapping status (second half)

- **UN R155 / R156 (UNECE WP.29)** — `governance/attributes/cyber-attributes.md:191` "`NOT_OBTAINED` — unece.org returned HTTP 403 from this host on 2026-12-22; no in-tree copy"; `:196` R155↔21434 correspondence `NOT_OBTAINED`; `digital-twin-attributes.md:120` same; `out-of-scope.md:86` "Type approval under UNECE R155 / R156 / R157 | OAIF has **no relationship with, or endorsement by, UNECE or WP.29**"; `regulatory-register.md:17` "research/r155-csms-traceability-mapping-2026-12-21.md maps OAIF artifacts against UNECE R155 evidence". Mapping: research-level only, never normative.
- **SAE J3016** — `governance/terminology.md:125` facet-groups row carries "SAE J3016 driving modes: `NOT_OBTAINED — source document not available in this environment; acquisition owner: regional liaison (North America)`"; `:180` same for `automation`-adjacent language; `change-control.md:243` names it a standards-tracking trigger. Mapping: **none** (row still `Under Review`). Only 2 files estate-wide.
- **SPDX** — `specification/references.md:3` requires "an SPDX-shaped licence expression" per admitted binding; `governance/ownership/sbom-decision.md:61` names the mechanical carrier: "`oaif/contract.py:80` `SPDX_TOKEN_RX`, `:726` \"Mechanical SPDX-shaped licence expression validation\"". Gap: `governance/ipr-policy.md:20` "Per-file SPDX coverage is **13 of 559 tracked files** at the re-measured revision", and `:194` the policy decision is `NOT_RECORDED`.
- **REUSE / licence headers** — ZARC side: `ZARC/docs/governance/apache-header-integration-2026-12-16.md`; OAIF side: `LICENSE` + `NOTICE` (both classified **normative** in `governance/normative-status.json`), plus `governance/ipr-policy.md`. Role: policy, not a conformance target.
- **EU AI Act** — `governance/attributes/ai-act-attributes.md` + `ai-act-attributes.schema.json`. Role: attribute/scope register. Explicitly non-assessment: `governance/owner-decisions-2026-12-23.md:66` "governance/attributes/ and governance/platforms/ remain **scope-and-ownership records, not assessments**".
- **ASPICE** — **negative, proven:** `specification/references.md:69-71` "Neither string is present: no revision of this file in this repository's history contains \"ASPICE\" ... **No ASPICE entry has been added**, because correcting a citation that is absent would invent one." Survives only in research (`OAIF/research/eclipse-platform-mapping-2026-12-21.md:25,80,149`) and in denial text (`ZARC/docs/governance/release-1.0.0-baseline-2026-12-18.md:141` "No conformity or certification claim. Nothing here asserts ASPICE, ISO 26262, ..."). `governance/ipr-policy.md:103` records "ASPICE entry cited without a part" as one of two unfounded claims that had to be answered, not corrected.
- **Other binding targets** (informative, edition mostly `NOT_VERIFIED`): YAML 1.2.2, RFC 8259, JSON Schema 2020-12, RFC 8785, RFC 2119/8174 (`references.md:11-15` — the only rows carrying real editions), IFEX, COVESA VSS/uServices, Eclipse AutoAPI Framework / S-CORE / uProtocol, OMG IDL (ISO/IEC 19516:2020, IDL 4.2), OMG DDS + DDS-XTypes, Protobuf, ROS 2, OPC UA companions, OpenAPI/AsyncAPI, Smithy/TypeSpec, W3C WoT, JASPAR Yoriito, Android Automotive, SOAFEE, ONNX IR (`references.md:19-45`), plus the 120 `bindings/catalog.json` rows.

### G.2 The rule that governs whether a mapping may be claimed

`OAIF/governance/change-control.md:169-171`: "`alignment-obligation` and `blocking-conflict` are D7/D3 acts: **only the owner may state that OAIF aligns with anything** (`research/standards-body-alignment-2026-12-21.md:9` already forbids the repository from implying such a claim)."
`:162-165`: "Until the primary text is in hand, every assertion derived from it carries `SECONDARY_ONLY — known from the owner's directive text, not from the primary source`, or `NOT_OBTAINED — source document not available in this environment; acquisition owner: <role>`. **Inventing a clause number, an identifier or a requirement count is prohibited.**"
`:147` calls the class "A twelfth class the directive asks for, and the one most likely to rot."
`references.md:62` repeats the prohibition at register level: "as AUTOSAR or ASAM names no edition at all, and **inventing one would be worse than admitting the gap**."
Machine-checkable guard (the only one found): `governance/ownership/itu-t-alignment.md:17` — "`tests/test_interop_matching_semantics.py:96` — `DESIGNATOR = re.compile(r\"\b(ISO|SAE|IEEE|IEC|ITU|GB/T|J)(\s*-?\s*\d[\w.]*)\")`".
Planned-but-unbuilt checks, `governance/change-control.md:179-183` (§8 `CHECK_NOT_IMPLEMENTED`): "every file under a CR register dir parses with all fourteen §2 fields present; no CR has an `approver` or `approval_date` value ...; a release refuses to build while any CR with `blocks_release: true` or `disposition: SUSPENDED` names an identity token present in the release surface; **every `standards-tracking` CR older than 30 days has a disposition**" — the last is the mapping-freshness gate and it is **not implemented**.

## H. Naming / terminology conventions: enforced vs documented

### H.1 Enforced in machine-checkable form (OAIF side)

| convention | enforcement point | mechanism |
|---|---|---|
| contract identity shape (`^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2,}`) | `schemas/interface.schema.json:1465`, `schemas/binding.schema.json:23`, `schemas/composition.schema.json:19,51`, `schemas/consumer-requirement.schema.json:20,140,228` | JSON Schema `pattern` (structural gate) |
| normative identity shape (2+ segments) | `collection/dialect4/schema.json:11` + `collection/dialect4/check_contracts.py` | schema const + hand checker |
| type/member names | `schemas/interface.schema.json:14,20,891,901,909,924,1237,1334,1341` (`^[A-Za-z][A-Za-z0-9_]*`), `collection/dialect4/schema.json:25` (0-79 chars) | schema |
| profile vocabulary drift | `tests/test_profile_vocabulary.py:29,37,49,54,62` (`test_pv_committed_schema_blocks_match_their_declarations`, `test_pv_block_sizes_come_from_the_declarations`, `test_pv_entry_point_bytes_do_not_depend_on_hash_seed`, `test_pv_every_block_target_resolves_in_its_own_file`) | unittest gate over `oaif/vocabulary.py` |
| IDL/reserved-word naming | `oaif/dds_types.py:38-40` via `check_idl_identifier` from `oaif/models.py` | import-time refusal |
| SPDX expression form | `oaif/contract.py:80` `SPDX_TOKEN_RX` (named in `governance/ownership/sbom-decision.md:61`, "Mechanical SPDX-shaped licence expression validation" at `:726`) | regex |
| standards-designator shape | `tests/test_interop_matching_semantics.py:96` `DESIGNATOR = re.compile(...)` (quoted at `governance/ownership/itu-t-alignment.md:17`) | test constant |
| grammar-authority naming | `tests/test_artifact_classes.py:486-527` | declared table + anti-vacuity |

### H.2 Documented only, with the repository's own admission

`OAIF/governance/terminology.md:3-9`:
> "**Informative record, normative workflow.** The register in §4 records what this repository already says; it adds no obligation to the specification. The workflow in §2 and the usage rule in §3 are the process this lane proposes for the board to adopt, and **they bind nobody until a human adopts them**." ... "**Recorded:** 2026-12-22, actor `DELEGATED_AGENT`. **Review status:** `NOT_RECORDED`. **Effective status:** `AWAITING_OWNER_APPOINTMENT` — no term in this register can reach `Approved` while the approver role is `VACANT`"
`:39` "| Draft → Under Review | domain lead (or maintainer while the lead is `VACANT`) |".
**Explicit negative (command + exit code):** `grep -rn "terminology" tests/ ; echo $?` inside `OAIF` produced **no output lines and exit_code=1** — no test in the OAIF suite mentions the word "terminology"; and `ls tests/ | grep -i "naming\|term"` returns only `test_profile_vocabulary.py`. So OAIF's terminology register has **zero automated enforcement**.
`OAIF/specification/interoperability.md:282` (via `governance/terminology.md:14-16`) admits the underlying gap: "The corpus leans on a set of terms of art that no glossary defined."

### H.3 ZARC side: naming IS enforced, by tooling another area owns

- Policy data: `ZARC/docs/standards/terminology.json` (`schema: 1`) — measured counts: **34 terms** (`action`: avoid 23, review 11), **22 review_words**, **28 acronyms**. Example row: `{"term": "Execution Fabric", "preferred": "Runtime", "action": "avoid"}`.
- Exception register: `ZARC/docs/standards/naming-exceptions.json` (`schema: 1`) — **60 `files` + 6 `directories`**, each with `path`, `reason`, `owner`, `requirement` (e.g. `.gitattributes` / "Git attributes configuration filename required by Git" / `requirement: "git-metadata"`).
- Prose-only conventions: `ZARC/docs/standards/naming-conventions.md:26` "## Repository layout", `:32` "## SDLC documents", `:36` "## Identifiers and migration" (the `ZARC-<FAMILY>` rule at `:38`), `:46` "### Native toolchain path conventions". **No `regex`, `pattern` or `REQ-` string occurs in either `naming-conventions.md` or `docs/architecture/conventions.md`** (command: `grep -n "REQ-\|pattern\|regex" docs/standards/naming-conventions.md docs/architecture/conventions.md` -> no matches), so the identifier rule is prose while the term rule is data.
- Enforcement: `ZARC/.github/workflows/terminology-check.yml` runs `python3 -m unittest tests.test_repository_naming tests.test_terminology_inventory tests.test_review_inventory tests.test_review_context_findings -v` and then "Inventory every tracked file for terminology and naming candidates"; the checker is `ZARC/src/engineering/tooling/publication/check_terminology.py:22-23` (`POLICY = "docs/standards/terminology.json"`, `EXCEPTIONS = "docs/standards/naming-exceptions.json"`), pinned to revision (`:1` docstring: "Inventory and scan every file **at a pinned revision** for terminology and naming candidates"), with blob-pinned vendor exemption logic at `:31-40` (`VENDOR_MANIFEST_SCHEMA = "zarc.oaif-vendor-subset/2.0.0"`, `CANDIDATE_VENDOR_SCHEMA = "zarc.oaif200-candidate-vendor/1"`).
Notable: `tests/test_repository_naming.py` contains no `re.compile`/`RX`/`PATTERN`/`forbid` token (command: `grep -n "RX\|re.compile\|PATTERN\|forbid" tests/test_repository_naming.py` -> no output) — naming assertions are structural/registry-based, not regex.

### H.4 Count disagreement inside the naming/verification layer itself (measured)

- `OAIF/governance/verification.md:105`: "The consolidated suite in this tree is **1147 test methods** after three additions ..."
- `OAIF/governance/baseline-4.0.0.json:6`: `"last_settled_verdict_tests": 1144`
- Measured now: `grep -rn "def test" tests/ | wc -l` -> **1166** over `ls tests/test_*.py | wc -l` = **81** test modules.
- The OAIF tree itself records this class of decay: `governance/relocation/native-quarantine-2026-12-23.md:155-168` ("`governance/verification.md` publishes the collected suite size as 1050 test methods at `:106`; the count ... the fold publishes **1055**, not 1051 ... the same 80-module grep count it names was published as 1054 when the identical command returns 1061, and it returns 1062 now").

## I. `OAIF-verification` — purpose, suites, and what "conformance" mechanically means

### I.1 Purpose (its own words)

`OAIF-verification/README.md:3`: "Companion repository for the native and peer reference verification work associated with the public OAIF contract specification. **This repository does not define the OAIF grammar, normative interface semantics, or a release version. It is not an independent implementation and is not production or hardware qualification.**"
`:5`: "`source-lock.json` pins the exact OAIF source revision and tree, every transferred file by Git blob and SHA-256, and the historical scope and qualification limitation of all **50 native reference profiles**. `overlay/` preserves those exact source bytes. **The OAIF repository remains the authority for contract definitions and portable conformance checks.**"
Scope rules `:9-13`: "OAIF contract development, normative schemas and portable conformance stay in OAIF." / "The native implementation and tests here are synthetic, local reference exercises. A native host binding or local loopback is not proof of device behavior or independent interoperability." / "A successful reference campaign must record the exact revision actually executed, resolved dependencies, individual outcomes and limitations. Results from another revision do not qualify a new one."

### I.2 Contents, measured

`find . -type f -not -path './.git/*' | wc -l` -> **57**; by directory: `.github` 1, `LICENSE` 1, `NOTICE` 1, `README.md` 1, `candidate` 3, `overlay` 48, `source-lock.json` 1, `stage.py` 1.
`candidate/` = `campaign.mjs`, `peer.mjs`, `temperature.json` (the externally authored boundary fixture).
`overlay/` (48 files) re-materialises the quarantined native code: `overlay/oaif/dds_types.py`, `overlay/tools/native*.py`, 14 `overlay/tests/test_native_*.py`, `overlay/tests/peers/*.{c,mjs,py}`, `overlay/.github/actions/native-verification/action.yml`, `overlay/requirements-verification.txt`.
`source-lock.json`: `format: "oaif-verification.source-lock"`, `repository: "zarc-labs/OAIF"`, `origin_revision: "375c31866d393bcd2ff56307db25efa4daa2400f"`, `origin_tree: "612691cceafb7bdd082a5517d547e49a7d72220a"`, `files` 48 entries, `native_profiles` 50 entries, `scope: "Historical reference implementation, selected native and peer test source and environment inputs. Not a qualification decision or separate independent implementation."`
**Four different OAIF revisions are pinned across the estate**: `375c3186...` (this repo's source lock), `932cdee7...` (ZARC + Studio candidate pin), `b5e42975...` (`OAIF-verification/.github/workflows/reference-verification.yml:62` `CANDIDATE` = "the OAIF 4.0.0 development candidate, verified at this commit"), and `06a2948302943e924b780a64076124cd7983a967` (ZARC's `UPSTREAM_OBSERVATION_REVISION`).

**Correction to I.2 (self-measured, supersedes the `b5e42975` value recorded above):** the pinned candidate value is `OAIF-verification/.github/workflows/reference-verification.yml:62` -> `CANDIDATE: 453a17322da7322cc7f901c53063d5ce701bf020`, enforced by `:84` `test "$(git -C candidate rev-parse HEAD)" = "$CANDIDATE"` and named in the release evidence line `:85` `echo "OAIF $CANDIDATE verification $GITHUB_SHA"`. The four estate-wide pinned OAIF revisions are therefore `375c3186...` (source-lock), `932cdee7...` (ZARC/Studio), `453a1732...` (verification candidate job), `06a29483...` (ZARC observation constant).

### I.3 Conformance entry points a conforming implementation must pass

Stager (`OAIF-verification/stage.py:1`): "Verify the exact source transfer and stage its overlay into a disposable OAIF checkout." Mechanical refusals: `:24-25` `if lock["format"] != "oaif-verification.source-lock": raise ValueError("unrecognized transfer lock")`; `:26-28` `if not re.fullmatch(r"[0-9a-f]{40}", lock["origin_revision"]) ... raise ValueError("source identities must be exact Git object names")`; `:29` `if len(lock["native_profiles"]) != 50 or len({row["profile"] for row in lock["native_profiles"]}) != 50:` — the profile count 50 is itself a gate condition.
Workflow jobs (`.github/workflows/reference-verification.yml`):
- `:12-13` job `reference`, "Locked predecessor reference exercise"; `:32` derives `revision` from `verification/source-lock.json`; `:36` `ref: ${{ steps.origin.outputs.revision }}`; `:40-45` "Verify the exact transfer and install the pinned environment" -> `python -m pip install -r requirements-verification.txt`, `python -m pip check`; `:47` "Provision the pinned native environment"; `:51` "Exercise all transferred native and peer tests".
- `:57-58` job `candidate`, "Pinned OAIF 4 representation peer", `timeout-minutes: 5` (`:61`); `:62` `CANDIDATE: 453a173...`; `:71-72` checkout at that ref into `candidate`; `:84` rev-parse equality assertion; `:80` step "Check exact declaration, generated peer and refusals"; `:87` `node --version`; `:93` `node "$data/peer.mjs"`; `:94-95` step "Exercise all released normative declaration roles" -> `node verification/candidate/campaign.mjs candidate`.
The normative entry point is the **dialect-4 CLI, not the package**: `candidate/campaign.mjs:13-14` `const dialect = join(root, 'collection', 'dialect4'); const cli = join(dialect, 'cli.py');` — matching `tests/test_artifact_classes.py:33-38` which names `collection/dialect4/check_contracts.py` as the normative validator.
Per-case obligations asserted in `candidate/campaign.mjs:60-76`: `:72` `assert.equal(row.contract, module.declaration.identity)`, `:73` `assert.equal(row.revision, module.declaration.revision)`, `:74` `assert.equal(row.format, format)`, `:75` `assert.equal(row.declaration_sha256, declarationHash)`, `:76` the closed row shape `['contract','declaration_sha256','expected','format','interaction','revision','role','type','value']`.
Peer control set, `candidate/peer.mjs:5-18`: imports `declaration, validateObservation` from `./generated.mjs`; `:8-9` `assert.deepEqual(declaration, read('temperature.json'))` and `assert.deepEqual(read('canonical.json'), declaration)`; closing line `:18` `console.log('4 round trips and 7 refusals passed. Representation only.')`.
Claimed scale, `OAIF-verification/README.md:9`: "It first exercises an externally authored temperature boundary fixture, then replays the full release's **27 declarations and 918 finite cases** through generated ECMAScript representation code. The peer checks the declaration digest, all interaction roles and their declared types, exact inventory, duplicate/missing/wrong-digest refusal controls and canonical accepted-value digests." Also `:9`: "Both jobs report their exact execution scope at their own revisions; neither qualifies another revision or grants independent, hardware, runtime, or production qualification. **No hosted result is claimed by this README.**"
**Disagreement:** 27 declarations (README `:9`) vs the 25 contract records counted in each generation directory (`ls collection/contracts | wc -l` -> 25; `ls collection/dialect4/contracts | wc -l` -> 25). The verification repo's own release claim is 2 documents larger than either corpus, and `collection/dialect4/collection-index.json` is indexed over 25.

### I.4 What "conformance" means inside OAIF itself (mechanically)

`OAIF/conformance/README.md:3-5`: "Status: PROPOSED / REVIEW ONLY / NON-NORMATIVE. Nothing in this directory is approved, admitted, qualified or certified. No rights, trademark, conformance label or release authorization is implied by its presence, and no reviewer, actor or decision date is recorded here."
`:10-14`: "A language-neutral set of derivation vectors under `conformance/vectors/`, one JSON document per vector, for the canonical JSON representation OAIF declares in [core specification §2](../specification/core.md). Each vector gives an input document and the exact bytes this representation produces for it, plus the SHA-256 of those bytes."
`conformance/manifest.json`: `corpus: "oaif-conformance-corpus"`; `counts: {accept: 22, refuse: 13, total: 35}`; `digest_input`: "each entry's sha256 pins the vector file's own bytes as shipped: the canonical UTF-8 JSON document plus a single trailing LF as the file delimiter"; `disclaimer`: "Derivation vectors for the declared OAIF canonical JSON representation. This corpus is not a qualification, a conformance certificate, an approval or evidence of production readiness; **matching every vector proves byte-identical canonicalisation and nothing else**."
`normalization_rules` (the six normative behaviours): `object-keys-sorted-by-code-point`, `compact-separators-no-insignificant-whitespace`, `utf8-no-ascii-escaping-beyond-json-required`, `array-order-preserved`, `digest-input-has-no-trailing-newline`, `sha256-lowercase-hex`.
File census: `ls conformance/vectors | sed 's/-[0-9]*\.json//' | sort | uniq -c` -> **22 `OAIF-CAN` (accept) + 13 `OAIF-REF` (refuse) = 35**; `find conformance -type f | wc -l` -> **45** (adds `clause.md`, `errata.md`, `ics-proforma.md`, `manifest.json`, `profiles.md`, `README.md`, `statement-index.json`, `statement-map.md`, `tck-statement-map.json`, `vector-statement-map.md`).
TCK kit (`OAIF/tck/kit.json`): `format: "oaif.tck.kit/4.0.0"`, `id: "org.oaif.tck"`, **20 activities and 20 cases**, `activity_source: "governance/missions/oaif-3.0.0-global-sdv-mission.md section 18"`, each case pinned by `sha256` under `tck/cases/`. Interoperability-relevant case ids: `TCK-SCHEMA_CONFORMANCE`, `TCK-SEMANTIC_VALIDATION`, `TCK-BINDING_CONFORMANCE`, `TCK-NATIVE_TECHNOLOGY_INTEGRATION`, `TCK-CROSS_IMPLEMENTATION_INTEROPERABILITY`, `TCK-CROSS_LANGUAGE_INTERCHANGE`, `TCK-ROUND_TRIP_PRESERVATION`, `TCK-VERSION_EVOLUTION`, `TCK-DEFENSIVE_AUTHORIZATION_BEHAVIOR` (20 total).
Ladder (7 rungs, `kit.json` `ladder`): `STRUCTURALLY_VALIDATED, SEMANTICALLY_VALIDATED, REFERENCE_IMPLEMENTATION_EXECUTED, INDEPENDENT_IMPLEMENTATION_VERIFIED, NATIVE_TARGET_INTEROPERABILITY_VERIFIED, PHYSICAL_HARDWARE_QUALIFIED, INDEPENDENTLY_APPROVED`. `governance/relocation/release-acceptance-matrix-4.0.0.md:51` (row A09) records rungs 4-7 as needing "independent implementations and hardware, which `governance/release-gates.json` records as NOT_RUN", and that "298 blank evidence levels are a register gap, not a pass".
Statement index (`conformance/statement-index.json`, keys `aggregates, derived_from, disclaimer, format, recipes, recorded_on, rows, status`) aggregates: `canonicalisation_vectors: 35`, `citation_instances: 1178`, `distinct_kit_suite_method_names: 34`, `kit_row_identifiers: ["OAIF2-094","OAIF2-095"]`, `register_clauses: 106`, `statements: 106`, `rows_citing_a_kit_suite_method: 2`, **`rows_citing_a_vector: 0`**, `names_serving_more_than_one_row: 21`, `tck_activities: 20`.
The `conformance/ics-proforma.md` (Implementation Conformance Statement pro forma) exists but is unadopted, consistent with `specification/references.md:5`: "No body has been designated to receive such a claim and no tool in this repository evaluates one."

## J. Candidate normative requirements — BINDING + INTEROP families

Each bullet states the measured motivation (path:line or command output). Tags: **[BINDING-]** / **[INTEROP-]**.

1. **[BINDING-]** A contract document MUST carry exactly one bare `format` token, and one token MUST be claimed by exactly one grammar authority (schema + validator pair). Motivated by `governance/owner-decisions-2026-12-23.md:38` (G-1: "Two schema documents declare `const \"oaif/4.0.0\"` ... validates 0 of the 50 contract records") and the pinned table `tests/test_artifact_classes.py:162-165` with anti-vacuity at `:525`.
2. **[BINDING-]** The site namespace in `$id` MUST NOT be used as the grammar identity; a record's grammar is the `format` const. Motivated by `schemas/interface.schema.json:5` ("The `$id` major segment is the site namespace ... not a grammar identity") + `tests/test_artifact_classes.py:49` (`ID_BASE` derived from `__version__`).
3. **[BINDING-]** A compatibility grammar MUST declare its own token explicitly (`x-oaif-grammar-identity`) and its schema README MUST agree with it. Motivated by the live contradiction `schemas/README.md:3` ("structural definition of oaif/4.0.0") vs `schemas/interface.schema.json:7,1459` (`oaif/3.0.0`).
4. **[BINDING-]** Every schema published in a generation MUST be present in the consumer's vendored copy or the delta MUST be registered. Motivated by `ZARC/docs/upstream/oaif-2.0.0/schemas/` (13 files) vs `OAIF/schemas/` (17 files): 4 schemas (`architecture-deployment`, `consumer-requirement`, `provider-offer`, `profiles.schema`) exist only upstream.
5. **[BINDING-]** A binding-catalog row that names a concrete `technology_version` MUST pin edition, SPDX-shaped expression, read-location and declared-vs-unverified status. Motivated by `specification/references.md:3` and `governance/ipr-policy.md:22`; enforcement carrier `oaif/contract.py:80` `SPDX_TOKEN_RX` (`governance/ownership/sbom-decision.md:61`).
6. **[BINDING-]** A binding row MUST record `state`, `evidence_basis` and `exercise_kind`, and a `PLANNED_NOT_TESTED` row MUST NOT be citable as an executable slice. Motivated by `bindings/catalog.json` counts: 120 entries but `PLANNED_NOT_TESTED` 47, `NO_SLICE_RECORDED` 47, `exercise_kind` absent 47; baseline `fully_qualified: 0`.
7. **[BINDING-]** The binding register MUST stay informative — no catalog row may create obligation. Motivated by `governance/normative-status.json` row `bindings/catalog.json`: "a register of state, not a source of obligation", `qualification_state NOT_ASSESSED_BY_REFERENCE_TOOL` on all 120 and `DEVICE_EXERCISED` "used 0 times".
8. **[BINDING-]** Vendor-bound type declarations inside a shipped package MUST be import-safe or the package MUST be split. Motivated by `governance/platforms/middleware-capability-matrix.md:81-83` (docstring claims optional import; `oaif/dds_types.py:17-18` imports at module scope) and `governance/relocation/native-quarantine-2026-12-23.md:51-58` (sole PACKAGE_SURVIVOR).
9. **[BINDING-]** Conformance-statement naming rights MUST be withheld until a program exists. Motivated by `specification/references.md:5` ("carry no certification mark ... MUST NOT state or imply that it is certified ... or unqualifiedly \"OAIF-conformant\"").
10. **[INTEROP-]** Interchange identity MUST be exactly `(id, version, sha256)` and a digest MUST be re-derived before a pin is trusted. Motivated by `oaif/payload.py:8` `PIN_FIELDS` and `:19-22` ("A hash binds bytes, not identity").
11. **[INTEROP-]** A provider offer MUST identify exact contract digest/version, binding, supported optional capability subset, operating bounds, identity, qualification evidence and validity interval; a consumer requirement MUST identify expected contract, compatible mappings, mandatory capabilities, security policy and target performance/availability. Motivated verbatim by `oaif/interop.py:4-8` quoting `specification/interoperability.md:5`.
12. **[INTEROP-]** Offers/requirements are engineering inputs, not trusted advertisements; matching MUST be policy-constrained and refuse unavailable or incompatible mandatory capabilities. Motivated by `oaif/interop.py:10-13` quoting `specification/interoperability.md:5,7`.
13. **[INTEROP-]** A trust-facet profile without qualification evidence MUST be REFUSED with a named reason (`QUALIFICATION_UNRECORDED`), and only an explicit `WAIVED` posture may lift it, and the posture MUST be reported. Motivated by `oaif/interop.py:20-25` citing `specification/interoperability.md:67,73`.
14. **[INTEROP-]** Match outcomes and reasons MUST come from closed vocabularies mirrored as `$defs` enums in both record schemas. Motivated by `oaif/interop.py:26-29` ("Every state and reason this module can emit is a member of the closed vocabularies below, recorded in `specification/interoperability.md:91` and `:100` and mirrored as $defs enums in both record schemas").
15. **[INTEROP-]** Match refusal MUST be conservative (false negative preferred) and range bounds MUST be directional (`covers`/`within`/`equal`, default `covers`). Motivated by `oaif/interop.py:22-25,29-31` citing `specification/interoperability.md:42`.
16. **[INTEROP-]** A match MUST NOT be treated as connection permission nor as redundancy/failover proof. Motivated by `oaif/interop.py:31-33` citing `specification/interoperability.md:11,50`.
17. **[INTEROP-]** Cross-dialect migration MUST be a declared, closed-key projection that refuses unmapped fields instead of dropping them, and MUST be labelled non-equivalent. Motivated by `grammar/identity-token-model.md:90,103,113,114` and `schemas/interface.schema.json:5` ("it is not a semantic equivalence"); `governance/relocation/dialect4-contract-crosswalk.md:132` ("the only rewriting the gate performs").
18. **[INTEROP-]** A grammar change MUST be classified `interface-breaking` when it alters a `required` set, an identity token or a vocabulary member, and lands only at the next major. Motivated by `governance/change-control.md:99`.
19. **[INTEROP-]** Identity regexes MUST be identical across grammars of the same generation, or the difference MUST be published. Motivated by the measured asymmetry: `'a.b'` passes `collection/dialect4/schema.json:11` but fails `schemas/interface.schema.json:1465` (`{2,}` vs `+`).
20. **[INTEROP-]** Cross-organisation requirement identifiers MUST be carried only in prose fields unless a mapping register exists. Motivated by `collection/contracts/foundation_za_01.json:827` (ZARC IDs inside `description`) and the regex proof that `ZARC-SW-001` matches neither identity grammar.

21. **[BINDING-]** Publication surface MUST stay inside a machine-enforced ceiling, and the ceiling MUST be asserted against the built artifact, not prose. Motivated by `governance/relocation/published-surface-budget-2026-12-23.md:112-116` ("the second time this ceiling has bound a wave ... **173,615 B over the early-warning ceiling** ... from edits that added no corpus and removed") and `:42` ("a draft of this file cited `` `research/` `` and expanded 90 files / 2,878,756 B, which is the failure mode the F-10 ceiling exists to catch").
22. **[INTEROP-]** A standards mapping MAY be stated only with a pinned edition or an explicit `NOT_VERIFIED` / `NOT_OBTAINED` marker plus a named acquisition owner. Motivated by `governance/change-control.md:162-165` and the 12 `NOT_VERIFIED` rows in `specification/references.md:19-50`.
23. **[BINDING-]** Every moved or retired artifact MUST have a relocation-register row with disposition, destination and evidence pointer; `REMOVE` is not an admissible disposition. Motivated by `governance/owner-decisions-2026-12-23.md:39` (G-2) and the measured `relocation-register.csv` distribution (`release-acceptance-matrix-4.0.0.md:44`: "none REMOVE").
24. **[BINDING-]** A conformance claim MUST be re-derivable at the exact revision executed; results from another revision do not qualify a new one. Motivated by `OAIF-verification/README.md:12` and `stage.py:26-28`.
25. **[INTEROP-]** The consumer pin MUST be an immutable revision, never a branch URL, and MUST publish its own staleness. Motivated by `ZARC/docs/oaif-2.0.0-candidate-pin.json:2` ("Pin the immutable revision, never a branch URL") and `:staleness` (`candidate_commits_behind_upstream_main: 130`).

### J.1 Interoperability-facing ZARC docs (scope check for this census)

`ZARC/docs/standards/naming-conventions.md:38` — identifier/migration rule (quoted in F.4). `ZARC/docs/standards/terminology.md` and `terminology.json` — term policy, 34 terms. `ZARC/docs/architecture/29-external-alignment.md:111-118` — "What this annex does not claim": "It does not certify conformity to any external framework, standard or product." / "It does not make the sources normative or add them to the SRS." / "It does not change C0 status, requirement acceptance or the draft baseline."
`ZARC/docs/architecture/30-deployment-profiles.md` and `ZARC/docs/architecture/08-interfaces.md` are the profile/binding-facing architecture annexes (referenced by `29-external-alignment.md:125`: "Re-read the sources and update this annex when ... a profile in ARC-030 changes. Requirement changes continue to follow ZARC-R3-GV-07; this annex cannot amend the active SRS.").
`ZARC/docs/architecture/29-external-alignment.md:43` records the binding-independence position: "Typed contracts separated from CAN, Ethernet, SOME/IP, DDS and MQTT binding profiles | Aligned | ZARC-CON-013, ZARC-CON-018, ZARC-NET-010", and `:97` "Contracts independent of middleware | ZARC-CON-018 keeps contracts stable across SOME/IP, DDS and MQTT | Binding selection is a profile and manifest decision".
`ZARC/docs/governance/` carries the interoperability direction records: `cr-012-independent-interoperability-direction.json` (`schema: zarc.independent-interoperability-direction/1`, `change_request: CR-012`, `selection: A`, `status: OWNER_DIRECTION_CONFIRMED`, direction: "Progressive independent interoperability verification using separately authored implementations, third-party tools, independent organizations and configuration-specific physical testing where applicable."), `cr-013-lawful-interface-direction.json` (direction: "Prefer open standards and freely available interfaces; support proprietary technologies through legally authorized optional adapters without distributing restricted material."), `cr-005-diagnostic-binding-direction.json`, `cross-repository-traceability-direction.json`.

## Counts

All commands run read-only from the paths shown; outputs pasted verbatim.

```
$ cd OAIF && find schemas -name '*.json' -type f | wc -l
16
$ find schemas -type f | wc -l
17
$ grep -rn '"\$id"' schemas/ | wc -l          # every schema carries namespace-4 $id
17
$ ls collection/contracts | wc -l
25
$ ls collection/dialect4/contracts | wc -l
25
$ find collection -type f | wc -l
100
$ find governance -type f | wc -l
75
$ find conformance -type f | wc -l
45
$ find tck -type f | wc -l
70
$ find oaif -type f | wc -l                    # shipped package modules (matches native-quarantine "32 modules")
32
$ find tools -type f | wc -l                   # quarantined native lane + 2 helpers
25
$ find . -type f -not -path './.git/*' | wc -l
599
$ ls tests/test_*.py | wc -l
81
$ grep -rn "def test" tests/ | wc -l
1166
$ cat VERSION
4.0.0
```

Version-token census (`grep -rno 'oaif/[0-9]\+\.[0-9]\+\.[0-9]\+' --include='*.json' --include='*.py' --include='*.md' . | awk -F: '{print $NF}' | sort | uniq -c | sort -rn`):
```
    238 oaif/3.0.0     236 oaif/4.0.0     15 oaif/2.0.0     3 oaif/1.0.0
      2 oaif/9.9.9       2 oaif/9.9.8      1 oaif/4.1.0     1 oaif/1.4.0
```

Dialects / profiles / bindings:
```
$ grep -n "len(GRAMMAR_AUTHORITY), 2" tests/test_artifact_classes.py
525:        self.assertEqual(len(GRAMMAR_AUTHORITY), 2,
$ find . -type d -iname '*dialect*'
./collection/dialect4
./collection/test_fixtures/dialect4
$ python -c "import json;p=json.load(open('schemas/profiles.json'));print(len(p['profiles']))"
19
$ python -c "import json;b=json.load(open('bindings/catalog.json'));print(len(b['entries']))"
120
```

Registers (python/csv over the committed records):
```
relocation-register.csv rows                              -> 201
  MIGRATE (G-2 landed) 102 | EXTERNALIZE 52 | EXTERNALIZE (G-3) 21
  ARCHIVE 20 | PRESERVE 3 | CONSOLIDATE 2 | PRESERVE (G-3 survivor) 1
  review_status NOT_RECORDED                              -> 201 / 201
normative-status.json counts -> informative 525, normative 29, historical 24,
                                rationale 20, compatibility 1, rows 599
conformance/manifest.json counts -> accept 22, refuse 13, total 35
tck/kit.json -> activities 20, cases 20, ladder rungs 7
statement-index.json -> statements 106, rows_citing_a_vector 0
```

OAIF-verification:
```
$ (cd OAIF-verification && find . -type f -not -path './.git/*') | wc -l
57
$ (cd OAIF-verification && find . -path './.git/*' -type f) | wc -l
28                                    # 57 tracked + these .git files = the 85 seen one directory up
$ find OAIF-verification/overlay -type f | wc -l
48
$ find OAIF-verification/candidate -type f | wc -l
3
$ python -c "import json;d=json.load(open('OAIF-verification/source-lock.json'));print(len(d['files']),len(d['native_profiles']))"
48 50
```

ZARC side:
```
$ (cd ZARC && find docs/upstream -type f) | wc -l
72
$ ls ZARC/docs/upstream/oaif-2.0.0/schemas | wc -l
13
$ ls -d ZARC/docs/upstream/oaif-2.0.0/*/
bindings  examples  governance  schemas  specification
$ ls ZARC/docs/standards | wc -l
4          # naming-conventions.md, naming-exceptions.json, terminology.json, terminology.md
$ ls ZARC/.github/workflows/*.yml | wc -l
59
$ python -c "import json;t=json.load(open('ZARC/docs/standards/terminology.json'));e=json.load(open('ZARC/docs/standards/naming-exceptions.json'));print(len(t['terms']),len(t['review_words']),len(t['acronyms']),len(e['files']),len(e['directories']))"
34 22 28 60 6
```

Estate-wide standards file counts (command in G): `ASPICE 6, ISO 26262 54, 21434 61, SOTIF 47, AUTOSAR 109, ASAM 101, IEEE 41, SPDX 157, REUSE 52, R155 28, R156 26, J3016 2, GDPR 2, AI Act 8, UNECE 28`.

Explicit negatives (commands that returned nothing, recorded as findings):
```
$ cd OAIF && grep -rn "REQ-[A-Z0-9-]\{3,\}" --include='*.md' --include='*.json' --include='*.py' .
(no output)                                  # OAIF carries zero REQ-* identifiers
$ grep -rn "terminology" tests/ ; echo $?
(no output) exit_code=1                      # OAIF has no terminology test
$ grep -n "REQ-|pattern|regex" ZARC/docs/standards/naming-conventions.md ZARC/docs/architecture/conventions.md
(no output)                                  # ZARC identifier rule is prose-only
$ grep -n "re.compile|RX|PATTERN|forbid" ZARC/tests/test_repository_naming.py
(no output)
$ grep -n "re.compile|\^\[A-Z\]|ID_RE|PATTERN" ZARC/docs/verify_requirements.py
(no output)
$ grep -n "ASPICE" OAIF/specification/references.md
67: Two defects ... an ASPICE entry cited as
69: Neither string is present: no revision of this file ... contains "ASPICE",
71: ... No ASPICE entry has been added, for ...
$ grep -rn "dialect" OAIF/oaif/profile_registry.py
(no output)
```

Corrections to figures stated earlier in this file (self-measured, at the study cut-off):
- A.6 first said "75 files" for `ZARC/docs/upstream`; the correct count is **72 tracked files** (71 imported upstream bytes + `VENDOR-MANIFEST.json`), matching `ZARC/docs/governance/oaif-2.0.0-candidate-consumption-2026-12-19.md:288`.
- I.1/I.2 first cited README `:7` for the 27-declarations claim; the string is at **`OAIF-verification/README.md:9`**.
- I.2 first named the candidate revision `b5e42975…`; the committed value is **`CANDIDATE: 453a17322da7322cc7f901c53063d5ce701bf020`** at `reference-verification.yml:62`.
- Test-method agreement: measured `1166` `def test` vs `verification.md:105` "1147 test methods" vs `baseline-4.0.0.json:6` `1144` — three figures, one tree.

### Counts addendum (command syntax actually validated)

The four "no output" negatives were re-run with ERE so the alternation is real, from the directory holding the estate checkouts:
```
$ grep -E "RX|re\.compile|PATTERN|forbid" ZARC/tests/test_repository_naming.py        -> no output
$ grep -E "re\.compile|REQ-|pattern" ZARC/docs/verify_requirements.py                 -> no output
$ grep -rn "dialect" OAIF/oaif/profile_registry.py                                    -> no output
$ grep -E "REQ-|pattern|regex" ZARC/docs/standards/naming-conventions.md ZARC/docs/architecture/conventions.md -> no output
```
Also re-verified: `grep -rn '"\$id"' schemas/ | wc -l` -> **17** (16 files' top-level `$id` plus the inner `$id` property declaration at `schemas/profiles.schema.json:8`), which is why the `$id` count exceeds the 16-file JSON count.

## E. Dated correction, re-measured 2026-12-29 (supersedes the present tense of D.1 and of §A's version token)

Nothing above is rewritten. The G-4 reaffirmation at `:206` and the contradiction note at `:216` stand as
what was measured on the days they were written. What follows is what a 2026-12-29 measurement of the live
remote says, and it makes the quoted sentence false **as a present-tense statement** while leaving it true
as a record of a 2026-12-23 owner decision.

Re-measured, from `C:/workspace/zonal-lab/deepreview-2026-12-29/int/OAIF` (branch at OAIF `main`
`199f84ab896dd1eb1951c6a864948dd8dff081de`, which `git ls-remote origin refs/heads/main` returned the same
session):

```
$ git ls-remote --tags origin
453a17322da7322cc7f901c53063d5ce701bf020        refs/tags/v4.0.0
f449a24253748631d7f4e4328a13a9897238bc16        refs/tags/v5.0.0
b78f386513d1b143edf129ffbe020ed0db838687        refs/tags/v6.0.0
1114e5a2ac7ad6d445b9a4d613cb460302673de8        refs/tags/v6.0.1

$ gh api repos/zarc-labs/OAIF/releases --jq '.[]|"\(.tag_name) id=\(.id) published=\(.published_at) assets=\(.assets|length)"'
v6.0.1 id=501442517 published=2026-12-28T20:37:20Z assets=2
v6.0.0 id=500282239 published=2026-12-28T03:00:05Z assets=2
v4.0.0 id=498169164 published=2026-12-26T07:47:54Z assets=0
```

So a `v4.0.0` tag and a `v4.0.0` GitHub Release both exist, published 2026-12-26T07:47:54Z — the same day the
census recorded `:206` as "still binding". `A GitHub Release named v4.0.0 exists` is therefore true and
`no v4.0.0 tag, no GitHub Release` is false as of this measurement. Probe pair, run the same session, each
miss checked against a hit so a 404 cannot be an outage artifact:

```
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF                       -> 200 (positive control)
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF/releases              -> 200 (positive control)
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF/releases/tags/v4.0.0   -> 200
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF/git/refs/tags/v4.0.0   -> 200
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF/releases/tags/v3.0.0   -> 404
$ curl -s -o /dev/null -w '%{http_code}' https://api.github.com/repos/zarc-labs/OAIF/git/refs/tags/v2.0.0   -> 404
```

The released tree also contradicts the quoted sentence at the byte level, which is the part a reader of D.1
needs: the object the tag points at carries both statements.

```
$ git show 453a17322da7322cc7f901c53063d5ce701bf020:governance/adr/normative-admission-2026-12-24.md | sed -n 38p
| `release_authorization` | `NOT_GRANTED` | owner decision G-4 of 2026-12-23 stands: no release is authorised, no `v4.0.0` tag, no GitHub Release |
$ git show 453a17322da7322cc7f901c53063d5ce701bf020:governance/release-gates.json | sed -n 22p
    "release_authorization": "GRANTED",
```

`v4.0.0` therefore *released* a tree whose ADR denies the tag's existence and whose gate record grants the
authorization that same ADR says is `NOT_GRANTED`. `:216` predicted this by naming both lines at `main`;
this adds that the pair is frozen into a published release, so it is no longer only a working-tree drift.

Two further decays measured here, because a reader following the citations above cannot land on them any
more:

- `OAIF/governance/adr/normative-admission-2026-12-24.md` is **not on OAIF `main`**. It was deleted by
  `74637c036cc7c2db9d659a3ed325a8c5eaabfcc8` ("Merge OAIF 5.0.0 contract-only cleanup", author date
  2026-12-27 11:04:25 +0100, from `git log --diff-filter=D --name-only --all -- governance/adr/normative-admission-2026-12-24.md`).
  Every `path:line` citation into that file in this census is readable only at a revision — `453a1732` (the
  `v4.0.0` tag) or `74637c0~1` — and not by opening a file. This census's own method rule ("A claim names a
  file and a line — or it is not a claim") needs the revision added for such citations; §F states how many.
- §A's header token `OAIF/VERSION:1` = `4.0.0` is stale the same way: `git -C int/OAIF show HEAD:VERSION` ->
  `6.0.1`, and the published schema set under `OAIF/schemas/` is 13 files, not the 17 §A.1 counted
  (`git -C int/OAIF ls-tree --name-only HEAD schemas/ | wc -l` -> 13), because six of the files §A.1 tabulates
  (`architecture-deployment`, `consumer-requirement`, `model-plan`, `native-plan`, `provider-offer`,
  `qualification`) are no longer in that directory.

The `release_authorization` value itself is an owner decision and nothing here changes or adjudicates it.
This section corrects the census's tense, not the estate's governance.

## F. Citation-integrity re-measure, 2026-12-29 (mechanism, not a claim about the estate)

`tools/check.js` resolves citations, but only for `Source_Anchor` fields in `registers/lanes/*.jsonl` and
`registers/master.csv`: the call site is the single `if (g.anchor) checkCitations(o, where)` in
`checkLanes()`/`checkMaster()`. The census files are read by the checker solely to recompute the figures
`census/README.md` publishes (`readdirSync(R("census"))` then line counting), so **a `path:line` citation in
census prose is never resolved by anything that runs in CI**. That is the mechanism by which the decay below
went unnoticed while 1,183 register rows were being graded.

Swept the same session with the checker's own repository convention, against **the census as committed at
`f4b9b30`** — i.e. `git show HEAD:census/interoperability.md` plus `census/governance.md` unmodified — so the
paths this section itself quotes do not enter its own count. Trees resolved: OAIF `199f84ab896dd1eb1951c6a864948dd8dff081de`,
`.github` `659f507853a6ab820e745f944dba145cb810e731`, this repository `f4b9b30` and OAIF-verification
`df7b02aeb188c22d704fbba316d184f031d6b8c9`, each of which is that repository's live `main`; ZARC and
ZARC-Studio were resolved from local checkouts at `fc415802` and `92d5a1c0`, which are **not** their `main`
tips, so their two hits were re-probed against the live tips and are listed below.

```
$ node tmp/censussweep.js <HEAD census/interoperability.md> census/governance.md
citations measured: 123
path does not exist: 36
path exists but line out of range: 2
```

Predicate, stated so the number can be re-derived: backticked tokens beginning `OAIF/`, `OAIF-verification/`,
`ZARC/`, `ZARC-Studio/` or `.github/`, with an optional `:line` or `:line-line` anchor; brace, glob and
comma-multi-anchor forms are excluded because they name a set of files rather than one; directory targets
count as resolving. Breakdown of the 36: OAIF 18, `.github` 16, ZARC 1, ZARC-Studio 1 — by census file, 21 in
`interoperability.md` and 15 in `governance.md`. The two line-out-of-range hits are both OAIF:
`OAIF/governance/change-control.md:169-171` (the file has 9 lines) and
`OAIF/governance/verification.md:105` (the file has 16 lines). The ZARC and ZARC-Studio hits were confirmed
against the live `main` tips with a 200 positive control in the same block:
`GET /repos/zarc-labs/ZARC/contents/src/engineering/integration/oaif_candidate/contract.py?ref=181f1891c918485b06a3ddaf92513fefdccf97a0`
-> 404 (positive control `…/contents/SECURITY.md?ref=181f1891` -> 200), and
`GET /repos/zarc-labs/ZARC-Studio/contents/core/oaif2-pin.mjs?ref=0977a2383800a47db7b4b5ffebf26591d42b8512`
-> 404 (positive control `…/contents/README.md?ref=0977a238` -> 200). Two independent counts, both published:
the review pass that raised this row measured **36 of 74** against the pinned snapshots, and the sweep above
measures **36 of 123** against these trees — the unresolved set is the same size on both machines, which is
the reason this section treats it as settled rather than as an artifact of one predicate.

The durable fix is a census-prose sweep wired into the checker with the **existing** classification rules —
`estate-absent` stays a measurement gap and `--strict-estate` turns it into a failure, exactly as register
anchors are handled and as this repository's own `verify.yml` states under "Record what this leg could not
measure". It is not shipped in this change and is recorded as follow-up, because with the estate present the
sweep is red for all 36 citations, and re-keying them is a separate, larger edit: 16 of the 36 point at
organization-repository paths that do not exist at all there (`allowed-signers/`, `zarc-studio-pin.json`,
`scripts/verify-studio-pin.sh`, `dependencies/`, `PULL_REQUEST_TEMPLATE.md`, and several
`workflows/` names), and the OAIF half needs revision-qualified anchors rather than working-tree paths, which
is a convention change for the whole corpus, not a find-and-replace.


