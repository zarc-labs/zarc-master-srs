# Requirement-model evidence census (the requirement model itself)

Evidence census of `ZARC/docs/requirements/**`, `docs/verify_requirements.py`,
`docs/traceability/**` and the requirement-semantics architecture docs. Read-only.
All counts scripted (see `## Counts`); every claim carries `path:line` or `file:row`.

## Snapshot inventory (authoritative file set is closed)

`docs/verify_requirements.py:52` `FILES = {*COLUMNS, *ARTIFACTS, "README.md"}` and
`:490` `require({p.name for p in directory.iterdir()} == FILES | {"manifest.json","approval.json"}, "snapshot files differ from controlled inventory")`.
=> **The requirements directory may contain no extra file.** A new master-SRS repo that
copies this layout must either keep the closed set or relax `verify_requirements.py:490`.

| file | rows | validator rule for header |
|---|---|---|
| `requirements.csv` | 382 data rows | `verify_requirements.py:39-41` (14 cols, exact tuple order) |
| `clauses.csv` | 46 | `:42` |
| `needs.csv` | 54 | `:43` |
| `vocabulary.csv` | 132 | `:44` |
| `trace.csv` | 382 | `:45` |
| `requirement-id-mapping.csv` | 267 | `:46-49` |
| `software-requirements.docx` | — | `:51` ARTIFACTS |
| `software-requirements.pdf` | — | `:51` ARTIFACTS |

`read_csv` (`:314-321`) is the universal field law:
`require(tuple(reader.fieldnames or ()) == COLUMNS[path.name], f"{path.name}: header mismatch")` (`:317`) and
`require(rows and all(None not in row and all(v and v.strip() == v ...)))` (`:319-320`)
=> **every column of every CSV is non-null, non-empty and unpadded — a 0% null rate is enforced structurally, for all 6 files.**

## A. Column semantics — requirements.csv (14 columns)

Observed distributions from the survey probes (the probe scripts are not shipped with the register) (full dump in `## Counts`).

| # | column | distinct | blank | authoritative definition / validator rule |
|---|---|---|---|---|
| 1 | `ID` | 382 | 0 | regex `REQ_ID = r"ZARC-[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+"` `verify_requirements.py:35`; enforced `:532`; uniqueness `:521` `record_index(req,"ID",...)` |
| 2 | `Parent` | 51 | 0 | NOT independent: `row["Parent"] == links[0]` where `links = row["Stakeholder_needs"].split(";")` `:531-533`. Prose `README.md:7` "The `Parent` field identifies the first stakeholder need listed in the requirement's reviewed trace". |
| 3 | `Scope` | 7 | 0 | `SCOPES = {"H0","H1","D","LAB","P","PORT","R"}` `:69`; enforced `:534` |
| 4 | `Gate` | 11 | 0 | `GATES = {"H0","H1","D","G0","G1","G2","G3","G4","G5","P","R"}` `:70`; enforced `:534` |
| 5 | `Owner` | 11 | 0 | `OWNERS` frozenset `:71-75` (11 named owner roles); enforced `:534`. Semantics prose: only in `docs/architecture/03-stakeholders-views.md` (see H). |
| 6 | `Profile` | 36 | 0 | `controlled_profile()` `:138-145` + `PROFILE_CODES` (26) `:83-89` + `RECORD_PROFILES` (4) `:90-93` + `PROGRAMME_PROFILES` (5) `:94-96`. Comment `:77-82` is the ONLY prose definition ("one controlled profile code, a slash-joined compound of distinct codes, or one controlled non-profile record label... A prose description of a review or a comma-joined compound is not a Profile") |
| 7 | `Applicability` | 140 | 0 | `require(set(row["Applicability"].split(" / ")) <= vocabulary.keys(), f"{identifier}: unknown applicability condition")` `:539-540`. Splitting is on `" / "` only; the second token is a vocabulary Condition too (see C — no separate scope-qualifier grammar check exists). |
| 8 | `Claim_scope` | 4 | 0 | **No validator rule at all.** Derived only in the DOCX reverse-parse `:396-397` `applicability, _, claim = value.removesuffix(".").partition(". Claim scope: ")`. Values: 'Profile configuration' 157, 'Core configuration' 140, 'Portfolio' 67, 'Public specification or selected profile' 18. FINDING: free-text column, unconstrained enumeration. |
| 9 | `Requirement` | 382 | 0 | normative law: `require(... and "shall" in row["Requirement"].casefold(), f"{identifier}: baseline or normative field")` `:541-542`. That is the *only* semantic constraint on the sentence. |
| 10 | `Acceptance` | 382 | 0 | **No validator rule** beyond non-empty `:319`. FINDING: no length, no "shall"/measurability check, no test-prose grammar. |
| 11 | `Verification_method` | 13 | 0 | `controlled_method()` `:131-135`: `if value in METHOD_SENTENCES: return True; return all(part in METHODS for part in re.split(r",\s*\|\s+and\s+", value))`, `METHODS = {"Review","Analysis","Test","Inspection","Simulation","HIL"}` `:76`, one escape sentence `:99-101`. Enforced `:537-538`. Must equal `trace.Method` verbatim `:552-554`. |
| 12 | `Stakeholder_needs` | 200 | 0 | `set(links) <= need_ids.keys() and len(links) == len(set(links))` `:532-533`; `;`-joined, ordered, deduped. |
| 13 | `Status` | 1 | 0 | not a free field: `row["Status"] == ("DRAFT" if approval_status == "PENDING" else "BASELINED")` `:541`. All 382 = `DRAFT` because `approval.json` decision.status = PENDING. |
| 14 | `Evidence` | 1 | 0 | `row[...] == "NOT RUN"` `:541` — hard-coded; **no row may carry evidence in this model.** |

FINDING (A): columns 8 (`Claim_scope`) and 10 (`Acceptance`) have **no validator predicate and no prose
definition of their value space** — they are compared only for byte-equality against the DOCX (`:573-575`).

## B. Identifier grammar (derived from data + code)

Canonical regex, `docs/verify_requirements.py:35`:
`REQ_ID = r"ZARC-[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+"` — the namespace is everything up to the
last dash-digit group. Clause regex `:36`: `CLAUSE_ID = rf"{REQ_ID}\.[1-9][0-9]*"` (no `.0`, no leading zero).

All 382 IDs fullmatch REQ_ID (scripted: `Counter({True: 382})`). **30 namespaces** with counts:
ADOPT 72, ENG 35, CON 30, RT 29, SVC 25, ASR 21, VER 19, PL 19, STD 18, OUT 16, SYS 16, HOST 15,
TEC 12, SUP 10, NET 9, R3-AD 4, R3-GV 4, PRF 3, **INT 3**, R3-CO 3, R3-EC 3, EVD 3, GOV 3, DX 2,
**SAF 2**, **SEC 2**, R3-CH 1, R3-SU 1, R3-VE 1, ADP 1.

FINDING: `R3-*` rows use **2-digit** sequence numbers (`ZARC-R3-AD-01`) while every other namespace uses
3-digit (`ZARC-ENG-001`). The regex permits both (`-[0-9]+`, no width rule) — sequence width is an
unvalidated convention. No validator rule ties a namespace to an Owner or a Scope.

**Parent chains.** `Parent` is NOT a requirement hierarchy: 0/382 rows have a `Parent` that is a
requirement ID; **382/382 have a `Parent` that is a need ID** (N01-N54). Requirement depth = 1,
enforced at `verify_requirements.py:531-533`. Cycles are therefore impossible; the only hierarchy is
requirement -> clause (depth 2).
- 51 of 54 needs are ever a first Parent; **N44, N48, N49 never are** (all 54 appear somewhere in
  `Stakeholder_needs`).
- needs-per-requirement: 1->175, 2->139, 3->51, 4->6, 5->1, 6->3, 7->4, 8->2, 9->1 (max 9).
- clauses: 46 rows on **46 distinct** parents and **every Clause_ID ends in `.1`** — no requirement in
  this snapshot carries a second clause. `:545` requires `identifier.rsplit(".",1)[0] == row["Parent_ID"]`
  and `Parent_ID in req_ids`.
- Needs ID grammar is enumerated, not patterned:
  `require(set(need_ids) == {f"N{i:02}" for i in range(1, 55)}, "need IDs must be N01-N54")` `:525`
  => adding a 55th need requires editing that literal.

## C. Vocabulary system: 112 activation + 20 qualifier = 132 rows

`manifest.json:counts.activation_conditions = 112` and `verify_requirements.py:63-67` `COUNTS` agree;
`VOCABULARY_ROWS = 132` `:68`. **The "111" figure matches the stale prose at
`docs/requirements/README.md:9`: "vocabulary.csv defines 111 selectable activation conditions and 20
scope qualifiers"** — a documented drift of exactly one. The comment at `verify_requirements.py:60-62`
explains it: "The register amendment adopting ZARC-SEC-002 and ZARC-SAF-002 plus the
SELECTED:SECURITY_MONITORING condition raises these census values from 380/111/131."
FINDING: the README census sentence is prose, not a checked value; only `manifest.json` + `COUNTS` are
validated (`:503` and `:520`).

`Kind` is derived, not asserted (`verify_requirements.py:526-527`):
`require(all((row["Kind"] == "activation") == row["Condition"].startswith("SELECTED:") for row in vocab), "vocabulary kind")`

**Selection mechanism.** A requirement selects vocabulary only through `Applicability`, checked at
`:539-540`:
```python
require(set(row["Applicability"].split(" / ")) <= vocabulary.keys(),
        f"{identifier}: unknown applicability condition")
```
Observed arity: 2 tokens in 347 rows, 1 token in 35 rows, none with 3+. All 112 activation conditions and
all 20 qualifiers are used at least once (0 dead rows) - scripted.

**The slash grammar is NOT enforced.** 166 rows place a *qualifier* in slot 1 (`ALL / CONFIGURATION`,
`PORTFOLIO / PORTFOLIO`, `CONFIGURATION / CONFIGURATION`, `ALL / RELEASE`), contradicting the prose at
`README.md:9` ("A slash separates an applicability condition from its assessment scope"). Reversed order
(`CONFIGURATION / ALL`) or `SELECTED:X / SELECTED:Y` would both pass the validator. FINDING: no arity,
order or slot-type rule exists; a new SRS repo inherits an ambiguous applicability semantics.

Single-token applicability examples (`file:row` in requirements.csv): `ZARC-PRF-003` = `ALL`,
`ZARC-PRF-001` = `ALL`, `ZARC-EVD-001/002` = `ALL`, `ZARC-INT-001` = `SELECTED:INTEROPERABILITY`,
`ZARC-INT-002` = `SELECTED:TOOL_INTEROP`, `ZARC-GOV-001/002` = `PORTFOLIO`.

Activation groups (verbatim `Condition` names, `vocabulary.csv` Kind=activation - full text dump in
`## Counts`); implication prose is only in the `Meaning` column, never machine-checked:
- Compute/AI: ACCELERATOR, AI ("Derived from selected local AI, external advisory AI, AI-assisted development or"), AI_ASSISTED_DEV, AI_SAFETY ("implies SAFETY_SCOPE"), DMA, EDGE_AI, EDGE_AI_OR_EXTERNAL_AI ("never a separa[te]"), MEMORY, NUMERIC, PERCEPTION, SILICON_DIAGNOSTICS, OTHER_EXECUTION_PROVIDER
- Bus/transport: CAN, CAN_DIAGNOSTICS ("implies CAN, AUTOMOTIVE_DIAGNOSTICS and TRANSPORT"), CANCELLATION, DOIP, ETHERNET, T1S, TSN ("implies ETHERNET and applicable TIME_SYNC"), SOME_IP, SOME_IP_HOST, LIN, ZBUS, SOC_IPC ("implies applicable TRANSPORT"), TRANSPORT ("derive from resolved bindings"), ROUTING, REDUNDANT_NETWORK, REDUNDANT_CONTROL, NETWORK_MANAGEMENT, NETWORK_SECURITY, ADVANCED_NETWORK, GROUPED_SIGNALS, PACKED_SIGNALS, CYCLIC_SIGNALS, COORDINATED_UPDATE, TIME_SYNC
- Host/SDV/deploy: HOST, BROKER ("implies HOST and TRANSPORT"), FLEET, SDV ("implies HOST"), VHAL ("implies HOST"), VIRTUALIZATION, VIRTUAL_ECU, VIRTUAL_PROVIDER, VIRTUAL_PHYSICAL_CORRELATION, ZONE ("not a separate opt-out"), PM, POWER, POWER_LOSS_NOTIFICATION, POWER_SUPERVISION, SYSTEM_SLEEP, VEHICLE_MODE, UPDATE, DECOMMISSION, REGULATED_VEHICLE, MULTISTAGE_VEHICLE
- Safety/security: SAFETY_SCOPE, SAFETY_COMMUNICATION ("implies SAFETY_SCOPE and transport"), INTENDED_FUNCTIONALITY_SAFETY, MIXED_CRITICALITY ("implies ISOLATION"), ISOLATION, SECURITY_MONITORING, VERIFIED_BOOT, PERSONAL_DATA_OR_PRIVACY, FUNCTION_INHIBITION, DIAGNOSTICS
- Interface/data model: COMPONENTS, MULTI_APP ("implies COMPONENTS"), DATA, EVENTS, EXTERNAL_OPERATIONS, OBSERVATIONS ("derive from interface contract"), SAMPLE_CONSUMER, SERIALIZATION, SERVICE, SHARED_RESOURCE, PERSISTENCE, RELOCATABLE_COMPONENTS ("implies COMPONENTS"), RUNTIME_RELOCATION, HARDWARE_TIMING, ACTUATORS, SENSORS, PERIPHERALS, LOCKSTEP, SMP, ORDERED_SAMPLES, DISTRIBUTED_FUNCTION_CHAIN
- Interop/tooling/governance: INTEROPERABILITY, TOOL_INTEROP, TEST_TOOL_EXCHANGE, CO_SIMULATION, DOMAIN_PACK, EXISTING_SYSTEM_IMPORT, COLLABORATIVE_ENGINEERING, SUPPLIER_EVIDENCE_EXCHANGE, PARALLEL_INTEGRATION, IMPACT_SELECTION, PARTNER, INDUSTRY_PILOT, COMMERCIAL_PILOT ("implies INDUSTRY_PILOT"), COMMERCIAL_SERVICE_PILOT, MANUFACTURING ("implies SOFTWARE_INVENTORY"), SOFTWARE_INVENTORY, REFERENCE_BENCH, ASSESS_CHANGE, INSPECT, VALIDATE, VERIFY

Scope qualifiers (all 20, verbatim): `ALL`, `ALL_PROFILES`, `ASSESS_CHANGE`,
`Any one of the selected safety, safety-communication or cybersecurity scopes`, `C:UART`, `CONFIGURATION`,
`Explicit selection required`, `G1-C-LAB`, `I`, `I:IPC`, `INSPECT`, `PORTFOLIO`,
`PRODUCT_PROGRAM_OR_ENGINEERING_WORKFLOW`, `REFERENCE`, `REFERENCE:NATIVE_ZEPHYR`, `RELEASE`,
`VALIDATE`, `VERIFY`, `When the assigned scope is selected`, `Z`.
FINDING: the qualifier space mixes SCREAMING_SNAKE profile tokens (`Z`, `I`, `C:UART`, `G1-C-LAB`) with
full sentences (`When the assigned scope is selected`), and qualifiers named `ASSESS_CHANGE`/`INSPECT`/
`VALIDATE`/`VERIFY` **duplicate** activation conditions `SELECTED:ASSESS_CHANGE` etc. - the same word is
both an activation and a scope. Nothing ties a profile-qualifier (`Z`, `I`, `C:UART`) to the `Profile`
column value (`P-ZONAL`, `P-SMP`, ...).

## D. clauses.csv (46) and needs.csv (54)

`needs.csv` header `ID,Need` (`verify_requirements.py:43`); 54 rows; all IDs fullmatch `N\d\d`
(scripted: `Counter({True: 54})`). Link direction is requirement -> need only:
`requirements.Stakeholder_needs` (semicolon-joined, ordered, deduped) and `requirements.Parent`
(= `links[0]`). `needs.csv` carries **no back-pointer and no status/owner/priority column**.
Validator rules: `:522` `record_index(needs,"ID","needs")` (uniqueness), `:525` the N01-N54 enumeration,
`:532-533` `set(links) <= need_ids.keys() and len(links) == len(set(links))`.

`clauses.csv` header `Clause_ID, Parent_ID, Scope, Requirement, Acceptance` (`:42`). Link:
`clauses.Parent_ID -> requirements.ID`, double-checked against the identifier suffix at `:545`
(`identifier.rsplit(".",1)[0] == row["Parent_ID"]`), plus `Parent_ID in req_ids` and `Scope in SCOPES`
(same 7-value set as the parent, `:546`) - so a clause re-scopes a requirement, it cannot introduce a new
scope world. Observed clause scopes: D 22, H1 12, P 11, R 1 (parent rows have their own scope).
`:524` `record_index(clauses,"Clause_ID","clauses")` gives clause uniqueness.

**Are clauses normative in themselves?** Structurally yes, semantically half-checked:
- `:576-577` requires the DOCX clause records to equal the CSV rows field-for-field, and `:578-580` counts
  clause identifiers as normative references (`references - req_ids - clauses_by_id` must be empty), so a
  clause ID is a first-class traceable target.
- **But** the `"shall"` rule at `:541-542` sits inside `for row in req` only. `clauses.Requirement` and
  `clauses.Acceptance` have no normative-verb, length or measurability check. FINDING: clause text can be
  non-normative prose and the validator stays silent.
- Clauses are excluded from `trace.csv` (trace covers "exactly the register", `:550`) - clause-level
  verification is not tracked at all; `docs/traceability/schema/master-rtm.schema.json` puts it as
  `verification_method`: "Verification method from the trace register or clause verification strategy;
  '-' for cross-repository rows" and `review_status`: "OWNER_DISPOSITION_PENDING (clause rows)".

## E. trace.csv = a verification PLAN, not evidence

Columns `Requirement_ID, Verification_ID, Method, Evidence` (`verify_requirements.py:45`). 382 rows,
382 distinct `Requirement_ID`, 382 distinct `Verification_ID`.

The whole file is **mechanically derived** from the register - `:548-554`:
```python
trace_by_req = record_index(trace, "Requirement_ID", "trace")
record_index(trace, "Verification_ID", "trace")
require(trace_by_req.keys() == req_ids.keys(), "trace must cover exactly the register")
for key, row in trace_by_req.items():
    require(row == dict(Requirement_ID=key, Verification_ID=f"V-{key}",
                        Method=req_ids[key]["Verification_method"], Evidence="NOT RUN"),
            f"{key}: verification method, ID or evidence drift")
```
A row therefore asserts exactly one thing: *"requirement K will be verified by method M under the
reserved identity V-K"*. It asserts nothing about execution.

- `Verification_ID` = `V-` + requirement ID for **382/382** rows (scripted). No independent verification
  identity exists; the trace cannot carry more than one method per requirement.
- `Evidence` = `NOT RUN` for **382/382** rows - and `requirements.Evidence` is `NOT RUN` for 382/382 too
  (`:541` makes it illegal for either to hold anything else while `approval.json` is PENDING, and `:553`
  hard-codes the literal for trace). **There is no legal way to record executed evidence in this model.**
- Method distribution (trace.Method == register Verification_method for 382/382):
  `Test and Inspection 137, Review and Analysis 83, Analysis and Test 29, Test and Analysis 27,
  Review and Test 22, Independent review and test when the acceptance criterion specifies a fixture 18,
  Test and Simulation 18, Analysis, Test and HIL 17, Test and Review 11, Simulation 10, Test 6, Review 3,
  Test and HIL 1` = 13 distinct strings over the 6-method controlled set `METHODS`
  (`:76` `{"Review","Analysis","Test","Inspection","Simulation","HIL"}`).
  FINDING: `Inspection` appears only inside the compound `Test and Inspection`; no row is
  Inspection-only; no row is Analysis-only.

**Plan-trace vs executed evidence** is separated elsewhere, and the separation is explicit:
- `docs/traceability/schema/master-rtm.schema.json` `actual_result`: *"'NOT RUN' for every row: no executed
  verification is recorded anywhere in the controlled registers"* (verified: 589/589 rows `NOT RUN`),
  `evidence_status` = `MISSING` 589/589, and its entry criterion
  `"NOT_EXECUTED": "A verification identity and method exist but every trace row records Evidence NOT RUN (baseline rows)."`
  - `verification_status`: `NOT_EXECUTED` 428 (= 382 requirements + 46 clauses), `NOT_PLANNED` 161 (cross-repo mirror).
- `docs/traceability/mappings/requirements-to-evidence.csv` 428 rows: `In_Tree_Binding` = `NONE` 428/428,
  `Evidence_Status` = `MISSING` 428/428.
- Executed runs live in a *different* artefact chain: `.github/workflows/record-requirement-execution.yml:49`
  `python3 -m engineering pipeline record-unit-execution --linked-only --output build/execution/unit-execution.json`
  and `docs/verification/execution-ledger.json`. `docs/traceability/README.md` "Candidate links are linkage,
  not proof"; `requirements-to-tests.csv` 3036 rows are `UNIT_SELECTOR 1780, CANDIDATE_TEST_PATH 719,
  WORKFLOW_TEST_REF 537` - *candidate* paths.
- `docs/verify_requirements.py:588-591` states the limit verbatim: "What this does not prove: approval state
  and anchor describe the requirements baseline only. Register and trace Evidence stay NOT RUN in both states,
  and no document text, including an APPROVED record, promotes them; acceptance needs recorded verification
  evidence, which this snapshot does not carry."

## F. requirement-id-mapping.csv (267) - v1.0.0 register -> current register

Columns `Old_ID, Primary_ID, Successor_IDs, Disposition, Statement, Acceptance, Review, Rationale`
(`:46-49`). It maps the **immutable v1.0.0 register** (read out of git at
`:497` `git("show", f"{LEGACY_COMMITS['requirements-v1.0.0']}:docs/architecture/12-Requirements-Verification.csv")`)
onto the current 382-row register - not "old prose", a real old ID space.

- Coverage is asserted as an exact set equality: `:555`
  `require(record_index(mapping,"Old_ID","mapping").keys() == old_ids.keys(), "historical mapping coverage")`
  => **267 = the exact row count of the v1.0.0 register.**
- `Old_ID` namespaces (11 only): ADOPT 72, CON 30, RT 29, SVC 25, ASR 21, VER 20, PL 19, SYS 16,
  HOST 15, SUP 11, NET 9.
- `Successor_IDs` namespaces (13): ADOPT 72, CON 30, RT 29, SVC 26, ASR 22, VER 20, PL 19, SYS 16,
  HOST 15, **TEC 12**, SUP 10, NET 9, ENG 3. 13 rows have multiple successors.
- `Disposition`: `RETAINED_ID 252, REALLOCATED 13, CONSOLIDATED 2` (`MAPPING_DISPOSITIONS` `:102`).
  Rules at `:562-564`: `(primary == key) == (key in req_ids)` and
  `(Disposition == "CONSOLIDATED") == (key != primary)` => **only 2 old IDs actually die**
  (`ZARC-VER-007 -> ZARC-VER-021`, `ZARC-SUP-002 -> ZARC-ASR-008`); 13 "REALLOCATED" rows keep the same
  primary ID and change only the successor set (e.g. `ZARC-RT-001`, `ZARC-PL-003`, `ZARC-ADOPT-030`).
- `Statement`/`Acceptance` are **diff verdicts, not text**: `:567-570` recomputes
  `"IDENTICAL" if old[key][field] == req[primary][field] else "REVISED"` and fails on "stale comparison".
  Observed: `Statement` = REVISED **267/267** (every single old statement changed); `Acceptance` =
  IDENTICAL 168 / REVISED 99. `Review` = PENDING 267/267 (`MAPPING_REVIEW_STATES = {"PENDING"}` `:105`,
  reason `:103-104`: "The mapping schema carries no reviewer identity or date, so any state other than
  pending would be unsubstantiated by the record itself.").
- FINDING (identity split): **382 - 267 = 115 rows sit outside the mapping table** by mapping-entry count; 265 of the 267 Old_IDs still resolve, so the surviving-ID count gives 117 (§ I, below), and 19 of the 30 namespaces (ENG 35, STD 18,
  OUT 16, R3-* 13, PRF 3, INT 3, EVD 3, GOV 3, DX 2, SAF 2, SEC 2, ADP 1, TEC* partly) have **no Old_ID
  at all** - TEC appears only as a successor, never as an old ID. The v1.0.0 register was 267 rows in 11
  namespaces; 3.0.0 grew namespaces, not clauses. Consequence for the new repo: any namespace you add is
  un-mappable and needs no legacy disposition, but if you adopt `verify_requirements.py:555` you must carry
  a real old-register file from a resolvable commit (`:492-496` resolves and tree-checks both legacy commits).

## H. NFR allocation, gates, scopes, profiles

**NFRs are NOT in the register.** `docs/architecture/20-nfr-allocation.md` is a markdown table of
`NFR-001..NFR-027` (27 rows) whose columns are `NFR_ID | Attribute | Source | Allocation | Measurement |
Status`. `docs/architecture/conventions.md` identifier table lists
"`NFR-###` | Non-functional allocation | `20-nfr-allocation.md`" - a **separate namespace with no register
row, no `ID` matching REQ_ID, and no trace.csv entry**. The `ZARC-...` prefix table row says
"Controlled requirement or clause ... never renumbered here".
- Allocation rule `20-nfr-allocation.md:7`: "A quantitative value appears in this document only when a
  active requirement states it or a derivation is exact. Everything else is a **product-allocated
  parameter**". Two statuses only: `Fixed` 6 rows (`grep -c "| Fixed |" docs/architecture/20-nfr-allocation.md` -> 6: NFR-001, 002, 003, 004, 023, 027) 
  and `Parameter` 21 rows (`grep -c "| Parameter"` -> 21, incl. NFR-024 labelled `Parameter (scope)`) = 27 NFRs total.
- Each NFR cites register IDs in `Source` (e.g. NFR-006 "ZARC-CON-013, ZARC-CON-014, ZARC-CON-007").
- `20-nfr-allocation.md:60` "No NFR is marked verified in this phase: the architecture is a draft and no
  acceptance run has occurred."
- FINDING for the new repo: there is **no NFR column in requirements.csv** and no validator rule that an
  NFR cite resolves to a real requirement ID (`20-nfr-allocation.md` is markdown, checked only by
  `src/engineering/tooling/architecture/verify_architecture.py` for document/ID form). Requirement-level
  `requirement_type` and `priority` are explicitly "Reserved; '-' until the baseline register carries a
  typed column" (`docs/traceability/schema/master-rtm.schema.json`).

**Gate semantics as actually defined.** The enumeration is only `GATES = {"H0","H1","D","G0","G1","G2",
"G3","G4","G5","P","R"}` (`verify_requirements.py:70`) - a 11-value set with **no prose definition file for
the gate column itself**. The only semantic statements found:
- `docs/architecture/21-vv-strategy.md:37-38`: "**G0/G1 (lab):** core behaviours, contract semantics, timing
  on target." / "**G2-G5 (product):** expanded profiles, host integration, safety/security profiles, release
  evidence pack." Plus "**Evidence gate:** acceptance is rejected when required verification is missing
  (ZARC-VER-006)." and a "Release evidence pack" line.
- `docs/architecture/01-context-and-scope.md:10`: "...demonstrate the specification under LAB (G1-G3) and
  selected P profiles (G4-G5)."; `:12` "The first adoptable increment (H0) deliberately exercises the
  engineering exchange on existing hosts without vehicle control"; `:24-25` gives H0=15 and H1=17 rows.
- `G1-C-LAB` exists as a *vocabulary qualifier*, and `20-nfr-allocation.md:18` ties NFR-001 to it.
FINDING: **G0..G5 have no per-gate definition table anywhere**; `Gate` is an uninterpreted enum. H0/H1/D/P/R
are overloaded - they appear in *both* `Scope` and `Gate` and mean "increment"/"document"/"programme"/
"release" only by convention.

**Observed enums in the register (scripted):**
- Scope: P 155, LAB 121, PORT 40, D 29, H1 17, H0 15, R 5 (7/7 used; matches the published
  `docs/verification/requirements-gap-analysis.md:64-72` exactly).
- Gate: G3 109, G2 76, G1 43, G5 35, G4 35, D 29, H1 17, H0 15, G0 15, R 5, **P 3** (11/11 used).
- Scope != Gate in **313/382** rows; the 69 rows where they are equal are the H0/H1/D/R/P ones -
  i.e. increments and document scopes are "gate == scope", product/lab scopes get a G-number.
  Top pairs: (P,G3) 75, (LAB,G1) 40, (P,G2) 39, (P,G4) 35, (LAB,G3) 34, (PORT,G5) 34, (LAB,G2) 32,
  (D,D) 29, (H1,H1) 17, (H0,H0) 15, (LAB,G0) 14, (PORT,G2) 5, (R,R) 5, (P,G1) 3, (P,P) 3.
- Owner: 11 values, heavily skewed: Platform Owner **181/382 (47%)**, Quality 51, Program 48, Product 31,
  AI 18, Safety 17, Security 16, Verification 11, Developer Experience 6, "Safety and Security" 2,
  Tooling 1. `OWNERS` `:71-75` is the full definition; there is **no role-definition document tied to the
  column** (`docs/architecture/03-stakeholders-views.md` describes stakeholder *views*, not owner duties).
  Note "Safety Owner" + "Security Owner" + "Safety and Security Owner" coexist (`:73-74`) - 2 rows use the
  hybrid label while 33 use the split ones.
- Profile (36 distinct values, 74 compound rows joined by ` / `):
  record labels `Core 142`, `Engineering handoff 18`, `Standard governance and interoperability 18`,
  `Public specification 9`; programme labels `Programme / Governance 13`, `/ Adoption 9`, `/ Economics 8`,
  `/ Manufacturing 5`, `/ Supplier 3;` codes `P-PLATFORM 24`, `P-AI 18`, `P-SAFETY 17`, `P-SECURITY 16`,
  `P-VIRTUAL 10`, `P-INTEROP 9`, `P-UPDATE 9`, `P-HPC 8`, `P-TOOLING 7`, plus compounds
  (`P-INTEROP / P-DIAG 6`, `P-PLATFORM / P-POWER 4`, `P-PLATFORM / P-ACCEL 3`, `P-INTEROP / P-SDV 3`,
  `P-INTEROP / P-BROKER 3`, `P-INTEROP / P-LEGACY 3`, `P-INTEROP / P-AAOS 3`, `P-ZONAL 2`,
  `P-PLATFORM / P-CALIBRATION 2`, `P-PLATFORM / P-DATA 2`, and 1 each of `P-PLATFORM / P-PROVIDER`,
  `P-PLATFORM / P-ZBUS`, `P-PLATFORM / P-SMP`, `P-PLATFORM / P-COMPANION`, `P-INDUSTRIAL`,
  `P-INTEROP / P-FLEET`, `P-INTEROP / P-MIGRATION`, `P-SAFETY / P-SECURITY`).
- **FINDING (vocabulary divergence):** validator `PROFILE_CODES` has 26 codes
  (`verify_requirements.py:83-89`); the catalogue `docs/architecture/30-deployment-profiles.md:26-46`
  advertises 21. Diff (scripted): **`P-MANUFACTURING` is a documented profile the register may NOT use**
  (the catalogue line 33 `P-MANUFACTURING | Provisioning, configuration binding and end-of-line`); and
  **6 codes exist only in the validator with no catalogue row: `P-CALIBRATION`, `P-DATA`, `P-POWER`,
  `P-PROVIDER`, `P-SMP`, `P-ZBUS`.** Manufacturing requirements must therefore be carried as the label
  `Programme / Manufacturing` (5 rows) instead of a profile.
- `controlled_profile` (`:138-145`) also enforces **distinctness inside a compound**:
  `all(part in PROFILE_CODES for part in parts) and len(set(parts)) == len(parts)` - so
  `P-INTEROP / P-INTEROP` fails, and any new profile code requires editing the validator
  (`:79-82` says adoption requires "an explicit edit here, in the register and in the service-side copy
  (`src/engineering/services/configuration_applicability.py`)") => **a second copy of the profile enum
  exists in application code**; the new SRS repo must mirror or replace both.

### C-addendum: the REAL vocabulary-selection law is in application code, not the validator

`src/engineering/services/configuration_applicability.py` (370 lines, `RULESET =
"zarc.requirement-selection-rules/1"` at `:11`) interprets `Applicability` with an ordered rule table
that `docs/verify_requirements.py` never checks. Key lines (verified by `grep -n`):
- `:235` `condition, separator, assessment = row["Applicability"].partition(" / ")` - **slot 1 is the
  activation condition, slot 2 the assessment scope**; `partition` (first separator only) means a 3-token
  value is illegal here although the register validator would accept it.
- `:236-237` `_require(condition in conditions and (not separator or assessment in qualifiers),
  f"unknown applicability expression: {row['ID']}")` - strictly *typed*, unlike `verify_requirements.py:539`.
- `:208-229` `status_for()`: `SELECTED:*` -> APPLICABLE / NOT_APPLICABLE / **UNRESOLVED** from the manifest
  feature set; then the literal escape list
  `if condition in ("ALL", "CONFIGURATION", "When the assigned scope is selected"): return "APPLICABLE", "assigned image scope selected", None`;
  then the topology keys `I` / `Z` / `C:UART` / `I:IPC`; then `selected_qualifiers`; then the one
  sentence-long condition. Anything else -> `"UNRESOLVED", "scope-specific allocation or reviewed rationale missing"`.
- `:194-197` derived conditions are hard-coded, not declared in vocabulary.csv:
  `{"EDGE_AI_OR_EXTERNAL_AI": {"EDGE_AI", EXTERNAL_FACT}, "AI": {"EDGE_AI", EXTERNAL_FACT,
  "AI_ASSISTED_DEV", "AI_SAFETY"}, "PRODUCT_LIFECYCLE": {"MANUFACTURING", "SERVICE", "MULTISTAGE_VEHICLE"}}`
  and `:205-206` `if manifest["topology"] == "zonal": selected.add("ZONE")`.
- `:188-192` an implication mentioned only in `Meaning` prose is a **blocker**: "Vocabulary mentions
  AUTOMOTIVE_DIAGNOSTICS but does not define a corresponding activation condition. Do not equate it
  silently."
- `:239-243` allocation class is computed from `Scope` + condition + assessment:
  `portfolio = row["Scope"] == "PORT" or condition == "PORTFOLIO" or assessment == "PORTFOLIO"`;
  `image = (not portfolio and row["Scope"] in scopes and (row["Scope"] != "P" or row["Profile"] in profile_assignments))`
  => **a `Scope=P` row is only image-applicable if its `Profile` value is actually assigned** - the one
  place `Profile` and `Scope` interact mechanically.
- `:256-257` output states are `APPLICABLE / NOT_APPLICABLE / UNRESOLVED`, and
  `candidate_image_result = "HOLD" if blockers or unresolved_image else "REVIEW_REQUIRED"`.

FINDING: the new SRS repo inherits a **two-tier rule system**: the snapshot validator is loose (set
membership only) while the runtime is strict (ordered, typed, derived). Porting the register without
porting `configuration_applicability.py` silently drops the semantics; porting it pins the new repo to
112 hard-coded derived/escape rules.


## G. The validator as law - every rule the new SRS repo must satisfy or relax

Primary law = `docs/verify_requirements.py` (641 lines). All failures go through
`require(condition, message)` (`:126-128`) which raises `ValueError`, caught at `:636` and turned into
`parser.exit(1, ...)` => **fail-fast on the first violation; no aggregated report, no warnings mode.**
CI wiring: `.github/workflows/verify-architecture.yml:29` runs `python3 docs/verify_requirements.py`
(without `--require-approved`); `.github/workflows/smoke-test.yml:37` byte-compiles it.

| # | check | predicate | failure text | line |
|---|---|---|---|---|
| 1 | closed directory | dir listing == FILES + manifest.json + approval.json | "snapshot files differ from controlled inventory" | `:490` |
| 2 | legacy commit immutability | `git rev-parse <commit>^{commit}` equals pinned sha (both baselines) | "historical baseline commit does not resolve" | `:492-494` |
| 3 | legacy tree immutability | `git rev-parse <commit>^{tree}` equals `LEGACY_TREES` | "historical baseline tree changed" | `:495-496` |
| 4 | manifest identity | schema==2, baseline=="requirements", canonical_register, approval_scope, counts==COUNTS, historical_baselines, change_request | "manifest identity, scope, provenance or counts" | `:501-506` |
| 5 | **drift: git blob** | `controlled_file_git_blobs` equals recomputed `git_blob()` of all 9 controlled files | "controlled Git blob mismatch" | `:507-509` |
| 6 | **drift: sha256** | `artifact_sha256` equals sha256 of DOCX and PDF | "artifact SHA-256 mismatch" | `:510-511` |
| 7 | header contract | exact column tuple per file | "header mismatch" | `:317` |
| 8 | field hygiene | every field non-empty, unpadded, no None | "missing, empty, or padded fields" | `:319-320` |
| 9 | census | 7 counts equal COUNTS and vocab length equal 132 | "record count mismatch" | `:516-520` |
| 10 | uniqueness | `record_index` for ID / needs ID / Condition / Clause_ID / Requirement_ID / Verification_ID / Old_ID | "duplicate {key}" | `:308-311` |
| 11 | need enumeration | needs == N01..N54 exactly | "need IDs must be N01-N54" | `:525` |
| 12 | vocabulary kind | (Kind=="activation") == Condition.startswith("SELECTED:") | "vocabulary kind" | `:526-527` |
| 13 | ID + parent/needs | REQ_ID fullmatch, Parent == links[0], links subset + deduped | "ID or needs" | `:532-533` |
| 14 | scope/gate/owner/profile | set membership plus `controlled_profile` | "scope, gate, owner or profile outside the controlled vocabulary" | `:534-536` |
| 15 | method vocabulary | `controlled_method` (split on comma or " and ", one escape sentence) | "unrecognised verification method" | `:537-538`, `:131-135` |
| 16 | applicability subset | token set subset of vocabulary Conditions | "unknown applicability condition" | `:539-540` |
| 17 | status/evidence/normativity | Status == DRAFT iff approval PENDING; Evidence literal "NOT RUN"; "shall" in Requirement | "baseline or normative field" | `:541-542` |
| 18 | clause identity | CLAUSE_ID fullmatch, suffix == Parent_ID, parent present, scope in SCOPES | "clause parent, ID or scope outside the controlled values" | `:545-547` |
| 19 | trace totality | trace key set == register key set | "trace must cover exactly the register" | `:548-550` |
| 20 | **trace anti-drift** | each row == (V-<ID>, register method, "NOT RUN") | "verification method, ID or evidence drift" | `:551-554` |
| 21 | mapping totality | Old_ID set == v1.0.0 register ID set | "historical mapping coverage" | `:555` |
| 22 | successor integrity | successors[0]==Primary_ID, all in register, deduped | "invalid successor" | `:560-561` |
| 23 | disposition biconditionals | (Primary==Old) iff (Old in register); CONSOLIDATED iff Primary!=Old; enums | "invalid mapping disposition" / "unsubstantiated mapping review state" | `:562-566` |
| 24 | stale-diff detection | Statement/Acceptance recomputed IDENTICAL/REVISED against v1.0.0 text | "stale statement comparison" | `:567-570` |
| 25 | DOCX reverse-parse | every Heading3 matching REQ_ID exposes only labels Allocation / Applicability / Requirement / Acceptance / Verification / Stakeholder need / clause heading / Clause acceptance; Allocation must split into exactly 4 ` · `-joined parts; Applicability must contain the marker ". Claim scope: " | "malformed allocation" / "unrecognised field" | `:328-424`, `:385-397` |
| 26 | no unlabelled normative text | `require("  " in text, ...)` for every paragraph of a record; no `w:drawing`/`w:pict` inside a record | "unrecognised paragraph in the record" / "a figure inside a requirement record is not compared" | `:378-385` |
| 27 | supporting tables non-normative | for every other table, joined body must not contain "shall" | "supporting table ... carries normative text" | `:358-363` |
| 28 | exactly two data tables | DOCX tables == {needs, vocabulary}; needs header literal ["Need","Engineering problem to address"]; vocabulary detected by a SELECTED: row | "the document does not contain exactly one needs table and one vocabulary table" | `:348-357`, `:421-422` |
| 29 | DOCX equals register | records equal register minus Status and Evidence | "DOCX requirement text or metadata differs from canonical register" | `:572-575` |
| 30 | DOCX equals clauses/needs/vocab | tuple equality | "DOCX clauses, needs or vocabulary differ from canonical data" | `:576-577` |
| 31 | no dangling identifiers | every REQ_ID/CLAUSE_ID token in body+header+footer resolves, with **one hard-coded exemption: the literal "ZARC-SRS-5"** | "publication references unknown or legacy IDs" | `:578-580` |
| 32 | approval record shape | approval keys exactly {decision, signature}; 10 decision keys; 6 values bound to BASELINE/SCOPE/manifest sha/artifact sha and acceptance_evidence=="NOT RUN" | "approval fields" / "approval/hash binding" | `:430-442` |
| 33 | approval state machine | status in {PENDING, APPROVED}; PENDING forces signature/signer/approved_at/selected_scope null | "pending approval claims assent" | `:443-456` |
| 34 | APPROVED evidence | UTC regex + real calendar instant; non-empty selected_scope; signer regex; armored BEGIN SSH SIGNATURE | 4 distinct messages | `:462-475` |
| 35 | trust anchor | per-baseline file `.github/allowed-signers/requirements`, OpenSSH allowed_signers grammar, key type in 4, base64 >= 32 bytes, bound namespaces | "trust anchor is malformed" / "approval signature check is NOT RUN" | `:148-222`, `:225-254` |
| 36 | signature verify | `ssh-keygen -Y verify -n zarc-requirements-approval` over canonical JSON bytes, 60 s cap | "approval signature rejected" | `:257-293` |
| 37 | `--require-approved` | promotes PENDING into a hard failure | "signed requirements approval is pending" | `:453-454`, `:618` |

**What makes the generated DOCX/PDF authoritative - and the missing generator.** Scripted negative:
`grep -rn "pandoc\|python-docx\|docx" --include=*.py --include=*.yml src .github docs` yields only
`docs/verify_requirements.py:51,572` (reads), `publication/check_terminology.py:242,379-380` (reads text),
`src/website/project_pages.py:273,517` (links + digest). **No code path writes the DOCX or the PDF.**
They are out-of-band binaries made authoritative by rules 5, 6, 29-31 (and by the PDF verifier below).
=> FINDING: the master-SRS repo either ships a real generator or inherits an un-reproducible normative
publication whose only integrity control is a digest.

**Register-republish ordering** is enforced only indirectly but tightly: editing any CSV breaks rule 5
(git blob), rule 32 (`manifest_sha256`), rules 29-30 (DOCX equality) and the PDF verifier simultaneously;
`README.md:13` states the intent ("The register governs their normative catalog. The validator compares
the Word requirements verbatim to the controlled CSV fields. Differences fail CI. Edit the register and
regenerate the publications under controlled change").

**PDF law (separate tool):** `src/engineering/tooling/publication/verify_publications.py`
- `:118-121` `headings = re.finditer(r"^\s*(" + REQ_ID + r")\s*\nAllocation ", text, re.M)` and
  `if actual_ids != expected_ids: errors.append("PDF requirement heading inventory/order differs from
  controlled register")` => **row ORDER is normative.**
- `:134-149` rebuilds the exact field sequence per record, including
  the composed Applicability sentence and the clause lines, then `same_text()`.
- `:112-115` strips only whitelisted page furniture; `:140-146` hard-codes the SRS chapter outline
  (headings "6.[2-7] Independent supplier handoff / Independent supplier exchange / Stable specification /
  Embedded reference / Selected deployment profiles / Portfolio outcomes / Formal recognition" and
  "7. Definitions and authority"). FINDING: **the PDF verifier embeds this document's table of contents**;
  a master SRS with a different structure must rewrite the tool.
- `:205-210` the cover must state the current approval/acceptance state, else "PDF cover must be updated
  for the changed approval or acceptance state".
- `:239-241` "The verdict is front-end sensitive by construction" - it prints which `pdftotext` front-end
  earned the green run (`frontend_identity():18`, `locked_poppler_version():255`).

**Naming/SPDX law for the new repo:**
- `docs/verify_requirements.py:1-2` is itself SPDX-tagged (MIT + named copyright holder); the tooling
  modules are Apache-2.0 (`check_terminology.py:2`) => **the register and the tooling have different
  licenses in the same repo.**
- `REUSE.toml` has 7 annotation blocks; scripted negative: **none of them lists `docs/requirements/**`**,
  so the two publication binaries are covered only by whatever the REUSE scan tolerates elsewhere.
- filename law `check_terminology.py:509-519`: source stems `[a-z0-9_]+`; document-style names must match
  `(?:ADR|DD|ICD|VIEW)-[A-Z0-9]+(?:-[a-z0-9]+)*\.(md|csv|json|mmd|svg)` or the generic
  `[a-z0-9]+(?:[.-][a-z0-9]+)*`; deviations need a naming-exception entry carrying
  path/reason/owner/requirement with requirement in {exact, package-name, git-metadata, license-metadata}
  (`:466-467`). FINDING: `Master_SRS.docx` (uppercase + underscore) fails; only lowercase dashed names pass.

**Cross-record approval vocabulary:** `src/engineering/tooling/governance/approval_vocabulary.py:1-28`
exists because `docs/architecture/baseline.json` recorded `maintainer_approval.status = APPROVED` while
`docs/requirements/approval.json` recorded PENDING and "every one of the 380 register rows still read
Status = DRAFT / Evidence = NOT RUN". It splits
`FORMAL_APPROVAL_STATES = ("PENDING","APPROVED")` (`:43`) from
`OWNER_DIRECTION_STATES = ("OWNER_DIRECTION_CONFIRMED","OWNER_DIRECTION_WITHDRAWN")` (`:49`) and
"refuses any pairing where the architecture baseline implies a formal approval that the controlled record
does not carry" (`:21-24`). FINDING: **the word APPROVED is banned as a cross-document synonym**; a new
master SRS needs the same two-domain vocabulary or it reintroduces the defect.

## I. GAP ANALYSIS - measured over the register as data

Match predicates (they change the answers, so state them):
- **hard** = term present in the `Requirement` cell (the normative sentence itself);
  **soft** = present in any of `Requirement | Acceptance | Applicability | Profile`.
  Collected by three read-only probe scripts, which are not shipped with the register; the counts in this file are the record.
- **Every one of the 382 rows is a real requirement, not a prose fragment**: rule 17
  (`verify_requirements.py:541-542`) forces `"shall" in row["Requirement"].casefold()` for all 382, so a
  hard hit is always a normative sentence. Only soft-only hits are weak signal.
- **Substring false positives found and excluded**: case-insensitive `DDS` hits the word "adds"
  (`grep -oin ".\{12\}dds.\{12\}" docs/requirements/requirements.csv` -> `bundle. H1 adds verificatio`,
  `developer adds benign serv`); case-sensitive `grep -o "DDS"` -> **0**. Reported as 0, not 1.
  Same zero check for `\$id` (0), `OAIF` (0), `Studio` (0), `MQTT` (0); `SOME/IP` appears 4 times.
- **new vs inherited**: 265 mapping Old_IDs survive into the register, so `382 - 265 = 117` rows are new.
  New-row namespaces: ENG 35, STD 18, OUT 16, TEC 12, R3-AD 4, R3-GV 4, PRF 3, INT 3, R3-CO 3, R3-EC 3,
  EVD 3, GOV 3, DX 2, SAF 2, SEC 2, R3-CH 1, R3-SU 1, R3-VE 1, ADP 1.

| term | hard | soft | namespaces of hard hits | verdict |
|---|---|---|---|---|
| interface | 21 | 33 | ADOPT 5, SUP 4, VER 2, SVC 2, R3-GV 1 | thin; only 3 rows in the `INT` namespace |
| schema | 15 | 22 | STD 3, ADOPT 3, CON 2, SVC 2, R3-CO 1 | thin |
| `$id` | 0 | 0 | - | **absent**: no schema-identity requirement exists |
| bind / binding | 16-18 | 19 | CON 4, STD 3, PL 3, NET 3, INT 1 | thin; hits assert "a binding exists", never a binding grammar |
| interoperab | 6 | 25 | ENG 1, INT 1, STD 1, PL 1, ASR 1, ADOPT 1 | near-absent (19 of 25 soft hits are the `SELECTED:INTEROPERABILITY` token) |
| OAIF | 0 | 0 | - | **absent** (587 `Repository=OAIF` rows only in the governance task register) |
| Studio | 0 | 0 | - | **absent** (2201 `Repository=ZARC-Studio` task rows, 71 STU mirrors, 0 requirements) |
| SDK | 6 | 8 | ADOPT 3, PL 1, TEC 1, DX 1 | thin; `ZARC-DX-001` is the only SDK-shaped statement |
| plugin / extension | 1 | 1 | R3-CO 1 | **absent** (`ZARC-R3-CO-02` alone: "extension namespaces, mandatory capability handling and deprecation windows") |
| transport | 7 | 13 | CON 4, RT 1, SYS 1, PL 1 | thin, 0 new rows |
| protocol | 3 | 11 | ENG 1, VER 1, NET 1 | near-absent |
| DDS / MQTT / bus family | 0 | 0 | - | **absent**: CAN, CAN XL, FlexRay, LIN, SOME/IP, DoIP, Ethernet, TSN, T1S, zbus, SOC_IPC, ADVANCED_NETWORK exist ONLY as `SELECTED:*` vocabulary tokens |
| API | 6 | 6 | ADOPT 2, TEC 1, CON 1, PL 1, SUP 1 | thin |
| endpoint | 1 | 5 | NET 1 | near-absent |
| i18n / localisation | 3 | 3 | ADOPT 1, SUP 1, GOV 1 | near-absent, and all three are about human-language documentation |
| licence / SPDX / REUSE | 15 | 30 | SUP 3, TEC 2, ENG 2, VER 1, R3-AD 1 | medium; but `SPDX` and `REUSE` literally appear **0** times in the register |
| sign / approve / baseline | 67 | 142 | ADOPT 17, ASR 9, RT 7, ENG 6, HOST 5 | dense yet mis-aimed: the word `signature` occurs in **0** Requirement cells |
| simulator / simulation | 9 | 27 | PL 2, VER 2, ENG 2, ADOPT 1, DX 1 | present-thin |
| firmware | 5 | 7 | ADOPT 3, PL 1, ASR 1 | thin |
| hardware | 14 | 29 | ASR 3, SYS 2, ADOPT 2, PRF 1, R3-AD 1 | present, no namespace of its own |
| security / TARA / SBOM | 13 | 23 | ASR 6, SEC 2, GOV 1, TEC 1, ADOPT 1 | thin; `TARA` 1, `SBOM` 1, `certif` 1, and the `SEC` namespace holds 2 rows |
| AI / agent / model | 32 | 43 | ADOPT 16, VER 3, OUT 3, STD 2, ENG 2 | dense-ish, 16 of 32 are adoption narrative |
| performance / latency / boot | 49 | 76 | RT 11, ADOPT 7, ASR 5, SVC 3, SYS 3 | dense, but zero numeric budgets in the register |
| implementation | 12 | 17 | STD 4, PL 2, CON 2 | thin |
| design | 5 | 6 | VER 3 | thin |
| governance | 1 | 31 | GOV 1 | near-absent as a statement (31 soft hits are profile labels) |
| CLI | 2 | 2 | TEC 1, DX 1 | near-absent |
| IDE | 1 | 1 | DX 1 | **absent** |
| conformance | 21 | 28 | PRF 3, STD 3, R3-CO 2 | present |
| process / workflow | 24 | 57 | ADOPT 7, TEC 3, ENG 3 | present |

**Why "interface" reads denser than it is.** The interface *model* lives in the architecture register, not
the SRS. `docs/architecture/interfaces.csv` = **28 rows** (`INT-001..INT-028`), columns
`Interface_ID, Name, Provider, Consumer, Purpose, Data_Content, Protocol_Binding, Interaction_Pattern,
Timing, Error_Behaviour, Security, Compatibility, Availability, Verification, Requirements, ICD_Ref`.
Its `Requirements` column carries the reverse links (`INT-001` -> `ZARC-CON-001;ZARC-PL-011;ZARC-PL-018`;
0 of 28 empty) and all 28 have an `ICD_Ref`. Namespace law from `docs/architecture/conventions.md`:
"`INT-###` | Interface | interfaces.csv". The trace mirror confirms the edge volume:
`docs/traceability/mappings/requirements-to-architecture.csv` = 1728 rows,
`Kind: INTERFACE 467, CAPABILITY 428, ADR 428, COMPONENT 405` over 428 obligations.
- FINDING: `Protocol_Binding` is **free prose** (28 distinct strings, e.g. "Binding-neutral API; transport
  selected by deployment", "Internal API plus manifest declarations", "CLI and library API") with **no
  protocol enumeration and no validator**. That is mechanically why `protocol`, `binding` and `DDS` cannot
  be counted as requirements today: the binding decision was moved into an unvalidated CSV cell.

## J. Verdict - absent / thin / dense, and the namespaces a master SRS must add

**Absent (0-1 hard hits):** `$id` 0, `OAIF` 0, `Studio` 0, `DDS` 0, `MQTT` 0, `IDE` 1,
`plugin/extension` 1, `endpoint` 1, `governance` 1, `TARA` 1, `SBOM` 1, `certification` 1,
and `signature` 0 despite the SSH approval machinery in the same directory.
**Thin (3-18):** interoperab 6, protocol 3, i18n 3, firmware 5, API 6, SDK 6, transport 7, simulator 9,
implementation 12, security 13, hardware 14, schema 15, bind/binding 16, design 5.
**Dense:** sign/approve/baseline 67, performance 49, document-record 41, profile-as-word 35, AI 32,
tooling 26, process/workflow 24, conformance 21, interface 21.
**Structural bias, quantified:** ADOPT 72 + ENG 35 + CON 30 + RT 29 + SVC 25 + ASR 21 = **212 of 382 rows
(55.5%)** are adoption / engineering-exchange / runtime-service content, while `INT` 3 + `SEC` 2 +
`SAF` 2 + `DX` 2 + `GOV` 3 + `PRF` 3 = **15 rows (3.9%)** cover interfaces, security, safety, developer
experience, governance and profile claims as their *own* subject. The register is a programme-and-exchange
SRS with a product section bolted on.

Proposed namespaces (all accepted unchanged by `REQ_ID` at `verify_requirements.py:35`, which already
permits multi-segment and any digit width, so adding a namespace needs **no validator edit**):

| NS | domain | rows to add | reasoning anchored in the measurements above |
|---|---|---|---|
| `IFC` | universal interface model | 60-72 | 3 rows for 28 architecture interfaces and 467 interface edges. Needs identity, versioning, direction, error mapping, security, compatibility per interface family (2-3 rows x ~24 families). Largest single hole. |
| `SCH` | schema, `$id`, type system | 24-30 | `$id` 0, schema 15, decoder bounds carried by one row (`ZARC-CON-023` + NFR-015). Covers canonical type language, schema identity/resolution, edition pinning, nested/enum/packed representation. |
| `BND` | binding grammar per protocol | 40-50 | binding 16, protocol 3, DDS 0, MQTT 0. One row set per admitted binding: CAN/CAN FD, CAN XL, FlexRay, LIN, Ethernet, TSN, 10BASE-T1S, SOME/IP, DoIP, DDS, MQTT, zbus, SoC IPC. The vocabulary already carries ~12 of these as `SELECTED:*` with no requirement behind 9 of them. |
| `IOP` | interoperability + conformance | 24-30 | interoperab 6. `P-INTEROP` is applied to 29 rows but never specified; `ZARC-STD-036` (two independent implementations) is the only conformance semantics. |
| `STU` | Studio (tooling/UX journeys) | 30-40 | Studio 0 rows vs 2201 Studio task rows and 71 STU mirror obligations recorded only in `docs/governance/master-task-register.csv`. A master SRS must either state them or declare them out of scope. |
| `OAI` | OAIF / external standard alignment | 12-18 | OAIF 0 rows vs 587 OAIF task rows and `docs/upstream/oaif-2.0.0/**`; `docs/architecture/29-external-alignment.md` is prose with no register anchor. |
| `GOV` extend | governance and approval | +18-24 (3 to ~24) | `signature` 0 rows, yet `verify_requirements.py:108-293` is an entire signing regime; `SPDX`/`REUSE` 0 rows. Baseline amendment, signer admission/revocation, immutable tag, digest pinning, license obligations. |
| `IMP` | implementation / realization | 20-26 | implementation 12 (all inherited); `master-rtm.schema.json` reports `implementation_status` with no requirement anchor and states FULLY_IMPLEMENTED is "Never used by this generator". |
| `SEC` extend + `SBM` | security detail | 20-24 (SEC 2 to ~22, SBM 8-12) | TARA 1, SBOM 1, certification 1, `SEC` namespace 2 rows. Identity, access, verified boot, update, monitoring, SBOM, TARA are currently only `P-SECURITY`/`SELECTED:*` tokens. |
| `PRB` | performance budgets | 18-24 | performance 49 but no numeric value anywhere; the 27 `NFR-###` rows in `20-nfr-allocation.md` have no register ID and no `trace.csv` row. Promote them to `ZARC-PRB-###` (each automatically needs a `V-ZARC-PRB-###` trace row, rule 19) or add an `NFR_ID` column, which breaks the header contract at `:317`. |
| `HW` | hardware platform | 12-16 | hardware 14 scattered over 6 namespaces; `07-hardware-architecture.md` has no register counterpart. |
| `LOC` | locale / presentation | 6-10 | i18n 3, all about documentation language rather than product locale. |

Sum: **roughly 285-355 new rows (382 to about 700)**, weighted to IFC/SCH/BND/IOP/STU/GOV, because those
are the domains the current register speaks about only in *applicability tokens* instead of requirements.

Hard constraints any new row inherits (must be satisfied or deliberately relaxed):
1. `re.fullmatch(REQ_ID, ID)` and uniqueness (`:35`, `:532`, `:521`).
2. `"shall"` in `Requirement`; `Status` forced to `DRAFT` while approval is PENDING; **`Evidence` forced
   to `NOT RUN`** (`:541-542`) - so the master SRS cannot record executed evidence without editing `:541`.
3. `Parent` must equal the first `Stakeholder_needs` token and every need must be in `N01..N54`
   (`:532-533`, `:525`) - a new domain usually needs a new need, which **requires editing `:525`**.
4. Only 7 Scopes, 11 Gates, 11 Owners, 26+4+5 Profiles, 6 Methods, 112 conditions and 20 qualifiers
   (`:69-101`) - every new domain that needs a new profile, owner or method must edit the validator
   **and** `src/engineering/services/configuration_applicability.py:55-69` (duplicate enum, verified).
5. Exactly one `trace.csv` row per requirement with `Verification_ID = "V-" + ID` and identical `Method`
   (`:548-554`).
6. DOCX reverse-parse equality (`:572-577`) and PDF order-sensitive record equality
   (`verify_publications.py:118-121`) - so new rows must be republished, and the PDF verifier hard-codes
   the existing chapter outline.
7. Census numbers in `manifest.json` and `verify_requirements.py:63-68` must change together (rule 9) or
   the run fails with "record count mismatch" / "manifest identity, scope, provenance or counts".

## Traceability layer (derived, regenerable - the only part of the model with a generator)

`docs/traceability/README.md`: "Generated directory. Every file under `reports/`, `mappings/` and
`manifest.json` is rewritten by `python -m engineering evidence master-rtm` and verified by
`... --check`, which fails when a committed file no longer matches the controlled registers."
- Inputs are sha256-pinned in `docs/traceability/manifest.json:inputs` (15 files, including
  `docs/governance/master-task-register.csv` and `simulation/evidence-claims.json`), with a top-level
  `input_digest: sha256:edf3c7425f3914be60dea7da2cbcb3cdee69a6eaaf1113195e185d1d69114c7b`.
- Matrix: **589 rows x 57 columns** (scripted), row classes BASELINE_REQUIREMENT 382 / BASELINE_CLAUSE 46
  / CROSS_REPO_CANDIDATE 161 (README "71 ZARC-Studio `STU-*`, 90 OAIF `OAIF-REQ-C*` candidate rows").
- Published metrics that prove the evidence gap (`reports/traceability-metrics.md`):
  `executed_verification_coverage 0/382 = 0.0%`, `evidence_integrity 0/382 = 0.0%`,
  `integration_verification_coverage 0/382 = 0.0%`, while
  `architecture_allocation_coverage 428/428` and `stakeholder_need_traceability 54/54`.
- `schema/master-rtm.schema.json` `invariants` forbids promotion: "No row may carry an executed
  actual_result, a linked evidence location or checksum, or FULLY_IMPLEMENTED / FULLY_VERIFIED status
  while the registers record none." and "Every field is either a vocabulary value from this contract or
  the single hyphen '-'." - the **hyphen-as-null convention is a second, different null model** from the
  register's zero-null rule (`verify_requirements.py:319`). FINDING: the new SRS repo must pick one.
- `parent_requirement_id` in that schema is documented as "Reserved for hierarchical requirement nesting;
  '-' while the baseline register has no requirement-level parents" - the register model has **no
  requirement tree by design**, confirmed by measurement (0/382).

## Counts

Scripts (read-only, held outside this repository; every count below records the output they produced):
`survey.py` (per-column distribution + namespaces), `survey2.py` (parent chains, clauses,
vocabulary dump), `survey3.py` (applicability arity, vocabulary use, trace, mapping),
`survey4.py` + `gap.py` + `gap2.py` (gap terms).

```text
$ wc -l docs/requirements/*.csv
    47 docs/requirements/clauses.csv            -> 46 data rows
    55 docs/requirements/needs.csv              -> 54 data rows
   268 docs/requirements/requirement-id-mapping.csv -> 267 data rows
   383 docs/requirements/requirements.csv       -> 382 data rows
   383 docs/requirements/trace.csv              -> 382 data rows
   133 docs/requirements/vocabulary.csv         -> 132 data rows
```

```text
$ python survey.py | sed -n '/NAMESPACES/,$p'
     72 ADOPT   35 ENG   30 CON   29 RT   25 SVC   21 ASR   19 VER   19 PL   18 STD   16 OUT
     16 SYS     15 HOST  12 TEC   10 SUP    9 NET    4 R3-AD  4 R3-GV  3 PRF   3 INT    3 R3-CO
      3 R3-EC    3 EVD    3 GOV    2 DX     2 SAF    2 SEC    1 R3-CH  1 R3-SU 1 R3-VE 1 ADP
total namespaces 30
REQ_ID regex fullmatch counts Counter({True: 382})
```

```text
$ python survey.py   (column nulls, first 8 columns)
### ID: distinct=382 blank=0 unpadded=0        ### Parent: distinct=51 blank=0 unpadded=0
### Scope: distinct=7  blank=0 unpadded=0      ### Gate: distinct=11 blank=0 unpadded=0
### Owner: distinct=11 blank=0 unpadded=0      ### Profile: distinct=36 blank=0 unpadded=0
### Applicability: distinct=140 blank=0        ### Claim_scope: distinct=4 blank=0
   Claim_scope: 'Profile configuration' 157, 'Core configuration' 140, 'Portfolio' 67,
                'Public specification or selected profile' 18
   Scope: P 155, LAB 121, PORT 40, D 29, H1 17, H0 15, R 5
   Gate: G3 109, G2 76, G1 43, G5 35, G4 35, D 29, H1 17, H0 15, G0 15, R 5, P 3
   Owner: Platform 181, Quality 51, Program 48, Product 31, AI 18, Safety 17, Security 16,
          Verification 11, Developer Experience 6, Safety and Security 2, Tooling 1
   Status: 382 'DRAFT'      Evidence: 382 'NOT RUN'
```

```text
$ python survey2.py | head -20
rows whose Parent is itself a requirement ID: 0
rows whose Parent is a need id: 382
needs total 54 used as Parent: 51
needs never first-parent: ['N44', 'N48', 'N49']
needs referenced anywhere in Stakeholder_needs: 54
max needs per req: 9 distribution Counter({1:175, 2:139, 3:51, 4:6, 7:4, 6:3, 8:2, 9:1, 5:1})
clause rows 46 distinct parents 46
parents not in req: []
clause scope dist Counter({'D': 22, 'H1': 12, 'P': 11, 'R': 1})
suffix numbering Counter({'1': 46})
needs id pattern Counter({True: 54})
Kind dist Counter({'activation': 112, 'qualifier': 20})
conditions NOT starting SELECTED: but Kind=activation: []
```

```text
$ python survey3.py
tokens per Applicability: {2: 347, 1: 35}
rows where token2 is NOT a qualifier: 0
rows where token1 IS a qualifier: 166
single-token applicability rows: 35   (e.g. ZARC-PRF-003 'ALL', ZARC-GOV-001 'PORTFOLIO')
activation conditions DECLARED: 112  USED: 112  UNUSED: 0
qualifiers DECLARED: 20  USED: 20  UNUSED: []
trace rows 382 distinct Requirement_ID 382
Verification_ID == 'V-'+Requirement_ID: 382
trace Method == req Verification_method: 382 ; orphan trace rows: []
Evidence dist: Counter({'NOT RUN': 382})
Method dist: Counter({'Test and Inspection':137,'Review and Analysis':83,'Analysis and Test':29,
 'Test and Analysis':27,'Review and Test':22,'Independent review and test when the acceptance criterion
 specifies a fixture':18,'Test and Simulation':18,'Analysis, Test and HIL':17,'Test and Review':11,
 'Simulation':10,'Test':6,'Review':3,'Test and HIL':1})
Disposition: Counter({'RETAINED_ID':252,'REALLOCATED':13,'CONSOLIDATED':2}) ; Review PENDING 267
Statement REVISED 267/267 ; Acceptance IDENTICAL 168 / REVISED 99 ; Primary==Old 265 ; multi-successor 13
CONSOLIDATED: [('ZARC-VER-007','ZARC-VER-021'), ('ZARC-SUP-002','ZARC-ASR-008')]
```

```text
$ grep -o "DDS" docs/requirements/requirements.csv | wc -l        # case-sensitive
0
$ grep -oin ".\{12\}dds.\{12\}" docs/requirements/requirements.csv | head -2
bundle. H1 adds verificatio
 developer adds benign serv
$ for t in OAIF Studio '\$id' MQTT; do echo -n "$t: "; grep -oi "$t" docs/requirements/*.csv | wc -l; done
OAIF: 0   Studio: 0   \$id: 0   MQTT: 0
$ grep -oi "SOME/IP" docs/requirements/requirements.csv | wc -l
4
```

```text
$ python -c "diff of validator PROFILE_CODES vs 30-deployment-profiles.md"
validator PROFILE_CODES 26 ; catalogue codes 21
IN CATALOGUE NOT VALIDATOR: ['P-MANUFACTURING']
IN VALIDATOR NOT CATALOGUE: ['P-CALIBRATION','P-DATA','P-POWER','P-PROVIDER','P-SMP','P-ZBUS']
compound Profile rows: 74 ; rows where Scope != Gate: 313
```

```text
$ (cd src && python -m engineering.tooling.verification.requirements_quality | jq .counts)
{"CONFIGURATION_OR_AUTHORITY_REFERENCE": 225, "CONTEXT_QUALIFIER": 14, "SHORT_ACCEPTANCE": 74}
records 428 (382 requirements + 46 clauses); clean (no signal) 156
```

```text
$ python -c "master-rtm + mappings census"
master-rtm rows 589 cols 57 ; row_class BASELINE_REQUIREMENT 382 / CROSS_REPO_CANDIDATE 161 / BASELINE_CLAUSE 46
actual_result Counter({'NOT RUN': 589}) ; evidence_status Counter({'MISSING': 589})
verification_status NOT_EXECUTED 428 / NOT_PLANNED 161 ; implementation_status PARTIALLY_IMPLEMENTED 334 / NOT_ANALYZED 161 / '-' 94
needs-to-requirements.csv 706 | requirements-to-architecture.csv 1728 | requirements-to-clauses.csv 46
requirements-to-evidence.csv 428 (In_Tree_Binding NONE 428, Evidence_Status MISSING 428)
requirements-to-source.csv 987 | requirements-to-tests.csv 3036 (UNIT_SELECTOR 1780, CANDIDATE_TEST_PATH 719, WORKFLOW_TEST_REF 537)
architecture mapping Kind: INTERFACE 467, CAPABILITY 428, ADR 428, COMPONENT 405 ; distinct INT values 29 incl '-'
```

```text
$ python -c "governance task register"
master-task-register.csv rows 9896 ; Repository ZARC 7091 / ZARC-Studio 2201 / OAIF 587 / Cross-repository 17
column 'Requirement IDs' non-empty: 0/9896      column 'Evidence' non-empty: 58/9896
Dependencies non-empty 4384/9896 ; Acceptance Criteria 9896/9896
```

```text
$ grep -c "^\[\[annotations\]\]" REUSE.toml ; grep -c "docs/requirements" REUSE.toml
7
0
```
EOF marker check: this census wrote no file in any measured repository; it is read-only by construction.

### G-addendum: the single hard-coded ID exemption is a version-string collision

`ZARC-SRS-5` occurs **nowhere in `docs/` except `verify_requirements.py:579-580`**
(scripted `grep -rn "ZARC-SRS-5" docs/` -> 2 hits, both the whitelist). Reading the DOCX text
(`python -c` over `word/document.xml`, tag-stripped) gives its origin verbatim:

```text
ZARC 5.0.0 Software Requirements Specification Terminology revision - pending approval
Document identity  ZARC-SRS-5.0.0   Review status  Terminology revision; requirements approval is pending
```

So `REQ_ID` at `:35` matches the substring `ZARC-SRS-5` inside the cover's document-identity token
`ZARC-SRS-5.0.0`, and the exemption exists only so the **cover page does not fail the dangling-identifier
check**. FINDING / hazard for the new repo: any master-SRS cover identity shaped `ZARC-<NS>-<digits>...`
collides with `REQ_ID` and must be whitelisted in code; a master SRS should adopt an identity form outside
the requirement grammar (e.g. no `ZARC-` prefix, or a non-numeric final segment).
Related: the publication's cover also states version **5.0.0** while
`verify_requirements.py:3` calls itself "Verify the 3.0.0 requirements snapshot", `BASELINE = "requirements"`
(`:22`), and `21-vv-strategy.md:57` refers to "the 5.1.0 lane" - the register baseline (3.0.0) and the SRS
document version (5.0.0) are **two different numbering systems with no mapping rule**.

## Appendix: vocabulary.csv verbatim (132 rows, in file order)
Source of truth: `docs/requirements/vocabulary.csv` (`Condition,Meaning,Kind`). Kind is validated onlyby the `SELECTED:` prefix test (`verify_requirements.py:526-527`).

### Kind = qualifier (run of 16 rows, vocabulary.csv rows 2-17)
- `ALL` = Applicable at the row's assigned allocation scope, not every image by default; conditional subcases require approved rationale and unresolved applicability remains OPEN.
- `ALL_PROFILES` = Every approved profile in the assigned scope.
- `ASSESS_CHANGE` = Change-impact assessment capability and its allocated workflow.
- `Any one of the selected safety, safety-communication or cybersecurity scopes` = Each admitted domain gets a scoped record and its own authority and evidence.
- `C:UART` = Companion profile with admitted UART link.
- `CONFIGURATION` = Every admitted configuration within its allocated scope; selected technical children retain their separate applicability.
- `Explicit selection required` = Allocate the specific capability described in the requirement before applying it.
- `G1-C-LAB` = Benign companion lab allocation only.
- `I` = Integrated real-time island profile.
- `I:IPC` = Integrated island with selected interprocessor communication.
- `INSPECT` = Read-only inspection capability and its allocated workflow.
- `PORTFOLIO` = Project reference portfolio or governance review; cannot be disabled by an individual target profile.
- `PRODUCT_PROGRAM_OR_ENGINEERING_WORKFLOW` = The approved product programme or engineering workflow.
- `REFERENCE` = The exact engineering reference configuration.
- `REFERENCE:NATIVE_ZEPHYR` = Native Zephyr reference embedded target or SDK as applicable; other providers require separate explicit admission. No universal OS mandate.
- `RELEASE` = Each supported release at its declared scope; no qualification implied.

### Kind = activation (rows 18-129)
- `SELECTED:ACCELERATOR` = Delegated DSP, NPU, GPU or specialized accelerator used.
- `SELECTED:ACTUATORS` = Allocated physical actuator service present.
- `SELECTED:ADVANCED_NETWORK` = CAN XL or FlexRay binding admitted.
- `SELECTED:AI` = Derived from selected local AI, external advisory AI, AI-assisted development or AI safety scope; not a separate feature switch.
- `SELECTED:AI_ASSISTED_DEV` = AI-generated engineering artifacts included in controlled lifecycle.
- `SELECTED:AI_SAFETY` = Safety-related AI allocated; implies SAFETY_SCOPE and local or external AI.
- `SELECTED:ASSESS_CHANGE` = Selected Assess Change profile for a declared change and evidence workflow.
- `SELECTED:BROKER` = Trusted host mediation; implies HOST and TRANSPORT.
- `SELECTED:CALIBRATION` = Versioned calibration or approved measurement/calibration service; allocate each subcase.
- `SELECTED:CAN` = Physical CAN or CAN FD selected.
- `SELECTED:CANCELLATION` = Service supports cancellation of admitted requests.
- `SELECTED:CAN_DIAGNOSTICS` = ISO-TP diagnostic profile; implies CAN, AUTOMOTIVE_DIAGNOSTICS and TRANSPORT.
- `SELECTED:COLLABORATIVE_ENGINEERING` = Engineering artifacts are exchanged across separate organization access domains; allocate rights and responsibility before exchange.
- `SELECTED:COMMERCIAL_PILOT` = Comparative supplier development-effort pilot; implies INDUSTRY_PILOT.
- `SELECTED:COMMERCIAL_SERVICE_PILOT` = A scoped commercial/off-highway service pilot is approved by responsible partner; no generic fleet uptime guarantee.
- `SELECTED:COMPONENTS` = Reusable typed application component admitted, including a single component.
- `SELECTED:COORDINATED_UPDATE` = Coordinated multi-node update; implies UPDATE and versioned dependencies.
- `SELECTED:CO_SIMULATION` = Versioned FMI or equivalent co-simulation interface selected.
- `SELECTED:CYCLIC_SIGNALS` = Cyclic signal exchange allocated; implies applicable signal transport.
- `SELECTED:DATA` = Typed data transformation across representation boundaries.
- `SELECTED:DECOMMISSION` = Product replacement, retirement or data/identity disposition workflow allocated.
- `SELECTED:DIAGNOSTICS` = Diagnostic event manager or diagnostic operation/session service; allocate subcases.
- `SELECTED:DISTRIBUTED_FUNCTION_CHAIN` = An allocated application/function chain crosses multiple execution or communication boundaries; define chain identity and allocated budgets.
- `SELECTED:DMA` = DMA or shared-memory transfer used.
- `SELECTED:DOIP` = Diagnostics over IP admitted; implies AUTOMOTIVE_DIAGNOSTICS, applicable Ethernet and TRANSPORT.
- `SELECTED:DOMAIN_PACK` = Reusable domain reference pack selected.
- `SELECTED:EDGE_AI` = On-device model inference selected.
- `SELECTED:EDGE_AI_OR_EXTERNAL_AI` = Derived OR of on-device inference and external AI advisory input; never a separate toggle.
- `SELECTED:ETHERNET` = Ethernet binding admitted, including edge Ethernet.
- `SELECTED:EVENTS` = Event notification or subscription interface allocated.
- `SELECTED:EXISTING_SYSTEM_IMPORT` = Legally authorized import of existing engineering descriptions, with declared semantics and loss handling.
- `SELECTED:EXTERNAL_OPERATIONS` = External typed operation or request interface exposed.
- `SELECTED:FIELD_REPRODUCTION` = Authorized field/service issue reproduction is selected; includes data/privacy allocation and an approved reproduction scope.
- `SELECTED:FLEET` = Fleet-facing host integration selected; implies HOST and allocated transport.
- `SELECTED:FUNCTION_INHIBITION` = Diagnostic function-availability/inhibition policy allocated.
- `SELECTED:GROUPED_SIGNALS` = Coherent grouped signal representation or exchange allocated.
- `SELECTED:HARDWARE_TIMING` = Hardware-triggered acquisition or output timing allocated.
- `SELECTED:HOST` = Host adapter or host-facing service selected.
- `SELECTED:IMPACT_SELECTION` = A workflow proposes to reduce regression execution using change-impact selection; applies before any reduction of mandatory verification.
- `SELECTED:INDUSTRIAL` = Industrial or off-highway integration contract selected.
- `SELECTED:INDUSTRY_PILOT` = External industry partner evaluation agreed.
- `SELECTED:INSPECT` = Selected Inspect profile for authorized local engineering exports.
- `SELECTED:INTENDED_FUNCTIONALITY_SAFETY` = The product owner allocates intended-functionality safety contribution to ZARC; applicable licensed-standard and qualified review required.
- `SELECTED:INTEROPERABILITY` = A peer capability/profile is selected for independent interoperability claim; derive from actual selected protocol and interface contracts.
- `SELECTED:ISOLATION` = Protection or isolation allocation requires enforcement.
- `SELECTED:LIN` = Physical LIN profile selected.
- `SELECTED:LOCKSTEP` = Lockstep or split-lock configuration allocated.
- `SELECTED:MANUFACTURING` = Factory provisioning/end-of-line scope; implies SOFTWARE_INVENTORY for traceable units.
- `SELECTED:MEMORY` = Special target memory placement or initialization constraints apply.
- `SELECTED:MIXED_CRITICALITY` = Different criticality allocations share resources; implies ISOLATION and applicable SAFETY_SCOPE.
- `SELECTED:MULTISTAGE_VEHICLE` = Selected multistage, bodybuilder or retrofit vehicle configuration; product-level responsibilities and selected update/service allocation.
- `SELECTED:MULTI_APP` = At least two independently allocated consolidated applications; implies COMPONENTS and resource enforcement.
- `SELECTED:NETWORK_MANAGEMENT` = Network availability, sleep or wake policy allocated.
- `SELECTED:NETWORK_SECURITY` = Selected network-protection provider/profile allocated.
- `SELECTED:NUMERIC` = Portable numerical algorithm has precision/overflow constraints.
- `SELECTED:OBSERVATIONS` = Versioned external observations exposed; derive from interface contract.
- `SELECTED:ORDERED_SAMPLES` = A selected stream declares sequence ordering or freshness across a producer epoch; unordered delivery remains governed by its admitted contract. Derive from the resolved port and transport contracts.
- `SELECTED:OTHER_EXECUTION_PROVIDER` = An execution provider outside native Zephyr is proposed for admission; no supported provider inferred before evidence.
- `SELECTED:PACKED_SIGNALS` = External packed frame/signal mapping selected.
- `SELECTED:PARALLEL_INTEGRATION` = Two or more independent parties or branches revise controlled engineering inputs for one selected integration.
- `SELECTED:PARTNER` = Supplier customer-variant/IP integration deliverable selected.
- `SELECTED:PERCEPTION` = Raw perception or related supervision allocated across compute domains.
- `SELECTED:PERIPHERALS` = Physical peripheral interface selected.
- `SELECTED:PERSISTENCE` = Persistent configuration, state or block storage allocated.
- `SELECTED:PERSONAL_DATA_OR_PRIVACY` = Applicable personal-data or privacy obligation derived from assessment.
- `SELECTED:PM` = Device/system power management including selected frequency transitions.
- `SELECTED:POWER` = Power-domain control or supervision service selected.
- `SELECTED:POWER_LOSS_NOTIFICATION` = Allocated notification before loss of supply selected.
- `SELECTED:POWER_SUPERVISION` = External safety PMIC or voltage/clock/thermal supervision allocated.
- `SELECTED:PRODUCT_LIFECYCLE` = Derived from allocated manufacturing, service, retrofit, multistage or product lifecycle responsibility; evaluate each allocated subcase separately.
- `SELECTED:REDUNDANT_CONTROL` = Redundant physical-resource control/ownership configuration.
- `SELECTED:REDUNDANT_NETWORK` = Redundant communication paths; does not imply redundant controller ownership.
- `SELECTED:REFERENCE_BENCH` = Reference kit/bench deliverable selected; portfolio proof separate.
- `SELECTED:REGULATED_VEHICLE` = Vehicle regulatory/update evidence allocated by responsible approval holder.
- `SELECTED:RELOCATABLE_COMPONENTS` = Component relocation approved; implies COMPONENTS.
- `SELECTED:ROUTING` = Signal/service gateway or routing mapping allocated.
- `SELECTED:RUNTIME_RELOCATION` = A product proposes actual runtime movement of an admitted component; requires selected relocatable component and separately approved authority/state/timing allocation.
- `SELECTED:SAFETY_COMMUNICATION` = Safety-related communication allocated; implies SAFETY_SCOPE and transport.
- `SELECTED:SAFETY_SCOPE` = Safety responsibility allocated by item/system analysis.
- `SELECTED:SECURITY_MONITORING` = Monitoring selected or required by approved cybersecurity risk/control allocation for the exact configuration; unresolved allocation remains open.
- `SELECTED:SAMPLE_CONSUMER` = A selected typed consumer admits samples under an allocated value, quality and temporal policy, including local and remote sources; derive from the actual interface contract, not a feature opt-out.
- `SELECTED:SDV` = High-performance SDV host interface; implies HOST.
- `SELECTED:SENSORS` = Typed sensor samples from allocated device/provider.
- `SELECTED:SERIALIZATION` = Encoder/decoder for external serialized data present.
- `SELECTED:SERVICE` = Service/maintenance interface selected; derive inventory if exposed.
- `SELECTED:SHARED_RESOURCE` = Multiple authorized requesters share an allocated resource.
- `SELECTED:SILICON_DIAGNOSTICS` = Vendor silicon diagnostics allocated.
- `SELECTED:SMP` = SMP or AMP selected; core and resource allocation applies.
- `SELECTED:SOC_IPC` = SoC mailbox/PCIe/vendor IPC; implies applicable TRANSPORT.
- `SELECTED:SOFTWARE_INVENTORY` = Component/version/config inventory required by manufacture, service or update allocation.
- `SELECTED:SOME_IP` = SOME/IP binding admitted.
- `SELECTED:SOME_IP_HOST` = Host SOME/IP binding; implies SOME_IP and HOST.
- `SELECTED:SUPPLIER_EVIDENCE_EXCHANGE` = A supplier offers evidence for independent recipient review; implies selected component or partner exchange where applicable.
- `SELECTED:SYSTEM_SLEEP` = System-level wake/sleep; implies PM.
- `SELECTED:T1S` = Physical 10BASE-T1S segment selected; implies ETHERNET.
- `SELECTED:TEST_TOOL_EXCHANGE` = A test-bench or test-tool exchange interface is selected; versioned tool interoperability allocation.
- `SELECTED:TIME_SYNC` = Synchronized time quality required by allocated contracts.
- `SELECTED:TOOL_INTEROP` = Versioned engineering-data exchange selected.
- `SELECTED:TRANSPORT` = Managed communication link/provider; derive from resolved bindings.
- `SELECTED:TSN` = TSN traffic policy selected; implies ETHERNET and applicable TIME_SYNC.
- `SELECTED:UPDATE` = Firmware or independently activated deployment unit (including selected configuration, calibration or model data) has an allocated update/replacement policy; implies SOFTWARE_INVENTORY. Evaluate every selected artifact class; physical flash/boot and verified-boot evidence applies only to allocated firmware/trust-chain scope. Data-specific verification follows ADOPT-005/061/062 as applicable.
- `SELECTED:VALIDATE` = Selected Validate profile for a published engineering contract.
- `SELECTED:VEHICLE_MODE` = Vehicle-mode availability policy selected; distinct from device and host lifecycle.
- `SELECTED:VERIFIED_BOOT` = Target verified boot/trust-chain configuration allocated.
- `SELECTED:VERIFY` = Selected Verify profile for a declared native evidence workflow.
- `SELECTED:VHAL` = AAOS vehicle hardware interface; implies HOST.
- `SELECTED:VIRTUALIZATION` = Hypervisor or VM deployment selected; allocation and host lifecycle apply.
- `SELECTED:VIRTUAL_ECU` = Virtual ECU model/provider and deterministic scenarios selected.
- `SELECTED:VIRTUAL_PHYSICAL_CORRELATION` = A claim compares virtual and physical behavior; requires allocated physical fixture and instrumentation or remains OPEN.
- `SELECTED:VIRTUAL_PROVIDER` = An execution/simulation provider is selected for virtual engineering; implies selected VIRTUAL_ECU or CO_SIMULATION as allocated.
- `SELECTED:ZBUS` = Native zbus channel/observer path used.
- `SELECTED:ZONE` = Derived from Z profile or allocated zonal topology; not a separate opt-out.

### Kind = qualifier (run of 4 rows, vocabulary.csv rows 130-133)
- `VALIDATE` = Validation capability and its allocated workflow.
- `VERIFY` = Verification capability and its allocated workflow.
- `When the assigned scope is selected` = Evaluate only at the requirement’s explicitly assigned scope.
- `Z` = Zonal controller profile.

### Counts addendum (predicate precision, scripted against all five register CSVs)

```text
$ for t in SPDX REUSE signature SBOM TARA OAIF Studio; do printf "%s=%s " "$t" \
    "$(grep -o "$t" requirements.csv clauses.csv vocabulary.csv trace.csv needs.csv | wc -l)"; done
SPDX=0 REUSE=0 signature=0 SBOM=3 TARA=2 OAIF=0 Studio=0
$ grep -oi "reuse" requirements.csv | wc -l      # case-INsensitive
19
```
- `SPDX` = 0 occurrences in any form (case-insensitive too). **The REUSE/SPDX standard is not named in the
  register at all**; the 19 case-insensitive "reuse" hits are the English verb ("reused for a different
  purpose"), which is the substring trap this census must not report as coverage.
- `signature` = 0 in every register file (case-sensitive and insensitive), while
  `verify_requirements.py` spends `:108-293` on SSH signature verification. Governance gap confirmed.
- `SBOM` 3 / `TARA` 2 raw occurrences collapse to **1 requirement sentence each** (rows count once per
  field hit): see `security/TARA/SBOM` in the gap table.

## Final model findings (highest porting risk for the master SRS)

1. **Row ORDER is normative in every file.** Rules 29/30 use list equality
   (`doc_req == [{...} for row in req]`, `(doc_clauses, doc_needs, doc_vocab) == (clauses, needs, vocab)`,
   `verify_requirements.py:572-577`) and the PDF verifier compares the heading sequence
   (`verify_publications.py:118-121`). `vocabulary.csv` is therefore laid out in kind-runs
   (qualifiers rows 2-17, activations 18-129, qualifiers 130-133) and that layout is part of the contract.
   Inserting new namespace rows anywhere but at the end breaks the publication comparison.
2. **The register has no null model of its own** - `:319-320` forbids empty fields outright - while the
   derived matrix uses `-` as a legal null (`master-rtm.schema.json`: "The single hyphen '-' marks a field
   with no honestly recordable value"). The master SRS must pick one or its CSVs will fail on both sides.
3. **No executed evidence is representable.** Three independent hard-codings: `Evidence == "NOT RUN"` for
   requirements (`:541`), `Evidence == "NOT RUN"` for trace (`:553`), `acceptance_evidence == "NOT RUN"`
   bound into the approval hash (`:438`), plus `actual_result NOT RUN 589/589`. Any master SRS that wants
   real verification records must rewrite rules 17, 20 and 32.
4. **The publication is not reproducible.** No generator exists (negative grep, `## G`); DOCX and PDF are
   pinned by sha256 only. A new repo inherits normative binaries it cannot rebuild.
5. **Enums are duplicated across four places**: `verify_requirements.py:69-101`, `manifest.json:counts`,
   `src/engineering/services/configuration_applicability.py:55-69`, and prose in
   `docs/requirements/README.md:9` (already stale by one activation condition). Any of the three mechanical
   copies can drift silently against the fourth.
