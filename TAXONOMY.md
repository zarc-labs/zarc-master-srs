# Domain taxonomy for `zarc-master-srs`

Status: working draft, orchestrator. Decided 2026-12-26 under the owner's re-baseline instruction:
the master repository mints **new identifiers** and the 382 controlled ZARC rows become **aliases**.

## Identifier grammar

```
ZRS-<DOM>-<nnn>
```

- `ZRS` — Zarc Requirements Specification. Deliberately distinct from `ZARC-` so an inherited ID and a
  master ID can never collide in any grep, schema regex, register or cross-repo reference.
- `<DOM>` — 3-letter domain code from the catalog below.
- `<nnn>` — three-digit sequence, assigned once, never reused, never re-sorted.

Every row carries `Legacy_ID` (the exact controlled ZARC ID, or empty for a newly authored row) so the
re-baseline is auditable in both directions. `ZARC-ADOPT-*` proves the legacy namespace cannot be
carried forward mechanically: 72 rows scatter across 28 subject areas (measured, see
`lanes/L2-implementation.md` sibling analysis below), so a mechanical namespace copy would preserve a
catch-all.

## Catalog (44 domains, 10 parts)

| Part | Domain | Title | Inherited from (legacy namespace → count) |
|---|---|---|---|
| 1 Framework | `MET` | Engineering method and lifecycle | ENG (35), ADOPT→PROC (1) |
| 1 Framework | `TER` | Terminology, vocabulary, localisation | GOV-003 (1), ADOPT-041 (1), vocabulary model |
| 1 Framework | `REG` | Requirement registers and controlled data | EVD (3), register grammar |
| 1 Framework | `TRC` | Identity, traceability, aliasing | VER (19) partial |
| 1 Framework | `CHG` | Change control, baselines, approval, signing | GOV (3), R3-GV (5) |
| 2 Interfaces | `IFC` | Universal interface definition and schemas | CON (30), INT-002 |
| 2 Interfaces | `TYP` | Types, units, ranges, quality | SYS (16) partial |
| 2 Interfaces | `EXO` | Exchange, import/export, delivery envelopes | INT (3) |
| 2 Interfaces | `API` | Interface compatibility and deprecation | ADOPT-038 |
| 3 Implementation | `ARC` | Architecture and module boundaries | SYS, R3-AD |
| 3 Implementation | `IMP` | Source implementation discipline | TEC (12) |
| 3 Implementation | `SVC` | Service model and lifecycle | SVC (25) |
| 3 Implementation | `RTX` | Real-time execution | RT (29) |
| 3 Implementation | `CFG` | Configuration and feature resolution | ADOPT-005/036 |
| 3 Implementation | `DEP` | Dependencies and pinning | ADOPT-034 |
| 3 Implementation | `BLD` | Build, packaging, distribution | R3-CO |
| 3 Implementation | `CLI` | Command surface and exit contract | DX-001 |
| 3 Implementation | `TST` | Test architecture and structural guards | VER partial |
| 4 Runtime platform | `HWP` | Hardware, BSP, electrical, board | ADOPT→HW (4) |
| 4 Runtime platform | `PER` | Peripherals and I/O services | ADOPT→IO (3) |
| 4 Runtime platform | `BUS` | Field buses and in-vehicle networks | ADOPT→BUS (4), NET (9) |
| 4 Runtime platform | `CLK` | Time, synchronisation, wake and power | ADOPT→TIM/PWR (2) |
| 4 Runtime platform | `UPD` | Update, rollback, activation | ADOPT→UPD (3), ASR partial |
| 4 Runtime platform | `DBG` | Diagnostics and fault reporting | ADOPT→DIAG (2) |
| 4 Runtime platform | `SIM` | Simulation, SIL/HIL, virtual targets | ADOPT→SIM (2) |
| 4 Runtime platform | `OBS` | Observability and telemetry | ADOPT-046 |
| 5 Binding | `SDK` | SDK surface and offline workflow | TEC-011, ADOPT→SDK (3) |
| 5 Binding | `BND` | Language bindings and code generation | — |
| 5 Binding | `BRG` | Host↔target bridge and provider protocol | HOST (15) |
| 5 Binding | `PLG` | Extension and plugin model | — |
| 6 Interoperability | `OAIF` | OAIF contract generations and conformance | INT-001 |
| 6 Interoperability | `STD` | External standards alignment | STD (18), ADOPT→ITP (4) |
| 6 Interoperability | `LEG` | Legacy coexistence and migration | INT-003, SUP (10) |
| 7 Product | `STU` | ZARC-Studio | — |
| 7 Product | `WEB` | Public information surfaces | OUT partial |
| 7 Product | `DXP` | Developer experience and onboarding | DX (2) |
| 8 Trust | `SAF` | Functional safety | SAF (2), ASR (21) partial |
| 8 Trust | `SEC` | Cybersecurity | SEC (2) |
| 8 Trust | `PRV` | Privacy and data governance | ADOPT-029 |
| 8 Trust | `AIG` | AI and model governance | ADOPT→AI (14) |
| 9 Programme | `PRF` | Profiles, performance, conformance | PRF (3), OUT (16) |
| 9 Programme | `ORG` | Organisation, ownership, licensing | R3 (17), PL (19) |
| 9 Programme | `ADO` | Adoption, suppliers, pilots, value | ADOPT→PILOT/ECON/SUP, ADP (1) |
| 10 Evidence | `EVI` | Evidence, publication, assurance record | EVD, ASR partial |

Domain assignment rules used for the crosswalk:
1. A row goes to the domain of its **obligation's object**, not its legacy namespace.
2. Where a row's object is genuinely an interface, it goes to part 2 even if the legacy owner was adoption.
3. No row is split; a row carrying two obligations is flagged `split_candidate` rather than divided
   (dividing 382 rows would silently change the controlled count).

## ADOPT scatter (measured, 72 rows → 28 subjects)

AI 14 · BUS 4 · HW 4 · ITP 4 · SDK 3 · SAF 3 · PRF 3 · IO 3 · UPD 3 · SEC 2 · CFG 2 · DIAG 2 · SIM 2 ·
ARCH 2 · PLT 2 · PILOT 2 · ECON 2 · PWR 1 · TIM 1 · COMM 1 · MFG 1 · OBS 1 · EVID 1 · OPS 1 · PROC 1 ·
DEP 1 · PRV 1 · REG 1 · API 1 · GOV 1 · SUP 1 · TERM 1 = 72 rows.

## Row schema (all registers)

```
ID, Domain, Title, Requirement, Rationale, Acceptance, Verification_Method, Gate, Profile,
Owner, Scope, Status, Source_Workstream, Legacy_ID, Notes
```

- `Status` vocabulary is inherited unchanged: `DRAFT` / `PROPOSED` / `APPROVED` / `CONDITIONALLY_APPROVED`
  / `RETIRED`. Nothing in the new repository may assert `APPROVED` without a recorded owner approval —
  the estate rule that a delegated agent cannot change baseline state carries over as a hard rule.
- `Verification_Method` is drawn from the enumeration already used by the legacy `trace.csv`
  (13 distinct values, e.g. `Test and Inspection` 137, `Review and Analysis` 83, `Analysis and Test` 29,
  `Test and Analysis` 27). Adding a method name outside that enumeration requires a recorded amendment.
- `Gate` and `Profile` reuse the existing gate ladder (`D`, `H0`, `H1`, `R`, `P`, `G1`–`G5`) and the
  profile names measured in the legacy register (`Core`, `P-PLATFORM`, `P-SAFETY`, `P-SECURITY`, `P-AI`,
  `P-INTEROP`, `P-TOOLING`, …) so the master remains comparable to the controlled register row-for-row.
