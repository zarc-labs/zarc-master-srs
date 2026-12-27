# dSPACE simulation & validation toolchain (VEOS, ConfigurationDesk, SCALEXIO) — dSPACE Group SE & Co. KG

**Layer** L11 (toolchain) with L09 (validation) reach · **Census records** SW-L11-009 (primary), merged: SW-L09-020 (SCALEXIO/MC4-DSK), SW-L09-021 (VEOS/SIMPHERA), SW-L09-022 (AURELION), SW-L09-023 (TEST-GUIDE/AutomationDesk/COPETAS/Analyst), SW-L11-015 (TargetLink, context); entities L11-006, L09-020, L07-036 · **As of** 2026-12-26 · **Confidence** high on §1/§2/§4/§5/§7/§9 (primary vendor pages read directly), medium on §8 (vendor-published customer quotes only)

**Headline finding:** the register's correction of `L07-036` — 1988, Herbert Hanselmann, University of Paderborn spin-off; April 2025 family generation change — **is confirmed by dSPACE's own milestone page**, and the competing "1985 / Prof. Jurgen Abel" row in `L07-036` was wrong and is corrected in `registers/corrections.json`. The finding that outranks the founding date is structural: **the imprint now names the contractor as "dSPACE Group SE & Co. KG" with general partner "dSPACE Group Management SE" (AG Paderborn HRB 17955), and the February 2026 purchase terms list five group entities** — the April 2025 holding umbrella has since been legally executed as an SE & Co. KG, which none of the three census entity rows records. Second headline: **the "extremely high lock-in" claim survives testing, but not for the reason usually given.** It is not the models (dSPACE deliberately supports FMI 3.0 as a portable seam, and says so on the VEOS page); it is (a) the *rig configuration artefacts* — `.def`, HTFX, BSC, FPGAC — which have no exchange format at all, and (b) the **certified-artefact coupling**: the ISO 26262 evidence is issued per product version with safety manuals, so it does not travel if you change platform.

## 1. What it actually is

Not "a HIL vendor". Read as a developer installs it, dSPACE is **two execution platforms plus a shared configuration/automation layer**:

- **VEOS** — PC-based simulation platform. Runs function models, FMUs, virtual ECUs (V-ECUs) and bus systems on a standard x86 PC with **no dSPACE hardware**; models are compiled and executed by VEOS itself. Supports Simulink®/TargetLink models and FMI-based FMUs in one multi-model scenario, automotive Ethernet/CAN/CAN FD/LIN bus simulation *including bus-specific timing effects without hardware*, LIN network simulation at MCAL level, distributed simulation, QEMU integration for ARM-target V-ECUs, and **Dockerisation for cloud parallel execution**. Full automation via Python and CLI; synchronised source-code debugging during simulation; code coverage via Testwell **CTC++** (a third-party product, shipped as an option).
- **SCALEXIO / MC4 / MICROSPEC (SW-L09-020)** — the real-time HIL hardware; **ConfigurationDesk** is the environment that builds and configures those projects (processor units, I/O, bus simulation containers, FPGA applications). This is the artefact the census record mis-names "CONFIGURATION DESKTOP".
- **Experiment/authoring tier**: ControlDesk (HIL/RCP experiment UI, lineage back to the 1994 "COCKPIT" GUI), ModelDesk (GUI for ASM), ASM (Automotive Simulation Models — real-time vehicle/powertrain/environment models), AURELION (sensor-realistic 3D camera/lidar/radar), Bus Manager, SystemDesk (AUTOSAR Classic/Adaptive architecture modelling + V-ECU generation; acquired portfolio lineage 2007), INCOSYS/RTI.
- **Test-management tier**: AutomationDesk (test authoring/automation, VTF/ITF format), **Real-Time Testing (RTT)** — Python-based real-time test automation usable for both HIL and SIL — Analyst (measurement/data analysis), SYNECT (data and process management: models, signals, parameters, tests, results; plus Workflow Management), COPETAS (field-operations data).
- **Production code generation**: TargetLink (dSPACE's own; separate dossier territory, referenced here because it is the other half of why the model estate is dSPACE-shaped).
- **Integration seam for third parties**: the **Platform API Package** (model access/management across VEOS and SCALEXIO) and the ASAM **XIL API** server.

For an SDV programme the relevant sentence is dSPACE's own: the Stellantis quote on the company page — *"The VEOS SIL platform enables the integration and execution of entire virtual ECU networks (V-ECUs) – an important success factor for an efficient shift-left strategy in the context of software-centric vehicles."*

## 2. Version and release reality

- **Train**: one release per half-year, named `20xx-A` (≈May) / `20xx-B` (≈November). **dSPACE Release 2026-B is dated November 2026** on the release page — so the current train is 2026-B as of this dossier.
- **Component versions do not match the release name.** ConfigurationDesk and Bus Manager **2025-B are versioned 26.1**; ASM and AURELION carry their own numbering (census recorded AURELION 26.3 / SIMPHERA 26.3 in 2026-B — re-check before reuse).
- **Explicit backward-compatibility policy, and it is a licence gate**: ConfigurationDesk/Bus Manager 2025-B (26.1) "is compatible with dSPACE Releases 2025-B, 2025-A, 2024-B, and 2024-A … **It requires a license with a maintenance end date of February 28, 2026, or later.**" Full compatibility with VEOS 2024-A for BSC files needs **VEOS 24.1 Patch 2**; combining with 2024-A/B needs ApplTools ≥24.1.0.81 or ≥24.2.0.79, and SYNECT/WFM ≥24.1.0.33. This is a version-compatibility matrix, not a version.
- **Deprecations actually in flight** (from the same patch page): export of legacy **HTFX hardware-topology files in XML is removed** — customers must migrate to the JSON HTFX format introduced with ConfigurationDesk 2023-B; support for **FPGA model INI and ZIP files is removed** in favour of `.FPGAC` build results from FPGA Programming Blockset ≥2022-B. dSPACE also flags a **behavioural change on VEOS in 2026-B: "Changed time base for diagnostic communication via UDS on CAN"** — i.e. a silent result-affecting change in a validation platform.
- **Python coupling**: products in Release 2024-A support Python 3.11; ConfigurationDesk 2025-B (26.1) additionally installs 3.12 and *reassigns Windows `.py` file associations*, which dSPACE itself warns can break MATLAB-facing scripts.
- **Speed versus the automotive cycle**: a twice-yearly train with hard maintenance gating is faster than an ECU programme's release rhythm but slower than an SDV CI loop. dSPACE's own SDV positioning at CES 2026 is CI/CT and **test-farm management**, i.e. it is trying to become the thing that runs inside the pipeline rather than the bench the pipeline waits for.

## 3. Interfaces a developer touches

Standardised / documented seams: **ASAM XIL API** (note 2026-B: *"You can only use the dSPACE XIL API servers of dSPACE Release 2026-A and dSPACE Release 2026-B"*; third-party XIL servers must be on .NET, e.g. .NET 8+), **FMI** (import 2.0 and 3.0; 2026-B adds **generation** of FMUs, "FMI 3.0 for standalone V-ECUs that do not use bus communication", and **32-bit FMU support on SCALEXIO**), **XCP on Ethernet** for model/V-ECU access, ASAM **MDF** measurement files, **UDS on CAN**, AUTOSAR Classic/Adaptive V-ECUs, OpenDRIVE/OpenSCENARIO through ASM Traffic (2026-B adds weather-condition control for AURELION "via ASM Traffic scenarios" and "via OpenSCENARIO scenarios").

Proprietary surfaces, which is where the work actually lives: the ConfigurationDesk application plus its **HTFX** hardware-topology file and **BSC (bus simulation container)** files; **FPGAC** FPGA build artefacts; the ConfigurationDesk **automation interface** (extended in 2026-B); ControlDesk layouts; AutomationDesk **VTF/ITF** test definitions; ModelDesk/ASM model libraries; the **Platform API Package**; SYNECT project format; VEOS simulation configuration and the Python/CLI surface; `SYNTHESIS` command-line model build. AURELION and ASM models are dSPACE-format by construction.

## 4. Standards and conformance

| Claim | Status | Basis |
|---|---|---|
| FMI 2.0 + FMI 3.0 co-simulation import on VEOS; FMI 3.0 FMU **generation** for standalone V-ECUs | conformant *by vendor statement*; dSPACE publishes no conformance-checker result | dSPACE VEOS page; dSPACE Release 2026-B page |
| ASAM XIL API | claimed, restricted to the two current releases | Release 2026-B page |
| ASAM founding member | confirmed — "1999 … A founding member of ASAM e.V." | dSPACE Milestones page |
| AUTOSAR premium member | confirmed — "2004 Premium member of AUTOSAR" | dSPACE Milestones page |
| FlexRay consortium member | confirmed — 2002 | dSPACE Milestones page |
| ASAM OpenLABEL, OSI, OpenCRG | **not found on the pages read** — do not attribute | absence, 2026-12-26 |
| dSPACE AUTOSAR Compare supports AUTOSAR R24-11 | vendor release note (2025-B) | `L07-036` evidence item; not re-read here — re-check |

No public third-party conformance register exists for FMI or XIL that names dSPACE; ASAM publishes no conformance list. So: **conformant, self-declared, untested publicly** — which is the normal state in this layer and should be said plainly rather than upgraded.

## 5. Certification and safety posture

This is the genuinely differentiated part of the dSPACE story, and it is also the study's #1 evidence gap.

What dSPACE states, on its own pages:
- **10 October 2023 (Paderborn press release)**: "After the successful ISO 26262 certification of the entire Automotive Simulation Models (ASM) tool suite, the sensor-realistic 3D environment **AURELION**, and the user interface **ModelDesk**, dSPACE is now the world's first provider of a fully certified tool chain … **TÜV Süd** had previously certified both the **VEOS** integration platform and the **SIMPHERA** validation framework." Scope claimed: "fully ISO 26262:**2018**-certified environment, **for all automotive safety integrity levels (ASIL)**", covering scenario creation through V-ECU integration to verification/validation, "for homologation of functions for driver assistance systems, autonomous driving, and electromobility".
- **A second dSPACE press release** ("dSPACE Tools Achieve Certification According to ISO 26262", undated in the page HTML): TÜV Süd certification for **VEOS, Real-Time Testing (RTT) and the Platform API Package**, usable "in safety-related development projects according to ISO 26262:2018 for all ASIL", users "are supplied with **safety manuals** to support them in their deployment"; it adds that **AutomationDesk and SIMPHERA had already been certified**.
- **2009**: "TargetLink … is certified by certification organization **TÜV SÜD according to ISO 26262 and IEC 61508**" (Milestones page; Wikipedia cites a "TargetLink 3.2 certified by TÜV SÜD" reference).
- The VEOS product page's own wording is weaker and is the one to quote in a diligence report: *"VEOS is **suitable to be used in** safety-related development projects according to ISO 26262:2018 for any automotive safety integrity level (ASIL)."* Suitable-for-use ≠ the platform being safety-relevant itself.

**Certificated references found: none public.** No certificate number, report number, issue date per tool, or scope document is published on dspace.com; TÜV SÜD's own certificate database was not reachable at the study cut-off. The correct sentence is: *vendor claims TÜV Süd ISO 26262:2018 certification of VEOS, RTT, Platform API Package, ASM, AURELION, ModelDesk, AutomationDesk and SIMPHERA; assessor named, certificate reference and per-tool dates not published.*

What the customer inherits: the **safety manuals** define the assumptions-of-use (exact tool version, host OS, supported model types, operational conditions). Because the manuals are only available with a licence and mydSPACE login, an OEM cannot pre-verify the assumption set before purchase — that is a procurement-risk point, not a criticism of the certification.

## 6. Hardware and OS reach

- Hosts: Windows (workstation and **Windows Server LTSC 2022 (21H2)** / **LTSC 2025 (24H2)** per the 2026-B release page), **Linux for VEOS**, **Docker/containers**, and dSPACE demonstrated VEOS on **ARM-based AWS Graviton** processors for cloud SIL ("Platform independence becomes an important requirement…", learning-center item).
- Real-time targets: SCALEXIO (incl. the new **SCALEXIO Processing Unit ES** supported in ConfigurationDesk 26.1), MC4/DSK processor boards, MICROSPEC, plus MicroAutoBox II/III and MicroLabBox for prototyping.
- New in 2026-B: **containerised applications deployed directly on SCALEXIO**, plus a SCALEXIO web-UI **web API** for firmware update and restart — the first time the bench itself is scriptable in the way a CI runner is.
- FMU binaries are platform-specific, so an FMU built for the PC host is not the FMU that runs on SCALEXIO — 32-bit FMU support on SCALEXIO is only arriving in 2026-B.
- Third-party tool coupling: Simulink/MATLAB versions are pinned per dSPACE release (the 26.1 page explicitly warns about MATLAB/Python interaction), AMD Vivado 2026.1 for FPGA work.

## 7. Licensing and commercial terms

**Technology**: as of **dSPACE Release 2017-B**, dSPACE replaced the former **WibuKey** scheme with **CodeMeter** (Wibu-Systems). Types documented by dSPACE: (a) **single-user / node-locked licences**, (b) **CmDongle**-based single-user licences — *replaced as of Release 2018-B for SYNECT by* **(c) SYNECT user licences**, and (d) **floating network licences** served by a **dSPACE License Server**, reachable via CodeMeter Runtime and **borrowable** into a "dSPACE Borrow Container" or onto a CmDongle. Archives are **encrypted and decrypted against the licence** at install.
**Commercial model**: the entitlement is **maintenance-bounded** — new releases are gated on a "license with a maintenance end date of … or later". The characterisation "licence plus box" is accurate: software seats + processor/HIL hardware + per-product options (ASM, AURELION, SystemDesk, Bus Manager, SIMPHERA, AutomationDesk, RTT are separately purchasable options listed under "Optional Products" on the VEOS page).
**What is published vs quoted**: published — the licence *technology*, licence *types*, the maintenance-end-date mechanism, the release/compatibility matrix, and mydSPACE self-service License Management. Not published — **any price**. There is no dSPACE price list on the public site and no per-seat or per-terminal rate card; all of it is quote/NDA. Evaluation access: **no public free trial or community edition of VEOS or ConfigurationDesk was found**; downloads require a mydSPACE account. Source availability: binary only; the Platform API Package is a documented API, not open source.
Redistribution rights for generated artefacts: not determinable from public material — the public PDF (`purchase-terms-and-conditions_dspace_02.2026_en.pdf`, revised 2026-02-02) is dSPACE's **terms of *purchase*** (dSPACE as customer of suppliers), not an end-user licence; the EULA ships with the product and is behind mydSPACE. That asymmetry is worth noting: dSPACE's own supplier terms are public, its customer licence terms are not.

## 8. Adoption evidence

Named, on dSPACE's own site (vendor-published, so grade the claims accordingly):
- **Stellantis** — VEOS SIL quote on the company page; plus a **2025-01-07 press release, "Stellantis partners with dSPACE to accelerate cloud-based development of vehicles"** (announced partnership, not a disclosed production programme).
- **ZF** — SCALEXIO platform quote ("flexibly configurable and freely scalable").
- **BMW Group** — reinforcement-learning agents deployed using **RTMaps** middleware (an acquired dSPACE/Intempora technology; Intempora taken over 2020).
- **Infineon** — dSPACE HIL for onboard-charger / DC-DC converter control-software testing.
Legacy/wider references (Wikipedia citation list, weak): Visteon HIL, Scania HIL, Daimler AG diagnostics validation, HondaJet integration tests.
**Correct maturity reading**: this is **in-use tooling**, not vehicle content — there is no dSPACE code in a shipping ECU except where TargetLink-generated code was deployed, which dSPACE does not enumerate. Named-programme counts are not disclosed. dSPACE sells through regional entities: USA 1991, France 2001, UK 2002, Japan 2005, China 2009, Croatia 2018, Korea 2021, India 2023, Sweden 2024 (**dSPACE Nordic AB**), **Italy 2026**.
**dissecto**: business taken over **3 December 2025** (Paderborn/Regensburg release); technologies **HydraVision, HydraLink, HydraHat, HydraProbe** plus training/consulting/pen-testing; Regensburg kept as a competence and development centre; co-founder Alexander Meisel quoted. This extends dSPACE from functional-safety validation into ISO/SAE 21434-style security testing.

## 9. Lock-in mechanics — the concrete cost of leaving

Ranked by how much they actually cost to leave:

1. **Certified-artefact coupling (the real one).** dSPACE's selling point is that its tools carry ISO 26262:2018 evidence with safety manuals *per product version*. That evidence is the expensive artefact, not the licence. Move the rig to another vendor and the qualification of the environment restarts: new safety manual assumptions, new tool-qualification rationale, new assessor conversation. This converts a tool decision into a **safety-case decision**, which is exactly why nobody is first to switch on an ASIL item.
2. **Rig configuration formats with no neutral exchange.** ConfigurationDesk `.def` projects, **HTFX** hardware topology, **BSC** bus simulation containers, **FPGAC** FPGA build results, INCOSYS, ControlDesk layouts, AutomationDesk **VTF/ITF**. There is no ASAM or ISO format for "a HIL rig definition". Worse, dSPACE **deprecates them on its own schedule** — the XML HTFX export and the FPGA INI/ZIP flow are *removed*, with a documented migration path — so a customer freezing on an old release still pays the migration.
3. **Hardware coupling.** I/O boards, processor units, FPGA applications and the bus simulation model are physical. A SCALEXIO bench is a capital asset on a 7–12 year life; the test farm exists before the programme does.
4. **Maintenance-bounded licensing.** CodeMeter entitlements are gated by a maintenance end date, so "stay on the release we qualified" is not a zero-cost option indefinitely; and the release/compatibility matrix means a partial upgrade cascades.
5. **Model estate.** ASM vehicle/environment models and TargetLink models are dSPACE-format. This is the *weakest* of the five, because dSPACE deliberately made it portable — **FMI is the sanctioned seam** ("Support of standardized interfaces and artifacts in order to let you use the best in class tools"; FMI 3.0 import and generation). A customer can hand a supplier an FMU instead of a Simulink model; a customer cannot hand them a `.def`.

**Migration cost estimate from a credible source: none published — not determinable from public material.** Any real number comes from an OEM's own requalification plan; the closest public proxy is dSPACE's own framing that certification "can significantly accelerate the overall homologation" — the inverse of which is the switching cost.

## 10. Integration risk and known failure modes

- **Result-affecting silent changes**: the 2026-B note on a *changed time base for UDS-on-CAN diagnostics on VEOS* is the class of problem. A validation platform that changes bus timing semantics between releases invalidates comparability of stored evidence unless regression is re-run.
- **Version-matrix maintenance**: 26.1 works against four releases but needs specific patches of VEOS, SYNECT/WFM and ApplTools; only two XIL API server releases are usable. This is an operational burden that lands on the test-farm team.
- **Environment drift**: two Python interpreters on one host with file-association hijacking; MATLAB version pinning; Vivado pinning for FPGA.
- **Host OS policy**: support is limited to named Windows (incl. LTSC 2022/2025) plus Linux for VEOS; a Linux-first CI estate therefore only partially matches the toolchain.
- **Cadence mismatch**: HIL procurement cycles are long and hardware-bound; the census's "medium" integration risk with "conflicts with SDV release cadence" is the right call and is corroborated by dSPACE's own CES 2026 CI/CT/test-farm positioning.
- **Market exposure**: dSPACE itself flagged, in the 2025-04-29 release, "the current crisis in the European automotive industry and a subdued business outlook for the current fiscal year" — while still reporting growth and committing to a new plant.
- **Widely repeated error to avoid**: **TESSY is Razorcat Development's product, not dSPACE's** (dSPACE is a distributor). The register carries this as `SW-L11-030` ("TESSY automated unit and integration test (Razorcat Development GmbH)"); do not re-import the old claim.

## 11. Alternatives and the actual trade

- **NI / Emerson (VeriStand, SW-L09-036)** and **OPAL-RT** — hardware-flexible, more software-defined, less AUTOSAR-aware; you lose the certified-tool-chain argument and the AUTOSAR V-ECU depth, you gain control of the bench definition and a path onto non-proprietary I/O.
- **ETAS (Bosch) LABCAR / INCA side** — the closest full-stack rival for powertrain/chassis HIL. Note the nuance the sources give: **LABCAR HiL brand/technology went to Shanghai Vehinfo (蔚赫信息) in late 2022** (first LABCAR HiL delivery 2023-12-18), **yet ETAS still ships DESK-LABCAR v3.8.0** — so it is a partial, China-localised transfer, not an ETAS exit.
- **Cloud/SIL-native**: dSPACE's own **SIMPHERA** vs **Applied Intuition** and **NVIDIA DRIVE Sim/Omniverse** — this is where "licence plus box" gets attacked; greenfield AD programmes drift there (census direction-of-travel, not a documented loss).
- **IPG CarMaker / rFpro / Cognata / Foretellix** — best-in-class on one slice (dynamics, track/racing realism, scenario coverage) and typically bought *into* a dSPACE rig rather than replacing it.
- **Open alternatives**: CARLA / Eclipse SUMO / openPASS (D39) are free but unqualified; the honest axis is **FMI + OSI + OpenSCENARIO as the portable seam**, which lets an FMU built in an open tool run inside VEOS. dSPACE's competitive answer to open source is compliance with the interfaces, not a price.
- **Where dSPACE loses**: price opacity, Windows-centricity, closed rig formats, hardware lead times, and the absence of a public evaluation route. **Where it wins**: the certified validation chain, the breadth of real-time I/O, AUTOSAR V-ECU depth, and the fact that OEM test specifications name it.

## 12. Open questions / census conflicts

**Conflicts with census records (reported here, not edited):**
1. **`L07-036` (entity, dSPACE) carried a materially wrong founding and now takes `L11-006`'s.** It stated `founded: 1985` and "founded by **Prof. Jurgen Abel**"; dSPACE's own Milestones page says "**1988 | The foundation stone — dSPACE is launched as a spin-off from the University of Paderborn**", celebrates the **25th in 2013** and the **30th in 2018**, and the founder named in the 2025 release and the imprint chairman title is **Dr. Herbert Hanselmann**. The 1985/Abel row was probably a conflation of the pre-company institute work with the GmbH founding. `registers/corrections.json` carries the correction, sourced to dSPACE's own release and Wikipedia.
2. **Legal name is stale in all three entity rows.** dSPACE's imprint (read 2026-12-26) names **dSPACE Group SE & Co. KG**, Rathenaustrasse 26, 33102 Paderborn, **General partner: dSPACE Group Management SE, AG Paderborn HRB 17955, Executive Director Dr. Carsten Hoff, Chairman of the Board Dr. Herbert Hanselmann**; the Feb-2026 purchase terms enumerate **dSPACE Group SE & Co. KG, dSPACE Group Management SE, dSPACE Alpha Beteiligungsgesellschaft mbH, dSPACE Beta SE & Co. KG, dSPACE SE & Co. KG**. **dSPACE GmbH (AG Paderborn HRB 1439)** still exists as a group company. The April 2025 "holding umbrella" has therefore been legally executed as an SE & Co. KG — worth its own row.
3. **Headcount, resolved with dated sources.** Company statement **2025-04-29: "over 2,800 worldwide, approx. 1,700 at Paderborn"** ← the citable figure. Wikipedia infobox: **2,900 (2025)**, lead text "**about 3,000**". Third-party tracker cited in `L11-006`: Revelio **3,461 (June 2026)**. The "~2,000" figure is stale (pre-2020 vintage) and should not be carried forward. Recommend `headcount: 2800, headcount_year: 2025, basis: reported` with the divergence noted.
4. **`SW-L11-009` product name "CONFIGURATION DESKTOP" is a mis-transcription of dSPACE ConfigurationDesk.** The same record's version field says "Current dSPACE release train" — replace with **"dSPACE Release 2026-B (November 2026)"**.
5. **`SW-L11-009` certification list is incomplete.** It names "Real-Time Testing software and the Platform API Package … and ASM, AURELION and ModelDesk", but omits **VEOS** and **SIMPHERA** and **AutomationDesk** as separately TÜV-SÜD-certified items, and omits **TargetLink (2009, ISO 26262 + IEC 61508)**. Also, the record's `lock_in: "Very high through hardware coupling"` understates the mechanism — hardware is real, but the **certified-artefact + rig-format** coupling is the binding part (§9).
6. **`L07-036` lists products as "VEOS? (unverified naming)" and "SYNET? (unverified naming)".** Both are real: **VEOS** and **SYNECT**. Drop the question marks.
7. **`L07-036` omits ControlDesk↔ConfigurationDesk distinction** and lists "ControlDesk … release 2025-B" correctly, but the record's `contradictions:null` should carry the founding-date conflict above.

**Open questions:**
- Certificate/report references and per-tool issue dates for the TÜV Süd ISO 26262:2018 certifications — not public; would need the customer's own certification package or TÜV SÜD's register.
- dSPACE's *customer* licence terms and EULA, and whether generated FMUs/compiled SIL artefacts may be redistributed to suppliers — not public; mydSPACE + signed order.
- Whether VEOS scales economically for cloud CI (per-core vs per-seat metering of floating licences in a container fleet) — the licence-type documentation does not address cloud metering; only dSPACE + a customer reference would.
- SIMPHERA's licence model in the cloud (per simulation-hour vs seat) — not published; a named-customer check would settle it.
- dSPACE's own revenue for 2025 and 2026 — only the 2024 figure (+14% to >€460 M) is public, in the 2025-04-29 release.
- Whether the new Almepark plant (6.5 ha, ~400 employees, completion planned mid-2027) is on schedule — last public statement is the April 2025 release.

## Sources

1. dSPACE, "dSPACE Paves the Way for the Future — Generation Change in the Shareholders and New Build at the Paderborn Location", 2025-04-29 — https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/dspace-generation-change.cfm
2. dSPACE, "Milestones" (company history page, read 2026-12-26) — https://www.dspace.com/en/pub/home/company/companyhistory.cfm
3. dSPACE, "Imprint & General Terms and Conditions" (legal entity, HRB, signatories) — https://www.dspace.com/en/pub/home/imprint.cfm
4. dSPACE, "General Terms and Conditions of Purchase", revised **February 2026** (PDF, Last-Modified 2026-02-02) — https://www.dspace.com/files/pdf1/purchase-terms-and-conditions_dspace_02.2026_en.pdf
5. dSPACE, "Certified Tool Chain for Validating Automotive Functions", 2023-10-10 — https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/certified-tool-chain-for-valid.cfm
6. dSPACE, "dSPACE Tools Achieve Certification According to ISO 26262" (VEOS, RTT, Platform API Package; TÜV Süd; safety manuals) — https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/dspace-tools-achieve-certifica.cfm
7. dSPACE, "VEOS" product page (functionality, FMI 3.0, XIL API, XCP, ISO 26262-suitability statement, optional products, Docker/cloud) — https://www.dspace.com/en/pub/home/products/sw/simulation_software/veos.cfm
8. dSPACE, "dSPACE Release 2026-B" (November 2026) release-highlights page — https://www.dspace.com/en/pub/home/products/releases/dspace-release-2026-b.cfm
9. dSPACE, "ConfigurationDesk and Bus Manager 2025-B (26.1)" compatibility/patch page — https://www.dspace.com/en/pub/home/support/patches/prddl/cfddl/cfd261.cfm
10. dSPACE, "New Licensing Technology" (CodeMeter since 2017-B, WibuKey legacy, floating network licences, SYNECT user licences, borrowing) — https://www.dspace.com/en/pub/home/support/instlicsc/newlictechpt.cfm
11. dSPACE, "dSPACE Takes Over dissecto", 2025-12-03 — https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/dspace-takes-over-dissecto.cfm
12. dSPACE, company page (customer quotes: Stellantis, ZF, BMW Group, Infineon) — https://www.dspace.com/en/pub/home/company.cfm
13. Stellantis, "Stellantis partners with dSPACE to accelerate cloud-based development of vehicles", 2025-01-07 — https://www.stellantis.com/en/news/press-releases/2025/january/stellantis-partners-with-dspace-to-accelerate-cloud-based-development-of-vehicles
14. Wikipedia, "dSPACE (company)" (founding 1988, Herbert Hanselmann, product-history timeline, 2,900/2025 headcount) — https://en.wikipedia.org/wiki/DSPACE_(company) *(trade/tertiary; note its own "promotional tone" banner dated April 2026)*
15. Northdata, dSPACE GmbH, AG Paderborn HRB 1439 (register existence of the GmbH alongside the SE & Co. KG) — https://www.northdata.com/dSPACE%20GmbH,%20Paderborn/HRB%201439
16. PwC Germany deal announcement tombstone (dissecto) — https://www.pwc.de/en/branchen-und-markte/tombstones/deal-announcement-11-25-service-industries.html
17. dSPACE, "CES 2026 – dSPACE" (CI/CT and test-farm-management positioning), 2026-01 — https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/ces-2026-dspace.cfm

## Machine-readable summary
```yaml
id: D37
record: SW-L11-009
artifact: dSPACE VEOS + ConfigurationDesk / SCALEXIO simulation and HIL environment
owner: dSPACE Group SE & Co. KG (Paderborn; GP dSPACE Group Management SE, HRB 17955)
buildable: conditional
evidence_grade: A
cert_refs_found: ["TUEV SUED ISO 26262:2018 for VEOS + Real-Time Testing + Platform API Package (dSPACE press release, certificate number not public)", "TUEV SUED ISO 26262:2018 for ASM + AURELION + ModelDesk, 2023-10-10 (no certificate number published)", "TUEV SUED certification of TargetLink to ISO 26262 and IEC 61508, 2009 (no certificate number published)", "no public certificate/report reference for any dSPACE tool"]
licence_model: "proprietary; CodeMeter (Wibu) since Release 2017-B - node-locked single-user, SYNECT user licences, and floating network licences via dSPACE License Server with borrowing; releases gated on a licence maintenance end date; pricing NDA-only"
adoption_grade: in-production
lock_in: high
open_questions: ["public certificate/report numbers and per-tool issue dates for the TUEV SUED ISO 26262 claims", "dSPACE customer EULA terms and redistribution rights for generated FMUs and SIL artefacts", "floating-licence metering model for VEOS in container/cloud CI", "2025 and 2026 revenue (only FY2024 >EUR 460M is public)", "Almepark Paderborn build status vs mid-2027 target"]
```
