# ETAS RTA-CAR / RTA-OS / RTA-RTE — ETAS GmbH (Bosch group)

**Layer** L05/L03/L07 · **Census records** SW-L05-030, SW-L03-007, SW-L07-020 (cross-ref SW-L05-003 RTA-VRTE) ·
**As of** 2026-12-26 · **Confidence** medium

## 1. What it actually is

RTA-CAR is ETAS's AUTOSAR Classic Platform basic-software line. The product page's own definition is unusually
concrete about positioning rather than scope: "RTA-CAR is a compact, basic software for automotive series
production, **used in billions of ECUs worldwide**. It supports multiple OEMs, integrates with existing processes
and CI/CD pipelines" (etas.com/en/products-services/vehicle-software-platform/autosar-classic-profile-rta-car/,
pageId 5616475, fetched 2026-12-26). It is sold as the **AUTOSAR Classic Profile** of ETAS's "Vehicle Software
Platform (VSP) Suite" — the page H1 is "AUTOSAR Classic Software for ECUs" and the nav label is
"AUTOSAR Classic Profile (RTA-CAR)".

Named product objects that exist behind that label:

- **RTA-CAR** — the CP BSW bundle: OS, communication (page text names "communication (CAN, LIN, Ethernet), memory
  management, security, and diagnostics"), diagnostics, memory, security modules.
- **RTA-OS** — the AUTOSAR/OSEK OS. ETAS's own press line calls it "RTA-CAR's RTA-OS real-time operating system,
  **the smallest and fastest AUTOSAR OS in the world**" (NXP S32N7 release, 2026-01-09), and the memory pitch is
  attached to it: "**RTA-OS reduces memory usage up to 50%**, helping you manage growing memory demands on
  resource-constrained ECUs" (product page). Third parties confirm it is licensed separately: "ETAS offers RTA-OS,
  which is a real-time operating system currently used in many series production projects in the automotive
  industry. It is AUTOSAR compliant" (tasking.com partner page, undated).
- **RTA-RTE** — the run-time environment generator, explicitly named on the compliance page as a certified object
  (§5).
- **RTA-BSW** — module + configuration-tool layer under ISOLAR-B (tertiary source; see §3).
- **RTA-FBL** (flash bootloader) and **RTA-HVR** (hypervisor) — sibling RTA objects; RTA-HVR is the correct name
  per the campaign-wide correction already in adjudications.md line 424-425.
- **ISOLAR-A / ISOLAR-B / ISOLAR-VRTE** — the ETAS configuration/authoring tools; **INCA** (measurement/calibration),
  **ECU-TEST**, **LABCAR** (HiL), **ESCRYPT** (security), **solyid** (OTA), **VOCARIO** (vehicle data/cloud) are
  adjacent ETAS lines that appear in the same purchase conversation.
- **RTA-VRTE** — the Adaptive Platform implementation, recorded separately (SW-L05-003) and marketed as the
  "General Purpose Profile based on AUTOSAR". Included here only where it changes the Classic picture (§5, §7, §9).

The owner is **ETAS GmbH**, Stuttgart, "**1994** Foundation as subsidiary of Robert Bosch GmbH", "**2.700**
Associates approx.", "**39** locations in **14** countries", "**542 million euros** — Sales in **2025**"
(etas.com/en/about-etas/company/, pageId 4321693, fetched 2026-12-26). Unlike Vector (family-held, no reporting)
and unlike Elektrobit (subsidiary of a listed group with no product-line split), ETAS publishes a **current group
revenue figure** — the only hard market-size anchor among the three Western CP BSW vendors, and it is a whole-company
number covering tools, BSW, ESCRYPT and solyid. Leadership datum for the entity lane: Mariella Minutolo, President
of ETAS since July 2026; supervisory board chaired by Dr Walter Schirm with Hans-Joachim Bosch as a member
(same page).

**Packaging, not engineering — and the census should say so.** SW-L07-020 records the "VSP Suite" as a *platform*
with empty `apis`, `certification` and `adoption` fields and `maturity: ramping`. What the 2026 suite page actually
shows is a **catalogue reorganisation of existing RTA products into stack profiles**: "Pre-integrated stack profiles
with SDK support", five named profiles (AUTOSAR Classic Profile = RTA-CAR; General Purpose Profile based on
AUTOSAR Adaptive; General Purpose Profile based on Eclipse S-CORE; Rapid Application Development Profile;
ADAS/AD Profile), each carrying a "Functional Safety Qualification Pack", plus individually purchasable modules
("SOME/IP", "Diagnostics SOVD Standard", "Time Sensitive Networking TSN"), and the sentence "As a customer, you can
choose between **complete solutions and tailored modular components**" (pageId 5081494, fetched 2026-12-26). The
genuinely new technical substrate is one line: "The Vehicle Software Platform Suite is **based on S-Core**", whose
public claim to fame is being "the first safety-certifiable, open software middleware stack" (company page). So:
**mostly packaging, with S-CORE as the real engineering content** — and note the suite page uses Bosch's system
vocabulary directly: "Enhance your **SDV.OS** stack with our modular offerings."

## 2. Version and release reality

**(a) No public version train for the BSW — confirmed for RTA-CAR.** The RTA-CAR page carries **zero** AUTOSAR
release identifiers (no R19-11, R22-11, R24-11, R25-11), no product version string, and no date. The suite page is
the same. Wave 1's "no public version number on the product pages" (SW-L05-030) is **correct as written for the
product pages**.

**(b) …but the blanket "no public version numbers" is too broad, exactly as in D06 §2c.** Three public, dated
versioned artefacts exist on etas.com:
- **RTA-FBL STLA V2.1.0 Release Notes**, `etas.com/media/a_downloads/etas-rta-fbl-stla-release-notes-v2-1-en-20241125.pdf`
  (**2024-11-25**) — an RTA-family release-notes PDF hosted publicly, and its file name proves the *OEM-variant*
  release structure wave 1 was reaching for with "release letters per project" (this one is a Stellantis variant).
- **DESK-LABCAR v3.8.0** on a public download page (`/en/downloads/software-downloads-overview/desk-labcar-v3-8-0/`,
  verified in wave 1 and recorded in adjudications.md line 179) — dated tool versions are public.
- **Flyers carrying date-stamped file names**: `250513_etas_flyer_rta_car_en.pdf` (2025-05-13) and
  `rta-vrte-flyer-en-etas-231212.pdf` (2023-12-12) — marketing cadence, not software baselines, but useful for dating
  claims.

**(c) The documentation estate is public in URL but not machine-readable in content.** `docs.etas.com` ("ETAS
Documentation Portal") returned a 2,185-unit client-rendered shell in this pass — no version number could be
extracted — and the DXF Download Center (Software installation packages / Online documentation / FAQs / **Known
issue reports** / **Certificates** / **Terms and conditions**) returned only "You need to enable JavaScript to run
this app". Practical consequence for diligence: **ETAS publishes more *kinds* of artefact than Vector does publicly
(documentation, known issues, terms, certificates) but none of it is crawlable or archivable without a browser
session**, so an auditor cannot diff it programmatically.

**(d) Wave 1's release-train inference is unsupported by public material.** SW-L03-007's version field asserts "RTA
releases follow AUTOSAR release trains". It is a reasonable engineering inference — AUTOSAR's current CP release is
**R25-11** (autosar.org release overview, 2025-11-27) and ETAS modules certainly track ASR releases internally — but
**no public ETAS page states a module ↔ ASR mapping**. Treat it as inference, not source. Likewise the phrase
"release letters per project" is not corroborated anywhere on the public site; the closest public evidence is the
per-OEM variant naming in (b).

**(e) Baseline freezing.** In practice a Tier-1's RTA-CAR baseline is: a contracted deliverable list (modules ×
derivative × compiler), an ETAS-internal release designation, and the download-centre package that carries it.
Nothing in public material lets a buyer derive that baseline, pin an LTS window, or check EOL — **the same visibility
failure as EB tresos (D05 §2), and slightly worse than Vector, which at least documents its package/sprint scheme
and promises "detailed issue reports at all times" (D06 §2).** The one compensating ETAS artefact is the
**Functional Safety Qualification Pack**, which turns version-scoped evidence into a named deliverable you can
contract for (§5, §7).

## 3. Interfaces a developer touches

- **AUTOSAR CP module APIs** as configured (`CanIf_*`, `PduR_*`, `NvM_*`, `Dem_*`, `Dcm_*`) — the standard surface,
  portable in principle.
- **RTA-OS OSEK/AUTOSAR OS API** — Task/Alarm/Resource/Service calls; the object wave 1 wanted for standalone OS
  licensing.
- **RTA-RTE generator** — SWC-to-BSW porting; also usable against third-party BSW, which is the reason it appears
  as a separate census entry at all, and it is named on the compliance page as certified (§5).
- **ETAS tooling formats.** "ISOLAR-A: An authoring tool used for architecture design, system configuration, and
  managing AUTOSAR XML (ARXML) descriptions"; "ISOLAR-B / RTA-BSW: The Basic Software stack and configuration tool,
  providing standard modules for communication (CAN, LIN, Ethernet), memory management, security, and diagnostics";
  "ISOLAR-VRTE design tool for AUTOSAR Adaptive applications" (first two from the Wikipedia AUTOSAR article —
  **grade C tertiary, consistent with ETAS's own nav naming**; third verbatim from ETAS's Adaptive page).
  **This is the real lock-in object, as in D06 §3: the ISOLAR/RTA-CAR configuration project, not the ARXML inside it.**
- **Scripted ARXML generation — an ETAS-specific service surface.** The RTA-CAR page documents in-house tooling:
  "These scripts facilitate the **automated generation of ARXML files**, significantly improving development
  efficiency and customer satisfaction", delivered by a regional team ("Our regional AUTOSAR and middleware team
  … excel in pre-sales consulting, troubleshooting, knowledge transfer"), staffed in Shanghai (ETAS China engineer
  interview on the same page, 2026). Read plainly: part of what a customer buys here is configuration labour done
  by ETAS, which is a different commercial shape from Vector's self-service repository (D06 §7).
- **Pre-integrated tri-vendor bundle**: "This software bundle integrates **RTA-CAR, the Infineon MCAL driver, and
  the Tasking C/C++ development environment**" (DRIVECORE TC4 ET2) — a named, purchasable combination of BSW + MCAL
  + compiler; the integration object is the interface as much as any API.
- **CI/CD**: "integrates with existing processes and CI/CD pipelines" (page claim; no public pipeline artefact named).
- **Virtual/host targets (Adaptive side, relevant to the same contract)**: "The Starter Kit includes a host virtual
  machine for local use via **VirtualBox** and is also available on **AWS Cloud marketplace**. It features
  configuration tools, an AUTOSAR editor, and deployment support for managing multiple target VMs. These VMs enable
  testing of AUTOSAR Adaptive applications on **QNX or Linux**, supporting networking between applications and
  deployment to both **virtual and physical ECUs**."
- **Adjacent ETAS tool surface that procurement meets immediately:** INCA (with hardware ECU interfaces: M-ETK,
  F-ETK/X-ETK), ECU-TEST, LABCAR, ESCRYPT, solyid.

## 4. Standards and conformance

- **AUTOSAR Classic Platform** implementation plus **AUTOSAR Adaptive Platform** (RTA-VRTE) and AUTOSAR OS/OSEK.
  ETAS is an AUTOSAR partner of the top tier; wave 1 wrote "Core Partner" (SW-L05-030) — that tier name is stale
  across the campaign (see D06 §12 conflict D; current top-tier label is **Premium Partner**), and no ETAS page
  fetched in this pass states the tier at all. Grade C, needs the AUTOSAR partner list.
- **No public per-product AUTOSAR conformance certificate** — campaign-wide finding: AUTOSAR publishes no public
  platform-test register, so "AUTOSAR-compliant" for RTA-CAR, MICROSAR and tresos alike is a vendor claim (§12).
- **ISO 26262** — two different claim types on ETAS's own compliance page, and the distinction matters
  (verbatim, pageId 4321694, fetched 2026-12-26): "ASCET-MD/-SE V6.x. and ASCET-DEVELOPER 7.x are **suitable to be
  used in safety-related development projects** according to ISO 26262:2018 for any ASIL. **RTA-OS and RTA-RTE are
  certified for ISO 26262.**" Tools get a suitability-for-use statement; the BSW objects get a certification
  statement. Neither line names an ASIL level or an edition for RTA.
- **Automotive SPICE** — "Our products for the automotive market are developed in accordance with Automotive
  SPICE® and **meet up to capability level 2**" (same page). Note the direction of that sentence: it is an
  *organisation/process* statement, not a CL2 assessment certificate per product.
- **ISO/SAE 21434** listed as a held certificate ("Quality standard for cybersecurity in the automotive industry"),
  alongside **ISO 9001:2015**, ISO 14001, IEC ISO 17025 (internal calibration lab), ISO 27001, ISO 45001 and TISAX
  ("Our sites in **Bochum, Munich, Berlin, Stuttgart and Plymouth** are already TISAX-certified"). All are
  management-system certificates — the same process-vs-product caution applied to Vector's CSMS claim in D06 §4.
- **OME** (Open Measurement & Calibration Environment) appears in SW-L03-007's standards list; not corroborated in
  any page fetched this pass. Grade C, ETAS-adjacent (it is an ASAM/Bosch-adjacent calibration initiative), keep as
  claimed-not-verified.
- **SOVD and TSN** are advertised as *standard-based modules* in the suite ("Diagnostics SOVD Standard", "Time
  Sensitive Networking TSN Standard") — a real data point: ETAS exposes SOVD as a purchasable component, whereas
  Vector's public material leads with its own diagnostics tooling.

## 5. Certification and safety posture

**This is the section where ETAS is materially better documented than wave 1 recorded — and where a campaign-wide
claim needs narrowing.**

- **Vendor statement, product-level, on the company's own compliance page** (fetched 2026-12-26): "**ETAS GmbH
  holds the following certificates which can be downloaded here**", with an **ISO 26262** entry reading "**RTA-OS
  and RTA-RTE are certified for ISO 26262**", and every certificate line deep-linking into the public download
  centre `?path=%2FCertificates&search=ISO26262` (and `search=TISAX`, `search=ISO21434`, …). This is a **named
  certificate folder that anyone can open** — not a login portal.
- **Honest limit:** the Download Center is a client-rendered Bosch DXF app; the listing returned no rows to this
  fetch, so the **printed certificate/report numbers, issue dates, ASIL scope and ISO edition for RTA-OS and
  RTA-RTE are still not captured.** Needed: open the Certificates folder in a browser and transcribe. See §12
  conflict A — this *narrows* rather than *reverses* the wave-1 gap statement.
- **RTA-VRTE (Adaptive): a named third-party certifier is public.** ETAS newsroom "Strengthening Automotive Safety
  Compliance", headline "**ETAS achieves ISO 26262 ASIL-B Certification for RTA-VRTE**": "ETAS has officially
  received **ISO 26262 ASIL-B certification from TÜV Süd** for its AUTOSAR Adaptive stack, RTA-VRTE"; "The
  successful certification of RTA-VRTE **on the first attempt**…" (Thomas Hahn, Chief Product Manager at ETAS); and
  — critically — "ETAS … with **plans to offer ASIL-D solutions** in collaboration with clients. The company is also
  **actively pursuing certification for an ASIL-D Safety Element out of Context (SEooC)**" (pageId 4670167, fetched
  2026-12-26; the page carries **no visible publication date** and no certificate number — grade B). This resolves
  the wave-1 re-check item adjudications.md line 813-814 ("RTA-VRTE's ASIL-B wording sourced to a Chinese page"):
  the English page exists and says it plainly.
- **The ASIL-D language is a capability/deployment claim, not a certificate.** Compare, verbatim: RTA-CAR page —
  "It meets stringent automotive safety (**ISO26262 ASIL-D**) and security (ISO21434, UN-R155) standards";
  suite page — "Guarantees reliable operation with **ASIL-B/D certifications**", "the safe and efficient deployment
  of **applications up to ASIL-D**"; NXP release (2026-01-09) — "RTA-CAR is designed for safety-critical
  applications, **supporting** ISO 26262 **up to ASIL-D deployments** on the S32N7". The only ASIL levels with a
  named external certifier in public material are **RTA-VRTE = ASIL B (TÜV Süd)**, while the certified Classic
  objects (RTA-OS, RTA-RTE) are stated **without** an ASIL level, and the Adaptive ASIL-D SEooC is explicitly still
  *pursued*. **A Tier-1 safety case that cites "RTA-CAR is ASIL-D certified" is not supportable from public
  material in December 2026** — it must cite the certificate documents themselves, obtained from ETAS.
- **Evidence is sold as an SKU.** Each suite profile lists a "**Functional Safety Qualification Pack**" — ETAS
  packages the SEooC artefact set (safety manual, assumptions of use, verification evidence) as a distinct
  purchasable object. That is a real commercial differentiator versus D05/D06, where the safety-evidence scope is
  buried in the module licence, and it matches the "code-free / evidence-paid" pattern CONSOLIDATION §L04 names for
  ThreadX→Eclipse.
- **Supporting corroboration, weaker tiers:** an ETAS Academy course "**RTA-OS Safety** … a basic understanding of
  the ISO 26262 requirements, a comprehensive understanding of AUTOSAR Safety mechanisms" (course catalogue, undated)
  proves the OS has a documented safety mechanism story for customers; a TI training deck as far back as
  **2013-10-28** already listed "ETAS RTA-OS & RTA-RTE" among ASIL-relevant AUTOSAR components, which is the longest
  public paper trail of any Classic OS in this study.
- **Comparative verdict:** Vector has the *better-documented third-party trail* for its safe BSW (exida report
  1410-091-C R004, certificate V1R3 — D06 §5), but ETAS has the *broader public certification surface*: an
  organisation-level certificate folder, named product-level ISO 26262 certification for OS and RTE on the vendor's
  own compliance page, and a named assessor (TÜV Süd) for the Adaptive stack. EB tresos has the weakest of the three
  (D05 §5). HiRain publishes vendor claims only (D08).

## 6. Hardware and OS reach

- **The best public porting statement of the three Western vendors, expressed as a count:** "Through strong
  partnerships with **over 40 industry partners**, RTA-CAR supports **more than 60 microcontrollers and compiler
  ports** – advancing ECU development across the industry" (RTA-CAR page). Neither EB nor Vector publishes an MCU
  count on its product page (EB publishes none at all; Vector publishes a *list* on a separate page, D06 §6).
- **Named silicon/toolchain partners on that page:** NXP (presented as gold partner), **Infineon** (DRIVECORE
  TC4 ET2 bundle with **TASKING** compiler), Broadcom, Microchip, Realtek, IAR. Compiler breadth is therefore
  evidenced by *which* tool vendors market the combination, not by an ETAS matrix.
- **Newest silicon datum, dated:** "**Stuttgart, January 09, 2026** – ETAS' RTA-CAR automotive runtime platform is
  now available for the NXP® Semiconductors' new **S32N7** super-integration processor series", with NXP's own
  Senior Director, Automotive Processors (Joe Nguyen) quoted — i.e. **silicon-vendor co-confirmation of day-2-class
  support for a new generation of "intelligent vehicle core" parts**, the same parts that also carry
  QNX/INTEGRITY/EB safety-OS campaigns (cross-ref D08 §6 pattern).
- **Target class claim:** "ideal for critical automotive domains like **body, powertrain, and gateways**", and
  "single solution scales from small ECUs to **central vehicle computers**" — the memory-footprint argument
  ("Up to 50% less ECU memory") is ETAS's differentiated wedge, which ties directly to the campaign-wide finding
  that ECU memory pressure is an architectural driver, not a procurement footnote (adjudications.md line 862).
- **Host and virtual targets:** on the Adaptive side, applications tested on **QNX or Linux**, VirtualBox host VM,
  AWS Marketplace, "virtual and physical ECUs". A vECU offering is also carried in the census name field for the
  suite; the RTA-CAR page itself does not name a Classic vECU — flag as claim needing the details subpage.
- **Runtime independence:** "Our **vendor-independent** RTA-CAR software can be tailored to your exact needs,
  giving you full control over your AUTOSAR project" — RTA-CAR runs on its own RTA-OS but is positioned against
  third-party OS/hypervisor stacks (RTA-HVR, and QNX/Linux in the Adaptive kit), which is precisely why
  QNX/BIOS-side dossiers and this one keep cross-referencing.
- **China reach:** ETAS runs a regional AUTOSAR/middleware team in Shanghai (ARXML automation scripts, engineer
  interview on the RTA-CAR page), exhibited the suite at Auto Shanghai 2025 (census), and — a caution flag rather
  than a BSW fact — **sold the LABCAR HiL brand and technology to Shanghai Vehinfo in late 2022** while still
  distributing DESK-LABCAR v3.8.0 (adjudications.md line 179, wave-1 verified). A Western BSW vendor does have
  precedent for regional IP divestiture here.

## 7. Licensing and commercial terms

Priced? **No figure anywhere.** But ETAS has the *strangest* public commercial surface of the three Western vendors:
almost no stated model, yet more public transactional objects.

- **Price structure is a slogan.** "…adapts to any project size, offering a **flexible pricing model to lower your
  total cost of ownership**" (RTA-CAR page) — no seats, no units, no subscription language. Compare Vector, which
  publishes an actual package/subscription scheme (D06 §7), and EB, which publishes a free evaluation download
  (D05 §7). **For an RFQ, ETAS's public page gives procurement the least to work with.**
- **Modularity is explicit:** "As a customer, you can choose between complete solutions and tailored modular
  components" and "**Select individual modules or contact our sales team for custom solutions**" (suite page) — so
  the unit of purchase is module/profile, with sales in the loop.
- **A public transactable entry point exists — for the Adaptive profile.** "Get your **Starter Kit (also available
  via AWS marketplace)** and try it out now", linking to an AWS Marketplace product page
  (`aws.amazon.com/marketplace/pp/prodview-jlqt5o2xcsi3m`). **This is the only self-service procurement channel for
  AUTOSAR middleware found anywhere in this campaign** — no other BSW vendor (Vector, EB, HiRain) lists a middleware
  kit in a public marketplace. Its listed price could not be read: AWS rendered only its client-side application
  shell, so treat "publicly transactable" as grade B (existence) and "price" as unknown (§12).
- **Licence terms are a published artefact.** The download centre exposes a **Terms and conditions** section
  (`/en/downloads/?path=%2Fterms_and_conditions…`), linked from the site footer of every page fetched — i.e.
  standard software T&Cs are downloadable rather than quote-only — and a **Known issue reports** section
  (`/kir`). Both are client-rendered; content not captured.
- **Safety evidence is an item on the order form:** the per-profile "**Functional Safety Qualification Pack**"
  (§5) — for a Tier-1, this is the clearest public statement of *what you pay extra for* with ETAS.
- **Standalone OS licensing:** RTA-OS is offered independently of the full BSW bundle (TASKING partner page; wave-1
  census claim "RTA-OS is often licensed standalone"). This is the one licensing fact in the dossier with
  third-party corroboration and no vendor counter-claim.
- **Production royalties / per-unit licences: nothing public.** Same honest position as D05 §7 and D06 §7 —
  **do not record a royalty model as fact for ETAS either.**
- **Open-source overlay:** the suite is "based on S-Core", and the census records the S-CORE components as available
  under an "Eclipse Software Distribution License". **Not verified in this pass** (Eclipse project page not fetched
  for this dossier; the licence name and its obligations must be checked before it enters the master dataset — it is
  the crux of the §9 exit-hatch argument). ESCRYPT is sold as a **separate security line** (wave-1 claim; consistent
  with the compliance page carrying an ISO/SAE 21434 organisation certificate rather than a product one).

## 8. Adoption evidence

| Claim | Source | Date | Grade |
|---|---|---|---|
| "used in **billions of ECUs** worldwide"; "**4 billion ECUs in production**"; "Proven at scale in series production" | etas.com RTA-CAR page | fetched 2026-12-26 (page undated) | C — vendor aggregate, no programme named |
| "**350+ customers worldwide**"; "**30 years** of experience" | same page (suite page repeats "More than 350 customers globally trust in RTA-CAR") | 2026-12-26 | C |
| RTA-CAR available for NXP **S32N7**, with RTA-OS on that multicore part; NXP executive quoted | etas.com newsroom, Stuttgart | **2026-01-09** | **B/A** — dated, silicon-vendor co-confirmed |
| **ISO 26262 ASIL-B certification of RTA-VRTE by TÜV Süd**, "on the first attempt" | etas.com newsroom (pageId 4670167) | undated page, © 2026 | B — named external assessor; **ASIL-B only** |
| "RTA-OS and RTA-RTE are **certified for ISO 26262**" + downloadable certificate folder | etas.com Compliance and Standards (pageId 4321694) | fetched 2026-12-26 | B — vendor statement, certificate IDs not extracted |
| RTA-OS "currently used in **many series production projects**", AUTOSAR-compliant | tasking.com partner page | undated | C — third-party, but partner-page boilerplate |
| Bosch China **corner-radar** and **EV-platform** customer stories with named Bosch managers | etas.com customer stories | 2025/2026 (undated) | B — named customer, vendor-hosted |
| Infineon **DRIVECORE TC4 ET2** bundle: RTA-CAR + Infineon MCAL + TASKING compiler | etas.com page | 2026 | B |
| ETAS group scale: **EUR 542 m sales (2025)**, ~2,700 staff, 39 locations/14 countries, Bosch subsidiary since 1994 | etas.com company page | 2026-12-26 | **A** — own dated corporate statement |
| Eclipse SDV founding member; S-CORE initiator | etas.com company page | 2026-12-26 | B |

**Absences worth stating.** ETAS, like Vector (D06 §8), publishes **no OEM name-plate for a Classic BSW programme**
in its own embedded-software material; the "4 billion ECUs" figure is unverifiable from outside, and no independent
source in this pass counts RTA-CAR units. The comparative market-intelligence statement that *is* supportable:
ETAS group revenue (€542 m, 2025) is roughly comparable in scale to Vector's last self-published group figure
(€770 m for 2019, D06 §1) — both are whole-company numbers, and neither discloses a BSW line.

## 9. Lock-in mechanics

Wave 1 said "high — BSW + tooling + safety manuals are one bundle". That is right; the mechanism, item by item:

1. **The configuration is an ETAS file.** ISOLAR-A/ISOLAR-B projects (and the RTA-CAR configurator behind them)
   hold the ECUC/system description the team edits daily. ARXML in/out is standard, but the *working project* is
   proprietary — the identical dominant exit cost identified for Vector's .dcf in D06 §9.
2. **Certified artefacts are version- and object-scoped.** The public certification is for **RTA-OS and RTA-RTE**
   (§5) at unspecified versions/editions; the Adaptive SEooC is ASIL-B with ASIL-D still "pursued". Leaving ETAS
   means rebuilding the safety case, safety-manual compliance and qualification-pack evidence against another
   vendor's SEooC — the same re-do cost as D05 §9/D06 §9, but **here the customer also owns ETAS-shaped safety
   documentation templates that do not transfer.**
3. **Pre-integrated bundles are the vendor's work product.** The Infineon DRIVECORE bundle (RTA-CAR + Infineon MCAL
   + TASKING) and 60+ MCU/compiler ports are ETAS validated combinations; MCAL survives an exit, the validated
   triple does not.
4. **Configuration labour is partly ETAS-supplied** (ARXML-generation scripts, regional AUTOSAR team) — so some
   in-house process knowledge never accumulates at the customer. That is a *soft* lock-in the Vector dossier does
   not have, and it is the one a Tier-1 should price into an exit.
5. **Suite-level coupling.** The VSP Suite sells *profiles* that mix RTA-CAR, RTA-VRTE, S-CORE-based components,
   SOME/IP/SOVD/TSN modules, qualification packs and Starter Kits. Buying the suite rather than the module makes
   the exit a re-architecture conversation, not a re-procurement.
6. **Adjacent-tool gravity:** INCA, ECU-TEST, ISOLAR, LABCAR, ESCRYPT, solyid, VOCARIO are the same supplier's
   contracts; wave 1's "tooling depth" phrasing is accurate.
7. **Group dependency (an organisational, not technical, lock-in):** ETAS is Bosch's software company and its
   roadmap tracks Bosch's SDV.OS positioning. For a non-Bosch Tier-1 that is a competitive-information concern
   worth a contract clause, not merely a slide bullet — it is the mirror image of D05's Elektrobit/VW concern.

**Counterweights — and here ETAS differs structurally from the other two:** (a) standard AUTOSAR C APIs; (b)
**RTA-OS licensable standalone**, so the OS decision is separable; (c) **"vendor-independent"** positioning and
explicit modular purchase; (d) the **S-CORE open-source base** gives an exit *toward an open stack* rather than
toward a rival vendor — unique among the three Western BSW suppliers, and exactly the substitution path D05/D06
cannot offer; and (e) a public Starter Kit/marketplace route that at least decouples evaluation from sales.
Verdict: **lock-in high**, comparable to Vector on the tooling axis, **slightly lower on the certification axis**
(the certified objects are OS+RTE rather than a large module bundle), **and genuinely softer on the exit axis**
because of S-CORE — provided the Eclipse licence terms actually permit the fork. §12 keeps that as the gating
question.

## 10. Integration risk and known failure modes

- **Baseline blindness (confirmed).** No public version ↔ ASR mapping, no public LTS/EOL statement for RTA-CAR
  (§2). Any uplift plan is contract-dependent; the STLA-variant release-notes PDF shows releases are cut per OEM,
  so a project's version is not comparable to another company's.
- **ASIL attribution drift.** The gap between "RTA-OS and RTA-RTE are certified for ISO 26262" (no level) and
  "meets … ISO26262 **ASIL-D**" (capability claim) is the most likely place a Tier-1's functional-safety audit
  finding will come from. Fix before use: obtain the actual certificates from the download centre and record
  object, version, edition, ASIL.
- **Adaptive ceiling is ASIL-B today, per ETAS's own news item.** A zonal/central-computer architecture that places
  ASIL-D functions on the Adaptive profile inherits a certification ETAS states it is still *pursuing*
  (SEooC, "actively pursuing"). This should be a live assumption in any 2026→2029 architecture plan using the suite.
- **Evidence is public but unarchivable.** docs.etas.com, the certificate folder, the KIR section and the AWS
  listing are all client-rendered (§2c, §7): quality-management teams cannot snapshot them, and a CMDB keyed on
  URLs will silently rot. **Practical mitigation: download PDFs at contract time and store them; do not cite URLs.**
- **Alias/packaging churn.** RTA-CAR → "AUTOSAR Classic Profile"; "RTA-AD" is RTA-VRTE (already corrected at
  adjudications.md line 805); RTA-HVR is the hypervisor name; the suite brand is newer than the products. Traceability
  paperwork keyed on old names will not match new quotations.
- **Multi-line seams inside one supplier.** Security historically via ESCRYPT (separate line), OTA via solyid,
  cloud via VOCARIO, calibration via INCA: wave-1's integration-risk note ("split responsibility between ETAS BSW
  and the OEM's own RTE/DCM configuration, plus ESCRYPT sold as a separate security line") remains the correct
  characterisation; the suite brand does not remove those seams, it bundles them.
- **Bosch-group and China exposure.** Bosch captive depth is a route-to-market asset and an information asymmetry
  risk; the LABCAR/Vehinfo divestiture (§6) is precedent that ETAS product lines can end up China-localised. For a
  Chinese-market programme the export/licence risk that wave 1 attributes to Western BSW applies to ETAS exactly as
  to Vector (D06 §10), and not to HiRain (D08).
- **Research-method note for later passes:** etas.com **does** server-render its marketing body text (unlike EB),
  which made this dossier possible — but the **substantive evidence (certificates, release notes, docs, terms) sits
  in two JS applications and PDF files that were not parsed here.** The next pass needs a browser session, not more
  fetches.

## 11. Alternatives and the actual trade

Same question as D05 §11 and D06 §11: **what does a Tier-1 actually pay for, and what does it give up?**

| | EB tresos (D05) | Vector MICROSAR (D06) | **ETAS RTA-CAR (this dossier)** | HiRain EAS.CP (D08) |
|---|---|---|---|---|
| Public version signal | Generations only; one ASR mapping published (R20-11) | No BSW train; package + sprint; tools/drivers public (26.41.0, 2026-12-10) | **No public version on product pages; but dated public artefacts exist (RTA-FBL STLA V2.1.0 notes, 2024-11-25; DESK-LABCAR v3.8.0) and docs/KIR/certificates are in a public-but-JS download centre** | Versioned public product news; shipping R19-11/R22-11 vs ASR R26-11 (see D08) |
| Free evaluation | Yes, public, five named targets | Gated "Request Eval Bundle" form | **Classic: not public. Adaptive: a real self-service Starter Kit (VirtualBox + AWS Marketplace) — the only public middleware purchase channel in the study** | Not public |
| Third-party safety evidence | exida 2017-03-09, ASIL D, RTE/OS/TimE/E2E; no number found | **Best documented**: exida report 1410-091-C R004, certificate V1R3, surveillance 2020-04-23 | **RTA-OS + RTA-RTE "certified for ISO 26262" (vendor statement, certificate folder public, IDs not extracted); RTA-VRTE ASIL-B from TÜV Süd; ASIL-D SEooC still pursued** | Vendor-claimed only (see D08) |
| Distinct strength | Widest public evaluation surface; Rust in Classic | Largest MCU breadth/installed base; complete tool ecosystem; self-service package repository; citable exida artefacts | **Memory footprint ("RTA-OS reduces memory usage up to 50%"); 60+ MCU/compiler ports and 40+ partners stated as a count; standalone RTA-OS licensing; safety qualification pack as an SKU; S-CORE open base; Bosch engineering depth; publishes current group revenue** | Domestic-MCU access; China-programme availability |
| Distinct give-up | Version visibility; upgrade planning | .dcf project dependence, Vector-only delivery/update channel, quote-gated pricing, BSW release visibility | **No public price model at all ("flexible pricing model"); certification scope/edition/ASIL not stated publicly; evidence unarchivable behind JS; ETAS-supplied configuration labour; Bosch-group roadmap coupling; separate ESCRYPT/solyid lines** | Weaker independent safety evidence; export-control and source-access uncertainty |

**Verdict.** ETAS is the dossier where the **pay side is the least legible and the give-up side is the most
specific**. A Tier-1 buying RTA-CAR buys: compact certified OS/RTE, a very wide port list, qualification-pack
evidence as a line item, and (uniquely) a route to a partly open stack via S-CORE. It gives up: any public view of
the version baseline or ASR mapping, any public pricing structure, and — for Adaptive — an ASIL ceiling that ETAS
itself says is ASIL-B until the SEooC work completes. Substitutes: **Vector MICROSAR** if procurement needs a
readable acquisition model and citable assessor artefacts; **EB tresos** if the deciding factor is a free
evaluation download and virtual-ECU trials; **RTA-OS standalone** if the real need is only an AUTOSAR OS;
**Eclipse S-CORE / open-source BSW** if the programme can carry its own ASIL-D qualification (almost no Tier-1 can,
which is why the Qualification Pack exists); **HiRain** for China-market programmes (D08). The single most valuable
sentence wave 1 should take from this dossier: *the only Western Classic BSW vendor whose compliance page names
product-level ISO 26262 certification for both its OS and its RTE is ETAS — and none of its certificate identifiers
are machine-readable.*

## 12. Open questions

1. **RTA-OS / RTA-RTE certificate identifiers** — number, issue/expiry, ISO 26262 edition, ASIL scope, assessor.
   They are published in the ETAS download centre `/Certificates` folder (search=ISO26262); needs a browser session.
2. **Is there an ETAS certificate for the full RTA-CAR module set, or only OS + RTE?** The compliance page names two
   objects; the product page claims ASIL-D for the platform. Decisive for §5 and for any safety case.
3. **RTA-VRTE ASIL-D SEooC status in December 2026** — the news item says "actively pursuing"; undated page, so the
   date of that statement is itself unknown. Needed: the dated press release or TÜV Süd confirmation.
4. **AWS Marketplace Starter Kit price and terms** — listing exists and is linked by ETAS; the page did not render.
   If it lists a real price, it is the campaign's only public middleware price point.
5. **What exactly is in a "Functional Safety Qualification Pack"** (documents, version pinning, re-use rights,
   whether it covers ASIL D) — the flyer (2025-09-08) is the likely source and was not parsed.
6. **Public RTA-CAR ↔ ASR mapping and supported-derivative/compiler matrix** — none found on the product pages;
   the `rta-car-details-integration` subpage and the 2025-05-13 flyer are the next targets.
7. **Production-side licensing:** per-unit royalties? source-code escrow? rights to modify delivered BSW source?
   Nothing public; and the **Terms and conditions** folder (JS-gated) is the place that may answer it without an NDA —
   the highest-value unread document in this dossier.
8. **Eclipse S-CORE licence terms** — census says "Eclipse Software Distribution License"; unverified here, and the
   §9 exit-hatch argument depends on it.
9. **AUTOSAR partnership tier for ETAS/Bosch under current naming** (Premium vs the census's "Core Partner").
10. **Does ETAS publish a vECU for Classic, and is it included in the licence?** (census name field asserts it; no
    public page in this pass).

### Conflicts with census records (reported, not edited)

- **Conflict A — adjudications.md line 444-446 ("no certificate/report numbers exist in public material for …
  RTA-OS …").** **Narrowed, not reversed.** ETAS's own compliance page states "RTA-OS and RTA-RTE are certified for
  ISO 26262" and links each certificate class to a **public** download-centre folder (`/Certificates`), so the
  documents are published, not portal-only; and for the Adaptive stack the **assessor is named (TÜV Süd)**. What
  remains true is that no *identifier* was machine-extractable — the folder is a JavaScript app. Recommend re-labelling
  the gap from "does not exist in public material" to "**published but not machine-readable; requires browser
  transcription**", which changes the remediation cost estimate for the whole gap list.
- **Conflict B — SW-L05-030 `certification`: "certificate identifiers not public".** Same refinement as A; and add
  the newly confirmed objects with attribution: *RTA-OS, RTA-RTE — ISO 26262 certified (vendor statement,
  etas.com compliance page, 2026-12-26); RTA-VRTE — ISO 26262 **ASIL-B** certified by **TÜV Süd**, ASIL-D SEooC
  pending (ETAS newsroom)*. The ASIL-B/ASIL-D asymmetry is the substantive correction: **the record's flat
  "ISO 26262 certified up to ASIL D per the RTA-CAR flyer" overstates what a third party has attested.**
- **Conflict C — wave-1 "held, not printed" item (adjudications.md line 813-814), "RTA-VRTE's ASIL-B wording sourced
  to a Chinese page".** **Resolved:** the English-language ETAS page exists (pageId 4670167) and states TÜV Süd as
  certifier with an attributed quote from Thomas Hahn, Chief Product Manager. Upgrade to print-able, with the two
  caveats that the page carries no date and that the certification is ASIL-**B**.
- **Conflict D — SW-L07-020 `owner_org: "ETAS AG"`.** Wrong legal form. **ETAS GmbH** (etas.com company page and
  compliance page, both fetched 2026-12-26: "ETAS GmbH holds the following certificates…"). Also fill the empty
  fields: `apis` → RTA-CAR CP module APIs, RTA-OS OSEK/AUTOSAR OS, RTA-RTE generator, ISOLAR-A/B, RTA-VRTE SDK +
  ISOLAR-VRTE, SOME/IP, SOVD, TSN; `certification` → as in Conflict B plus ASPICE "capability level 2", ISO 9001:2015,
  ISO/SAE 21434, ISO 27001, TISAX at Bochum/Munich/Berlin/Stuttgart/Plymouth; `adoption` → 350+ customers, "4 billion
  ECUs in production" (vendor), NXP S32N7 support 2026-01-09, Infineon DRIVECORE TC4 ET2 bundle, Bosch China
  programmes, **€ 542 m sales 2025**.
- **Conflict E — SW-L07-020 `maturity: "ramping"` and "the public material does not name … a production OEM
  deployment".** The VSP Suite page now names the component profiles, the ASIL-B/D certification claim, modular
  purchase, the S-CORE basis and a **Starter Kit transactable via AWS Marketplace**; it also repeats RTA-CAR's
  "350+ customers" figure. The record's *caution is still right about the Classic line* (no named OEM Classic BSW
  programme), but its emptiness is now a coverage gap rather than a source gap — the fields exist on the page wave 1
  itself listed as a source. Recommend `maturity: shipping (component lines) / ramping (suite as a whole)`.
- **Conflict F — SW-L03-007 `version`: "RTA releases follow AUTOSAR release trains".** **Unsupported by public
  sources** in this pass — no ASR identifier appears on the RTA-CAR, suite or Adaptive pages. Keep as inference;
  replace the version field with the dated artefacts actually found (RTA-FBL STLA **V2.1.0**, 2024-11-25;
  **DESK-LABCAR v3.8.0**; flyer 2025-05-13 / 2023-12-12; ASR current = R25-11, 2025-11-27).
- **Conflict G — SW-L03-007 component list "(RTA-CAR, RTA-VRTE, ISOLAR, ECU-TEST, INCA, solyid, vECU)".** Align to
  the vendor's own 2026 structure: five **stack profiles** (AUTOSAR Classic / RTA-CAR; General Purpose on AUTOSAR
  Adaptive / RTA-VRTE; General Purpose on Eclipse S-CORE; Rapid Application Development; ADAS/AD) plus individual
  modules (SOME/IP, SOVD diagnostics, TSN) and per-profile Functional Safety Qualification Packs. The current field
  mixes tools and products and omits S-CORE and ADAS/AD, which are the suite's headline items.
- **Conflict H — SW-L05-030 `ecosystem`: "AUTOSAR CP remains a Core Partner position for ETAS/Bosch".** Stale tier
  label, same defect as D06 conflict D for Vector; no ETAS page fetched states a tier. Recommend
  "AUTOSAR partner (tier per current AUTOSAR naming; verify)" rather than "Core Partner".
- **Cross-reference notes:** (i) SW-L05-003 (RTA-VRTE) should carry the TÜV Süd ASIL-B certificate datum, not this
  record; (ii) the suite page's "Enhance your **SDV.OS** stack" is the cleanest public confirmation that
  Bosch's SDV.OS naming is a supplier-facing product architecture — worth propagating to the Bosch entity lane
  (L03); (iii) `RTA-HVR` is the hypervisor product name for L04's cross-check; (iv) the LABCAR→Vehinfo China
  divestiture plus DESK-LABCAR's continued distribution belongs in the L03/Bosch and L16 China-exposure discussions
  as a *precedent*, not an ETAS-BSW risk.

## Sources

1. ETAS GmbH, "AUTOSAR Classic Software for ECUs — AUTOSAR Classic Profile (RTA-CAR)",
   https://www.etas.com/en/products-services/vehicle-software-platform/autosar-classic-profile-rta-car/ — pageId
   5616475, © 2026 ETAS; **fetched 2026-12-26**. Basis for §1 (definition, "billions of ECUs", product objects),
   §2a (no version/ASR on page), §3 (memory claim, ARXML scripts, regional team, Infineon/TASKING bundle), §4
   (ISO26262 ASIL-D / ISO21434 / UN-R155 wording), §6 ("over 40 industry partners … more than 60 microcontrollers
   and compiler ports", NXP gold partner, body/powertrain/gateways, "vendor-independent"), §7 ("flexible pricing
   model"), §8, §10. **Limitation:** page carries no version, no date, no price.
2. ETAS GmbH, "Vehicle Software Platform Suite",
   https://www.etas.com/en/products-services/vehicle-software-platform/vehicle-software-platform-suite/ — pageId
   5081494; fetched 2026-12-26. Basis for §1 (profiles, "based on S-Core", "Pre-integrated stack profiles with SDK
   support", SDV.OS sentence), §4 (SOVD/TSN modules), §5 ("ASIL-B/D certifications", "applications up to ASIL-D",
   "suitable for use in ISO 26262, ISO 21434, and UN R155 projects", **Functional Safety Qualification Pack**), §7
   ("complete solutions and tailored modular components", "Select individual modules or contact our sales team"),
   §8 (Nigel Tracey, VP RTA Solutions; "350+ satisfied customers"), §9. **Flyer
   `/media/a_downloads_manual/etas-flyer-vehicle-software-platform-suite-20250908.pdf` (2025-09-08) linked, not
   parsed.**
3. ETAS GmbH, "Compliance and Standards", https://www.etas.com/en/about-etas/compliance-standards/ — pageId 4321694;
   fetched 2026-12-26. Verbatim basis for §4 and §5: "**ETAS GmbH holds the following certificates which can be
   downloaded here**"; ISO 26262 → "ASCET-MD/-SE V6.x. and ASCET-DEVELOPER 7.x are suitable to be used in
   safety-related development projects according to **ISO 26262:2018 for any ASIL. RTA-OS and RTA-RTE are certified
   for ISO 26262.**"; "Our products for the automotive market are developed in accordance with Automotive SPICE®
   and **meet up to capability level 2**"; "Our Quality Management System is **ISO 9001:2015**-certified";
   ISO/SAE 21434, ISO 14001, ISO 17025, ISO 27001, ISO 45001; TISAX for **Bochum, Munich, Berlin, Stuttgart,
   Plymouth**; each certificate line deep-links to `/en/downloads/?path=%2FCertificates…&search=…`.
4. ETAS GmbH newsroom, "Strengthening Automotive Safety Compliance — ETAS achieves ISO 26262 ASIL-B Certification
   for RTA-VRTE", https://www.etas.com/en/about-etas/newsroom/overview/strengthening-automotive-safety-compliance/
   — pageId 4670167, © 2026 ETAS; fetched 2026-12-26. Basis for §5 (TÜV Süd ASIL-B, "on the first attempt", Thomas
   Hahn quote, "plans to offer ASIL-D solutions … actively pursuing certification for an **ASIL-D SEooC**") and
   §12 conflict C. **Limitation: the page shows no publication date and no certificate number; the item was reached
   with ASIL-B wording only via a Chinese page in wave 1, and this English page is the re-check that CONSOLIDATION
   asked for.**
5. ETAS GmbH press release, **Stuttgart, 2026-01-09**, "RTA-CAR for NXP S32N7 accelerates SDV development",
   https://www.etas.com/en/about-etas/newsroom/overview/etas-autosar-runtime-platform-for-new-nxp-soc-accelerates-software-defined-vehicle-development/
   — fetched 2026-12-26. Verbatim: "ETAS' RTA-CAR automotive runtime platform is now available for the NXP …
   **S32N7** super-integration processor series"; "**RTA-OS … the smallest and fastest AUTOSAR OS in the world**";
   "RTA-CAR is designed for safety-critical applications, **supporting ISO 26262 up to ASIL-D deployments** on the
   S32N7"; quotes from **Darren Buttle** (Chief Product Manager, ETAS) and **Joe Nguyen** (Senior Director,
   Automotive Processors, NXP). Basis for §1, §5, §6, §8.
6. ETAS GmbH, "About ETAS", https://www.etas.com/en/about-etas/company/ — pageId 4321693; fetched 2026-12-26. Basis
   for §1 (ETAS GmbH; 1994 Bosch subsidiary; ~2,700 associates; 39 locations in 14 countries; **€542 m sales
   2025**; Mariella Minutolo President from July 2026; supervisory board), §4/§1 (Eclipse SDV founding member,
   S-CORE initiator, "first safety-certifiable, open software middleware stack"), §11, §12 conflict D.
7. ETAS GmbH, "General Purpose Profile: AUTOSAR Adaptive µP Platform (RTA-VRTE)",
   https://www.etas.com/en/products-services/vehicle-software-platform/general-purpose-profile/ — fetched
   2026-12-26. Basis for §3 (SDK, template modules, dynamic application hosting, **ISOLAR-VRTE**, Starter Kit /
   VirtualBox / AWS Marketplace / QNX or Linux / virtual and physical ECUs) and §7 (marketplace entry point).
   **Flyer `/media/a_flyer/rta-vrte-flyer-en-etas-231212.pdf` → dated 2023-12-12.**
8. ETAS Download Center (DXF), https://www.etas.com/en/downloads/ — sections: Software installation packages,
   Online documentation, FAQs, **Known issue reports** (`/kir`), **Certificates** (`/Certificates`), **Terms and
   conditions** (`/terms_and_conditions`); fetched 2026-12-26. **Returned "You need to enable JavaScript to run this
   app" — listing contents not captured; this is the single biggest evidence gap left in this dossier.**
9. docs.etas.com — "ETAS Documentation Portal"; fetched 2026-12-26; returned a 2,185-unit client-rendered shell
   (no version strings). Basis for §2c and §10.
10. ETAS GmbH, "RTA-FBL STLA V2.1.0 Release Notes",
    https://www.etas.com/media/a_downloads/etas-rta-fbl-stla-release-notes-v2-1-en-20241125.pdf — **2024-11-25**
    (located via search metadata; PDF not parsed). Basis for §2b — proof of public, dated, versioned RTA-family
    release notes and of per-OEM variant releases.
11. AWS Marketplace listing linked from source 7,
    https://aws.amazon.com/marketplace/pp/prodview-jlqt5o2xcsi3m — fetched 2026-12-26; page is a client-rendered
    application shell, **no ETAS product data or price extractable**. Existence grade B, price unknown.
12. TASKING (competitor toolchain vendor), "ETAS" technology-partner page, https://www.tasking.com/company/partner/
    technology/etas — undated; fetched via search 2026-12-26. Basis for §1/§8/§9 (RTA-OS standalone availability and
    "currently used in many series production projects"). Grade C (partner-page boilerplate, no date).
13. Wikipedia, "AUTOSAR" — descriptions "ISOLAR-A: An authoring tool used for architecture design, system
    configuration, and managing AUTOSAR XML (ARXML) descriptions"; "ISOLAR-B / RTA-BSW: The Basic Software stack and
    configuration tool, providing standard modules for communication (CAN, LIN, Ethernet), memory management,
    security, and diagnostics". **Grade C tertiary** — used only for tool taxonomy, cross-checked against ETAS's own
    nav naming.
14. AUTOSAR Consortium, "R25-11 release overview" — **2025-11-27**; used only as the reference point for the current
    CP release when assessing source-7's/wave-1's release-train inference (§2d, conflict F).
15. Texas Instruments, "Hercules Safety Microcontrollers" training deck — **2013-10-28**, lists "ETAS RTA-OS &
    RTA-RTE" among AUTOSAR/ASIL-relevant components. Historical corroboration for §5 (long public trail), not used
    for current claims.
16. Wave-1 library claims corrected here: SW-L05-030, SW-L03-007, SW-L07-020 (as recorded in L05, L03 and
    L07; SW-L07-020 is also carried in `registers/corrections.json`; all `as_of` 2026-12-26) and adjudications.md lines 179, 424-425, 444-446, 805, 813-814, 1017.
    The `542` vs `542000000` unit mismatch noted at adjudications.md line 1017 is resolved in favour of
    **€542 million (2025)** per source 6.
17. **Access note for this dossier:** etas.com server-renders readable marketing copy (unlike elektrobit.com in
    D05), so §1–§8 rest on primary vendor text; but **every substantive evidence object (certificates, release
    notes, documentation, licence terms, marketplace price) is either a PDF that was not parsed or a
    JavaScript application that did not render.** A browser-driven pass is required to move this dossier from grade
    B to grade A.

## Machine-readable summary

```yaml
id: D07
records: [SW-L05-030, SW-L03-007, SW-L07-020]
artifact: RTA-CAR (AUTOSAR CP BSW/OS/RTE) + RTA-VRTE (Adaptive) as "Vehicle Software Platform Suite" profiles
owner: ETAS GmbH (Robert Bosch subsidiary; NOT "ETAS AG")
buildable: conditional
evidence_grade: B
company_anchor: "EUR 542 m sales 2025, ~2,700 staff, 39 locations/14 countries, founded 1994 (etas.com, fetched 2026-12-26)"
cert_refs_found:
  - "ETAS compliance page: 'RTA-OS and RTA-RTE are certified for ISO 26262' - certificates published in a PUBLIC download-centre folder (/Certificates, search=ISO26262) but the listing is a JS app; printed number, edition and ASIL scope NOT extracted"
  - "RTA-VRTE (Adaptive): ISO 26262 ASIL-B certification from TUEV SUED, 'on the first attempt' (ETAS newsroom, undated page, fetched 2026-12-26); ASIL-D SEooC 'actively pursuing'"
  - "RTA-CAR platform: ASIL-D appears only as a capability/deployment claim ('meets ... ISO26262 ASIL-D'; 'supporting ISO 26262 up to ASIL-D deployments', NXP S32N7 release 2026-01-09) - no third-party attestation of ASIL D found"
  - "Organisation level: ISO 9001:2015, ISO 14001, IEC ISO 17025, ISO/SAE 21434, ISO 27001, ISO 45001, TISAX (Bochum, Munich, Berlin, Stuttgart, Plymouth), Automotive SPICE 'up to capability level 2'"
  - "Purchasable evidence object: per-profile 'Functional Safety Qualification Pack' (VSP Suite page)"
licence_model: "No public price or structure ('flexible pricing model'); module/profile purchase with sales in the loop; Functional Safety Qualification Packs as separate deliverables; RTA-OS licensable standalone; public Terms-and-Conditions folder and AWS Marketplace Starter Kit exist but are not machine-readable; production royalties unknown"
adoption_grade: in-production
lock_in: high
exit_hatch: "Unique among the three Western CP BSW vendors: suite is 'based on S-Core' (Eclipse open-source base), so the exit route can be toward an open stack rather than a rival vendor - conditional on unverified Eclipse licence terms"
open_questions:
  - "RTA-OS / RTA-RTE certificate numbers, ISO edition, ASIL scope (public but JS-gated download centre)"
  - "Is the whole RTA-CAR module set certified, or only OS + RTE?"
  - "RTA-VRTE ASIL-D SEooC status and the date of the ASIL-B announcement"
  - "AWS Marketplace Starter Kit price and licence terms"
  - "Contents and ASIL ceiling of the 'Functional Safety Qualification Pack' (flyer 2025-09-08 unparsed)"
  - "Public RTA-CAR <-> ASR mapping and derivative/compiler matrix (details-integration subpage)"
  - "ETAS software Terms and Conditions: source-code rights, modification rights, royalties"
  - "Eclipse S-CORE licence name and obligations (census says 'Eclipse Software Distribution License', unverified)"
  - "AUTOSAR partnership tier under current naming (census 'Core Partner' is stale)"
  - "Does ETAS publish a vECU for Classic, and is it licensed with RTA-CAR?"
conflicts:
  - "adjudications.md L444-446: 'no certificate/report numbers in public material for RTA-OS' -> narrowed: certificates are published in a public folder; identifiers not machine-readable (browser transcription needed)"
  - "SW-L05-030: 'ISO 26262 certified up to ASIL D' overstates third-party attestation (only ASIL-B for RTA-VRTE is assessor-named; RTA-OS/RTE certification lacks public ASIL+edition)"
  - "SW-L07-020: owner_org 'ETAS AG' -> ETAS GmbH; empty apis/certification/adoption fields are fillable from the vendor's own page"
  - "SW-L03-007: 'RTA releases follow AUTOSAR release trains' unsupported by public pages -> label as inference"
  - "SW-L05-030: 'AUTOSAR CP remains a Core Partner position' -> stale tier label (same defect as D06 conflict D)"
  - "Wave-1 'held, not printed' item on RTA-VRTE ASIL-B -> resolved on the English ETAS page (TUEV SUED named)"
```
