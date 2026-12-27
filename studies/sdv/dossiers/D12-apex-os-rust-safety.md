# Apex.OS / Apex.Grace / Apex.Ida / Apex.Alan — Apex.AI Inc. (and the Rust-in-the-car reality check)

**Layer** L05 · **Census records** SW-L05-019 (product), L05-013 (entity) · **As of** 2026-12-26 · **Confidence** med

**Dossier question:** which Apex component carries which ISO 26262 certificate and reference; whether any
series-production vehicle uses it; contributor concentration and bus factor; and the licensing model for the
safety-critical variants versus the open components. Census gap noted at intake and **confirmed below**:
**zero PseZ rows exist** in the consolidated register (1,332 rows scanned, 1,261 active) — reported in §12.

**Grade rationale:** `evidence_grade: B` — the vendor's primary pages are readable, dated and quotable, and the
adoption/corporate story resolves cleanly against primary sources, but the load-bearing artifact (a certificate
reference tying a grade to a build) is absent from public material, and the product itself is not inspectable.

## 1. What it actually is

Apex.OS is, in the vendor's own current words, the **"Bundle of Apex.Grace and Apex.Ida"** which "provides
execution, monitoring, and data transport services above the operating system" — i.e. a userspace runtime, not
a kernel. There is no Apex "OS" in the QNX/INTEGRITY sense: an Apex program runs as processes/threads on Linux
(or another supported host OS) and the value added is the execution framework, the transport, and the safety
artefacts around them ([apex.ai/apexos](https://www.apex.ai/apexos), read 2026-12-26).

Component boundaries as the vendor currently draws them:

| Component | What it is | Safety story |
|---|---|---|
| **Apex.Grace** | Application framework: ROS 2-shaped C++ API, executor, lifecycle/state management, diagnostics. Historically the whole product was called "Apex.OS"; the Infineon page (2023-03-16) says "**Apex.Grace, formerly known as Apex.OS**". | The element the ASIL claim attaches to; sold as **Apex.OS Cert**. |
| **Apex.Ida** | Communication layer: shared-memory zero-copy core (iceoryx lineage) plus DDS-RTPS, SOME/IP, MQTT, ISOBUS and CAN connectors, and interface importers for OMG IDL, **AUTOSAR ARXML**, Franca IDL and CAN DBC. | Its certification status is **not separately stated** on the Apex.Ida product page (checked 2026-12-26) — see §5. |
| **Apex.Alan** | CI/CD + integration/traceability service: version control, artifact management, scalable build cloud, variation/configuration management, "bi-directional traceability from requirement to commit including tests and certification requirements". **Not** an AUTOSAR-Adaptive-certified product. | **No certificate of its own is claimed and none was found** - the "Adaptive-compliant variant with its own ASIL certificate" premise is **dropped**; see §5 and §4. |
| **Apex.OS for V&V** | Deterministic record & replay / virtual development. | Tool, not item; no certification claim found. |

**Naming history matters for reading any source older than 2023.** Apex.AI's own footnote
([apex.ai/post/we-joined-autosar](https://www.apex.ai/post/we-joined-autosar), and the same note repeated on
older posts): **"As of January 2023 we renamed our products: Apex.Grace was formerly known as Apex.OS, and
Apex.Ida was formerly known as Apex.Middleware."** So a 2021–2022 sentence saying "Apex.OS is certified … ASIL D"
refers to what is now called **Apex.Grace**, while today's "Apex.OS" is the *bundle* of Grace + Ida. Reading the
two as the same artifact is exactly how the register's ASIL conflict was generated. The site footer lists the
current trademark set: "Apex.AI®, Apex.OS®, Apex.Autonomy®, Apex.Grace™, Apex.Ida™, Apex.Alan™, Apex.Ray™"
(read 2026-12-26) — note there is **no Apex.Crypto** in it (see §12).

The lineage that matters commercially: Apex.Grace is a **hardened fork of ROS 2** (the same code base the
company donated the IPC core of to the Eclipse Foundation as iceoryx), re-engineered under an ISO 26262
development process, with the ROS 2 API surface retained so a prototype team's code moves with it. Apex.AI states
it contributed features to ROS 2 Galactic (2021) and that ROS 2 Humble (May 2022) ships "Apex.AI contributed
Eclipse iceoryx 2.0 Blueberry which is **functionally complete for AUTOSAR ara::com zero-copy interprocess
communications**" — the last clause is Apex's own characterisation
([apex.ai/post/autosar-and-ros-2-for-software-defined-vehicle](https://www.apex.ai/post/autosar-and-ros-2-for-software-defined-vehicle),
May 11 2022, updated Feb 13 2023), not an AUTOSAR test result.

## 2. Version and release reality

**The census row is wrong on this point and must be corrected.** `SW-L05-019.version` reads "vendor does not
publish a public version number or release cadence" — but Apex.AI's own blog index
([apex.ai/blog](https://www.apex.ai/blog), read 2026-12-26) publishes **YY-MM release posts naming four recent
releases: Apex.OS 25-08, Apex.OS 25-11, Apex.OS 26-02 and Apex.OS 26-08**, i.e. a roughly quarterly/date-based
train that has run through at least 2025-08 → 2026-08. Observed release-post dates: 26-02 "Mar 18", 26-08
"Sep 23, updated Oct 7". What the census row got *half-right*: there is **no public changelog, no public tag, and
no public download** — the release notes are marketing posts, not a repository history, and nothing ties a
release name to a certificate. The L09 row's "1.4-era releases" guess is not supported by any page read; the
vendor's public scheme is YY-MM, not 1.x.

The practical consequence for a programme stands, though: you cannot independently tie a claimed ASIL grade to a
*published* build identifier, because the build identifier is only announced in a blog post.

## 3. Interfaces a developer touches

From the current product pages (read 2026-12-26):

- **Apex.Grace**: C++ programming interface plus **ROS IDL** interface for defining nodes and messages;
  "ROS 2-compatible interfaces let developers apply existing knowledge and reuse compatible message definitions
  and tooling". Execution is configured through an **Executor** supporting time-driven and data-driven
  activation, configured trigger conditions, execution chains/graphs, **thread priorities and processor
  affinities**, and memory handling that the vendor describes as pre-allocated pools rather than runtime dynamic
  allocation (the deterministic-execution part of the safety argument). Supervision primitives named on the page: **ECU monitor**, **Execution monitor** (liveliness,
  activation-rate, runtime thresholds), **Event system**, **Node state management**, **Process manager**,
  **System manager**. That set — activation supervision + deadline/liveliness monitoring + process governance —
  is the substantive difference from stock `rclcpp`, and it is also where the safety case lives.
- **Apex.Ida**: a single application-facing transport API over the shared-memory zero-copy core, with connectors for
  **DDS-RTPS, SOME/IP, MQTT, ISOBUS, CAN** and (for remote visualisation/teleop paths) **WebRTC**, plus interface
  importers for **OMG IDL, AUTOSAR ARXML, Franca IDL, CAN DBC**; plus data recording (rosbag2/MCAP, and CARLA
  simulation hooks on the Grace side). The ARXML importer is the concrete AUTOSAR seam (§4): it lets an
  AUTOSAR-defined service interface be consumed from an Apex application without a commercial Adaptive stack
  licence, which is the *compatibility* claim Apex makes for it - and it is tooling-level, not conformance-tested.
  **WebRTC and the connector list are vendor page text (read 2026-12-26); no interoperability test report is public.**
- **Apex.Alan**: the current page sells **process, not platform** - version control, artifact management, a
  scalable build cloud, variation and configuration management, and "bi-directional traceability from requirement
  to commit including tests and certification requirements". `ara::`-style platform APIs (execution management,
  communication, diagnostics, persistence, update management) appear on the **Grace/Ida** pages as Apex
  implementations of Adaptive concepts; they are not evidence of an Alan-held certificate or of AUTOSAR
  conformance testing. See §5 (premise dropped) and §4.
- Proprietary-vs-standard surface: the ROS 2 API shape is a de-facto standard surface; the executor
  configuration, monitor/threshold model and the Cert safety manual are Apex-specific. The escape hatch is
  asymmetric: *application code* ports relatively easily because it is ROS-shaped; the *safety case* does not
  port at all (§9).

## 4. Standards and conformance

Three verbs, kept separate:

| Claim | Correct verb | Evidence and date |
|---|---|---|
| ROS 2 API compatibility of Apex.Grace | **compatible** (vendor self-description; no conformance test suite exists for "ROS 2 compatibility") | [apex.ai/apexos](https://www.apex.ai/apexos), 2026-12-26 |
| AUTOSAR membership | **member** (organisational, not a conformance statement) | [apex.ai/post/we-joined-autosar](https://www.apex.ai/post/we-joined-autosar), 2020 |
| SOME/IP / DDS connectivity in Apex.Ida | protocol **implementation, vendor-claimed**; no AUTOSAR/PSE5 conformance test result published | [apex.ai/apexida](https://www.apex.ai/apexida) |
| Apex.Alan "AUTOSAR Adaptive compliant" (older framing) | **no longer claimed** - the current page describes CI/CD and traceability services with no conformance statement; historically marketed as an Adaptive-compliant variant | [apex.ai/apex-alan](https://www.apex.ai/apex-alan), 2026-12-26; see §5 |
| ISO 26262 process/product grade | see §5 — this is the one with an assessor named, and a number that moved | [apex.ai/apexos](https://www.apex.ai/apexos) vs [apex.ai/infineon](https://www.apex.ai/infineon) |

**What `we-joined-autosar` means for a ROS-2-derived stack - and what it does not.** Apex.AI joined AUTOSAR in
April 2020 ([we-joined-autosar](https://www.apex.ai/post/we-joined-autosar)). Membership buys participation in
specification drafting and access to specs; it certifies nothing and conformance-tests nothing. Its practical
significance here is that Apex sells *alongside* an AUTOSAR stack rather than *instead of* one - hence the ARXML
importer in Apex.Ida and the `ara::`-style API surface on the Grace/Alan side. Apex's own standards-facing
artefacts are **forks of the AUTOSAR-delivered CAPI/CAPICXX runtime** (`capicxx-core-runtime`,
`capicxx-someip-runtime` in the ApexAI GitHub org), i.e. Apex consumes AUTOSAR reference code as an
implementation starting point; that is the direction of travel, not "Apex implements AUTOSAR Adaptive".

**Did any Apex AUTOSAR Adaptive / PSE5 project get standardised? Found: no.**
Searching AUTOSAR and Eclipse SDV material on 2026-12-26 turned up **no AUTOSAR PSE (Premeasurement for Software
Ecosystem) package, standardised or in draft, that names Apex.AI as author or contributor**, and no Apex-branded
Adaptive Platform release. Apex's AUTOSAR work remains *member participation + its own compatibility tooling*,
while the AUTOSAR direction in 2024-2026 (PSE packages, AUTOSAR Core, cloud/CI alignment) is being driven by the
volume OEM/Tier-1 cluster. Cross-reference D09/D59 for the PSE census view. One naming hazard worth recording:
**`autosar.io` is not the standardisation body (`autosar.org`)** - it is a commercial product domain (see the
PopcornSAR PARA entry in the Rust section), and a reader who conflates the two will upgrade a vendor product page
to a standards claim.

## 5. Certification and safety posture — the ASIL B vs ASIL D conflict

**This is the register's flagged conflict and here is how the primary pages actually read on 2026-12-26.**

- **Today's Apex.OS product page says ASIL B.** Verbatim, [apex.ai/apexos](https://www.apex.ai/apexos) as
  fetched 2026-12-26: **"Certified to ISO 26262 ASIL B, available as Apex.OS Cert."** The Apex.Grace product page
  [apex.ai/apexgrace](https://www.apex.ai/apexgrace) says **"Certified to ISO 26262 ASIL B."** Neither page gives
  a certificate number, an assessor name, a date, or which revision of ISO 26262 was applied.
- **The company page says ASIL D on the same day — the conflict is inside apex.ai, not across time.**
  [apex.ai/about](https://www.apex.ai/about), read 2026-12-26, states of Apex.Grace: **"It is safety-certified to
  ISO 26262 ASIL D."** So the same component is ASIL D on /about and ASIL B on /apexgrace and /apexos, on one
  domain, on one date. The /apexgrace page even refers further down to a strongly typed storage client API "for
  **ASIL-D safety-certified applications**". By contrast [apex.ai/apexida](https://www.apex.ai/apexida) and
  [apex.ai/apex-alan](https://www.apex.ai/apex-alan) carry **no ISO 26262 / ASIL / assessor statement at all**,
  and [apex.ai/defense-software](https://www.apex.ai/defense-software) lists "CERTIFICATIONS: ISO 26262 -
  Functional safety / ISO/SAE 21434 - Cybersecurity / ISO 27001 - Information security" with no number, assessor
  or date. **The register's L05-vs-L09 disagreement is therefore a vendor-internal inconsistency to be recorded
  as such, not old-claim-versus-new-claim.**
- **The scope qualifier neither census layer captured.** Apex's own blog post
  [AUTOSAR and ROS 2 for Software-Defined Vehicle](https://www.apex.ai/post/autosar-and-ros-2-for-software-defined-vehicle)
  (May 11 2022, updated Feb 13 2023), verbatim: **"Apex.OS* is certified by TÜV Nord as a Safety Element out of
  Context (SEooC) up to ASIL D according to the ISO 26262 standard, and Apex.Middleware* is planned to be
  certified to the same safety level in 2023."** Three consequences: (a) **TÜV NORD is named as assessor by the
  vendor itself**, not only by partners; (b) the certified object is an **SEooC** - assessed *out of context*, so
  the OS below, the integration above, and every operating-environment assumption are inherited by the customer;
  (c) "**up to ASIL D**" is capability phrasing, and the middleware (today's Apex.Ida) was only *planned* for the
  same level - no public evidence that step ever completed.
- **The current release post places the independent assessment in the future.** Apex.OS 26-08
  ([blog](https://www.apex.ai/post/apex-os-26-08-building-the-foundation-for-series-production), posted Sep 23,
  updated Oct 7): "The latest Apex.OS release also **completes the core product-certification package** needed for
  the next stage of automotive deployment. The safety manual, safety mechanisms, and full validation activities
  are complete, providing the evidence and documentation **needed to support the next phase of independent product
  assessment**"; and "Product certification is founded on an independent assessment, which is an essential step
  toward series-production readiness." The same post says Apex.OS "now **fully complies** with industry-standard
  quality management processes applied to our product" - *compliance* language, not certification. For the 26-x
  product line, then, the evidence package is finished and the independent assessment is the next phase; the
  historical ASIL D statement attaches to the pre-rename 2022-era Apex.OS (now Apex.Grace) SEooC.
- **Apex.Alan - separate certificate: none found.** The census premise that Apex.Alan is the AUTOSAR-Adaptive-compliant
  variant with its own certificate is **not supported by the current page**.
  [apex.ai/apex-alan](https://www.apex.ai/apex-alan) describes an integration/build/delivery environment - version
  control, artifact management, scalable build cloud, variation and configuration management, "bi-directional
  traceability from requirement to commit including tests and certification requirements", "from code to vehicle
  in days instead of months" - i.e. CI/CD plus process services, with no AUTOSAR Adaptive conformance claim and
  no certificate reference. **No Apex.Alan certificate distinct from Apex.Grace's was found; none is claimed.**
- **Older vendor and partner material says ASIL D.** [apex.ai/infineon](https://www.apex.ai/infineon)
  (2023-03-16): "Apex.Grace, formerly known as Apex.OS, is the first complete SDK for software-defined vehicles
  (SDV) certified to ISO 26262 **ASIL D**". Green Hills' joint announcement (2022-01-05) per the same claim
  family: "Apex.OS Cert is **TÜV Nord certified for ISO 26262 ASIL D**". Apex.AI's own AWF/TSC talk (April 2021)
  describes "~100 artifacts submitted to third party auditor (**TÜV NORD**) for ISO 26262 **ASIL D** compliance"
  ([PDF on openadx.eclipse.org](https://openadx.eclipse.org/resources/Apex.AI_How-Apex.AI-Certified-ROS-2-According-to-ISO-26262-ASIL-D_(AWF-TSC-April-2021).pdf)).
- **No certificate reference is public.** As of 2026-12-26 **no TÜV NORD certificate number, issue date, scope
  statement or validity for any Apex component could be found in the TÜV NORD certificate database or anywhere
  else public.** So the honest statement is: *vendor claims ISO 26262 certification with TÜV NORD as assessor;
  the grade the vendor prints today is ASIL B; the grade it printed in 2021–2023 material is ASIL D; no public
  certificate reference exists for either.*
- **What the evidence supports, stated carefully.** There is one dated, specific, vendor-published certification
  statement (2022: TÜV NORD, SEooC, "up to ASIL D") and one current product-page grade (ASIL B), with the vendor's
  own September/October 2026 release post describing independent product assessment as still ahead. **No public
  certificate reference supports any Apex grade.** A procurement-side conclusion: treat Apex's safety claim as an
  *assessor-named but unreferenced SEooC claim whose published grade is unstable*, and require the certificate and
  safety manual under NDA before repeating either number in a safety case.
- **Apex.OS Cert as a SKU** is a useful signal: Apex sells certification as an *add-on bundle* (Grace + Ida +
  safety artefacts + safety manual), not as a separate certified binary with its own certificate ID. A safety
  manual's assumptions are the customer's problem; the public pages do not enumerate them.
- **FMEDA**: none published; FMEDA applies to hardware, and Apex is software — the relevant public absence is a
  **safety analysis report / safety manual**, neither of which is downloadable.

## 6. Hardware and OS reach

The **Apex.Ida product page publishes the OS matrix explicitly** (read 2026-12-26): "Embedded software stack in the
vehicle - Real-time operating system: **QNX, GHS INTEGRITY, eSOL eMCOS, SYSGO PikeOS, Linux RT**", above
"Freedom of choice of SoC, supports ARM, x86, GPU", with Apex.Grace as framework layer and Apex.Ida as transport
layer. Note two things: PikeOS (D03) and INTEGRITY (D02) appear as *supported hosts*, i.e. Apex positions itself
above the certified kernel rather than as a competitor to it; and no hypervisor/guest or MCU target is listed.

Named targets from the release posts (primary, dated):
- **Apex.OS 26-08**: adds **Renesas R-Car V4M with QNX OS for Safety 2.2 on aarch64** "supporting automotive ADAS
  applications", plus **Bosch Rexroth ORC2 ECU with QNX 7.1 on aarch64** for agriculture; major QNX boot-time
  performance work; UDS services 0x28 CommunicationControl, 0x11 ECU Reset, 0x34 RequestDownload.
- **Apex.OS 26-02**: adds **NVIDIA Jetson AGX Orin (JetPack 6.2.1)**.
- Partner announcements: Infineon **AURIX TC3x** integration, 2023-03-21
  ([embeddedcomputing](https://embeddedcomputing.com/application/automotive/vehicle-networking/infineon-and-apexai-collaborate-to-integrate-the-aurix-tc3x-microcontroller-and-apexgrace-to-accelerate-the-development-of-software-defined-vehicles));
  Green Hills INTEGRITY, 2022-01-05; QNX collaboration (recent, on
  [apex.ai/in-the-press](https://www.apex.ai/in-the-press)).
Note what an AURIX collaboration is and is not: AURIX TC3x is a **Classic-embedded** safety MCU and the ROS-2-style
Apex.Grace runtime is a Linux-class userspace framework; the announced item is an integration for SDV
development, not Apex.Grace running as certified software on the TC3x. BSPs and their support status are NDA;
no public BSP matrix exists. Moving to a new SoC generation is therefore an un-quotable exercise from public
material — it requires a vendor statement.

## 7. Licensing and commercial terms

- **Apex.Grace / Apex.Ida / Apex.Alan / Apex.OS Cert**: proprietary commercial SDK, NDA-gated evaluation,
  source availability by contract, per-programme rather than published price. No public price list.
- **Eclipse iceoryx** (the IPC core Apex.AI originated and donated): **Apache-2.0**, Eclipse Foundation project,
  now **maintenance-only** (classic last release v2.0.8, 2026-05-19) and superseded by iceoryx2 - all detailed in
  **D17**, not re-derived here. D17 also records the two governance facts that matter commercially: the Eclipse
  project entry lives under the stale key **`technology.iceoryx`** (registrar `latest_release_name` still says
  "iceoryx classic 2.0.0 (Blueberry)"; **no iceoryx2 release was ever registered**), and
  **`eclipse-iceoryx/iceoryx-automotive-soa`** - the `ara::com`-shaped binding Apex's AUTOSAR positioning leans
  on - opens with "This repository is not maintained" and "is not a production-ready binding. If a complete
  `ara::com` binding is needed, please contact the AUTOSAR foundation and become a member". **Do not build an
  Adaptive-compatibility argument on that repo.** (Both upstream repos *do* publish GitHub release assets -
  verified 2026-12-26 via the releases pages, ten expanded-asset lists for iceoryx2 v0.7.0 through v0.11.0 -
  unlike the closed Apex SDKs, which publish nothing.)
- **Eclipse iceoryx2**: **Apache-2.0 OR MIT** (dual, per D17), but *not an Apex.AI artifact* - it comes from
  **ekxide GmbH** (Alice Abadszwili / Mathias Krause lineage); Apex.AI is one of several backers. Census record
  SW-L05-010 (v0.11.0 current) has this right and D12 does not claim iceoryx2 as Apex IP.
- **PseZ**: **could not be confirmed as a public Apex.AI artifact at all.** No row in `registers/software.csv`
  mentions it (verified, §12), no `ApexAI/psez` repository exists in the GitHub org listing read 2026-12-26, no
  apex.ai product/nav item carries the name, and web searching that name returns unrelated results. So the
  licence question cannot be answered from public material: **not found is the answer**, and the study's earlier
  framing of PseZ as "Apex's open AUTOSAR-Adaptive-compatibility layer" is itself unverified rather than
  established.
- **Apex.Crypto**: **not an Apex.AI product** - the current site nav enumerates exactly "Apex.OS, Apex.Grace,
  Apex.Ida, Apex.Alan, Apex.OS for V&V" and the footer trademark set contains no Apex.Crypto (read 2026-12-26);
  searching the name returns Salesforce's "Apex Crypto" global class and an FCA warning for an unrelated
  "Apex Crypto Global". **The layer scope's attribution is an error, recorded in §12.** No Apex cryptographic component
  - open or closed - could be evidenced.
- **Commercial terms**: no public price list, no public EULA text, evaluation under NDA. The licensing split that
  *is* evidenced is: **open = the IPC lineage Apex donated (Apache-2.0); closed = everything carrying the safety
  claim (Grace, Ida, Alan, Cert)**. There is no open safety-relevant Apex artifact.

## 8. Adoption evidence — is it in a series-production car?

**No series-production passenger vehicle is evidenced in public material as *shipping* an Apex component as of
2026-12-26 - but the closest thing to it is now dated and named: a Tier-1 selection "with production intent"
announced 2026-01-27.** The distinction matters: "production intent" and "newly awarded production programs" are
programme-stage language, not an in-field vehicle statement, and neither names a car model. What is public, with
sourcing quality:

| Claim | Quality | Status |
|---|---|---|
| **HL Klemove (HKL)**, Korean ADAS Tier-1, selects Apex.AI as middleware partner - "with production intent", supporting "newly awarded production programs for Highway Assistance and Parking Assistance", "expected to span a multi-year deployment" | **vendor press release, Palo Alto, January 27, 2026** ([apex.ai/press-release/...hl-klemove...](https://www.apex.ai/press-release/apex.ai-chosen-as-strategic-middleware-software-partner-for-hl-klemove%E2%80%99s-next-generation-adas-controllers)); trade pickup S&P Mobility Tech Insights 2026-01-29 | **Strongest automotive claim Apex has, and it is still a design win, not a shipping car.** The release says "safety-certified middleware platform" **without naming an ASIL grade, a component, or a certificate reference** |
| **ivis** (Korean cockpit/cluster SW house) named "strategic technology partner for Apex.AI in the Korean region" | vendor press-release listing ([/press-releases](https://www.apex.ai/press-releases)) | **MOU only** - and the vendor page carries an incomplete date stamp ("Seoul, Korea, Palo Alto, California - May 27th", no year in the rendered text), which is itself an evidence-quality note |
| **MOIA** (VW ride-hailing) pilot | vendor success story page ([apex.ai/moia](https://www.apex.ai/moia)) | announced/pilot, ride-hailing fleet - not series production software content |
| **Tier IV / Autoware** | vendor page ([apex.ai/tieriv](https://www.apex.ai/tieriv)) | integration/ecosystem, shuttle-level |
| **AGCO**, **KRONE & LEMKEN** (off-highway ag) | vendor pages ([/agco](https://www.apex.ai/agco), [/krone-lemken](https://www.apex.ai/krone-lemken)) | **the strongest production story Apex can evidence today** - tractors/harvesters are series products, but low volume and not passenger-car ASIL regimes |
| **Brunswick** (marine) | vendor page ([/brunswick](https://www.apex.ai/brunswick)) | production in boats, outside ISO 26262 |
| **Infineon AURIX TC3x integration** | partner press, 2023-03-21 | collaboration/demo-grade |
| **Defense / UGV / "Physical AI"** | current site sections ([/defense-software](https://www.apex.ai/defense-software), [/MDO-software-and-AI](https://www.apex.ai/), nav read 2026-12-26) | positioning; the defense page claims a team background "from DARPA challenges to series production" - a résumé statement, not a programme disclosure |

`adoption_grade`: **niche / design-win only** — production in off-highway and marine volumes, an ADAS Tier-1
selection with production intent (HL Klemove, 2026-01-27), and **no confirmed in-field passenger-car series program**.

**Corporate status — the LG question resolved.** Apex.AI was **not acquired by LG Electronics**. LG Electronics
made a **strategic investment**, announced **2025-02-20/21** — "LG Electronics participated as the first
strategic investor (SI) in Korea" ([매일경제 / mk.co.kr, 2025-02-21](https://www.mk.co.kr/en/business/11247279))
— following an earlier **MOU-based strategic collaboration** dated **2024-12-18** (Seoul, Apex.AI/LG joint
announcement, "December 18" in the vendor text). `L05-013` itself lists LG among **thirteen investors** — i.e. the
active row already encodes *investor*, while its `design_losses` field then says "lost independence after the LG
acquisition", contradicting the same row. the L09 layer is the origin of the error: retired duplicate `L09-054`
asserts "acquired by LG Electronics (announced 2022)", which is **wrong on both the transaction type and the
year**. No acquisition, merger or change-of-control for Apex.AI is publicly announced anywhere read on
2026-12-26; the Korea activity since (ivis MOU, HL Klemove selection, Korean-language media kit) reads as channel
expansion under an investor relationship, not as ownership.

## 9. Lock-in mechanics

1. **The certified artefact is the licence.** Whatever assessment evidence exists is tied to a specific Apex
   build with a public version invisible to the census. Leaving means re-doing the argument for a different
   runtime under ISO 26262-6/-8, with your own assessor budget.
2. **NDA-only SDK with marketing-only versioning.** Releases are named in blog posts (25-08 … 26-08, §2) but there
   is no public changelog, tag, download or version-to-certificate binding, so you cannot audit what you are exposed
   to before buying, and you cannot date your own safety case against a verifiable release boundary.
3. **ROS 2-shaped API is a genuine partial hedge.** Application code is portable to stock ROS 2 (at the cost of
   losing the executor/monitor semantics and the safety manual), which is why lock_in is scored **high on the
   evidence axis but not total on the code axis**.
4. **Partner-ecosystem coupling**: INTEGRITY/QNX/AURIX integration paths are per-deal, not per-catalogue.

## 10. Integration risk and known failure modes

- **Claim drift is the headline risk**: the vendor's certified grade moved between pages without a public
  explanation (§5). For a procurement, the ASIL number in a datasheet must be pinned to a certificate
  reference; Apex's is not.
- **Contributor concentration / bus factor**: the Apex.Grace/Ida/Alan core is **closed source**, so no commit
  graph, no contributor list, no issue backlog exists for the artifact that carries the safety claim - **bus factor
  is not determinable from public material** (recorded as not-found, not guessed). The measurable proxies are:
  (a) the *open lineage* Apex originated - per **D17**, Eclipse iceoryx shows **10 committers and 0 outside
  contributors**, heavily Apex.AI/ETAS-weighted, which is a textbook concentrated-maintenance profile and is the
  closest public read on how Apex actually staffs; (b) the **ApexAI GitHub org** (~30 repos, read 2026-12-26)
  publishes tooling and the capicxx forks but **not the product**, so the org's activity cannot be used as a
  health proxy for Apex.Grace; (c) the company's public identity is concentrated on two named founders
  (**Jan Becker, P-L05-001**; **Dejan Pangercic, P-L05-004**), with Becker as the sole quoted executive across the
  2025-2026 press releases read here (LG, HL Klemove, ivis). No public filing gives headcount.
- **Strategic drift as a risk signal**: post-2024 the company repositioned toward "Physical AI", robotics, UGVs
  and defense alongside automotive (current nav: Automotive / Agriculture / Medical / Physical AI / Defense,
  read 2026-12-26). That is a rational response to automotive AD volume not materialising, but for a buyer it
  means the roadmap priority for the *automotive* certification path is not guaranteed by the company's own
  public framing - and the September/October 2026 release post still describes independent product assessment as
  the *next* phase (§5).
- **Practice reports**: practitioner complaints in the ROS 2 ecosystem centre on version churn and real-time
  determinism of stock ROS 2 — which is Apex's pitch, not a criticism of Apex. Independent, named post-mortems
  of Apex integrations are not public; the strongest third-party quality evidence is tool-vendor case studies
  (Axivion) rather than customer engineering reports.

## 11. Alternatives and the actual trade

- **Stock ROS 2 + Eclipse iceoryx/iceoryx2 + your own safety case** — free, open, and you own the assessment
  cost; this is what Tier IV/Autoware-derived programs effectively do.
- **QNX OS for Safety / Green Hills INTEGRITY** (D01/D02) — a kernel with a public certificate number and a
  long production record, but no ROS 2 programming model; you bring the middleware.
- **AUTOSAR Adaptive commercial stacks (ETAS RTA-VRTE, Vector VENOVA — D07/D37/D38)** — the path volume OEMs
  chose, with standards conformance and established production programs.
The honest axis: **Apex wins on the ROS-2-to-safety-case bridge and loses on production evidence and
transparency.** If the middleware must be in a passenger car with an OEM's safety argument, the OEMs have
generally bought a kernel certificate plus their own middleware qualification, not an Apex bundle.

## 12. Open questions / census conflicts

**The five register claims the dossier set out to resolve, resolved:**
1. **ASIL D vs ASIL B** - both are vendor statements and both are current on the same domain on the same date:
   `/about` says ASIL D, `/apexos` + `/apexgrace` say ASIL B, `/apexida` + `/apex-alan` say nothing. The dated
   2022/2023 source names **TÜV NORD** and an **SEooC "up to ASIL D"** scope. **This is not old-claim-vs-new-claim;
   it is vendor-internal inconsistency.** No certificate reference supports either number (§5).
2. **"Acquired by LG Electronics (announced 2022)"** - **false.** MOU 2024-12-18; **strategic investment announced
   2025-02-20/21**; LG is one of thirteen investors, already listed that way in `L05-013`.
3. **`we-joined-autosar`** - membership (April 2020) only. **No Apex-authored AUTOSAR PSE/PSE5 package was found
   standardised**; Apex's standards-facing artefacts are capicxx forks plus an ARXML importer, and the
   `iceoryx-automotive-soa` `ara::com` binding it leans on is archived and self-described as not production-ready
   (§4, §7).
4. **PseZ rows** - **confirmed zero**, and worse than a coverage gap: the artifact itself is not discoverable
   publicly (§7, §12.5 below).
5. **Apex.Alan certificate** - **dropped.** No separate certificate is claimed or found; the current page describes
   CI/CD + integration/traceability services with no ASIL or AUTOSAR-conformance claim (§5).

**Register corrections this dossier can support:**
1. **`SW-L05-019.version` is a defect.** It reads "vendor does not publish a public version number or release
   cadence"; Apex.AI's own blog publishes **Apex.OS 25-08, 25-11, 26-02, 26-08** release posts. Suggested value:
   "Date-based YY-MM release train evidenced publicly (25-08, 25-11, 26-02, 26-08); no public changelog, tag,
   download, or version-to-certificate mapping". The *substance* of the original note - you cannot tie a grade to
   a build - survives; the absolute claim does not.
2. **`L05-013` (and retired duplicate `L09-054`): drop the LG *acquisition* framing**, and fix
   `L05-013.design_losses` which says "lost independence after the LG acquisition" while `L05-013.ownership`/
   `investors` correctly lists LG as one of thirteen investors. Retire-against-`L09-054.ownership`
   ("acquired by LG Electronics (announced 2022)").
3. **`SW-L05-019.certification`**: keep "certificate not public" (correct), and restate the ASIL claim as: *"vendor
   claims ISO 26262 certification with TÜV NORD as assessor (2022/2023 SEooC 'up to ASIL D'); product pages on
   2026-12-26 print ASIL B while /about prints ASIL D; no public certificate reference found for either grade."*
   The existing `conflicts_seen` note ("unresolved - L09 read the current product page (ASIL B), L05 read company
   material (ASIL D)") should be amended: both numbers appear on the vendor's own *current* pages.
4. **`SW-L05-019` / `L05-013` design_wins: add HL Klemove (2026-01-27)** - Tier-1 ADAS middleware selection
   "with production intent" for newly awarded Highway/Parking Assistance programs, multi-year expected. Grade it
   **design win with production intent**, not in-production, and not a certification reference.
5. **Census gap — PseZ has zero rows.** Verified: no row in the consolidated register (1,332 rows / 1,261 active)
   mentions PseZ in any field. **An empty section is a finding, not a defect to paper over** - but note the gap is
   double: on 2026-12-26 no `ApexAI/psez` repository, no apex.ai page, and no third-party mention could be located
   either. So the correct census action is either (a) record PseZ with `evidence_grade: C`, "public status
   unverified", and a pointer to where it was seen, or (b) remove it from the study's expectation list as a
   mis-attributed name. Silent absence is the wrong outcome either way.
6. **Attribution error — "Apex.Crypto" is not an Apex.AI component** (site nav, trademark list, GitHub org and
   search all fail to corroborate it; §7). Nothing in the register should carry it. If a crypto component is
   intended, the nearest real candidates are Apex's `Apex.Ida` security features or unrelated third-party projects.
7. Retired duplicate ids `SW-L09-037` (product) and `L09-054` (entity) were merged into the active rows
   (confirmed via `merged_from` on both active records); this dossier cites active ids only, and names the retired
   ids here once, as required.

**Open questions:**
- The **certificate itself**: number, issue date, scope statement, ISO 26262 revision (2018 presumed, Edition 3
  pending), and whether it covers Apex.Grace alone or the Apex.OS Cert bundle. Requires a TÜV NORD certificate
  register lookup with a browser session (the April-2021 AWF PDF that plausibly carries the reference is
  Flate-compressed and returned no extractable text at the study cut-off) or a customer NDA request.
- **Why the published grade differs across pages of the same site on the same day** - process-capability vs
  product-certification scope, or an un-updated marketing page; unconfirmable from public material.
- **Apex.Ida's own assessment status**: the 2022 text said Middleware was "planned to be certified ... in 2023";
  the current Ida page states no grade. Did that certification happen? No public answer.
- Public **headcount / contributor concentration** for Apex.AI (private company, closed core) - bus factor stays
  not-determinable.
- Whether the **HL Klemove programs** reach SOP, on which ECU/SoC, and with which Apex component named - the single
  highest-value follow-up, since it would move `adoption_grade` from *design win* to *in production*.
- **PseZ / Apex.Crypto** existence as study-described artifacts (see 5, 6).

## Rust-in-the-car reality check (part 2 of the dossier question)

Cross-reference **D33 (`SW-L11-002` / `SW-L06-008`, Ferrocene/Ferrous Systems)** for the toolchain-side
certification detail — it is not re-derived here. The census-relevant summary:

- **Rust in a safety context is *toolchain-qualified*, not *deployed in a car*, as far as public evidence
  reaches.** Ferrocene carries a TÜV SÜD qualification, certificate ref `Z10 123030 0001 Rev. 00`
  (ISO 26262 ASIL D / TCL 3 for the *compiler tool*; issued 2023-10-30), plus IEC 62304 Class C (2025-01-14),
  a TÜV SÜD-certified **core library subset** at IEC 61508 SIL 2 / ISO 26262 **ASIL B** (announced 2025-12-03),
  and EN 50716:2023 (26.11.0, 2026-12-17) — all per D33, read there as primary documents.
- **No OEM or Tier-1 series-production ECU is publicly named running Ferrocene-qualified Rust** (D33 §8). The
  closest automotive artefact is the **Red Hat In-Vehicle OS × Ferrocene** collaboration (2026-10-13), whose own
  text says full GA is "planned for the second half of 2027, aligned with safety-certified Red Hat In-Vehicle
  Operating System releases" — i.e. the OS itself is not yet certified.
- **Apex.AI and Rust**: the Apex stack is C++ (ROS 2 lineage). iceoryx2 — the successor IPC, from ekxide — is
  **written in Rust** and is Apache-2.0, which is the strongest "Rust in the automotive data plane" fact in this
  register (`SW-L05-010`), but it is a **project status, not a car**. See D17.
- **Rust on a trip core**: T-Head/Alibaba, BMW's OS9 and Mercedes plans mention Rust-family components in press
  material; where this register has rows (`SW-L01-007`, `SW-L01-024`) the Rust content is **reported in trade
  press without a certification reference** and must not be upgraded to a safety claim.
- **Vendor *adoption announcements* are intent, not deployment (dated).** **ETAS**, 2024-10-10, Stuttgart: "ETAS
  pioneers the future of automotive software development with the adoption of the Rust programming language **for
  future embedded software**", with "Future integration into ETAS portfolio" - a two-year-old *intent* statement
  with no qualified deliverable attached
  ([etas.com press release](https://www.etas.com/en/about-etas/press-room/press-releases/etas-pioneers-the-future-of-automotive-software-development-with-the-adoption-of-rust/)).
  **Elektrobit** publishes the same case as an engineering blog (thought-leadership grade). Neither carries a
  certificate reference.
- **A Rust *platform core* is now being sold - by a third party, with no certificate reference.** **PopcornSAR
  "PARA"** is marketed as a "full-stack AUTOSAR Adaptive Platform, **based on AUTOSAR R25-11**", providing the
  Functional Clusters (`ara::ccm/phm/sm/tsync/ucm`, SOME/IP + DDS) "through the standard C++ ara:: API **on a
  platform core written in Rust**", with "Memory-safe Rust core" as an explicit selling point and Linux/QNX
  targets, labelled "New" on a 2026-12-26 read
  ([autosar.io/en/products/para](https://autosar.io/en/products/para)). Two cautions: the page states **no ASIL
  grade, no assessor and no certificate**, so it is a *product claim* about memory safety - exactly the category
  this dossier refuses to upgrade; and the domain is **autosar.io, not the AUTOSAR Partnership's autosar.org**, so
  "AUTOSAR" in that URL must not be read as standards endorsement.
- **Language-readiness work is community-grade and unfinished.** **arewesafetycriticalyet.org** maintains an
  "ISO 26262 vs. Rust Gap Analysis" that walks ISO 26262 **Part 6** clause by clause; its own tables show items
  like complexity enforcement/tooling as ready but **coding-guideline work and language-subset items "in progress"**
  ([docs/iso26262](https://arewesafetycriticalyet.org/docs/iso26262/)). Governance structures exist on the open-source
  side - Eclipse SDV has a **Rust SIG** and a **Functional Safety Committee** (project pages, read 2026-12-26) -
  but a SIG is not a certificate and the Safe-Rust subset has no ISO/IEC language standard to conform to (Rust has
  no ISO standard; D33 flags the same conformance gap).
- **Adoption is measurable but small - the best quantitative anchor in this dossier.** The Eclipse SDV **"State of
  Automotive Software Development" report** (fielded **Q4 2025**, "over 450 automotive development professionals
  worldwide") reports **Rust usage at 11%, up 2 percentage points year over year**, while Python - the language of
  the AI/ML wave - is at **48%, +12pp and now ahead of C++**
  ([eclipsesdv.org, 2026 report](https://eclipsesdv.org/news/2026-state-of-automotive-software-development-key-insights-from-the-report/)).
  That is the honest scale of Rust in automotive engineering as of this survey: a low-teens minority language,
  growing slowly, in a field of 450+ self-reported professionals - **usage, not certification, and not
  series-production content**.
- **Verdict for the study**: as of 2026-12-26, "Rust is in a production car" is **not supported** by any
  public, citable, certificate-or-OEM-disclosure evidence for a series passenger vehicle. What is supported is:
  a qualified toolchain (Ferrocene, D33), a certified library subset, an open-source Rust data-plane project under
  Eclipse governance (iceoryx2, D17), a vendor product page with a Rust core and no certificate (PopcornSAR PARA),
  adoption announcements with dated GA plans (ETAS 2024-10-10; Red Hat In-Vehicle OS, H2 2027), and an 11%
  survey-level usage figure. Anything stronger is a demo or a talk. Note the symmetry with the Apex finding:
  **both** the C++ safety story (Apex) and the Rust safety story (Ferrocene et al.) currently rest on
  assessor-named claims whose *deployed-in-a-series-car* leg is absent from public evidence.

## Sources

Primary (vendor / project pages), all read 2026-12-26:
1. Apex.OS product page — https://www.apex.ai/apexos ("Bundle of Apex.Grace and Apex.Ida"; **"Certified to ISO 26262 ASIL B, available as Apex.OS Cert"**; executor/monitor/connector/interface-importer detail)
2. Apex.Grace — https://www.apex.ai/apexgrace
3. Apex.Ida — https://www.apex.ai/apexida
4. Apex.Alan — https://www.apex.ai/apex-alan
5. Apex.OS for V&V — https://www.apex.ai/vandv
6. Apex.AI / Infineon (2023-03-16) — https://www.apex.ai/infineon ("Apex.Grace, formerly known as Apex.OS ... certified to ISO 26262 ASIL D")
7. Apex.AI "We joined AUTOSAR" — https://www.apex.ai/post/we-joined-autosar
8. Apex.AI about / success stories — https://www.apex.ai/about, /moia, /tieriv, /agco, /krone-lemken, /brunswick, /defense-software, /ugv, /physical-ai
9. Eclipse OpenADX-hosted Apex.AI AWF/TSC talk (April 2021) — https://openadx.eclipse.org/resources/Apex.AI_How-Apex.AI-Certified-ROS-2-According-to-ISO-26262-ASIL-D_(AWF-TSC-April-2021).pdf
10. Eclipse iceoryx2 — https://github.com/eclipse-iceoryx/iceoryx2 ; Eclipse iceoryx — https://github.com/eclipse-iceoryx/iceoryx

Secondary (trade press / partner):
11. Infineon–Apex.AI AURIX TC3x integration, embeddedcomputing.com, 2023-03-21 — https://embeddedcomputing.com/application/automotive/vehicle-networking/infineon-and-apexai-collaborate-to-integrate-the-aurix-tc3x-microcontroller-and-apexgrace-to-accelerate-the-development-of-software-defined-vehicles
12. LG Electronics strategic investment in Apex.AI, Maeil Business (mk.co.kr), 2025-02-21 — https://www.mk.co.kr/en/business/11247279
13. Green Hills / Apex.AI joint announcement, 2022-01-05 (Apex.OS Cert TÜV NORD ASIL D claim) — partner press
14. Apex.AI press release, Palo Alto, January 27, 2026 (HL Klemove selection, "with production intent", newly awarded Highway/Parking Assistance programs) — https://www.apex.ai/press-release/apex.ai-chosen-as-strategic-middleware-software-partner-for-hl-klemove%E2%80%99s-next-generation-adas-controllers
15. Apex.AI press-release listing (ivis MOU text, undated "May 27th" stamp; product nav) — https://www.apex.ai/press-releases
16. Apex.AI blog index (Apex.OS 25-08 / 25-11 / 26-02 / 26-08 release posts) — https://www.apex.ai/blog
17. Apex.OS 26-08 release post, Sep 23 2026 (updated Oct 7) — https://www.apex.ai/post/apex-os-26-08-building-the-foundation-for-series-production
18. Apex.AI "AUTOSAR and ROS 2 for Software-Defined Vehicle", May 11 2022 / updated Feb 13 2023 (TUV Nord SEooC "up to ASIL D") — https://www.apex.ai/post/autosar-and-ros-2-for-software-defined-vehicle
19. Apex.AI /about (ASIL D company-page claim, same-day read) — https://www.apex.ai/about
20. HL Klemove selection, trade pickup: S&P Global Mobility "Autotech Insight", 2026-01-29 — https://autotechinsight.spglobal.com/news/5286356/hl-klemove-selects-apexai-as-middleware-supplier-for-next-generation-adas-controllers
21. ETAS Rust adoption press release, Stuttgart, 2024-10-10 — https://www.etas.com/en/about-etas/press-room/press-releases/etas-pioneers-the-future-of-automotive-software-development-with-the-adoption-of-rust/
22. PopcornSAR PARA (Rust-cored AUTOSAR-Adaptive-style platform, "based on AUTOSAR R25-11", no ASIL grade or certificate) — note the domain is **autosar.io, NOT the AUTOSAR Partnership's autosar.org**, read 2026-12-26 — https://autosar.io/en/products/para
23. Eclipse SDV "2026 State of Automotive Software Development" (survey fielded Q4 2025, 450+ respondents; Rust 11% +2pp YoY, Python 48% +12pp), read 2026-12-26 — https://eclipsesdv.org/news/2026-state-of-automotive-software-development-key-insights-from-the-report/
24. "ISO 26262 vs. Rust Gap Analysis", arewesafetycriticalyet.org (community work product; Part 6 clause walk; coding guidelines "in progress"), read 2026-12-26 — https://arewesafetycriticalyet.org/docs/iso26262/
25. Eclipse SDV project pages (Rust SIG, Functional Safety Committee), read 2026-12-26 — https://eclipsesdv.org/
26. Eclipse project record for the iceoryx lineage (`technology.iceoryx`; stale `latest_release_name`), read 2026-12-26 — https://projects.eclipse.org/projects/technology.iceoryx
27. GitHub release-asset checks, read 2026-12-26: https://github.com/eclipse-iceoryx/iceoryx/releases (v2.0.8) and https://github.com/eclipse-iceoryx/iceoryx2/releases (v0.7.0 -> v0.11.0) — both publish assets; the closed Apex SDKs publish nothing
28. ApexAI GitHub organisation repo inventory (capicxx forks; no `psez` repo; no Apex.Crypto), read 2026-12-26 — https://github.com/orgs/ApexAI/repositories
29. Census register, read 2026-12-26: `registers/software.csv` and `registers/entities.csv` rows `SW-L05-019`, `L05-013`, `SW-L05-010` (retired `SW-L09-037`, `L09-054` reached via `merged_from`)
30. Cross-dossier (read-only, not duplicated): `dossiers/D33-ferrocene-rust.md` for Rust toolchain certificate references; `dossiers/D17-zenoh-iceoryx.md` for iceoryx/iceoryx2 licences, Eclipse governance, contributor counts and the archived `iceoryx-automotive-soa` repo

**Evidence-quality note:** apex.ai runs on Wix, so automated fetches can return bootstrap JSON instead of clean
article HTML; the page text quoted above was recovered from rendered readable sources plus keyword-window
extraction on 2026-12-26, and quotations are reproduced verbatim. The April 2021 AWF PDF (source 9) is
Flate-compressed and yielded no extractable certificate reference at the study cut-off — recorded as not-found,
not as absence of a certificate.

## Machine-readable summary
```yaml
id: D12
record: SW-L05-019 L05-013
artifact: Apex.OS (Apex.Grace + Apex.Ida), Apex.Alan, Apex.OS Cert
owner: Apex.AI Inc.
buildable: conditional
evidence_grade: B
cert_refs_found: "none public"
licence_model: "proprietary commercial SDK for Apex.Grace/Ida/Alan/Cert (NDA evaluation, no public versioning or pricing, no open safety-relevant Apex artifact); Apache-2.0 for the donated Eclipse iceoryx IPC lineage; iceoryx2 is Apache-2.0 OR MIT but ekxide-originated, not Apex IP; Apex.Crypto is not an Apex.AI product (mis-attribution)"
adoption_grade: "niche / design-win only — evidenced production in off-highway (AGCO, KRONE & LEMKEN) and marine (Brunswick), ride-hailing pilot (MOIA), Tier-1 ADAS selection with production intent (HL Klemove, 2026-01-27); no evidenced in-field series-production passenger car"
lock_in: high
open_questions:
  - "No public certificate number/date/scope for either the ASIL B or the ASIL D claim; TUV NORD certificate register was not searchable by automated fetch (AWF April-2021 PDF is Flate-compressed, no extractable reference)"
  - "Why apex.ai prints ASIL D on /about and ASIL B on /apexgrace and /apexos on the same date (2026-12-26)"
  - "Whether Apex.Ida (formerly Apex.Middleware) ever completed the certification that 2022 material said was planned for 2023"
  - "No public version/build mapping for the certified artifact - YY-MM release names exist in blog posts only"
  - "Apex.AI headcount and internal contributor concentration (bus factor) not determinable - core is closed; nearest proxy is the donated iceoryx lineage at 10 committers / 0 contributors"
  - "Whether the HL Klemove Highway/Parking Assistance programs reach SOP, on which SoC, and with which named Apex component"
  - "PseZ has zero census rows AND no discoverable public artifact; Apex.Crypto does not exist as an Apex.AI product"
```
