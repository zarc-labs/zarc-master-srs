# Wind River VxWorks (VxWorks / VxWorks Cert / VxWorks 653) — Wind River Systems, Inc.

**Layer** L04 · **Census records** SW-L04-012 (primary), merged SW-L04-013 (Helix VP), SW-L04-014 (Wind River Linux / eLxr), SW-L11-025 (Diab), SW-L03-008 (Wind River automotive platform), entity L04-004 · **As of** 2026-12-26 · **Confidence** medium-high (ownership and certification evidence: high; automotive adoption: low)

> **Headline resolution of the ownership question (the register needs this):** **Aptiv PLC owns Wind River as of 2026-12-26.** There was **no divestiture.** The "later divestiture" signal in the estate is almost certainly **Wind RiverX LLC**, which is not a buyer of Wind River but a **wholly-owned U.S. subsidiary of Wind River** created for U.S. Government / defense-industrial-base work. Proof chain in §7.1.

## 1. What it actually is

What a developer installs and builds against:

- **VxWorks 7** — the current generation. It is not a monolithic binary you link whole: you create a **VxWorks Source Build (VSB)** project (the OS/platform libraries, configured and recompiled from source-level packages), then a **VxWorks Image Project (VIP)** that links your application against that VSB using board support packages (BSPs). This two-stage VSB→VIP model is documented publicly by third parties: "The VSB project modifies and recompiles the VxWorks source code libraries, which are then made available to a VxWorks Image Project (VIP). The VIP uses a board-…" ([RAI/RTX documentation mirror of Wind River's model](https://docs.raima.com/rdm/16_1/ug/learn/GettingStarted/gs_vxw_sourcebuild.htm)), and per-board "VxWorks 7 Quick-Start Guide" style documents describe "installing the BSP, creating the VxWorks Source Build (VSB) and VxWorks Image Project (VIP)" (third-party vendor quick-start guide surfaced by search on 2026-12-26; **URL not independently verified — label: secondary**).
- **VxWorks Cert Edition** — the same RTOS lineage built and documented under a safety lifecycle, "based on the proven standard commercial version of the VxWorks operating system", with "**almost 900 kernel mode application programming interfaces (APIs) and more than 420 user mode APIs**", plus a restricted **C++ language subset** and a **real-time process (RTP)** user-mode subset "to a safety-certifiable environment" ([Wind River, "VxWorks Cert Edition Product Overview", resource page fetched 2026-12-26](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)).
- **VxWorks 653** — the ARINC 653 partitioned edition for avionics IMA ("the industry-standard implementation of the ARINC 653 avionics specification", [Wind River Embedded Safety Platforms](https://www.windriver.com/products/embedded-safety-platforms)); the multicore edition's certification evidence was announced **2017-06-22** ([Wind River blog](https://www.windriver.com/blog/vxworks-653-multi-core-edition-update-why-cots-certification-evidence-matters)).
- **Helix Virtualization Platform** — the type-1 hypervisor layer that co-hosts VxWorks, Linux and Android on one SoC (SW-L04-013).
- **Toolchain**: **Wind River Workbench** (Eclipse-based, shipped *inside* the Cert Edition bundle) and the **Diab** safety-qualified C/C++ compiler (SW-L11-025); **Studio** adds Pipeline Manager, Virtual Lab, Test Automation, OTA Updates, Simics.

**Kernel-type caveat worth carrying forward:** the census record already flags it — Wikipedia classifies VxWorks as monolithic with RTP user-mode isolation, while Wind River markets a modular microkernel-like design in VxWorks 7 (SW-L04-012 notes, as recorded in L04). The Cert Edition page describes both kernel-mode and user-mode API sets without asserting "microkernel". Treat kernel taxonomy claims here as unreliable in both directions.

## 2. Version and release reality

- Latest public version marker: **VxWorks 7 25.09, dated 2025-08-22** — this comes from the **Wikipedia infobox** ("Latest release: VxWorks 7 25.09 / August 22, 2025"), not from a Wind River release-note page reached this session. **Label: secondary source, re-check needed.** Wind River's own numbering is `YY.MM` (22.03, 23.06, 24.09, 25.09 — an ~annual cadence).
- Distribution reality check: the vendor's public SDK/download surface still carries **VxWorks 25.09 alongside VxWorks 7 and VxWorks 6.9** ([GAISLER product page, which resells VxWorks and lists the active version lines](https://www.gaisler.com/products/vxworks-25-09)) — i.e. **VxWorks 6.9 is still a live supported line**, which is what "long-lived safety programs" looks like in practice.
- Real automotive/aerospace programmes do not sit on the tip: the **publicly downloadable safety certificate PDF names "VxWorks Cert 6.6.1.x"** as the certified product, and the Cert Edition product-overview PDF it links was last republished in **2022-04** with an image refreshed **2025-03**. So the *certified* artifact and the *marketed* artifact are on different version clocks — see §5.
- LTS/branch policy: Wind River publishes support-lifecycle tables only behind the support portal; **not determinable from public material** — the Wind River product-lifecycle matrix (support2.windriver.com, login-gated) would be needed.

## 3. Interfaces a developer touches

| Surface | Concrete form | Standard or proprietary |
|---|---|---|
| Classic VxWorks kernel API | `taskSpawn/taskCreate`, `semBCreate/semMCreate`, `msgQSend/msgQReceive`, `memPartCreate`, `intConnect`, `clockTaskCreate` | **Proprietary** — the single biggest portability liability |
| POSIX layer | `pthread_*`, timers, `mqueue` over VxWorks | Conformance claim, not re-verified this session |
| User-mode isolation | **RTP** (`rtpCreate`, `outb`-style protected partitions) — Cert Edition ships a **restricted RTP API subset** | Proprietary |
| C++ subset | Restricted C++ ("classes, inheritance, namespaces, polymorphism, virtual functions") in Cert Edition | Proprietary subset — *this is a licence-bound safety constraint, not a language choice* ([Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)) |
| ARINC 653 APEX (VxWorks 653) | `APEX_PARTITION_*` / required-services API | Standard |
| Platform config | **VSB project + VIP project** files, BSP `.bdf`/config, workbench `.project`/`.cproject` | Proprietary, toolchain-coupled |
| Compiler | **Diab** (`dcc`/`dlink`) — the safety-qualified compiler tied to the cert evidence | Proprietary |
| Simulation | **Simics** (Intel-owned IP licensed to Wind River), Studio Virtual Lab | Proprietary |

Note what is *missing*: no native AUTOSAR Classic BSW and no AUTOSAR Adaptive stack — the census says AUTOSAR comes "via partner integrations, not native AUTOSAR BSW" (SW-L03-008, as recorded in L03. For an automotive buyer this means VxWorks is an OS layer, not a vehicle software foundation; Vector/ETAS/Elektrobit middleware still has to sit on top.

## 4. Standards and conformance

| Claim | Status | Evidence |
|---|---|---|
| ISO 26262 **ASIL D** | **Certified** — "For both IEC 61508 and ISO 26262, **VxWorks Cert Edition is backed by certificates issued by TÜV SÜD, an independent certification authority**" | [Wind River Cert Edition overview, fetched 2026-12-26](https://www.windriver.com/resource/vxworks-cert-edition-product-overview); [Wind River TÜV resource page](https://www.windriver.com/resource/tuv-vxworks) heading "**VxWorks: ISO 26262 ASIL-D and IEC 61508 SIL 3 Certified**" — "VxWorks is certified to be compliant with ISO 26262 Automotive Safety Integrity Level D (ASIL-D) and IEC 61508 (SIL 3)" |
| IEC 61508 **SIL 3** | **Certified** (same TÜV SÜD certificate family) | certificate PDF: [`VxWorks_Cert_IEC_61508_SIL3_Certificate.pdf`](https://www.windriver.com/themes/Windriver/pdf/VxWorks_Cert_IEC_61508_SIL3_Certificate.pdf), verbatim text indexed by search: "**VxWorks Cert 6.6.1.x. The current Annex and the report no. WA83446C are mandatory parts of the certificate**" |
| DO-178C / ED-12C **Level A** | "**Certification evidence**" language, *not* a certificate — Wind River sells a **COTS certification-evidence package** that "support[s] all RTCA DO-178C and EUROCAE ED-12C **Level A objectives**" including "software vulnerability analysis document, full source code, tests, code and test reviews, all test results, and full object-level code coverage listings" | [Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview); FAA acceptance is per-airframe-programme, never per-COTS-item |
| IEC 62304 (medical) | Evidence package offered; **no class/assessor stated on the public page** | same page |
| FACE / OpenChain / CMMI | FACE conformance claims (census: first Open Group FACE conformance for Linux, 2020 — **not re-verified**); OpenChain 1.0/2.0 conformant (2019, census); services org "**CMMI Level 3**" ([Wind River press 2021-11-02 via Cert Edition page link](https://www.windriver.com/news/press/news-20211102)) | mixed |

**Conformant vs certified vs compatible, applied honestly:** VxWorks Cert Edition is *certified* (third-party certificate exists, TÜV SÜD) for ISO 26262 ASIL D and IEC 61508 SIL 3. It is *evidence-backed* (not certified) for DO-178C, because DO-178 certification attaches to the installed aircraft system, not to the RTOS. The general-purpose **VxWorks 7** (non-Cert) is **not** the certified artifact; the certification scope lives in the Cert Edition build — this is exactly the "kernel ASIL D ≠ platform ASIL D" vocabulary ruling from wave 1 [adjudications.md, L04 section](../adjudications.md).

## 5. Certification and safety posture — the certificate hunt, honestly

**What was found (this is one of the campaign's few real certificate references):**
- Assessor/certifier: **TÜV SÜD**, named by Wind River on both the TÜV resource page and the Cert Edition overview.
- Certificate artefact: **TÜV SÜD certificate PDF hosted by Wind River** for **IEC 61508 SIL 3**, whose extractable indexed text names **product "VxWorks Cert 6.6.1.x"** and mandatory **"report no. WA83446C"**.
- Trade-press corroboration at the time of the original certification: "…(ASIL) D **backed by certificates issued by independently accredited certification authority TÜV SÜD**" ([eeNews Europe, 2018-12-18](https://www.eenewseurope.com/en/vxworks-certified-to-highest-safety-levels/)).
- Certification-package contents as sold: "**the VxWorks Cert Edition Safety Manual, all required ISO 26262 ASIL D documentation, and the VxWorks Cert Edition TÜV SÜD certificate**" ([Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)) — i.e. the **Safety Manual is the contractual boundary of the vendor's safety argument**; everything above it (assumptions of use, FMEDA-derived failure rates, configuration constraints) is inherited by the customer.

**What could NOT be found in public:**
- The **ISO 26262 ASIL D certificate number and issue date**. Wind River publishes a *link* to "the VxWorks Cert Edition TÜV SÜD certificate" but the only certificate PDF reachable at a guessed public path is the **IEC 61508 SIL 3** one. *Wind River claims an ISO 26262 ASIL D certificate, no public certificate number/date found on this pass.*
- Any **FMEDA** or hardware-metric figures for the OS itself (OS SEooCs normally ship FMEDA only in the NDA package). **Not determinable from public material.**
- A certificate for the **current** release line. The public certificate text names **VxWorks Cert 6.6.1.x**, while the marketed platform is **VxWorks 7 25.09**. Either the certificate is re-issued per major release and the public copy is stale, or the 6.6-era certificate is what the marketing page is resting on. **This is a direct question for the assessor/vendor** and it is the highest-value open item in this dossier.
- The certificate PDF's full text could not be machine-extracted this session (subset-embedded fonts; my stream decode returned glyph-encoded noise), so only the search-indexed sentence is quoted.

**Diligence consequence:** a buyer can rely on "VxWorks Cert Edition is TÜV SÜD-certified for ASIL D/SIL 3" as a *true* claim with a *named assessor*, but must obtain, under NDA, (a) the certificate + annex + assessment report for the exact Cert Edition version, and (b) the Safety Manual's assumptions of use, before importing it into a vehicle safety case.

## 6. Hardware and OS reach

- **Cert Edition supported architectures, as published: "Arm® Cortex® / NXP QorIQ®"** ([Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)). That is a **narrow** list compared with general VxWorks 7 — a real constraint: the *certified* build covers far less silicon than the *product*. Expect a per-target certified BSP campaign (Wind River sells "certified board support packages (BSPs), middleware, and application software" through its Safety Critical Services Practice, same page).
- General VxWorks 7 breadth (census, from Wind River BSP pages): x86/x86-64, Arm Cortex-A/R/M, PowerPC/POWER, MIPS, RISC-V, plus NXP S32/i.MX, TI Jacinto/Sitara, Renesas, Qualcomm — "100+ BSPs" SW-L04-012, as recorded in L04; not independently counted this session.
- Third-party certified/automotive-adjacent targets exist: VxWorks 25.09 is offered for **LEON/GRLIB** ([GAISLER](https://www.gaisler.com/products/vxworks-25-09)); **Curtiss-Wright** flew "DO-178 safety-certifiable VxWorks 653 3.0.1.1 RTOS on VPX3-152" ([Curtiss-Wright news, 2019-04-30](https://defense-solutions.curtisswright.com/media-center/news/cw-at-idef-2019)) — labelled trade/vendor news.
- **Guest/host position:** Helix VP co-hosts VxWorks + Linux + Android; migrating the VMM means re-qualifying device sharing (SW-L04-013).

## 7. Ownership and corporate facts (the register's answer)

### 7.1 Wind River is an Aptiv subsidiary — dated primary proof
- **Primary, dated:** Aptiv PLC's **Form 10-K for FY2025, Exhibit 21.1 "Subsidiaries of the Registrant", filed 2026-02-06**, lists the Wind River group among Aptiv's subsidiaries: *Wind River Systems, Inc. (Delaware); Wind River Systems International, Inc. (Delaware); Wind River Sales Co., Inc. (California); Wind River UK Limited; Wind River AB (Sweden); Wind River GmbH (Germany); Wind River K.K. (Japan); Wind River SARL (France); Wind River Netherlands B.V.; Wind River S.R.L. (Italy); Wind River Hong Kong Holding Ltd.; Wind River Inception Technology (Shanghai); Wind River Software Technology (Beijing)/(Chengdu); Wind River Systems India Private Limited; Wind River Systems Korea, Inc.; Wind River Systems Romania SRL; Wind River Systems Costa Rica S. de R.L.; Wind River International Limited (Canada); **Wind RiverX LLC (Delaware)*** — https://www.sec.gov/Archives/edgar/data/1521332/000152133226000009/aptv2025ex211.htm (read 2026-12-26). **That single exhibit is the authority the register needs: Aptiv still owns Wind River at 2026-02-06.**
- **Corroboration, same-day as this dossier:** every Wind River page fetched 2026-12-26 carries the **Aptiv logo in the footer** ([TÜV resource page](https://www.windriver.com/resource/tuv-vxworks), [Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)), and the corporate page states "**Aptiv company**" per wave-1 verification SW-L03-008 adoption_evidence, as recorded in L03.
- **Deal history:** announced **2022-01-11** at **USD 4.3 bn** ([Aptiv IR release](https://ir.aptiv.com/news/news-details/2022/Aptiv-Announces-the-Acquisition-of-Wind-River-A-Leading-Provider-of-Intelligent-Edge-Software-Solutions-From-TPG/default.aspx); [Reuters, 2022-01-11](https://www.reuters.com/business/autos-transportation/auto-parts-supplier-aptiv-buy-software-firm-wind-river-43-bln-2022-01-11/)), completed **2022-12-23** at a **reduced price** — "Aptiv and the seller agreed to the amended purchase price, in part, as a result of certain changes in Wind River's current operating structure" ([Wind River press release, 2022-12-23](https://www.windriver.com/news/press/news-20221223)); ~USD 3.5 bn at close per wave-1's reconciled figure. Prior chain Intel (2009) → TPG (2018).
- **No divestiture found.** Searches for a 2026 Aptiv sale of Wind River returned only the 2022 acquisition record. **Wave-1's three-lane conclusion ("Aptiv owns Wind River; Versigent got the wiring business", [adjudications.md, L04/L03 sections](../adjudications.md)) is CONFIRMED and now carries an SEC-filing citation.**
- **Where the "divestiture" impression most plausibly came from:** two real-but-different events were conflated. (1) **Aptiv separated its EDS (wiring harness) business** — announced 2025-01-22, now **Versigent PLC** L03-009, as recorded in L03; Wind River is *not* part of that. (2) **Wind RiverX LLC** exists: "**Wind RiverX is the wholly-owned, U.S. subsidiary of Wind River**", HQ "2425 Wilson Blvd, Ste 280, Arlington, Va", "© 2026 Wind RiverX, LLC", positioned as "**A trusted partner for the U.S. Government and Defense Industrial Base**", and listed in Aptiv's own subsidiary exhibit as **Delaware** ([windriverx.com/about, fetched 2026-12-26](https://windriverx.com/about/)). This is a **FEOC/FOCI-flavoured carve-out *under* Wind River**, not a sale *of* Wind River. **Register value:** record `L04-004.ownership` as "Aptiv PLC (subsidiary) — confirmed via Aptiv FY2025 10-K Ex-21.1 filed 2026-02-06" and add **Wind RiverX LLC as a distinct entity record (US Gov face of Wind River, formed ≤2026-08, upload dates on the WRX site)**.

### 7.2 Commercial terms
- **Licence model:** proprietary; per-project/seat development licences plus **per-unit runtime royalties** on production (Wind River does not publish rates). "**HOW TO PURCHASE: Visit … find your local Wind River sales contact**" — i.e. **no price list at all** ([Cert Edition overview](https://www.windriver.com/resource/vxworks-cert-edition-product-overview)).
- **Source availability:** Wind River publishes a **"Public Source Code – Downloads By Product"** page for "open source and public source code portions of Wind River products" ([windriver.com/source](https://www.windriver.com/source)) — i.e. **partial source access is a normal contractual feature**, and VSB itself recompiles OS libraries, so customers do get build-level visibility that QNX/INTEGRITY buyers may or may not get depending on the licence tier. Full safety-certified source ships inside the Cert Edition evidence package ("full source code, tests…" for DO-178C evidence).
- **Evaluation access:** a **developer program** exists ([windriver.com/company/developer-program](https://www.windriver.com/company/developer-program)) and public SDK downloads for evaluation boards (e.g. VxWorks 7 SDK for Raspberry Pi 4), but **the Cert Edition itself has no public evaluation download** — diligence requires a sales cycle.
- Consistent with the study-wide structural caveat: **pricing is NDA-gated; that is the expected answer, not a gap** (the same finding is recorded for D53 at `studies/sdv/adjudications.md:1431`).

## 8. Adoption evidence

| Domain | Evidence | Grade |
|---|---|---|
| **Aerospace/defence** | VxWorks 653 on Curtiss-Wright VPX3-152 (2019-04-30, vendor news); "360 customers over 600 safety programs" (Elektrobit/Wind River solution brief, **vendor-authored PDF**) | in-production, but vendor-quantified |
| **Space** | Mars rovers, JWST (census; universally reported) | in-production |
| **Automotive (in-series)** | **Weak in public.** Named examples on record: **Toshiba TMPV75** ADAS SoC demo and **Bosch Motorsport** telemetry SW-L04-012, as recorded in L04 — neither is a series-production passenger car | announced/demo |
| **Automotive (strategic)** | Aptiv's own Smart Vehicle Architecture / Central Control positioning after the 2022 acquisition ([Aptiv IR](https://ir.aptiv.com/news/news-details/2022/Aptiv-Announces-the-Acquisition-of-Wind-River-A-Leading-Provider-of-Intelligent-Edge-Software-Solutions-From-TPG/default.aspx)); **Aptiv has never published a customer-named production vehicle running the full Wind-River-based stack** SW-L03-008 integration_risk, as recorded in L03 | not proven |
| **Telecom/edge** | eLxr Pro, Cloud Platform, Conductor ([windriver.com/products/enterprise](https://www.windriver.com/products/enterprise)) — the portfolio is deliberately multi-industry | shipping |
| **Zephyr services** | Wind River sells services into Zephyr ([windriver.com/services/zephyr](https://www.windriver.com/services/zephyr)) — an open-source hedge unique among the four RTOS vendors here | shipping |

**Reading:** VxWorks' automotive position is a *licensing-option* story inside Aptiv plus a *safety-RTOS-for-ADAS* story, not a cockpit/cluster volume story. Wave-1 already recorded the 2015-2020 loss of cockpit/cluster mindshare to QNX L04-004 design_losses, as recorded in L04 and nothing found this session reverses that.

## 9. Lock-in mechanics

Ranked by what actually costs money to undo:

1. **The classic VxWorks API.** `taskX/semX/msgQX` do not map to QNX messaging, INTEGRITY objects or PikeOS native partitions. A VxWorks→QNX move is a rewrite of the OS-services layer, not a recompile.
2. **VSB/VIP + Diab + Workbench as one machine.** The platform is *generated* (VSB config → recompiles OS libraries → VIP links). Move off and you lose the certified build system, the project files, and the Diab-qualified compiler; the DO-178/26262 evidence is traceable *to that build*.
3. **The certification package is bound to an exact build.** "VxWorks Cert 6.6.1.x … report no. WA83446C are mandatory parts of the certificate" — a version change is an evidence-refresh conversation, not a patch.
4. **Certified BSP availability per target.** With Cert Edition's public arch list at "Arm Cortex / NXP QorIQ", a new SoC generation can mean buying a **certified BSP campaign** from Wind River services (same page). This is the most under-priced lock-in in mixed-criticality procurement.
5. **Studio/Simics gravity.** Virtual Lab + Simics + Pipeline Manager make the *test* assets proprietary too, not just the build.

**Migration-cost estimate:** none published by a credible third party. Not determinable from public material.

## 10. Integration risk and known failure modes

- **Automotive middleware gap.** VxWorks gives you an OS and toolchain, not AUTOSAR. The Tier-1/OEM keeps AUTOSAR Adaptive, SOME/IP, diagnostics and the safety concept (per SW-L03-008, as recorded in L03). Practitioner-visible consequence: Wind River's own automotive page sells **services**, not a vehicle stack.
- **Cert Edition vs mainstream divergence** (§5) — teams discover late that the silicon they chose is not on the *certified* build's supported list.
- **Version naming and doc gating.** `YY.MM` naming plus login-gated lifecycle matrices make support-window planning depend on vendor contact.
- **Vulnerability surface is public and managed:** Wind River runs a PSIRT with a searchable CVE database ([windriver.com/security](https://www.windriver.com/security), [CVE database](https://support2.windriver.com/index.php?page=cve)) — good hygiene signal, but it means a VxWorks program inherits an ongoing **per-release re-qualification** chore.
- **Corporate-strategy risk is real and specific:** Wind River sits inside a **hardware Tier-1 that separated its wiring business (Versigent, announced 2025-01-22)** and whose software ROI has been questioned L03-008/L03-009, as recorded in L03; [adjudications.md §2 — "the Tier-1 that spent the most on software … then separated its hardware business"](../adjudications.md). A general-purpose embedded franchise owned by an automotive Tier-1 is a **structurally plausible sale candidate** even though none has happened; a buyer should ask about roadmap continuity and about the *reason* Wind RiverX was formed.
- **No open-source community health applies** (proprietary; the Zephyr arm is services, not product ownership).

## 11. Alternatives and the actual trade

| Substitute | Where VxWorks wins | Where it loses |
|---|---|---|
| **QNX SDP 8.0 / OS for Safety 8.0** (D01) | VxWorks: broader cross-industry (avionics/telecom/industrial), cheaper/more source access, Simics/DevOps layer | QNX: **automotive default** — cockpit/cluster installed base, QNX Cabin, Vector-bundled **Alloy Kore**, per-unit royalty model with a **USD 1.2 bn backlog** ([QNX release 2026-10-20](https://qnx.software/en/press-release/2026/blackberry-qnx-royalty-backlog-exceeds-1-2-billion)) |
| **Green Hills INTEGRITY / mu-velOSity** (D02) | VxWorks: far larger BSP list, Studio/DevOps, Linux half of the story | GHS: deeper *security* certification ceiling (INTEGRITY-178 Common Criteria EAL 6+ High Robustness, vendor claim) and an ARINC-653-at-DAL-A pedigree |
| **SYSGO PikeOS** (D03) | VxWorks: maturity of tooling, services scale | PikeOS: the **certification-kit-as-purchasable-artifact** model is the cleanest evidence story in the lane (TÜV SÜD/BSI), and it is a hypervisor-first play |
| **Zephyr / FreeRTOS + own safety case** | VxWorks: you buy the evidence instead of building it | Open source: no per-unit royalties, no vendor dependency; but you own the SEooC, FMEDA and tool qualification |

**The honest axis:** VxWorks is the best *cross-industry* certified-RTOS franchise and the weakest *automotive-specific* one of the four. Its real differentiator versus QNX/GHS/SYSGO is the toolchain+simulation half (Studio, Simics, Diab, VSB), not the kernel.

## 12. Open questions and census conflicts

**Conflicts / corrections against census records:**
1. **SW-L04-012 `certification` says "TUV-assessed; the page slug is tuv-vxworks".** Confirmed and *sharpened*: the assessor is named — **TÜV SÜD** — and a real certificate exists (IEC 61508 SIL 3 for **VxWorks Cert 6.6.1.x**, mandatory **report no. WA83446C**). The census understated the evidence; the ISO 26262 certificate *number* is still not public.
2. **L04-004 `ownership` "No completed sale found as of 2026-12-26"** — correct but weakly sourced (Wikipedia). **Upgrade the register** with the Aptiv FY2025 10-K Ex-21.1 (filed 2026-02-06) citation in §7.1.
3. **New entity implied:** **Wind RiverX LLC (Delaware)** — wholly-owned US subsidiary for US Gov/DIB, not in any lane record. **Belongs in L04 or L03 as an entity record**; flagged here rather than written anywhere else.
4. **SW-L04-012 `version` rests on Wikipedia for 25.09/2025-08-22.** Keep the date but mark `basis: secondary`; a Wind River release-note page should replace it.
5. **SW-L04-012 `standards` lists "IEC 62394/62304 medical"** — **IEC 62394 does not exist** as a medical device software standard; the correct citation (per Wind River's own page) is **IEC 62304**. Recommend correcting the lane record.

**Open questions:**
- What are the **number, issue date and covered version** of the ISO 26262 ASIL D certificate for the current Cert Edition build? → obtainable only from the NDA cert package or a TÜV SÜD certificate-directory query.
- Is there an EASA/FAA-accepted **DAL A** certification *credit* for VxWorks 653 on multicore, or purely vendor-side evidence? → needs a named program's TSA/EMI report.
- Which **automotive SoC families** have a *certified* VxWorks Cert BSP (S32? Jacinto? Renesas R-Car?) → sales-gated; the public list says only Arm Cortex + NXP QorIQ.
- Does Aptiv report **Wind River revenue separately** anywhere? → not in the filings reviewed; wave-1 recorded USD 400M (2021, pre-deal) as the last public figure L04-004, as recorded in L04.

## Sources

Primary — vendor and regulator:
1. https://www.windriver.com/resource/tuv-vxworks — "VxWorks: ISO 26262 ASIL-D and IEC 61508 SIL 3 Certified"; fetched 2026-12-26
2. https://www.windriver.com/resource/vxworks-cert-edition-product-overview — Cert Edition: TÜV SÜD certificates, evidence contents, API counts, supported architectures; fetched 2026-12-26
3. https://www.windriver.com/themes/Windriver/pdf/VxWorks_Cert_IEC_61508_SIL3_Certificate.pdf — certificate PDF (HTTP 200, 2026-12-26); indexed text quotes "VxWorks Cert 6.6.1.x … report no. WA83446C"
4. https://www.sec.gov/Archives/edgar/data/1521332/000152133226000009/aptv2025ex211.htm — Aptiv PLC, FY2025 Form 10-K **Exhibit 21.1 Subsidiaries**, **filed 2026-02-06**; read 2026-12-26 (**ownership authority**)
5. https://ir.aptiv.com/news/news-details/2022/Aptiv-Announces-the-Acquisition-of-Wind-River-A-Leading-Provider-of-Intelligent-Edge-Software-Solutions-From-TPG/default.aspx — acquisition announced 2022-01-11, USD 4.3 bn
6. https://www.windriver.com/news/press/news-20221223 — completion 2022-12-23, amended purchase price
7. https://windriverx.com/about/ — "Wind RiverX is the wholly-owned, U.S. subsidiary of Wind River"; fetched 2026-12-26
8. https://www.windriver.com/products/embedded-safety-platforms — VxWorks 653 / ARINC 653 claims
9. https://www.windriver.com/blog/vxworks-653-multi-core-edition-update-why-cots-certification-evidence-matters — multicore cert evidence, 2017-06-22
10. https://www.windriver.com/source — public/open-source portions download page
11. https://www.windriver.com/security and https://support2.windriver.com/index.php?page=cve — PSIRT/CVE practice
12. https://docs.raima.com/rdm/16_1/ug/learn/GettingStarted/gs_vxw_sourcebuild.htm — third-party doc describing the VSB→VIP build model

Trade press / secondary (labelled):
13. https://www.reuters.com/business/autos-transportation/auto-parts-supplier-aptiv-buy-software-firm-wind-river-43-bln-2022-01-11/ — 2022-01-11
14. https://www.eenewseurope.com/en/vxworks-certified-to-highest-safety-levels/ — 2018-12-18, TÜV SÜD certificates
15. https://en.wikipedia.org/wiki/VxWorks — version 25.09 / 2025-08-22 (secondary; keep as basis marker)
16. https://www.gaisler.com/products/vxworks-25-09 — reseller page confirming 25.09 / VxWorks 7 / 6.9 lines live
17. https://defense-solutions.curtisswright.com/media-center/news/cw-at-idef-2019 — 2019-04-30, VxWorks 653 3.0.1.1 DO-178-certifiable demo
18. https://www.fitchratings.com/research/corporate-finance/fitch-affirms-aptiv-ratings-following-wind-river-acquisition-announcement-outlook-stable-11-01-2022 — deal-scale context

Campaign-internal (read, not re-derived): `SHARED.md`, `SHARED-2.md`, `dossiers/TEMPLATE.md`, `adjudications.md` (L04/L03 sections, duplicate adjudication), and the L04 (L04-004, SW-L04-012/013/014), L03 (L03-008/009, SW-L03-008) and L11 (SW-L11-025) records as carried in `../registers/` and `LANDSCAPE.md`.

## Machine-readable summary
```yaml
id: D04
record: SW-L04-012
artifact: VxWorks / VxWorks Cert Edition / VxWorks 653 (Wind River Systems)
owner: Wind River Systems, Inc. - wholly owned subsidiary of Aptiv PLC (confirmed Aptiv FY2025 10-K Ex-21.1 filed 2026-02-06)
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "TUV SUD - IEC 61508 SIL 3 certificate for VxWorks Cert 6.6.1.x, mandatory report no. WA83446C (vendor-hosted PDF, fetched 2026-12-26)"
  - "TUV SUD - ISO 26262 ASIL D certificate exists (vendor page + eeNews 2018-12-18) but certificate number and issue date not public"
  - "DO-178C / ED-12C Level A - certification EVIDENCE package only, no third-party certificate (per airframe programme)"
licence_model: "proprietary; seat/project development licence + per-unit production royalty; pricing NDA-gated; public/open-source portions downloadable, VSB gives build-level source, Cert Edition evidence package under NDA"
revenue_basis: "no standalone figure exists - Wind River is inside Aptiv PLC and Aptiv does not disclose Wind River revenue separately in any filing reviewed; wave-1's USD 400M (2021) is a pre-deal third-party estimate, not a reported segment number"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Number/date/version of the current ISO 26262 ASIL D certificate for Cert Edition (public copy names VxWorks Cert 6.6.1.x, not 25.09)"
  - "Which automotive SoC families have a certified VxWorks Cert BSP (public list is Arm Cortex + NXP QorIQ only)"
  - "Does Aptiv disclose Wind River revenue separately in any post-2022 filing"
  - "Is Wind RiverX LLC a FOCI-style mitigation entity, and does it change licensing/export terms for commercial automotive customers"
  - "FAA/EASA DAL A certification credit precedent for VxWorks 653 on multicore"
```
