# Interface evidence census (ZARC universal interface surface)

Repo: `ZARC`. Read-only census. Every claim carries `path:line`.

## A. Inventory of interface/schema families

Measured file list (exact bytes) via
`find "C:/workspace/ZARC/interfaces" -type f -printf "%s\t%p\n" | sort -k2`:

```
41049	C:/workspace/ZARC/interfaces/schemas/coverage-manifest.json
11498	C:/workspace/ZARC/interfaces/schemas/engineering-exchange/delivery.json
 3212	C:/workspace/ZARC/interfaces/schemas/local-engineering/case.schema.json
 1394	C:/workspace/ZARC/interfaces/schemas/local-engineering/change-request.schema.json
 2177	C:/workspace/ZARC/interfaces/schemas/local-engineering/conformance.schema.json
 1074	C:/workspace/ZARC/interfaces/schemas/local-engineering/design.schema.json
 2774	C:/workspace/ZARC/interfaces/schemas/local-engineering/evidence.schema.json
 6024	C:/workspace/ZARC/interfaces/schemas/local-engineering/exchange-package.schema.json
 2583	C:/workspace/ZARC/interfaces/schemas/local-engineering/inventory.schema.json
  711	C:/workspace/ZARC/interfaces/schemas/local-engineering/needs.schema.json
 1744	C:/workspace/ZARC/interfaces/schemas/local-engineering/permissions.schema.json
 1260	C:/workspace/ZARC/interfaces/schemas/local-engineering/registry.json
 1541	C:/workspace/ZARC/interfaces/schemas/local-engineering/requirements.schema.json
 1566	C:/workspace/ZARC/interfaces/schemas/local-engineering/verification.schema.json
 2543	C:/workspace/ZARC/interfaces/schemas/local-engineering/workspace.schema.json
  388	C:/workspace/ZARC/interfaces/schemas/studio-bridge/provider-protocol.json
```

Three families + one manifest + one registry. `interfaces/` contains ONLY `schemas/`
(`ls -R C:/workspace/ZARC/interfaces` output above) — no IDL, no OpenAPI, no proto,
no asyncapi, no WSDL, no schema for a network transport.

### Local-engineering family (JSON Schema draft 2020-12)
All 12 carry `"$schema": "https://json-schema.org/draft/2020-12/schema"` at line 2 of
their file. `$id` values, all at line 3, all versioned `1.0.0`:

| file:line | `$id` |
|---|---|
| workspace.schema.json:3 | `zarc.workspace/1.0.0` |
| needs.schema.json:3 | `zarc.needs/1.0.0` |
| inventory.schema.json:3 | `zarc.inventory/1.0.0` |
| requirements.schema.json:3 | `zarc.requirements/1.0.0` |

### Versioning: TWO independent, differently-named mechanisms
- JSON-Schema `$id` carries the version inline: `zarc.<name>/1.0.0`
  (`workspace.schema.json:3`).
- `registry.json:2` uses a DIFFERENT key: `"schema": "zarc.schema-registry/1.0.0"` plus
  `"api_version": "1.0.0"` (`registry.json:3`).
- `studio-bridge/provider-protocol.json` uses a THIRD: `"schema": "zarc.studio-provider-bridge-protocol/1"`,
  `"protocol_version": "1.0.0"`, `protocol_supported.minimum`/`maximum` both `"1.0.0"`
  (provider-protocol.json:2-7).
- NEGATIVE: `grep -rn '\$id' C:/workspace/ZARC/interfaces/schemas/studio-bridge` -> 0 matches;
  provider-protocol.json has no `$id` and is NOT a JSON Schema (no `properties`, no `required`,
  no `additionalProperties`). See section D.

### Status language
- `provider-protocol.json:10` — `"acceptance": "NOT RUN"`.
- `provider-protocol.json:9` — `"scope": "Local Studio runtime bridge provider discovery and session requests. Not a transport, security or product acceptance claim."`
- `inventory.schema.json:62-63` — non-standard annotation keys `"x-known-values": ["verified", "not_applicable", "unknown"]` and `"x-note": "Unknown optional values are reported as warnings, not refused."`

## B. Per-schema normative detail (local-engineering: 12 schemas + registry)

Common shape, all 12: top-level `"type": "object"` + `"additionalProperties": false` at ROOT, re-declared false on every nested object; first required field is always the literal `"schema"`, pinned by a `"const"` equal to the file `$id`.

### workspace.schema.json — $id `zarc.workspace/1.0.0` (line 3), 2543 B
Object: H0 supplier workspace manifest (title line 4). required 6-19 (12 fields): schema, workspace_id, configuration_id, requirement_set, profiles, created_utc, source_authority, revisions, baseline_revision, active_revision, sources, files.
`workspace_id` `^WS-[A-Z0-9-]+$` (23); `configuration_id` `^CFG-[A-Z0-9-]+$` (24); `created_utc` `"format": "date-time"` (27); profiles/revisions minItems 1 + uniqueItems (26,29).
`sources[]` required source_id, organization, owner, revision, role (37); source_id `^SUP-` (40); role enum supplier/tier/recipient (44).
`files[]` required path, role, schema, sha256 (53); **path pattern `^[A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)*$` (56)** — POSIX-slash relative only: no drive letter, no backslash, no `..`. role enum 9 values (58-68): inventory, needs, requirements, design, verification, evidence, permissions, change_request, conformance. schema pattern `^zarc\.[a-z-]+/[0-9]+\.[0-9]+\.[0-9]+$` (70); sha256 `^[0-9a-f]{64}$` (71).

### needs.schema.json — `zarc.needs/1.0.0` (3), 711 B (smallest schema in estate)
Object: stakeholder needs. required ["schema","needs"] (6). needs[] required need_id, statement, owner (15); need_id `^NEED-` (18). Zero enums, zero nested optionals.

### inventory.schema.json — `zarc.inventory/1.0.0` (3), 2583 B
Object: versioned engineering inventory. required schema, inventory_id, revision, authority, items, facts (6). inventory_id `^INV-` (10); authority `^SUP-` (12). items[] required item_id, name, category, owner (18).
facts[] required 9 (32-42): fact_id, subject_id, attribute, value, value_type, authority, authority_kind, revision, sensitivity. Optional: unit (49), derived_from (53-57, `^FACT-` items), optional_status (60-64), note (65).
Enums: value_type number/integer/string/boolean (50); authority_kind source/derived (52); sensitivity public/contract/restricted (59). attribute pattern `^[a-z][a-z0-9_]*$` (47).
**optional_status is deliberately NOT enum-constrained — it uses vendor keys `"x-known-values": ["verified","not_applicable","unknown"]` (62) and `"x-note": "Unknown optional values are reported as warnings, not refused."` (63)** — the only place in the interface layer where warn-vs-refuse is declared inside a schema.

### requirements.schema.json — `zarc.requirements/1.0.0` (3), 1541 B
Object: requirement catalog with allocation links. required ["schema","requirements"] (6). requirements[] required 9 (15-25): requirement_id, statement, need_ids, owner, profile, configuration_id, clause_ids, design_ids, verification_ids. requirement_id `^REQ-` (28); configuration_id `^CFG-` (33).
**need_ids / clause_ids / design_ids / verification_ids are minItems 1 + uniqueItems plain string arrays with NO id-pattern enforcement (30,34,35,36)** — trace targets are untyped here, unlike design.schema.json:23 which does type its id arrays.

### design.schema.json — `zarc.design/1.0.0` (3), 1074 B
Object: design allocations. required ["schema","designs"] (6). designs[] required design_id, requirement_ids, component_id, interface_ids, description (15). design_id `^DES-` (18); requirement_ids minItems 1 (19).
**component_id `^CMP-[0-9]{3}$` (20) and interface_ids[] items `^INT-[0-9]{3}$` (23)** — fixed 3-digit numeric: schema-space ceiling of 999 components / 999 interfaces. **interface_ids has NO minItems (21-25)** — a design may declare zero interfaces and still validate.

### verification.schema.json — `zarc.verification/1.0.0` (3), 1566 B
Object: verification definitions and dependency declarations. required ["schema","verifications"] (6). verifications[] required 8 (15-24): verification_id, requirement_ids, method, status, applicability, depends_on, evidence_ids, configuration_id. verification_id `^VER-` (27).
Enums: method ["Test","Analysis","Inspection","Review","Demonstration"] (29) — Title-case, not SCREAMING; **status ["NOT RUN","PASS","FAIL","BLOCKED"] (30) — the pass-through value contains a literal SPACE**, unlike every other enum in the estate which uses underscore or SCREAMING; applicability ["KNOWN","UNKNOWN","NOT_APPLICABLE"] (31).
**depends_on[] item pattern `^[A-Z0-9-]+\.[a-z][a-z0-9_]*$` (34)** — a dotted `ID.attribute` dependency-reference grammar; the only machine-stated dependency-ref syntax in the interface layer. evidence_ids optional/uncapped (37).

### evidence.schema.json — `zarc.evidence/1.0.0` (3), 2774 B
Object: source evidence records. required ["schema","evidence"] (6). evidence[] required 11 (15-27): evidence_id, verification_ids, result_state, evidence_class, source_verdict, artifact_sha256, configuration_id, scope, validity, invalidated, producer.
**result_state enum 5 values (32): PASS, FAIL, SKIPPED, UNAVAILABLE, PARTIAL. evidence_class enum 6 values (33): SUPPLIER_RECORD, SYNTHETIC_HOST, SIL, HIL, PHYSICAL, INDEPENDENT.** artifact_sha256 `^[0-9a-f]{64}$` (35).
Nested, all `additionalProperties:false`: scope required configuration_id, requirement_ids (39); validity required declared_bound, invalidation_triggers (48), invalidation_triggers minItems 1 (54); invalidated boolean (60); producer required organization, tool, version (63).

### permissions.schema.json — `zarc.permissions/1.0.0` (3), 1744 B
Object: disclosure rules for synthetic views. required schema, default_visibility, roles, field_classification, audit (6).
**`default_visibility` is `{"const": "deny"}` (line 10)** — deny-by-default disclosure is schema-mandatory, not advisory; a permissions file that permits-by-default cannot validate.
roles[] required role, allowed_sensitivities (16); role pattern `^[a-z][a-z0-9-]*$` (19); allowed_sensitivities items enum public/contract/restricted, minItems 1, uniqueItems (20-25). field_classification[] required subject_id, attribute, sensitivity (33); subject_id `^ITM-` (36). audit required reason_codes, record_visibility (44); reason_codes minItems 1 (47).

### change-request.schema.json — `zarc.change-request/1.0.0` (3), 1394 B
Object: controlled engineering change declaration. required schema, change_id, from_revision, to_revision, authority, rationale, changes (6). change_id `^CR-` (10). changes[] minItems 1 (17).
changes[] required subject_id, attribute, from_value, from_unit, to_value, to_unit (20) — **both units are REQUIRED to be present even though they may be null**: from_value/to_value type union INCLUDES null (25,27); from_unit/to_unit `["string","null"]` (26,28). Value-removal and unitless quantities are first-class.

### conformance.schema.json — `zarc.conformance/1.0.0` (3), 2177 B
Object: machine-readable conformance declaration. required 13 (6-20): schema, declaration_id, level, product_revision, configuration_id, profiles, requirement_set, scope, disposition, evidence_ids, verdicts, deviations, limitations. declaration_id `^CD-` (24).
Enums: level ["C0","C1","C2","C3"] (25); disposition ["DECLARED","TESTED","INDEPENDENTLY_EVIDENCED","CERTIFIED"] (31). verdicts[] required claim, verdict, evidence_id (37); verdict enum ["PASS","FAIL","INCONCLUSIVE","MISSING"] (41). deviations[] required deviation_id, description, owner, approved (50); deviation_id `^DEV-` (53).
**limitations minItems 1 (60)** — every conformance declaration must state at least one limitation. profiles minItems 1 (28).

### case.schema.json — `zarc.case/1.0.0` (3), 3212 B
Object: H0 acceptance case manifest (title line 4). required schema, case_id, title, trace, workspace (6).
**`case_id` is a CLOSED enum ["H0-01","H0-02","H0-03","H0-04"] (line 10)** — exactly four acceptance cases are representable by schema, so the SRS cannot add an H0-05 without a version bump.
`trace[]` item pattern `^ZARC-[A-Z0-9-]+$` (12) with minItems 1 — the only place the bare `ZARC-` requirement-anchor prefix is typed.
Optional: expected_inventory (14); limits (15-23) with keys network / workspace_access / host, `additionalProperties:false` but **NO `required` array — "all three limit dimensions documented" is therefore unenforceable**; change_case (58); expected_affected, expected_unaffected, expected_unresolved, expected_invalidated_evidence, expected_preserved_evidence, expected_held_evidence (59-64) — all plain string arrays with no uniqueItems and no minItems.
`stimuli[]` required stimulus_id, description, mutation, expected (28); stimulus_id `^[a-z][a-z0-9-]*$` (31).
**`mutation` required op, path (35) with `op` enum ["corrupt_bytes","delete_pointer","set_pointer","append_pointer"] (38)** — the four tamper classes the acceptance harness can express; `value` is unconstrained `{}` (41).
`expected` required verdict (46); verdict enum ["PASS","FAIL"] (49); required_codes, required_warnings, forbidden_codes optional (50-52) — the code-level verdict vocabulary, referenced but not enumerated anywhere in `interfaces/`.
`permission_case` required permitted_role, denied_role, protected_field, forbidden_value (67); forbidden_value type union ["string","number","integer","boolean"] (73); denial_reason optional (74).

### exchange-package.schema.json — `zarc.exchange-package/1.0.0` (3), 6024 B (largest file in local-engineering)
Object: H0 exchange package manifest (title line 4). required 17 fields (6-24): schema, package_id, created_utc, generator, configuration_id, requirement_set, scope, source_manifest_sha256, schema_registry, artifacts, conformance, evidence, decisions, open_items, limitations, exit, integrity.
package_id `^PKG-` (28); created_utc `format: date-time` (29); generator required name, version (32); scope required profile, workspace_id, disclosure, source_authority (43) with workspace_id `^WS-` (47).
**`source_manifest_sha256` `^[0-9a-f]{64}$` (52)** — the package is digest-chained to the manifest it was built from. `schema_registry[]` required schema_id, sha256 (58), each sha256 pinned (62) — every schema in use is digest-sealed.
`artifacts[]` required artifact_id, path, role, media_type, sha256, bytes (71); artifact_id `^ART-[A-Z0-9_-]+$` (74) (note: underscore allowed, unlike the other prefixes); role enum 11 values (77-89): inventory, validation, traceability, impact, view, audit, source_evidence, change_request, conformance, schema, readme; **`media_type` enum ONLY ["application/json","text/markdown"] (91)**; bytes integer minimum 1 (93).
`conformance` required declaration_id, level, declaration_artifact (99); level enum C0-C3 (103); **`verdicts` items are bare `{"type":"object"}` (106) — completely unconstrained, whereas conformance.schema.json:33-45 pins claim/verdict/evidence_id. The same-named field is tighter in the standalone schema than inside the package.**
`evidence[]` required evidence_id, artifact_id, result_state, evidence_class, claimed (113); **`result_state` enum 8 values (118): PASS, FAIL, SKIPPED, UNAVAILABLE, PARTIAL, HELD, INVALIDATED, RETAINED — versus 5 at evidence.schema.json:32**; evidence_class enum 6 values (119), identical to evidence.schema.json:33; claimed boolean (120).
`decisions[]` required decision_id, scope, state, authority (129); decision_id `^DEC-` (132); state enum ["NOT_RECORDED","ACCEPTED","REJECTED","DEFERRED"] (134).
`open_items[]` required item_id, kind, reason (143); kind enum ["REQUIREMENT","VERIFICATION","EVIDENCE"] (147). limitations minItems 1 (152).
`exit` required native_workflow_preserved, source_modified, rollback, dependencies (155) — the non-disturbance promise of the supplier workflow is a required typed boolean pair plus two mandatory prose fields (158-161).
**`integrity` required digest_algorithm, canonicalisation (166); `digest_algorithm` const "sha256" (169); `canonicalisation` const "RFC8785-like sorted-key UTF-8 compact JSON" (170)** — the only encoding rule in the interface layer frozen as a schema literal.

### registry.json — 1260 B — NOT a JSON Schema
Has no `$schema`, no `$id`, no `properties`, no `required` (C19 -> 0 matches). Top-level keys, exactly 3: `schema` (2), `api_version` (3), `schemas` (4).
`"schema": "zarc.schema-registry/1.0.0"` (2) and `"api_version": "1.0.0"` (3) are two separate version statements for one document.
Lines 4-17 map 12 logical names to `{current, supported_major, file}`; every entry has `"current": "1.0.0"` and `"supported_major": [1]`. Keys in order: workspace, needs, inventory, requirements, design, verification, evidence, permissions, change-request, conformance, exchange-package, case.
**Coverage-manifest agrees the registry is incomplete: `in_schema_registry: false` for delivery.json, coverage-manifest.json and provider-protocol.json — and IFC-DEF-002 (P2) records that delivery.json therefore "cannot be resolved through SchemaRegistry and its version compatibility policy is unenforced."**

## C. coverage-manifest.json (41049 B on disk)

`$id`-equivalent: `"schema": "zarc.interface-coverage-manifest/1.0.0"` — it is NOT a JSON Schema (no `$schema`, no `properties`); it is a governance manifest. Top-level keys, exactly 12, in file order:
`schema, package, package_commit, purpose, status_definitions, consumption_mechanism, published_files, shared_record_types, studio_only_record_types, defects, declared_extensions, coverage_claim`.

- `"package": "zarc.interfaces/schemas"` (key 2)
- `"package_commit": "923972b09ee1bc4521e9ac8781caed6195a28d1b"` (key 3)
- `purpose` (verbatim): "Machine-readable coverage statement for the published interface package. Every file in the package carries exactly one status and every record type the two repositories genuinely share carries an entry. It is authored rather than derived from code, so a change to the package has to be recorded deliberately and a gate refuses an unrecorded change."

### Three-value status vocabulary (`status_definitions`, exactly 3 keys)
1. `authoritative-schema-consumed` — "ZARC-Studio loads the vendored file mechanically, verifies its integrity pin, and validates records or policy against it. The Studio gate refuses drift. This legacy status counts contract-level consumption; a record marked test-only does not count as a verified product workflow."
2. `ad-hoc-pending` — "The record type is exchanged between the two repositories but no definition is published, so each side restates the shape in hand-written assertions. Declared as a defect instead of counted as coverage."
3. `not-shared` — "A definition is published, but ZARC-Studio handles no record of that type today, so there is nothing there to consume. Not counted as coverage."

### `published_files` — 16 entries, and the per-entry key set
Keys per entry: `path, bytes, git_blob, sha256, kind, record_type, schema_id, record_summary, in_schema_registry, platform_validator, status, studio_handles_record, basis` (+ `studio_consumers`, `studio_execution_scope`, `studio_product_entrypoint`, `studio_product_evidence`, `self_digest` on some).
Counts by status (`python` over the file, see Counts): 12 × `not-shared`, 3 × `authoritative-schema-consumed`, 1 × `ad-hoc-pending`.
`kind` values: `record-schema` (13), `package-metadata` (2), `governance-manifest` (1).
**All 12 local-engineering schemas are `status: "not-shared"` with `studio_handles_record: false`** — the entire local-engineering family is published but unconsumed by Studio. workspace basis verbatim: "No Studio source file reads, writes or names this record type; the required property names of the schema appear nowhere in the Studio tree."
Authoritative-consumed trio: `engineering-exchange/delivery.json`, `coverage-manifest.json` itself, `local-engineering/registry.json`.
**`provider-protocol.json` is `kind: "package-metadata"`, `status: "ad-hoc-pending"`** — i.e. by the manifest's own definition the Studio↔ZARC bridge protocol has "no definition published" and "each side restates the shape in hand-written assertions", declared as a defect.

### MEASURED SELF-INCONSISTENCY (strong SRS finding)
The manifest's own `published_files` entry pins `"bytes": 34916` for `interfaces/schemas/coverage-manifest.json`, while the file on disk is **41049 bytes** (`wc -c`). The manifest therefore mis-states its own size by 6133 bytes. The entry also has `"git_blob": null, "sha256": null` and `self_digest: "not recorded here: a file cannot pin its own committed bytes; ZARC-Studio records the git blob and sha256 of this manifest in contracts/integrity.json"` — a self-acknowledged chicken-and-egg hole in the integrity chain.

### What it says about what it does NOT cover
- `shared_record_types`: `total_identified: 23`, `authoritative_schema_consumed: 1`, `ad_hoc_pending: 22`, `entries` length **22**. Every one of the 22 is `status: "ad-hoc-pending"` and each carries a `defect` reference plus `zarc_files` and `studio_files`. All 22 record types are named `zarc.<thing>/1` and all but one live under `src/engineering/simulation/` (the exception: `zarc.virtual-deployment-observation/1` -> `src/engineering/services/virtual_artifact_deployment.py`). Full list of the 22 record_type strings:
zarc.diagnostic-collection-evidence/1, zarc.diagnostic-identity/1, zarc.distributed-build-progress/1, zarc.distributed-topology-build/1, zarc.host-domain-observations/1, zarc.host-resource-evidence/1, zarc.host-resource-measurement/1, zarc.p01-demand/1, zarc.p01-grant-host-timing/1, zarc.p01-live-observation/1, zarc.p01-native-endpoint-observations/1, zarc.p01-retained-campaign-review/1, zarc.p01-sustained-demand/1, zarc.reference-host-campaign/1, zarc.reference-socket-campaign/1, zarc.reference-studio/1, zarc.runtime-memory-summary/1, zarc.studio-native-soak/1, zarc.studio-native-vehicle-project/1, zarc.studio-p01-demo/1, zarc.studio-portable-topology/1, zarc.virtual-deployment-observation/1.
- `studio_only_record_types`: 7 entries, all `not-shared`, each "Emitted by ZARC-Studio only; no ZARC source references it, so it is not a shared contract and is outside this package." Record types: zarc.host-processor-observations/1 (studio/runtime-observation.mjs), zarc.p01-soak-progress/1 (desktop/ipc.mjs), zarc.studio-collaboration-backup/1 (cli/collaboration.mjs), zarc.studio-collaboration-export/1 (services/collaboration.mjs), zarc.studio-collaboration-outbox/1 (collaboration/client.mjs), zarc.studio-project-evidence/1 (ui/runtime-client.mjs), zarc.studio-reference-performance/1 (tools/reference-performance.mjs).
- `defects`: 6 entries, ids `IFC-DEF-001`.., each with `severity` (P2 seen) and a `record_type`.
- `declared_extensions`: 1 entry — `IFC-EXT-001`, `keywords: ["exclusiveMinimum","exclusiveMaximum"]`, reason: "Both exclusive numeric bounds are now implemented by the platform subset. Retain the declaration for compatibility with the current pinned Studio package until coordinated refresh and verification." **This means ZARC's schemas use a JSON-Schema keyword outside the "platform subset", and that exception is formally declared.**
- `consumption_mechanism` (4 keys) names the cross-repo machinery: `vendor_directory: "contracts/zarc-interfaces"`, `integrity_pin: "contracts/integrity.json"`, `validator: "contracts/schema-subset.mjs mirrors the keyword subset and the semantics of src/engineering/local_exchange/json_schema.py so both repositories apply one dialect."`, `refresh: "Use package_commit as the immutable non-manifest schema basis. Copy all package files from an exact published ZARC revision whose non-manifest blob pins match that basis. Record the actual published revision and manifest digest separately from the schema basis in Studio integrity pins. Verify offline against both the manifest and the pins; no Studio network fetch is required. ..."`
- `coverage_claim`: `published_schemas_consumed_by_studio: 1`, `published_schemas_checked_by_studio_tests: 1`, `published_schemas_confirmed_in_studio_product: 1`, `published_files_in_package: 16`, `shared_record_types_unified: "1 of 23"`. Statement verbatim: "One shared record schema is exercised by Studio contract tests and the read-only CLI structural preview of actual synthetic ZARC producer deliveries. The product count covers only this scoped preview; source authentication, semantics and recipient acceptance are not established. The 22 ad-hoc shared record types remain defects."

### coverage-manifest defects (6) and their exact subject
`defects` has 6 entries with keys `id, severity, record_type, description`. Order in file: IFC-DEF-001 (P2, synthetic.one-to-many-delivery), IFC-DEF-002 (P2, same), IFC-DEF-003 (**P1**, "shared record types listed under shared_record_types.entries"), IFC-DEF-005 (P2), IFC-DEF-004 (P3, "local delivery inventory"), IFC-DEF-006 (P3, studio-provider-bridge-protocol). **The ids are not in ascending order and IFC-DEF-006 is the only defect on the Studio bridge.**
Quoted, quotable defects:
- IFC-DEF-002 verbatim: "delivery.json declares no $id and is absent from local-engineering/registry.json, so it cannot be resolved through SchemaRegistry and its version compatibility policy is unenforced. It is the only published record the two repositories share and the only one outside the registry."
- IFC-DEF-003 verbatim (P1): "Record types that both repositories emit and admit carry no published definition, so each side restates the shape independently. ZARC-Studio hand-written assertions in core/contracts.mjs, runtime/bridge.mjs, studio/runtime-observation.mjs, lab/project.mjs, lab/measurement.mjs, desktop/ipc.mjs and desktop/development.mjs have no schema to consume."
- IFC-DEF-004 verbatim (P3): "ZARC-Studio core/contracts.mjs validates a record it calls a delivery inventory (connection_deliveries, hop_deliveries, records_sha256, records) that is not the published synthetic.one-to-many-delivery record. The two share a name and no fields." — **two different records named "delivery" with zero common fields.**
- IFC-DEF-006 verbatim opening: "Measured 2026-12-18 at ZARC-Studio main 80f7603705200dae1499c56911008b54a870ee57; the earlier premise is refuted and the finding is narrowed. The file is vendored at contracts/zarc-interfaces/studio-bridge/provider-protocol.json (388 bytes, git blob b7ffdef9ffa9dd6f2eb17f9883f0ce369d7bffc3, sha256 b0f5a60e31afc0f4907e36a5f32ec712c1ab4b6884396a8f3b3fff00a7db261e) and pinned in contracts/integrity.j..."
- `refresh` text verbatim, self-contradicting basis: "package_commit 923972b09ee1bc4521e9ac8781caed6195a28d1b is the last published basis and does NOT contain the strengthened interfaces/schemas/engineering-exchange/delivery.json recorded above (git rev-parse 923972b0...:interfaces/schemas/engineering-exchange/delivery.json yields d7fc54c0f0013a63def86912b30d84865991aadb, not e6876a652e92ff645422fe2dd63818316463c881)." Plus: "until ZARC-Studio re-vendors delivery.json and this manifest and refreshes contracts/integrity.json, tests/test_e01_contract_parity.py reports byte drift against any local sibling ZARC-Studio checkout, and the Studio package gate refuses both pins at its pinned revision."
- IFC-DEF-005 pin trail (delivery.json was strengthened 2026-12-18): new git blob `e6876a652e92ff645422fe2dd63818316463c881`, sha256 `90aa73d5ae06be718745ca746b3a97a5f8d4b1c7eeb4eb450090cea9494a7ccc`, 11498 bytes; Studio still holds previous 6547-byte revision blob `d7fc54c0f0013a63def86912b30d84865991aadb`. **The vendored Studio copy is 4951 bytes stale relative to the published one.**

## D. studio-bridge/provider-protocol.json — the ZARC↔Studio contract (388 bytes, complete)

The whole file is 11 lines. Full verbatim key set — exactly 6 top-level keys, no nesting beyond one level:
- `schema`: `"zarc.studio-provider-bridge-protocol/1"` (line 2)
- `protocol_version`: `"1.0.0"` (line 3)
- `protocol_supported`: `{ "minimum": "1.0.0", "maximum": "1.0.0" }` (lines 4-7)
- `compatibility`: `"exact_major_within_supported_range"` (line 8)
- `scope`: `"Local Studio runtime bridge provider discovery and session requests. Not a transport, security or product acceptance claim."` (line 9)
- `acceptance`: `"NOT RUN"` (line 10)

**Answer to the requested detail, stated as negatives (all measured, section "Counts"):**
- METHODS: none. `grep -in "method\|request\|response\|endpoint\|port\|url\|message" provider-protocol.json` -> 0 matches. There is no method list, no request shape, no response shape.
- AUTH/IDENTITY: none. `grep -in "auth\|token\|identit\|principal\|credential\|role\|permission" provider-protocol.json` -> 0 matches.
- ERROR SHAPE: none. `grep -in "error\|fault\|code\|failure\|reject" provider-protocol.json` -> 0 matches.
- SCHEMA MACHINERY: none. `grep -in "\"\$id\"\|properties\|required\|additionalProperties\|enum\|oneOf\|\"type\"" provider-protocol.json` -> 0 matches. It is not a JSON Schema and validates nothing.
- The only normative statement it makes is a version-range identity handshake plus a self-drawn boundary: it explicitly disclaims transport, security and product acceptance (line 9) and records `acceptance: NOT RUN` (line 10).
- Coverage-manifest agrees: this file's status is `ad-hoc-pending`, i.e. "no definition is published, so each side restates the shape in hand-written assertions", and its `basis`/defect IFC-DEF-006 tracks it at P3.
- CONSEQUENCE for the SRS: the ZARC↔Studio bridge contract today consists of a 6-key version handshake; the operative message shapes live in code on both sides and are not in `interfaces/`. Locate them before writing normative bridge requirements (see F/G for the code sites).

### D2. The ACTUAL bridge contract is in Python, not in the schema (schema-enforced-but-undocumented side of the split)
`src/engineering/local_exchange/studio_protocol.py` (155 lines) is "the single ZARC-side definition of the advertised version, the supported range and the compatibility rule" (docstring lines 1-14). It enforces rules that provider-protocol.json cannot state:
- `ADVERTISEMENT_PATH` = `interfaces/schemas/studio-bridge/provider-protocol.json` (lines 23-24) — code binds to the published file path.
- **`MAX_BYTES = 4096` (line 25)** — hard size cap on the advertisement; the file is 388 B, so headroom is 3708 B. `len(raw) > MAX_BYTES` -> refuse (68-69).
- **`FIELDS` is an exact 6-tuple `("schema","protocol_version","protocol_supported","compatibility","scope","acceptance")` (lines 29-30) and `set(document) != set(FIELDS)` refuses (83-87), reporting both `missing` and `unknown` names.** This is the code-side equivalent of `additionalProperties:false` + `required` for a file that has neither keyword.
- `RANGE_FIELDS = ("minimum","maximum")` exactly (line 31); `protocol_supported` must state exactly those two (97-98).
- `STATES = ("compatible","incompatible","absent","invalid")` (line 32) — the four-value negotiation outcome enum exists ONLY in Python.
- Strict semver: `SEMVER = re.compile(r"\A(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\Z")` (line 28) — leading zeros rejected.
- Pinned string equality checks: `schema` must equal `SCHEMA` (88-89); `compatibility` must equal `RULE = "exact_major_within_supported_range"` (90-91); **`acceptance` must literally equal `"NOT RUN"` (92-93) — the code REFUSES an advertisement that claims acceptance.**
- `scope` bounded: `1 <= len(scope) <= 400` (94-95).
- Range coherence rules: `minimum > maximum` -> refuse (101-102); **`minimum[0] != maximum[0]` -> refuse with "supported range spans two major versions but requires an exact major match" (103-104)**; `protocol_version` must lie inside its own range (106-107).
- **Duplicate JSON keys are collected and refused: `_pairwise()` object_pairs_hook (39-52) then `if repeated: _refuse("repeats the field " + repeated[0])` (79-80)** — a rule JSON Schema cannot express.
- Encoding rule: `raw.decode("utf-8")` with explicit refusal `"document is not valid UTF-8"` (70-73). Read-only "a damaged one is never repaired" (line 62).
- `advertise()` (111-115) returns the DISCOVERY PAYLOAD, exactly two fields: `{"protocol_version": ..., "protocol_supported": {...}}`. **This is the entire published request/response surface of the bridge.**
- `negotiate()` (118-154) returns `{"state","version","reason"}`; `version is None` -> state `absent` with reason "counterpart advertised no protocol version" (138-140); non-semver -> `invalid` with `"version": None` (141-143); major mismatch -> `incompatible` (145-148); out-of-range -> `incompatible` (149-152); else `compatible` / "exact major match inside the supported range" (153-154). Docstring: "Every outcome is explicit. ... neither is folded into an assumed compatible default, and neither is reported as the other." (122-125).
- The error shape for this module is `ValueError("provider-bridge protocol advertisement " + message)` (`_refuse`, 35-36) — a message-prefix convention, not a structured error object.
- Audit origin recorded in the docstring: Studio "previously stamped a protocol version the checkout never stated, so a mismatch could not be observed (**audit CROSS-REV-000001**)" (lines 4-6).
- Consumers of the same file, measured: `tests/test_e01_contract_parity.py:66`, `tests/test_e04_project_identity.py:42,330`, `tests/test_interfaces_coverage_integrity.py:31`, `tests/local_exchange/test_studio_protocol.py:15`, `docs/governance/prog-e/e01-contract-authority.md:54`, `docs/governance/prog-e/e04-project-identity.md:69`, `docs/governance/zero-legacy-migration-inventory.json:229`.
- `e04-project-identity.md:69` states the honest status: "implemented (version only; **no identity echo**)", with H4 gap "extend the handshake to carry the project identity echo, not only the protocol version (PENDING: merged B09 #1354)".

### D-CORRECTION (re-measured; supersedes the bullet list in D)
The D bullets claiming "0 matches for method|request|response|endpoint|port|url|message" were imprecise. Exact re-measurement of `interfaces/schemas/studio-bridge/provider-protocol.json` with `grep -inE "<term>" provider-protocol.json` (counts are LINES, `-i`):
- 0 lines for: `method`, `response`, `endpoint`, `url`, `message`, `auth`, `token`, `identity`, `principal`, `credential`, `role`, `permission`, `error`, `fault`, `code`, `reject`, `properties`, `required`, `additionalProperties`, `enum`, `oneOf`, `$id`, `"type"`.
- `request` -> 1 line, but ONLY inside prose: line 9 `"scope": "... provider discovery and session requests. ..."` There is NO request field, key or shape.
- `port` -> 3 lines, all substring artifacts of other identifiers: line 4 `protocol_supported`, line 8 `exact_major_within_supported_range`, line 9 `transport`. There is NO port field.
Conclusion unchanged and now precise: provider-protocol.json declares no method inventory, no request/response shape, no endpoint, no error shape and no auth or identity field. Its entire normative content is the 6 keys listed in D. It is an advertisement, not a protocol definition; the definition lives in `studio_protocol.py` (D2).
Registry cross-check re-run: `grep -ci "studio" ../local-engineering/registry.json` -> 0; `grep -ci "delivery"` -> 0; `grep -c "supported_major"` -> 12; `grep -c '$id|properties|required'` -> 0 (prints "No matches found"). Confirms section B and IFC-DEF-002.
`grep -c '"\$id"' *.schema.json` -> 1 for each of the 12 local-engineering schemas, so exactly 12 published `$id` values exist. Structural keyword counts per file, from `grep -c 'additionalProperties": false' / grep -c '"required"' / grep -c '"enum"'`:
```
case              ap_false=6  required_blocks=5  enums=3
change-request    ap_false=2  required_blocks=2  enums=0
conformance       ap_false=3  required_blocks=3  enums=3
design            ap_false=2  required_blocks=2  enums=0
evidence          ap_false=5  required_blocks=5  enums=2
exchange-package  ap_false=11 required_blocks=11 enums=7
inventory         ap_false=3  required_blocks=3  enums=3
needs             ap_false=2  required_blocks=2  enums=0
permissions       ap_false=4  required_blocks=4  enums=2
requirements      ap_false=2  required_blocks=2  enums=0
verification      ap_false=2  required_blocks=2  enums=3
workspace         ap_false=3  required_blocks=3  enums=2
```
Total enums across local-engineering = 25. **4 of 12 schemas (change-request, design, needs, requirements) contain ZERO enum constraints** — including `requirements`, the family the master register is built on. 4 of 12 (change-request, design, needs, requirements) contain exactly 2 `additionalProperties: false` blocks (root + one nested item), i.e. they are one-level-tight and nothing deeper.

## E. engineering-exchange/delivery.json — 11498 B, 443 lines (the ONE cross-repo-consumed record schema)

- Has `"$schema": "https://json-schema.org/draft/2020-12/schema"` (line 2) but **NO `$id`** — confirmed by coverage-manifest IFC-DEF-002 and by `grep -n '"\$id"' delivery.json` -> 0 matches. Version lives only in `"schema": {"const": "synthetic.one-to-many-delivery/1"}` (lines 12-14).
- Root: `"type":"object"`, `"additionalProperties": false` (line 5), required = exactly 3: `schema, required_capabilities, record_envelope` (6-10).
- **`required_capabilities` is a `const` ARRAY, not an enum (15-21): `["declared-limit-check","sha256-pin","scoped-synthetic-observation"]`** — every consumer must hard-code these three capability names; JSON Schema `const` on an array is order-sensitive.
- Root `record_envelope` is a `$ref` to `#/$defs/recipient_envelope` (22-24). `$defs` has exactly 4 definitions: `observation` (27), `observation_envelope` (214), `check` (231), `recipient` (347), `recipient_envelope` (425) — 5 keys total.
- `recipient_envelope` / `observation_envelope` are the envelope pair: both `additionalProperties:false`, both required `["record","record_sha256"]` (217-220, 428-431), `record_sha256` pattern `^[a-f0-9]{64}$` (227, 438). **Every record is self-digested inside its envelope** — a two-level digest chain (recipient envelope seals the recipient; observation envelope seals each observation).
- `recipient` (347-424) required 15 fields (350-365): recipient_id, configuration_id, profile_sha256, source_manifest_sha256, profiles_file_sha256, change_case_sha256, engine_version, baseline_revision, active_revision, checks, recipient_decision, acceptance, conformance, limitation.
  - 4 separate sha256 pins (375-390) — profile, source manifest, profiles FILE, and change case.
  - **`engine_version` pattern `^[0-9]{1,5}\.[0-9]{1,5}\.[0-9]{1,5}$` (393)** — the engine version is contract-bound to semver, max 99999 per part.
  - id-ish fields use a DIFFERENT alphabet than local-engineering: `^[A-Za-z0-9_-]{1,80}$` (369,373,397,401) — 80-char cap, lowercase allowed, no `SUP-`/`ITM-` prefix requirement. Cross-family identity grammar is not unified.
  - `checks` is `minItems: 2, maxItems: 2` (403-410) — exactly two checks, no more, no fewer.
  - **Four frozen `const` disclaimers (411-422): `recipient_decision: "NOT_RECORDED"`, `acceptance: "NOT RUN"`, `conformance: "C0"`, `limitation: "Synthetic declaration checks only; no physical, SIL, HIL or independent acceptance evidence."`** A conformant delivery record CANNOT claim a decision, acceptance, or conformance above C0. This is the strongest honest-state guarantee in the interface layer.
- `observation` (27-213) required 13 fields (30-44): check_id, configuration_id, configuration_sha256, dependency, dependency_sha256, fact_id, revision, observed, unit, limit, comparison, result, evidence_class.
  - Enums: `check_id` ["CHECK-CHARGE","CHECK-EFFICIENCY"] (47-50); `dependency` is a **closed enum of exactly two fully-qualified attribute paths** `["ITM-BAT-001.max_charge_current","ITM-INV-001.peak_efficiency"]` (61-64); `unit` ["A","ratio"] (92-95); `comparison` ["min","max"] (102-105); `result` ["PASS","FAIL","UNRESOLVED"] (108-112).
  - `evidence_class` is `{"const": "SYNTHETIC_HOST"}` (115) — a delivery observation can only ever be synthetic; the 6-value evidence_class enum of evidence.schema.json:33 collapses to 1 here.
  - `limit` `type:number, exclusiveMinimum:0` (98-99); `observed` `["number","null"]` (86-89); `fact_id` `anyOf [pattern string, null]` (71-79).
  - `configuration_id` pattern `^[A-Za-z0-9_-]{1,80}$` (54) — again diverges from `^CFG-[A-Z0-9-]+$` in workspace.schema.json:24.
  - **Two `allOf`/`oneOf` conditional blocks carry the real typing rules, each with a normative `description`:**
    1. lines 118-155, description verbatim: "Each check identifier is one declaration check against one recipient limit; the pairings are the CHECKS table that src/engineering/local_exchange/one_to_many.py emits and src/engineering/tooling/studio/exchange_recipient_verifier.py refuses anything else against." `oneOf` pins the tuple (check_id, comparison, dependency, unit) to exactly CHECK-CHARGE/max/ITM-BAT-001.max_charge_current/A or CHECK-EFFICIENCY/min/ITM-INV-001.peak_efficiency/ratio.
    2. lines 156-211, description verbatim: "An observation either resolved to a positive measured value against a declared limit or it resolved to nothing; the ZARC recipient verifier refuses every other combination. The value against the limit still needs the digest-and-arithmetic rules this dialect cannot state." `oneOf` = {observed:null AND result UNRESOLVED} OR {fact_id string, observed number exclusiveMinimum 0, result PASS|FAIL, unit const A} OR {fact_id string, observed number exclusiveMinimum 0 AND **maximum: 1**, result PASS|FAIL, unit const ratio}. **So ratio values are range-typed 0<x<=1 and amperes are unbounded-positive — the only unit-aware numeric typing in the estate.**
  - `check` (231-346) required 8 (235-242): check_id, action, baseline, observation, active_fact_id, active_revision, matches_full_reference. `action` enum ["REEXECUTE","RETAIN_SYNTHETIC_OBSERVATION"] (251-254). `baseline` and `observation` are both `observation_envelope` (257,260). `matches_full_reference` boolean (278). Its `allOf/oneOf` (281-345) description verbatim: "A check element seals exactly the two observations of its own kind; the ZARC recipient verifier compares row check_id against both envelopes and refuses anything else, which is what kept a delivery from carrying a CHECK-CHARGE row that sealed an efficiency observation." Enforced by nested `const` on `baseline.record.check_id` and `observation.record.check_id` (287-311).
- delivery.json is the ONLY schema in the estate using `$defs`, `$ref`, `allOf`, `oneOf`, `anyOf`, `exclusiveMinimum`, `maxItems`. `coverage-manifest.json` `declared_extensions` = `["exclusiveMinimum","exclusiveMaximum"]` are keywords outside the "platform subset" (IFC-EXT-001).

### Studio-side facts recorded for delivery.json (from coverage-manifest entry)
`studio_product_entrypoint.command`: `"node cli/main.mjs delivery preview FILE FILE_SHA256 SOURCE_SHA256"` — **a 3-positional-argument CLI contract where two of the three arguments are sha256 digests**; `scope: "SYNTHETIC STRUCTURAL PREVIEW ONLY"`; `acceptance: "NOT RUN"`. `studio_product_evidence`: studio_head `c53adda43870c8309ecdd1459e2dee9a3d89fb9e`, zarc_source `353d903663424fcceaa754cdfd54f242d41afa13`, workflow_run `49403382540`, artifact_id `16816890415`, recipients `3`, structural_validation `"PASS"`, semantic_verification `"NOT RUN"`, acceptance `"NOT RUN"`.

## F. Documented-but-unenforced vs enforced-but-undocumented

### The validator that actually enforces anything
`src/engineering/local_exchange/json_schema.py` docstring lines 1-6: "A small, strict JSON Schema validator for the H0 contract surface. Only the keywords used by interfaces/schemas/local-engineering are accepted. Unknown keywords fail validation of the schema itself, which prevents silent typos in contracts. This keeps the prototype dependency-free and offline."
- `_ALLOWED` (lines 22-57) is an explicit set of exactly 34 keywords: $schema, $id, $ref, $defs, definitions, title, description, type, required, properties, additionalProperties, items, enum, const, pattern, minLength, maxLength, minimum, maximum, exclusiveMinimum, exclusiveMaximum, minItems, maxItems, uniqueItems, oneOf, anyOf, allOf, format, default, examples, deprecated, x-known-values, x-note, x-scope. Anything else raises `SchemaDefinitionError(ValueError)` (lines 18-20).
- `x-scope` is whitelisted by the validator but used by ZERO published schemas: `grep -rn "x-scope" interfaces src` yields 1 match, `json_schema.py:56` only. A reserved, unimplemented contract annotation.
- `format` support covers only `date` and `date-time`, implemented as `date.fromisoformat` and `datetime.fromisoformat(value.replace("Z","+00:00"))` in `_format_ok` (129-135). So the `"format": "date-time"` at workspace.schema.json:27 and exchange-package.schema.json:29 is enforced with ISO-8601-into-Python semantics, not full RFC 3339.
- **`pattern` uses `re.search`, not fullmatch (line 178)**: `re.search(schema["pattern"], value) is None`. Every published pattern therefore relies on its own anchors, and because Python `$` also matches before a trailing newline, a value like `"WS-A"` plus a trailing newline satisfies `^WS-[A-Z0-9-]+$`. No pattern in the interface layer uses the `\A`/`\Z` anchors. The SRS must fix this wording.
- `oneOf` is strict-exactly-one (236-239): "expected exactly one oneOf branch, {len(passing)} matched".
- `const`/`enum` comparisons run through `canonical_bytes` (`src/engineering/local_exchange/serialization.py:21-33`): `json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False)` then `.encode("utf-8")`, raising `CanonicalError` on failure. This is the concrete implementation of the frozen const "RFC8785-like sorted-key UTF-8 compact JSON" at exchange-package.schema.json:170. `ensure_ascii=False` keeps non-ASCII; `allow_nan=False` makes NaN and Infinity unrepresentable as a canonical contract value.
- `src/engineering/local_exchange/registry.py`: `SchemaRegistry.__init__` (32-40) defaults root to `<checkout>/interfaces/schemas/local-engineering`, requires `registry.json`, and raises `SCHEMA_REGISTRY_MISSING` / `SCHEMA_REGISTRY_INVALID` unless `registry["schema"] == "zarc.schema-registry/1.0.0"`. `resolve()` (42-60) requires a `/`, `rsplit("/", 1)`, strips only a leading `zarc.`, then raises `SCHEMA_UNKNOWN` or `SCHEMA_INCOMPATIBLE` ("has unsupported major version {major}; supported major(s): {supported_major}"). Because registry.json lists only the 12 local-engineering names, resolving `synthetic.one-to-many-delivery/1` structurally cannot work - exactly what IFC-DEF-002 states. Registry users: `archive_retrieval.py:99,124`, `cases.py:13,63-64`, `model.py:12,105-115`, `package.py:11,142`.

### DOCUMENTED BUT NOT SCHEMA-ENFORCED (each side proven)
1. All 28 architecture interfaces. `docs/architecture/interfaces.csv` = 28 rows x 16 columns (`Interface_ID, Name, Provider, Consumer, Purpose, Data_Content, Protocol_Binding, Interaction_Pattern, Timing, Error_Behaviour, Security, Compatibility, Availability, Verification, Requirements, ICD_Ref`), with 0 empty cells in Protocol_Binding, Data_Content, Error_Behaviour, Security and Compatibility. `design.schema.json:23` (`^INT-[0-9]{3}$`) is the ONLY place under `interfaces/` where the string INT- appears; no schema validates an interface record protocol, timing, error behaviour or security.
2. All 28 ICDs exist only as plans. `docs/architecture/08-interfaces.md:39-68` lists ICD-001..ICD-028, Status column = `Planned` on all 28 rows, and line 37 says "Each ICD will be a controlled document at detailed design. The architecture fixes its scope and owner now." `find . -iname "*icd*"` -> 0 files named for any ICD. The wire-level contract of every interface is therefore unspecified by construction, while 08-interfaces.md:23 states "The CSV is the authoritative interface summary; ICDs elaborate it."
3. 08-interfaces.md:3 states "Status: draft. Machine-readable inventory: `interfaces.csv` (28 interfaces)." Verified 28. `interfaces/schemas/` publishes 16 files for 13 record types: a 28-to-13 documentation-to-schema ratio.
4. `docs/architecture/09-network.md:15-24` names 8 binding profiles (CAN/CAN FD; CAN XL/FlexRay as declared variant of INT-025; Ethernet service middleware INT-026; 10BASE-T1S variant; PCIe/mailbox on INT-003; UART companion on INT-003; Host link INT-015; LIN variant) each with requirement anchors. 09-network.md:26 verbatim: "SOME/IP, DDS and MQTT are candidate Ethernet bindings; their editions, feature sets and service-ID authority are not yet pinned (CR-004). The schema language and encoding are likewise unpinned (CR-003). No binding may claim interoperability closure until the selections are recorded." 0 schema files for any of them.
5. 09-network.md:52-57 "Explicit gaps" verbatim: "Exact frame layouts and signal tables are ICD work (ICD-025/026). No bus timing measurement has been executed; timing budgets are allocations, not results. Middleware edition pinning is a profile decision and remains open (CR-004); the schema language and encoding remain open (CR-003)."
6. 507 record-type identifiers used by code have no published definition. Measured: 535 distinct quoted `zarc.<name>/<version>` literals in `src/**/*.py`; 44 distinct `zarc.*` literals under `interfaces/**`; intersection 28; code-only 507. coverage-manifest admits only 22 of them as `ad-hoc-pending` defects, so roughly 485 are neither published nor declared as gaps.
7. The manifest denominator `total_identified: 23` understates the measured code contract surface (535 identifiers) by about 23 times.
8. Interface rules in 08-interfaces.md:25-33 are prose only, unenforced by any file: rule 3 "Error behaviour is mandatory. Undefined is not an acceptable error behaviour for a selected interface."; rule 4 "Major-incompatible behaviour must refuse, not translate implicitly."; rule 6 "Timing ... may not promise a number the SRS does not fix." No schema field named error_behaviour, timing, or security exists in `interfaces/`.

### SCHEMA-ENFORCED BUT UNDOCUMENTED (proven)
1. 16 identifiers exist under `interfaces/` but in no `src/**/*.py` literal: `zarc.interface-coverage-manifest/1.0.0` plus all 7 `studio_only_record_types` names (`zarc.host-processor-observations/1`, `zarc.p01-soak-progress/1`, `zarc.studio-collaboration-backup/1`, `zarc.studio-collaboration-export/1`, `zarc.studio-collaboration-outbox/1`, `zarc.studio-project-evidence/1`, `zarc.studio-reference-performance/1`) and the remaining published record ids matched only via dynamic composition. The Studio-only 7 are asserted in coverage-manifest with a `note` and a `studio_files` path but have no ZARC-side artifact at all.
2. The bridge protocol rules are documented nowhere in `interfaces/` yet fully enforced in `studio_protocol.py`: 4096-byte cap, duplicate-key refusal, exact 6-field set, UTF-8 mandate, range coherence, strict semver, and the refusal of any `acceptance` value other than NOT RUN (see D2).
3. `src/engineering/simulation/transport_contracts.py` is a whole interface-contract surface with no architecture document and no schema file (see G2).
4. `src/engineering/simulation/communication_dds.py:16` declares `PROFILE_SCHEMA = "zarc.dds-binding-profile/1"` with a 10-field `PROFILE_FIELDS` frozenset (33-37) and `validate_profile_declaration()` (48-60+) that refuses on field-set mismatch, wrong binding, wrong SDK, wrong domain or unadmitted profile. No `zarc.dds-binding-profile` file exists under `interfaces/` (`grep -rn "dds-binding-profile" interfaces` -> 0 matches) even though INT-026 names DDS as a binding.
5. `docs/architecture/` has no file matching the names the survey scope suggested: `12-technology.md` and `13-host-interfaces.md` DO NOT EXIST. Actual `12-`/`13-` files are `12-safety.md` and `13-security.md`; technology evaluation lives in `16-technology-evaluation.md`. No `*host-interfaces*` file exists. `ls docs/architecture` -> 44 entries. Any SRS citation of ARC-012 as technology or ARC-013 as host interfaces would be false.
6. Negative results that must appear in the SRS as absences:
   - `grep -rIn "zarc://" . --include=*.py --include=*.json --include=*.md` -> 0 matches. No custom URI scheme exists anywhere in ZARC.
   - `grep -rI "file://" src interfaces docs tests --include=*.py --include=*.json` -> 0 matches; only 1 file repo-wide contains the literal `file://` (`grep -rIl` count = 1 file, and it is not under `interfaces/`).
   - `grep -rI "mime"` and `grep -rI "content-type"` over src/interfaces/docs/tests -> 0 files each. The only media typing in the estate is the 2-value `media_type` enum at exchange-package.schema.json:91.
   - `grep -rn "ODD" src tools interfaces docs` -> matches only 2 prose lines inside `docs/design/engineering-services/need-review-candidate.json:1171-1172`, and both use ODD in the operational-design-domain sense inside rationale text. There is no ODD interface, module, schema or type. Note `tools/` does not exist in this repo: `ls C:/workspace/ZARC` -> AUTHORS.md, CHANGELOG.md, CODEOWNERS, CODE_OF_CONDUCT.md, CONTRIBUTING.md, GOVERNANCE.md, LICENSE, LICENSE-MIT, LICENSES, LICENSING.md, NOTICE, README.md, REUSE.toml, SECURITY.md, SUPPORT.md, docker, docs, interfaces, pyproject.toml, simulation, src, tests, website.
   - `grep -rIn -i "quarantine" src interfaces` -> 7 files, all `src/engineering/integration/oaif_candidate/*` (`__init__.py:2` "Quarantined OAIF 2.0.0 candidate consumer path (additive, not authoritative)", `contract.py:2`, `pin.py:2`) plus `src/engineering/integration/oaif_consumer/contracts.py:69`. Quarantine here is a code-path isolation regime, NOT a message or artifact quarantine in an interface schema.

## G. Transport, shape, naming and encoding facts

### G1. Loopback-only, ephemeral-port convention (measured)
- `grep -rIo "127.0.0.1" src --include=*.py | wc -l` -> 54 occurrences across 23 files (`grep -rIc "127.0.0.1" src --include=*.py | grep -v ":0" | wc -l` -> 23).
- Ephemeral port binding is the convention: `grep -rIo "('127.0.0.1', 0)|(\"127.0.0.1\", 0)|127.0.0.1:0" src --include=*.py | wc -l` -> 8 sites, e.g. `communication_coap.py:150` `peer.bind(('127.0.0.1', 0))`, `communication_ipc.py:101` `server.add_insecure_port('127.0.0.1:0')`, `diagnostic_doip.py:221`.
- Exactly ONE literal non-zero port default exists in `src`: `src/engineering/simulation/native_networks.py:137` `def observe_carla(port=2000)`. Everything else derives the port at runtime and prints it, e.g. `communication_capture.py:93` prints `f'http://127.0.0.1:{server.server_port}'`, `communication_console.py:136` prints `f"{'ws' if args.websocket else 'http'}://127.0.0.1:{port}"`.
- Servers assert they are addressed as loopback: `communication_capture.py:72`, `communication_console.py:75`, `communication_rest.py:44` each compare `self.headers.get_all('Host') != [f'127.0.0.1:{self.server.server_port}']` — a Host-header pinning rule that appears in code but in no schema.
- Schemes actually emitted: `http://`, `ws://`, `file://`-free. `zarc://` -> 0 matches repo-wide.
- DDS is loopback-forced by literal XML (`communication_dds.py:10-14`): `<NetworkInterface address="127.0.0.1" multicast="false"/>`, `<AllowMulticast>false</AllowMulticast>`, `<Discovery><Peers><Peer Address="127.0.0.1"/></Peers></Discovery>`.

### G2. transport_contracts.py — the richest undocumented interface contract
- `Contract` frozen dataclass (lines 12-21): fields `id, version, ordering, delivery, max_logical_bytes, backpressure, failure_mapping, operations, scope` with default `scope = 'SELECTED_LOCAL_HOST_FIXTURE'`.
- 9 transports with PINNED editions, from `protocol_runtime.py:19-29` `PROVIDERS`: unix-stream -> `zarc-fixture/1` (param `path`); grpc -> `grpcio-1.80.0` (`port`); mqtt -> `mqtt-3.1.1+paho-2.1.0` (`port`,`namespace`); dds -> `cyclonedds-11.0.1` (`domain`,`namespace`); ros2 -> `jazzy` (`domain`,`service`); zenoh -> `eclipse-zenoh-1.6.2` (`port`,`key`); quic -> `aioquic-1.3.0` (`port`,`certificate`); http -> `zarc-rest-fixture/1` (`port`); websocket -> `websockets-16.0` (`port`).
- `OPERATIONS` frozenset of exactly 10: register, unregister, discover, call, subscribe, publish, poll, unsubscribe, advance, reset (`protocol_runtime.py:30-31`).
- `DETAILS` (transport_contracts.py:32-43) gives each transport a triple of ordering / delivery / sizing-backpressure tokens; e.g. dds -> `TOKEN_CORRELATION`, `RELIABLE_BOUNDED_HISTORY_NOT_EXACTLY_ONCE`, `KEEP_LAST_8_RESOURCE_LIMIT_8`; mqtt -> `TOKEN_CORRELATION`, `QOS1_MAY_DUPLICATE_PROVIDER_CACHE_NOT_DURABLE`, `FINITE_QOS1_ACK_AND_REPLY_WAIT`; quic -> `ORDERED_BYTES_PER_STREAM`, `ONE_STREAM_OUTCOME_OR_UNKNOWN`, `BOUNDED_STREAM_BYTES_AND_FOUR_TASKS`.
- Closed vocabularies, measured sizes: `ORDERING_VOCABULARY` 8 values, `DELIVERY_VOCABULARY` 6, `BACKPRESSURE_VOCABULARY` 9. Comment at 75-76 verbatim: "Independent bounded vocabularies: a corrupted or edited declaration table fails conformance instead of redefining what is legal."
- `FAILURES` = 7 (condition, outcome) pairs -> 5 distinct outcomes: `REFUSED_BEFORE_OPEN`, `REFUSED_BEFORE_SEND`, `REFUSED_SESSION_INVALIDATED`, `UNKNOWN_SESSION_INVALIDATED_NO_RETRY` (used 3x), `EXPLICIT_REHANDSHAKE_REQUIRED`. `FAILURE_OUTCOMES` derived at line 93.
- Comment at 31-32 verbatim: "Ordering and delivery describe the selected ZARC synchronous exchange, not an unqualified guarantee of the underlying protocol or physical network."
- `MAX_FRAME = 8192` (`src/engineering/simulation/service_ipc.py:17`) is the single frame ceiling used as `max_logical_bytes` for every contract (`contracts()` line 47), and `admit()` (61-73) rejects `max_logical_bytes` outside `1..MAX_FRAME` and any operation set not a subset of the contract, raising `invalid selected request`, `selected contract not supported`, `unsupported provider edition`. `service_ipc.py:38-40` phrases the bound as "1 to 8192 bytes of JSON".
- `contracts()` (45-50) self-checks that the provider inventory covers every DETAILS key: `if {key[0] for key in PROVIDERS} != set(DETAILS): raise ValueError('provider inventory lacks semantic declaration')`.
- `publish()` (53-55) emits `{'schema': 'zarc.host-transport-contracts/1', 'contracts': [...], 'acceptance': 'NOT RUN'}` with docstring "Detached machine-readable declarations; no acceptance promotion." **That schema id has no file under interfaces/.**
- `conformance()` (96+) docstring verbatim: "A pass is DECLARED_CONFORMANT for the selected local host fixture only: measured provider resource bounds and production transport conformance are not established here."
- `protocol_runtime.local_file()` (34-44) is a path contract with security: string, `1 <= len <= 1024`, must be absolute, `path.resolve(strict=True)`, and for sockets `path.is_socket()` plus `path.parent.stat().st_mode & 0o077` must be zero, else `private local socket required`.
- DDS binding profile (`communication_dds.py`): `BINDING='CYCLONE_DDS'`, `DOMAIN=93`, `SDK='11.0.1'`, `ADMITTED_PROFILE='loopback-typed-sample-reliable-volatile'`, `SUPPORTED_FEATURES` 5 entries (typed-uint32-sample-admission, reliable-volatile-bounded-qos, unique-topic-per-run, finite-match-and-receive-wait, loopback-only-discovery), `UNSUPPORTED_FEATURES` 5 entries (version-mismatch-negotiation, link-loss-and-recovery, ethernet-edge-profile, independent-protocol-peer, physical-phy-evidence), `PROFILE_FIELDS` 10 (schema, binding, sdk, domain, configuration_sha256, admitted_profile, supported_features, unsupported_features, independent_peer, acceptance). `validate()` (40-45) restricts each sample field to `int` in `0..0xffffffff` and refuses zero epoch/sequence ("DDS sample range", "zero epoch or sequence").
- Topic typing: only `unique-topic-per-run` (line 24). `grep -rIoi "topic" src --include=*.py | wc -l` and the interchange modules (`src/engineering/simulation/interchange.py`, `scenario_interchange.py`) are FMI/scenario interchange, not DDS topic typers; there is no DDS IDL/QoS schema file.

### G3. File naming, extension and encoding conventions (measured)
- Extension: `find interfaces -type f | sed "s/.*\.//" | sort | uniq -c` -> 16 json, 0 of any other extension. The package is JSON-only; there is no YAML, TSV, IDL, proto, CBOR or MD file inside `interfaces/`.
- Naming split: 12 of 16 files use `<name>.schema.json`; 4 do not — `interfaces/schemas/coverage-manifest.json`, `interfaces/schemas/engineering-exchange/delivery.json`, `interfaces/schemas/local-engineering/registry.json`, `interfaces/schemas/studio-bridge/provider-protocol.json`. **`delivery.json` is a real JSON Schema and the single most-consumed contract, yet it breaks the `.schema.json` convention** — and no rule is written anywhere: `grep -rn "\.schema\.json" docs/architecture/conventions.md docs/architecture/README.md` -> 0 matches.
- Directory = family = trust level: `local-engineering` (12 schemas, all `not-shared`), `engineering-exchange` (1 schema, `authoritative-schema-consumed`), `studio-bridge` (1 handshake, `ad-hoc-pending`), plus the root manifest. The layout encodes status, not type.
- Record-type naming has THREE concurrent grammars: bare word (`workspace`, `case`, `schema-registry`) in coverage-manifest `record_type` for local-engineering; dotted (`synthetic.one-to-many-delivery`) for delivery; namespaced-versioned (`zarc.<kebab-name>/<major>`) for everything in `shared_record_types` and for `zarc.studio-provider-bridge-protocol/1`. `schema_id` is even `null` for delivery.json, registry.json and coverage-manifest.json.
- Identifier prefix grammar enforced by patterns, all uppercase-with-hyphen except delivery: `WS- CFG- SUP- INV- ITM- FACT- NEED- REQ- DES- CMP- INT- VER- EVD- CR- CD- DEV- PKG- ART- DEC-` plus `ZARC-` (case.schema.json:12). Two numeric-only forms: `CMP-[0-9]{3}`, `INT-[0-9]{3}`. Attribute names are `^[a-z][a-z0-9_]*$` (inventory:47, permissions:37, change-request:24) — snake_case, first char lowercase letter. Role names `^[a-z][a-z0-9-]*$` (permissions:19) — kebab. Stimulus ids `^[a-z][a-z0-9-]*$` (case:31).
- Digest grammar is uniform across families: `^[0-9a-f]{64}$` (workspace:71, exchange-package:52,62,92; delivery:58,68,227,377,381,385,389,438) — lowercase hex only; `delivery.json` writes it as `[a-f0-9]{64}`, same set, different ordering of the character class. Uppercase hex or a sha256 short form is rejected everywhere.
- Encoding: UTF-8 mandated in code (`studio_protocol.py:70-73`, `serialization.py:31`) and by the frozen const `RFC8785-like sorted-key UTF-8 compact JSON` (exchange-package.schema.json:170). The word `mime` and `content-type` appear in 0 files under src/interfaces/docs/tests; the only content typing is `media_type` in {`application/json`, `text/markdown`} (exchange-package.schema.json:91).
- Size caps that exist: 4096 bytes for the bridge advertisement (`studio_protocol.py:25`); `bytes` integer `minimum 1` per artifact (exchange-package.schema.json:93); 1..1024 chars for a local path (`protocol_runtime.py:35`); 1..80 chars for delivery ids and revisions (delivery.json:54,83,266,369 etc.); `scope` 1..400 chars (`studio_protocol.py:94`); MAX_FRAME 8192 bytes. There is NO size cap declared in any schema for the exchange package or the delivery record itself.
- Version field conventions: `1.0.0` three-part for the local-engineering family and `api_version`; `1` single-part major for `zarc.studio-provider-bridge-protocol/1`, `zarc.dds-binding-profile/1`, `zarc.host-transport-contracts/1` and all 22 ad-hoc shared record types; `synthetic.one-to-many-delivery/1` also single-part. **Two version precisions coexist, and only provider-protocol has a min/max negotiation range.**

### G4. Architecture docs that name interfaces, verbatim anchors
- `docs/architecture/10-data.md:55` "Exchange packages bind identity, scope, content digests, decisions and exit records (INT-021); they are self-contained and offline-verifiable." `:58` "VSS-mapped vehicle signals use stable identifiers and schema-evolution rules (ZARC-ADOPT-019); twin exchange reuses those mappings (INT-017)." `:45` "Persistent blocks declare consistency, schema version, defaults, integrity and storage-specific limits (ZARC-SVC-010)." `:77` "Evidence schema long-term compatibility | Design rule, no implementation yet | ADR-0008"; `:79` "Twin schema binding | Profile decision | ICD-017".
- `docs/architecture/11-deployment-runtime.md:35` "HIL: target plus fixtures; physical evidence; fixture control through INT-010."; `:54` "Degraded modes declare which functions remain, which evidence is still valid, and which interfaces report unavailable."; `:48` "State-schema compatibility is preserved across supported replacement boundaries (ZARC-ASR-030)."
- `docs/architecture/09-network.md:8` "Every binding publishes ordering, delivery, sizing, backpressure and failure mapping (ZARC-CON-018)." — the only normative statement of the transport-contract shape, and it matches `transport_contracts.Contract` field-for-field (ordering, delivery, max_logical_bytes, backpressure, failure_mapping), which no schema file covers.
- `08-interfaces.md:74` "The evidence format (INT-008) is independent of transport; bundles must survive copy between media without re-encoding." `:75` "Security interfaces must be available before dependent services start; the lifecycle manager enforces that ordering."
- `08-interfaces.md:92` (CR-003 direction) verbatim: "JSON Schema draft 2020-12 and the existing JSON, bounded CBOR and proto2 fixture routes are candidate technology selections, not universal wire-format or conformance claims." **CBOR and proto2 are named as candidate encodings; there are 0 CBOR and 0 proto files under `interfaces/`.**

## H. Candidate normative requirements for the SRS (evidence-motivated bullets)

1. Every published record schema MUST carry a `$id` in `zarc.<name>/<semver>` form. Evidence: delivery.json — the single Studio-consumed record — has 0 `$id` (IFC-DEF-002), so `SchemaRegistry.resolve` cannot reach it and its compatibility policy is unenforced.
2. `registry.json` MUST enumerate every published schema file, not one family. Evidence: registry lists 12 of 16 files; `grep -ci "studio" / "delivery"` on registry.json -> 0, 0.
3. The interface package MUST state which version-precision grammar is authoritative. Evidence: `1.0.0` (workspace.schema.json:3) vs `/1` (provider-protocol.json:2, delivery.json:13) coexist.
4. Bridge protocol requirements belong in the schema or must be removed from it; a 6-key advertisement cannot be an ICD. Evidence: provider-protocol.json has 0 `properties`/`required`/`enum`; the real rules are Python constants in studio_protocol.py:25-32.
5. The bridge MUST define method inventory, request/response shape, error shape and identity fields, or the SRS must state they are out of scope. Evidence: 0 occurrences of method/response/endpoint/url/auth/token/identity/error/code as keys in provider-protocol.json; `e04-project-identity.md:69` says "implemented (version only; no identity echo)".
6. Negotiation MUST be total over four states. Evidence: `STATES = ("compatible","incompatible","absent","invalid")` (studio_protocol.py:32) with "neither is folded into an assumed compatible default" (122-125). Code-only today — promote to schema.
7. An interface advertisement MUST be size-bounded and UTF-8. Evidence: MAX_BYTES 4096 (studio_protocol.py:25) and explicit "document is not valid UTF-8" refusal (70-73); no schema states either bound.
8. Duplicate JSON keys MUST be refused, not last-wins. Evidence: `_pairwise` + `if repeated: _refuse("repeats the field ...")` (studio_protocol.py:39-52, 79-80). JSON Schema cannot express this; the validator dialect must.
9. `additionalProperties: false` MUST be declared at every nesting level. Evidence: 4 of 12 schemas have exactly 2 blocks (needs, design, requirements, change-request) while exchange-package has 11; `exchange-package.schema.json:106` leaves `conformance.verdicts` items as bare `{"type":"object"}` although `conformance.schema.json:37-44` pins them.
10. Identical field names MUST share one domain across families. Evidence: `result_state` has 5 values in evidence.schema.json:32 and 8 in exchange-package.schema.json:118, so HELD/INVALIDATED/RETAINED are legal in a package and illegal in the evidence record it seals.
11. Identifier patterns MUST be unified across the local and exchange families. Evidence: local uses `^CFG-[A-Z0-9-]+$` (workspace.schema.json:24) while delivery uses `^[A-Za-z0-9_-]{1,80}$` for `configuration_id` (delivery.json:54) — a CFG-prefixed id validates in one family and any 80-char token validates in the other.
12. Regex anchors MUST be explicit and newline-safe. Evidence: validator uses `re.search` (json_schema.py:178) and no published pattern uses `\A`/`\Z`, so `$` admits a trailing newline.
13. The schema-dialect subset MUST be published as a normative keyword list. Evidence: `_ALLOWED` is exactly 34 keywords (json_schema.py:22-57); coverage-manifest `declared_extensions` = IFC-EXT-001 for exclusiveMinimum/exclusiveMaximum; `x-scope` is whitelisted with 0 usages.
14. Honest-state fields MUST be schema-frozen consts, never free strings. Evidence: delivery.json:411-422 pins `recipient_decision: NOT_RECORDED`, `acceptance: NOT RUN`, `conformance: C0` and a fixed `limitation` sentence; studio_protocol.py:92-93 REFUSES any advertisement whose `acceptance` is not `NOT RUN`.
15. Every conformance declaration MUST carry at least one limitation. Evidence: `limitations` minItems 1 at conformance.schema.json:60 and exchange-package.schema.json:152.
16. Disclosure MUST default to deny. Evidence: `"default_visibility": {"const": "deny"}` (permissions.schema.json:10).
17. Digests and canonicalisation MUST be pinned per package and the canonicalisation rule stated as a const. Evidence: `source_manifest_sha256` (exchange-package.schema.json:52), `schema_registry[]` digest pins (58-63), `record_sha256` envelope seals (delivery.json:217-220, 428-431), `integrity.canonicalisation` const (exchange-package.schema.json:170) implemented by `serialization.canonical_bytes` (21-33) with `allow_nan=False`.
18. The manifest MUST be self-verifying or self-excluded. Evidence: coverage-manifest pins its own `bytes: 34916` while `wc -c` reports 41049, and sets `git_blob: null, sha256: null` with `self_digest: "not recorded here: a file cannot pin its own committed bytes"`. A `package_commit` that "does NOT contain" the delivery.json it publishes (refresh text, measured blob `d7fc54c0...` vs `e6876a65...`) must be gated.
19. The SRS MUST state the coverage ratio honestly rather than as file count. Evidence: `coverage_claim` = published_schemas_confirmed_in_studio_product `1`, `shared_record_types_unified: "1 of 23"`, while measured code-side identifiers number 535 with 507 unpublished.
20. Transport contracts (INT-003/025/026) MUST be schema-published before any interoperability claim. Evidence: `09-network.md:8` requires ordering/delivery/sizing/backpressure/failure mapping per binding and `:26` forbids claiming closure; those five fields exist only as `transport_contracts.Contract` (12-21) with 9 pinned transports, 10 operations, 8/6/9 bounded vocabulary tokens, 7 failure pairs, MAX_FRAME 8192 — and `zarc.host-transport-contracts/1` has 0 files under `interfaces/`.
21. A published contract MUST NOT depend on an unpinned encoding choice. Evidence: `08-interfaces.md:92` names "JSON, bounded CBOR and proto2 fixture routes" as candidates with 0 CBOR/proto files in the package, while `exchange-package.schema.json:91` already restricts `media_type` to application/json and text/markdown — a wire-format decision is already frozen in a schema but still declared open in the architecture.
22. The 28-row interface inventory and the 28 ICDs MUST have a stated minimum content contract even while `Planned`. Evidence: 0 files named for any ICD (`find . -iname "*icd*"` -> 0); all 28 status `Planned` (08-interfaces.md:39-68).

## Counts

All commands run from the `ZARC` repository root unless shown otherwise. Read-only census; the only file written was this census.

| # | Command | Output |
|---|---|---|
| C1 | `find interfaces -type f \| wc -l` | `16` |
| C2 | `find interfaces -type f -printf '%s\n' \| python -c "import sys;print(sum(int(x) for x in sys.stdin))"` | `81538` total bytes |
| C3 | `ls docs/architecture \| wc -l` | `44` |
| C4 | `python -c "import csv;print(len(list(csv.DictReader(open('docs/architecture/interfaces.csv',encoding='utf-8')))))"` | `28` |
| C5 | `grep -c '^\| ICD-' docs/architecture/08-interfaces.md` | `28` |
| C6 | `grep '^\| ICD-' docs/architecture/08-interfaces.md \| grep -c '\| Planned \|'` | `28` (every ICD is Planned) |
| C7 | `find src -name '*.py' \| wc -l` | `578` |
| C8 | `find . -iname '*icd*' -not -path '*/node_modules/*' \| wc -l` | `0` (no ICD document exists) |
| C9 | `grep -rhoI "\"zarc\.[a-z0-9.-]*/[0-9][0-9.]*\"\|'zarc\.[a-z0-9.-]*/[0-9][0-9.]*'" interfaces --include=*.json \| tr -d "\"'" \| sort -u \| wc -l` | `44` |
| C10 | same pattern over `src --include=*.py` | `535` |
| C10b | Python set diff over `interfaces/**` and `src/**/*.py` | published 44, code 535, intersection **28**, code-only **507**, published-only **16** |
| C11 | `python -c "import json;print(len(json.load(open('interfaces/schemas/coverage-manifest.json',encoding='utf-8'))['published_files']))"` | `16` |
| C12 | `len()` of `defects`, `shared_record_types.entries`, `studio_only_record_types`, `declared_extensions` | `6 22 7 1` |
| C13 | `python -c "print(list(json.load(open('interfaces/schemas/coverage-manifest.json',encoding='utf-8')).keys()))"` | 12 top-level keys (see C) |
| C14 | `grep -c '\"additionalProperties\": false' / grep -c '\"required\"' / grep -c '\"enum\"'` per local-engineering schema | table in D-CORRECTION; enum total `25` |
| C15 | `grep -c '\"\$id\"' *.schema.json` (in `interfaces/schemas/local-engineering`) | `1` per file, 12 files, so 12 published `$id` values |
| C16 | `grep -c '\"\$id\"' ../engineering-exchange/delivery.json` | `0` |
| C17 | `grep -ci "studio" ../local-engineering/registry.json` / `grep -ci "delivery"` | `0` / `0` |
| C18 | `grep -c "supported_major" ../local-engineering/registry.json` | `12` |
| C19 | `grep -c '\$id\|properties\|required' ../local-engineering/registry.json` | `No matches found` (0) |
| C20 | term-frequency over `src tools interfaces docs tests` (`grep -rIl --include=*.py --include=*.json --include=*.md --include=*.mjs --include=*.csv -e TERM`) | `dds` 120 files, `DDS` 47, `topic` 34, `Topic` 6, `interchange` 51, `Interchange` 7, `ODD` 1, `quarantine` 7, `Quarantine` 1, `mime` **0**, `content-type` **0**, `port` 1694, `localhost` 11, `file://` 1, `zarc://` **0**, `utf-8` 439, `RFC8785` 3, `canonical` 287 |
| C21 | `grep -rIo "127.0.0.1" src --include=*.py \| wc -l` | `54` |
| C22 | `grep -rIc "127.0.0.1" src --include=*.py \| grep -v ":0" \| wc -l` | `23` files |
| C23 | `grep -rIo "('127.0.0.1', 0)\|(\"127.0.0.1\", 0)\|127.0.0.1:0" src --include=*.py \| wc -l` | `8` ephemeral-bind sites |
| C24 | `grep -rIn "port = [0-9]\{2,5\}\|port=[0-9]\{2,5\}\|:80[0-9][0-9]\|:1883\|:7184" src --include=*.py` | 1 hit: `native_networks.py:137 def observe_carla(port=2000)` |
| C25 | `grep -n "MAX_FRAME" src/engineering/simulation/service_ipc.py \| head -3` | `17:MAX_FRAME = 8192` |
| C26 | `_ALLOWED` set length in `json_schema.py` | `34` keywords |
| C27 | `grep -rn "x-scope" interfaces src` | 1 match, `json_schema.py:56` only |
| C28 | `grep -rn "zarc://" . --include=*.py --include=*.json --include=*.md` | **0 matches** |
| C29 | `grep -rn "dds-binding-profile" interfaces` | **0 matches** (declared at `communication_dds.py:16`) |
| C30 | `ls C:/workspace/ZARC` | `tools` is ABSENT (roots: docker, docs, interfaces, simulation, src, tests, website + 16 top-level files) |
| C31 | provider-protocol.json negative scan (`grep -icE TERM provider-protocol.json` per term) | method 0, response 0, endpoint 0, url 0, message 0, auth 0, token 0, identity 0, principal 0, credential 0, role 0, permission 0, error 0, fault 0, code 0, reject 0, `$id` 0, properties 0, required 0, additionalProperties 0, enum 0, oneOf 0, `"type"` 0; request 1 and port 3 are prose/substring artifacts (see D-CORRECTION) |
| C32 | `wc -c interfaces/schemas/coverage-manifest.json` vs its own self-entry `bytes` | actual `41049` vs declared `34916` -> **6133-byte self-drift** |
| C33 | delivery.json vendored-vs-published sizes from IFC-DEF-005 | published `11498`, Studio copy `6547` -> **4951 bytes stale** |

### Uncertainty / limits of this census
- The `interfaces.csv` `Data_Content` column was read but only its emptiness count (0 empty) and one schema/json mention were measured; a full field-level cross-map of 28 INT ids to the 13 published record types was not attempted and is the biggest remaining gap for the SRS interface chapter.
- Section D2/H claims about Studio-side files (`contracts/contract-package.mjs`, `core/contracts.mjs`, `runtime/bridge.mjs`, etc.) are quoted from ZARC's coverage-manifest, not verified in the ZARC-Studio repo — they must be re-measured in the `ZARC-Studio` repository.
- No git command was run. Blob/commit hashes above are quoted from file contents, not from git.
