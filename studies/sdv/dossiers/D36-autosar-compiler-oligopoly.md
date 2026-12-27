# The AUTOSAR-class embedded compiler and static-analysis oligopoly — HighTec · TASKING (iSYSTEM, LDRA) · AbsInt · Lauterbach

**Layer** L11 (primary) with L03 / L06 / L08 records · **Census records** SW-L11-020 (HighTec C/C++ and Rust Development Platforms), SW-L11-021 (TASKING VX-toolset), SW-L03-019 (TASKING toolchain incl. iSYSTEM debug), L03-031 (TASKING Group entity), SW-L11-026 (LDRA Tool Suite), SW-L11-029 (winIDEA / BlueBox), L08-021 (AbsInt Angewandte Informatik GmbH), SW-L08-009 (AbsInt aiT), SW-L11-023 (CompCert), SW-L06-011 (MCU/SoC debug-trace-flash oligopoly incl. Lauterbach) · **As of** 2026-12-26 · **Confidence** B — A on ownership/consolidation and on verbatim vendor product text read directly; B on every ASIL-D claim (vendor-stated, no public certificate id); C on TASKING's current version and certification scope (HTTP 401) and on LDRA's certificate body (PDF unread)

This dossier is the **compiler + static-analysis leg**. The debug/trace leg (Lauterbach TRACE32, PLS, boot-chain BSP forks) is covered in depth in **D28**; here Lauterbach appears only as (a) the fourth independent supplier in the count and (b) a 2026 consolidation event that changes who an OEM signs with. Rust-toolchain qualification detail belongs to **D33**; code generators to **D34** (MathWorks) and **D35** (Ansys SCADE).

## 1. What it actually is

Four separate products that a single ASIL-D ECU programme typically needs **all of**, from four (now effectively two-and-a-half) suppliers:

| Leg | Product | What the developer installs |
|---|---|---|
| Optimising cross-compiler | **HighTec** C/C++ Development Platform (LLVM-based, TriCore/Arm/RISC-V/Power, RH850 and TC4x "VS++" releases) and **TASKING** VX-toolset (TriCore/AURIX, Arm, RH850, C166/ST10) | Compiler + assembler + linker + target runtime libraries + an IDE (HighTec: Eclipse-based; TASKING: its own shell) plus a **qualification kit** as a separate line item |
| Static/dynamic verification | **LDRA tool suite** (Testbed, TBvision static analyser, TBsafe coding-standard checker, Tbradar runtime monitor) | Requirements-traceability + MISRA/CERT rules engine + coverage/recording harness, per-seat licence |
| Timing / WCET analysis | **AbsInt aiT** (and the **Bound-T** alternative) | Per-processor *timing models* (cycle-accurate pipeline abstractions) plus the analyser — the model, not the tool, is the product |
| Debug / trace / flash | **Lauterbach TRACE32** (dominant), **iSYSTEM winIDEA + BlueBox** | Probe hardware + debugger IDE; see **D28** for the deep dive |

**Ownership (the consolidation picture as of 2026-12-26):**

- **TASKING** — the 2026 consolidation story of this layer. LDRA's own release is explicit: *"Munich, Germany, 12 February 2025 – TASKING has announced the acquisition of 100% of LDRA"*; the same release quotes **Gregor Zink, CEO of TASKING**, and describes TASKING as growing *"through acquisitions"*. Chambers published a LARK legal advisory item headed *"LARK advises FSN Capital and its portfolio company TASKING on the acquisition of LDRA"* (dated 20 October 2026), which places **TASKING GmbH under FSN Capital** (Munich-based PE). Earlier, TASKING was Altium's embedded-tool division — Altium's own 2020 press release is headed *"TASKING, the Embedded Tool Division of Altium"* and dated from **Amersfoort, Netherlands** — and Altium itself became a wholly owned Renesas subsidiary, so the compiler vendor sat under a semiconductor group before returning to private equity. **iSYSTEM was acquired by TASKING in 2022** (EEJournal: *"Prior to its acquisition by TASKING in 2022…"*; founded 1986, Slovenia). EEJournal's March 2026 profile calls the assembled group **"TASKING 3.0"** — *"compilers from TASKING, the winIDEA debug environment and BlueBox trace hardware from iSYSTEM, and the LDRA verification suite now operate as parts of a coordinated pipeline that spans the entire development lifecycle."*
- **HighTec EDV-Systeme GmbH** — independent, family/founder-held private GmbH; ISO 26262 press release datelined **Saarbrücken/Germany** (10 July 2025), Infineon **Preferred Design House** (its own `/company/pdh` page). Note the census assumption of "HighTec GmbH Aachen" — the pages read here name the legal entity **HighTec EDV-Systeme GmbH** with a Saarbrücken dateline; see §12.
- **AbsInt Angewandte Informatik GmbH** — independent, privately held (its own profile page); CompCert is a **joint lineage with INRIA**, sold/dual-licensed by AbsInt. No acquisition found (census L08-021 records the same correction).
- **Lauterbach GmbH** — independent as of 2026-12-26; **agreement announced 2026-11-10 for Siemens AG to acquire it**, expected close **H1 2027**, terms not disclosed (Siemens press ref **HQCOPR202611097495EN** — reference confirmed; see D28, which owns the debug-leg detail).

So the oligopoly has moved from *"four independent suppliers plus the silicon vendors' own GCC/Clang"* to: **one PE-owned group that sells the compiler, the debugger and the verifier**, **one independent compiler vendor**, **one independent WCET/verified-compiler house**, and **one debugger about to be owned by an EDA group**.

## 2. Version and release reality

**HighTec.** The certified artefact is named by version in the vendor's own release: *"This certification applies to the latest version 9.1.2"* (10 July 2025) — i.e. the compiler release train is named **HighTec VS++ 9.1.2** for TriCore. The same release states the certification *"applies to … Infineon's AURIX™ TC4xx and TC3xx MCUs"*. HighTec does **not** publish a public, dated release-notes train on the marketing site (documentation lives behind docs.hightec-rt.com); the version that is publicly anchored is the one that appears in a certification release. Practical consequence: the version a programme qualifies is pinned by the certificate scope, not by the vendor's latest build — a customer on 9.1.2 who takes 9.2 inherits a re-qualification question.

**TASKING.** The publicly anchored version is older: Infineon's own quoted line in the 2020 Altium release refers to *"the TASKING VX-toolset for TriCore™/AURIX™ version v6.2r2"* certified by TÜV Nord. TASKING publishes version trains on a login/portal basis and its **`certification-library` and `/news` pages returned HTTP 401 to automated fetches on 2026-12-26** (a fact worth recording, because that library is the most transparent artefact of its kind in this market — it is indexable but not readable by a buyer doing open research). Census row SW-L11-021 records the current state as *"VX-toolset generations continuously updated; 2026 support added for the next AURIX generation at RC1"*, sourced to tasking.com/news/tsk-infineon-aurix-rc1 (not independently readable at the study cut-off). **TATX and VT-XML**: the register names these as TASKING's build-system and safety-manual artefacts; no version, date or certificate reference for them was retrievable from a page reached at the study cut-off. **Finding: TASKING does not publish a per-release, dated certificate list that a prospective buyer can read without an account.**

**AbsInt.** The only public version anchor found is on the vendor's own front page and qualification pages: **"Release 26.10 of all products out now"** (read 2026-12-26) — AbsInt ships aiT, StackAnalyzer, TimeWeaver, Astrée, RuleChecker on **one common release number, YY.MM style** (26.10 = an October-cycle 2026 release). That is a genuinely unusual and honest release-train disclosure for this market: it tells the buyer the tools are re-validated together, which is exactly what makes a per-build QSK necessary.

**LDRA.** The suite is the **LDRA tool suite 9.x** line per the census (SW-L11-026, *"LDRA Tool Suite 9.x line"*); the LDRA certification pages read at the study cut-off are branded/© 2026 and now carry the combined **LDRA + TASKING logo** (`/wp-content/uploads/2026/03/ldra-tasking-teal.png`, i.e. rebranded March 2026). LDRA does **not** publish a dated version train or a public per-version certificate mapping.

**CompCert** — public, dated, and the opposite of the others: **3.18 (08/2026), 3.17 (02/2026), 3.16 (09/2025), 3.15 (12/2024), 3.14 (05/2024), 3.13 (07/2023), 3.12 (11/2022)** (compcert.org news, page last modified 2026-08-30). Cadence ≈ 2 minor releases/year, source on GitHub (`AbsInt/CompCert`).

## 3. Interfaces a developer touches

What an engineer actually installs, per leg (HighTec items are verbatim from the C/C++ Development Platform page read 2026-12-26):

- **Two compiler front-ends, not one.** HighTec ships **both** an *"LLVM Based C/C++ Compiler Suite"* (**C++14, C++17 and C++20 support**; *"User friendly Apache 2.0 license terms"* on the upstream base; *"HighTec has developed an optimized TriCore LLVM backend"*) and a **"GCC Based C/C++ Compiler Suite"** (*"Long term support and frozen version support"*). The choice between them is a safety-case decision, not a taste decision: the GCC line is what TC2x legacy programmes use, the LLVM line is TC3x/TC4x. A Clang/GCC codebase is portable across *some* of this, but the qualified artefact is the vendor build, not upstream.
- **Compiler sub-targets that are separate SKUs**: C compiler for the **HSM** (Cortex-M3/M4 inside AURIX), for the **GTM/MCS** timer/radio engine (*"GTM/MCS v3.x and v4.x core level"*), for the **8051/SCR standby controller**, and **"C/C++ MetaWare tool and SW set for PPU"** (Synopsys ARC cores on TC4x, *"distributed by HighTec"*). Each sub-core compiler is its own licence and, in a safety case, its own qualification scope.
- **Automotive-specific glue**: *"AUTOSAR MCAL driver support (including sales and on-site training)"*, *"Support for AUTOSAR BSW from all relevant AUTOSAR vendors such as Vector, Elektrobit or ETAS"*, *"Easy system integration with PXROS-HR safety multicore OS and iLLDs, MCALs, SafeTlib/ SafeTPack"*, an **IDE with project wizard and board support packages**, Renesas **"Integration with e2 Studio"**, a **MATLAB/Simulink Embedded Coder plug-in** for the PPU, and an **ONNX2C** toolchain. Note the direction of that last cluster: the compiler vendor is also the MCAL/iLLD reseller and the AI-codegen vendor.
- **Static analysis / verification**: LDRA's suite is module-named (TBsync requirements traceability, TBvision static, TBsafe coding standards, TBruntime/Tbradar instrumentation); AbsInt ships **a3** command-line analysers with a **GUI** (*"You can run one or several QSKs directly from within the GUI, or from the command line"*), plugins *"for TargetLink, Eclipse, µVision, and Jenkins"*, and *"Tight integration with TargetLink and SCADE"* — i.e. the WCET/stack tools are bolted to the **code generators covered in D34/D35**, which is how a model-based safety case closes its timing argument.
- **Debug/trace**: TRACE32 (Lauterbach) and winIDEA + BlueBox (iSYSTEM/TASKING). **Structural finding: `https://www.isystem.com/` now returns **HTTP 301 → `https://www.tasking.com/`** (checked 2026-12-26), so the iSYSTEM brand's independent web presence has been retired into the TASKING site — the 2022 acquisition is now complete at the product-identity level, not just the balance-sheet level.**

## 4. Standards and conformance — conformant / certified / tool-qualified

The vocabulary discipline matters more in this layer than anywhere else in the census, because three different claims get sold with the same adjective.

| Vendor/product | Claim, in the vendor's own words | Grade |
|---|---|---|
| **HighTec** TriCore C/C++ 9.1.2 | *"ISO 26262 certification for functional safety of its latest TriCore C/C++ compiler, approved up to ASIL D by TÜV NORD"* (2025-07-10) | **Certified** (third-party TÜV approval; **no certificate number published** on the page read) |
| **HighTec** Qkit | *"The Qualification Kit … provides to the end-users and safety managers the required evidence to use HighTec's products in safety applications up to ASIL D in compliance with ISO 26262:2018. The used tool qualification methodology has been certified by the TÜV according to ISO 26262:2018 for the safety level ASIL D."* | **Tool-qualified evidence package**; note precisely what is TÜV-certified — *the methodology*, per the vendor's wording |
| **TASKING** VX-toolset TriCore/AURIX v6.2r2 | *"certified … by the safety experts from TÜV Nord"*, *"certified for the development of software that must meet the highest safety integrity level (ASIL-D)"*, *"The certified use cases cover tool confidence level TCL 3"*; also *"EN 50128 (Railway applications) SIL 3, and ISO 25119 (Tractors) safety level AgPL d"* (2020-01-21) | **Certified**, with an explicit **TCL 3** statement — the only compiler vendor in this layer that puts the TCL number in the press release |
| **LDRA** tool suite / point products | *"LDRA products are TÜV approved for several key standards: IEC 61508:2010 … ISO 26262:2018 … IEC 62304:2015 … EN 50128:2011"*; *"Two TÜV Functional Safety Certificates"*; bodies named in the same page heading: *"ISO 9001 | ISO 27001 | SGS-TÜV Saar | TÜV SUD"* | **Certified / TÜV-approved** (two TÜV bodies) — plus separate **ISO 9001 and ISO/IEC 27001** company certs from **BSI**, which are *not* tool qualifications and must not be read as such |
| **AbsInt** aiT / StackAnalyzer / TimeWeaver / Astrée / RuleChecker | *"By using our tools you gain qualification credits for ISO 26262, DO-178C, IEC 61508, and other safety standards. We offer Qualification Support Kits (QSKs)…"* | **Tool-qualification evidence (QSK)** — "qualification credits" is a deliberate, standards-accurate phrase, **not** a certificate claim |
| **CompCert** | *"the CompCert compiler was successfully qualified for the Multi-Function Computer New Generation (MFC_NG) of ATR 42/72 aircraft. For the first time, certification credits for compliance with DO-178C, DO-333, and DO-330 could be claimed from compiler usage"* (news item, 03/2026) | **Programme-specific tool qualification**, avionics. Formal verification ≠ ISO 26262 qualification: the proof removes *miscompilation* risk; the **credits** come from the qualification work AbsInt did with Airbus guidance. **No ISO 26262 / automotive qualification claim found.** |

## 5. Certification and safety posture — what each evidence package actually contains

This is the dossier's core commercial question: **what do you buy, on paper, that an assessor accepts?**

**HighTec Qkit** — four named documents, verbatim from the product page: **Tool Classification Report**; **Tool Safety Manual** (*"Known bugs and mitigations of potential errors"*); **Tool Qualification Plan** (*"validation goals, requirements of standard"*); **Tool Qualification Report** (*"use cases and features that have been qualified, Test Resulting Tool Confidence Level"*). Two structural findings: (1) the kit is **not a fixed PDF bundle** — *"Contrary to standard Safety Manuals based on fixed default tool settings and non-relevant test suites, HighTec's unique approach provides the user with a tailored set of Safety Documents based on the user's specific and optimized tool settings related to the application that is subject to the certification"*; that is a real differentiator *and* a real per-project dependency, because your `-O` flags are inside your safety evidence. (2) Scope as stated: C/C++ **and** Rust, TriCore/AURIX, Arm 32/64, RISC-V 32/64, Power Architecture, and the kit is reusable for **ISO 26262, ISO 13849 and IEC 61508**. A separate **Library Qkit** product line exists for the runtime libraries.

**TASKING** — the same four-document shape, but with the TCL explicitly pre-declared: TÜV Nord certification covering **TCL 3** use cases, which is the claim that actually saves customer money, because a TCL 3 outcome means the customer's Part 8 clause-13 argument starts from the vendor's evidence rather than from its own tool-verification campaign. The commercial mechanics are stated plainly in the 2020 release: *"The TÜV certificate is available for download on TASKING.com. The associated TÜV Assessment-Report can be obtained via your TASKING sales contact and is free of charge for customers with a valid TASKING Compiler Qualification Kit license."* — i.e. **the certificate is public, the assessment report is gated behind a paid kit licence**. That is the business model of this layer in one sentence.

**LDRA** — company-level certs (ISO 9001, ISO/IEC 27001 from **BSI**) are published as images on the certification page; the **TÜV** artefacts are two: a *"TÜV Certificate"* (page links `…/ldra/Z10-084753-0006-Rev-02.pdf` — the filename carries a Rev-02 document reference; the PDF body itself was not machine-readable at the study cut-off, so the issuer/date/ASIL text is recorded as **null**, not confirmed) and a *"TÜV Licence holder & manufacturer"* document. Standards listed as TÜV-approved: **IEC 61508:2010, ISO 26262:2018, IEC 62304:2015, EN 50128:2011**. Tool-level evidence is sold as **Tool Qualification Support Packs (TQSP)** — a named product line in LDRA's own navigation — plus **LDRA Certification Services** (a consultancy line: the tool vendor also sells the argument).

**AbsInt QSK** — the most fully disclosed package in the layer, and the best template for what a Part 8 evidence set looks like. Per the qualification page, every QSK is *"always specific to a particular build of the tool in question"* and contains: **TOR** (Tool functional requirements, including *"restrictions such as not supported hardware options or specific code constructs"* — i.e. the assumptions the customer inherits), **TOVVCP** (test cases and procedures), a **traceability matrix**, an **automated test suite and execution framework** (*"If all test cases pass, compliance with the TOR has been demonstrated"*), and **QSLCD** tool-lifecycle data: Software Development Plan, Configuration Management Plan, Quality Assurance Plan, QA Records, Verification Plan, Verification Results, **Compliance Certificate**. Delivery is *"a single ZIP archive … you can run one or several QSKs directly from within the GUI, or from the command line. All tests are carried out fully automatically"*, and QSKs *"can also be extended with your own test cases to cover your operational environment"*. Standards routes documented for ISO 26262, DO-178C/DO-333/DO-330, IEC 61508 and EN 50128, and FDA medical-device regulations. **No numbered third-party certificate is published for aiT**; the claim structure is *"qualification credits"* + a self-declared kit. Census SW-L08-009's wording — *"tool qualification support for ASIL D timing proofs (vendor)"* — is correctly graded as a vendor capability claim.

**CompCert** — the register's own framing is right and should be preserved: *"Sold with a formal correctness proof plus a Qualification Support Kit that provides evidence for tool qualification rather than a certificate from a body."* The 03/2026 ATR MFC_NG qualification is the first hard, dated public instance — and it is **DO-178C/DO-333/DO-330 avionics**, with the qualification *"developed by AbsInt with guidance from Airbus"*. Nothing equivalent was found for an automotive programme. **CompCert supports ARM, PowerPC, RISC-V and x86 — not TriCore and not RH850** — which is the actual reason it is not in an AURIX ECU toolchain, independent of any safety argument.

**Lauterbach** (trace leg, detail in D28): markets *Tool Qualification* support and *Code Coverage for Functional Safety*; **no tool-qualification certificate, TIL/TCL declaration or safety manual is listed publicly**, and a debugger is normally TCL1/TCL2 in ISO 26262 Part 8 terms, so the burden is a customer-side classification memo. **Do not carry an implication of certification from the site.**

**Rust on the same toolchain:** HighTec markets a **Rust Development Platform** whose ISO 26262 ASIL D certification predates its C/C++ one (the 2025 release calls it *"existing Rust certification"*; Infineon publicised HighTec as the first ASIL D qualified Rust compiler for AURIX in April 2024); TASKING markets no Rust compiler. Qualification mechanics, evidence shape and the comparison with Ferrocene are in **D33** — this dossier deliberately does not duplicate them.

## 6. Hardware and OS reach — the per-target supplier count

This count is the deliverable of the dossier. "Oligopoly" is not the finding; **the number of independent suppliers per target family, and which of them hold a TÜV-visible qualification, is.**

| Target family | Independent **compiler** suppliers with a public safety claim | Suppliers with a third-party TÜV statement readable in public | Independent **WCET/stack** analysis | Independent **debug/trace** | Net: independent suppliers standing between OEM and an ASIL-D ECU |
|---|---|---|---|---|---|
| **Infineon TriCore / AURIX TC3x–TC4x** | **2** — TASKING (TÜV Nord ASIL D, TCL 3, v6.2r2 era) and HighTec (TÜV NORD ASIL D, 9.1.2). GHS is a third *claimant* — its compiler page lists TriCore among supported targets and states "Certificates received from both TÜV NORD and exida" satisfying "ASIL D … tool qualification and C/C++ runtime certification", with **no certificate number, version or date published** (§11); Infineon/Renesas-class GCC builds are not qualified as delivered. | **2** (both TÜV Nord, both press-release-visible, **neither with a published certificate number**) | **1** — AbsInt aiT (Bound-T is the only credible alternative; see §11) | **2**, but one of them is now the compiler vendor: Lauterbach (→Siemens) and iSYSTEM/TASKING | **3, one of which (TASKING) also sells your debugger and your static analyser** |
| **Renesas RH850** | **1, arguably 2.** TASKING VX-toolset for RH850 (census records ISO 26262 ASIL D / TCL 3 from TASKING's certification library, which could not read — 401; treat as vendor-published claim). HighTec's RH850 page states **"ISO 26262 ASIL D Qualification Kit (in development)"** — i.e. **not yet** a qualified kit as of 2026-12-26. Green Hills lists **RH850/V850** among supported targets with the same undisclosed ASIL-D claim ([ghs-compiler]); IAR shipped a TÜV SÜD-certified RH850 **Functional Safety Edition** reported in 2017 ([eg-rh850]) — present but unverified as to current revision. | **0 readable here** | 1 (AbsInt supports RH850 per census SW-L08-009 target list; not confirmed from an AbsInt page at the study cut-off → **null**) | Lauterbach; iSYSTEM/TASKING | **1 fully-evidenced compiler supplier — on the second-largest automotive MCU family** |
| **Arm Cortex-R / Cortex-M (v8-R, v8-M, S32, Stellar, TRAVEO II, TI)** | **≥4** — HighTec (*"ARM v8-M, ARM v8-R 32-bit and ARM v8 64-bit"*, *"NXP S32-series, ST Stellar (Cortex-Mx, Cortex-R52), Infineon TRAVEO II, TI Cortex-Rx"*), TASKING, GHS, IAR/Arm/ GCC-class. Most contested, least monopolised, and the one family where an open GCC/Clang build plus in-house qualification is a realistic plan B. | HighTec states an ASIL D qualification package for Arm targets; no per-target certificate text found → **claim, graded B** | 1–2 (AbsInt aiT Arm is long-standing) | Lauterbach (dominant), iSYSTEM/TASKING, PLS | **3–5, with genuine price tension** |
| **C166/ST10 legacy** | **1** — TASKING only (HighTec's architecture list does not include it) | null | null | iSYSTEM/TASKING, Lauterbach | **1 — sole-source, and the target families are being designed out** |
| **RISC-V automotive** | 2+ (HighTec RISC-V claims *"ISO 26262 ASIL D safety qualified"*; TASKING lists RISC-V in its strategy per EEJournal; open toolchains exist) | null | null | Lauterbach, PLS | **the only family where the count is genuinely rising** |

**What replacing each supplier would take, concretely:**
- **Replace TASKING or HighTec on an AURIX programme** → re-run ISO 26262 Part 8 clause 13 tool qualification (or re-buy a kit), re-verify every optimisation-dependent timing margin, re-run WCET analysis because the *other* compiler emits different code, re-run MISRA/coverage baselines, and re-do the regression on tens of thousands of build configurations. Census SW-L11-021 puts it as *"Programmes with tens of thousands of build configurations find switching cost prohibitive"* — and the compiler choice is why.
- **Replace AbsInt aiT** → there is no like-for-like: the product is a **cycle-accurate timing model per derivative**, built over years, which an assessor has accepted. Census SW-L08-009: *"processor models are the moat - no drop-in alternative"*. The alternative is measuring (Lauterbach trace + LDRA WCET capability) instead of analysing — weaker evidence, more test campaign.
- **Replace LDRA** → possible (AbsInt Astrée/RuleChecker, Polyspace, Coverity, Klocwork), but for **MC/DC and requirements-based test evidence with a TÜV paper trail**, the audit history is the lock-in, not the features.
- **Replace Lauterbach** → see D28: PLS and iSYSTEM cover the probe but not the per-SoC enablement depth.

## 7. Licensing and commercial terms

**Not one of these four vendors publishes a price list.** Every figure in this layer is
obtained by quote, through a sales office or a VAR. That is a structural fact about the
oligopoly, not an oversight, and it belongs in §9.

| Leg | Licence unit, as the vendor describes it | Qualification artefact as a *separate* SKU | Public price |
|---|---|---|---|
| HighTec compiler | per-developer seat, floating, build server | **Qkit** — separate product page, separate licence | none |
| TASKING toolset | named/seat or node-locked per census record | **Compiler Qualification Kit** — separate licence | none |
| LDRA / iSYSTEM | per-seat tool suite; winIDEA plus BlueBox probe hardware | **TQSP** packs per module, per target | none |
| AbsInt | seat or node-locked, direct plus country distributors | **QSK** per tool per build | none |
| Lauterbach TRACE32 | seat/floating plus the physical analyser | none public (see D28) | none |

HighTec's own text is the most explicit in the layer ([buy-tools]). It sells four distinct
models — "Standalone single-user license"; "Floating license, for single-site or multiple
sites, with roaming option"; "Build-server license"; "Licenses for Windows, Linux or other
hosts" — and markets a licence-release behaviour unusual for this market: "While you are
using the IDE, no license is being allocated, so you can simply edit your program code
without worrying about locking a license. Instead of an unproductive license linger (block)
time, we offer a configurable license cache-time to fit your development set-up". The
practical read: HighTec's float pool is sized for *builds*, not for *editors*, so a 200-engineer
project may need far fewer seats than a competitor's checkout-and-hold model. Note that the
same page discloses the legacy-version mechanic that matters for safety work — HighTec "can
deliver these 'legacy' products and licenses with the purchase of the actual release" because
customers request versions "slightly older than the actual product release … due to validated
compatibility/qualification with certain products from third parties" ([buy-tools]). A
qualification kit is therefore an anchor to a *version you may have to keep buying after it is
superseded*. Libraries and RTOS are licensed separately as "Development Licenses and Production
Licenses, or a combination by means of Project Licenses", and PXROS-HR production licences are
"based on volume, or as buy-out model" ([buy-tools]) — i.e. per-unit royalties on an OS, on top
of the compiler seat. Sales run direct or via "authorized sales and support partners"
([distributors]).

TASKING's commercial mechanic is visible in the sentence from its own TÜV Nord certification
release: the TÜV certificate is downloadable, but "**The associated TÜV Assessment-Report can be
obtained via your TASKING sales contact and is free of charge for customers with a valid TASKING
Compiler Qualification Kit license**" ([tsk-tuv-2020]). So the
evidence that an assessor would actually review is gated behind a *second licence*, free only to
holders of the first. `tasking.com/certification-library` returns HTTP 401 to an unauthenticated
browser ([tasking-certlib]), which means a buyer doing open pre-sales due diligence cannot even
enumerate what they would be buying. The price and the licence count are both quote-only;
record as `null` for commercial terms.

LDRA is sold per-seat, historically through a value-added-reseller channel rather than direct,
with the Tool Qualification Support Packs (TQSPs) as the safety line item. iSYSTEM's winIDEA is
bundled with BlueBox / inTARGET probe hardware, so the debugger licence is entangled with a
physical device; since the 2022 absorption, iSYSTEM products are sold under the TASKING catalogue
and `isystem.com` itself 301-redirects to `tasking.com` ([isystem-redirect]) — the independent
price list is gone.

AbsInt sells direct plus a distributor network it enumerates by country: isit.fr (France, UK),
indes.com (Benelux), doymus (Iberia), edaway (Italy), g3tek (Turkey), joraltechnologies (North
America), emlogic (ANZ), mdssphere (Korea), alltest (Israel), ftdinfocom / imicrosystem (India),
visionmc / hirain (China) ([profile]). Evaluation is free ("Try our tools for free", [profile]).
The QSK is not a certificate and is not priced as one; it is "delivered as a single ZIP archive
that doesn't need to be unpacked", runs "directly from within the GUI, or from the command line",
and "All tests are carried out fully automatically" ([qsk]) — i.e. the vendor has converted the
qualification evidence into a *test target you run against your own build*, which is a licensing
decision as much as an engineering one: it is what lets them reissue a QSK per release without
a new assessment. CompCert is the one genuinely different licence in the layer: **dual-licensed**
— free for academic and evaluation use under a non-commercial grant from INRIA, commercial use
requires a paid licence administered by AbsInt under the 2014 INRIA licensing agreement
([compcert]); the LGPL covers only the tool-support parts, not the verified codebase. AbsInt's
own profile is explicit about what they claim for it in 2026: "The first and only formally
verified optimizing C compiler, qualified for **DO-178C, IEC 60880, and IEC 61508**" ([profile]) —
three standards, none of them ISO 26262.

## 8. Adoption evidence

Adoption in this layer is demonstrable but only at **logo-wall grade** (B). Nobody publishes
unit shipments, design-start counts or market share per target.

HighTec's compiler/RTOS user list is a wall of ~74 logos including Audi, BMW, Daimler /
Mercedes, VW, Porsche, MAN, Iveco, Renault, Volvo, Hyundai, Mitsubishi, Honda, Toyota, Bosch,
Continental, Delphi, ZF, Valeo, Marelli, Magna, Kostal-adjacent Tier-1s, Siemens, Thales,
Cummins, Deutz, AGCO, Krone, Liebherr-adjacent off-highway names, and — instructively —
**Infineon** (as PDH partner-customer), **Lauterbach**, **Vector**, **ETAS**, **Elektrobit**,
**dSPACE**, **Synopsys**, **Mentor** and **AbsInt** ([ht-customers]). Two of those are worth
calling out for §6 and §10: the WCET-analysis competitor buys HighTec compilers as a customer,
and the debugger competitor appears as a customer. HighTec's status as Infineon **Preferred
Design House** ([pdh]) is the single strongest structural adoption claim in the compiler leg,
because it is a semiconductor-vendor endorsement of a third-party toolchain, not a logo.

AbsInt's adoption evidence is the best-documented in the layer because the vendor enumerates it
*by country* on its own profile page: Germany — "Airbus, Aumovio, Bosch, Cariad, Daimler, Diehl,
Elektrobit, Helbako, OHB, Rolls-Royce, Siemens, Vestas, ZF"; France — "Airbus, ATR, Framatome,
Safran, Thales, Valeo"; Japan — "Honda, Sanyo, Yazaki, Denso, Toyota, Elektrobit, Veoneer"; North
America — "AstraZeneca, Baxter, Collins, Compaq, IBM, Intel, Kostal, MERL, Qualcomm, RCMP,
T-Systems, Veoneer"; Switzerland — "ABB, Distalmotion, Roche, u-blox"; plus India (Airbus,
Aumovio, Bosch, Cariad, Collins, Mercedes-Benz), Romania, Serbia, Hungary, Sweden (Volvo, Scania
as project partners) and China (AVIC, BorgWarner, Huawei, Schaeffler) ([profile]). The same page
claims customers "from 40+ countries", "40+ people from eight nations", "A third of our staff
hold PhDs", founded "1998 at the University of Saarland", "privately-held", and "Leading the way
for 28 years and counting", with ACM recognition (2025 ACM SIGBED Technical Achievement Award,
2022 ACM SIGPLAN Programming Languages Award / ACM Software System Award, 2004 IST Prize)
([profile]). Note the aerospace weight: Airbus, ATR, Thales Alenia Space, OHB, Rolls-Royce,
Safran. That is consistent with §4 — AbsInt's dated public qualification history is avionics- and
industrial-safety-shaped, automotive-shaped only in the QSK marketing.

Its partner list also crosses the oligopoly in a way that matters: AbsInt names "Infineon, QA
Systems, dSPACE, **TASKING**, emmtrix, **HighTec**, Accemic" as partners ([profile]) — the two
rival compiler vendors are both AbsInt channel partners, which is why aiT is the piece that
survives any compiler swap in §9.

TASKING's adoption is de-facto rather than documented: the census records "TUV NORD certified
compiler toolsets, with a published certification library" and ASIL D / TCL 3 "for the RH850 and
TriCore toolsets" ([SW-L11-021]), and LDRA's own acquisition release describes TASKING as serving
the embedded-software-tools market with automotive as a core vertical ([ldra-pr]). But
`tasking.com/news` and `/certification-library` both returned **HTTP 401 on 2026-12-26**
([tasking-certlib]), so no first-party adoption number for TASKING could be read. `null` —
and the *inability to read it* is itself the finding.

LDRA's post-acquisition adoption evidence is thin by construction: the corporate site is mid-rebrand
(TASKING-branded imagery served from ldra.com, §2), the TÜV SÜD Testbed certifications are
company-level scope statements rather than deployments, and the dated public artefacts read
at the study cut-off are the avionics/space-facing ones rather than a per-programme list. Treat LDRA adoption as
*C-grade*, and treat the census's "9.x" version string as the only concrete product fact
([SW-L11-026]).

## 9. Lock-in mechanics

The lock in this layer is **not** in the input language. It is ISO-standard C and C++, and any of
these compilers will ingest the same `.c` files. The lock is in four places, in descending order
of how much it actually costs to escape:

1. **The qualification evidence is bound to a version and to *your* settings.** HighTec's Qkit is
   described by the vendor as being tailored to the user's "specific and optimized tool settings"
   (§5); TASKING gates the TÜV Assessment-Report behind "a valid TASKING Compiler Qualification
   Kit license" (§5); AbsInt states "Each QSK is always specific to a particular build of the tool
   in question" ([qsk]). Consequence: switching compiler version — let alone vendor — does not
   transfer a single document. The new supplier's kit is a new purchase, the report re-run is a
   new project activity, and the parts of the safety case that cite the old tool's identity must
   be re-issued. This is the lock that an OEM procurement cannot negotiate away, because it is
   written in ISO 26262-8 clause 11 rather than in a EULA.
2. **Target-specific source and project artefacts.** Vendor pragmas and `__attribute__` spellings,
   section/interrupt-vector placement, inline-assembly dialects, and the toolchain project files
   themselves (TASKING VT-XML / TATX target descriptions and e2 Studio projects; HighTec VS++
   project files; LDRA's TBvision/TBsafe configuration and test databases) accumulate over a
   programme's life. The census's own phrase for the AbsInt case is the sharpest statement of the
   mechanic in this layer: "processor models are the moat - no drop-in alternative" ([SW-L08-009]).
   A WCET or stack-analysis result is only as portable as the silicon model underneath it, and
   those models are authored per derivative by the vendor.
3. **Hardware-tied debugger licences.** iSYSTEM winIDEA is normally bought with BlueBox / inTARGET
   analyser hardware; TRACE32 likewise (D28). Swap the debugger and the flash/boot scripts, trace
   configurations and lab rigs move too.
4. **Bundle gravity after consolidation.** One group — TASKING under FSN Capital — now sells the
   compiler (TASKING), the debugger (iSYSTEM winIDEA/BlueBox) and the static-analysis/test platform
   (LDRA) ([ldra-pr], [lark], [SW-L11-029]). A three-line-toolchain RFQ that used to pit three
   vendors against each other can now be answered by one quote. Commercially this is where the
   oligopoly count in §6 turns into money: the *apparent* second source in a negotiation is
   frequently another SKU of the same owner.

Second-order mechanic: **no published pricing anywhere in the layer** (§7). A buyer cannot compute
the switching cost of replacing a compiler without two NDA-gated sales cycles, which biases
programmes toward renewing rather than re-tendering — and the vendors' own "legacy / proven-in-use
version" offers (HighTec sells superseded versions *alongside* the current release precisely
because third-party qualification was validated on them, [buy-tools]) are an explicit mechanism for
keeping a programme anchored to an old tool identity.

## 10. Integration risk and known failure modes

- **The safety evidence is behind an authentication wall.** `tasking.com/certification-library` and
  `tasking.com/news` return **HTTP 401** to an unauthenticated fetch ([tasking-certlib]). A supplier
  that cannot be verified from an open page forces the integrator to obtain evidence through sales,
  which means the evidence chain in a project's safety case runs through a person, not a URL. For
  a layer where §5 found *zero* published certificate numbers across four vendors, that is the
  dominant documentation risk.
- **Version-currency drift.** No vendor publishes a machine-readable version train here: TASKING's
  current release is `null` (401), LDRA's tool suite sits at "9.x" with no dated train that could be
  confirmed ([SW-L11-026]), AbsInt's is calendar-styled ("Release 26.10 of all products out now",
  §2). Programmes routinely qualify tool version *N* and then build with *N+1*. HighTec's licensing
  page documents that this happens in practice and that the market's answer is to keep buying the
  old version ([buy-tools]).
- **The independence argument in the safety case weakens.** Tool diversity is one of the ways an
  assessor tolerates a single-vendor chain. After iSYSTEM (2022) and LDRA (2025-02-12) moved under
  TASKING ([ldra-pr], [SW-L11-029]), a project using TASKING compiler + LDRA static analysis + LDRA
  test + iSYSTEM debugger has one owner, one SDLC, and one potential systematic-fault domain across
  the tools that are supposed to check each other. This is not a defect of the tools; it is a
  change in what the safety case can claim, and it needs to be re-argued at the next assessment.
- **Rebranding as a support-continuity signal.** LDRA's site now serves TASKING-branded assets
  (§2, March 2026) while the product name and the TÜV certificates stay under LDRA. Historical
  LDRA customer contracts, TQSP revisions and the TÜV SÜD / SGS-TÜV Saar certificate scope are the
  artefacts that a buyer must re-confirm against the new legal entity, not the marketing site.
- **AbsInt's ownership status is misreported in secondary material.** Register record `L08-021` carries the explicit
  correction "layer scope prior claim 'AbsInt acquired by?' - no acquisition confirmed; still privately held",
  and the company profile still says "the privately-held company" founded "1998 at the University
  of Saarland" ([profile]). Treat any "AbsInt was bought" claim circulating in this study as
  unverified. AbsInt is currently the *only* leg in this layer with no consolidation overhang —
  which is an argument about continuity, not about quality.
- **Lauterbach goes through an EDA group.** Siemens announced the acquisition on 2026-11-10,
  expected close H1 2027, terms undisclosed ([SW-L06-011]; detail owned by D28). Until close, the
  debug leg's roadmap, licence pricing and TRACE32 product policy are set by a private company in
  negotiation with a much larger one; integration teams should assume no renegotiation leverage
  mid-programme.
- **CompCert does not reach the silicon.** The verified compiler's targets are ARM (32-bit),
  PowerPC, RISC-V and x86 — not TriCore/AURIX and not RH850 ([compcert]). "Use a formally verified
  compiler so you can skip compiler qualification" is therefore *not* available on the two
  automotive MCU families this dossier is about, and its public qualification history is DO-178C /
  IEC 60880 / IEC 61508, not ISO 26262 ([profile]).
- **Failure mode the tools themselves create:** static-analysis and WCET adoption is dominated by
  triage cost, not licence cost — a fresh MISRA/rule baseline on a legacy ECU generates tens of
  thousands of findings whose disposition is human work, and a WCET tool's answer is only
  trustworthy to the extent the measurement environment (cache, MCUs timing master, GTM, shared
  memory) is modelled. AbsInt's own framing — you gain "qualification credits", i.e. you still do
  the qualification ([qsk]) — is the honest version of this.

## 11. Alternatives and the actual trade — how few suppliers stand between OEM and ASIL-D ECU

Restating §6 as a number, with the evidence caveat attached: on **TriCore/AURIX** there are two
suppliers whose ASIL-D compiler evidence was locatable in open research (HighTec, TASKING) plus
one more that *claims* it on its own product page (Green Hills). On **RH850** there is one with a
dated, quotable ASIL-D/TCL-3 statement (TASKING), one whose kit is "(in development)" (HighTec),
and two claimants (Green Hills, IAR). On **Arm Cortex-R/M** the field is genuinely competitive
(HighTec, TASKING, IAR, Green Hills, Arm/Keil, Wind River). The oligopoly is real, but it is
family-specific: it bites hardest on Infineon and Renesas safety silicon and barely exists on Arm.

**Compiler leg — alternatives.**

- **Green Hills Software (CT, US, privately held).** Its compiler page states the tools are
  "certified to meet the highest levels of tool qualification and C/C++ runtime certification:
  IEC 61508:2010 (Industrial), EN 50128:2011 (Railway) and ISO 26262:2018 (Automotive) …
  **Certificates received from both TÜV NORD and exida** … Satisfies both SIL 4 … and **ASIL D** …
  tool qualification and C/C++ runtime certification requirements—the highest levels achievable",
  with supported targets explicitly including **TriCore**, **RH850/V850**, Arm (AArch32/AArch64)
  and RISC-V ([ghs-compiler]). This is the strongest *public* wording in the whole layer — and note
  what it is not: the page names the assessment bodies but publishes **no certificate number, no
  version, no date, and no TCL**. So on this dossier's own grading rule, Green Hills is
  *"vendor claims ASIL D, no public certificate reference found"*, same as HighTec. Its realistic
  automotive footprint is narrower than TASKING's/HighTec's (INTEGRITY-adjacent programmes), so it
  belongs in the count as a genuine fourth option and a weak second one.
- **IAR Systems (Uppsala, SE).** Platform marketing claims "Pre-certified tools ensure compliance
  with ISO 26262, IEC 61508, and IEC 62304", "Functional safety: **TÜV-certified** for automotive,
  medical, industrial automation", "10 pre-certified standards / 20+ architectures / 70+
  semiconductor partners / 15k+ supported devices / 40+ years in business" ([iar-platform]);
  third-party trade reporting documents a TÜV SÜD-certified **RH850** Functional Safety Edition
  (2017) and a certified **RISC-V** edition (2021) ([eg-rh850], [eeworld-riscv]). Whether a
  *current* FSE SKU covers TriCore: not verified here → `null`. IAR is the credible second source
  on Arm and the credible "we refuse to be sole-sourced on RH850" argument.
- **Wind River Diab, Synopsys VC Tools/MetaWare, Renesas' own toolchains** exist on subsets of
  these targets; MetaWare matters here only as the **PPU** toolchain HighTec resells (§3), i.e. even
  a competitor's silicon extension unit is a third party inside the "one-stop" claim. Not graded —
  no automotive evidence package read in this layer.
- **The self-qualification path.** Upstream GCC/Clang already target TriCore and RH850 (HighTec's
  own suites are GCC- and LLVM-based, §3), so the technical alternative is free. The cost is the
  ISO 26262-8 clause 11 evidence for *your* build: a tool safety requirements spec, a verification
  plan, executed verification of every relevant feature against *your* switches and *your* library
  version, a tool qualification report, and a re-run on every version bump — repeated per target
  derivative. That work, not the codegen, is what the Qkit/Qualification Kit is selling. Choosing
  open GCC for an ASIL-D ECU is a decision to own a compiler-qualification project forever.

**Verification leg — alternatives.** LDRA TBsafe/TBvision now competes inside TASKING's own
portfolio; outside it: **MathWorks Polyspace**, **Vector QA/CAST**, **Perforce Helix QAC**,
**QA Systems** (AbsInt's German partner list, [profile]), IAR **C-STAT**, Green Hills **DoubleCheck**
("built in to our compiler", [ghs-compiler]), and the open **Frama-C** family. Several are strong
products; what matters for ASIL D is whether the supplier ships a *tool-qualification evidence
package per target and per version*, and few publish that openly.

**WCET leg — the honest picture.** The census line "processor models are the moat - no drop-in
alternative" ([SW-L08-009]) holds up under checking. Bound-T — the one real alternative — is
"from **Tidorum Ltd**", a Finnish company "founded in 2003 to further develop, sell and support
Bound-T, taking over these functions from Space Systems Finland Ltd", and "**Since January 2014
Tidorum supplies Bound-T as free of charge, open-source software**, but continues selling technical
support and custom extensions" ([bound-t]). Two disclosures on that page decide the trade: Bound-T
"is aimed chiefly at small and mid-sized embedded processors. It is able to model pipeline timing
but **does not currently model the real behaviour of caches or other dynamic features**. This leads
to overestimated (conservative) times" ([bound-t]) — i.e. unusable, unmodified, for a tight WCET
case on a cached AURIX TC3x/TC4x-class device — and "Some Bound-T modules use information
**proprietary to certain vendors of cross-compilers** for certain target architectures, and these
modules will remain closed source" ([bound-t]), which is a neat illustration of the deeper point:
even the free WCET tool depends on compiler-vendor cooperation, so timing tooling cannot fully
decouple from the compiler oligopoly.

**Verified-compiler leg.** CompCert is the only formally verified optimising C compiler available
commercially, and AbsInt positions it in 2026 as "The first and only formally verified optimizing C
compiler, qualified for DO-178C, IEC 60880, and IEC 61508" ([profile]). It does **not** target
TriCore/AURIX or RH850 ([compcert]), and it carries **no public ISO 26262 automotive tool
qualification** found in this layer — formal verification and automotive tool qualification are
different arguments and must not be conflated in a safety case. For automotive ASIL D it is an
adjacent technology, not an alternative.

**Rust:** one sentence, per the layer scope — the qualified ASIL-D Rust compiler story on AURIX TC3x/TC4x
belongs to D33 and is not counted in the C/C++ supplier numbers above.

**The actual trade, stated plainly.** An OEM shipping an ASIL-D ECU on AURIX or RH850 is choosing
between (a) paying two vendors for evidence packages that overlap heavily, or (b) owning the
tool-qualification project itself with a free compiler. The 2022–2026 consolidation did not change
the *number* of compiler suppliers, but it collapsed the number of *independent evidence providers*
around TASKING's compiler from three (LDRA, iSYSTEM, plus AbsInt) to one-and-a-half (AbsInt still
independent, still partnering both TASKING and HighTec, [profile]). The residual competition is
Green Hills and IAR, and the count of their certificates is one word each: *undisclosed*.

## 12. Open questions / census conflicts

**Register defects found in this segment (reported, not edited):**

1. **`L11-014` and `L11-016` are merged records** (merge recorded in `registers/corrections.json`;
   `L11-014` folded into `L03-031`, `L11-016` into `L08-021`). Both were cited in an earlier header
   of this dossier. Any citation of them is reported by the build validator as citing a
   merged record. This file's header uses the ten active ids instead.
2. **`L08-021`'s recorded correction is confirmed.** The register already carries "CORRECTION: layer scope prior claim
   'AbsInt acquired by?' - no acquisition confirmed; still privately held", and the company profile
   still describes AbsInt as "Founded in 1998 at the University of Saarland, the privately-held
   company now employs 40+ people from eight nations" ([profile]). The acquisition rumour should not
   propagate into any dossier as fact.
3. **`L03-031` names the entity "TASKING (TASKING Group, incl. iSYSTEM and LDRA)"** — correct as of
   2026-12-26, and §1 now supplies the missing ownership layer: **FSN Capital** is TASKING's
   financial owner ([lark]), which the register leaves null.
4. **HighTec naming.** The legal entity on the vendor's own pages is **"HighTec EDV-Systeme GmbH"**
   (schema.org block and "Copyright © 2025 HighTec EDV-Systeme GmbH", [buy-tools]); census rows that
   say "HighTec GmbH" should be normalised. **HQ city left unresolved here**: the
   2025-07-10 certification release is datelined Saarbrücken while the census assumption of
   "HighTec GmbH Aachen" says Aachen; the imprint was not read, so the register should keep this `null`.

**Unresolved at the study cut-off:**

- **No certificate number was found for any of the four tool vendors.** HighTec's TÜV NORD ASIL-D
  certification (9.1.2), TASKING's TÜV Nord toolset certificates, LDRA's two TÜV certificates and
  AbsInt's QSK all lack a publicly citable certificate ID. LDRA's PDF
  `Z10-084753-0006-Rev-02.pdf` is the closest thing to an identifier in the layer and it was **not
  machine-readable** at read time → recorded as `null`, not as confirmation.
- **`tasking.com` returns HTTP 401** on `/certification-library` (including the
  `/category/en-50716__iso-26262__TISAX` path) and `/news` ([tasking-certlib]). A search-engine
  snippet of that same vendor page carries "TÜV NORD-certified compiler toolchain for … Renesas
  RH850 … Standards covered: ISO 26262 (ASIL D, TCL 3)", which is why the RH850 claim is graded B
  rather than A. TASKING's current version number, certificate IDs and dates therefore remain
  `null` in this dossier — **the strongest tool vendor in the layer is also the least verifiable one
  from the outside**, which is itself a finding.
- **TASKING datelines conflict** (2020 Altium-era PR datelined Amersfoort; FSN-era releases
  datelined Munich; register says Breda/Amsterdam). Unresolved; ownership chain in §1 is
  date-evidenced, HQ is not.
- **Is the HighTec RH850 ASIL D Qualification Kit shipped yet?** It read "(in development)" at read
  time. If it lands, the RH850 count changes from "1 evidenced" to "2", and that single page is the
  difference between a monopoly and an oligopoly on the second-largest automotive MCU family.
- **Does the Siemens–Lauterbach deal close, and does TRACE32 licensing change hands to Siemens EDA
  price lists?** Announced 2026-11-10, expected close H1 2027, terms undisclosed ([SW-L06-011], D28).
- **AbsInt's release-train naming** ("26.10") is calendar-style; whether aiT supports TC4x at the
  same derivative level as aiT supports TC3x was not verified from a factsheet here.
- **Who actually owns the LDRA TÜV certificates post-acquisition** — LDRA GmbH or the TASKING
  acquiring entity, and were the certificates re-issued under the new legal owner? The public pages
  still present them under LDRA.

## Sources

**Register rows used (all active as of 2026-12-26, from `registers/software.csv` and `registers/entities.csv` read that day):**
`SW-L11-020` HighTec C/C++ and Rust Development Platforms · `SW-L11-021` TASKING VX-toolset ·
`SW-L03-019` TASKING toolchain incl. iSYSTEM debug · `L03-031` TASKING Group entity incl. iSYSTEM
and LDRA · `SW-L11-026` LDRA Tool Suite · `SW-L11-029` winIDEA / BlueBox · `L08-021` AbsInt
Angewandte Informatik GmbH · `SW-L08-009` AbsInt aiT · `SW-L11-023` CompCert · `SW-L06-011`
MCU/SoC debug-trace-flash oligopoly (Lauterbach).

### HighTec — primary, read 2026-12-26
1. [ht-cert] "HighTec's Latest C/C++ Compiler Achieves ISO 26262 Certification" — https://hightec-rt.com/news/blog/item/hightec-912-certification-iso26262-aurix (10 July 2025; TÜV NORD, "approved up to ASIL D", "This certification applies to the latest version 9.1.2", "AURIX™ TC4xx and TC3xx MCUs", "existing Rust certification").
2. [qkit] "Qkit - ISO 26262 Qualification" — https://hightec-rt.com/products/qkit-qualification-kit (four named documents; "tailored set of Safety Documents based on the user's specific and optimized tool settings"; standards scope ISO 26262 / ISO 13849 / IEC 61508; RH850 kit "(in development)").
3. [buy-tools] "Buying C compilers, RTOS, MCAL and more" — https://hightec-rt.com/products/buy-tools (licence models, "proven-in-use versions", PXROS-HR volume or buy-out, no published pricing; schema.org and footer name the entity **HighTec EDV-Systeme GmbH**).
4. [ht-dev] "C/C++ Development Platform" — https://hightec-rt.com/products/development-platform (LLVM- **and** GCC-based suites, C++14/17/20, "Apache 2.0 license terms" wording, Arm v8-M/v8-R/v8 64-bit, NXP S32 / ST Stellar / Infineon TRAVEO II / TI Cortex-Rx, GTM/MCS v3.x–v4.x, HSM Cortex-M3/M4, 8051/SCR, PPU "C/C++ MetaWare tool and SW set … distributed by HighTec", MCAL and BSW from "Vector, Elektrobit or ETAS", PXROS-HR, iLLDs, SafeTlib/SafeTPack, e2 Studio, MATLAB/Simulink Embedded Coder plug-in, ONNX2C).
5. [ht-rust] "Rust Development Platform" — https://hightec-rt.com/products/rust-development-platform (leg only; detail owned by D33).
6. [ht-customers] "Customers" — https://hightec-rt.com/company/customers (~74-logo wall incl. Audi, BMW, Daimler/Mercedes, VW, Porsche, MAN, Iveco, Renault, Volvo, Hyundai, Mitsubishi, Honda, Toyota, Bosch, Continental, Delphi, ZF, Valeo, Marelli, Magna, Siemens, Thales, Cummins, Deutz, AGCO, Infineon, Lauterbach, Vector, ETAS, Elektrobit, dSPACE, Synopsys, Mentor, AbsInt).
7. [pdh] "Preferred Design House" — https://hightec-rt.com/company/pdh (Infineon PDH status).
8. [distributors] "Distributors" — https://hightec-rt.com/company/distributors (channel).
9. [ande] Andes, "HighTec C/C++ Compiler Suite Supports Andes' ISO 26262 Certified RISC-V IP…" — https://www.andestech.com/en/2024-11-28/hightec-c-c-compiler-suite-supports-andes-iso-26262-certified-risc-v-ip-for-automotive-safety-and-security-applications/ (2024-11-28, third-party; "PXROS-HR is certified according to ISO 26262 ASIL D / IEC 61508 SIL 3 and is complemented for ASIL D development by a Tool Qualification Kit").

### TASKING — dated corporate and product evidence
10. [tsk-tuv-2020] Altium / TASKING press release "TASKING VX-toolset for TriCore/AURIX successfully certified by TÜV Nord" — https://www.altium.com/company/newsroom/press-releases/tasking-vx-toolset-tricoreaurix-successfully-certified-t%C3%BCv-nord ("Jan 21, 2020, 17:53 ET"; "TASKING, the Embedded Tool Division of Altium"; "certified for the development of software that must meet the highest safety integrity level (ASIL-D)"; "The certified use cases cover tool confidence level TCL 3"; "EN 50128 (Railway applications) SIL 3, and ISO 25119 (Tractors) safety level AgPL d"; "…version v6.2r2"; Infineon quote from Gerd Punsmann; "The TÜV certificate is available for download on TASKING.com. The associated TÜV Assessment-Report can be obtained via your TASKING sales contact and is free of charge for customers with a valid TASKING Compiler Qualification Kit license"; "TASKING is an Altium (ASX:ALU) brand"; certificate image `tasking_tricore_aurix_tuv_certificate_copy.jpg` — image present, number not legible at the study cut-off).
11. [tasking-certlib] https://www.tasking.com/certification-library , https://www.tasking.com/certification-library/category/en-50716__iso-26262__TISAX and https://www.tasking.com/news/tasking-acquires-ldra — **all returned HTTP 401 Unauthorized on 2026-12-26.** A search-index snippet of the category URL carries "TÜV NORD-certified compiler toolchain for safety- and security-critical Renesas RH850 embedded software development. Standards covered: ISO 26262 (ASIL D, TCL 3)"; that is the only basis for the RH850 certification claim, hence grade B and `null` certificate id.
12. [tasking-products] https://www.tasking.com/products/compiler-toolsets (product-line shape only).
13. [eejournal] EEJournal, "Three Companies, One Toolchain: The Rise of TASKING 3.0" — https://www.eejournal.com/article/three-companies-one-toolchain-the-rise-of-tasking-3-0/ (March 2026, **trade press**; "TASKING 3.0"; compilers + winIDEA/BlueBox + LDRA "operate as parts of a coordinated pipeline"; iSYSTEM "Prior to its acquisition by TASKING in 2022", founded 1986, Slovenia).
14. [lark] Chambers, "LARK advises FSN Capital and its portfolio company TASKING on the acquisition of LDRA" — https://chambers.com/articles/lark-advises-fsn-capital-and-its-portfolio-company-tasking-on-the-acquisition-of-ldra (published 2026-10-20; the only open source naming **FSN Capital** as TASKING's private-equity owner and the deal advisers; corroborates the LDRA acquisition, independent of TASKING's own 401-blocked news page).

### LDRA / iSYSTEM
15. [ldra-pr] LDRA, "TASKING Acquires LDRA" — https://ldra.com/press/tasking-acquires-ldra/ ("Munich, Germany, 12 February 2025 – TASKING has announced the acquisition of 100% of LDRA"; Gregor Zink, CEO TASKING; "through acquisitions").
16. [ldra-cert] https://ldra.com/iso-tuv-certification/ (read 2026-12-26; "Two TÜV Functional Safety Certificates"; "ISO 9001 | ISO 27001 | SGS-TÜV Saar | TÜV SUD"; standards IEC 61508:2010, ISO 26262:2018, IEC 62304:2015, EN 50128:2011; BSI company certificates; Tool Qualification Support Packs and LDRA Certification Services in the navigation; serves `/wp-content/uploads/2026/03/ldra-tasking-teal.png` → rebrand March 2026).
17. [ldra-tuv-pdf] https://ldra.com/wp-content/uploads/ldra/Z10-084753-0006-Rev-02.pdf — **PDF body not machine-readable at the study cut-off; issuer, date and ASIL text recorded as null, not confirmed.**
18. [isystem-redirect] https://www.isystem.com/ — **HTTP 301 → https://www.tasking.com/** (checked 2026-12-26).

### AbsInt, CompCert, Bound-T
19. [profile] https://www.absint.com/profile.htm (read 2026-12-26; "Founded in 1998 at the University of Saarland, the privately-held company now employs 40+ people from eight nations"; "customers come from 40+ countries"; per-country customer/partner lists; "As of 2026 … The first and only formally verified optimizing C compiler, qualified for DO-178C, IEC 60880, and IEC 61508"; "Qualification Support Kits"; "Leading the way for 28 years and counting"; ACM SIGBED 2025 / ACM SIGPLAN 2022 / ACM Software System Award 2022 / IST Prize 2004; distributors isit.fr, indes.com, doymus, edaway, g3tek, joraltechnologies, emlogic, mdssphere, alltest, ftdinfocom, imicrosystem, visionmc, hirain; "Try our tools for free").
20. [qsk] https://www.absint.com/qualification/index.htm ("By using our tools you gain qualification credits for ISO 26262, DO-178C, IEC 61508, and other safety standards"; QSKs for aiT, StackAnalyzer, TimeWeaver, Astrée/RuleChecker, CompCert; "Each QSK is always specific to a particular build of the tool in question"; TOR, TOVVCP, trace data/traceability matrix, test suite and execution framework, QSLCD = Software Development / Configuration Management / Quality Assurance / QA Records / Verification Plan / Verification Results / **Compliance Certificate**; "delivered as a single ZIP archive"; "can also be extended with your own test cases"; standards routes ISO 26262, DO-178C/DO-333/DO-330, IEC 61508 and EN 50128, FDA).
21. [absint-safety] https://www.absint.com/qualification/safety.htm (read 2026-12-26; clause-by-clause mapping of ISO 26262 Part 6 to WCET / stack / runtime-error analysis; Table 1 language subsets, Table 6 and Table 9 method discussion).
22. [compcert] https://compcert.org/ (dated release list 3.12 11/2022, 3.13 07/2023, 3.14 05/2024, 3.15 12/2024, 3.16 09/2025, 3.17 02/2026, 3.18 08/2026; page last modified 2026-08-30; targets ARM / PowerPC / RISC-V / x86; dual licensing; ATR MFC_NG DO-178C/DO-333/DO-330 qualification news item 03/2026; source https://github.com/AbsInt/CompCert; INRIA lineage http://gallium.inria.fr/ and https://www.absint.com/compcert/ppc.htm).
23. [bound-t] https://www.bound-t.com/introduction.html (read 2026-12-26; "Bound-T from Tidorum Ltd"; "Tidorum Ltd was founded in 2003 to further develop, sell and support Bound-T, taking over these functions from Space Systems Finland Ltd"; "Since January 2014 Tidorum supplies Bound-T as free of charge, open-source software, but continues selling technical support"; "the specific open-source licence is under definition"; "does not currently model the real behaviour of caches or other dynamic features. This leads to overestimated (conservative) times"; "Some Bound-T modules use information proprietary to certain vendors of cross-compilers for certain target architectures, and these modules will remain closed source"; originally developed for the European Space Agency).
24. [absint-rel] https://www.absint.com/releases/260320.htm plus the site banner "Release 26.10 of all products out now" (read 2026-12-26) — the only public release-train anchor for the aiT family.

### Consolidation event on the debug leg (depth owned by D28)
25. [siemens-pr] https://press.siemens.com/global/en/pressrelease/siemens-acquire-lauterbach-provider-high-performance-debug-tools-embedded — Siemens AG, 2026-11-10, press reference **HQCOPR202611097495EN**, expected close H1 2027, terms not disclosed.

### Alternatives counted in §6 and §11
26. [ghs-compiler] Green Hills Software, "C|C++|Ada Optimizing Compilers" — https://www.ghs.com/products/compiler.html (read 2026-12-26; "IEC 61508:2010 (Industrial), EN 50128:2011 (Railway) and ISO 26262:2018 (Automotive) functional safety standards"; "Certificates received from both TÜV NORD and exida"; "Satisfies both SIL 4 … and ASIL D … tool qualification and C/C++ runtime certification requirements—the highest levels achievable"; supported targets "ARM (AArch32 & AArch64), TriCore, RH850/V850, … RISC-V"; DoubleCheck "built in to our compiler"; MISRA 2004/2012 enforcement).
27. [iar-platform] IAR embedded platform / functional-safety page — https://www.iar.com/embedded-development-tools (requested https://www.iar.com/products/architectures-in-focus/functional-safety, which serves the platform page; read 2026-12-26; "Pre-certified tools ensure compliance with ISO 26262, IEC 61508, and IEC 62304"; "Functional safety: TÜV-certified for automotive, medical, industrial automation"; "10 pre-certified standards · 20+ architectures · 70+ semiconductor partners · 15k+ supported devices · 40+ years in business"; "Up to 12 months saved in tool validation").
28. [eg-rh850] Engineers Garage, "IAR Systems Launches a Functional Safety Edition … for Renesas Automotive RH850 MCUs" — https://www.engineersgarage.com/iar-systems-launches-a-functional-safety-edition-of-iar-embedded-workbench-for-renesas-automotive-rh850-mcus/ (2017-06-09, **trade press**).
29. [eeworld-riscv] EE Times, "RISC-V development tools certified for functional safety use" — https://www.eeworldonline.com/risc-v-development-tools-certified-for-functional-safety-use/ (2021-03-04, **trade press**; "certified by TÜV SÜD according to the requirements of IEC 61508").

*Items 1–2, 4–8, 14–21, 25–26 are vendor-controlled pages, so their safety statements are vendor claims by construction. Items 13, 27, 28 are trade press and labelled as such. No claim in this dossier rests on a forum post, wiki, or unsourced rewrite.*

## Machine-readable summary
```yaml
id: D36
record: SW-L11-020 SW-L11-021 SW-L03-019 L03-031 SW-L11-026 SW-L11-029 L08-021 SW-L08-009 SW-L11-023 SW-L06-011
census_defect: "two ids carried by an earlier header of this dossier are status=merged records recorded in registers/corrections.json and must not be cited; see section 12 for the ids and the merge targets"
artifact: "AUTOSAR-class embedded C/C++ compiler + static-analysis + WCET + debug oligopoly: HighTec C/C++ and Rust Development Platforms (VS++ 9.1.2), TASKING VX-toolset with iSYSTEM winIDEA/BlueBox and the LDRA tool suite 9.x, AbsInt aiT / StackAnalyzer / Astrée (release 26.10) plus CompCert, and Lauterbach TRACE32 (deep dive owned by D28)"
owner: "HighTec EDV-Systeme GmbH (independent, privately held; Infineon Preferred Design House) | TASKING GmbH - FSN Capital portfolio company, owner of iSYSTEM since 2022 and of 100% of LDRA since 2025-02-12, previously Altium's Embedded Tool Division (2020) and thereby Renesas-owned | AbsInt Angewandte Informatik GmbH (independent, privately held since 1998 at the University of Saarland; CompCert licensed from INRIA) | Lauterbach GmbH - Siemens AG acquisition announced 2026-11-10, expected close H1 2027, terms undisclosed"
buildable: no
buildable_note: "supplier set, not a component. Every tool is a proprietary binary priced behind NDA quotes; TASKING's certification library and news pages return HTTP 401 even for reading. Only two artefacts in the layer are source-available: CompCert (GitHub AbsInt/CompCert, commercial licence required for production) and Bound-T (free open source since January 2014, support sold by Tidorum)"
evidence_grade: B
evidence_grade_note: "A for ownership and consolidation facts (LDRA PR 2025-02-12, Chambers/LARK 2026-10-20, Altium release 2020-01-21, Siemens ref HQCOPR202611097495EN, isystem.com 301 on 2026-12-26) and for verbatim vendor product and licensing text read directly. B for every safety claim: all ASIL-D statements in the layer are vendor press-release or product-page text with no public certificate number. C for TASKING's current version train and certification scope (401-blocked) and for LDRA's TÜV certificate body (PDF not machine-readable)"
cert_refs_found:
  - "HighTec TriCore C/C++ 9.1.2 - TÜV NORD ISO 26262 ASIL D certification, vendor release 2025-07-10, no certificate number published"
  - "HighTec Qkit - 'The used tool qualification methodology has been certified by the TÜV according to ISO 26262:2018 for the safety level ASIL D' per vendor page: methodology certification, not a product certificate, no number"
  - "HighTec Rust - 'existing Rust certification' (Infineon publicised first ASIL D qualified Rust compiler for AURIX, April 2024); no number; leg handed to D33"
  - "HighTec PXROS-HR - ISO 26262 ASIL D / IEC 61508 SIL 3 certified with a Tool Qualification Kit (third-party Andes release 2024-11-28); no number"
  - "TASKING VX-toolset TriCore/AURIX v6.2r2 - TÜV Nord ISO 26262 ASIL D, certified use cases cover TCL 3, EN 50128 SIL 3, ISO 25119 AgPL d, release 2020-01-21; certificate 'available for download on TASKING.com', id not retrievable (401)"
  - "TASKING RH850 - ISO 26262 (ASIL D, TCL 3) per vendor certification-library page text; page HTTP 401, only a search-index snippet visible; certificate id null"
  - "LDRA - 'Two TÜV Functional Safety Certificates' plus BSI ISO 9001 and ISO/IEC 27001; bodies SGS-TÜV Saar and TÜV SÜD named; standards IEC 61508:2010, ISO 26262:2018, IEC 62304:2015, EN 50128:2011; document ref visible only as filename Z10-084753-0006-Rev-02.pdf, PDF body not machine-readable, so issuer/date/scope recorded null"
  - "AbsInt aiT / StackAnalyzer / TimeWeaver / Astrée / RuleChecker - NO third-party certificate published; vendor sells Qualification Support Kits ('you gain qualification credits'); the Compliance Certificate inside a QSK is self-declared"
  - "CompCert - DO-178C / DO-333 / DO-330 qualification credits from the ATR 42/72 MFC_NG programme (vendor news 03/2026) and 'qualified for DO-178C, IEC 60880, and IEC 61508' (vendor profile 2026); NO ISO 26262 automotive qualification found - formal verification is not tool qualification"
  - "Green Hills (alternative) - 'Certificates received from both TÜV NORD and exida', SIL 4 / ASIL D tool qualification and C/C++ runtime certification claimed; vendor claims ASIL D, no public certificate reference found"
  - "IAR (alternative) - TÜV-certified Functional Safety editions, RH850 FSE 2017 and RISC-V TÜV SÜD 2021 per trade press; vendor claims ASIL D, no public certificate reference found in this layer"
  - "Lauterbach TRACE32 - none public (verified negative, see D28)"
licence_model: "Proprietary and quote-only; no vendor in the layer publishes a price. HighTec: standalone single-user, floating single/multi-site with roaming, and build-server licences on Windows or Linux hosts, IDE does not consume a licence (configurable cache-time instead of linger), separate Qkit and Library Qkit, MCAL/SafeTlib/PXROS-HR sold as development + production + project licences, PXROS-HR production by volume or buy-out, superseded 'proven-in-use' versions sold alongside the current release. TASKING: named or node-locked seat toolsets plus a separate Compiler Qualification Kit licence that gates the TÜV Assessment-Report. LDRA and iSYSTEM: per-seat tool suite plus Tool Qualification Support Packs, winIDEA tied to BlueBox / inTARGET probe hardware. AbsInt: seat or node-locked via direct sales and country distributors, free evaluation, one QSK per tool build. CompCert: dual licence - INRIA academic/non-commercial grant vs commercial licence administered by AbsInt, LGPL only on tool-support parts. Bound-T: open source since 2014 with paid support, some compiler-vendor modules permanently closed"
adoption_grade: "logo-wall only"
adoption_grade_note: "Vendor-published customer lists are the best evidence available. HighTec: ~74 logos incl. Audi, BMW, Daimler, VW, Porsche, MAN, Renault, Volvo, Hyundai, Honda, Toyota, Bosch, Continental, ZF, Valeo, Siemens, Infineon, Lauterbach, Vector, ETAS, Elektrobit, Synopsys, AbsInt. AbsInt: per-country names incl. Airbus, ATR, Thales, Safran, Framatome, OHB, Rolls-Royce, Bosch, Cariad, Daimler, ZF, Honda, Denso, Toyota, u-blox, Roche, ABB. No shipment counts, no per-derivative market share, no independently cited vehicle programme. TASKING and LDRA adoption numbers were not retrievable (401 and mid-rebrand site)"
lock_in: high
lock_in_note: "Qualification evidence is bound to a specific tool build and to the customer's own compiler settings, so it does not survive a version bump, let alone a vendor change; AbsInt's per-derivative processor models are the moat for timing evidence; TASKING now sells compiler + debugger + verification, so the apparent multi-vendor toolchain is often one signature; with no published pricing or certificate scope anywhere in the layer, re-tendering costs several NDA sales cycles. Family-specific counts in section 6: TriCore/AURIX 2 evidenced compiler suppliers, RH850 1, Arm Cortex-R/M 3-5"
open_questions:
  - "Which certificate IDs and validity dates actually back the HighTec, TASKING and LDRA ASIL D claims? Only a TASKING account or a vendor sales contact can close this"
  - "What is TASKING's current VX-toolset release, and does the RH850 ASIL D / TCL 3 certificate still cover it? Blocked by HTTP 401"
  - "Are the LDRA TÜV certificates held by the LDRA entity or by the TASKING acquiring entity after 2025-02-12, and were they reissued?"
  - "Has HighTec's RH850 ISO 26262 ASIL D Qualification Kit shipped? It read '(in development)' on 2026-12-26; if it lands, the RH850 compiler count goes from 1 evidenced to 2"
  - "HighTec HQ city (the census assumption says Aachen, the certification release is datelined Saarbrücken) and TASKING HQ (Breda / Amsterdam / Amersfoort / Munich datelines) are both unresolved"
  - "Does the Siemens-Lauterbach transaction close in H1 2027 as announced, and does TRACE32 licensing move onto Siemens EDA commercial terms?"
```

