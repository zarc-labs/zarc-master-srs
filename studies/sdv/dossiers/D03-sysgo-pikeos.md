# SYSGO PikeOS (RTOS + Type-1 separation-kernel hypervisor) and ELinOS — SYSGO GmbH

**Layer** L04 · **Census records** SW-L04-006 (primary), SW-L04-007 (ELinOS), SW-L04-047 (Certification Kits); entity L04-002 · **As of** 2026-12-26

**Confidence** **A on the security certification** (a live national-scheme certificate record was read directly from the BSI register, with certificate ID, assurance components, TOE build strings and validity dates — the best-certification evidence found in pass 2 so far). **B on the safety certifications** (vendor page names the assessor and the standard set, but no certificate or report number is published). **B on adoption** (strong named non-automotive evidence, anonymous automotive evidence).

---

## 1. What it actually is

PikeOS is a **separation-kernel-based Type-1 hypervisor that is also the RTOS** — the same single kernel simultaneously provides (a) hard partitioning of multiple guest OSes and (b) a certified real-time execution environment for native partitions. Vendor wording, verbatim: *"PikeOS is a separation kernel-based Type 1 Hypervisor. It runs directly on your hardware, creating hardware-based partitions that keep … applications from one another. This ensures that a failure in a non-critical partition (like a Linux-based HMI) can never compromise a Safety-critical control loop (like an ASIL D braking system)."*

That single-kernel design is the whole commercial thesis and the main difference from the other three vendors in this layer:

| Vendor | How mixed criticality is built |
|---|---|
| **SYSGO PikeOS** | **one kernel** does partitioning + scheduling + services; guests are partitions of the certified kernel |
| QNX (D01) | microkernel + user-mode resource managers; separation by process/protected domain, hypervisor as a *separate* product |
| Green Hills (D02) | microkernel with static guaranteed-allocatable partitions; separate -178 airborne grade |
| Wind River (D04) | VxWorks Cert + **Helix** hypervisor as separate artefacts |

Product/artefact inventory as the company sells it (from the site navigation and product pages read 2026-12-26, which is itself a map of the licensing catalogue):

- **PikeOS RTOS & Hypervisor** (this dossier's record SW-L04-006)
- **PikeOS for MPU** — the lighter grade for memory-protection-unit cores; vendor: *"…but the use of Linux would still be too risky. It is often used for Automotive projects where ISO 26262 compliance is necessary"*
- **ELinOS** — SYSGO's embedded Linux distribution, standalone **or as a PikeOS guest** (record SW-L04-007)
- **CODEO** — the development environment (configuration, build, QEMU-based emulation)
- **Certification Kits** and **Safety & Security CertKits** — separately sold evidence packages (record SW-L04-047). This is *the* commercial object a safety programme buys, and the BSI certificate treats it as part of the evaluated product (§5).
- **Bundles**, **Secure Automotive Connectivity Platform**, **SuzECK** edge-computing platform
- Add-ons named on the PikeOS page: certified network stacks (**TCP/IP, UDP, AFDX, ARINC 664**), certified IP networking (**CIP**), **Certifiable File System (CFS)**, **Certifiable Math Library (CML)**, **wolfSSL** + **CycurHSM** crypto/HSM integration, intrusion detection and firewalls for guest partitions, GPU sharing/virtualised GUI, **Embedded Rust** support, MATLAB/Simulink alliance, RISC-V.
- Corporate trust page names **ISO 9001 & ISO/IEC 27001** (company process certificates), a **CVD policy**, a vulnerability-reporting channel, and **"Signature Certificates"** as a product service.

Technical character, from the vendor page: preemptive real-time scheduling, SMP **and** AMP multicore support, **cache coloring** and fine-grained locking (the mechanisms behind a defensible multicore interference argument), inter-core communication, **property-based runtime configuration**, hardware virtualisation, a device-driver framework, system-wide debugging and hardware-trace support, C/C++/Ada/**Rust**, and *"support all major hardware debuggers … help you achieve full **MC/DC** code coverage"*.

## 2. Version and release reality

| Item | State | Basis |
|---|---|---|
| **Certified release** | **PikeOS 5.1.3** — the only version string on the PikeOS product page and the safety-certification page (both fetched 2026-12-26) | vendor pages + BSI register |
| Evaluated builds | **"Pike OS 5.1.3 base product" build S6510** (Linux and Windows development host) **with "Pike OS 5.1.3 Certification Kit" build S6510** | BSI-DSZ-CC-1146-2022 register entry, read 2026-12-26 |
| Census claim to correct | SW-L04-006 `version` says *"6.x is the current marketing generation"* — **no 6.x string appears anywhere on the PikeOS product page read today.** Either the claim came from a different page (news/blog) or it is wrong; the marketed-and-certified release is 5.1.3 | this pass (negative evidence, stated explicitly) |
| Architecture support as marketed | "PikeOS is available for **x86, ARM v7 v8, SPARC/LEON v8, PowerPC and RISC-V**" (PikeOS page); automotive page narrows to "**Arm v8 or Cortex R, M / Intel: x86 / RISC-V**" | vendor pages |
| Architecture scope of the **certificate** | **x86 64-bit, ARMv8, PowerPC only** | BSI register TOE description — see §5, this is the single most useful diligence fact in the record |
| Update mechanism | "Life Cycle Updates … SYSGO customer portal, where the latest updates of target binaries, new Board Support Packages, and add-ons are available" | vendor page |
| ELinOS version | **not stated** on the ELinOS page read; census SW-L04-007 `version` "release number not stated" still holds | this pass |

The pattern to record for the register: **with SYSGO, the version number you must care about is the one inside the certificate, not the one in the marketing headline** — and the certificate is time-limited (§5: valid to 2027-09-19), which makes PikeOS the only L04 artefact with a *publicly dated expiry* on its security evidence.

## 3. Interfaces a developer touches

| Surface | Notes | Character |
|---|---|---|
| **PikeOS native API** | Vendor: *"primarily designed to build para-virtualized guest operating systems … a small but complete set of low-level system calls … optimized for performance, robustness, Safety and Security"* | Proprietary; the API you touch when writing a partition or a guest OS |
| **Property-based runtime configuration** | The system is assembled declaratively (partitions, scheduling, memory, IPC, devices) rather than in code — the configuration **is** the deployment artefact | **This is the primary lock-in vector** (see §9): the certified object is a configuration, so re-configuring can leave the evidence scope |
| **ARINC 653 / APEX** | *"built upon the PikeOS native API and provides a complete and fully functional APEX API target for Avionics systems, in particular … IMA"* | Standards-based, but only inside avionics-land |
| **POSIX PSE52 subset** | Vendor: *"The POSIX API is the backbone of the AUTOSAR adaptive solution"*; also "often used for Automotive projects where ISO 26262 compliance is necessary" (PikeOS for MPU context) | Best portability story in the certified-RTOS group |
| **C/C++, Ada, Rust** | Rust is productised ("Embedded Rust" technology page; *"eliminates entire classes of memory-related vulnerabilities at compile-time"*) | Unusual breadth vs QNX/VxWorks |
| **Guest OSes** | *"Linux, Android, ELinOS, Windows, POSIX, Ada, ARINC 653, PikeOS Native, and many more"*; unmodified Windows via Intel hardware virtualisation | Guest-level portability is the mitigant to kernel lock-in |
| **ELinOS** | Standard Linux/POSIX userland; *"provides seamless integration with PikeOS virtual machines and direct use of enhanced PikeOS features"*; **virtio**-based guest integration (census SW-L04-007); CODEO for ELinOS; "Migrating from Yocto to ELinOS" page (a competitor-substitution funnel) | Ordinary embedded-Linux portability |
| **CODEO IDE** | Configuration/build/debug environment, **QEMU-based HW emulator** on the PikeOS page; supports major hardware debuggers | Tool coupling, softer than Wind River VSB/VIP or GHS MULTI (there is a standards-C/Ada/Rust path underneath) |
| Certified add-ons | CFS filesystem, CML math library, AFDX/ARINC 664 + CIP networking, CycurHSM/wolfSSL | Each is an additional evidence-bearing SKU (and invoice line) |

## 4. Standards and conformance — and what each claim actually attaches to

The single line the vendor uses for the safety story is a *five-standard string*, and it is worth reading literally:

> *"**PikeOS 5.1.3** Safety Certification — **DO-178C DAL A, ECSS Cat. A, EN 50716 SIL 4, ISO 26262-6 ASIL D, IEC 61508 SIL 3**. PikeOS 5.1.3 is **pre-certified by TÜV SÜD**. (higher certification levels on several architectures are available on request)"*
> — sysgo.com/pikeos and sysgo.com/safety-certification, both fetched 2026-12-26

| Standard / claim | Grade claimed | Type of artefact | Public certificate reference? |
|---|---|---|---|
| **Common Criteria EAL 5+** | "PikeOS Separation Kernel v5.1.3 … Evaluation Assurance Level 5+ (EAL 5+) … pre-certified by the German Federal Office for Information Security (BSI)" | **kernel TOE + Certification Kit build S6510**, on **x86-64 / ARMv8 / PowerPC** | **YES — BSI-DSZ-CC-1146-2022** (§5). Note the vendor says "pre-certified" where the national scheme actually issued a certificate: SYSGO *under*-claims here, the opposite of the QNX pattern (D01 §5) |
| **ISO 26262-6 ASIL D** | kernel software at Part 6 (software level) | the same kernel build + kit | **Vendor claim; no public certificate reference found** (no report number, no date, no certificate ID on the pages read) |
| **IEC 61508 SIL 3** | kernel | same | Vendor claim; no public certificate reference found |
| **EN 50716 SIL 4** | kernel for railway | same | Vendor claim; no public certificate reference found. (EN **50716**:2023 is the OS-specific railway standard — the *same* standard exida certified Green Hills against at "SIL 3/4 capable"; so "SIL 4" flat is a vendor phrasing, not an assessor's. The census record's own caveat about EN 50716 vs EN 50129 is half right: 50716 *is* the current OS standard, but SYSGO's string mixes it with EN 50128 in other places) |
| **DO-178C DAL A** | vendor is explicit elsewhere: *"The **ARINC 653 guest operating system can be certified** according to DO-178C DAL A"* | the APEX guest layer + kernel evidence, **used by a customer programme** | **No standalone DAL A certificate exists for a COTS kernel**; programme-level only. Vendor claim, no public certificate reference found |
| **ECSS Cat. A (space)** | space-grade evidence | kernel + kit | Unique among the four L04 vendors; vendor claim, no public reference found |
| **IEC 62304** (medical) | listed on the safety-certification page's industry table | kernel | Vendor claim; no reference found |
| **ISO/SAE 21434 / EU CRA** | positioned, not certified | process | **No certificate exists for either** — CRA conformity is a self-declaration regime; treat as "the vendor has a CRA programme" |
| **AUTOSAR Adaptive** | positioned as host/RTE substrate via POSIX | guest/integration layer, **not** certified | Conformance claim only; SYSGO is not an AUTOSAR BSW supplier in the Classic sense |
| **ISO 9001, ISO/IEC 27001** | company-level process certificates | SYSGO the organisation | Named on the site; certificate numbers not published on the pages read |

**Vocabulary note for the register:** SYSGO's language is *consistent* — "pre-certified" for TÜV SÜD/BSI artefacts, "certifiable"/"can be certified" for what the customer achieves. That is more honest than QNX's three-way "certified/pre-certified/assessed" spread (D01 §5) and more precise than Green Hills' "world's most highly certified RTOS" (D02 §5).

## 5. Certification and safety posture — the certificate hunt (what each artefact covers)

**The security certificate is fully public and was read at source.** BSI register entry fetched 2026-12-26 (`https://www.bsi.bund.de/SharedDocs/Zertifikate_CC/CC/Betriebssysteme/1146.html`), certification report V1.0 (29 pages) fetched and text-extracted from atsec's mirror (`https://atsec.com/webfiles/Common_Criteria_Certificates/2022_Certificates/2022-09-20_PikeOS_Separation_Kernel_Version_5.1.3/1146a_pdf.pdf`):

| Field | Value |
|---|---|
| Certificate ID | **BSI-DSZ-CC-1146-2022** |
| Product | **PikeOS Separation Kernel, Version 5.1.3** |
| Applicant | **SYSGO GmbH, Am Pfaffenstein 8, 55270 Klein-Winternheim, Germany** |
| Evaluation facility | **atsec information security GmbH** |
| Assurance | **EAL 5 augmented by ADV_IMP.2, ALC_CMC.5, ALC_DVS.2, ALC_FLR.3, AVA_VAN.5** (i.e. "EAL 5+") |
| Conformance | CC Part 2 and Part 3 conformant; **PP Conformance: None** (product-specific Security Target) |
| Methodology | CEM v3.1 + scheme interpretations; CC v3.1 (= ISO/IEC 15408 / 18045) |
| Certification date | **2022-09-20** |
| **Valid until** | **2027-09-19** |
| TOE (exact) | **"Pike OS 5.1.3 base product" build S6510** for **Linux and Windows** development host, **with "Pike OS 5.1.3 Certification Kit" build S6510** |
| TOE platforms | **x86 64-bit, ARMv8, or Power PC** |
| Scheme caveat, verbatim | *"This certificate applies only to the specific version and release of the product **in its evaluated configuration** and in conjunction with the complete Certification Report and Notification."* |

**Answering the split question directly:**

1. **What the BSI certificate covers** = the **separation kernel *plus* its Certification Kit**, at one build (S6510), on three architectures, evaluated as a *security* TOE (separation policy, SFRs from the ST). It is **not** a functional-safety certificate, and it says nothing about network stacks, filesystems, guests, tools or other architectures.
2. **The Certification Kit is not merely documentation — it is inside the evaluated product.** The TOE name explicitly includes it. That is the clearest available proof of the kit-as-product business model (§7) and it has a hard consequence: *a kit for a version other than 5.1.3/S6510 is not covered*, and a PikeOS configuration outside the evaluated configuration is outside the certificate.
3. **The TÜV SÜD safety artefacts cover the kernel + kit for safety** (DO-178C DAL A / EN 50716 SIL 4 / ISO 26262-**6** ASIL D / IEC 61508 SIL 3 / ECSS Cat. A) — one kernel, five standards, five different target industries, and *none* of them published as a citable certificate number on the pages read. **Vendor claims TÜV SÜD pre-certification of PikeOS 5.1.3 to ISO 26262-6 ASIL D / IEC 61508 SIL 3 / EN 50716 SIL 4 / DO-178C DAL A / ECSS Cat. A — no public certificate or report reference found.**
4. **Guest operating systems are outside the evidence** except by freedom-from-interference reasoning: *"PikeOS ensures that Linux has no impact on the certification of higher-criticality APIs"* (PikeOS page, about ELinOS guests). ELinOS itself carries **no ASIL/SIL claim** — census SW-L04-007 `certification` says exactly this and it checks out.
5. **The ARINC 653 / DAL A path is a *customer* certification** using PikeOS evidence ("the ARINC 653 guest OS *can be* certified according to DO-178C DAL A"), i.e. an evidence-reuse claim, not a certificate held by SYSGO.
6. **The EAL 3+ vs EAL 5+ contradiction in the census is resolved**: the earlier trade-press EAL 3+ report describes a **different, older evaluation — PikeOS Separation Kernel 4.2.2, build s5400, x86-64/ARMv7, dated 2019-01-30** (embedded.com headline and snippet; that page **timed out** on fetch and the embeddedcomputing.com variant returned **HTTP 403**, so treat as secondary/snippet-only). The **current** certificate is **EAL 5+ for 5.1.3, 2022, valid to 2027-09-19**. Census SW-L04-006 asked for exactly this read: *"current level must be read from the BSI certificate record"* — done; **EAL 5+ is correct for 5.1.3**. The older certificate's BSI number was **not** verified (likely BSI-DSZ-CC-09xx-2019; not confirmed at the study cut-off).

**FMEDA / hardware metrics:** none published; as with D01/D02, an RTOS certificate carries no failure-rate data — the customer's device FMEDA stays with the customer.

## 6. Hardware and OS reach

- **Kernel platforms as marketed:** x86 (32/64), Arm v7/v8 including Cortex-R and Cortex-M (via PikeOS for MPU), SPARC/**LEON**, PowerPC, **RISC-V**.
- **Certified platform scope is much narrower** (x86-64, ARMv8, PowerPC for the CC certificate; TÜV SÜD scope by architecture is *"available upon request"*). → **Practical consequence:** a program choosing a modern automotive SoC (Cortex-A78AE/A720AE class, TriCore, RH850) cannot verify from public information whether its target already has certified evidence or will fund the campaign. This is the same "certified-BSP scarcity" cost risk found for Wind River (D04 §6) and QNX (D01 §6), and unlike Wind River, SYSGO publishes **no** public Cert-Edition target list — although it does publish **"PikeOS BSP List"**, **"PikeOS for MPU BSP List"** and **"ELinOS BSP List"** pages, which are the closest public proxy.
- **Board/partner evidence found:** Kontron **VX3060** (VxWorks-compatible? — no: SYSGO/Kontron partnership for PikeOS support, announced 2026-09-07, census L04-002), NXP listed as technology partner, Intel-linked platforms and **PolarFire SoC RISC-V** bring-up in SYSGO 2025-2026 material (census SW-L04-047 `adopters`).
- **Guest breadth is the differentiator vs D02/D04:** Linux, Android, ELinOS, Windows (unmodified, via Intel VT), POSIX/AUTOSAR Adaptive, Ada, ARINC 653, native.
- **ITAR-free positioning, verbatim:** *"As a European solution, PikeOS is entirely free from U.S. ITAR restrictions, ensuring a smooth and predictable [global deployment]"* and *"ITAR-free — As European company, our products have no export restrictions enabling unrestricted global deployment."* For a market-intelligence register this is a **real competitive axis against Green Hills and Wind River** (both US/ITAR-gravity, D02 §8) and matters specifically for Chinese and other non-US SDV programmes.
- Other stated reach: *"Extreme flexibility provides independence from suppliers in the choice of hardware architectures"*, *"hardware-agnostic approach protects your investment against component obsolescence"*, **Kubernetes-based cloud-native edge orchestration** on top of PikeOS, and industry verticals including **Advanced Air Mobility / eVTOL** and **Robotics & Humanoids**.

## 7. Licensing and the certification-kit commercial model

**SYSGO is the clearest case in the study of evidence-as-SKU.** Observable structure:

- **Certification Kits are a named product line** in the navigation, with **separate download funnels per standard**: the automotive page offers **"Automotive Brochure Download / Security CertKit Download / ISO 26262 CertKit Download"** — i.e. the *kit itself is the lead-generation asset*, and a security kit and a safety kit are different documents at different prices.
- **Kit licensing is per project/product line** and the certification evidence is bound to an exact version+BSP (census SW-L04-047: *"Certification kits licensed per project/product line"*; *"The certification kit binds the customer to that exact PikeOS version and BSP"*).
- **Architecture-level upsell is explicit:** *"Higher certification levels on additional architectures are available on request"* / *"Higher Safety certification levels on additional architectures are available upon request."* Translation: **each new SoC family is a paid certification campaign**, and the vendor keeps the certificate asset.
- **The kit is not optional decoration; it is inside the TOE** (§5 fact 2). A customer cannot buy "PikeOS without the kit" and still have the BSI evidence.
- **Services sit on top:** "Request our Certification Services", "Project Consulting", "Safety Certification", "Security Certification", "Training Programs", plus a support tier model on the ELinOS page ("We provide two types of product support: The Standard…" — truncated at the study cut-off). SYSGO's own site says *"SYSGO services carry much of the integration work"* is how the ecosystem behaves (census SW-L04-006 `ecosystem`).
- **Source code:** *"proprietary; source availability for safety projects"* (census SW-L04-006 `license`) and *"binary + source on request"* — a genuine differentiator against Wind River/GHS practice in automotive, and a mitigant to lock-in.
- **Free tier exists at the Linux edge:** **"Free ELinOS Test Version"** is a product-menu entry; ELinOS lock-in is *"Low — support contract rather than API"* (census SW-L04-007), and the ELinOS page runs an explicit **Yocto-migration funnel**, i.e. SYSGO monetises maintenance/CVE work over open source rather than the kernel.
- **Company facts:** **SYSGO GmbH, Am Pfaffenstein 8, 55270 Klein-Winternheim, Germany**, tel +49 6136 99480 (site footer and BSI applicant, both 2026-12-26). Privately held German company; **no revenue figure is public** (census L04-002 `revenue` null/"unverified" is correct — do not fill it). Corporate quality certificates ISO 9001 + ISO/IEC 27001.
- **A legal-form conflict:** the census record name is **"SYSGO AG"**; every source read at the study cut-off says **SYSGO GmbH** (BSI certificate 2022 and the current site footer). Either a conversion happened or the record name is wrong — see §12.

## 8. Adoption evidence

| Domain | Evidence | Grade |
|---|---|---|
| **Avionics / defence / space** | Industry pages for Avionics, Defense, **Space Mission**, Advanced Air Mobility/eVTOL; **AFDX + ARINC 664 certified stacks**, ARINC 653 APEX, **ECSS Cat. A**, DO-178C DAL A kits; BSI security certificate for the kernel | **in-production** (strongest, and externally corroborated by the CC certificate + atsec) |
| **Railway** | EN 50716 SIL 4 in the pre-certification string; dedicated "Railway & Transport" industry page; SPARC/LEON support (rad-hard/transport controllers) | **in-production** (evidence-grade: vendor standard string, no certificate number) |
| **Industrial automation / medical** | IEC 61508 / IEC 62304 industry mappings; "Cortex R, M" support | **in-production** (vendor) |
| **Automotive** | Dedicated automotive page framing PikeOS+ELinOS for **SDV, ADAS, DMS, OTA, V2X**; *"certifiable up to ISO 26262 ASIL D"*; *"embedded Automotive software also benefits from the very strict Safety pre-certification of our technology according to the DO-178 Avionics standard"*; an **anonymous** customer quote ("PikeOS, certifiable according to … ISO 26262, is the ideal solution for us. Using the Hypervisor allows us to be very flexible…"); AUTOSAR Adaptive positioning | **announced** at platform level; **no OEM-named series-production deployment found at the study cut-off** → *SYSGO claims automotive use, no public OEM-named production reference found* |
| Named partners/modules | Kontron VX3060 support (2026-09-07), NXP technology partner, PolarFire SoC/RISC-V bring-up, Intel-linked platforms | **design-win** (module-vendor level, not vehicle programme level) |
| Tooling ecosystem | "support all major hardware debuggers", QEMU-based emulator, CODEO, Embedded Rust, MATLAB/Simulink | supports integration, not adoption per se |

**Who ships PikeOS in a vehicle vs avionics/industrial — the question, answered:** the public evidence supports **avionics, space, rail, defence and industrial as production domains, and automotive as a marketed-but-unproven-in-public domain**. SYSGO's automotive play is architectural (consolidate Linux/Android HMI + AUTOSAR Adaptive + safety partitions on one SoC, reuse the DO-178-grade evidence "for free") rather than programme-proven. Its realistic automotive wedge against QNX is: **European OEMs/Tier-1s wanting an ITAR-free, source-available, single-kernel mixed-criticality substrate, plus the eVTOL/robotics adjacency where DO-178-grade evidence is actually required.** The weakness against QNX is middleware depth — SYSGO sells "OS + kit", QNX sells "OS + safety manual + hypervisor + Cabin + Alloy Kore with Vector" (D01 §8).

## 9. Lock-in mechanics

1. **Version- and configuration-bound evidence (highest).** The BSI certificate applies *"only to the specific version and release of the product in its evaluated configuration"* and its TOE includes the **Certification Kit build S6510**. Moving kernel version, BSP, or partition configuration can fall outside both the CC and the TÜV SÜD artefacts → re-derivation cost, and the register's own SW-L04-047 note says the same.
2. **Kit-per-architecture / kit-per-standard pricing.** New SoC = new campaign ("available upon request"); a security CertKit and an ISO 26262 CertKit are separate downloadable/commercial objects. A programme spanning x86 → Armv8 → RISC-V pays multiple times for the same brand of evidence.
3. **Property-based runtime configuration + CODEO.** The partition/scheduling/device configuration is a SYSGO-specific deployment artefact; the certified configuration baseline lives in CODEO/the portal, so the *integration* knowledge is vendor-shaped even when the source code is portable.
4. **Customer portal for life-cycle updates.** Target binaries, new BSPs and add-ons are distributed through the SYSGO customer portal → the update stream is the retention mechanism (and a real continuity risk if the company changes hands).
5. **Native API + ARINC 653 layer.** *"Native API and ARINC 653 layer do not transfer to another kernel"* (census SW-L04-006 `lock_in`) — confirmed by the vendor's own description of the native API as the substrate for para-virtualised guests.
6. **Certified add-on SKUs** (CFS, CML, CIP/AFDX stacks, CycurHSM) each carry evidence, deepening the dependency graph.
7. **Mitigants (real, and better than D02/D04):** guest OSes survive SoC generations (*"Architecture-agnostic by design; guests survive SoC generations"*, census `portability`); POSIX/AUTOSAR Adaptive/Ada/Rust paths exist; **source available** for safety projects; "supports all major hardware debuggers" (no proprietary probe, unlike Green Hills' Probe V4); ELinOS lock-in is low.

**Grade: high** — driven by evaluated-configuration binding and per-architecture kits rather than by API obscurity.

## 10. Integration risk and known failure modes

- **Certificate expiry is a scheduled event, not a hypothetical.** BSI-DSZ-CC-1146-2022 is **valid until 2027-09-19**. A programme with a 2028+ SOP must ask what replaces it (re-evaluation of a newer kernel version, or a different scheme). No other L04 vendor has a *publicly dated* expiry to check — this is a concrete, monitorable diligence trigger.
- **TOE platform gap.** The certificate covers x86-64/ARMv8/PowerPC; marketing covers ARMv7, SPARC/LEON, RISC-V. **Do not assume RISC-V or LEON inherits the CC evidence.**
- **Version gap.** Public evidence is for **5.1.3**; if the sales channel pushes a newer generation, the evidence chain must be re-established (ask for the certificate for the actual release).
- **"Pre-certified" ≠ certified, and ≠ your item is certified.** TÜV SÜD pre-certification of the kernel plus its kit covers systematic design/process; the customer still owns assumptions of use from the safety manual, the FMEDA on their silicon, timing/interference measurement, and the item-level safety case. SYSGO's own wording — *"your team can bypass months of low-level testing and documentation"* — is the value and also the trap.
- **Middleware thinness in automotive.** No AUTOSAR Classic BSW franchise, no cockpit middleware (contrast QNX Cabin, D01 §1), no CAN/SOME-IP diagnostics stack named; a vehicle programme still buys a stack from Vector/ETAS/Elektrobit or builds it.
- **Single-kernel risk concentration.** One kernel carries both the security and safety argument: a defect in the shared kernel is simultaneously a security and a safety problem (the counter-argument to the "cleanest architecture" pitch). No public defect/advisory history was inspected beyond the existence of a CVD policy and "Report a Vulnerability" channel — worth a later pass on the advisories.
- **Company scale and continuity.** Privately held, private financials, no public revenue or headcount (census `headcount: null`, correct); a small European vendor whose evidence portfolio is fixed — census SW-L11-010 makes the same point about GHS, and it applies doubly here given how many standards SYSGO maintains.
- **Services dependence.** *"Small qualified community; SYSGO services carry much of the integration work"* (census) — plan for vendor consulting in the budget, and price it early.
- **Positive risks to note:** ITAR-free (usable where US vendors are constrained), EU CRA posture and ISO 27001 support a European sovereignty argument, source availability supports long program support horizons.

## 11. Alternatives and the actual trade

| Alternative | Where it beats PikeOS | Where PikeOS beats it |
|---|---|---|
| **QNX OS for Safety** (D01) | Automotive install base and field reputation, cockpit middleware, POSIX/messaging depth, royalty model tuned to vehicle volumes | **A real, public, dated certificate** (BSI-DSZ-CC-1146-2022 vs no QNX certificate reference at all); single-kernel hypervisor+RTOS; wider standards set (DO-178/ECSS/EN 50716/26262/61508 in one string); source availability; ITAR-free |
| **Green Hills INTEGRITY** (D02) | 80+ certified airborne systems, EAL 6+/SKPP security depth (deeper than EAL 5+), certified toolchain, Ada/DO-178 pedigree | Broader *published* safety-standard set for one kernel; **automotive-certifiable ASIL D claim** (GHS's own INTEGRITY certificate is ASIL C capable); European/ITAR-free supply; guest-OS breadth (Android/Windows/Linux) |
| **Wind River VxWorks Cert / Helix** (D04) | Public TÜV SÜD certificate (report WA83446C) plus DO-178 lineage, Studio/Simics toolchain, larger automotive BSP catalogue, Zephyr/Linux portfolio | One-kernel mixed-criticality instead of OS+hypervisor stitching; rail/space evidence; property-based config; lower toolchain monoculture |
| **OpenSynergy COQOS** | Hypervisor + virtualisation IP breadth (COQOOS/AUTOSAR) for cockpit consolidation | Kernel-level certification evidence |
| **seL4 / Zephyr + kits** (D12/D33) | No royalties, machine-checked proofs (seL4), community scale | Delivered assessor-facing evidence at SIL4/DAL A/ASIL D today |

**The trade in one line:** PikeOS buys the **widest public multi-standard evidence base from a single kernel and the only citable national-scheme security certificate in this layer**, in exchange for kit-per-version/per-architecture licensing, a services-heavy integration model, and an automotive middleware gap.

## 12. Open questions / census conflicts

**Conflicts against pass 1 records (reported here; no register edit made):**

1. **L04-002 name/ownership detail: "SYSGO AG … Independent family-held German company, Obertshausen" → legal form and city both conflict with sources read at the study cut-off.** BSI-DSZ-CC-1146-2022 applicant: **"SYSGO GmbH, Am Pfaffenstein 8, 55270 Klein-Winternheim"**; current site footer: **"SYSGO GMBH, Am Pfaffenstein 8, 55270 Klein-Winternheim, Germany"**. Recommend correcting the entity name to SYSGO GmbH and the HQ to Klein-Winternheim (near Mainz) — *unless* a second legal entity exists in Obertshausen, which was not found at the study cut-off. (Independent/family-held status was not contradicted; no funding or M&A record was found either way.)
2. **SW-L04-006 `version`: "6.x is the current marketing generation" → unsupported by the product page read 2026-12-26**, whose only version strings are 5.1.3 (safety, security, kit). Either cite the specific 6.x page or drop the claim; as written the record implies a version that no public page the study read names.
3. **SW-L04-006 `certification` open question ("EAL 5+ vs an earlier EAL 3+ report … current level must be read from the BSI certificate record") → now answered: EAL 5+ (augmented: ADV_IMP.2, ALC_CMC.5, ALC_DVS.2, ALC_FLR.3, AVA_VAN.5), certificate BSI-DSZ-CC-1146-2022, dated 2022-09-20, valid to 2027-09-19, TOE = base product + Certification Kit build S6510 on x86-64/ARMv8/PowerPC.** The EAL 3+ report is a different, older evaluation (4.2.2 / build s5400 / 2019) — **labelled secondary, page fetch failed (timeout/403)**.
4. **SW-L04-006 `standards` "DO-178C DAL A via ARINC 653 guest" → sharpen.** The vendor states the ARINC 653 guest OS *"can be certified"* to DAL A using PikeOS artefacts; there is no DAL A certificate held by SYSGO. Same treatment as D02 §4 (DO-178) and D04 §5: evidence package, not certificate.
5. **SW-L04-006 `standards` "EN 50128 SIL 4" vs SW-L04-047 "EN 50716 SIL 4" → the page today reads "EN 50716 SIL 4"** (and the industry table maps Railway & Transportation → **EN 50716**). SW-L04-047's caveat that "EN 50716 SIL 4" might be a typo is **wrong**: EN 50716:2023 is exactly the railway *operating-system* standard (it is the standard exida certified Green Hills against on 2026-10-07). Recommend keeping 50716 and dropping the typo note.
6. **SW-L04-006 `adoption`/`integration_risk` → supported**; add the negative finding: **no OEM-named production vehicle found** at the study cut-off, so automotive should be graded **announced** even though the census record's overall grade reads "shipping".
7. **SW-L04-047 `certs[0].claim` transcription: "TUVT SUED"** → the page says **TÜV SÜD**; and the page's own qualifier is *"higher certification levels on several architectures are available on request"*, which is a commercial clause worth keeping in the register because it is the lock-in mechanism (§9.2).
8. **SW-L04-047 `lock_in`** — confirmed and extended: the CC certificate's TOE *includes* the Certification Kit build, so kit/version binding is not a policy choice by the buyer, it is the structure of the certificate.
9. **SW-L04-007 `certification`** ("No ASIL claim for ELinOS itself; vendor states Linux partitions do not affect certification of higher-criticality APIs") → **verbatim-confirmed** against the PikeOS product page. Also add: ELinOS is sold with a **free test version** and a **Yocto-migration funnel**, which is a distinct go-to-market signal the census misses.
10. **Missing from the record:** the **ITAR-free / European-sovereignty positioning** and the **certified add-on families (AFDX/ARINC 664, CIP, CFS, CML, CycurHSM, wolfSSL, Rust)** are not in SW-L04-006's fields but are core to why a programme picks PikeOS. Recommend adding them; also the **Kubernetes edge orchestration** claim if the register tracks SOAFEE-style cloud-edge patterns.
11. **The BSI certificate is a *security* certificate** — a future agent must not read BSI-DSZ-CC-1146-2022 as evidence for the ASIL D/SIL 4 claims. The safety side remains "no public certificate reference found".

**Open questions:**

- **TÜV SÜD artefacts**: certificate/report numbers, dates and covered versions for ISO 26262-6 ASIL D, IEC 61508 SIL 3, EN 50716 SIL 4, DO-178C DAL A, ECSS Cat. A. Not published on the pages read; ask under NDA.
- **Which PikeOS version holds current TÜV SÜD evidence**, given the public string is 5.1.3 and marketing may push a newer generation.
- **ELinOS release version, LTS windows and CVE/maintenance terms** (the page describes two support tiers; the text was truncated at the study cut-off).
- **Public SYSGO vulnerability advisories / CVD history** for PikeOS — identified as a page area ("Security Issues", "CVD Policy") but not enumerated here.
- **BSP catalogue**: the "PikeOS BSP List" page exists but was not opened; it is the cheapest way to answer "does the programme's SoC already have certified evidence".

## Sources

**Primary — national certification scheme (fetched and read 2026-12-26):**
- **BSI (Bundesamt für Sicherheit in der Informationstechnik), German CC scheme register entry BSI-DSZ-CC-1146-2022** — applicant SYSGO GmbH (Klein-Winternheim), evaluation facility atsec information security GmbH, assurance *EAL5, AVA_VAN.5, ALC_FLR.3, ALC_DVS.2, ALC_CMC.5, ADV_IMP.2*, certification date 20.09.2022, valid until 19.09.2027, TOE = "Pike OS 5.1.3 base product build S6510 for Linux and Windows development host with Pike OS 5.1.3 Certification Kit build S6510", platforms x86 64-bit / ARMv8 / Power PC. `https://www.bsi.bund.de/SharedDocs/Zertifikate_CC/CC/Betriebssysteme/1146.html`
- **BSI Certification Report BSI-DSZ-CC-1146-2022, V1.0** (29 pages; form CC-Zert-327 V5.41), mirrored by atsec — text-extracted with PyMuPDF. `https://atsec.com/webfiles/Common_Criteria_Certificates/2022_Certificates/2022-09-20_PikeOS_Separation_Kernel_Version_5.1.3/1146a_pdf.pdf`

**Vendor (sysgo.com, fetched 2026-12-26):**
- `https://www.sysgo.com/pikeos` — Type-1 separation-kernel hypervisor description; guest OS list; **Safety Certification: "PikeOS 5.1.3 DO-178C DAL A, ECSS Cat. A, EN 50716 SIL 4, ISO 26262-6 ASIL D, IEC 61508 SIL 3 — PikeOS 5.1.3 is pre-certified by TÜV SÜD"**; **Security Certification: "Common Criteria (CC) EAL 5+ … pre-certified by the German Federal Office for Information Security (BSI)"**; "Certification Kits … for SIL 4, DAL A, and ASIL D … bypass months of low-level testing"; "ITAR-free"; ARINC 653 guest "can be certified according to DO-178C DAL A"; POSIX as "the backbone of the AUTOSAR adaptive solution"; ELinOS as guest with "no impact on the certification of higher-criticality APIs"; cache coloring, CFS/CML/CIP/AFDX/ARINC 664, CycurHSM/wolfSSL, Rust, Kubernetes, MC/DC tooling, customer-portal life-cycle updates; footer "SYSGO GMBH, Am Pfaffenstein 8, 55270 Klein-Winternheim".
- `https://www.sysgo.com/safety-certification` — same pre-certification string plus the industry→standard mapping (Avionics & Defense DO-178C; Space Mission ECSS; Railway & Transportation EN 50716; Automotive ISO 26262; Industrial Automation IEC 61508; Medical & Healthcare IEC 62304) and "Request our Certification Services".
- `https://www.sysgo.com/automotive` — "Safety Level up to ASIL D"; "PikeOS and ELinOS in Automotive"; downloads labelled **Security CertKit** and **ISO 26262 CertKit**; cores "Arm v8 or Cortex R, M / Intel: x86 / RISC-V"; AUTOSAR Adaptive rationale; anonymous customer testimonial on ISO 26262 certifiability and hypervisor flexibility; ADAS/DMS/OTA/V2X framing.
- `https://www.sysgo.com/elinos` — CODEO for ELinOS, "Migrating from Yocto to ELinOS", free ELinOS test version, two product-support tiers.
- `https://www.sysgo.com/common-criteria` and `https://www.sysgo.com/security-certification` — "SYSGO's PikeOS achieves Common Criteria EAL 5+ Security Certification"; "available pre-certified by the German Federal Office for Information Security (BSI)".
- Site navigation (all pages) — product/k catalogue: PikeOS RTOS & Hypervisor, PikeOS for MPU, ELinOS, CODEO, Certification Kits, Safety & Security CertKits, Bundles, Secure Automotive Connectivity Platform, BSP lists, Embedded Rust, SuzECK, Industry Consortia, ISO 9001 & ISO/IEC 27001, EU CRA, CVD policy, Signature Certificates.

**Secondary:**
- embedded.com (2019-01-30) — "PikeOS certified according to Common Criteria EAL3+ worldwide"; snippet: *"The certification by the BSI was carried out for the PikeOS Separation Kernel Version 4.2.2 (build number s5400) for the platforms X86_64, ARMv7…"* — **page fetch timed out; snippet-only, label: secondary/single-source.**
- embeddedcomputing.com — "PikeOS hypervisor certified according to Common Criteria" (census SW-L04-006 source) — **HTTP 403 on fetch.**
- Kontron press item (2026-09-07), PikeOS support for Kontron VX3060 — carried from census L04-002; not re-fetched.
- Wikipedia "List of operating systems" — "PikeOS – a certified real time operating system for safety and security critical embedded systems" (trivial corroboration only).

## Machine-readable summary
```yaml
id: D03
record: SW-L04-006
artifact: "PikeOS RTOS & Type-1 separation-kernel hypervisor (certified release 5.1.3) + Certification Kit + ELinOS guest distribution + CODEO"
owner: "SYSGO GmbH, Am Pfaffenstein 8, 55270 Klein-Winternheim, DE (BSI certificate applicant and site footer, 2026-12-26) - privately held; census name 'SYSGO AG, Obertshausen' is contradicted by both sources"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "BSI (DE CC scheme) - BSI-DSZ-CC-1146-2022, PikeOS Separation Kernel v5.1.3, EAL 5 augmented by ADV_IMP.2/ALC_CMC.5/ALC_DVS.2/ALC_FLR.3/AVA_VAN.5, evaluated by atsec, certification date 2022-09-20, valid until 2027-09-19, TOE = base product build S6510 + PikeOS 5.1.3 Certification Kit build S6510 on x86-64/ARMv8/PowerPC (register page and 29-page report both read 2026-12-26)"
  - "TÜV SÜD safety pre-certification for PikeOS 5.1.3 (DO-178C DAL A, ECSS Cat. A, EN 50716 SIL 4, ISO 26262-6 ASIL D, IEC 61508 SIL 3) - vendor claims it, no public certificate or report number found at the study cut-off"
  - "DO-178C DAL A via ARINC 653 guest - vendor states the guest OS 'can be certified' using PikeOS artefacts; no standalone certificate exists, none found"
  - "Older CC evaluation reported at EAL 3+ for PikeOS Separation Kernel 4.2.2 build s5400 (2019) - secondary trade press only, certificate ID not verified"
  - "ELinOS - no ASIL/SIL claim by the vendor; Linux guest explicitly outside the certification scope ('no impact on the certification of higher-criticality APIs')"
licence_model: "proprietary kernel + separately licensed per-project/per-product-line Certification Kits (security CertKit and ISO 26262 CertKit sold as distinct artefacts); higher safety levels on additional architectures available on request (paid campaign per SoC family); source available for safety projects; ELinOS free test version + paid support tiers; services/consulting carry integration; no public pricing; no public revenue"
revenue_basis: "none public - SYSGO GmbH is privately held with no disclosed revenue or headcount (census null/unverified is correct); do not fill the revenue field from analyst estimates"
adoption_grade: in-production
lock_in: high
open_questions:
  - "TÜV SÜD certificate/report numbers, dates and version scope for the ISO 26262-6 ASIL D, IEC 61508 SIL 3 and EN 50716 SIL 4 claims"
  - "What replaces BSI-DSZ-CC-1146-2022 when it expires 2027-09-19, and does a newer PikeOS version already hold a certificate"
  - "PikeOS BSP List contents: which automotive SoCs already carry certified evidence vs requiring a new campaign (list page not opened at the study cut-off)"
  - "Whether SYSGO converted from AG to GmbH and whether an Obertshausen entity exists (census HQ city conflicts with BSI and footer)"
  - "Public PikeOS security advisories / CVD history for the 5.1.x line"
```
