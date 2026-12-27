# Green Hills INTEGRITY (INTEGRITY RTOS / INTEGRITY-178 tuMP / µ-velOSity / MULTI + compilers) — Green Hills Software, Inc.

**Layer** L04 (+ L11 for the toolchain) · **Census records** SW-L04-008 (primary), SW-L04-009, SW-L04-010, SW-L11-010; entities L04-003, L11-021 · **As of** 2026-12-26

**Confidence** **A on certification** — this is the one dossier in pass 2 where *public certificate PDFs were located, downloaded and text-extracted*, with assessor names, certificate identifiers, scope versions and dates. **C on adoption** — no OEM-named series-production vehicle could be found; every automotive number on the vendor's own site is a "created with" claim.

---

## 1. What it actually is

Green Hills sells **one kernel architecture in four product grades**, and the census splits them across three records — which is why the certification claims have to be read per-product, not per-vendor:

| Product | What it is | Home market |
|---|---|---|
| **INTEGRITY RTOS** (SW-L04-008) | Flagship microkernel/separation-kernel RTOS. Every application runs in its own **statically configured, guaranteed-allocatable partition** (fixed memory, fixed CPU budget, explicit "entrance gate" IPC); no dynamic allocation races at runtime. Hosts Linux/Android as a partition via its "kernel-bounded hypervisor" model. | Cross-domain: industrial, medical, automotive safety, secure gateway |
| **INTEGRITY-178 / -178B tuMP** (SW-L04-009) | The airborne grade: ARINC 653 APEX **plus** BMP (Bound Multiprocessing) and SMP at DAL A, with the security-hardened kernel. Vendor: *"part of systems that have been certified … (DO-178B/C DAL A) and security (SKPP/EAL 6+) for over 80 airborne systems"* | Avionics / defence / space |
| **µ-velOSity** (SW-L04-010) | Tiny deterministic kernel for Cortex-M/R52-class safety MCUs and safety islands; this is the product GHS calls **"ISO 26262 ASIL D-certified"** | Automotive/industrial MCUs |
| **MULTI IDE + Optimizing C/C++/Ada compilers + Green Hills Probe V4 + TimeMachine + DoubleCheck** (SW-L11-010) | The toolchain, certified **as a tool** in its own right | All of the above |

Hypervisor SKUs: **INTEGRITY Multivisor** and **µ-visor**. Middleware per product pages: networking, file systems, USB, plus platform bundles marketed per industry (Automotive / Avionics / Industrial safety / Medical devices / Secure IoT / CRA).

The architectural point that drives everything in this dossier: INTEGRITY's safety case is **structural, not behavioural** — resource guarantees are declared at build time and enforced by hardware memory protection, so the argument "partition A cannot starve partition B" is a design property rather than a measured timing claim. That is why the same kernel could carry both a DO-178 DAL A history and a Common Criteria EAL 6+ evaluation, and it is also why porting *away* from INTEGRITY means re-deriving an argument, not recompiling code.

## 2. Version and release reality (the census is out of date here)

The product page reviewed does not state a version — but the **certificates do**, and that is the reliable way to date a safety RTOS:

| Fact | Value | Source |
|---|---|---|
| Certified INTEGRITY RTOS versions today | **INTEGRITY 20.1.4** (assessed to IEC 61508:2010, **EN 50716:2023**, ISO 26262:2018) and **INTEGRITY 19.1.6** (IEC 61508:2010, EN 50128:2011+AMD1&2, EN 50657:20…) | exida certificate PDFs, "Compliant Versions" table, read 2026-12-26 |
| Safety manual bound to the certificate | **"INTEGRITY RTOS Software Safety Manual V20.1 Rev A"** | same certificates (mandatory-part-of-certification list) |
| Assessment report | **GHS 14-11-049 R001 V5R0**, exida scheme ref **(COS-075)** | same |
| Certificate revision / date | **Revision 5.0, 7 October 2026** | same |
| Next surveillance audit | **1 September 2029** | same |
| Census claim to correct | SW-L04-008 `version` = *"INTEGRITY 11.x generation (exact latest version number not published on the product page reviewed, Dec 2026)"* → the current certified line is **19.1.6 / 20.1.4**; "INTEGRITY-11-OS" is a 2011-era release | this pass |

Two methodological notes worth carrying into the rest of pass 2: (a) GHS publishes **no version number on its product pages**, so version truth lives inside certificate artefacts; (b) because a certificate names a build, **the certified version and the marketed version can differ** — a program buying "INTEGRITY" may not be buying 20.1.4.

## 3. Interfaces a developer touches

| Surface | Notes | Lock-in character |
|---|---|---|
| **INTEGRITY native API** — partitions, *entrance gates* (the only cross-partition call path), events, threads, `gu_semaphore_*`, `gu_mutex_*`, `gu_condvar_*`, `gu_area_*`, info queues (`gu_iq_*`) | Deterministic, static, explicitly non-dynamic. API names listed are from public INTEGRITY-11-OS-era documentation; the current-generation spelling was **not** verified against a 20.x manual (gated). *Label: secondary/legacy documentation.* | **Proprietary and total.** Nothing here maps onto another RTOS. |
| **ARINC 653 APEX** (178 line) + BMP/SMP scheduling | Census SW-L04-009; GHS is the only RTOS publicly documented offering SMP *and* BMP as part of ARINC 653 support at DAL A (record's own note) | Portable only inside avionics IMA. |
| **POSIX subset** | Vendor page: "standards-based support for POSIX and AUTOSAR" | Partial mitigant. |
| **AUTOSAR Classic OS abstraction / Adaptive** (vendor claim, SW-L04-008) | Not independently verified; GHS is not an AUTOSAR BSW supplier | treat as claim |
| **Ada, C, C++, Embedded C++**; ROS 2 / DDS per census | Ada is a genuine differentiator for defence | compiler-bound (see next row) |
| **MULTI IDE + GHS optimizing compiler + Green Hills Probe V4 (proprietary JTAG pod) + TimeMachine + DoubleCheck MISRA analyzer** | The whole debug/build stack is single-vendor, including the **hardware** debug probe | **This is the real lock-in**, more than the OS API |
| Middleware: networking stack, file systems, USB, OTA update, embedded firewall, web services, databases (census SW-L04-008 `apis`) | Sold as industry "platforms" rather than à la carte | bundle lock-in |

## 4. Standards and conformance — with what is actually certified

| Standard | Public evidence | Status |
|---|---|---|
| **IEC 61508:2010 Parts 1-3** | exida certificate **GHS 1105010 C001**, rev 5.0 dated **2026-10-07** | **CERTIFIED: "Systematic Capability SC 3 (SIL 3 Capable)"** for INTEGRITY RTOS 20.1.4 |
| **ISO 26262:2018 Parts 2, 6, 7, 8** | exida certificate **GHS 1411049 C003**, same date | **CERTIFIED: "Systematic Integrity: ASIL C Capable"** — *not ASIL D* |
| **EN 50716:2023** (railway OS-specific standard) | exida certificate **GHS 1105010 C002**, same date; exida refs T-061 V5R2 | **CERTIFIED: "SIL 3/4 Capable"** |
| EN 50128:2011+AMD1&2 / EN 50657:20… | listed against INTEGRITY **19.1.6** in the same table | certified (version-specific) |
| **Common Criteria EAL 6+ High Robustness / NSA SKPP** | Vendor: INTEGRITY-178B was *"the first and only operating system to be certified by the NSA to EAL 6+ High Robustness"* (2008; NIAP = NSA + NIST). CC portal hosts the Security Target (`st_vid10362-st.pdf`, CC v2.3 of Aug 2005); a UK CESG/NATO assured-products directory entry lists "Green Hills Software INTEGRITY-178B Separation Kernel … version IN-ICR750-0101-GH01_Rel" | **REAL, and the strongest public security evaluation any RTOS has** — but 2008 vintage, CC v2.3, and applies to the **178** line, not INTEGRITY RTOS generally |
| **DO-178B/C DAL A** | Vendor wording is precise and matters: *"INTEGRITY-178 and INTEGRITY-178 tuMP are **part of systems that have been certified** … for over 80 airborne systems"*; product page title "DO-178C with CAST-32A" | **NO standalone certificate exists or can exist** for a COTS RTOS; FAA/EASA acceptance attaches to the installed system. GHS sells the **evidence package** (data pack, SAT, verification artifacts) that makes the customer's DAL A submission possible |
| **FACE Technical Standard ed. 3.0** | Vendor: first OS certified conformant, for both the **safety base** and **security profiles** | a real conformance certification (programme-level), DoD-facing |
| **ISO/SAE 21434 / UNECE WP.29 CSMS** | marketing/reseller text only ("Certifications include … ISO/SAE 21434", Toradex page) | **No certificate reference found — and none can exist**: 21434 is a process standard with no product certificates |
| **FDA Class II/III** | vendor/census claim | means "used in FDA-cleared devices", not an approval |

## 5. Certification and safety posture — the certificate hunt (this dossier's headline)

**Result: three public exida certificates were located and text-extracted on 2026-12-26, plus one dated 2012 toolchain certification from two assessors.** This is the only dossier in the D01–D04 set with *recoverable certificate identifiers for the safety standards*.

| # | Assessor | Product | Standard | Level awarded | Certificate ID | Dated | Scope version |
|---|---|---|---|---|---|---|---|
| 1 | **exida** (80 N Main St, Sellersville, PA) | INTEGRITY RTOS, Green Hills Software LLC, Santa Barbara CA | IEC 61508:2010 Pt 1-3 | **SC 3 / SIL 3 Capable** | **GHS 1105010 C001** | Rev 5.0, **2026-10-07**; surveillance due 2029-09-01 | 20.1.4 (and 19.1.6) |
| 2 | **exida** | INTEGRITY RTOS | **ISO 26262:2018 Pt 2, 6, 7, 8** | **ASIL C Capable** | **GHS 1411049 C003** | Rev 5.0, **2026-10-07** | 20.1.4 |
| 3 | **exida** | INTEGRITY RTOS | **EN 50716:2023** | **SIL 3/4 Capable** | **GHS 1105010 C002** | Rev 5.0, **2026-10-07** | 20.1.4 |
| 4 | **TÜV NORD** *and* **exida** | **MULTI** toolchain | IEC 61508:2010, EN 50128:2011, ISO 26262:2011 | **SIL 4 + ASIL D tool qualification** | certificate numbers not quoted in the release | **2012-09-18** (Boston ESC release) | MULTI IDE + compilers |
| 5 | **NIAP (NSA/NIST)** | INTEGRITY-178B separation kernel | Common Criteria v2.3 + SKPP | **EAL 6+, High Robustness** | certificate number not captured at the study cut-off (ST file `st_vid10362` located) | **2008** | 178B, build IN-ICR750-0101-GH01_Rel (per UK directory entry) |

What the certificates *say*, verbatim, and what it means:

- *"exida hereby confirms that the: **INTEGRITY RTOS** … Has been assessed per the relevant requirements of: **ISO 26262 : 2018 Parts 2, 6, 7 and 8** and meets requirements providing a level of integrity to: **Systematic Integrity: ASIL C Capable**"*
- *"The INTEGRITY Operating System is a real-time operating system software component, intended to be used as an **SEooC** component of an Item design."*
- *"**Application restrictions:** The product must be used in accordance with all instructions and constraints in the **Safety Manual** requirements."*
- *"The product has met manufacturer design process requirements of Automotive Safety Integrity Level (ASIL) C. … A Safety Instrumented Function (SIF) designed with this product **must not be used at a ASIL level higher than stated**."*
- *"The following documents are a mandatory part of certification: Assessment Report: GHS 14-11-049 R001 V5R0; Safety Manual: INTEGRITY RTOS Software Safety Manual V20.1 Rev A"*

**Engineering-diligence reading of that wording (important, and the same lesson as D01 §5):**

1. These are **systematic-capability** certificates — process/design-integrity only. There is **no hardware failure-rate metric in the certificate**; no FMEDA, no SPFM/LFM numbers, no diagnostic-coverage claim. Those remain the integrator's job on their own silicon. For an ASIL D *item*, an "ASIL C capable" OS means either decomposition (D → B(D)+C(D)) or additional customer-side avoidance measures.
2. **Part list matters:** 26262 Parts 2/6/7/8 = management of functional safety, software, production & operation, supporting processes. Parts 4/5 (system/hardware) are absent → the certificate makes no system- or hardware-integration claim.
3. The certificate is **version-locked** (20.1.4 / 19.1.6) and **manual-locked** (V20.1 Rev A). Running 20.1.5 or a different board configuration is outside scope until re-issued; that is why exida's "surveillance audit due September 1, 2029" line is a genuine watch item, not boilerplate.
4. **The security story is the opposite of the automotive story.** EAL 6+ High Robustness (2008, NIAP) remains, on the public record, the deepest OS security evaluation in this industry; whereas the ISO 26262 grade (ASIL C capable) is *below* what QNX (ASIL D claimed, D01), PikeOS (ISO 26262-6 ASIL D, D03) and Wind River (SIL 3/ASIL D claimed, D04) advertise. **Green Hills is a security-certified RTOS with a mid-grade safety certificate, not the reverse.**

The **vendor's "world's most highly certified RTOS" claim is defensible on breadth and on the EAL 6+ credential**, and is not defensible if a reader takes it to mean "highest ISO 26262 grade available".

## 6. Hardware and OS reach

- Census SW-L04-008 `bsp` records an unusually wide list — Arm, Intel/x86, Power, MIPS, plus named parts: NXP S32 / i.MX / QorIQ-Layerscape / MPC5xxx, Renesas R-Car and R-Z, TI Jacinto/DaVinci/Sitara/**AM26x**, Qualcomm Snapdragon, NVIDIA, AMD Zynq/UltraScale+/Versal, Microchip PolarFire SoC, RISC-V, and **BAE RAD750**. GHS's own navigation confirms per-processor pages for **Arm, Power Architecture, Intel Architecture, RH850, RISC-V, AURIX/TriCore** (fetched 2026-12-26).
- **The automotive-MCU pages are a market-intelligence signal in themselves:** RH850 and TriCore/AURIX support exists primarily for the **compiler and debugger**, not because INTEGRITY runs there (those programs run AUTOSAR Classic OS from Vector/ETAS/NEUSOFT). Census SW-L11-010 says exactly this: GHS is "not a mainstream choice for AURIX or RH850 AUTOSAR Classic programmes, which use TASKING, HighTec or vendor GCC".
- µ-velOSity is the small-core play: TI AM26x (release 2025-04-02), NXP Cortex-M7/safety-island collaboration (NXP blog 2026-12-17).
- RAD750 support implies rad-hard/space use; no named mission was verified this pass.

## 7. Licensing and the certification-evidence business model

**Green Hills is the purest example in this layer of "the certificate is the product".** The observable structure, from the sources read:

- **Platforms, not components.** GHS packages INTEGRITY + tools + industry middleware + reference hardware + **documentation (safety manual, safety report)** as a per-industry platform ("Platform for Industrial Safety", "Platforms for Automotive", "Medical", "Avionics"). Its industrial page states the OS is supplied as *"a pre-certified IEC 61508 SIL 3 RTOS kernel"* with *"Safety manual for INTEGRITY; Safety report describing applicable certification and use"*.
- **The value proposition is certification-cost avoidance, stated in the vendor's own words** (2012-09-18 TÜV NORD/exida release): qualified tools deliver savings by *"lowering cost and time-to-certification, reducing product time-to-market, and reducing certification maintenance after product release"*. exida's president framed it as *"the first ever commercially available tools certification … significantly reducing the time and cost for end customers to certify their product offerings."*
- **Evidence is versioned and re-sold.** Certificates are re-issued per kernel version (rev 5.0, 2026-10-07) and carry a surveillance-audit cycle (2029-09-01): the vendor is locked into continuous re-certification expenditure, which is exactly what a private, profitable, no-outside-capital company can afford and what a customer cannot replicate cheaply. **This is the moat** — and it also means a program's leverage decreases the more standards editions they maintain.
- **Pricing is not public.** No price list, no reseller pricing, no revenue disclosure. `distribution`: binary + **source available under licence** (census) — the same mitigant as QNX, generally at a premium. µ-velOSity carries a **free evaluation licence** for Cortex-M-class parts (census SW-L04-010) = land-and-expand at the bottom of the market.
- **Corporate facts (the "headline, not footnote" check):** ghs.com/corporate, fetched 2026-12-26, verbatim: *"Green Hills Software was founded in **1982**, is **privately held**, has been **profitable since its inception**. Green Hills Software has averaged **nearly 30% per year revenue growth** and is now the world's largest independent RTOS company."* Registered/US address in the 2012 release: 30 West Sola Street, Santa Barbara, CA; **European headquarters Green Hills Software Ltd, Eastleigh, Hampshire, UK**. Founders named in the same material: **Dan O'Dowd (founder and CEO)**; Tracxn (secondary) adds Jean Dickinson and Carl Rosenberg, 1982.
  **There was no BAE Systems acquisition.** L04-003's `ownership: "Subsidiary of BAE Systems (acquired 2018)"` is **false** — see §12 conflict 1. No GHS material read at the study cut-off mentions BAE as an owner; BAE appears only as a *processor supplier* (RAD750) and as an end-customer market.
- **Financial transparency grade: none.** The register must carry **no revenue value** for GHS (census correctly has `revenue.value: null, basis: "unverified"` in both L04-003 and L11-021). Any GHS revenue figure appearing in a market report is an estimate dressed as data.

## 8. Adoption evidence — aerospace deep, automotive thin, and why

| Claim | Grade | Basis |
|---|---|---|
| Avionics/defence: *"over 80 airborne systems"* certified with INTEGRITY-178 lineage; FACE ed. 3.0 conformant; EAL 6+/SKPP | **in-production** | vendor pages (2026-12-26) + independent UK assured-products directory entry + CC-portal ST. The security credential is externally corroborated; the "80 systems" count is not |
| *"Hundreds of millions of vehicles contain software **created with** Green Hills Platforms for Automotive"* (ghs.com/products/auto_solutions.html, 2026-12-26) | **announced / unaudited** | **Read the construction:** software *created with* the platform — i.e. built using GHS tools — not necessarily running GHS at runtime. This is the single most-quoted GHS automotive number in analyst decks and it does not support an install-base claim |
| TI AM26x platform support (µ-velOSity + MULTI), ISO 26262 ASIL D-certified RTOS | **design-win (silicon-vendor level)** | GHS release 2025-04-02; TI's own tool page `GHS-3P-AM26-UVEL-RTOS-SDK` repeats "certified for automotive ISO 26262 ASIL D, industrial IEC 61508 SIL 3 and railway EN 50128…" |
| NXP safety-island / Cortex-M7 collaboration | **announced** | NXP smarter-world blog 2026-12-17 (vendor blog, not a programme) |
| Toradex, Kontron resell INTEGRITY support (census L04-003) | **announced** | reseller pages |
| Automotive: "heavy in avionics … automotive concentrated in safety domains rather than cockpit" (census SW-L04-008) | **supported conclusion** | consistent with every page read; no cockpit/HMI win named anywhere public |
| Named OEM or Tier-1 series-production programme running INTEGRITY in a car | **none found** | *Green Hills claims a broad automotive presence, no public OEM-named series-production certificate reference found* |

**Why automotive series production looks thin next to aerospace — analysis, labelled as analysis (an inference from the evidence above, not a quoted claim):**

1. **Evidence mismatch with what automotive buyers actually need.** Automotive wants ISO 26262 Part 5/6 support data for an ASIL D item; GHS's public certificate is **ASIL C capable**, and its deepest credentials (EAL 6+, DAL A, SKPP) are ones a car programme cannot monetise at audit.
2. **Price/volume model.** Avionics pricing assumes tens of units; automotive assumes millions. GHS publishes no royalty model, and the "free evaluation licence for Cortex-M" move reads as an attempt to enter the volume market from its cheapest possible foothold (µ-velOSity on safety islands).
3. **Toolchain monoculture cost.** Adopting INTEGRITY means adopting MULTI, the GHS compiler, the GHS probe. Automotive organisations are built around Lauterbach/TRACE32 + Vector CANoe + GCC/Eclipse; switching tools is a bigger training cost than switching OSes.
4. **No AUTOSAR BSW franchise.** The car's OS decision is bundled with the BSW/middleware decision (Vector/ETAS/Elektrobit), and those vendors allied with QNX/Linux (Alloy Kore, D01 §1), not with GHS.
5. **Architecture fits IMA, not the SDV cockpit pattern.** Guaranteed-allocatable static partitions are ideal for DO-178 IMA and awkward for a Linux/Android cockpit that wants dynamic memory and a rich app runtime. GHS's answer (Multivisor hosting Linux) is competing in QNX Hypervisor / PikeOS / COQOS territory, late.
6. **Company shape.** Privately held, profitable, no external capital, no investor pressure to chase a low-margin automotive land-grab; defence/aero gives better margins and the certifications already paid for. The 2008 launch of **Integrity Global Security** and the GHS ISS line (census L04-003 note) show the strategy was to *productise the security certification*, not to chase automotive volume.
7. **Export-control gravity** *(analysis, unsourced)*: the -178 line is embedded in US/UK defence programmes, so the sales organisation and the ITAR perimeter sit in Washington's direction, not Stuttgart's.

**Net SDV relevance:** GHS is (a) the benchmark the *other* separation-kernel vendors measure themselves against, (b) a **compiler/toolchain** presence inside automotive much larger than its OS presence, and (c) a live candidate only for safety islands, secure gateways and central zonal compute where mixed criticality plus high-assurance security is genuinely required.

## 9. Lock-in mechanics

1. **Certified-toolchain entanglement (highest).** The safety/security argument names the GHS compiler and MULTI build; replacing it with GCC means re-qualifying a tool at TCL/ASIL-D-equivalent evidence. Census SW-L11-010: "licences are sold bundled with the certification evidence, which is the product"; "the safety argument references that specific certified compiler build".
2. **Version-pinned certificates.** Certificate scope = 20.1.4 / 19.1.6 + Safety Manual V20.1 Rev A. Leaving the pinned build voids the delivered evidence; re-certification is the vendor's recurring revenue.
3. **Proprietary partition/gate API.** No source-level path to QNX (messaging/resource managers), VxWorks (taskX/semX) or Zephyr. ARINC 653 APEX portability helps only inside avionics.
4. **Static configuration model as an architectural commitment.** Guaranteed-allocatable partitions shape the whole software architecture; a later pivot to a dynamic/Linux-centric design is a rewrite, not a migration.
5. **Proprietary debug hardware** (Green Hills Probe V4) — a physical asset tied to the vendor's toolchain, unlike the TRACE32-neutral norm.
6. **Middleware bundling** by "platform" (automotive/industrial/medical) makes partial adoption awkward; you buy the stack or none of it.
7. **Mitigants:** standards C/C++/Ada/POSIX at application level; source available under licence; small, well-documented kernel surface.

**Grade: high.**

## 10. Integration risk and known failure modes

- **Reading the level wrong.** "INTEGRITY ISO 26262 certified" is true; "certified to ASIL D" is **not** what the public certificate says (§5). Programs that plan ASIL D decomposition on the assumption of an ASIL D OS inherit unplanned software-safety work (Part 6 activities at the higher level).
- **Reseller inflation.** Third-party pages (e.g. Toradex) aggregate GHS claims into *"Certifications include ISO 26262 ASIL D and ISO/SAE 21434 cybersecurity"* — conflating µ-velOSity with INTEGRITY, and naming a certificate type (21434) that does not exist. Cite the certificate PDFs, never the reseller page.
- **Age of the flagship security credential.** EAL 6+ is a **2008** evaluation against CC v2.3; no current-generation re-evaluation of the 20.x/178B-tuMP line was found at the study cut-off. Do not assume it covers modern cores (Armv9, RISC-V) or the current build.
- **DO-178A-vs-C and CAST-32A multicore claims** are the usual audit battleground: GHS's page titles "DO-178C with CAST-32A" (multicore timing interference guidance) but a DAL A certificate is the *airframer's/system integrator's*, so the program still owns the multicore interference argument.
- **Vendor opacity and continuity.** No public financials, no public roadmap, no public headcount; a small private vendor with a fixed certification portfolio (census SW-L11-010 `integration_risk` says exactly this: "the risk is commercial"). Founder-CEO named in 2012 material — current officer list not verified this pass.
- **Support model.** Defence-first distribution means automotive programs may get the OS but not the ecosystem (no automotive-grade BSP bench comparable to QNX/Wind River).
- **Surveillance lapse risk (low but non-zero).** Certificates are maintained by periodic audits; the 2029-09-01 date is a public, checkable signal for a register watcher.

## 11. Alternatives and the actual trade

| Alternative | Beats Green Hills | Green Hills beats it |
|---|---|---|
| **QNX OS for Safety** (D01) | Automotive field base, ASIL D *claim*, royalty model, cockpit middleware, Alloy Kore/Vector | GHS has a **public, dated exida certificate with an ID** (QNX has none publicly), plus EAL 6+ security pedigree QNX cannot match |
| **SYSGO PikeOS** (D03) | Broader *single-kernel* public evidence (DO-178C DAL A + CC **BSI-DSZ-CC-1146-2022** + rail SIL 4, all named); European sovereign supply | GHS's toolchain (compiler + probe + analyzer) is deeper; 80+ certified airborne systems |
| **Wind River VxWorks Cert** (D04) | TÜV SÜD certificate (report WA83446C), AUTOSAR-adjacent tooling, Studio/Simics, automotive BSP breadth | Separation-kernel + security assurance far above VxWorks; railway EN 50716 cert is a differentiator |
| **seL4 / Zephyr + evidence kits** (D12/D33) | Royalty-free, auditable source; seL4 has a machine-checked proof | No assessor trail, no DAL A history, no EAL6+; the customer carries the whole evidence load |
| **µ-velOSity (intra-GHS)** | ASIL D claim + tiny footprint for Cortex-M safety islands | INTEGRITY brings the hypervisor, POSIX, Ada, partition maturity, security story |

**The trade in one line:** buy Green Hills when **security assurance plus deterministic separation** is the requirement and you will reuse its evidence across DO-178/26262/61508/EN-50716 in one vendor; do not buy it expecting an ASIL D automotive certificate, an AUTOSAR BSW, or cockpit middleware breadth.

## 12. Open questions / census conflicts

**Conflicts against pass 1 records (reported here; no register edit made):**

1. **L04-003 `ownership: "Subsidiary of BAE Systems (acquired 2018) - verify current status"` and `capital: "Acquired by BAE Systems in 2018 (defense interest); no later sale found in this layer"` → FALSE, and the record's own hedge was the right instinct.** Primary-quality counter-evidence: ghs.com/corporate (2026-12-26) — *"founded in 1982, is privately held, has been profitable since its inception … world's largest independent RTOS company"*; the 2012-09-18 release names **Dan O'Dowd, founder and chief executive officer**; exida's 2026 certificates name the manufacturer as **"Green Hills Software LLC, Santa Barbara, CA - USA"** with no parent. L11-021's `ownership` is correct and should be the canonical text. *(Hypothesis for the myth, labelled as such: BAE Systems Applied Intelligence acquired the Australian embedded vendor **MileStone Systems** in 2018, and BAE appears in GHS material only as a processor/end-market — the MileStone date was not verified at the study cut-off.)* → **This is a headline correction; the register owner should carry it as such.**
2. **SW-L04-008 `version` "INTEGRITY 11.x generation" → superseded.** Certified line is **20.1.4** (with 19.1.6 also compliant); Safety Manual **V20.1 Rev A**. Update the field and cite the certificate, not the product page.
3. **SW-L04-008 `standards` "ISO 26262 ASIL D" → conflicts with the public certificate (ASIL C capable).** The ASIL D claim is true for **µ-velOSity** (GHS 2025-04-02 release, repeated by TI). Recommend splitting the two claims per product in the register.
4. **SW-L04-008 `standards` "EN 50128/50657/50716 SIL 4" → refine.** Certificates say **EN 50716:2023 → SIL 3/4 capable** (20.1.4) and EN 50128:2011+AMD1&2 / EN 50657:20… against 19.1.6. Flat "SIL 4" overstates; "SIL 3/4 capable" is the assessor's phrase.
5. **SW-L04-008 `standards` "Common Criteria EAL 6+ High Robustness" / "NSA SKPP" → correct but undated.** Add **2008, NIAP, INTEGRITY-178B, CC v2.3**; the 2026 certificates are safety-only, so a reader must not infer a current security recertification.
6. **SW-L04-008 `certification[0]` "world's most highly certified RTOS"** → correctly recorded as a vendor claim; keep it as a claim, and pair it with the ASIL C nuance so the claim is not accidentally upgraded by a future agent.
7. **SW-L04-008 `adoption` "Hundreds of millions…" style boilerplate** → the automotive page's exact phrasing is *"vehicles contain software **created with** Green Hills Platforms for Automotive"*; the census record did not reproduce this qualifier. Recommend the register quote it verbatim, since the difference is the whole finding.
8. **L04-003 `hq`/city detail:** L11-021 says Goleta, CA; 2012 and 2025 GHS releases dateline **Santa Barbara** (30 West Sola Street). Record "Santa Barbara / Goleta, CA (US); Green Hills Software Ltd, Eastleigh, UK (European HQ)".
9. **SW-L11-010 `certification` "compiler toolchain carries its own certification evidence at the highest assurance levels" → supported but dated.** The only dated evidence found is the **2012-09-18** TÜV NORD + exida certification against **IEC 61508:2010 / EN 50128:2011 / ISO 26262:2011**. No re-qualification against ISO 26262:**2018** was found → open question that materially affects the L11 moat claim.
10. **New sub-record worth registering:** exida's SAEL entry for INTEGRITY RTOS is the **only independent, public certificate register for an RTOS found anywhere in the study**; it should be added to the L04 source list, and the same register checked for the other layer vendors (Wind River, SYSGO, QNX) in a later pass.
11. **Census record `SW-L04-009` note "Only RTOS publicly documented to offer SMP and Bound Multiprocessing (BMP) as part of ARINC 653 support at DAL A"** → consistent with the vendor page read here; retain with `single-source: vendor`.

**Open questions:**

- **µ-velOSity ASIL D**: which assessor, which certificate number, which kernel version? Not found → *vendor claims µ-velOSity is ISO 26262 ASIL D certified, no public certificate reference found at the study cut-off.*
- **NIAP certificate ID + validity period** for the 2008 INTEGRITY-178B EAL 6+ evaluation (ST located on the CC portal; report/cert cover not retrieved; NIAP API path returned 404).
- Any **publicly identifiable FAA ETSOA/PMA or system-TSA** naming INTEGRITY-178 as the DAL A OS? None found.
- Does GHS hold an **ISO 26262:2018 ASIL D** or **ISO/SAE 21434** assessment for anything (vs the 2011-edition tool certificates)? Not established.
- **Green Hills current management/officers and headcount** — not fetched; `management_team.html` available for a later pass.
- Whether **INTEGRITY 20.1.4** and the marketed "INTEGRITY RTOS" page describe the same generation (page states no version).

## Sources

**Certificates and assessor registers (primary for §4/§5)** — all fetched and text-extracted (PDF text via PyMuPDF) **2026-12-26**:
- exida SAEL entry, "Green Hills Software LLC INTEGRITY RTOS" — lists assessor, levels ("IEC 61508, ISO 26262, EN 50716 → SIL 3, SIL 3/4, ASIL C") and the three certificate files. `https://www.exida.com/SAEL-Safety/Green-Hills-Software-INTEGRITY-RTOS`
- **exida certificate GHS 1105010 C001**, IEC 61508:2010 Pt1-3, SC3/SIL 3 capable, rev 5.0 2026-10-07 — `https://www.exida.com/2026/GHS_11-05-010_C001_V5R0_61508_Certificate_-_INTEGRITY_OS.pdf`
- **exida certificate GHS 1411049 C003**, ISO 26262:2018 Pt 2,6,7,8, **ASIL C capable**, rev 5.0 2026-10-07 — `https://www.exida.com/2026/GHS_14-11-049_C003_V5R0_26262_Certificate_-_INTEGRITY_OS.pdf`
- **exida certificate GHS 1105010 C002**, EN 50716:2023, SIL 3/4 capable, rev 5.0 2026-10-07 — `https://www.exida.com/2026/GHS_11-05-010_C002_V5R0_50716_Certificate_-_INTEGRITY_OS.pdf`
- Common Criteria portal, "Green Hills Software INTEGRITY-178B Separation Kernel" Security Target (CC v2.3, Aug 2005 conformance) — `https://www.commoncriteriaportal.org/files/epfiles/st_vid10362-st.pdf` *(located and cited by snippet at the study cut-off; full PDF not extracted)*
- NATO / UK CESG "Directory of INFOSEC Assured Products" listing INTEGRITY-178B Separation Kernel with build string — `https://www.ia.nato.int/documents/cc-directory.pdf` *(secondary PDF; snippet only)*

**Vendor (ghs.com, fetched 2026-12-26):**
- `https://www.ghs.com/corporate/index.html` — founded 1982, privately held, profitable since inception, ~30% average annual growth, "largest independent RTOS company", 2008 NSA EAL 6+ High Robustness claim.
- `https://www.ghs.com/news/20120919_escbos12_MULTI_toolchain_certified.html` — **2012-09-18**, TÜV NORD **and** exida certificates for MULTI (IEC 61508:2010, EN 50128:2011, ISO 26262:2011; SIL 4 + ASIL D tool qualification); named quotes from Gerhard Rieger (TÜV NORD Systems) and Dr. William M. Goble (exida); "About Green Hills Software" boilerplate (Santa Barbara HQ; Green Hills Software Ltd, Eastleigh UK).
- `https://www.ghs.com/products/rtos/integrity.html` — "world's most highly certified RTOS"; partition/memory-protection architecture; "INTEGRITY-178 RTOS has been certified to EAL 6+ High Robustness".
- `https://www.ghs.com/products/safety_critical/integrity_178_tump.html` — "DO-178C with CAST-32A"; "part of systems that have been certified … for over 80 airborne systems"; FACE Technical Standard edition 3.0 conformant (safety base + security profiles).
- `https://www.ghs.com/products/auto_solutions.html` — "Hundreds of millions of vehicles contain software **created with** Green Hills Platforms for Automotive"; product lines (Secure Gateway, Secure Connected Car, Automated Driving, AUTOSAR, clusters, powertrain/body, IVI).
- `https://www.ghs.com/products/industrial_safety.html` — "IEC 61508 SIL 3-certified RTOS" positioning; "**pre-certified** IEC 61508 SIL 3 RTOS kernel", "Safety manual for INTEGRITY; Safety report describing applicable certification and use"; also targets nuclear IEC 61513.
- `https://www.ghs.com/news/20250402_TI_AM26x_microcontroller_safety.html` — **2025-04-02**, "ISO 26262 ASIL D-certified µ-velOSity RTOS", TI AM263x/AM263Px/AM261x, MULTI IDE; covers IEC 61508, EN 50128/50657, ISO 26262; Dan Mender (VP Business Development) quote.

**Third-party (secondary):**
- Texas Instruments, tool page `GHS-3P-AM26-UVEL-RTOS-SDK` — "µ-velOSity RTOS … certified for automotive ISO 26262 ASIL D, industrial IEC 61508 SIL 3 and railway EN 50128 / …" `https://www.ti.com/tool/GHS-3P-AM26-UVEL-RTOS-SDK`
- Texas Instruments white paper `sprad97`, "Easing the Pain of Safety Certified System Development" — "INTEGRITY RTOS … certified according to ISO 26262 ASIL D, IEC 61508 SIL 3…" *(note: a silicon vendor restating ASIL D for INTEGRITY, which the exida certificate qualifies as ASIL C capable — a live example of claim drift)*
- NXP smarter-world blog **2026-12-17**, "Functional Safety for Trusted Physical AI" — GHS µ-velOSity "certified for IEC 61508 SIL 3 and ISO 26262 ASIL D".
- Control Engineering, **2008-11-26** — "GHS has EAL6+ operating system security certification, launches Integrity Global Security" (independent confirmation of the 2008 event). `https://www.controleng.com/ghs-has-eal6-operating-system-security-certification-launches-integrity-global-security/`
- Toradex, "Green Hills — Safe, Secure RTOS for Critical Systems" — reseller claim "Certifications include ISO 26262 ASIL D and ISO/SAE 21434 cybersecurity" *(use as an example of claim inflation, not as evidence)*.
- Tracxn / PitchBook company profiles (secondary, low value) — founders Dan O'Dowd, Jean Dickinson, Carl Rosenberg; 1982.

## Machine-readable summary
```yaml
id: D02
record: SW-L04-008
artifact: "INTEGRITY RTOS (20.1.4 / 19.1.6) + INTEGRITY-178 tuMP + u-velOSity + MULTI IDE and optimizing compilers (Green Hills Software)"
owner: "Green Hills Software, Inc. - founded 1982, privately held, profitable since inception (ghs.com/corporate, fetched 2026-12-26); NEVER acquired by BAE Systems - census L04-003 ownership field is false"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "exida - certificate GHS 1105010 C001, IEC 61508:2010 Parts 1-3, Systematic Capability SC 3 (SIL 3 capable), INTEGRITY RTOS, revision 5.0 dated 2026-10-07, surveillance audit due 2029-09-01 (certificate PDF fetched 2026-12-26)"
  - "exida - certificate GHS 1411049 C003, ISO 26262:2018 Parts 2/6/7/8, ASIL C CAPABLE (not ASIL D), INTEGRITY RTOS 20.1.4, rev 5.0 dated 2026-10-07, assessment report GHS 14-11-049 R001 V5R0, mandatory Safety Manual V20.1 Rev A (PDF fetched 2026-12-26)"
  - "exida - certificate GHS 1105010 C002, EN 50716:2023, SIL 3/4 capable, rev 5.0 dated 2026-10-07 (PDF fetched 2026-12-26)"
  - "TUV NORD + exida - MULTI toolchain certified for IEC 61508:2010 / EN 50128:2011 / ISO 26262:2011 tool qualification at SIL 4 and ASIL D, vendor release dated 2012-09-18 (certificate numbers not quoted in the release)"
  - "NIAP (NSA/NIST) - INTEGRITY-178B Common Criteria EAL 6+ High Robustness / SKPP, 2008; Security Target st_vid10362 on the CC portal; certificate ID not captured at the study cut-off"
  - "DO-178B/C DAL A - vendor states INTEGRITY-178 is 'part of systems that have been certified' (80+ airborne systems); no standalone RTOS certificate exists, none found"
  - "u-velOSity ISO 26262 ASIL D - vendor claims it (2025-04-02 release, echoed by TI and NXP), no public certificate reference found"
licence_model: "proprietary; per-project platform licence (RTOS + MULTI + certified compilers + probe + industry middleware + safety manual/report), binary with source available under licence, free evaluation licence for u-velOSity on Cortex-M; no public pricing; private company with no disclosed revenue"
revenue_basis: "none public - privately held; register must carry no revenue value (census null/unverified is correct). Vendor-claimed ~30% average annual revenue growth since 1982 is self-reported and unauditable"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Does any Green Hills product hold an ISO 26262:2018 ASIL D certificate, or is the vendor's ASIL D statement only about tool qualification (2011 edition) and u-velOSity?"
  - "NIAP certificate number, evaluation facility and validity dates for the 2008 INTEGRITY-178B EAL 6+ evaluation"
  - "Has the MULTI/certified-compiler evidence been re-qualified against ISO 26262:2018, IEC 61508:2010 Ed.2 and EN 50128:2011+AMD1/2 - or is the 2012 evidence still being marketed as current?"
  - "Named automotive series-production programme running INTEGRITY or u-velOSity: none found; the 'hundreds of millions of vehicles' claim refers to software 'created with' the platform"
  - "Current management, headcount and whether Dan O'Dowd remains CEO (management_team page not fetched)"
```
