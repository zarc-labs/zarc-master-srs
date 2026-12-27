# Vector MICROSAR + STAR-RTE — Vector Informatik GmbH

**Layer** L05 · **Census records** SW-L05-031 (cross-ref SW-L06-009) · **As of** 2026-12-26 · **Confidence** medium

## 1. What it actually is

MICROSAR is Vector's AUTOSAR Classic Platform basic-software line: OS (OSEK/VDX-derived AUTOSAR OS), the CP
communication stack (CAN/CAN FD/LIN/FlexRay/Ethernet, SOME/IP, DoIP), diagnostics (Dem/Dcm), memory (NvM/MemIf/
Fls abstraction), WdgM, bootloaders/OTA, the crypto-and-security stack, and MICROSAR.RTE — configured and generated
through the DaVinci tool family rather than hand-written. Vector's own product page defines it as "A complete,
scalable base software stack for real-time ECU development… ready for both simple and complex architectures", and
as "the production-ready AUTOSAR Classic platform used by OEMs and Tier-1 suppliers worldwide" (vector.com/en/
product/microsar-classic/, page metadata `mgnl:lastModified` 2026-09-14, fetched 2026-12-26).

Named sub-objects on that page, all shipped product lines rather than concepts: **MICROSAR Classic** (the BSW
stack), **MICROSAR Multi-Core** runtime with "satellite mechanisms", **MICROSAR Hypervisor** ("leverages hardware
virtualization to run multiple isolated Classic instances on modern microcontrollers"), the **MICROSAR Classic
Safe** line (D06 §5), **vVIRTUALtarget** as the virtual target with "virtual runtime MCAL", and the configuration
tools **DaVinci Configurator** ("New Generation") and **DaVinci Developer Classic**. Delivery is organised into
two commercial models (D06 §7): package-based and SIP-based.

The owner is Vector Informatik GmbH, Stuttgart, founded 1987, family-held, and the only one of the four dossiers
whose parent is neither listed nor a subsidiary: no reporting obligation, therefore no public revenue or
divisional disclosure beyond what Vector volunteers. The most recent hard corporate figure this dossier could
date from Vector's own material is in the 2020-05-11 recertification release: "more than 3,000 people" and
"sales of EUR 770 million in 2019". No newer Vector revenue figure was captured at the study cut-off — **do not assume
one exists publicly**; any 2024/2025 Vector revenue number circulating in analyst decks is an estimate.

**On "STAR-RTE".** Pass 1 listed `STAR-RTE for OEM-specific RTE replacement` as an API and as a shipping
ecosystem item (SW-L05-031). No Vector product page, no Vector press release, no exida entry, no AUTOSAR
publication and no third-party article surfaced for that string at the study cut-off; searches for it returned only
Vector's own MICROSAR pages and unrelated hits. Vector's material does describe OEM-specific extensions —
"Project-Specific Extensions: Includes OEM-specific modules and additional functionality beyond standard scope"
and "Available as generic or customer-specific configurations" — which is likely what pass 1 compressed into a
product name. **Treat "STAR-RTE" as unverified naming for Vector's customer-specific RTE/OEM-extension work, not
as a catalogue product** (D06 §12 conflict C). The real, named RTE object is **MICROSAR.RTE**, described in
Vector's own MICROSAR Product Information as "the scalable and highly optimized AUTOSAR run-time environment from
Vector".

**Packaging drift to watch:** Vector now fronts MICROSAR under the **AXUMO** "Software Platform" business-unit
brand (site navigation, fetched 2026-12-26) and its help portal states "The term SIP is deprecated and replaced
by the term BSW Package" (help.vector.com MICROSAR-Adaptive release notes, current edition, fetched 2026-12-26).
Both are naming changes over an unchanged engineering product, exactly like ETAS's "suite" branding in D07 —
but unlike ETAS, Vector's rename is documented in a machine-readable release note.

## 2. Version and release reality

This is the section pass 1 got directionally right and structurally wrong. The precise picture from Vector's own
material, fetched 2026-12-26:

**(a) The unit of release is a package, not a stack version.** Vector's MICROSAR Product Information: "Vector
combines and releases the BSW modules needed in individual 'software integration packages' (SIP)" — and the same
document family distinguishes `MICROSAR.SIP` from `MICROSAR.EIP` (embedded/integration package). The current
generation of the scheme is spelled out on the Package-Based Delivery page (`mgnl:lastModified` 2026-07-17):
customers "download the embedded software components you need from Vector's online repository", guided by the
**DaVinci Package Manager**, "decide which components to use and download them on demand", and receive
"MICROSAR Classic **sprint versions**" whose "feedback is systematically incorporated into upcoming MICROSAR
product increments". So: **package + sprint granularity, per-derivative, per-module-selection** — never a single
"MICROSAR 10.0".

**(b) Pass 1's specific mapping claim is not supported by public material.** SW-L05-031's version field asserts
SIPs are "tied to AUTOSAR CP releases (ASR 4.4 line plus R2x-11 module packages)". The ASR-4.4 framing is
consistent with the 2016-era product-information document that survives publicly, and per-module ASR support is
certainly *stated* somewhere — but only inside Vector's login-gated release notes and product catalogues. The
2026 MICROSAR Classic page contains **zero** AUTOSAR release identifiers: no "R19-11", no "R20-11", no
"R22-11", no "R25-11". Verdict: **the ASR mapping exists but is not public for MICROSAR Classic**, so it cannot
be used for planning without a Vector contract or a portal login. That is materially the same situation as EB
tresos in D05 §2, and it is *not* the "tied to ASR releases" claim pass 1 recorded as fact.

**(c) Vector does publish release notes — for everything except the BSW.** The public Release Information page
(`mgnl:lastModified` 2026-09-21) links release-notes help portals for CANalyzer, CANape, CANoe (DEFamily), CANoe
Server Editions, CANoe Test Report Viewer, CANoe4SW, PREEvision, VectorCAST, Vector Driver Package, **Vector
License Client**, Vector Logger Suite, Vector Test Unit Runner, VIO System, vMeasure, vSignalyzer, vTESTstudio and
vVIRTUALtarget — and the adjacent Download Center shows dated, versioned artefacts such as "Vector Driver Package
26.41.0 for Windows 10 and 11, December 10, 2026" and "RP1210 API 2.3 SP5, December 23, 2026". **MICROSAR and
DaVinci Configurator are absent from that list.** This asymmetry is the single most useful new fact in this
dossier: a Tier-1 can see Vector's tool and driver cadence from outside the contract, and cannot see the BSW
cadence. Pass 1's "no public version numbers" should therefore be narrowed to "no public version numbers *for
the BSW line*".

**(d) Consequence for baseline freezing.** Vector sells the answer rather than leaving the customer to derive it.
The Package-Based Delivery page promises "**Stable versions and transparency** — Access stable software versions
and detailed issue reports at all times"; "**Long-term support up to ASIL D** — Get production approval for
projects up to ASIL D, including long-term support and individual updates"; "You stay in control of when to move
to a new version, while Vector supports you throughout the project lifecycle, **including beyond SOP**"; and for
the turnkey route, a scope freeze via the "Vector **eQuestionnaire**" plus a fixed lead time ("default lead time
of just three weeks after order" for the Customized Software Package). Reading these together: **the baseline is a
contracted, versioned package set with named maintenance commitments, not a public version label.** For diligence
that is better than tresos (which publishes neither train nor LTS statement) but worse than an open-source stack
(where the baseline is a tag). Two practical implications: the customer's version matrix is only ever as good as
the deliverables list in its own order; and the "sprint" cadence means uncontrolled uplift is possible unless the
subscription contract pins packages — Vector's own text puts the choice explicitly on the customer's side.

## 3. Interfaces a developer touches

Everything below is either an AUTOSAR-defined interface or a Vector file format; the distinction drives D06 §9.

- **AUTOSAR CP BSW C APIs per module** — `CanIf_Transmit`, `PduR_CanIfTxConfirmation`, `NvM_Read`,
  `Dem_SetEventStatus`, `Dcm_Start`, OS Task/Alarm API. Portable in principle; this is the standard surface.
- **ARXML system and ECUC extract** as input; the page confirms the tools "support AUTOSAR-XML, DBC, LDF, FIBEX,
  CDD, and ODX formats", i.e. the input side is industry-standard database formats, not a proprietary model.
- **DaVinci Configurator project (.dcf)** — pass 1's "de-facto integration API" characterisation is correct in
  practice: the *configuration* lives in a Vector-format project whose generated artefacts are the BSW build.
  Vector's product-catalogue PDF (linked from the 2026 page, not parsed here) is the authoritative description.
- **Generated code + configuration files** (C sources, `.ebc`/`.c` generator output, OS/OsApplication config)
  delivered as "pre-integrated software with project-specific extensions" ("Turnkey software, ready to run").
- **DaVinci Package Manager** — the delivery and update interface for package-based customers; effectively the
  version-control surface of the stack.
- **vVIRTUALtarget runtime MCAL** — the virtual-hardware interface for host/silicon-less integration; Vector
  notes it as a MICROSAR feature ("virtual runtime MCAL for Vector's vVIRTUALtarget"), i.e. MCAL replacement
  code that is Vector-proprietary, not AUTOSAR-standardised.
- **MICROSAR.IpSbm / SOME/IP + ipseg modules** for automotive Ethernet (pass 1 record, consistent with the
  current page's communication-stack claims).
- **Adjacent toolchain surface** named on the page: CANoe, CANape, CANdela/CANdelaStudio (with "AUTOSAR DEXT"
  support), TA Tool Suite (timing), PREEvision (architecture), VX1000 (measurement), plus an engineering-video
  and tutorial channel — this breadth is the practical reason procurement bundles tools and BSW.
- **Source code**: the page states package customers can "review and adapt the delivered source code" —
  **the strongest public source-access statement of any of the three Western vendors** (contrast D05 §7, where EB
  source rights were unverifiable). Scope and modification rights still come from the individual contract.

## 4. Standards and conformance

- **AUTOSAR Classic Platform** implementation across CP modules, plus AUTOSAR OS/OSEK. Vector describes itself
  on the 2026 page as "an AUTOSAR **Premium Partner**" — pass 1 recorded "Core Partner" (D06 §12 conflict D;
  Vector was a Premium/Core Partner under the pre-2025 tier naming, and the current tier label on Vector's own
  page is Premium).
- **No public per-product AUTOSAR conformance certificate** — same finding as D05 §4 and D07: the CP platform
  test suite results are not published per vendor product line, so "AUTOSAR-compliant" here is a vendor claim.
  Vector's page is careful: "we develop reliable, **standards-compliant** solutions" (claim), not "certified".
- **ISO 26262 to ASIL D** claimed for the stack, with "Certified components and fail-operational concepts" and
  a distinct Safe line (D06 §5).
- **ISO/SAE 21434** claimed: "Certifications for Automotive SPICE, functional safety up to ISO 26262 ASIL D, and
  cybersecurity according to ISO/SAE 21434 — supported by Vector's **TÜV-certified Cybersecurity Management
  System** aligned with **UNECE R155**". Read carefully: the CSMS certification is the TÜV-certified object, and
  CSMS ≠ product certification; the security *stack* itself is an SEooC-style claim. Cross-reference SW-L06-009
  (MICROSAR HSM firmware / vHSM as virtual target) where Vector separately claimed an ISO/SAE 21434 certificate
  in a 2025-06-05 release — process vs product distinction applies there too.
- **Automotive SPICE** claimed (no capability level given on the page).
- **Protocol breadth** named on the page: CAN/CAN FD/LIN/FlexRay/Ethernet, ISO 15118 (charging/V2X), LET (Logical
  Execution Time) for deterministic end-to-end timing.

## 5. Certification and safety posture

**This is where D06 breaks the study-wide pass 1 finding.** Pass 1 asserted that "no certificate/
report numbers exist in public material for QNX OS for Safety 8.0, Hypervisor for Safety 8.0, INTEGRITY/
Multivisor, RTA-OS, COQOS, **MICROSAR Safe**, VOSySmonitor or SkyOS-M". For MICROSAR Safe that is wrong. The
reference trail is public via exida's Certified Products list:

- **Assessor: exida.** Scope as listed: **Vector MICROSAR Safe — "ISO 26262  ASIL D"**, "Assessed By: exida"
  (exida SAEL entry for Vector Informatik GmbH, retrieved 2026-12-26).
- **Assessment report reference: 1410-091-C, revision R004** — carried in exida's own published file name
  `Vector_1410-091-C_R004_Assessment_Report_SafeBSW_and_OS_V3R0.pdf`, i.e. report version V3R0, scope
  "Safe BSW and OS", hosted in exida's `/2024/` document path.
- **Certificate version: V1R3** — `Vector_Certificate_MICROSAR_Safe_BSW_and_OS_V1R3.pdf`, same exida 2024 path.
- **Honest limit:** the certificate PDF itself is encrypted (PDF 1.4, `/Encrypt` `/R 6` `/AESV3`, 2 pages), so the
  printed certificate number, exact issue/expiry dates and the verbatim scope wording could **not** be machine-
  extracted at the study cut-off. The identifiers above come from exida's public list metadata and Vector's release.
  **Needed: open the PDF interactively and transcribe the printed number.**
- **Earlier generation, dated:** Vector's recertification release (Stuttgart, **2020-05-11**, internal ref
  `MICROSAR_Recertification EN`): "The AUTOSAR basic software MICROSAR Safe from Vector continues to meet the
  requirements of ISO 26262 up to ASIL D. This is confirmed by the corresponding **certificate dated April 23,
  2020**. The re-certification was carried out by **exida**." Same release: "Three years ago, MICROSAR Safe with
  **29 modules** was successfully certified… Now the surveillance assessment took place. It confirms compliance
  with ASIL D for **19 additional modules**" — i.e. **first certification ≈ 2017, surveillance ≈ 2020, 48 modules
  in scope**, and the assessed scope list includes the AUTOSAR 4.3 crypto stack, time-synchronisation modules,
  transformers for signal-based and service-oriented communication, end-to-end protection, a "lean hypervisor for
  the safe startup of multiple operating systems", the OS itself, CAN/LIN/FlexRay BSW, and system and memory
  management. The release also states availability "for all microcontrollers commonly used in the automotive
  environment".
- **Edition caveat:** a 2017 certificate assessed against **ISO 26262:2011**; the 2020 surveillance sits on the
  boundary of the 2018 edition. The 2024-folder documents (report R004, certificate V1R3) are the plausible
  current-evidence objects, and their numbering shows a continuously maintained assessment rather than a stale
  one. Still needed: the ISO edition named in the 2024 documents.
- **Newer line, self-declared and pending:** the 2024-07-25 launch release for **MICROSAR Classic Safe** claims
  the "world's first certified BSW" for that configuration and says an independent certificate is "**planned for
  the end of the year**" — i.e. at launch the *Classic Safe* line's certificate was a promise, which is exactly
  the pattern D05 §5 found for tresos: current marketing ASIL-D statements are vendor claims sitting on top of an
  older, narrower third-party assessment. Reconciling the 2024-07-25 statement with exida's 2024 folder: the
  certificate trail above is for "MICROSAR Safe BSW and OS", not necessarily for the 2024 "Classic Safe" bundle.
- **A second, un-parsed certificate exists on vector.com:** the 2026 MICROSAR Classic page offers
  "Download Certificate" pointing at `/dam/jcr:0e44ed8b-dfdf-4c4f-adf1-8c06053cab44/Certificate_FS_71_220_25_1956
  .2026-12-10-12-52-36.pdf`. **Certificate reference `FS 71 220 25 1956`**, asset timestamp 2026-12-10 — one week
  before this dossier. The PDF was not opened (binary); issuer and ASIL wording unconfirmed. Grade B for
  existence, C for content.
- **Historic:** Vector previously publicised a **TÜV Nord** certification of **MICROSAR OS SafeContext**, so the
  assessor set is not exclusive to exida.

**Diligence reading.** MICROSAR Safe is the *only* one of the four dossiers with a third-party assessment report
number, a versioned certificate, a named assessor, and dated surveillance history. Anyone comparing Classic BSW
vendors on "who has independent functional-safety evidence" should rank Vector first on the evidence available
in December 2026 — not because Vector is safer than EB or ETAS, but because an assessor published artefacts that
can be cited in a safety-case audit trail.

## 6. Hardware and OS reach

- Vendor claim: MICROSAR Classic is "largely hardware-independent", "Off-the-shelf stacks support a wide range of
  hardware platforms and compilers"; Vector asks customers to declare "required combination of derivatives,
  compilers and basic software modules at an early stage" so it can deliver "a tailored solution". There is a
  dedicated public "Overview of Supported Hardware and Compilers" page (linked from the product page; not parsed
  at the study cut-off) — **the correct first target for a real porting matrix**, and its existence already beats EB,
  which publishes no such list (D05 §6).
- Pass 1 target list (Infineon AURIX/TriCore, Renesas RH850, NXP S32/MPC57, TI Hercules/Jacinto, ST
  SPC5/Stellar) is consistent with the public material and with ST's own Vector session at the China ST MCU
  Technical Day (2019-05-15).
- **Chinese domestic MCUs:** the Geehy G32A14xx port ("Vector MICROSAR Classic OS" supporting Geehy's automotive
  MCU family) is the concrete public signal that MICROSAR is entering domestic-MCU programmes. The Geehy page is
  an undated news item on the partner's site — **grade C**, and it is one-partner PR, not a Vector release.
- Compiler/toolchain adjacency: TASKING ran a webinar on "Non-intrusive AUTOSAR OS and RTE Profiling of Vector
  MICROSAR applications" (2025-02-23) — third-party confirmation that MICROSAR output is profiled and debugged
  inside competing toolchains.
- Virtual targets: vVIRTUALtarget (runtime MCAL), plus "ARM simulation cloud targets" and x86 host options in the
  wider Vector portfolio; MICROSAR Hypervisor for multi-instance Classic on one ECU.
- **Runtime independence limit:** the page says MICROSAR "Runs directly on hardware or integrates with the Vector
  operating system as well as other operating systems" — the "other operating systems" clause is where
  third-party RTOS integrations live, and it is unspecific.

## 7. Licensing and commercial terms

Priced or unpriced? **Unpriced** — no figure is published, as expected. But unlike D05, Vector's *structure* is
public and unusually specific, and that is a real market-intelligence difference.

**Publicly documented, from Vector's own pages (fetched 2026-12-26):**
- **Package-Based Delivery is a subscription with self-service download**: "After a quick initial subscription, you
  download the embedded software components you need from Vector's online repository **without requesting a
  detailed quote**, reducing the time and effort to get started." Benefits listed include "Access all
  available features and components right from the start and decide which product version fits your project",
  "Download and manage packages easily with the DaVinci Package Manager", and **"Create as many BSW projects as
  needed without interaction with Vector"** / "start as many development projects as needed without involving
  Vector". Long-term support and production approval up to ASIL D are sold inside the same model.
- **SIP/CSP route is quote-based and service-heavy**: "joint requirement analysis using the Vector eQuestionnaire
  and a fixed lead time", delivery "ready to use" as a "Customized Software Package" (CSP) with "**a default lead
  time of just three weeks after order**", plus an optional "Runtime Integration Service" (RIS) providing a
  customised demo against the customer's databases and hardware/compiler.
- **Evaluation is gated, not free-download**: the page's primary call to action is "**Request** Eval Bundle"
  (MICROSAR Classic evaluation bundle page exists under the software-platform area). Contrast D05 §7 where EB
  publishes a free evaluation package for five named targets: **Vector's public entry is a form, not a download.**
- **Development-stage licensing is therefore project-unlimited within a subscription, not per-ECU-per-project.**
  Pass 1's licence field — "per-ECU/per-project module licences plus tool seats" — is a plausible description of
  the *production royalty* side, but the public evidence contradicts the "per-project" part at development time
  (D06 §12 conflict E). Per-unit/runtime royalties, if used, are contract-only; **nothing public confirms them**.
- **Seat vs unit enforcement exists as tooling**: Vector ships a **Vector License Client** with public release
  notes, and a public compatibility matrix ("which Vector software products support which license types … for
  desktop edition …") circulates as a Vector-authored PDF (secondary host; grade C). Together these show a real
  license-management mechanism separating named-user/desktop licences from machine/node licences for the tool
  products — while the embedded BSW line is handled through the subscription/repository model above.

**What a Tier-1 actually pays, publicly inferable:** an annual package subscription for BSW access, quote-based
SIP/CSP delivery plus integration services for turnkey use, per-seat licences for DaVinci/CANoe/PREEvision on top,
and hardware-dependent tailoring (each derivative/compiler combination is a separate scoping conversation). The
absence of a number is not unique to Vector — D05 §7 and D07 §7 find the same — but Vector is the only one of the
three to publish the *path to getting* the software (repository + package manager + three-week lead time).

## 8. Adoption evidence

| Claim | Source | Date | Grade |
|---|---|---|---|
| "production-ready AUTOSAR Classic platform used by OEMs and Tier-1 suppliers worldwide" | vector.com MICROSAR Classic page | 2026-09-14 (page) | C — vendor boilerplate, no names |
| Largest installed base of any CP BSW supplier; "effectively the default in German OEM/Tier-1 programs"; broad use in China | SW-L05-031 | 2026-12-26 | B — industry consensus, no public unit count; **no figure invented here** |
| ISO 26262 ASIL D assessed by exida, 29 modules (≈2017) + 19 modules (2020 surveillance) | exida SAEL + Vector release `MICROSAR_Recertification EN` | 2020-05-11 / 2024 documents | **A** — assessor-published artefacts |
| TÜV-certified Cybersecurity Management System (UNECE R155 alignment) | vector.com page | 2026-09-14 | B — process certificate, not product |
| Quintauris selects MICROSAR Classic for RT-Europa (Bosch/Siemens JV platform) | quintauris.com partnership release | 2025-12-03 | **A** — third-party dated announcement |
| MICROSAR Classic OS ported to Geehy G32A14xx (Chinese MCU) | global.geehy.com news item | 2026 (page undated) | C — partner PR |
| Third-party toolchain integration (TASKING profiling of MICROSAR OS/RTE) | tasking.com webinar | 2025-02-23 | B |
| Vector scale: >3,000 staff, EUR 770 m sales (2019) | Vector release | 2020-05-11 | B — dated, superseded figure |

Note the **absence** of OEM name-plates in Vector's own embedded-software material — Vector advertises capability,
not reference projects, so a buyer must obtain references under NDA. The one independent, dated, named programme
signal found at the study cut-off is Quintauris (2025-12-03).

## 9. Lock-in mechanics

Pass 1 labelled this "very high". Concretely, item by item, the mechanism is real but *procedural* rather than
architectural:

1. **The configuration is a Vector file.** The BSW build is generated from a DaVinci Configurator project; the
   .dcf/ecuc project — not the AUTOSAR metadata inside it — is the thing the team maintains daily. Replacing the
   stack means re-entering and re-validating thousands of configuration parameters in another tool. **This is the
   dominant exit cost.**
2. **MCAL pre-integration is Vector's work product.** Vector "seamlessly" integrates the microcontroller
   abstraction layer per derivative/compiler. MCAL itself can come from the silicon vendor, so it survives an
   exit — but the validated Vector combination does not, and re-qualifying a new BSW against the same MCAL is a
   full re-integration cycle.
3. **Certified artefacts are version-scoped.** The exida scope is "Safe BSW and OS" at specific module versions
   (29 + 19 modules, report R004 / certificate V1R3). Leaving Vector means rebuilding the safety case against a
   different vendor's SEooC, safety manual and FMEDA — the same re-do cost identified for tresos in D05 §9, and
   here it is quantifiable in module count.
4. **The delivery channel is proprietary.** DaVinci Package Manager + Vector's online repository: the update
   mechanism itself has no third-party equivalent, so continuous update workflows are Vector-only by construction.
5. **Virtual targets are Vector-only.** vVIRTUALtarget's "virtual runtime MCAL" exists precisely to run MICROSAR;
   a SIL pipeline built on it does not transfer.
6. **Bundled economics.** Tools (CANoe, PREEvision, CANdela, TA Tool Suite, VX1000) and BSW are procured together;
   switching the BSW strains the tool contract, and vice versa. Pass 1's "procurement usually bundles tools and
   BSW" is consistent with the public structure.
7. **Customer-specific modules.** "OEM-specific modules and additional functionality beyond standard scope" are
   by definition not in any other vendor's catalogue.

**Counterweights (why "high" rather than "very high"):** the *programming* interface is standard AUTOSAR C APIs;
inputs are standard formats (ARXML, DBC, LDF, FIBEX, CDD, ODX); SWC designs authored in DaVinci Developer exist
as ARXML that a competing configurator can read; delivered **source code may be reviewed and adapted** per the
package model; and the MCAL boundary is real, so a re-platform is a re-integration, not a rewrite. Verdict:
**lock-in high, exit measurable, exit not impossible** — and measurably more exit-visible than EB because the
certified module list gives an auditor something to count.

## 10. Integration risk and known failure modes

- **Version-matrix complexity (pass 1's point, confirmed).** Module-by-module packaging makes the effective BSW
  version matrix hard to control; a project's actual baseline is the intersection of its chosen packages,
  derivative, compiler and ASR version, and no public artefact states it.
- **No public BSW changelog.** Release notes exist for the tools but not for MICROSAR/DaVinci (D06 §2c), so
  errata, fixed-issue lists and EOL windows are visible only inside the portal — the same visibility failure mode
  as D05 §10, with the difference that Vector at least *contracts* "detailed issue reports at all times".
- **Two configurator generations in the field.** "DaVinci Configurator **New Generation**" alongside DaVinci
  Developer **Classic** signals a tooling migration; a project pinning an old configurator version inherits a
  forced re-validation when it moves, and a mixed estate (Classic + new generation) is a configuration-management
  hazard.
- **Terminology churn as a paperwork hazard.** SIP → BSW Package (deprecation stated in Vector's own release
  notes) breaks naive traceability in quality documentation and CMDBs that key on "SIP number".
- **Security-stack scope creep.** The assessed crypto scope dates to AUTOSAR 4.3-era module lists; current
  SecOC/CryIf/KeyM/MACsec/DTLS/IPsec claims are newer than the certification scope. Treat a security case built
  on "MICROSAR is certified" as incomplete until the certificate's module list is matched to the modules actually
  used.
- **Pre-2018-edition residue.** As in D05 §5, an ASIL-D statement derived from ISO 26262:2011-era assessments
  needs re-confirmation against the 2018 edition for each module in scope.
- **China exposure.** Dual-sourcing pressure on Western BSW (census claim; partly corroborated by Vector's own
  Geehy port move, which is Vector adapting to domestic MCUs rather than the reverse) — a Chinese-market Tier-1
  faces licence/export risk that HiRain (D08) does not.
- **Site-quality note for later verification:** vector.com pages are Nuxt/Markdown-rendered; the readable content
  does server-render, but each fetch returns 250 kB of state payload and no version/ASR identifiers appear in the
  marketing text. **The information is in the PDFs (product catalogue, supported-hardware list) and in the login
  portal, not in the page.**

## 11. Alternatives and the actual trade

Same question as D05 §11 and D07 §11: **what does a Tier-1 actually pay for, and what does it give up?**

| | EB tresos (D05) | **Vector MICROSAR (this dossier)** | ETAS RTA-CAR (D07) | HiRain EAS.CP (D08) |
|---|---|---|---|---|
| Public version signal | Generations only (8 → 9, 2023-02-09); one ASR mapping published (R20-11); no train | **No BSW version train at all — package/sprint granularity; ASR mapping portal-only. BUT tools/drivers have public dated release notes (26.41.0, 2026-12-10)** | Release letters per project; **see D07** | Versioned public product news; shipping R19-11/R22-11 while ASR current is R26-11 (see D08) |
| Free evaluation | Yes, public, five named targets incl. two virtual ECUs | **Gated: "Request Eval Bundle" form, no public download** | Download centre; **see D07** | Evaluation/licence terms not public |
| Third-party safety assessment found | exida 2017-03-09, ASIL D, RTE/OS/TimE/E2E scope; no number; 2011 edition | **exida ASIL D: report 1410-091-C R004, certificate V1R3 (2024 path); earlier certificate dated 2020-04-23; first ≈2017 with 29 modules + 19 at surveillance; plus vector.com certificate ref FS 71 220 25 1956 (2026-12-10, unparsed)** | RTA-OS: **see D07** | Vendor-claimed only (see D08) |
| Distinct strength | Widest public evaluation surface; Rust in Classic | **Largest MCU breadth and installed base; complete tool ecosystem; only vendor with public source-review language and a self-service package repository; best citable safety evidence** | Bosch captive depth; RTA-OS licensable standalone | Domestic-MCU access and non-NDA exposure for China programmes |
| Distinct give-up | Version visibility; upgrade planning | **Configuration-format dependence (.dcf), Vector-only delivery/update channel and virtual target, quote-gated pricing, tool-bundle procurement; BSW release visibility** | ISOLAR/INCA/ECU-TEST coupling; separate ESCRYPT line | Weaker independent safety evidence; export-control and source-access uncertainty |

**Verdict.** Of the four, Vector gives a Tier-1 the *most* commercial and safety-process visibility and takes the
*most* day-to-day engineering dependency: you can audit an exida report number and download packages without a
quote, but your build is generated inside a Vector tool whose project file is your real asset. Pay side: the
honest answer is that Vector is the only one of the three Western vendors whose entry path a procurement team can
read publicly (subscription → repository → package manager), which shortens the RFQ cycle even though no price
is published. Give-up side: the BSW version/ASR matrix, and the exit cost concentrated in the configurator
project. Substitutes: EB tresos if evaluation access and virtual-ECU trials decide the POC; ETAS RTA-CAR if RTA-OS
is needed standalone; an open-source or OEM-internal BSW if the programme can carry ASIL-D qualification itself —
which almost no Tier-1 can, and which is why the exida artefacts found above are the decisive line item.

## 12. Open questions

1. **The printed MICROSAR Safe certificate number, issue date and ISO edition.** The trail is found
   (1410-091-C R004; certificate V1R3; earlier certificate 2020-04-23) but the PDF is encrypted. Needed: open the
   exida PDF interactively.
2. **What is certificate `FS 71 220 25 1956` on the MICROSAR Classic page — issuer, scope, edition, and does it
   cover the BSW line or a Vector process?** The link sits under "Certified And Ready for Demanding Systems", but
   the page does not name the issuer or the certified object.
3. **Is the 2024-07-25 "MICROSAR Classic Safe" line now independently certified, or still on the "planned for the
   end of the year" promise?** Determines whether the newest marketing ASIL-D claims have an artefact behind them.
4. **Which ASR versions do current BSW Packages ship, and is there a public per-package compatibility list?**
   Needed: the DaVinci Configurator Pro release notes or the product catalogue PDF.
5. **Production-side licensing:** are there per-unit/runtime royalties for MICROSAR BSW, or is the subscription
   plus seats the whole model? Nothing public; decisive for the pay-side question and only answerable from a real
   quote.
6. **What "STAR-RTE" refers to** — no public corroboration found (conflict C). Needed: an internal Vector
   document or a programme statement; if neither, the census should drop the term.
7. **Current Vector group revenue and embedded-software share** — the last hard figure in Vector's own dated
   material found here is EUR 770 m for 2019. Vector publishes no investor reporting; **flag as permanently
   single-source/estimated in the master dataset.**
8. **DaVinci Configurator "New Generation": migration obligation, project-file compatibility, and whether
   certified module lists carry across generations.**

### Conflicts with census records (reported, not edited)

- **Conflict A — the pass 1 certificate-reference finding.** Pass 1's gap list asserted no
  certificate/report numbers exist in public material for **MICROSAR Safe**. **Overturned:** exida's certified-
  products list publishes Vector MICROSAR Safe as "ISO 26262 ASIL D, Assessed By: exida" together with an
  assessment report reference **1410-091-C revision R004** (report V3R0, scope "SafeBSW and OS") in its 2024
  document set, and Vector's own 2020-05-11 release names the assessor and a certificate dated **2020-04-23**
  with a 29-module baseline plus 19 additional modules. This is the study's first *numbered* BSW certificate
  trail and should be propagated to the master register's gap entries.
- **Conflict B — SW-L05-031 `version` field.** "no public version numbers" is too broad. Vector publishes dated
  versioned release notes and downloads for its tool/driver portfolio (e.g. Vector Driver Package **26.41.0**,
  2026-12-10) and a package/sprint scheme for BSW; what is absent is a public **BSW version ↔ ASR matrix**.
  Recommend: "no public BSW release train; SIP/BSW-Package + sprint granularity; tool line release notes public".
  The parenthetical "(ASR 4.4 line plus R2x-11 module packages)" is **unsupported by public sources** and should
  be re-labelled as an inference pending the catalogue PDF.
- **Conflict C — SW-L05-031 `apis` and ecosystem entries name "STAR-RTE".** Unverified; no public Vector,
  AUTOSAR, exida or press source for the string. Recommend downgrading to "customer-specific / OEM-specific RTE
  extensions (Vector)", which *is* documented ("Project-Specific Extensions", "customer-specific configurations").
- **Conflict D — SW-L05-031 `certification` entry says "Vector is an AUTOSAR Core Partner".** Vector's current
  page says "AUTOSAR Premium Partner" (2026-09-14 page). Tier naming changed; the census label is stale.
- **Conflict E — SW-L05-031 `license` field ("per-ECU/per-project module licences plus tool seats") vs the public
  package model**, which states subscription access with unlimited BSW projects ("Create as many BSW projects as
  needed without interaction with Vector") and no quote required to obtain software. Keep per-unit royalties as an
  open possibility, not a recorded fact.
- **Cross-reference note, SW-L06-009 (HSM stacks):** the product name to use is **MICROSAR HSM firmware**, with
  **vHSM** as the *virtual target*, not a separate product; the ISO/SAE 21434 claim in Vector's 2025-06-05 release
  is a **CSMS/process** claim and should not be recorded as a product certificate. Also record the 2026 product
  page's "TÜV-certified Cybersecurity Management System aligned with UNECE R155" as the current form of the claim.

## Sources

1. Vector Informatik GmbH, "MICROSAR Classic — AUTOSAR Platform for Real-Time ECUs",
   https://www.vector.com/en/product/microsar-classic/ — page `mgnl:lastModified` 2026-09-14, `lz:syncDate`
   2026-09-14; fetched 2026-12-26. Basis for §1 (product objects, AXUMO nav), §3 (formats, tools, source-review
   wording), §4 (Premium Partner, ASIL D, ISO/SAE 21434, TÜV CSMS/R155), §5 (certificate link
   `Certificate_FS_71_220_25_1956.2026-12-10-12-52-36.pdf`), §6 (hardware/compiler statement), §7 (Request Eval
   Bundle), §10 (no ASR identifiers on page).
2. Vector Informatik GmbH, "Package-Based Delivery for MICROSAR Classic ECU Software",
   https://www.vector.com/en/product/microsar-classic-package-based-delivery/ — `mgnl:lastModified` 2026-07-17;
   fetched 2026-12-26. Basis for §2 (subscription, DaVinci Package Manager, sprint versions, "stable versions and
   transparency", "long-term support up to ASIL D", "beyond SOP") and §7 (no detailed quote; unlimited BSW
   projects; eQuestionnaire; CSP three-week lead time; RIS).
3. Vector Informatik GmbH, "Release Information", https://www.vector.com/en/services/release-information/ —
   `mgnl:lastModified` 2026-09-21; fetched 2026-12-26. Basis for §2c (which products have public release notes;
   MICROSAR/DaVinci absent) and §10 (dated driver versions 26.41.0, 2026-12-10; RP1210 API 2.3 SP5, 2026-12-23).
4. exida.com, SAFETYcertified.net / exida Certified Products listing for **Vector Informatik GmbH — Vector
   MICROSAR Safe**, "ISO 26262 ASIL D", "Assessed By: exida"; published documents
   `Vector_Certificate_MICROSAR_Safe_BSW_and_OS_V1R3.pdf` and
   `Vector_1410-091-C_R004_Assessment_Report_SafeBSW_and_OS_V3R0.pdf` (exida `/2024/` path) — retrieved
   2026-12-26. Basis for §5 and §12 conflict A. **Limitation:** the certificate PDF is encrypted
   (PDF-1.4 `/Encrypt` `/R 6` `/AESV3`) and could not be machine-read; the printed certificate number, issue and
   expiry dates and verbatim scope are **not** captured.
5. Vector Informatik GmbH press release, Stuttgart, **2020-05-11**, "MICROSAR Safe … certificate dated April 23,
   2020 … re-certification carried out by exida" (internal ref `MICROSAR_Recertification EN`; also distributed via
   presseagentur.com) — Basis for §5 (29 modules ≈2017, +19 at surveillance, scope list incl. lean hypervisor and
   OS), §1 (Vector >3,000 staff, EUR 770 m 2019), §4 (AUTOSAR 4.3 crypto stack).
6. Vector Informatik GmbH help portal, "MICROSAR Adaptive — Release Notes" (current edition),
   https://help.vector.com/MICROSAR-Adaptive/current/en/Help/html/release_notes.html — fetched 2026-12-26. Basis
   for §1/§2/§10 ("Renamed SIP to BSW Package. The term SIP is deprecated and replaced by the term BSW Package";
   BSW Package compatibility statements). Note: this is the **Adaptive** line; Classic terminology follows the
   package pages.
7. Vector Informatik GmbH, "MICROSAR Product Information" (Vector-authored PDF; retrieved from a secondary host,
   researchgate.net mirror of the Vector document, original attachment timestamp 2016-11-11) — Basis for §1
   ("MICROSAR.RTE … the scalable and highly optimized AUTOSAR run-time environment from Vector") and §2a ("Vector
   combines and releases the BSW modules needed in individual 'software integration packages' (SIP)"). **Secondary
   host — grade B; replace with the live Vector catalogue PDF
   `/dam/jcr:6141e875-…/Product-Catalog_MICROSAR_Classic_EN…pdf` (linked 2026, not parsed) when possible.**
8. manuals.plus copy of Vector MICROSAR product information (secondary host of vendor material; already cited in
   SW-L05-031) — "Vector integrates and releases the necessary BSW modules through individual Software Integration
   Packages (MICROSAR.SIP and MICROSAR.EIP)". Grade C.
9. Quintauris (Bosch/Siemens JV), "Quintauris and Vector collaborate to integrate MICROSAR …",
   https://www.quintauris.com/quintauris-vector-partnership/ — **2025-12-03**. Basis for §8.
10. TASKING, webinar "Non-intrusive AUTOSAR OS and RTE Profiling of Vector MICROSAR applications",
    https://www.tasking.com/learn/webinar/non-intrusive-autosar-os-and-rte-profiling-of-vector-microsar-applications
    — **2025-02-23**. Basis for §6.
11. Geehy Semiconductor, "Vector MICROSAR Classic OS … Geehy G32A14xx …",
    https://global.geehy.com/about/news_detail/497 — page carries no visible date; pass 1 dated it to 2026.
    Grade C, partner PR.
12. STMicroelectronics, "China ST MCU Technical Day — Vector MICROSAR presentation",
    https://www.st.com/…/China_ST_MCU_Technical_Day_9_Vector_Presentation.pdf — **2019-05-15**. Basis for §6
    (historical MCU/China coverage); not used for current claims.
13. Vector press release **2024-07-25** (MICROSAR Classic Safe launch; "world's first certified BSW"; independent
    certificate "planned for the end of the year") and **2025-06-05** (ISO/SAE 21434 / CSMS claim, cross-referenced
    to SW-L06-009). Basis for §4, §5, §12. **Access note:** both were reached via press aggregators in pass 1 and
    the earlier **TÜV Nord / MICROSAR OS SafeContext** item likewise; treat all three as grade B pending the
    vector.com press page itself.
14. A previous research finding, stated as an assertion — "MICROSAR Safe … no certificate/report numbers in public
    material" (pass 1 gap list) and the "very high lock-in" / "no public version numbers" fields (SW-L05-031, `registers/corrections.json`) —
    corrected in §12 against sources 1-5 above.
15. **Access and retrieval constraints:** unlike the Elektrobit pages in D05, vector.com did server-render readable
    marketing text and returned full section copy for sources 1-3; but the pages carry **no version, ASR or price
    identifiers**, and the substantive documents (product catalogue, supported-hardware list, the certificate PDF)
    are PDFs that were not parsed at the study cut-off. Do not read the absence of ASR text here as absence of ASR support.

## Machine-readable summary

```yaml
id: D06
record: SW-L05-031
artifact: MICROSAR Classic (AUTOSAR CP BSW/OS/RTE) + MICROSAR Classic Safe line
owner: Vector Informatik GmbH
buildable: conditional
evidence_grade: B
cert_refs_found:
  - "exida — ISO 26262 ASIL D, Vector MICROSAR Safe BSW and OS; assessment report 1410-091-C rev R004 (report V3R0); certificate V1R3 (exida 2024 document set); printed certificate number not extractable (encrypted PDF)"
  - "exida — surveillance certificate dated 2020-04-23 per Vector release 2020-05-11; first certification ~2017 (29 modules), +19 modules at surveillance"
  - "Vector/TUV — certificate file reference FS 71 220 25 1956 published on vector.com MICROSAR Classic page (asset dated 2026-12-10); issuer and scope not stated on the page, PDF not parsed"
  - "TUV Nord — earlier MICROSAR OS SafeContext (pass 1 sourced, press-aggregator grade B)"
licence_model: "Package-based: annual subscription + self-service download from Vector repository via DaVinci Package Manager, BSW projects unlimited, no quote needed; SIP/CSP turnkey route is quote-based with ~3-week default lead time; DaVinci/CANoe tools sold as seats; production royalties not public"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Printed MICROSAR Safe certificate number, issue/expiry dates and ISO 26262 edition (encrypted PDF)"
  - "Certificate FS 71 220 25 1956: issuer, object, scope"
  - "Has the 2024-07-25 MICROSAR Classic Safe line received its promised independent certificate?"
  - "Public BSW Package <-> AUTOSAR release (ASR) mapping; DaVinci Configurator Pro release notes"
  - "Are there per-unit/runtime royalties for MICROSAR BSW in series production?"
  - "What is 'STAR-RTE'? No public corroboration found - likely OEM-specific RTE work, not a product"
  - "Current Vector group revenue (last own dated figure: EUR 770 m for 2019)"
  - "DaVinci Configurator 'New Generation' migration path and whether certified module lists carry across"
```
