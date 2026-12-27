# QNX OS for Safety 8.0 — BlackBerry Limited (QNX division)

**Layer** L04 · **Census records** SW-L04-002 (primary); context SW-L04-001/003/004/005; entities L04-001, L03-030, L13-054 · **As of** 2026-12-26

**Confidence** *mixed and deliberately split*: the **commercial/entity spine is grade A** (SEC exhibits read directly at the study cut-off, and they reconcile arithmetically); the **certification spine is grade C** (vendor wording only — no certificate number, no assessor report id, no issue date is public). This dossier states which is which on every claim.

---

## 1. What it actually is

QNX OS for Safety (QOS) 8.0 is the **safety-artefact variant of the QNX Neutrino microkernel RTOS**, sold by BlackBerry's QNX division as: the same OS binaries as QNX SDP 8.0, plus a documentation/evidence package (safety manual, FMEDA, verification reports, tool-classification evidence) written so that a customer can *use* it as a **Safety Element out of Context (SEooC)** inside their own ISO 26262 / IEC 61508 safety case. It is not a different kernel, and it is not a system certificate.

Architecturally (Neutrino, unchanged in essence since 1980): a **microkernel whose only services are threads, inter-process messages, and scheduling**; drivers, filesystems, networking and even the process/file namespace run as **user-mode resource managers in separate protection domains**. A client's `open()/read()/write()` is an IPC round-trip to a server process; if that server crashes, the client sees an error and the server can be restarted (power-on-rebuild) without taking the client down. That mechanism — fault containment by process boundary — is the physical basis of the freedom-from-interference argument the safety manual then has to make explicit.

**What is in the safety manual versus what is in the kernel.** The kernel ships *mechanisms*; the safety manual ships *claims and constraints*. From the artefact set visible in the QNX download centre (programid 7807) and the product-brief PDF, the manual-type artefacts carry:

- **Assumptions of use** — what the customer must do for the ASIL claim to hold (which APIs are safe to call from a safety partition, which are excluded, what the developer may not configure).
- **Configuration constraints** — the FMEDA and the timing claims are bound to **one specific build + board + toolchain combination**; the evidence does not cover an arbitrary recompile of an arbitrary port.
- **Freedom-from-interference reasoning** — spatial (MMU-protected processes), temporal (priority/preemption model, priority inheritance on the mutex protocol), and communication (message-passing with bounded error paths) arguments, each of which the integrator must re-instantiate on their hardware.
- **Tool qualification evidence** — the C/C++ toolchains are classified (census record SW-L04-002 lists **TCL3 for ISO 26262 / T3 for IEC 61508**), i.e. the compiler is part of the delivered argument, not an outside choice.
- **Verification status per requirement, deviation/defect handling** — including a dedicated *QNX Safety Products Defect Notification* folder in the download centre (see §10).

The engineering consequence: **the safety manual is the deliverable you are buying**, and it is only valid as-configured. An OS change is not a linker problem, it is a safety-case re-derivation problem.

Product-family map (so records stop colliding): QNX SDP 8.0 (developer suite) · QNX OS (kernel) · **QNX OS for Safety 8.0 (this dossier)** · QNX Filesystem for Safety (separate ASIL B claim) · QNX Hypervisor for Safety (Type-1, co-hosts Linux/Android/QNX) · QNX Cabin (cockpit middleware) · **Alloy Kore / Alloy Core** (the jointly sold "OS + system services" layer with Vector; Coretura is its first named design win, 2026-09).

## 2. Version and release reality

| Item | State as of 2026-12-26 | Basis |
|---|---|---|
| Current safety OS line | **QOS 8.0**, on QNX SDP 8.0 | vendor product page, read 2026-12-26; census SW-L04-002 `version` field agrees |
| Prior line | **QOS 2.x on SDP 7.1** | census record SW-L04-002 (`prior line QOS 2.x on SDP 7.1`) |
| Numbering hazard | Two series coexist in QNX literature: an OS-for-Safety series (2.x → 8.0 aligned to SDP) and a **toolchain/safety-product package numbered 2.2** that bundles the safety-qualified C/C++ compiler, a certified C library and an ASIL-B C++ library. Do not read "2.2" as an older OS than "8.0" — it is a different artefact line. | QNX safety-product download set surfaced 2026-12-26 — **exact version binding not independently confirmed; label: secondary/vendor** |
| Patch-level binding | Not determinable from public pages: the public material does not state which 8.0.x patch levels the assessment covers. | absence of evidence, stated explicitly |
| Lifecycle/EOL page | `lifecycle.qnx.com` exists (cited in pass 1) but was **not readable at the study cut-off**; support windows per QOS version are therefore unverified. | not sourced |
| Binary portability | Vendor states QOS 8.0 binaries are the same as SDP 8.0 binaries, so a program can move between them without recompiling. | vendor claim (census SW-L04-002 `portability`), plausible but unaudited |

The important version fact for diligence is not the number but this: **in the safety variant, the version number is part of the certificate scope**. Every entry in §5 is scope-limited to a build, and nothing public identifies the exact build string the assessor saw.

## 3. Interfaces a developer touches

| Surface | What it is | Lock-in character |
|---|---|---|
| `MsgSend()` / `MsgReceive()` / `MsgReply()` + pulses (`MsgReceivePulse`) + `_NTO_CHA_*` channel intrinsics | The microkernel's reason for existing. Client–server IPC with the caller blocked; server restart semantics visible to the client. | **Proprietary and pervasive.** Any driver or system service written as a QNX resource manager is not portable to Linux/Zephyr without a rewrite. |
| **Resource managers** (`resmgr_*`, IO proxy) | The way every device/file/socket service is implemented. | Proprietary API, high stickiness. |
| **POSIX PSE52 real-time subset** + pthreads | Threads, mutexes (with priority ceiling/inheritance), semaphores, timers, signals, `mlock`, scheduler policies FIFO/RR/OTHER. | Standards-based *subset*; census SW-L04-002 says exactly "POSIX PSE52 real-time subset plus QNX microkernel messaging". Portability stops at the subset boundary and at the safety manual's excluded-API list. |
| `procnto` (process manager), buildfile / system profile, `mkimgs` | Boot image definition: which processes start, in which order, with which privileges and memory partitions. | Configuration-coupled; a safety-relevant artifact of its own. |
| `slog2` structured logging | The de-facto diagnostics/trace surface used in safety programs. | Vendor-specific log store; tooling around it is QNX-specific. |
| Interrupts & interrupt handlers (`InterruptAttach*`) | Kernel-side ISR then thread-side handler split. | Vendor API. |
| QNX Hypervisor for Safety | vCPU/partition configuration, device assignment, shared-memory channels between guests. | Vendor-specific VMM interface (same class of issue as Wind River Helix, D04 §3). |
| C/C++ toolchain (TCL3 / T3 classified) | The qualified compiler + certified C library + ASIL-B C++ library. | **Toolchain version pinning**: upgrading the compiler outside the qualified version breaks the delivered argument. |
| QNX IDE / Momentics (Eclipse-based), QNX System Analyzer, QNX Neutrino Target Manager | Debug/trace, target imaging. | Seat-licensed tooling, same pattern as VxWorks Workbench (D04 §9). |
| **Absent** | No native AUTOSAR Classic BSW and no native AUTOSAR Adaptive platform. Automotive system services arrive via **Alloy Kore with Vector** (announced 2026-09-22 joint release) or a third-party BSW. | Meaning the OS is not the whole integration; see §10. |

## 4. Standards and conformance

Standards named against QOS 8.0 (census SW-L04-002 `standards`, cross-checked against the vendor page):

| Standard | Status of the claim | What it actually means here |
|---|---|---|
| **ISO 26262:2018, ASIL D** | **Vendor claim, no public certificate reference found** (§5) | Product worked as an SEooC; the *item* (vehicle function) certification remains with the OEM/Tier-1. |
| **IEC 61508 SIL 3** | Vendor claim, no public certificate reference found | Industrial cross-claim on the same kernel; a SIL-3 claim for an OS is normally a "can be used up to SIL 3 in this configuration" statement plus FMEDA. |
| **IEC 62304 Class C** | Vendor claim, no public certificate reference found | Medical-device software. Class C = highest risk classification; for an RTOS this is another SEooC claim, not a regulatory approval. |
| **ISO/SAE 21434** | Vendor claim of *conformance*; **no certificate exists for 21434 anywhere** | 21434 is a process standard for the organisation/project. There is no product certificate to find — do not expect one. Treat as "the vendor says it has a cybersecurity process"; the CAL/CSG work is still the customer's item-level job. |
| Derivative targets: IEC 62061, ISO 25119, IEC 61513, **ISO 13849-1:2015**, EN 50128, EN 50657 | Vendor-listed *applicability*, explicitly the "we support these sectors" list | These are machinery/agricultural/rail/wearables domains. **Rail (EN 50128/50657) is a real QNX market**; but "listed as a derivative target" ≠ "certified for EN 50128". |
| POSIX **PSE52** | Conformance claim (real-time subset) | Conformance, not certification. |
| AUTOSAR | **Not applicable** — QNX is not an AUTOSAR BSW vendor; the pairing is Alloy Kore (QNX + Vector) | Flagged because buyers repeatedly ask for "AUTOSAR + QNX" as if one bundle. |

Conformance ≠ certification ≠ compatibility. All three words appear in QNX material, and §5 shows the same product being described with three different strengths of claim.

## 5. Certification and safety posture — the certificate hunt, honestly

**The certificate question this dossier answers: actual ISO 26262 / IEC 61508 certificate or report references, with assessor and date.** Result: **none are public.** Three different wordings, in decreasing strength, all describing the same claim:

1. **Vendor product page** (`https://qnx.software/en/software/products-and-solutions/qnx-os-and-os-for-safety`, read 2026-12-26): marketing-level **"certified"** language, with **TÜV Rheinland** named as the assessor for ISO 26262 ASIL D. No certificate number, no certificate date, no scope reference on that page.
2. **Vendor product-brief PDF** (`.../content/dam/qnx-xwalk/pdf/product-briefs/qnx-os-for-safety-product-brief.pdf`, census source): the older/weaker word — **"pre-certified" / "pre-assessed"**. (Pass 1 already flagged this exact page-vs-PDF contradiction in SW-L04-002 `notes`; it still stands on 2026-12-26.)
3. **QNX safety-product download centre** (`programid=7807`): the most precise and the weakest-sounding formulation, and the one that matters legally — the OS is **"assessed to be compliant … as a Safety Element out of Context (SEooC)"**.

So the honest summary sentence, verbatim as required:

> **Vendor claims ISO 26262 ASIL D certification by TÜV Rheinland for QNX OS for Safety 8.0 — no public certificate reference found** (no certificate number, no report number, no issue date; not located at the study cut-off in the vendor site, in TÜV Rheinland's public material, or in general search).
> **Vendor claims IEC 61508 SIL 3 and IEC 62304 Class C for the same artefact — no public certificate reference found.**
> **Vendor claims QNX Filesystem for Safety is ISO 26262 ASIL B certified — no public certificate reference found.**

Why the gap is structural, not accidental: unlike **TÜV SÜD** (which publishes a certificate register — that is how the Wind River IEC 61508 certificate number WA83446C was recoverable, see D04 §5), **TÜV Rheinland's product-certification listing was not reachable/indexed at the study cut-off**, and QNX publishes its safety artefacts behind a download centre that is gated per customer agreement. The evidence therefore exists in a form a program can inspect **under NDA**, but not in a form a market analyst can cite.

**What a buyer can verify before signing** (this is the actual diligence output of §5):

- Request the **certificate PDF and the assessment report** and read the *scope page*: which QOS release/build string, which target boards, which compiler version, which assessor signature block, and the report date. A certificate whose scope is a 7.1-era build is not an 8.0 certificate.
- Ask for the **TÜV Rheinland "statement of applicability" for the derivative standards** (62304/61508/EN 50128). "Certified to ISO 26262" does not automatically deliver a medical or rail claim.
- Ask what the vendor means in the download centre's own words — **SEooC** — and confirm in writing that the customer's safety case owns the assumptions of use. This is the single most common audit finding in RTOS procurement: a program buys the artefacts and then forgets to discharge the manual's assumptions.
- FMEDA: **not public; not determinable at the study cut-off.** QNX's failure-rate data for the kernel/peripheral partition is delivered per program. Any FMEDA number appearing in a third-party slide about QNX is a borrowed number, not a source.

Assessor identity: **TÜV Rheinland (vendor-named)**. Independent confirmation of the assessment body's own report number was **not** obtained. No second assessor (exida, TÜV SÜD, exida-equivalent bodies) appears in any QNX material read at the study cut-off.

## 6. Hardware and OS reach

- **CPU targets (public statement):** census SW-L04-002 records "ARMv8-A automotive SoCs, x86-64". No vendor-published **safety-qualified BSP list** was found at the study cut-off — in contrast to Wind River, which publishes a (short) Cert Edition target list (D04 §6). **Consequence:** a program cannot externally tell whether *its* SoC has existing QOS 8.0 safety evidence or whether it will fund the first qualification campaign. That is a cost question to settle in the RFQ, not on the website.
- **Guest/co-hosting:** QNX Hypervisor for Safety is the mixed-criticality layer (Linux/Android + QNX guests). This is the product that competes with PikeOS and Helix VP, not the RTOS alone.
- **Where QNX actually ships in volume:** automotive is the named strength. Vendor boilerplate claims QNX software is in **hundreds of millions of vehicles** (census L04-001 records a "275 million vehicles" figure, explicitly noted there as *self-reported, not per-OEM audited* — correct treatment, keep it). Non-automotive named domains: industrial controls, medical, rail, aerospace/defence (L03-030 `customers` boilerplate, vendor-sourced).
- **Automotive ≠ "in a car today as QOS 8.0".** The 8.0 line is new (the 2026 naming/programme cycle); the production install base is inherited from the 7.1/2.x era. Census SW-L04-002 itself says "QOS 8.0-specific named vehicles not public". Read §8's grades accordingly.
- Compared with D02/D03/D04, QNX has by far the **largest claimed automotive series-production footprint** and the **weakest publicly citable certification trail**. That asymmetry is the headline finding of this dossier.

## 7. Licensing and commercial terms

- **Model:** proprietary. Development licensing (seat/project based) plus **per-unit production royalty**; design wins booked as NRE/development revenue plus a royalty stream. Evidence: BlackBerry reports a **QNX royalty backlog** as a KPI — ≈**USD 950M at FY2026 year-end** rising to **>USD 1.2B announced 2026-10-20** (vendor release, carried by census L04-001/L13-054). The first Alloy Kore design win (Coretura) was disclosed as adding **>USD 100M in estimated future royalties, described as the largest in QNX history** (BlackBerry 8-K summary, 2026-09-22, via StockTitan — *secondary* transmission of a primary filing).
- **Source code:** census SW-L04-002 records "binary + source, SEooC documentation package". QNX has historically offered OS source under licence to safety programs; if true on a given deal it is a **material mitigant to lock-in** versus Wind River/GHS/SYSGO, and worth insisting on contractually. *(Vendor/census claim — not verified against a public price/licence sheet; label: secondary.)*
- **Safety artefacts are bundled, not separately priced** as far as any public material shows; no public price list exists. **Not determinable.**
- **Contract shape risk:** per-unit royalties on ECU volumes for 10–15-year vehicle programmes make the OS a *long-tail COGS line*, and the disclosed royalty backlog is exactly that mechanism visible from the vendor's side. Buyers should model it as COGS, not as NRE.

### 7.1 BlackBerry's QNX revenue basis — quarterly vs annual

**Answer: both. BlackBerry discloses QNX as a reportable segment with quarterly figures and full-year figures, and they reconcile exactly.** Primary sources, all SEC exhibits read at the study cut-off:

| Period | QNX revenue | Growth | Filed |
|---|---|---|---|
| Q1 FY26 (qd 2025-05-31) | **≈USD 57.5M** | — | *derived* (268.0 − 63.1 − 68.7 − 78.7), not quoted directly |
| Q2 FY26 (qd 2025-08-31) | **USD 63.1M** | +15% YoY | 8-K EX-99.1 `q2fy26ex-991.htm`, filed **2025-09-25** |
| Q3 FY26 (qd 2025-11-30) | **USD 68.7M** | +10% YoY | 8-K EX-99.1 `q3fy26ex-991.htm`, filed **2025-12-18** |
| Q4 FY26 (qd 2026-02-28) | **USD 78.7M** ("record quarterly") | +20% YoY | 8-K EX-99.1 `q4fy26ex-991.htm` |
| **FY2026 total** | **USD 268.0M** | **+14% YoY** | same Q4 exhibit |
| Q1 FY27 (qd 2026-05-31) | USD 72.3M | +26% YoY | census L03-030 (via secondary aggregator; **consistent with the derived Q1 FY26 ≈57.5M**) |
| Q2 FY27 (qd 2026-08-31) | USD 80.3M | +27% YoY, **87% segment adj. gross margin** | `q2fy27ex-991.htm`, accession 0001070235-26-000112 (census-cited) |
| FY26 guidance, as of 2025-04-02 | USD 250–270M | QNX segment adj. EBITDA USD 55–60M | 8-K EX-99.1 `q4fy25ex-991.htm`, filed 2025-04-02 |
| FY2027 guidance | **USD 290–307M** | — | Q4 FY26 exhibit |

Register implication: **carry the annual number (FY2026 = USD 268.0M) as the entity/software revenue field, with the quarterly series in `basis`**. Census record L04-001 stores `value: 78700000 … basis: "reported - record quarterly QNX revenue, quarter reported 2026-04-09"` — the number is correct and primary-sourced, but a `value` field holding a **quarter** next to another record holding a **year** is a mixed-granularity trap; L03-030 already carries the warning note "do not read the revenue field as annual". Margin facts worth keeping: **QNX segment adjusted gross margin 83% (Q2 FY26) → 84% (Q3 FY26) → 87% (Q2 FY27)**; **QNX adjusted EBITDA USD 20.5M = 32% of revenue (Q2 FY26)** — pure software economics, which is why BlackBerry's strategy is royalty accumulation.

### 7.2 Entity and ownership facts (dated primary sources)

- **Founded 1980 — primary source found.** RIM/Harman joint announcement, filed as an exhibit to **Form 6-K (accession 0001070235-10-000016, `pr041310.htm`, press release dated 2010-04-09)**: *"QNX Software Systems, based in Ottawa, Ontario, **was founded in 1980** and acquired by Harman International in **2004**."* Same release: RIM agreed to acquire the QNX unit from **Harman International**, announced **April 9, 2010**, *"subject to regulatory approval and … anticipated to close within 35-45 days"*; purchase price **not stated in the release**.
- **Still a division, not divested.** By 2026-10-20 the vendor's own release describes QNX as a division of BlackBerry Limited (census L04-001/L03-030), and QNX is still one of BlackBerry's three reporting segments in the FY2027 guidance exhibits.
- **The "2025 entity reorganisation" is a segment rename, not a new company.** The Q4 FY2025 earnings exhibit, **filed 2025-04-02**, already reads *"QNX revenue: $51–55 million … QNX segment adjusted EBITDA: $2–6 million"* and contains **zero occurrences of "IoT segment"** (checked directly at the study cut-off). Pass 1's L04-001 note dates the rename to **January 2025**; the exhibit evidence brackets it: the IoT→QNX relabelling is in force by 2025-04-02 guidance. There was **no legal-entity formation in 2025** evidenced by anything read here.
- **The 2024 QNX divestiture claim is NOT corroborated in primary filings.** Census L04-001 `capital` records *"Jan 2024: BlackBerry announced definitive agreement to sell QNX to NLP Investment Holdings (~USD 425M)"*. at the study cut-off, EDGAR full-text search over BlackBerry (CIK 0001070235) for **"NLP Investment" returned 0 hits**, and the 2024 8-Ks that do carry Item 1.01 material-agreement disclosures are about **Arctic Wolf** (2024-12-15, sale of the Cylance endpoint business), not QNX. **Keep the NLP story but label it: trade-press / single-source, no primary filing found, and no termination notice found either.**
- **Kind tag:** L13-054 tags QNX as `kind: analyst`. Confirmed wrong (it is a vendor publishing a commissioned survey) — pass 1's rejection stands.

## 8. Adoption evidence

| Claim | Grade | Evidence strength |
|---|---|---|
| Coretura commercial-vehicle SDV platform selects **Alloy Kore** — described as the **first Alloy Kore design win**, >USD 100M estimated future royalties | **design-win** | BlackBerry filing summary 2026-09-22 (secondary transmission of 8-K/6-K) + QNX/Vector joint release 2026-09-22 |
| Mercedes-Benz named against Alloy Kore, announced Jan 2026 (census L04-001 `customers`) | **announced** | vendor press only; no production-start evidence |
| "Multi-year QNX Cabin wins from top-10 global OEMs" | **announced** | **secondary aggregator only** (Zacks via TradingView, 2025-06-20) — census L03-030 already refuses to adopt it as named customers; keep that discipline |
| QNX in hundreds of millions of vehicles / "275 million" | **in-production** (for the QNX OS family as a whole, historical) | vendor boilerplate, self-reported, not per-OEM audited |
| Named vehicle program running **QOS 8.0** specifically | **unknown** | census SW-L04-002 states "QOS 8.0-specific named vehicles not public"; none found at the study cut-off |
| Rail / medical / industrial deployments of QOS | **unknown (public)** | only the derivative-standard list implies the ambition; no named certified system found |
| TTTech Auto **MotionWise "Schedule Certified for QOS 8.0"** (census `ecosystem`) | **announced** | vendor certified-add-ons page; useful signal that third parties are building *on* the QOS evidence package |

**Reading:** QNX's adoption story is strong in the aggregate and thin per-program in public. For market intelligence this is the dominant safety RTOS position in software-defined-vehicle central/zonal compute. For engineering diligence it means almost everything must be obtained under NDA before a claim can be cited.

## 9. Lock-in mechanics

Ranked by switching cost:

1. **Build-bound safety evidence (highest).** Safety manual + FMEDA + verification reports attach to a specific OS build and qualified toolchain. Replacing QNX means re-deriving the OS portion of the ISO 26262 work product with a different assessor trail — months of safety-engineering labour, not a port.
2. **Proprietary IPC/resource-manager API.** PSE52 covers the threads/mutexes/timers surface; every driver, filesystem and system service written as a QNX resource manager must be rewritten for any non-QNX target. Middleware such as QNX Cabin and the QNX networking stack compounds this.
3. **Qualified-toolchain pinning.** TCL3/T3 compiler classification and the certified C / ASIL-B C++ libraries mean the vendor also constrains the compiler version; a customer-driven toolchain upgrade can invalidate the argument.
4. **Per-unit royalty contracts on 10–15-year programs.** The disclosed **USD 1.2B royalty backlog** is the vendor's side of the same fact: switching away from QNX mid-program has a contractual and COGS cost, not just an engineering one.
5. **Alloy Kore / QNX Cabin layer stacking.** Buying the "foundational automotive OS" bundle (BlackBerry + Vector) raises the switching surface from an OS to a platform — deliberate strategy on BlackBerry's part, and the direction the FY27 guidance rewards.
6. **Mitigants:** (a) same binaries as SDP 8.0 → within-vendor mobility; (b) **source-code availability** (if contracted) → escrow-like protection competitors do not offer; (c) POSIX subset → application logic above the resource-manager layer is partly portable; (d) QNX's API surface is *small and documented*, so the port is expensive mainly for safety reasons, not obscurity.

**Grade: high** — driven by safety-evidence and royalty coupling rather than by proprietary file formats.

## 10. Integration risk and known failure modes

- **"Certified" vs "assessed to be compliant … SEooC".** The three wordings in §5 are the top practical risk: a program that assumes the OS carries the ASIL D rating into their ECU will fail assessment. The OS is an SEooC; **assumptions of use are transferred obligations**.
- **Scope mismatch.** Certification packages typically name the release, the target board and the toolchain. If the program's SoC or compiler is not in the scope, the artifacts are partially unusable. **Nothing public identifies 8.0 scope** — must be asked.
- **No public qualified-BSP list** (§6) — cost of the first port for a given SoC is unknowable in advance.
- **ISO/SAE 21434 conformance ≠ certificate** (§4) — cybersecurity work remains at item level; 21448 (SOTIF) is not addressed by an OS at all.
- **Timing claims are model claims.** The temporal freedom-from-interference argument rests on scheduling configuration, interrupt routing and server-restart latency; it must be *measured* on the customer's workload. Microkernel IPC also costs context-switch-heavy architectures performance headroom, which programs discover late.
- **Defect-notification hygiene.** The QNX download centre carries a *Safety Products Defect Notification* folder; diligence step = read it for open safety-relevant defects against the exact build (content was **not enumerated at the study cut-off**; treat as an open item, not as clean).
- **Vendor-strategy continuity.** BlackBerry has, at least once, attempted to sell QNX (uncorroborated 2024 NLP story, §7.2) and has simultaneously re-branded the segment after it. For 12-year vehicle programs this is a real, if unquantified, continuity question — worth a contractual source-code/support clause rather than a rating.
- **Not an AUTOSAR stack** (§3/§4) — BSW (Classic and/or Adaptive), diagnostics and SOME/IP remain with Vector/ETAS/Elektrobit; QNX is the substrate, which is exactly the positioning Alloy Kore formalises.
- **Competitive squeeze from below:** open-source Zephyr/seL4 with paid evidence kits erode QNX's price-based advantage in low-ASIL domains; QNX's defensible ground stays ASIL-D central compute.

## 11. Alternatives and the actual trade

| Alternative | Where it beats QNX | Where QNX beats it |
|---|---|---|
| **Green Hills INTEGRITY / INTEGRITY-178 tuAT** (D02) | Aviation-grade, publicly citable DO-178C DAL A heritage; strongest mixed-criticality story | QNX has far more automotive field use and an automotive-shaped commercial model (royalty vs evidence bundle) |
| **SYSGO PikeOS** (D03) | One certified kernel + certified guest model (hypervisor-first), rail/defender pedigree, per-OE kit licensing | QNX's PSE52/POSIX developer ergonomics and cockpit middleware breadth |
| **Wind River VxWorks Cert / Helix VP** (D04) | **A public certificate reference exists** (TÜV SÜD, IEC 61508 SIL 3, report WA83446C); DO-178 lineage; Simics/Studio tooling | Automotive production install base and per-unit royalty model aligned to vehicle programmes |
| **seL4 / Zephyr + certification kit** | No per-unit royalty; auditable source; growing automotive kits (e.g. Ferrocene, D33) | You own the FMEDA, the integration and the assumptions-of-use; no 40-year assessor trail |
| **Embedded Linux + safety tailoring (eB Corbos, AGL, D57/D58)** | One OS for HMI + apps, huge talent pool | Weaker freedom-from-interference story at ASIL D; Linux's evidence burden is heavier |

**The actual trade:** QNX sells *automotive-proven mechanisms plus a packaged safety argument*, and it prices that as a share of your BOM (royalty). Its publicly verifiable certification trail is **weaker than Wind River's** (no citable certificate at the study cut-off) while its adoption narrative is **much stronger**. A buyer whose internal safety team is capable will extract the assessor report under NDA and mostly care about BSP availability, timing behaviour and royalty cost; a buyer who needs the marketing word "certified" in an audit binder will be disappointed by what is actually in the download centre.

## 12. Open questions / census conflicts

**Conflicts against pass 1 records (reported here; no register edit made):**

1. **SW-L04-002 `standards` lists "ISO 26262 ASIL D (TUV Rheinland)" as if a standard claim were settled.** Confirmed the record's own `notes` warning: the page says *certified*, the product-brief PDF says *pre-certified*, and the download centre says *assessed to be compliant … SEooC*. **Recommendation: downgrade to `vendor claim` in the register; no certificate reference found.**
2. **SW-L04-002 `certification[0]` says "certificate number not published there" — true, and stronger: it appears not to be published anywhere public.** Upgrade the note to "no public certificate reference found (2026-12-26 pass)".
3. **SW-L04-002 `standards` includes `ISO/SAE 21434` in a list of certification-bearing standards.** No 21434 certificate exists for any product; the field should be relabelled (process conformance claim) to prevent a future agent "finding" a certificate.
4. **L13-054 `founded: 2025` is wrong for the entity and should be 1980.** Dated primary proof: RIM/Harman 6-K exhibit `pr041310.htm`, press release **2010-04-09**, "founded in 1980 and acquired by Harman International in 2004". The 2025 date is an artifact of the **IoT→QNX reporting-segment rename** (in force by the 2025-04-02 exhibit). L13-054's real subject is a *survey programme* (published 2026-10-21) — if the register wants a date for it, use the publication year of the report, not a founding year for QNX.
5. **L13-054 `kind: analyst`** — pass 1 rejected it; this pass confirms the rejection. A vendor publishing its own commissioned developer survey is not an analyst house (and the 35%-of-time "plumbing" finding should keep the `single-source:` + conflict-of-interest tag the record already carries).
6. **L03-030 `revenue` = 72.3 USD_million, `basis` explicitly a *quarterly* figure summarised by a secondary aggregator, with a note that the primary filing was not read.** This pass read the primaries; the quarterly figures reconcile to the audited annual total (268.0 = 57.5 + 63.1 + 68.7 + 78.7). **Recommendation: store annual FY2026 268.0 USD_million + FY2027 guidance 290–307, keep the quarterly series in `basis`, cite SEC exhibit accession numbers instead of the aggregator.**
7. **L04-001 `capital` (NLP Investment Holdings, ~USD 425M, Jan 2024)** — **no EDGAR corroboration found** (0 full-text hits for "NLP Investment" on BlackBerry; 2024 Item 1.01 8-K is Arctic Wolf/Cylance). Keep, but label **trade-press/single-source, unverified**, and add "no termination filing found either".
8. **L04-001 `ownership` "division of BlackBerry Limited"** — consistent with the exhibits. One nuance to record: the **QNX HQ is Ottawa** per the 2010 release ("based in Ottawa, Ontario"), while the company's *birthplace* is the University of Waterloo; secondary encyclopedic text says "founded in 1980 in Waterloo, Ontario". Write "founded 1980 (Waterloo, Ontario); long-standing head office Ottawa" to prevent a future contradiction report.
9. **Minor:** the 2010 release is RIM-era and lists RIM's CIK address 295 Phillip Street Waterloo; BlackBerry Limited's current principal executive offices per the 2024–2025 8-K cover page are **2200 University Ave East, Waterloo, Ontario N2K 0A7** — useful for entity-record hygiene, not a conflict.

**Open questions for a later pass:**

- Obtain (via NDA or a TÜV Rheinland contact) the **certificate number, report number and issue date** for QOS 8.0, plus the scope build string and qualified board list. This is the dossier's single highest-value missing artefact.
- Is QNX a **separate legal entity** inside BlackBerry (e.g. "BlackBerry QNX Limited")? Not answered here: BlackBerry's `data.sec.gov/subsidiaries/{cik}.json` was not available for this issuer and no subsidiary exhibit was read. Pass 1 note "not a standalone company" is about the *segment*, which is what the exhibits support.
- Which **exact SoCs** carry a QOS 8.0 safety-qualified BSP today (NXP i.MX8/RH Mobile/Snapdragon)? Nothing public found.
- What is in the **QNX Safety Products Defect Notification folder** for the 8.0 line? Folder identified, contents not enumerated.

## Sources

**Primary — SEC (read at the study cut-off unless marked)**
- BlackBerry Limited, Form 6-K exhibit `pr041310.htm`, accession **0001070235-10-000016**, press release dated **2010-04-09** — "Research In Motion to Acquire QNX Software Unit from Harman International"; contains "QNX Software Systems, based in Ottawa, Ontario, was founded in 1980 and acquired by Harman International in 2004". `https://www.sec.gov/Archives/edgar/data/1070235/000107023510000016/pr041310.htm`
- BlackBerry Limited, Form 8-K **EX-99.1 `q4fy25ex-991.htm`**, accession **0001070235-25-000065**, filed **2025-04-02** — first exhibit read here showing "QNX segment"/"QNX revenue" with no "IoT segment"; FY26 QNX guidance 250–270M, adj. EBITDA 55–60M.
- Form 8-K **EX-99.1 `q1fy26ex-991.htm`**, accession **0001070235-25-000127**, filed **2025-06-24**.
- Form 8-K **EX-99.1 `q2fy26ex-991.htm`**, accession **0001070235-25-000173**, filed **2025-09-25** — QNX revenue 63.1M (+15%), segment adj. GM 83%, adj. EBITDA 20.5M (32%).
- Form 8-K **EX-99.1 `q3fy26ex-991.htm`**, accession **0001070235-25-000196**, filed **2025-12-18** — QNX revenue 68.7M (+10%), adj. GM 84%, adj. EBITDA 16.4M.
- Form 8-K **EX-99.1 `q4fy26ex-991.htm`**, accession **0001070235-26-000029** — FY2026 QNX revenue **268.0M (+14%)**, record Q4 **78.7M (+20%)**, FY2027 guidance **290–307M**.
- Form 8-K **EX-99.1 `q2fy27ex-991.htm`**, accession **0001070235-26-000112** — QNX revenue **80.3M (+27%)**, segment adj. GM 87% *(URL carried from census L13-054; not re-fetched this pass)*. `https://www.sec.gov/Archives/edgar/data/1070235/000107023526000112/q2fy27ex-991.htm`
- EDGAR full-text search, CIK 0001070235: `"NLP Investment"` → **0 hits**; `"renamed the QNX segment"` → 0; `"QNX was founded in 1980"` → 0; `"QNX segment" "IoT"` → 1 hit (2025-04-02 8-K).
- Form 8-K **2024-12-16**, accession **0001070235-24-000149** — Item 1.01 **Arctic Wolf** Equity and Asset Purchase Agreement (checked to rule out a QNX transaction; it is Cylance/endpoint).

**Vendor (fetched 2026-12-26 unless marked)**
- `https://qnx.software/en/software/products-and-solutions/qnx-os-and-os-for-safety` — "certified … TÜV Rheinland" marketing wording; no certificate reference on page.
- `https://qnx.software/content/dam/qnx-xwalk/pdf/product-briefs/qnx-os-for-safety-product-brief.pdf` — "pre-certified" wording (PDF text not machine-extractable at the study cut-off; wording recorded from the indexed snippet and cross-checked against census note).
- QNX safety-product download centre, `programid=7807` — "**assessed to be compliant** … as a Safety Element out of Context (SEooC)"; toolchain pack (safety-qualified C/C++ compiler, certified C library, ASIL-B C++ library) and the *QNX Safety Products Defect Notification* folder.
- `https://qnx.software/en/press-release/2026/blackberry-qnx-royalty-backlog-exceeds-1-2-billion` (2026-10-20) — carried from census L04-001/L13-054; not re-fetched.
- `https://qnx.software/en/software/technologies/safety-certified/certified-add-ons` — TTTech Auto MotionWise Schedule Certified for QOS 8.0.

**Secondary**
- Wikipedia, "QNX" (fetched 2026-12-26) — "founded in 1980 in Waterloo, Ontario … acquired in 2004 by Harman International … acquired by Research In Motion in 2010". Corroborates the primary 6-K; the same article's OS section contains **no certification information**, which is itself evidence that no certificate reference is indexed publicly.
- Zacks via TradingView (2025-06-20) — "QNX Cabin" multi-year top-10 OEM wins. **Secondary, single-source, not adopted.**
- StockTitan (2026-09-22) — Alloy Kore / Coretura first design win, >USD 100M estimated future royalties.

## Machine-readable summary
```yaml
id: D01
record: SW-L04-002
artifact: "QNX OS for Safety 8.0 (QOS 8.0) - Neutrino microkernel RTOS, ISO 26262/IEC 61508 SEooC evidence variant of QNX SDP 8.0"
owner: "QNX Software Systems (founded 1980, Waterloo/Ottawa) -> Harman International 2004 -> Research In Motion/BlackBerry Limited (agreement announced 2010-04-09, 6-K acc. 0001070235-10-000016); a reporting segment of BlackBerry Limited at 2026-12-26, not a standalone company"
buildable: conditional
evidence_grade: B
cert_refs_found:
  - "ISO 26262 ASIL D, assessor TUV Rheinland (vendor-named) - vendor claims certification for QNX OS for Safety 8.0, no public certificate reference found (no certificate number, report number or issue date on 2026-12-26 pass)"
  - "IEC 61508 SIL 3 and IEC 62304 Class C - vendor claims only, no public certificate reference found"
  - "QNX Filesystem for Safety ISO 26262 ASIL B - vendor claim, no public certificate reference found"
  - "QNX safety-product download centre wording for the same artefact: 'assessed to be compliant ... as a Safety Element out of Context (SEooC)' - the only self-consistent formulation found (programid 7807, fetched 2026-12-26)"
  - "C/C++ toolchain classification TCL3 (26262) / T3 (61508) delivered as tool-qualification evidence, not a certificate"
licence_model: "proprietary; development/seat licence + per-unit production royalty on vehicle volumes; binary + (historically) licensed OS source + SEooC documentation package; no public price list; QNX royalty backlog ~USD 950M at FY2026 close, >USD 1.2B announced 2026-10-20"
revenue_basis: "both quarterly and annual are reported and they reconcile: FY2026 QNX revenue USD 268.0M (+14%) = Q1 57.5 (derived) + Q2 63.1 + Q3 68.7 + Q4 78.7; FY2027 guidance USD 290-307M; segment adj. gross margin 83-87%, QNX adj. EBITDA 32% of revenue (Q2 FY26)"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Certificate number, report number, issue date and exact scope build for the QOS 8.0 TUV Rheinland assessment - obtainable only under NDA"
  - "Which SoCs have an existing QOS 8.0 safety-qualified BSP: no vendor target list is public, so first-port qualification cost is unknowable externally"
  - "Contents of the QNX Safety Products Defect Notification folder for the 8.0 line - folder identified, not enumerated at the study cut-off"
  - "Whether QNX exists as a separate BlackBerry legal entity (subsidiary exhibit not read; data.sec.gov subsidiaries file unavailable for this issuer)"
  - "Primary-source corroboration of the Jan-2024 NLP Investment Holdings / USD 425M QNX sale claim - 0 EDGAR hits at the study cut-off"
```
