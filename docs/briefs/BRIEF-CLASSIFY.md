# Shared brief — legacy-register classification lanes (C1–C4)

## Mission

`C:\workspace\ZARC\docs\requirements\requirements.csv` is a controlled requirement register of **382 rows**.
A new repository, `C:\workspace\zarc-master-srs`, is re-baselining it: every row keeps all its fields
verbatim but receives a **new identifier** `ZRS-<DOM>-<nnn>` and a **domain** from a fixed catalog.

Your only job is to assign a domain to each of the rows in **your assigned namespaces**. You are not
writing prose requirements. You are classifying.

## Read first

`C:\workspace\zarc-master-srs\TAXONOMY.md` — the 40-domain catalog with titles and the three assignment
rules. Read it fully before your first classification.

## Output contract

Write exactly one file, given to you in your lane prompt, CSV with this literal header line:

```
Legacy_ID,Domain,Confidence,Split_candidate,Reason
```

- `Legacy_ID` — the full ID as it appears in the register, e.g. `ZARC-CON-001`.
- `Domain` — exactly one code from the catalog, uppercase, 3 letters, e.g. `IFC`.
- `Confidence` — `high` | `medium` | `low`.
- `Split_candidate` — `yes` when the row states two genuinely independent obligations that a reader
  would want to verify separately, otherwise `no`. **Do not split it; just flag.**
- `Reason` — at most 8 words, naming the *object of the obligation*.

One line per assigned row. No blank lines, no commentary rows, no markdown.

## Domain codes (use only these)

`MET TER REG TRC CHG` · `IFC TYP EXO API` · `ARC IMP SVC RTX CFG DEP BLD CLI TST` ·
`HWP PER BUS CLK UPD DBG SIM OBS` · `SDK BND BRG PLG` · `OAIF STD LEG` · `STU WEB DXP` ·
`SAF SEC PRV AIG` · `PRF ORG ADO` · `EVI`

Meanings, in one line each:
- `MET` engineering method/process/lifecycle/work products · `TER` terminology, glossary, localisation,
  accessibility of language · `REG` the requirement registers and controlled data artifacts themselves ·
  `TRC` identity, traceability links, aliasing, impact analysis · `CHG` change control, baselines,
  approvals, signatures, reviews of the specification
- `IFC` interface/contract definition: type/unit/bounds/role semantics, schemas, wire format, decoder ·
  `TYP` the type and unit system shared by interfaces · `EXO` exchange/import-export envelopes and
  loss reporting · `API` compatibility, deprecation, version pairs across releases
- `ARC` architecture, module boundaries, ownership of layers · `IMP` source implementation discipline ·
  `SVC` service model/descriptor/lifecycle · `RTX` real-time execution, scheduling, allocation bounds ·
  `CFG` configuration resolution, feature/policy inputs · `DEP` dependency inventory and pinning ·
  `BLD` build, packaging, distribution, artifact identity · `CLI` command surface and exit codes ·
  `TST` test architecture, coverage, fixtures, test reports
- `HWP` hardware/BSP/board/electrical/errata · `PER` peripherals (GPIO/ADC/PWM/SPI/I2C) ·
  `BUS` field buses and vehicle networks (CAN/LIN/Ethernet/10BASE-T1S) · `CLK` time, sync, wake, power ·
  `UPD` update, rollback, activation, admission of artifacts · `DBG` diagnostics and fault reporting ·
  `SIM` simulation, SIL/HIL, virtual providers, co-simulation · `OBS` observability/telemetry
- `SDK` the developer-facing SDK and its offline/reproducible workflow · `BND` language bindings and
  code generation · `BRG` host↔target bridge, brokers, provider protocols, VHAL/SDV mappings ·
  `PLG` extension/plugin model
- `OAIF` the OAIF contract generations and their conformance · `STD` external standards bodies and
  alignment (AUTOSAR, ASAM, COVESA, S-CORE, ISO, SPICE, patents, conformance marks) ·
  `LEG` legacy coexistence and migration tooling
- `STU` ZARC-Studio · `WEB` public information surfaces (docs sites, portals, published pages) ·
  `DXP` developer onboarding experience and effort measurement
- `SAF` functional safety · `SEC` cybersecurity · `PRV` privacy/data governance · `AIG` AI/model governance
- `PRF` profiles, performance and resource budgets, conformance declaration of configurations ·
  `ORG` organisation, governance bodies, ownership, licensing/contribution policy, supplier contracts ·
  `ADO` adoption programmes, pilots, competitor comparison, cost/value evidence, exit paths ·
  `EVI` evidence records, assurance arguments, release claims, publication of proof

## Disambiguation that matters here

1. Classify by the **object of the obligation**, not by the verb. "ZARC shall publish a versioned
   descriptor for each service" has object *service* → `SVC`; "…publish the versioned schema and
   conformance fixtures" has object *schema* → `IFC`; "…publish a release evidence package" → `EVI`.
2. If the obligation is about the **engineering process of producing evidence** (how a claim is
   justified, who reviewed it, independence), that is `EVI`. If it is about the **artifact** that
   carries it, use the artifact's domain.
3. A row about *interoperability with an external named standard or partner ecosystem* is `STD` when
   the point is the standardisation process, `OAIF` when the point is the OAIF contract, `BRG` when the
   point is a concrete host mapping (VHAL, SDV, SOME/IP-style service identity), `BUS` when the point is
   the vehicle bus.
4. Measurement/resource rows (`boot, latency, jitter, RAM, flash, CPU, power` for a profile) → `PRF`.
   Timing *semantics* (clock identity, freshness, sync loss) → `CLK`.
5. Governance of the *specification* (baseline revision, frozen snapshot, amendment record) → `CHG`.
   Governance of the *organisation* (voting, recusal, neutral ownership, contributor policy) → `ORG`.
6. When nothing fits, pick the nearest and set `Confidence=low`. **Never invent a domain code.**

## Hard rules

1. Write ONLY your assigned output file. Create it with the header line by your 5th tool call, then
   APPEND in batches of roughly 20 rows. Never accumulate the whole answer for one final write — you
   may be cut off by a turn limit, and a partial file on disk is worth far more to me than a complete
   file in your head.
2. Do not run any git command. Do not write, edit or delete anything under `C:\workspace\ZARC`,
   `C:\workspace\ZARC-Studio`, `C:\workspace\OAIF`, or `C:\workspace\zarc-master-srs` except your one
   output file. Read-only Bash for extracting rows is fine.
3. Cover every assigned row exactly once. Before you finish, count your lines (`wc -l`) and compare
   against the number of rows you were assigned; report both numbers. A missing row is a defect in your
   output, not an omission.
4. Do not summarise the register back to me. I have it.
