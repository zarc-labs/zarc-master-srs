# Vector CANoe / CANape — measurement, simulation, test and calibration stack (Vector Informatik GmbH)

**Layer** L11 (engineering toolchain), reaching L09 (validation) and L07 (data/diagnostics) · **Census records** SW-L11-031 (primary), merged context: SW-L11-042 (ASAM MDF / MCD-2 MC as tool-embedded formats), SW-L11-038 (Vector Embedded Hub), SW-L11-034 (FMI as the portable seam), entities L11-003 · **As of** 2026-12-26 · **Confidence** high on §1/§2/§7/§9 (Vector product pages, Vector product-information PDF read in full, Vector application note), medium on §8/§11 (third-party comparison material)

**The thought wave 1 left unfinished.** `SW-L11-031` recorded lock-in as *"Extreme, and it is the clearest example in the lane of lock-in bought for standardisation reasons rather than features"*. Completing the mechanism, from the licence catalogue and the product documents rather than from reputation: **the lock-in is not in the file formats people usually name — DBC, ARXML, ODX and MDF are open or reverse-documented, and Vector must read them because its customers supply them. The lock-in is in the *entitlement structure* and in the *configuration artefact*.** A CANoe licence is not one thing: it is a base edition + variant + N options, each with its own licence type, model and **maximum version**, and the EULA forbids putting a Desktop licence on a build server — so scaling the tool into CI means buying a *second, differently-metered* set (CI Agent / CI Team / CI Volume) for the same intellectual work. Meanwhile the rig itself lives in a CANoe configuration plus CAPL/.NET test code that has no exchange format at all, and the OEM test specification that references it also references **Vector's VN interface hardware**, which doubles as the licence carrier. The organisation-wide dependency is therefore three-way — licence model, config/script estate, and interface hardware — and each of them was purchased for comparability, not for features.

## 1. What it actually is

- **CANoe** — network-level development/test tool for distributed embedded systems: bus simulation ("remaining bus"), ECU stimulation, analysis, diagnostics and automated test execution, on Windows, with SIL and HIL variants of the same configuration. Current major version **20** (Service Pack cadence: 19 SP6 still shipped alongside 20 SP2.1). It ships as **Desktop Edition (DE)**, **Test Bench Edition (TBE)** and **Server Editions (SE)**; **CANoe4SW** is the no-real-hardware specification of DE and SE. Server Editions are **headless**, driven by **script + YAML** with no GUI, on Windows 11 or **Ubuntu 20.04/22.04/24.04**.
- **CANalyzer** — the analysis-only sibling (DE and TBE have, per Vector, "an identical feature set and differ in the context of usage").
- **CANape** — ECU measurement/calibration/flash/diagnostics front end: XCP and CCP, CAN/LIN/FlexRay/Ethernet, MDF4 recording, A2L-driven parameter access, plus the **VX1000** hardware path into HPC/microcontroller debug traces (Aurora, DAP2, Nexus, JTAG), the **VP6000/VP7000** logging PCs, **vLogger**, **ControlRoom**, and the cloud services **vMDM** (measurement data) and **vCDM** (calibration data).
- **The connective tissue that actually binds an organisation**: **CAPL** (CANoe's event-driven C-like scripting language) and .NET/C#/Python test code, **CASL** (CANape's Calculation And Scripting Language), **vTESTstudio** (test-unit authoring), **CANoe.DiVa** (automatic diagnostic verification against an ODX/CDD), **EtherSIM**, **CANoe Open Environment**, the **Remote API / REST API**, and **Vector's own SIL Kit** (MIT-licensed, currently tagged **v5.0.9**, jointly maintained with Synopsys) as the open virtualisation bus.

## 2. Version and release reality

| Product | Current, as of 2026-12-26 | Evidence |
|---|---|---|
| CANoe / CANalyzer | **Version 20**, latest full installer **20 SP2.1**; **19 SP6** still listed for download; **CANoe.DiVa 20 SP1** | Vector CANoe page download list, read 2026-12-26 |
| CANoe Server Editions | **20 SP2.1** (Windows and Linux); **Server Edition Dashboard 1.0.0**; MedTech Server Edition 19 SP6 still listed | Vector "CANoe Server Editions" page |
| CANape | product-information document marked **"V23 09/2026 — valid for CANape as of version 23.0"**; Vector's own 30-years page describes MCP server and CASL Assistant as **"available since CANape 24 SP3"** and a redesigned UI as **"with CANape 25"** which is *not yet available* ("Want to know as soon as CANape 25 is available? Sign up…"). **Reading: shipping line = 24 SP3, CANape 25 announced; the version fields across Vector's own pages are inconsistent and should be re-checked against a customer's installer.** | vector.com CANape ProductInformation PDF; vector.com "30 Years of CANape" |
| CANape major-version cadence | version 22 announced **2024-02-01** → 23 (09/2026 doc) → 24 SP3 → 25 announced ⇒ roughly **annual major versions with SPs between** | presseagentur.com Vector release 2024-02-01 |
| Product lineage | **CANape 1.0 released 1996** as "the first CCP 2.0 master tool"; Daimler and Temic adopted it; CANape Graph was the first XCP master tool | Vector "30 Years of CANape" |

**Packaging changed under the customer.** Vector states: *"Since 2023 the product editions have supplemented the previous product concept with its variants and options."* So a team that bought "CANoe PRO" before 2023 now holds a base product whose scope is defined by an **edition** it may not need (DE for interactive work, TBE for benches, SE for CI) layered with **variants** (Project Execution / Runtime / Professional) and separately licensed **options**. That repackaging is itself a migration event nobody budgeted for.

**AI features are shipping but uncertified**: since **CANoe 20 SP2**, "AI agents and skills can assist you with a wide range of development and testing tasks"; Server Editions advertise an **MCP interface, agents, skills and the Vector AI Knowledge Server (RAG)**. As wave 1 established campaign-wide, **no shipped AI coding or agent feature has a qualification kit** — CANoe included.

## 3. Interfaces a developer touches

**Bus/database inputs (named formats).** DBC (CANdb+) and LDF for LIN, **ARXML** for AUTOSAR communication and diagnostic descriptions, **ODX/PDX** plus legacy **CDD, MDX, RDX** for diagnostics — Vector's own application note states variant-coding data requires the diagnostic description "in **CDD, ODX / PDX, MDX or RDX** format". **A2L** (ASAM MCD-2 MC) drives CANape measurement and calibration objects — CANape can generate A2L "directly from the linker MAP file". **FIBEX** for FlexRay. **ASAM CMP** (Capture Module Protocol) for in-vehicle recording, supported by CANape since the v22 generation.
**Recording/analysis formats.** **MDF 4.1** ("supports measurement files without size limitation, offers compression"), **BLF** for bus logs, plus import/export of ASCII, **ATFX**, CSV, GLX, XLS/XLSX (MAT 7.3 export), HDF5, TDMS, and **DAT (ETAS INCA's format, "which corresponds to the MDF format")** — CANape ships a **plug-in for import/export of data sets to ETAS INCA**.
**Scripting / automation.** **CAPL** and **.NET (C#)** in CANoe (the Professional variant is the one that "includes simulation models in CAPL and .NET"; the Runtime variant "does not support creating or running CAPL programs"); **Python** for CANoe Server Editions and CI glue; **CASL** plus user DLLs in CANape; **Remote API / REST API**; **iLinkRT** and **ASAP3** (the ASAM standard for remote measurement/calibration access) as automation interfaces; **COM/C-API** for CANape.
**Standards-based seams worth knowing**: **ASAM MCD-2 MC (A2L)/MCD-3**, **ASAM MCD-2 D (ODX)/ISO 22901-1**, **ASAM MDF**, **ASAM CMP**, **ASAM E2E**, **AUTOSAR** (Classic and Adaptive stacks, plus SOVD — a **free CANoe.SOVD evaluation package** ships with CANoe 20), **FMI 2.0 and 3.0** model integration in CANape, **SIL Kit** for vECU virtualisation, and **XCP/CCP** on CAN or Ethernet.

## 4. Standards and conformance

CANoe/CANape are, functionally, **the reference implementation for several ASAM standards** — ASAM MDF, ASAM MCD-2 MC/ODX (asam.net member list and the ODX tool-support statements put Vector at the top of the implementation table), ASAM XCP/CCP, ASAM CMP and ASAM **OTX** for test scripts. But note the honest limit: **ASAM publishes no public conformance register**, and Vector publishes **no conformance certificate or checker result** for any of these. So the correct wording is *Vector is the de facto primary implementation of ASAM MCD-2 D/MC, MDF and XCP; conformance is asserted by market position and by OEM acceptance, not by a public certificate.*
Bus/protocol coverage as licensed options (from the Vector catalogue as documented by a 2026-10-02 licence-catalogue analysis): **CAN (included), LIN, FlexRay, Ethernet, Automotive Ethernet/SOME-IP, DDS, Car2X, J1939, ISO 11783, CANopen, A429, AFDX, EtherCAT, ISO 11783, Scope, Sensor, SDC (medical), SmartCharging, ADAS, DiVa, Electric Motor, AMD/XCP, Connectivity, Vehicle and Driver**. Non-automotive reach is deliberate: CANoe 20 added an **SDC add-on** for medical-device interoperability, and CANoe MedTech Server Editions exist for Windows and Linux.
**Automotive-specific safety standard conformance: none claimed.** CANoe/CANape are not ISO 26262 tool-certified products; they produce evidence inside a qualified process. That is a real distinction from dSPACE (§5 of D37) and is worth saying in a procurement comparison.

## 5. Certification and safety posture

- **No ISO 26262 / IEC 61508 / ASIL certification claim was found for CANoe or CANape** on the pages read, and none is asserted by Vector. `cert_refs_found: none public`.
- The census statement — "Not a safety-qualified tool in itself; used to produce test and measurement evidence inside a qualified process" — is correct and is the honest characterisation.
- What an assessor will nevertheless ask about, and where Vector's material is thin: (a) **no published tool-qualification/assembly support kit** for CANoe, unlike MathWorks' IEC Certification Kit or dSPACE's certified chain; (b) the **AI/MCP agent features in CANoe 20 SP2 and CANape 24 SP3 are unqualified and undocumented for safety use** — if a CAPL test script or a CASL evaluation is generated by an assistant, the customer owns the whole justification; (c) Vector ships **security-relevant tooling** ("Testing of Security-Protected ECUs and Networks" — a testing-services bridge to OEM-specific security implementations, plus seed & key and certificate handling in CANape diagnostics) with no public ISO/SAE 21434 certification claim either.

## 6. Hardware and OS reach

- **CANoe/CANalyzer desktop: Windows only.** Stated minimums: **Windows 10 64-bit ≥1803**, **Windows 11 64-bit ≥21H2**, **Windows Server 2022 / 2025 Standard** — with the footnote *"Test Bench Edition (TBE) only. No other licenses possible. Use only as a single-user computer. No server operation with multiple users possible."*
- **Vector's own virtualisation caveat**: *"Not virtualized. Running in a virtual machine is possible but not tested. Operation with Vector hardware may be affected by virtualization (e.g. higher latencies may occur)."* This is the single most operationally important sentence on the page for an SDV CI plan: the desktop product is licensed and supported against **physical** machines.
- **Linux reach is in the Server Editions**: Ubuntu 20.04/22.04/24.04, headless; Vector describes "expanded Linux support for **AUTOSAR Classic (CAN and Ethernet), J1939, XCP, Car2x and VN1670**" — i.e. the Linux feature surface is a subset and is **named per VN interface**, which means hardware and OS support are coupled.
- **CANoe4SW** is the software-only path (no Vector hardware), available for DE and SE; vECU virtualisation via **SIL Kit**, **vVIRTUALtarget** or **Synopsys Silver**.
- **Hardware**: the VN series (VN16xx/VN56xx etc.) is simultaneously the interface, the **licence carrier** and the OEM-specification item; VX1000 PODs attach to Aurora/DAP2/Nexus/JTAG debug interfaces for HPC/mCU internal-data access; VP6000/VP7000 are the CANape logging PCs; CANape **Measurement Core** runs on **x64 and ARM64** platforms.
- **CANape runs the distributed-measurement mode** where recorders spread across several PCs — "Only one CANape license required for all computers involved".

## 7. Licensing and commercial terms

This is the section wave 1's brief asked to be made concrete, and it can be, from Vector's own EULA structure as catalogued on 2026-10-02 plus Vector's product text.

- **No price list exists.** *"Vector publishes no price list or part numbers for CANoe and CANalyzer; the edition, variant, options and license type are stated in the individual offer."* CANape's own product-information document says the same in one line: *"CANape is a **single-user solution** that is used on Windows computers. **Different licensing methods are available** for this purpose. To find out which licensing method best suits your requirements, **contact your Vector sales representative**."* **Pricing: NDA-gated, quote-only.** A third-party comparison advertising "CANoe … $1,188/yr (Year 1)" against a free tool is marketing content from a competitor's site — label it unreliable and do not budget from it.
- **Licence types (Vector EULA, applied per product item)**:
  - **Device licence** — bound to one physical desktop; explicitly **not** on a Virtual Desktop and not via remote connection.
  - **Named-User licence** — bound to one natural person; **may** be used on a Virtual Desktop or remotely. (This is the answer to "seat vs node-locked": Vector's seat *is* either machine-bound or person-bound, and only the person-bound one survives VDI.)
  - **Test Bench licence** — one product running at a time on one bench; **the bench may not double as a developer workstation**, so a lab with *n* benches needs *n* TBE licences **plus** DE licences for the engineers writing the configurations.
  - **CI Team / CI Agent / CI Volume licences** — reserved for Server Editions; one CI Agent licence per running instance; no published minimum quantities; a **Volume licence is advertised as a CANoe 20 highlight**.
  - Plus **Evaluation** and **Academic** restrictions, and **subscription vs perpetual** models (CANape's 30-years page explicitly addresses customers "already using CANape with a **perpetual license**" and pitches the **subscription model** as the way to receive new versions and AI features as they ship).
- **The prohibition that shapes CI strategy**: **Desktop Edition licences "may not be used on a compile server, build server or similar server types."** Automation therefore *requires* the Server Edition SKU line for the same test content — a second purchase, not a second seat.
- **Version lock**: every licensed item (base + each option) carries its own **maximum version**, so an option can pin an upgrade independently of the base product.
- **Evaluation access** (which SHARED-2 flags as the thing that *is* usually public): CANoe offers a **free CANoe.SOVD evaluation package** for CANoe 20; CANape ships with a **demo version** including sample configurations; Kvaser CanKing 7 is free; PEAK offers a 30-day PCAN-Explorer trial; TOSUN offers a 30-day TSMaster trial. So Vector's eval path is narrower than the challengers'.
- **Source availability / redistribution**: binary only, no source, no redistribution of runtime; Vector "sells no hosted CANoe service", so cloud use is **bring-your-own-licence onto your own License Server** (on-prem or in your cloud).
- **Enterprise Licensing terms** exist as a named Vector document ("Enterprise Licensing Terms and Conditions for Vector Standard Software Products", referenced in Vector product material) — not publicly retrievable in this pass.

## 8. Adoption evidence

- **Structural mandate rather than named programmes** — which is the accurate grade here. Wave 1's finding, and CONSOLIDATION §11 restates it: *"CANoe is on every AUTOSAR programme because the OEM test spec names Vector interfaces and CAPL."* That is contractual, not technical, and no OEM publishes the clause.
- Vector group size as a proxy for install-base reach: **more than 4,000 employees and EUR 1.16 bn sales in 2023** (Vector press release, 2024-02-01, mirrored by Wikipedia's infobox).
- Named, verifiable ecosystem anchors rather than customer logos: **AVL CRETA CDM** direct calibration-data exchange with CANape; **TraceTronic ecu.test** ships a documented CANoe/CANape integration (ecu.test 2026.4 help names the CANoe configuration file and DBC model-directory parameters it consumes) — i.e. competitors interoperate with CANoe rather than replace it; **dSPACE** and **NI** rigs commonly host Vector interfaces; **SIL Kit** is co-maintained with **Synopsys** and used by ecu.test for co-simulation.
- Supplier-facing evidence of dependency: recordings "from them [CANoe/CANalyzer] are what many suppliers expect to receive" (2026-11-18 tool survey) — a de facto data-exchange mandate.
- **Design-win grade for anything named (OEM, vehicle, programme): unknown.** Vector does not disclose tool licences as programmes.

## 9. Lock-in mechanics

Completing "extreme, and it is …" with the mechanism, ranked by switching cost:

1. **Test-content estate: CAPL (+ .NET/C#) scripts, CANoe configurations, vTESTstudio test units.** There is **no exchange format** for a CANoe test configuration. OTX (ISO 13209) exists for test descriptions and ODX for diagnostics, but the rig's behavioural content — CAPL event handlers, measurement configuration, panels, trigger logic — is Vector-proprietary source with no licence to the source. Realistic migration = rewrite, not convert. This is the dominant cost.
2. **The licence model as a ratchet.** Desktop licences banned on build servers; Test Bench licences that cannot serve as workstations; each option separately entitled with its own maximum version. Growing from "one engineer at a desk" to "test farm in CI" is **two product lines**, and every option must be re-bought on the CI line. Switching vendors later means re-deriving that whole entitlement graph, with no public price to compare against.
3. **Hardware coupling: the VN interface is the licence carrier and the OEM-specified item.** Competitors are equally hardware-tied (Vehicle Spy "licences are tied to Intrepid hardware"), so this is an industry pattern — but Vector's version is enforced *upward* by OEM test specifications, which is what wave 1 meant by "lock-in bought for standardisation".
4. **Where the claim is over-stated — the formats are NOT the cage.** **MDF/BLF/MF4** recordings are readable by open tools (**asammdf**, **python-can**); **DBC/LDF/ARXML/ODX** are open or reverse-documented and are produced by *other* vendors' tools too; **A2L** is an ASAM standard; **XCP** is an ASAM standard; CANape even imports/exports **ETAS INCA's DAT** format and exposes **ASAP3** for scripted access. Vector's own **SIL Kit is MIT-licensed** and **FMI 2.0/3.0** models can be integrated into CANape. So an organisation can build an escape route at the *data* layer; what it cannot escape is the *configuration and script* layer.
5. **Organisational dependency** — the thing that makes it extreme: calibration data lives in **vCDM**, measurement data in **vMDM** (with metadata written into the measurement files), the whole fleet-logging pipeline runs on **vLogger/VP/CMP**, and the engineering workforce's muscle memory is CAPL. The dependency is on the *data-management substrate*, not on the licence.

**What migrating actually costs.** No credible published figure exists — **not determinable from public material**; Vector publishes no price list and no OEM publishes a re-tooling cost. The structure of the cost can, however, be stated: (i) re-author N test configurations in a new scripting language (largest line item, scales with test count, and the alternative tools do not have an OTX-equivalent importer for CAPL); (ii) re-buy the entitlement graph — base × edition × options × CI licence; (iii) replace or dual-source the interface hardware fleet; (iv) rebuild vCDM/vMDM-equivalent calibration and measurement data management, including metadata/index continuity for historical data; (v) retrain the team; and (vi) renegotiate the OEM test specification that names Vector. Steps (i), (ii) and (vi) are why programmes do not move; (iv) is why they cannot.

## 10. Integration risk and known failure modes

- **Windows-only desktop tool vs Linux-first CI**: shift-left needs Server Editions and CANoe4SW; the desktop estate does not port. Vector's own "not tested under virtualisation" caveat plus the Device-licence ban on virtual/remote use collide with a standard VDI/build-farm posture — expect to provision physical benches or buy the Named-User/CI lines deliberately.
- **Version skew**: 19 SP6 and 20 SP2.1 are both current on the download page; per-option maximum versions mean an option upgrade can block a base upgrade.
- **Entitlement audits**: Vector's licence types are restrictive in ways that are easy to violate accidentally (a developer running a Test Bench licence on their laptop; a Desktop licence on a Jenkins agent). Third-party licence-management tooling for Vector dongles exists precisely because this is a recurring compliance problem.
- **Repackaging churn**: the 2023 edition/variant/option restructure means quotes and internal licence registers from before 2023 do not map 1:1.
- **Unqualified AI features** entering test code (see §4/§5).
- **Data-format assumption**: BLF and Vector metadata are *de facto* supplier-exchange formats but not standardised; MF4 (ASAM MDF) is — teams that record to BLF only have quietly made a vendor choice.
- **CANape version reporting is inconsistent across Vector's own pages** (23 in a 09/2026 PDF, 24 SP3 and 25 in the same company's marketing) — a small but telling operational-docs risk; verify against the installer, not the website.

## 11. Alternatives and the actual trade

| Alternative | What it credibly replaces | Where it loses | Evidence grade |
|---|---|---|---|
| **Intrepid Vehicle Spy 3 / X** | DBC/LDF analysis, simulation, diagnostics, logging, calibration/memory edit on Intrepid hardware; **Vehicle Spy X in early release** | Ecosystem weight: OEM test specs, ARXML/ODX depth, .NET/CAPL-equivalent maturity | trade/vendor |
| **Softing (INTION, CANoe-adjacent diagnostics)** | diagnostics authoring/test and ECU data tooling; a genuine second source for ODX-based work | not a full rig replacement | not independently re-verified in this pass |
| **TOSUN TSMaster** | free download, DBC **and ARXML**, CAN FD, BLF/ASC record+replay, 30-day trial; strong in China where OEMs are de-Vectorising | paid-feature boundary "not clearly listed"; support/toolchain depth | 2026-11-18 survey |
| **PEAK PCAN-Explorer 7 / Kvaser CanKing 7** | bench analysis and DBC work; **CanKing 7 is free** and runs on Windows+Linux with virtual channels (no hardware needed) | no AUTOSAR/ODX-grade diagnostic stack, no test-farm story | 2026-11-18 survey |
| **TraceTronic ecu.test (+ ABSOLUT)** | *test automation and execution* — the layer most programmes actually need decoupled; interoperates with CANoe/CANape rather than replacing them | not a bus-analysis or calibration tool | ecu.test 2026.4 help, machineware press 2025-05-15 |
| **ETAS INCA** | the calibration-side rival specifically; CANape ships an INCA import/export plug-in and reads INCA's DAT format, which tells you coexistence is normal | bus/test side stays with CANoe | Vector product information |
| **Open pieces** | **SIL Kit** (MIT) for vECU virtualisation, **asammdf / python-can** for MDF/BLF/ASC/MF4, **canmatrix** for DBC, **BUSMASTER** (LGPLv3, Bosch/ETAS-origin) for CAN monitoring | none is a rig | 2026-11-18 survey |
| **"emVIA"** | — | **named in this dossier's brief; no such tool, company or product could be located in English, Chinese or German sources.** Treat as an unresolved name in the assignment, not as a market absence. | negative finding |

**Honest axis**: Vector wins on *breadth and acceptance* — one configuration that spans SIL, HIL, bench, fleet logging and cloud data management, plus the fact that the customer's customer asks for it. It loses on *price transparency, licence flexibility and OS reach*, and it loses the philosophical argument that its data formats justify the lock-in — they do not; the configuration and script estate does.

## 12. Open questions / census conflicts

**Conflicts with census records (reported, not edited):**
1. **`SW-L11-031` version field is stale.** It says "CANoe 19 generation release train". CANoe is at **20 SP2.1** (19 SP6 still downloadable), and CANape is at **24 SP3 shipping / 25 announced** — not merely "celebrated 30 years". Recommend version = "CANoe 20 SP2.1; CANape 24 SP3 (CANape 25 announced); both 19 SP6 still distributed", basis: vector.com, 2026-12-26.
2. **`SW-L11-031` homepage is the CANape page, not CANoe's**, and `repo:null` is right but incomplete: **Vector SIL Kit (github.com/vectorgrp/sil-kit, MIT, v5.0.9)** is a public Vector repository directly relevant to this stack and should be linked.
3. **`SW-L11-031` license field says "seat or floating licence"** — sharpen: the EULA types are **Device, Named-User, Test Bench, CI Team/CI Agent/CI Volume**, with **Desktop licences forbidden on build servers** and no published floating/network licence type in Vector's current catalogue for the desktop editions. "Floating" is the pre-2023 model in practice.
4. **`SW-L11-031` integration_risk says "CI use requires CANoe Server seats"** — correct in substance; the precise mechanism is that **Server Editions require the CI licence class, not a "seat"**, and Server Editions are headless YAML-configured. Also worth adding: **CANoe does not support virtualised desktop use per Vector's own system requirements** ("possible but not tested"), which is a bigger CI obstacle than licensing.
5. **`SW-L11-031` ecosystem field lists "Intrepid and Abalta for Ethernet"** — Abalta (freeETB / vsCODEX) was **acquired by TTTech Auto** (and TTTech Auto's controlling stake went to **NXP, completed 2025-06-17**, per wave 1). The row should carry the current ownership or the substitute list will mislead.
6. **`SW-L11-031` "Extreme" lock-in needs the mechanism, and one part of the usual story is wrong**: database formats are not the binding constraint (see §9.4). If wave 2 keeps a one-word lock-in grade, the qualifier should be "licence-model + configuration/script estate + OEM-specified interface hardware".
7. **Entity data for L11-003 (Vector)**: current public figures are **>4,000 employees and EUR 1.16 bn revenue (2023)**, company-reported; third-party trackers show ~3,190–3,200 (2025–2026, e.g. Revelio) because they measure a narrower entity. Use the company figure with `basis: reported` and note the divergence, exactly as D37 does for dSPACE.
8. **Cross-lane**: CANoe's ODX/ARXML handling makes it the de facto ODX consumer; `SW-L07-011` (ASAM ODX) should reference L11-003 as primary implementation.

**Open questions:**
- Actual price of a CANoe DE Professional + Ethernet + DiVa entitlement and of the equivalent CI Agent line — only obtainable from a Vector quote; not determinable from public material.
- Whether Vector's "Enterprise Licensing Terms and Conditions" permit licence borrowing/transfer between legal entities inside an OEM group, and what happens to entitlements in a spin-off (relevant to every AUMOVIO/Continental-style split). Would need the signed contract.
- Number/size of Vector's own customer migration *away* from CAPL — no public case study; only obtainable through OEM interview.
- Whether CANape 25's redesign is a breaking change for existing CASL configurations — Vector has not published migration notes because the release is not out.
- ISO 26262 tool-qualification guidance for CANoe-produced evidence: none published by Vector; would need an assessor's view.

## Sources

1. Vector Informatik, "CANoe | SIL & HIL Test Tool Across Industries" (version 20 highlights, AI agents since 20 SP2, editions, system requirements incl. virtualisation caveat, SOVD evaluation package) — https://www.vector.com/en/product/canoe/ and https://www.vector.com/int/en/products/products-a-z/software/canoe/ (read 2026-12-26)
2. Vector Informatik, "CANoe Server Editions for DevOps & CI/CD Testing" (headless, YAML, CAPL/Python/C#, REST, MCP + AI Knowledge Server, SIL Kit/vVIRTUALtarget/Synopsys Silver, Ubuntu 20.04/22.04/24.04, 20 SP2.1 / 19 SP6 downloads) — https://www.vector.com/en/product/canoe-server-editions/
3. Vector Informatik, **CANape Product Information PDF** ("V23 09/2026 — valid for CANape as of version 23.0"; §1.7 License terms; MDF 4.1, BLF, ATFX, HDF5, TDMS, INCA DAT + import/export plug-in; CASL; C-API/COM/ASAP3/iLinkRT; FMI 2.0/3.0; vCDM/vMDM; VX1000; Option Driver Assistance / vCDM / Bypassing / HPC Access; VP6000/7000 logging at up to 6 GByte/s) — https://www.vector.com/dam/jcr:67ae5dbf-fe3c-4ea5-8008-d285fa47eeb2/CANape_ProductInformation_EN.ab3200709d77c9a77898a556800d29e9.pdf
4. Vector Informatik, "30 Years of CANape" (CANape 1.0 in 1996 as first CCP 2.0 master tool; features since CANape 24 SP3 — MCP server, CASL Assistant; CANape 25 announced; subscription vs perpetual licensing) — https://www.vector.com/en/business-unit/measurement-calibration/30years-canape/
5. Vector Informatik, "CANape" product page (XCP/CAN/LIN/FlexRay/Ethernet, Option HPC Access, Measurement Core x64/ARM64, AVL CRETA CDM exchange, Mobile UI, Durability Library) — https://www.vector.com/int/en/products/products-a-z/software/canape/
6. Vector Informatik press release via presseagentur, "Vector Presents Version 22 of the CANape Measurement and Calibration Software", **2024-02-01** (DDS/DLT/SOME-IP support, ASAM CMP, >4,000 employees, EUR 1.16 bn 2023) — https://www.presseagentur.com/vector/detail.php?pr_id=6906&lang=en
7. Vector application note AN-IND-1-001, "CANoe and CANalyzer as Diagnostic Tools" (CDD/ODX-PDX/MDX/RDX requirement) — https://cdn.vector.com/cms/content/know-how/_application-notes/AN-IND-1-001_CANoe_CANalyzer_as_Diagnostic_Tools.pdf
8. LICENSEWARE wiki, "Vector CANoe and CANalyzer editions licensing", retrieved **2026-10-02** (edition→licence-type mapping: Device / Named-User / Test Bench / CI Team-Agent-Volume; Desktop licences barred from build servers; per-item maximum versions; "Vector publishes no price list or part numbers"; option list) — https://wiki.licenseware.io/wiki/vector-canoe-and-canalyzer-editions-licensing/ *(third-party catalogue of Vector's EULA and product pages; load-bearing but single-source — request Vector's EULA directly to confirm)*
9. GitHub, vectorgrp/sil-kit — MIT licence, latest tag **v5.0.9** — https://github.com/vectorgrp/sil-kit
10. DBC Utility, "Best CAN bus analyzer software in 2026: free and paid tools compared", **2026-11-18** (CANoe/CANalyzer "priced on request, Windows only, built around Vector interfaces"; CanKing 7 free; PCAN-Explorer 7 DBC+ARXML via add-ins with 30-day trial; Vehicle Spy 3/X; TSMaster free-with-paid-features; SavvyCAN MIT; BUSMASTER LGPLv3) — https://dbcutility.com/blog/best-can-bus-analyzer-software/
11. TraceTronic, ecu.test 2026.4 documentation, "Vector: CANoe / CANalyzer" and "CANape" interfaces — https://docs.tracetronic.com/help/ecu.test/2025.4/en/_build/Tools/Software-interfaces/CANape.html
12. machineware, "Co-Simulation with tracetronic ecu.test and Vector SIL Kit 2.3", 2025-05-15 — https://www.machineware.de/media/press-blog/virtualized-automotive-software-development-co-simulation-with-tracetronic-ecu-test-and-vector-sil-kit-2-3
13. Wikipedia, "Vector Informatik" (EUR 1.16 bn and 4,000 employees, 2023) — https://en.wikipedia.org/wiki/Vector_Informatik
14. Revelio Labs, Vector Informatik employee counts 2023–2026 (3,092 / 3,190 / 3,199) — https://www.reveliolabs.com/companies/vector-informatik/employees *(third-party estimate, narrower entity basis)*
15. Intrepid Control Systems, "Compare Vehicle Spy Versions" — https://www.intrepidcs.com/products/software/vehicle-spy/
16. udssimulator.com, "UDS Simulator vs Vector CANoe" — https://udssimulator.com/compare/canoe *(competitor marketing; the $1,188/yr figure is not usable)*

## Machine-readable summary
```yaml
id: D38
record: SW-L11-031
artifact: Vector CANoe (20 SP2.1) + CANape (24 SP3 shipping, 25 announced) measurement, simulation, test and calibration stack
owner: Vector Informatik GmbH (Stuttgart)
buildable: conditional
evidence_grade: A
cert_refs_found: ["none public - no ISO 26262 / IEC 61508 / ASIL claim exists for CANoe or CANape; conformance to ASAM MDF, MCD-2 MC/ODX, XCP and CMP is asserted by market position, ASAM publishes no conformance register"]
licence_model: "proprietary; edition (Desktop/Test Bench/Server) x variant (Project Execution/Runtime/Professional) x separately-licensed options, each with its own licence type and maximum version; EULA types Device, Named-User, Test Bench, CI Team/CI Agent/CI Volume; Desktop licences forbidden on build and compile servers; subscription and perpetual both offered; no public price list"
adoption_grade: in-production
lock_in: high
open_questions: ["actual entitlement prices and the CI-side re-purchase cost", "Vector Enterprise Licensing T&C terms on inter-entity licence transfer", "published migration cost or a named OEM migration away from CAPL", "CANape 25 breaking-change notes for existing CASL configurations", "any tool-qualification support material for CANoe-produced ISO 26262 evidence", "what the brief's named substitute 'emVIA' actually refers to - not locatable"]
```
