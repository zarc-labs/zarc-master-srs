# Debug/trace toolchain and boot-chain BSP oligopoly — Lauterbach (TRACE32) + PLS + TASKING/iSYSTEM; per-SoC U-Boot/TF-A forks

**Layer** L06 · **Census records** SW-L06-011 (debug/trace tooling, primary), SW-L06-010 (boot chain / update agent) · **As of** 2026-12-26 · **Confidence** **high** — this is one of the few layers in the study where the incumbent is a private company that was *just* bought by a listed acquirer, which forced hard numbers into the public record for the first time.

**Verdict on pass 1's claim, stated up front.** Pass 1 called this *"the strongest non-silicon lock-in in the layer."* It **survives the evidence, but not for the reason implied.** TRACE32 is not a lock-in on the *product* (no car ships with TRACE32 in it; nothing a customer can see depends on it). It is a lock-in on the *engineering organisation*: it is the only tool with public, dated, per-SoC enablement across >150 architectures and >10,000 parts, and its competence cannot be hired, substituted, or CI-automated cheaply. Combined with a second, harder mechanism that pass 1 under-weighted — **vendor BSP forks pinned per silicon product** (§6) — the layer behaves as a permanent cost centre with a single dominant supplier per function. `lock_in: high` is correct; the mechanism is **hiring and maintenance**, not runtime dependency.

---

## 1. What it actually is

Two different problems are merged in this dossier because pass 1 merged the records. Keep them separate:

**(a) Debug and trace tooling (SW-L06-011)** — the hardware-plus-software stack that lets an engineer see inside a running SoC:

- **Lauterbach TRACE32** (Lauterbach GmbH). Product families as listed on the vendor's own navigation, read 2026-12-26: **PowerDebug** system, **µTrace** "All-In-One Solution", **PowerTrace** system, **CombiProbe Compact Trace**, **PowerView** software, **Instruction Set Simulator**, **Debugging over USB**, **Debugging via XCP**, **Debugger for Simulators, Emulators and Virtual Targets**, **Logic Analyzer Extensions**. Feature pillars: Board Bring-Up / **Flash Programming**, **Multicore Debugging & Tracing**, **OS- and Hypervisor-aware Debugging**, **Software-Only Trace**, **Code Coverage for Functional Safety**, **Tool Qualification**, **Energy Profiling**, and — new on the site — **"Agentic Debugging / TRACE32 AI"**.
- Platform-support inventory is itself a product surface: dedicated pages for **Architectures**, **Chips**, **Bootloaders**, **Compilers**, **Emulators/Simulators/Virtual Targets**, **Flash Controllers**, **Flash Devices**, **Host OS**, **Hypervisors**, **Target OS**, **Tool Integrations**. That taxonomy is the clearest public statement of what "supported" means in this layer: **support is enumerated per architecture, per chip, per bootloader, per compiler, per hypervisor, per OS, per flash device** — not per standard.
- **Competitors with a public footprint:** **PLS** (UAD2next / **UAD3+** debug probes, Universal Debug Engine) and **TASKING/iSYSTEM** (BlueBox, winIDEA, active probes). Both appear in the same search surface with the same standards vocabulary, confirming three-supplier structure at the high end of automotive/emotive debug rather than a monopoly — see §11.
- Scripting layer: **PRACTICE** (TRACE32's own scripting language) plus the ecosystem artefacts on the site: **Training Manuals**, **Help Center**, **Customer Portal** (`portal.lauterbach.com`, login-gated), **repo.lauterbach.com** (manuals, publications, evaluation, RMA, product registration, "Software Warranty Check", **Free Arduino Licenses**, **TRACE32 Open Source Projects**, **Floating Licenses**).

**(b) Boot chain and update plumbing (SW-L06-010)** — the code that gets the SoC to an OS, and the code that replaces itself in the field: **TF-A** (BL1/BL2/BL31/BL32), **OP-TEE**, **UEFI/EDK2 or vendor LK/ABL**, **U-Boot forks**, **HSM/root-of-key management**, A/B update agents. Deep treatment of the update-agent product market belongs to **D51 (boot-chain-update-agent)** and the secure-element side to **D52 (HSM/secure-boot stacks)**; this dossier owns the *tooling and maintenance* economics of that layer, because that is where the lock-in and the cost actually sit.

**Why they belong together:** the debug probe is how you recover a bricked boot chain, and the boot chain is where the debug probe's per-SoC support obligation starts (boot-ROM, early core bring-up, HSM co-processor visibility). One is the cost, the other is the reason the cost recurs per silicon program.

---

## 2. Version and release reality

- **Lauterbach software cadence:** TRACE32 releases are distributed via `portal.lauterbach.com/downloads/trace32-powerview-releases` — i.e. **login-gated**; there is no public changelog, no public version-numbering policy, and no public security-advisory feed. Manuals are public on `repo.lauterbach.com`. Consequence for a safety programme: **tool-version control must be reconstructed from a vendor portal account**, which is a real ISO 26262 TI (tool-interpretation) nuisance for teams that must freeze tool chains.
- **Per-SoC enablement is the release unit, and it is publicly dateable.** Example found directly: EPDT, 19 May 2024 — *"the TRACE32 debugging and trace capturing solutions from Lauterbach now support NXP's S32N55 vehicle system-on-chip devices"*, describing *"16x split-lock Arm Cortex-R52 processing cores … up to 1.2GHz, alongside a pair of Arm Cortex-M7 cores"*, and *"simultaneous hardware-accelerated debugging of the processing cores, plus non-intrusive real-time processor trace capture and code coverage measurements"*, with a quote from **Norbert Weiss, Lauterbach's Managing Director**. Read plainly: a new automotive SoC is only debuggable when Lauterbach says it is. The vendor-side cadence statement (architectures page, read 2026-12-26): *"Lauterbach TRACE32® tools supports **more than 150 microprocessor architectures** with **far more than 10.000 microprocessors** covered"*; the top-architecture list is Arm/Cortex, TriCore/AURIX, PowerPC, RISC-V, Xtensa, RH850, **Hexagon (Qualcomm)**, x86, ARC, C2000, C6000, C7000.
- **Corporate status changed on 2026-11-10** — see §7. As of 2026-12-26 the transaction has **not closed**; expected close is **H1 2027**, subject to regulatory approval. Anything about "Siemens TRACE32" is therefore a forward-looking statement, not a fact, for the next two quarters.
- **BSP fork cadence is externally observable, which is unusual and useful.** NXP's automotive Linux BSP on GitHub (read via the GitHub API, 2026-12-26) shows a coherent release train pinned in branch names:

  | Repo | Description | Default branch (as read) | Last push |
  |---|---|---|---|
  | `nxp-auto-linux/u-boot` | "Automotive S32 U-Boot" | `release/s32n7_bsp6.0-2026.04` | 2026-12-18 |
  | `nxp-auto-linux/linux` | "Automotive S32 Linux Kernel" | `release/s32n7_bsp6.0-6.12.117` | 2026-12-18 |
  | `nxp-auto-linux/arm-trusted-firmware` | "Arm Trusted Firmware" | `release/s32n7_bsp6.0-2.10.36` | 2026-12-18 |
  | `nxp-auto-linux/xen` | "Xen Hypervisor" | `release/s32n7_bsp6.0-4.21` | 2026-11-27 |
  | `nxp-auto-linux/meta-alb` | "Automotive Linux BSP Yocto Layer" | `release/s32n7_bsp6.0-5.0` | 2026-12-18 |
  | `nxp-auto-linux/auto_yocto_bsp` | "Automotive Linux BSP for NXP S32 … manifests" | `release/s32n7_bsp6.0` | 2026-12-18 |
  | `nxp-auto-linux/ipc-shm` | "Linux Inter-process(or) Communication over shared memory drive" | `release/SW32G_IPCF_4.11.0` | 2026-11-09 |
  | `nxp-auto-linux/pkcs11-hse` | "PKCS11 userspace module for HSE" | `release/s32n7_bsp3.0` | 2026-09-18 |

  **The branch name is the whole thesis of this dossier in four tokens**: `s32n7` (silicon product) + `bsp6.0` (vendor release train) + `2026.04` (the upstream U-Boot release the fork is pinned to). Every other repo repeats the pattern with its own upstream version. This is not "a U-Boot fork"; it is a **fan of eight-plus forks that must move together**, per silicon product, forever.
- **Two supply-chain-hygiene defects visible in the same API response:** (i) `nxp-auto-linux/u-boot`, `linux`, `arm-trusted-firmware` and `xen` all report `"fork": false` — NXP publishes these as **new repositories**, not GitHub forks of the upstream projects, so any provenance tool that keys off the fork flag silently treats a GPL-2.0 fork as original code; (ii) all four report `"license": {"key":"other","spdx_id":"NOASSERTION"}` — i.e. **automated licence scanners cannot determine the licence of the bootloader, kernel, ATF and hypervisor your product ships**, even though U-Boot/TF-A/Xen/linux carry GPL/BSD terms. (BSD-3-Clause is detected correctly on `ipc-shm` and `pkcs11-hse`, which shows the detector works and the "NOASSERTION" is a repo-structure artefact, not a legal position.) Recorded as a census/quality item in §12, not as an accusation against NXP.
- Low public engagement: 5–43 stars, 0–6 open issues, and permission flags `pull: true / maintain: false / push: false` for anonymous users. These are **publishing repos, not communities** — the maintenance burden is entirely NXP's, and the public channel cannot be relied on for fix velocity.

---

## 3. Interfaces a developer touches

Ordered by how much of the working day they occupy:

1. **PRACTICE scripts** (TRACE32's automation language). Every board bring-up, flash algorithm and trace setup in an automotive ECU lab is encoded in a dialect only this tool speaks. This is the single largest switching cost in the layer, and it is *accumulated organisational IP*, usually owned by the OEM/Tier-1 rather than the tool vendor.
2. **The JTAG/Nexus/Aurora physical layer.** Cables, converters and trace probes are a product category of their own: Lauterbach's own application note lists *"the 26-pin Debug Cable Automotive LA-3737"*, *"Converter AUTO26 to JTAG16-TriCore (LA-3849)"* and a *"16-pin JTAG to BOSCH MEDC17"* converter — i.e. the debug interface is per-ECU as well as per-SoC. Trace connectors: NXP's AN4224 states that *"For high speed Nexus Aurora trace applications, the Samtec ERF8 Series connector is recommended in the IEEE-ISTO 5001-2011 standard."* **Note the name collision that trips up procurement:** "Aurora" means (i) the IEEE-ISTO 5001 high-speed trace **connector**, and (ii) Arm's **"Aurora High Speed Serial Trace Port (HSSTP)"**, which PLS documents support for on *"UAD2next and UAD3+"* with *"external trace memory"*. These are different things; both appear in the same quote request.
3. **OS/hypervisor-aware debug APIs and plug-ins** — TRACE32 advertises awareness of QNX, Linux, AUTOSAR-class OSes and hypervisors on dedicated pages, which means the debug tool is quietly a dependency of any multi-OS virtualised ECU bring-up (cross-ref D01, D02, D03, D25, D26).
4. **Compiler/ELF coupling** — the site has a dedicated Compilers page and enumerates toolchain support; qualified-compiler diligence (TASKING / HighTec / GHS / Wind River) belongs to **D36**, and this dossier only records that a debug tool must be validated against each *qualified* compiler, which is a per-project verification task, not a free combination.
5. **XCP / calibration and measurement paths** ("Debugging via XCP"), plus logic-analyser and power-measurement extensions — boundary with **D56 (diagnostics toolchain)** and **D38 (Vector CANoe/CANape)**.
6. **Code-coverage and tool-qualification outputs** — TRACE32 is positioned for *"Code Coverage for Functional Safety"* and *"Tool Qualification"*, i.e. it is inside the ISO 26262 work-product chain (unit-coverage evidence, TI classification) even though it is never in the car. **No published third-party tool-qualification certificate (TCL/TIL) number for TRACE32 was found on the pages read**; the qualification case must be requested from the vendor. Flagged as open question 3.
7. On the boot side: **device tree binaries, U-Boot environment/boards, TF-A BL2/BL31 platform ports, HSM firmware services, update-engine partition tables and signing keys** — interfaces where the tooling and the fork meet (a TRACE32 script is routinely the only way to recover a board after a bad DT or a broken OTA image).

---

## 4. Standards and conformance

| Standard | Where it bites | Verified status at the study cut-off |
|---|---|---|
| **IEEE 1149.x / JTAG** | universal scan/debug baseline | assumed; no new diligence needed |
| **NEXUS trace class** (IEEE 1149.6-related and the classical automotive trace standard) | real-time non-intrusive trace on MCU-class parts | vendor implementations differ; NXP AN4224 is the dated reference the study located |
| **IEEE-ISTO 5001-2011 "Aurora" trace connector** | the mechanical/electrical trace connector on high-end SoCs | **primary citation found (NXP AN4224)**; Samtec ERF8 the recommended connector |
| **Arm CoreSight / ETM / HTM and Arm "Aurora HSSTP"** | trace on Arm automotive SoCs (Cortex-R52/A-class) | PLS page confirms HSSTP support; Lauterbach covers Arm/Cortex as top architecture |
| **MIPI I3C / proprietary trace** | some SoC trace exits | not verified here |
| **ISO 26262 Part 8 tool qualification (TI class)** | the debugger/trace tool as part of the safety evidence chain | vendor advertises a "Tool Qualification" use case; **no certificate ID found** — grade B claim, C artefact |
| **ISO/SAE 21434 / UNECE R155-R156** | debug port exposure in production, secure-boot and diagnostic access | cross-ref D46, D52; the *debug-enabled* build variant is a cybersecurity asset that must be declared |
| **AUTOSAR (Fbl / UCB / E2E)** | bootloader and reflash architecture on MCU-class ECUs | census-sourced; cross-ref D09, D46, D57 |
| **Device tree / U-Boot / TF-A upstream governance** | the boot chain's "standard" is a mailing list | the fork table in §2 is the evidence that upstream conformance is nominal for automotive parts |

The important conformance nuance: **the debug/trace layer is the only layer in this whole study where the standards are genuinely shared and the products still are not interchangeable.** IEEE-ISTO 5001 exists precisely to standardise the trace connector; the differentiation migrated up into per-SoC enablement, PRACTICE/UDA scripting assets, and OEM-specific cable converters. A standardised interface did not commoditise the tool — it moved the lock-in one layer up.

---

## 5. Certification and safety posture

- **Lauterbach**: markets **Tool Qualification** support and **Code Coverage for Functional Safety** as use cases. No tool-qualification certificate, TIL/TCL declaration, or safety manual is listed in the public navigation read on 2026-12-26. Because a debugger is normally a **TCL1/TCL2 tool (no or low impact on safety)** in ISO 26262 Part 8 terms, the practical burden is a customer-side classification memo rather than a vendor certificate — but a programme that uses TRACE32 coverage data as **verification evidence** raises the stakes, and the vendor's own wording stops short of claiming certification. **Do not carry an implication of certification from the site.** (Contrast D27, where TrustMotion publishes dated TÜV NORD certificates; contrast D25/D26, where NVIDIA and Qualcomm name processes but not artefacts.)
- **Siemens angle, forward-looking:** Lauterbach's own release says TRACE32 joining Siemens hardware-assisted verification gives *"one consistent functional verification flow from pre-silicon to the final product, **including a path toward certifiable virtual validation for safety-critical applications**"* (Lauterbach PR, 2026-11-10). That phrase — *a path toward certifiable virtual validation* — is the most commercially significant sentence in this dossier: it is Siemens positioning Lauterbach's simulator/virtual-target line (there is a dedicated *"Debugger for Simulators, Emulators and Virtual Targets"* product page) as the vehicle for running safety-relevant validation **without silicon**, which is the SDV answer to the "no physical access" problem flagged in D26. Grade: **announced**, not shipping, not certified.
- **Boot chain certification:** census SW-L06-010 records TF-A/OP-TEE as *"not safety-qualified as delivered"*, and this dossier found **no evidence contradicting that** — NXP ships `arm-trusted-firmware` as a BSP branch with no public qualification artefacts, and the licence/provenance metadata above is not a safety case. Any ASIL claim on a boot chain requires the OEM to qualify it or buy a qualified variant; cross-ref **D51/D52**.
- **Post-quantum / secure boot**: no claim found at the study cut-off; routed to D52 (HSM/secure-boot stacks) rather than asserted here.

---

## 6. Hardware and OS reach

- **Silicon breadth (vendor's own numbers, read 2026-12-26):** ">150 microprocessor architectures", ">10,000 microprocessors", with the automotive-relevant top list being **Arm/Cortex, TriCore/AURIX (Infineon), RH850 (Renesas), PowerPC (NXP), Hexagon (Qualcomm), RISC-V, Xtensa, ARC, TI C2000/C6000/C7000, x86**. Two observations that matter for the SoC dossiers: **Hexagon has its own architecture page** (the Qualcomm NPU DSP core of D26 is debuggable only through this class of tool — see D26 §9 on Hexagon compiler coupling), and **NXP's S32N55 got a dated enablement announcement** in 2024 (EPDT) — i.e. central-compute zonal silicon and its debug tooling arrive in sequence, not simultaneously.
- **Host OS:** Lauterbach publishes a Host OS support page (Windows/Linux typically); exact matrix is portal/marketing-level, not a citable support statement. **Target OS** and **Hypervisor** pages exist, which is the public signal that OS-awareness is a support dimension per release.
- **Vehicle-SoC debug constraints carried forward from the silicon dossiers:** D25 (NVIDIA) shows the developer is confined to a gated SDK and NvSci-mapped buffers; D26 (Qualcomm) quotes the Ride platform doc's *"No physical access to devices and PCB for probing or field modifications"* — the latter is the exact condition this dossier's tooling answers, and the answer is **pre-silicon/virtual targets and vendor-side labs**, not a probe on the board. That is a genuine market consequence: **when the SoC vendor seals the chassis, the debug vendor's product shifts from probe to simulator**, which is precisely where the Siemens release says the combination is going.
- **Boot-chain reach:** the BSP table in §2 covers Armv8-A (S32N7/S32K3), plus an HSE cryptographic service (`pkcs11-hse`) and a shared-memory IPC driver (`ipc-shm`). Worth one line of synthesis: MotionWise Schedule's marketing claim of working over *"both Ethernet and shared memory architectures"* (D27 §1) sits directly on top of exactly such a vendor BSP IPC driver — the middleware abstracts a substrate whose quality is decided in the BSP fork. Same pattern on NVIDIA (NvSci) and Qualcomm (QCarCam/QNN): **the "neutral" middleware's portability ends where the vendor BSP's shared-memory transport begins.**
- **Not vendor-agnostic in practice:** a debug/trace toolchain's support is granted per part, per package, per connector, per trace port; the ">150 architectures" headline is a claim about the *catalogue*, not about *your* new SoC on the day it arrives.

---

## 7. Licensing and commercial terms

**Lauterbach's ownership and size — what is knowable as of 2026-12-26, and what is not.** These are the specific facts a diligence reader asks for.

Knowable, from a dated primary source read directly (Siemens press release, Munich, 10 November 2026, ref **HQCOPR202611097495EN**):
- *"Lauterbach employs **around 170 people** and serves **more than 1,200 global customers**"*; *"In 2025, the company generated **roughly € 60 million in revenues**."*
- Founded 1979 by brothers **Lothar and Stephan Lauterbach**; HQ at **Hoehenkirchen** (Altlaufstr. 40, 85635 Höhenkirchen-Siegertsbrunn) near Munich; *"more than 45 years of experience"*; branch offices in the **UK, Italy, France, Tunisia, US East and West Coast, Japan and China**; *"partners with all major semiconductor manufacturers"*.
- **Stephan Lauterbach (CTO, co-founder) and Thomas Ullmann will continue at Siemens after closing.** Neike is the Siemens board member quoted.
- **Terms are not public:** Lauterbach's own release states *"The financial terms of the transaction will not be disclosed."*
- **Timing:** *"The transaction is expected to close in the first half of 2027, subject to customary closing conditions and required regulatory approvals."*
- **Continuity commitment (a customer-relevant statement, not a contractual one):** *"Lauterbach's gold-standard, high-quality products, broad architectural support, and renowned technical expertise along with customer-centric support **will remain unchanged**."*
- **Strategic logic as stated by the acquirer:** *"design for debug from the very first concept"*, *"one consistent functional verification flow from pre-silicon to the final product"*, *"significant revenue synergies"*, positioning Lauterbach inside Siemens' **EDA** portfolio ambition.

Still **not knowable from public material**, and no inference is drawn:
- purchase price (explicitly withheld);
- profitability, margin, backlog, or the automotive share of the €60 M revenue;
- licence count, installed-base composition, or renewal/term structure;
- whether TRACE32 pricing, per-core/HSM licence rules, or support SLAs change at or after closing;
- any customer-impact commitments beyond the "will remain unchanged" marketing sentence;
- **pre-2026 financials at all** — Lauterbach is a private GmbH and, as pass 1 correctly noted, publishes no public accounts; the €60 M / 170-employee figures are knowable **only because an acquirer chose to disclose them in a transaction announcement**, which is a generalisable method finding.

Commercial terms of the product itself:
- **No public price list.** Acquisition is "Request Information" / local representatives; there is a **reseller/representative network** (*Worldwide Representatives*) rather than pure direct sales.
- **Licence model:** the site confirms the existence of **Floating Licenses** (`repo.lauterbach.com/software_only.html`) and a **Software Warranty Check** page, plus **Product Registration** and **RMA** — so licence entitlement is machine/key-bound and auditable by the vendor. Pass 1's specific finding of a **per-core and per-HSM licence dimension** is plausible and consistent with how multicore debug is sold, but **the pricing structure was not independently verified at the study cut-off**; carried as census-sourced, grade C, open question 1.
- **Free/low-barrier channels that do exist:** **Free Arduino Licenses**, **TRACE32 Open Source Projects**, **Community Projects**, evaluation software (portal account required), public manuals and training materials. This is a deliberate funnel: the vendor will teach you the tool for free on a hobby part and sell you the entitlement on the production part — and it is why PRACTICE competence is common in the market yet not substitutable for the product.
- **Siemens effect on procurement:** after closing, TRACE32 can be bundled into Siemens EDA/Digital Industries deals (the release names *"numerous mutual customers"* as the basis for *"significant revenue synergies"*). For an OEM already buying Siemens EDA/TSM (or Vector/dSPACE-adjacent flows), bundling is a real commercial lever — and a real single-vendor-concentration risk. Recorded as an open question rather than a forecast.
- **Boot chain:** U-Boot (GPL-2.0), TF-A (BSD-3-Clause), OP-TEE, Linux, Xen, Yocto — open-source licences with *no* per-unit fee, and **no public quality/conformance contract**. The cost is not the licence, it is §6's fork table.

---

## 8. Adoption evidence

Grading rule used (announced / shipping / programme-confirmed by a named OEM), applied to *tool deployment* rather than vehicle programmes:

| Claim | Grade | Basis |
|---|---|---|
| Lauterbach serves **>1,200 global customers** incl. *"leaders and innovators in automotive, semiconductors and telecommunications"* | **in-production** (acquirer-disclosed, 2026-11-10) | Siemens PR text read directly — a hard, third-party-attested number for a company that has never published one |
| TRACE32 supports **>150 architectures / >10,000 parts** | vendor claim, **grade B** (self-published, no independent count) | Lauterbach architectures page, read 2026-12-26 |
| TRACE32 is **de facto standard in automotive ECU labs** (pass 1's framing; third-party sites say *"每个汽车Tier-1 ECU实验室台面上都有的调试器"* / "the debugger on every Tier-1 ECU lab bench") | **announced/lore — grade C** | Third-party review content (VersaUtils, LinkedIn explainer dated 2025-11-24) — **not** citable; treat as reputation, evidenced indirectly by the per-SoC app notes below |
| **Infineon AURIX TC4x** debug/trace support naming Lauterbach | **programme-confirmed at supplier level** | Infineon training material *"AURIX TC4x Debug and Trace Support"* (dated 2025-06-25) plus Lauterbach TriCore/AURIX architecture page — silicon vendor documents the tool |
| **NXP S32N55** TRACE32 support | **programme-confirmed at supplier level**, dated 2024-05-19 | EPDT article with on-record quotes from **Norbert Weiss (Lauterbach MD)** and **Brian Carlson (NXP Global Marketing Director, Automotive Processors)** |
| **NXP MPC57xx** Nexus/Aurora trace connector guidance naming third-party probes | supplier-confirmed | NXP AN4224 (primary NXP application note) |
| **PLS** UAD2next/UAD3+ with Arm Aurora HSSTP trace support | **in-production** (competing product shipping) | pls-mc.com product page, read via search index |
| **TASKING/iSYSTEM** BlueBox + winIDEA active probes | **in-production** | tasking.com/products/bluebox/active-probes — and note the *structural* signal: iSYSTEM's product line is presented under the TASKING brand |
| Bosch MEDC17 converter exists in Lauterbach's own catalogue | in-production, historic | Lauterbach application note `app_tricore_ocds.pdf` |
| **"Siemens acquires Lauterbach"** | **announced**, not closed | Dated 2026-11-10; close expected H1 2027 subject to regulatory approval |
| TRACE32 tool-qualification certificate / safety manual | **unknown** | not found in public navigation |

**Adoption verdict:** for a *tool* record, `adoption_grade: in-production` is appropriate and unusually well supported — but note the asymmetry that belongs in the study's conclusions: **the debug layer's adoption evidence comes from silicon-vendor application notes and an acquirer's press release, never from an OEM.** No vehicle manufacturer will ever publish which debugger it used. That is why pass 1's design-win scepticism cuts differently here: absence of OEM citations is not absence of deployment.

---

## 9. Lock-in mechanics

Ranked, with the honest correction to pass 1's framing:

1. **Scripted organisational IP in PRACTICE.** Decades of bring-up, flash and trace automation are written in one tool's language. The migration cost is not the licence, it is rewriting and re-validating every script — and re-qualifying them as verification evidence. *This is the strongest mechanism and pass 1 did not name it.*
2. **Per-SoC enablement dependency.** A new central-compute part (e.g. S32N55) is only as debuggable as the tool vendor's support release (announced 2024-05-19 for that part, versus NXP's own silicon availability). Program schedules silently absorb this: **you cannot bring up a board earlier than your debugger supports it.**
3. **Talent scarcity, single-vendor by construction.** ~170 employees worldwide generating €60 M means a very high revenue/headcount ratio — a small, expensive, hard-to-replicate engineering organisation. A competitor cannot hire their way in quickly; an OEM cannot build an equivalent in-house.
4. **Connector/probe proliferation per ECU.** 26-pin automotive debug cables, AUTO26→JTAG16-TriCore converters, Bosch MEDC17 converters, Samtec ERF8 Aurora connectors, Arm HSSTP trace ports: **the harness itself becomes per-programme legacy**, and re-platforming an ECU family means new probes plus new mechanical design.
5. **Licence model opacity** (per-core / per-HSM entitlements, machine-bound keys, portal-gated releases). Budget lock-in is real but **not publicly verifiable in structure** — the opacity is itself the mechanism, since a buyer cannot price a migration.
6. **Safety-evidence entanglement.** Where TRACE32 produces code-coverage data used as verification evidence, replacing the tool means re-running coverage on frozen baselines — an ISO 26262 verification-regression event, not a tooling swap. Same class of lock-in as D27's per-OS recertification, and much harder to see coming.
7. **BSP fork maintenance as the boot-side lock-in** (pass 1's real insight, sharpened): you are not locked to U-Boot, you are locked to **`release/s32n7_bsp6.0-2026.04`** — eight-plus interlocking forks pinned to a vendor BSP train that only the silicon vendor moves. Every upstream CVE in U-Boot/TF-A/Linux must be cherry-picked into a branch whose test surface is one vendor's lab. There is no public bug tracker that fixes your board.
8. **Post-closing portfolio risk.** Once inside Siemens EDA, TRACE32 becomes one SKU in a large portfolio: pricing/packaging changes, roadmap reprioritisation and cross-selling pressure are all plausible; none is evidenced today, and the vendor's "will remain unchanged" sentence is the only public commitment.

**Where pass 1 over-reached:** calling this *"the strongest lock-in nobody talks about"* implies a hidden product dependency. It is not hidden from practitioners (every ECU lab has the box), and it does not affect the shipped vehicle. Corrected framing: **the strongest *organisational* lock-in in the stack, invisible to every market report because it never appears on a bill of materials.** `lock_in: high`.

---

## 10. Integration risk and known failure modes

1. **Debug-tool availability lags silicon bring-up.** New SoC, no probe support → the schedule slips and pre-silicon/virtual targets (Lauterbach ISS, simulator/virtual-target debugger, Siemens emulation) become mandatory rather than optional. Book tool support as a *deliverable with a date* in the SoC contract.
2. **Sealed-chassis platforms** (D26's *"No physical access to devices and PCB for probing or field modifications"*, and gated SDKs in D25): no external trace at all → you debug through vendor-side channels, or not at all. Mitigation is contractual: lab access, vendor-side trace, or documented post-mortem trace (this is where data loggers such as D27's PM-300 enter).
3. **No public changelog/advisory feed for the debugger** — tool versions are frozen per project with no visibility of fixes; combined with the absence of a published qualification artefact, a programme cannot demonstrate *why* its frozen tool version is acceptable without asking the vendor.
4. **Ownership transition risk (live now, H1 2027 close).** Licence transfers, reseller agreements, distributor support in China/Tunisia/US branches, and the entity name on invoices all change at close; EU/US/German merger clearances could impose conditions. Put a change-of-control clause and an escrow/licence-continuity statement in any contract signed before closing.
5. **BSP fork drift** — the U-Boot/TF-A/Linux/Xen set in §2 diverges from upstream by exactly the amount a security team must re-learn each cycle; two forks at different upstream points (e.g. `bsp6.0` vs `bsp3.0` artefacts still live in the same org) is normal and is where an unpatched CVE in a shipped image hides.
6. **SBOM/provenance failure** — GitHub metadata reports the bootloader/kernel/ATF/hypervisor repos as non-forks with `NOASSERTION` licence. Automated compliance tooling will under-report copyleft exposure in the boot chain. Do not rely on the platform metadata for legal review.
7. **Boot-chain recovery depends on exactly the tooling that is single-sourced**: a mis-signed image or corrupted environment partition is recovered by probe + PRACTICE script. A programme with no TRACE32 competence cannot recover a bricked pre-production bench quickly — the failure mode is schedule, not field.
8. **Dual update mechanisms on one ECU** (census SW-L06-010: Android `update_engine` A/B on the IVI side versus AUTOSAR Fbl/UCB on the safety island) means **two update state machines, two key hierarchies, two rollback semantics and two failure classes** to validate; test coverage must be paid twice, and mixed-domain A/B pairing bugs (new app + old FBL) are the characteristic silent defect. Product detail belongs to D51; the *cost* observation is this dossier's.
9. **Debug-enabled builds are a cybersecurity asset.** A lab/production build variant with an open JTAG or unauthenticated trace port is an ISO/SAE 21434 and R155 finding waiting to happen; cross-ref D46, D52.
10. **Key custody**: root-of-key management per OEM (census `lock_in` note) is an organisational single point — losing a signing key or its HSM quorum is unrecoverable and stops an entire program's reflashing pipeline.

---

## 11. Alternatives and the actual trade

| Slot | Options | Realistic assessment |
|---|---|---|
| High-end multicore/SoC debug + real-time trace | **Lauterbach TRACE32** vs **PLS** (UAD2next / UAD3+, Universal Debug Engine, incl. Arm Aurora HSSTP trace with external trace memory) vs **TASKING/iSYSTEM** (BlueBox, winIDEA, active probes) | Two credible alternates exist and ship; the constraint is **architecture coverage per part** — the challenger may support your MCU but not your new zonal SoC or your HSM visibility. Dual-vendor strategies are common precisely for this reason, and cost roughly double the training burden. |
| Free/open debug | OpenOCD + CMSIS-DAP/JLink, **P&E Micro**, E-Launcher-class tools; Lauterbach's own **free Arduino licences** as an on-ramp | Adequate for MCU hobby/prototype tiers; not adequate for split-lock R52 clusters, Nexus/Aurora trace, code coverage for safety evidence, or hypervisor-aware debug. |
| Emulation / pre-silicon | Lauterbach **ISS** and virtual-target debugger; **Siemens** hardware-assisted verification (Quicksilver/Veloce-class) post-close; vendor simulators; QEMU-class models | This is where the Siemens acquisition actually changes the market: a combined pre-silicon + embedded-debug story with *"a path toward certifiable virtual validation"* is something neither PLS nor TASKING is positioned to match today. |
| Measurement/calibration (adjacent, not substitutable) | Vector CANoe/CANape (D38), dSPACE (D37) | Different job (vehicle/bus-level, XCP/CCP calibration); overlapping buyers; no debug-core substitution. |
| Compilers in the same workflow | TASKING, HighTec, GHS, Wind River (D36) | Qualified-compiler coupling is a separate verification obligation; the debug tool must be validated against whichever you freeze. |
| U-Boot fork → alternatives | **upstream U-Boot with a thin local layer**, vendor BSP, or a commercial boot/safety-qualified bootloader (cross-ref D51, D52) | Thin-local-layer is technically best and organisationally rare: it requires someone to carry NXP-specific DDR/serdes/HSM init patches against upstream forever. Safety-qualified bootloaders solve the certification problem but not the BSP-fork problem — the vendor patch set is the same. |
| Open-source boot chain for safety | TF-A/OP-TEE "as delivered" (census: not safety-qualified) vs. a qualified variant | Choose deliberately; the qualification work is yours unless you buy it. |

**One-sentence trade:** you keep one dominant debugger because per-SoC enablement and PRACTICE assets are worth more than the licence price, you accept that no public qualification artefact or price structure exists, you re-negotiate continuity rights before the Siemens close in H1 2027 — and separately you accept that the boot chain will be an unglamorous, permanently staffed fork-maintenance function for as long as the silicon is in production.

---

## 12. Open questions / census conflicts

**Open questions:**

1. **Exact TRACE32 licence model** — is entitlement per-seat, per-probe, per-core, per-HSM, floating node-locked? The site confirms floating licences exist; pass 1's per-core/HSM claim was **not verifiable** at the study cut-off and needs a quote or a reseller document.
2. What price/term continuity commitments (if any) will exist after the **H1 2027** close, and will regulatory conditions be attached?
3. Does Lauterbach hold or offer a **tool-qualification kit** (safety manual, TIL declaration, ISO 26262 Part 8 classification support)? None public.
4. What fraction of the €60 M is automotive? Not disclosed; determines how much "automotive toolchain oligopoly" the number actually supports.
5. Do the **Aurora/IEEE-ISTO 5001 trace connector** choices appear in current zonal-SoC designs at all, or has the industry moved to serial/Arm HSSTP and post-mortem trace only? Needs one datasheet-level survey (route to D49/D59 owners).
6. Are there **other automotive BSP fork repos beyond NXP** that can be enumerated the same way (TI, Renesas R-Car, ST, Mobileye, Tesla in-house)? The method used here (GitHub API on the vendor org) is cheap, repeatable, and worth applying across all L06 SoC records.
7. Do PLS/TASKING publish **customer-count or revenue figures** comparable to the Lauterbach disclosure? Without them, the "oligopoly" claim rests on product pages and app notes rather than on market data.

**Conflicts / corrections to census records (reported here; register files not edited):**

1. **SW-L06-011 has no entry for the Siemens acquisition — this is now the single most important omission in the record.** Add: agreement signed, announced **2026-11-10** (Siemens ref HQCOPR202611097495EN; Lauterbach PR same date, `dateModified` 2026-11-13); **expected close H1 2027**, subject to regulatory approval; **financial terms not disclosed**. As of 2026-12-26 the incumbent is still an independent private GmbH.
2. **Lauterbach's size is now publicly knowable, and the record should say so with attribution:** *"around 170 people"*, *"more than 1,200 global customers"*, *"roughly € 60 million in revenues"* in 2025 — **acquirer-disclosed, 2026-11-10**. Pass 1's caution ("private, no public accounts") remains correct about *published accounts*, but is now incomplete as a statement of what is knowable. The disclosed figures come from a transaction press release, not from Lauterbach's own filings.
3. **`owner_id: null` on SW-L06-011** while the owner is **Lauterbach GmbH** (Hoehenkirchen; founded 1979 by Lothar and Stephan Lauterbach; `publisher: Lauterbach GmbH` in the vendor's own schema.org block) — populate it, and add the Siemens org as a *pending* parent with the H1 2027 date rather than as current.
4. **`distribution` field is missing** on SW-L06-011; the record's actual distribution model is readable and mixed: direct sales via local representatives (*Worldwide Representatives* reseller network), **node-locked and floating licences**, free Arduino/community/open-source licences, portal-gated binaries with public manuals. Recommend adding.
5. **Architecture/part breadth should replace the vague "de facto standard" framing with the vendor's own dated numbers**: >150 architectures, >10,000 parts (page read 2026-12-26). Also record the **Hexagon architecture page** — it is concrete evidence for the D26 Hexagon-coupling argument and belongs in both records' source lists.
6. **SW-L06-010 `lock_in` should be upgraded from prose to a verifiable formulation.** Current text: *"vendor BSP forks (cboot/ABL/QSEE, NXP SDK U-Boot) plus OEM key management"*. Recommend: *"vendor BSP fork trains pinned per silicon product — observed directly on GitHub: `nxp-auto-linux/u-boot` default branch `release/s32n7_bsp6.0-2026.04`, `linux` `release/s32n7_bsp6.0-6.12.117`, `arm-trusted-firmware` `release/s32n7_bsp6.0-2.10.36`, `xen` `release/s32n7_bsp6.0-4.21`, `meta-alb` `release/s32n7_bsp6.0-5.0`, all pushed 2026-11/12"*. That is a repeatable, dated, primary-source measurement instead of a judgement.
7. **New data-quality conflict (not previously recorded):** NXP's automotive BSP repos report `fork: false` and `license.spdx_id: NOASSERTION` for `u-boot`, `linux`, `arm-trusted-firmware`, `xen` — i.e. **the fork/provenance and licence metadata that compliance tooling depends on is wrong or indeterminate for the boot chain**. SW-L06-010's sources should carry this as an explicit caveat rather than letting a reader assume GitHub metadata is trustworthy.
8. **"Aurora" needs disambiguation before reuse; pass 1's terminology risks a factual error.** The automotive trace **connector** standard is **IEEE-ISTO 5001-2011** (per NXP AN4224, Samtec ERF8 recommended); **"Arm Aurora HSSTP"** is a different (Arm trace-port) concept, supported by PLS on UAD2next/UAD3+. the study found **no evidence that EMVA standardises the Aurora connector** — EMVA is the machine-vision association (GenICam); any census or dossier line attributing Aurora to EMVA should be corrected.
9. **Competitor coverage is thin in SW-L06-011** (sources are Lauterbach/Infineon/Arduino-docs heavy, i.e. vendor-authored). Add **PLS** and **TASKING/iSYSTEM** product evidence, and note the structural fact visible on tasking.com: iSYSTEM's BlueBox/winIDEA line is presented under the **TASKING** brand. The record should not read as a single-vendor layer.
10. **Qualification-artefact discipline:** the study's rule (hunt for assessor + certificate/report reference + date) yields *"none public"* for Lauterbach TRACE32 — record that as a **verified negative**, not an absence of diligence. Same pattern as D25/D26; the contrast case is D27 (TÜV NORD certificates published, dated).
11. **Method note:** a private tool vendor's economics became public **only through an acquisition announcement**. The generalisable rule: for private incumbents in tooling layers, the highest-yield sources are (i) acquirer press releases, (ii) silicon-vendor application notes naming the tool, (iii) GitHub org metadata for BSP forks. Vendor marketing pages answer capability but not market share.

---

## Sources

**Lauterbach primary (read 2026-12-26 unless noted)**
- Press release: *"Lauterbach signs agreement to be acquired by Siemens entering a new era of Enabling Embedded Innovations"* — dateline "Hoehenkirchen, Germany — November 10, 2026"; schema.org `datePublished: 2026-11-10`, `dateModified: 2026-11-13`; *"The financial terms of the transaction will not be disclosed"*; *"expected to close in the first half of 2027"*; *"will remain unchanged"*; *"a path toward certifiable virtual validation for safety-critical applications"*; Mediakit ZIP link; `publisher: Lauterbach GmbH`.
- `/supported-platforms/architectures` — ">150 microprocessor architectures", ">10.000 microprocessors", top list incl. Arm/Cortex, TriCore/AURIX, PowerPC, RISC-V, Xtensa, RH850, **Hexagon (Qualcomm)**, x86, ARC, TI C2000/C6000/C7000.
- `/supported-platforms/toolchain/bootloaders` — *"support anything from simple bare-metal bootstrap code debugging, up to the most complex UEFI compatible bootloaders"*.
- Site navigation (full product/feature/platform taxonomy: PowerDebug, µTrace, PowerTrace, CombiProbe, PowerView, ISS, Debugging over USB/XCP, simulators/emulators/virtual targets, logic analyser extensions; Board Bring-Up/Flash Programming, multicore debug+trace, OS/hypervisor-aware debug, software-only trace, code coverage for functional safety, tool qualification, energy profiling, TRACE32 AI; portals, training, manuals, RMA, floating licences, open-source projects, free Arduino licences).
- Application note `app_tricore_ocds.pdf` (LA-3737 26-pin automotive debug cable, LA-3849 AUTO26→JTAG16-TriCore converter, Bosch MEDC17 converter).
- Footer/imprint: Copyright © 2026 Lauterbach GmbH; Altlaufstr. 40, 85635 Höhenkirchen-Siegertsbrunn.

**Siemens primary**
- press.siemens.com, *"Siemens to expand portfolio for semiconductor design and verification with the planned acquisition of Lauterbach"*, **10 November 2026**, Munich, ref **HQCOPR202611097495EN** (PDF link included on page): ~170 employees; >1,200 customers; ~€60 M revenue in 2025; founded 1979 by Lothar and Stephan Lauterbach; branches UK/Italy/France/Tunisia/US/Japan/China; Neike and Stephan Lauterbach quotes; *"significant revenue synergies"*; close **H1 2027** subject to regulatory approvals; Siemens FY2025 context (€78.9 bn revenue, ~318,000 employees).

**Silicon-vendor primary**
- NXP **AN4224: MPC57xx Nexus Debug Connectors** — *"For high speed Nexus Aurora trace applications, the Samtec ERF8 Series connector is recommended in the IEEE-ISTO 5001-2011 standard."*
- Infineon **AURIX TC4x Debug and Trace Support** training material (dated 2025-06-25).
- GitHub REST API `orgs/nxp-auto-linux/repos` (read 2026-12-26): repo names, descriptions, `default_branch`, `pushed_at`, `fork: false`, `license.spdx_id: NOASSERTION`, star/fork/issue counts, anonymous `permissions` flags.

**Third-party / trade**
- EPDT (epdtonthenet.net), *"Debug/Trace Support for Vehicle SoCs"*, **19 May 2024** — TRACE32 support for NXP S32N55; 16× split-lock Cortex-R52 at up to 1.2 GHz + 2× Cortex-M7; PowerView/PowerDebug/PowerTrace; quotes from Norbert Weiss (Lauterbach) and Brian Carlson (NXP).
- PLS: `/products/arm-aurora-hsstp-support` (UAD2next, UAD3+, external trace memory). TASKING: `/products/bluebox/active-probes` (BlueBox, winIDEA).
- Grade-C only, used as reputation signal and flagged as such: VersaUtils TRACE32 review page; LinkedIn explainer post dated 2025-11-24; dealroom.co item confirming undisclosed terms.

**Within-study cross-references** — D01 (QNX, certified guest), D02 (INTEGRITY), D03 (PikeOS), D25 (NVIDIA gated SDK / NvSci), D26 (Hexagon architecture coupling; *"no physical access to devices and PCB"*), D27 (MotionWise shared-memory claim; PM-300 logging), D34/D36 (qualified compilers, tool chains), D37 (dSPACE), D38 (Vector CANoe/CANape), D46 (R155/R156, E2E), D49 (automotive Ethernet/T1S), D51 (boot chain & update agent products — **this dossier deliberately does not duplicate the update-agent market**), D52 (HSM/secure-boot stacks), D56 (diagnostics toolchain), D57 (AGL/UCB), D59 (zonal controllers).

---

## Machine-readable summary
```yaml
id: D28
record: SW-L06-011
merged_records: [SW-L06-010]
artifact: "Debug/trace toolchain (Lauterbach TRACE32 - PowerDebug/PowerTrace/muTrace/PowerView/ISS; PLS UAD2next/UAD3+; TASKING-iSYSTEM BlueBox/winIDEA) + per-SoC boot-chain BSP forks (U-Boot/TF-A/Linux/Xen/Yocto, vendor release-train branches)"
owner: "Lauterbach GmbH (Hoehekirchen, founded 1979, private) - agreement announced 2026-11-10 to be acquired by Siemens AG, expected close H1 2027, terms not disclosed; boot-chain forks owned by each SoC vendor (observed: NXP nxp-auto-linux)"
buildable: "conditional"
buildable_note: "TRACE32 binaries require a portal account and a paid licence (evaluation software portal-gated); free Arduino/community/open-source licence channels exist; BSP forks are open source and buildable, but only usable with the vendor's release-train branch set"
evidence_grade: A
evidence_grade_note: "A for corporate status, size and boot-fork mechanics (dated primary sources read directly: Siemens ref HQCOPR202611097495EN 2026-11-10, Lauterbach PR 2026-11-10, GitHub API 2026-12-26, NXP AN4224, EPDT 2024-05-19); C for per-core/HSM licence structure and for 'de facto standard in every ECU lab' (unsourced lore at the study cut-off)"
cert_refs_found:
  - "none public - no TRACE32 tool-qualification certificate, TIL/TCL declaration, or safety manual found (verified negative)"
  - "vendor marketing only: 'Code Coverage for Functional Safety', 'Tool Qualification' use-case pages"
  - "announced, not shipped: 'a path toward certifiable virtual validation for safety-critical applications' (Lauterbach PR 2026-11-10)"
  - "none for TF-A/OP-TEE/U-Boot BSP forks - census 'not safety-qualified as delivered' not contradicted by any found evidence"
  - "standards citations found: IEEE-ISTO 5001-2011 Aurora trace connector (NXP AN4224); Arm Aurora HSSTP (PLS); JTAG/Nexus class"
licence_model: "proprietary tool: node-locked and floating licences, machine-bound entitlements, portal-gated releases, public manuals, free Arduino/community/open-source licence tiers, reseller/representative network, no public price list; boot chain: open source (GPL-2.0 U-Boot/Linux, BSD TF-A/ipc-shm) with no quality contract, GitHub metadata reporting fork=false and license=NOASSERTION for u-boot/linux/arm-trusted-firmware/xen"
adoption_grade: in-production
adoption_grade_note: "tool adoption, not vehicle programme adoption: acquirer-disclosed >1,200 customers incl. automotive/semiconductor/telecom leaders (2026-11-10); supplier-confirmed per-SoC enablement (Infineon TC4x 2025-06-25, NXP S32N55 2024-05-19, NXP AN4224); vendor claim >150 architectures / >10,000 parts; OEMs never publish debug-tool choices, so absence of design-win citations is not evidence of absence"
lock_in: high
lock_in_mechanisms:
  - "PRACTICE script assets = organisational IP in one tool's language; migration means rewriting and re-qualifying"
  - "per-SoC enablement: a board is not debuggable before the tool vendor supports the part"
  - "small incumbent: ~170 employees / ~EUR 60M revenue - competence cannot be hired or replicated quickly"
  - "per-ECU probe/cable/connector legacy (LA-3737 26-pin, AUTO26-JTAG16, Bosch MEDC17, Samtec ERF8 Aurora, Arm HSSTP)"
  - "opaque licence and entitlement model; no public price or migration cost to compare"
  - "coverage data used as verification evidence turns a tool swap into an ISO 26262 verification regression"
  - "boot-side: fork trains pinned per silicon product (release/s32n7_bsp6.0-2026.04 across u-boot/linux/atf/xen/yocto)"
  - "post-close bundling risk inside Siemens EDA (announced intent, unverified effect)"
pass1_claim_reframing: "'the strongest non-silicon lock-in in the layer' survives but must be reframed: it is the strongest ORGANISATIONAL lock-in in the stack (never on a bill of materials), not a runtime dependency; nothing in the shipped vehicle depends on TRACE32'"
standards: [JTAG, NEXUS, IEEE-ISTO 5001-2011, Arm CoreSight/Aurora HSSTP, ISO 26262-8 tool qualification, ISO/SAE 21434, U-Boot, TF-A, OP-TEE, Xen, Yocto]
cross_refs: [D01-qnx-os-for-safety, D02-green-hills-integrity, D03-sysgo-pikeos, D25-nvidia-drive-halos, D26-qualcomm-ride, D27-tttech-motionwise-ttp, D34-mathworks-certified-codegen, D36-autosar-compiler-oligopoly, D37-dspace, D38-vector-canoe-canape, D46-r155-r156-iso24089-uptane, D49-automotive-ethernet-t1s, D51-boot-chain-update-agent, D52-hsm-secure-boot-stacks, D56-diagnostics-toolchain, D57-agl-ucb-sodev, D59-zonal-controller-software]
open_questions:
  - "verify TRACE32 licence structure (per-seat / per-probe / per-core / per-HSM / floating) - pass 1 claim not reproducible from public material"
  - "price/term continuity after the H1 2027 Siemens close; any regulatory conditions"
  - "does Lauterbach offer a tool-qualification kit (safety manual, TIL declaration) on request?"
  - "automotive share of the disclosed ~EUR 60M revenue"
  - "is the IEEE-ISTO 5001 Aurora connector still used on current zonal SoCs, or displaced by Arm HSSTP / post-mortem trace?"
  - "enumerate equivalent BSP fork trains for TI / Renesas / ST / Mobileye using the same GitHub-org API method"
  - "do PLS or TASKING-iSYSTEM disclose comparable customer or revenue figures?"
census_conflicts:
  - "SW-L06-011 has no Siemens acquisition entry - add agreement 2026-11-10, expected close H1 2027, terms not disclosed (Siemens HQCOPR202611097495EN; Lauterbach PR)"
  - "Lauterbach size now knowable via acquirer disclosure: ~170 employees, >1,200 customers, ~EUR 60M revenue 2025 - pass 1's 'no public accounts' is incomplete, not wrong"
  - "SW-L06-011 owner_id null despite documented owner Lauterbach GmbH (pending Siemens parent)"
  - "SW-L06-011 missing distribution field: direct + worldwide representatives, node-locked and floating licences, free Arduino/open-source channels, portal-gated binaries"
  - "SW-L06-011 sources are vendor-heavy; add PLS (UAD2next/UAD3+, Arm Aurora HSSTP) and TASKING/iSYSTEM (BlueBox/winIDEA) - note iSYSTEM line is presented under TASKING"
  - "replace 'de facto standard' with dated vendor numbers: >150 architectures, >10,000 parts (read 2026-12-26); record Hexagon architecture page as evidence for D26"
  - "SW-L06-010 lock_in should cite observed branch pins (release/s32n7_bsp6.0-2026.04 etc., pushed 2026-12-18) instead of prose"
  - "data-quality conflict: NXP BSP repos report fork=false and license NOASSERTION for u-boot/linux/arm-trusted-firmware/xen - compliance tooling will mis-read the boot chain"
  - "terminology correction before reuse: Aurora trace connector standard is IEEE-ISTO 5001-2011, NOT EMVA; 'Arm Aurora HSSTP' is a different concept - no EMVA involvement found"
  - "record 'no public tool-qualification certificate for TRACE32' as a verified negative per the assessor+reference+date rule"
```
