# MotionWise safety middleware (+ NXP CoreRide) and the TTP lineage — TTTech Auto AG / NXP

**Layer** L05 · **Census records** SW-L05-038 (primary), merged: SW-L05-048 (TTP/C, TTP/A) · **As of** 2026-12-26 · **Confidence** **high for the corporate and certification facts, low for adoption** — this dossier is the only one of the four in this study where a vendor publishes dated third-party certificates, and simultaneously the only one where not a single named OEM programme could be confirmed from a dated primary source.

**Headline, stated up front because it inverts pass 1:** SW-L05-038 records *"MotionWise marketed as ASIL-D capable with safety manual; **no public certificate ID**."* That is now false. As of 2026-12-26 the vendor's own **Certifications & Compliance** page lists five certificates, each with a product name, a date, a standard, an issuing body (TÜV NORD for both functional-safety certificates) and a downloadable PDF. Separately, the company named in the record no longer exists under that name: TTTech Auto was completed into NXP on 2025-06-17 and renamed **TrustMotion** on 2026-04-30. And the TTP record merged into this dossier (SW-L05-048) attributes a protocol to the wrong corporate body: TTP is sold today by **TTTech Computertechnik AG** out of an *aerospace* product tree, not by the NXP-owned automotive entity.

---

## 1. What it actually is

Three different things are conflated under "TTTech Auto / MotionWise". Separate them first, or the adoption and certification evidence gets mixed.

| Thing | What it is now | Owner as of 2026-12-26 | Evidence |
|---|---|---|---|
| **MotionWise safety middleware** | Deterministic execution + communication + health/state management layer for mixed-criticality workloads on automotive SoCs/MCUs, sold as a product plus an integration service | **TrustMotion Austria GmbH**, 100 % of NXP Semiconductors since 2025-06-17 | trustmotion.com product tree, read 2026-12-26; NXP completion release dated 2025-06-17 |
| **TTP/C, TTP/A (time-triggered protocol)** | A 1990s-era time-triggered fieldbus; today a *aerospace* product line (TTPController, TTPSimulate test systems) | **TTTech Computertechnik AG** (TTTech group, non-automotive); *not* TrustMotion, *not* NXP | tttech.com `/know-how/time-triggered-protocol-ttp`, footer "© 2026 TTTech Computertechnik AG", product links under `/aerospace/products/…` |
| **N4 network controller, PM-300 data loggers** | TTTech-era automotive *hardware* products that came with the Auto business | TrustMotion Austria GmbH | trustmotion.com `/hardware-products` |

MotionWise, in the vendor's own decomposition (fetched 2026-12-26):

- **MotionWise Safety Middleware** (umbrella product page): "ensures a safe and deterministic execution environment for mixed-criticality software applications", with four stated benefit claims — reduced integration time/cost, "guarantees freedom from interference between mixed-criticality applications", "correct-by-design system enables early detection of errors and resource issues", "seamless integration in customer development environments".
- **MotionWise Schedule** — the scheduling engine: "ASIL D-compliant solution, compatible with both Ethernet and shared memory architectures" (product page). Algorithms "designed to solve NP problems, effortlessly generating task and network scheduling solutions while eliminating the need for manual OS configuration iterations".
- **MotionWise Schedule for QNX SDP 8.0 and QOS 8.0** — a *named OS-version-specific variant*, product page dated 2026-01-28. Its existence is the single most consequential fact in this dossier for a buyer, because it means the certified artefact is a **port pinned to an OS release**, not a portable library (§5, §9).
- **MotionWise Communication** — communication stack: "AUTOSAR-compliant APIs with high-performance zero-copy communication … signal-based and service-oriented communication over CAN and Ethernet. Built-in end-to-end protection, SOME/IP integration, and TSN-enabled scheduling" (product page, 2026-03 image assets); claims "ASIL D quality, compliant with ISO 26262 certification" (page snippet dated 2025-12-11).
- **MotionWise Creator** — the tool suite at the core: "supports every step of the safety-relevant process, including design, planning, build, and validation."
- Cross-cutting features named on the umbrella page: Time Synchronization ("time-triggered execution provides strong time isolation between tasks, enabling mixed-criticality on the same CPU cores … global time base … In combination with Time-Sensitive Networking (TSN), we achieve deterministic properties spanning from application to communication"), Safety Monitoring and Management (global supervision, error handling, "including fail-operational systems"), System State Management ("orchestrates the lifecycle of ECUs, SoCs and hosts within a driving cycle").
- **Services sold alongside it:** "MotionWise Customer Programs Integration", "Safety Consulting", "Electronic Controls Design". MotionWise is priced as product + engineering days, not as a download.

**What about NXP CoreRide?** The census record's title couples the two. Nothing on the current TrustMotion product pages names a single SoC vendor — the compatibility line is deliberately generic: "Interoperable with a variety of SoCs/MCUs available in the automotive market." That is the opposite of what NXP ownership predicts, and it is exactly what NXP's own acquisition FAQ promised ("Will TTTech Auto continue supporting other chip vendors or platforms? **Yes.** TTTech Auto will continue to operate with platform independence, openness and neutrality"). the study found **no dated primary source at the study cut-off establishing a CoreRide-specific MotionWise claim**; treat the coupling as commercial-incentive, not as a documented technical dependency, and see §12 conflict 14.

---

## 2. Version and release reality

There is **no public version train** for MotionWise — no release notes, no version numbering scheme, no download page, no change log, no security advisory feed. What is public is enough to date the *portfolio*, which is a different thing:

| Date (source) | Artefact | What it fixes |
|---|---|---|
| 2025-01-07 | NXP announcement of acquisition agreement (USD 625 M, incl. TTTech's 35.8 % stake) — *census-sourced; the completion release read here only refers to "the previously announced agreement from January 2025" and does not restate the price* | corporate |
| 2025-01-15 | Certificate: **Cybersecurity Management System**, "TTTech Auto is ISO/SAE 21434:2021 Certified" | process cert, old legal name |
| 2025-06-17 | NXP release: acquisition **completed** (dateline "EINDHOVEN, The Netherlands, June 17, 2025") | corporate |
| 2025-11-14 | "MotionWise Safety Middleware – Product Brief" PDF (filename contains **Classic**) | product baseline |
| 2025-12-11 | MotionWise Communication product page content ("Linux, QNX operating systems and Android support") | product |
| 2026-01-28 | **MotionWise Schedule for QNX SDP 8.0 and QOS 8.0** page | OS-pinned variant exists |
| 2026-02-02 | Certificate: MotionWise Schedule **ISO/SAE 21434:2021**; and MotionWise Schedule for QNX OS for Safety 8.0 **ISO/SAE 21434:2021** | product certs |
| 2026-03-04 | Certificate: MotionWise Schedule **ISO 26262:2018 — TÜV NORD**; and MotionWise Schedule for QNX OS for Safety 8.0 **ISO 26262:2018 — TÜV NORD** | product certs |
| 2026-04-30 | Rename release: "TTTech Auto … will be operating under the new name, **TrustMotion**"; Chris Greentree named GM, succeeding Stefan Poledna who "has transitioned into the role of Chief Technology Officer"; "TrustMotion (former TTTech Auto), part of NXP"; "series production experience from millions of vehicles" | corporate |
| 2026-07 | Feature imagery on the umbrella page still being refreshed (`/sites/default/files/2026-07/…`) | site is live, not a tombstone |

Diligence consequences:

- The naming event is **recent and incomplete**. On 2026-12-26 the site still carries a persistent banner "TTTech Auto Becomes TrustMotion", the stylesheet/logo path is still `/themes/custom/tttech/`, the certificate PDF filenames are still `ISO21434_Certificate_TTTech_MW.pdf` / `TUV Nord Certificate MW Schedule.pdf`, and the 2025-01-15 CSMS certificate is issued to **TTTech Auto** as a legal name. Contracts, quality manuals, safety manuals and certificate names in an active programme will therefore straddle three identifiers (TTTech Auto AG → TTTech Auto (NXP) → TrustMotion Austria GmbH). That is administrative risk, not technical risk, but it lands on the assessor's desk (§10).
- The "Classic" token in the 2025-11 product-brief filename, next to an umbrella page that claims Classic **and** Adaptive AUTOSAR interoperability, indicates the layer scope documents the Classic-oriented SKU; the Adaptive story is not separately documented in public. Not determinable from public material which SKU is ISO 26262-certified for Adaptive deployments — see §5, the certificate scope is narrower than the umbrella product.
- No public **PCN / EOL / security advisory** mechanism exists. There is a "Responsible Disclosure Policy" page in the site footer, which is a positive signal, but no published advisory archive. A programme that needs CVE-style tracking for a middleware component has to obtain it contractually.

---

## 3. Interfaces a developer touches

Ranked by how much of the developer's day they own:

1. **The schedule specification.** You declare "scheduling properties such as deadlines, jitter, and resource needs once", and Creator emits the configuration. The public interface a team actually lives in is therefore *timing constraints*, not an API. The vendor explicitly positions this as replacing per-OS tuning ("eliminating the need for manual OS configuration iterations") — which is the value proposition and the lock-in in one sentence.
2. **MotionWise Creator** (design → planning → build → validation). Not downloadable, not documented publicly. Whoever's CI builds the system runs a vendor tool whose project format is the de facto system definition.
3. **AUTOSAR-compliant APIs** for communication (Classic and Adaptive claimed as "interoperable"), plus **SOME/IP** integration and "built-in end-to-end protection". Note the vendor says *AUTOSAR-compliant APIs* and *interoperable with* AUTOSAR platforms — it does **not** claim an AUTOSAR Conformance Class certificate here; the AUTOSAR logo/conformance claim is not public (cross-ref D06/D07/D09 for who actually holds AUTOSAR conformance evidence).
4. **Zero-copy IPC** across applications on one ECU and "distributed systems" — the mechanism and API name are not published.
5. **Global time base / TSN scheduling surface.** Time-sync and TSN-enabled scheduling are named, but no IEEE 802.1 clause is cited anywhere on the pages read (802.1AS/gPTP, 802.1Qbv, 802.1Qci are the obvious candidates given the described behaviour — **that mapping is an inference, not the vendor's statement**). Cross-ref D49 for who owns the automotive-Ethernet conformance story; cross-ref D25/D26 for the SoC-vendor TSN stacks this has to sit on.
6. **Health/state-management API**: global supervision, error handling for fail-operational systems, and ECU/SoC/host lifecycle orchestration "within a driving cycle".
7. **DDS interoperability** (frameworks line) — so the boundary with an Apache/EPICE-like DDS data plane is a claim, not a spec; cross-ref D19, D17.
8. **Data-logger tooling** (PM-300, customer portal, Atlassian service desk) — a separate developer surface inherited from the hardware business.

**Notably absent:** unlike NVIDIA (DriveOS/Halos developer portal, public docs) and Qualcomm (public `docs.qualcomm.com` bundle), **no public header, API reference, or documentation URL exists for MotionWise**. Everything developer-facing is behind "Request Information". The absence of an API name in public is a stronger access signal than an NDA wall (compare D26 §3, where the bundle number at least reveals that the interface inventory exists).

---

## 4. Standards and conformance

Keep the three words apart; the vendor mostly uses the weakest one correctly and the certification index the strongest one accurately.

| Standard | Vendor status wording | What is actually substantiated | Grade |
|---|---|---|---|
| **ISO 26262:2018** | "Certified"; TÜV NORD named as issuer | Certificates **exist and are public** for *MotionWise Schedule* and *MotionWise Schedule for QNX OS for Safety 8.0*, both dated 2026-03-04 | **A** (existence/date/assessor), **C** (contents — see §5) |
| **ISO/SAE 21434:2021** | "Certified" | CSMS certificate 2025-01-15 (issued to TTTech Auto); product certificates 2026-02-02 for both Schedule variants | **A** (existence), **C** (contents) |
| "ASIL D" | "ASIL D-compliant solution" (Schedule), "ASIL D quality, compliant with ISO 26262 certification" (Communication) | The **ASIL rating that applies to your deployment is inside the certificate and safety manual**, not on the index page. Do not carry "ASIL D" into a safety case from a marketing page | **B** wording, **C** level as applied |
| **AUTOSAR Classic / Adaptive** | "Interoperable with Classic and Adaptive AUTOSAR platforms" | Interoperability claim only; no conformance-class certificate published, no AUTOSAR partner listing read at the study cut-off | **C** |
| **SOME/IP** | "SOME/IP integration" | Feature claim; spec release not stated. Cross-ref D10 | **C** |
| **DDS** | "Interoperable with … the DDS framework" | Feature claim; no DDS specification version, no OMG compliance statement | **C** |
| **TSN** | "In combination with Time-Sensitive Networking (TSN), we achieve deterministic properties spanning from application to communication" | Correct positioning — and the key data point for §8/§12: the time-triggered *idea* now travels on TSN, not on TTP. Specific IEEE clauses unnamed | **B** as direction, **C** as conformance |
| **End-to-end protection** | "Built-in end-to-end protection" | Mechanism/profile not named (AUTOSAR E2E profile number would be the citable thing). Cross-ref D46 for the E2E/protection standards plumbing | **C** |
| **SAE AS6003 (TTP)** | Vendor page: "SAE International has released the SAE AS6003 (TTP) standard"; the TTPController "implements functionalities and features according to SAE AS6003" | This is the *only* standard citation on the vendor's own TTP page. Census's "IEC 61158 Type 11" is a secondary/encyclopedic attribution, not the vendor's | **B** for AS6003; **C** for IEC Type 11 |
| **ISO 21448 (SOTIF)** | not claimed | No claim found | n/a — state it, do not assume it |

---

## 5. Certification and safety posture

This is the strongest evidence base in the whole study. Everything below is from the vendor's own Certifications & Compliance index, read 2026-12-26.

| # | Certified item | Standard / edition | Issuing body | Date on index | Public artefact |
|---|---|---|---|---|---|
| 1 | TrustMotion (former TTTech Auto) — **Cybersecurity Management System** | ISO/SAE 21434:2021 | (as printed on index) | **15 Jan 2025** | PDF, issued under the name *TTTech Auto* |
| 2 | **MotionWise Schedule** | ISO/SAE 21434:2021 | (as printed) | **02 Feb 2026** | `ISO21434_Certificate_TTTech_MW.pdf` |
| 3 | **MotionWise Schedule** | **ISO 26262:2018** | **TÜV NORD** | **04 Mar 2026** | `TUV Nord Certificate MW Schedule.pdf` |
| 4 | **MotionWise Schedule for QNX OS for Safety 8.0** | ISO/SAE 21434:2021 | (as printed) | **02 Feb 2026** | `ISO21434_Certificate_TTTech_MW_QNX.pdf` |
| 5 | **MotionWise Schedule for QNX OS for Safety 8.0** | **ISO 26262:2018** | **TÜV NORD** | **04 Mar 2026** | `TUV Nord Certificate MW Schedule QNX.pdf` |

Four readings that matter more than the table:

1. **Scope is narrower than the product brand.** There are **no certificates for "MotionWise Safety Middleware" as a whole, and none for MotionWise Communication** — while the Communication page says "compliant with ISO 26262 certification". If a purchase order says "MotionWise" and the safety case cites certificates 3 and 5, the communication stack's ISO 26262 lineage is *unsupported by the vendor's own published index*. Ask for it in writing; it may exist unpublished, but it is not public.
2. **The safety case is per-OS-port.** Two of five certificates are for the QNX variant specifically. Read plainly: rehosting the same scheduling engine onto a different OS is a **re-certification event**, not a rebuild. This is the single most important line in this dossier for a platform team, and it is a lock-in mechanism disguised as a compliance fact (§9, mechanism 2).
3. **Assessor is named for functional safety; a second assessor sits under the same roof.** TrustMotion's ISO 26262 evidence comes from **TÜV NORD**; the QNX OS for Safety 8.0 guest it is certified on is, per D01, certified by **TÜV Rheinland**. A customer integrating both therefore assembles a composite argument from **two different assessment bodies with two safety manuals and two sets of assumptions of use**. That is normal and not a defect — but nobody should assume one certificate imports the other's AoU. The TrustMotion cert #5 is the artefact that presumably consumes QNX's AoU; only the PDFs say whether that chain is closed. **Verdict: MotionWise is, of the four middleware platforms in this study, the only one that hands a customer a citable third-party certificate for the middleware itself** — NVIDIA names an assessor without publishing certificate IDs (D25 §4/§5), Qualcomm names no assessor at all (D26 §4).
4. **What the certificates do not establish, from public material.** Contents of the five PDFs (certificate number, exact scope statement, ASIL ceiling asserted, validity/expiry, whether the "up to ASIL D" wording is used, tool-qualification vs component-qualification) are **not determinable from this pass**: the files fetch but their text streams are not machine-extractable here. The filenames and index rows are verified; the inscriptions are not. Any safety case quoting a certificate number must open the PDF (a person can; do it in an afternoon) — recorded as open question 1.
5. **Process vs product.** Certificate 1 is a **CSMS** (organisation-level ISO/SAE 21434) and predates the rename by three and a half months. It is not a product certificate and it is issued to a legal name that no longer exists; post-rename re-issue status is not determinable from public material (open question 2). ISO 21434 CSMS certification is also *not* UNECE R155 type-approval — cross-ref D46, which owns that distinction.

No SOTIF (ISO 21448), no ISO/PAS 8800, no ASIL decomposition evidence, no FMEDA, and no safety-analysis artefacts are public. The umbrella page's "freedom from interference" and "fail-operational" claims are architectural assertions whose realisation depends on the host OS's partitioning — on QNX that is a certified mechanism (D01), on generic Linux it is materially weaker, and the index shows **no Linux certificate exists**. That asymmetry should decide which OS a safety channel runs on (§6).

---

## 6. Hardware and OS reach

Vendor wording as published, read 2026-12-26:

- **Semiconductors:** "Interoperable with a variety of SoCs/MCUs available in the automotive market." No vendor named. No ARM/RISC-V or core-count statement found.
- **Frameworks:** "Interoperable with Classic and Adaptive AUTOSAR platforms as well as the DDS framework."
- **Operating Systems (umbrella page):** "Compatible with **Linux, AUTOSAR OS and QNX** operating systems."
- **Operating Systems (Communication page, content dated 2025-12-11):** "Compatible with **Linux, QNX** operating systems and **Android** support."
- **Named, certificate-backed OS pairing:** QNX SDP 8.0 / QNX OS for Safety 8.0 (page 2026-01-28; certificates 2026-02-02 and 2026-03-04).

**INTEGRITY is not there.** Neither the umbrella page, nor the Schedule page, nor the Communication page, nor the certifications index lists Green Hills INTEGRITY; nor does PikeOS or SYSGO appear anywhere in the navigation the study read. The premise carried from pass 1 into the census — that "MotionWise runs on QNX/INTEGRITY/Linux" — is **not supported by current public material**; the supported set is QNX / Linux / AUTOSAR OS / Android, with certification only on QNX. Either an older TTTech Auto claim existed and was removed, or the claim was never the vendor's. Do not repeat it without a dated citation (§12 conflict 11).

What MotionWise's OS story means for the OS dossiers — **cross-reference, do not duplicate**:

- **D01 (QNX OS for Safety)** — this is where MotionWise has real, dated, third-party evidence. Two of the five TrustMotion certificates name QNX OS for Safety 8.0. Practically: a QNX-based ECU buying MotionWise Schedule acquires a middleware whose schedule engine was assessed on *that* guest, which shortens the composite case. D01 should carry the OS-side facts (its own TÜV Rheinland certificate, ASIL D, AoU); this dossier only supplies the *consumer* side of QNX's assumptions of use. Add TrustMotion/TTTech Auto to D01's certified-partner evidence set.
- **D02 (INTEGRITY)** — record as a **negative finding**: no MotionWise-on-INTEGRITY evidence survives as of 2026-12-26. If D02 needs a certified middleware running on INTEGRITY, it must find its own citation; it cannot borrow this one.
- **D03 (PikeOS)** — no relationship found in either direction.
- **D05/D06/D07 (EB tresos, Vector MICROSAR, ETAS RTA)** — MotionWise positions *alongside* Classic/Adaptive AUTOSAR stacks, not instead of them; the "AUTOSAR-compliant APIs" line is the boundary. Whoever owns those dossiers should note that a MotionWise customer's AUTOSAR SKU question is an interoperability question, not an ISO 26262 one.
- **D25 / D26 (NVIDIA Halos, Qualcomm Ride)** — both are "middleware swallowed into the SoC" (pass 1's theme). MotionWise is the counter-case: a **vendor-neutral third-party** middleware whose certification is per-OS rather than per-SoC. On NVIDIA Thor or Qualcomm Ride, MotionWise would be the layer *outside* the vendor's safety narrative — and the TrustMotion index contains no SoC-specific certificate at all, so on those platforms its certified scope still points back at QNX, not at the silicon.
- **D49 (automotive Ethernet / T1S)** — MotionWise's TSN claims route here for conformance substance.
- **D28** — cross-ref only: the MotionWise *data-logger* line (PM-300, capture modules, customer portal) is a second tooling dependency in the same programme; the debug/trace oligopoly is owned there.

---

## 7. Licensing and commercial terms

- **No public artefacts.** No SDK, no evaluation licence, no download page, no developer portal, no price. Every product page terminates in "Request Information" / "Get in touch" (`/contact-software-products?product=MotionWise%20Safety%20Middleware`).
- **What *is* public is unusually good for this layer**: the full certification index with PDFs, and dated product briefs (`MotionWise Classic Product Brief.pdf`, 2025-11-14). An assessor can therefore verify a supplier's safety claims **before** signing an NDA — which is impossible for NVIDIA (gated), Qualcomm (portal-gated) and any Tier-1. As market intelligence this is a deliberate posture, and it is a competitive differentiator for TrustMotion against both silicon vendors.
- **The service is the SKU.** "MotionWise Customer Programs Integration" is listed as a product-adjacent service line, with "Safety Consulting" separate. Budget expectation: middleware licence + integration days + tool licences, per programme. Absolute prices, licence model (per-seat / per-unit / royalty), and whether NXP bundles MotionWise into S32/CoreRide commercial terms are **not determinable from public material**.
- **Support portals that exist publicly are hardware-only** (Data Logger customer portal, Atlassian service desk for data loggers). There is **no public MotionWise developer support surface** — so escalation paths, security-notification SLAs and AoU updates for the middleware are contractual artefacts.
- **Corporate-neutrality commitments are on the record.** NXP's own acquisition FAQ answers the question a non-NXP silicon customer would ask, and names the mechanism: "Will TTTech Auto continue to operate with platform independence, openness and neutrality? Yes"; and "Will the acquisition affect **The Autonomous** initiative? No, The Autonomous initiative will continue … to establish a protected environment when collaborating with other SoC suppliers." The Autonomous surviving the acquisition is the structural reason a Chinese or Western OEM can still buy MotionWise for a non-NXP SoC — a pre-certified, protected collaboration envelope rather than an NXP channel. (Both quotations read directly from trustmotion.com, 2025-06-17 release.)
- **Entity/licence continuity risk from the rename:** certificates and the CSMS are issued to "TTTech Auto", the operating entity is now "TrustMotion Austria GmbH", ownership is NXP. Any licence assigned to a prior legal entity needs novation paperwork; expect it, and check it before audit rather than during.
- **Chinese vs Western access — where documented vs not.** What is documented: the vendor markets **China OEM programmes** (census record) and keeps a single global site with no regional partitioning, no export-control statement, and a "Responsible Disclosure Policy" page. What is **not** determinable from public material: whether NXP ownership changes access for Chinese customers (NXP is itself a Netherlands/US-listed vendor with substantial China revenue and has no published MotionWise-specific restriction), and whether any ITAR/EAR classification attaches to an ISO-26262-certified scheduling engine. Neither is asserted.

---

## 8. Adoption evidence

Grading rule applied: **announced** / **in-production** / **programme-confirmed by a named OEM** / **design-win (aggregate)** / **unknown**, and each claim must be sourced to a dated primary artefact to rise above `announced`.

| Claim | Source quality as found | Grade | Assessment |
|---|---|---|---|
| "series production experience from millions of vehicles" (TrustMotion, rename release 2026-04-30) | vendor aggregate, no OEM, no vehicle, no date | **announced** at best; refuse as evidence | Classic press-release-grade number. It is not falsifiable and it does not identify a programme. Pass 1's warning applies verbatim. |
| **VW/Audi (CCP)** design win (SW-L05-038) | census record, `confidence: medium`, no dated primary link found at the study cut-off | **unknown** in this dossier | Cannot be raised to programme-confirmed without a dated VW/Audi or CARIAD statement. Historical Audi co-development with the TTTech group is widely repeated; repeating it does not source it. Flagged in §12. |
| **Porsche** design win (SW-L05-038) | census record, no dated primary source located | **unknown** | Same. Any relationship between a Porsche programme and Porsche's historic equity interest in the wider TTTech group must not be conflated; neither is sourced here. |
| **Chinese OEM** design wins (SW-L05-038) | census record, no OEM named | **unknown** | Unnamed customer groups are not programme confirmations. |
| Revenue "around EUR 350 M" (SW-L05-038) | census, unsourced | **unknown** | Needs a dated primary source; NXP's completion release as read here does not restate revenue or backlog. |
| **QNX/BlackBerry platform partnership** | dated: partnership news 2024-03-07 ("pre-certified to support relevant safety standards (ISO 26262 up to ASIL D) and security standards (ISO 21434)"); product page 2026-01-28; **certificates 2026-02-02 / 2026-03-04** | **programme-confirmed at Tier-0 level** | The only adoption fact in this dossier resting on dated primary artefacts from **two independent companies plus an assessor**. It confirms a *platform* commitment, not a vehicle programme. |
| TTP in road vehicles today (SW-L05-048: historic BMW X5/X6 brake/suspension) | vendor page gives only "used in commercial applications since 2002" and "employed and proven in demanding **aerospace** programs"; product links are all `/aerospace/…`; BMW item is encyclopedic and pass 1 already flagged it | **unknown** / historical | **No new time-triggered (TTP) automotive design win is findable in 2025-2026 public material.** A targeted search (TTP/C + design win, 2025-2026) returned only academic papers (MDPI on the AS6003 startup model, an IOP "HS-TTP" bandwidth variant) and encyclopedic/glossary pages. Pass 1's judgement — TSN has taken the determinism role — **survives**, with the sharpening that the determinism concept migrated *into* MotionWise (time-triggered execution + TSN) while TTP itself moved *out* of automotive into aerospace. |
| MotionWise **discontinued**? | no signal | n/a | Wrong direction: pages refreshed 2026-07, certificates issued 2026-03. Actively marketed. |

**Adoption verdict:** `unknown` as of 2026-12-26 under the grading rule, because not one named-OEM vehicle programme is confirmable from a dated primary source readable at the study cut-off — against `in-production` for NVIDIA (Mercedes CLA, D25) and Qualcomm (BMW iX3, D26). This is the paradox worth putting in the study's conclusions: **the middleware vendor with the most public certification evidence has the least citable programme evidence**, while the silicon vendors have the reverse profile. A buyer's safety case can cite TrustMotion's certificates today; a buyer's *references* slide cannot cite a single TrustMotion car. The likely explanation is a NDA-heavy Tier-1-mediated go-to-market (MotionWise ships inside someone else's domain controller), which the "Customer Programs Integration" service line supports — but that is an inference, not evidence.

---

## 9. Lock-in mechanics

Ranked by how much they cost to reverse:

1. **The system schedule is a build artefact you cannot generate yourself.** Deadlines, jitter and resource needs are declared once and compiled by Creator into OS and network configuration. Removing MotionWise means re-deriving every timing constraint by hand for a different OS — i.e. re-doing the integration work the purchase was supposed to eliminate. The vendor's own benefit sentence is the lock-in sentence.
2. **Certification scope is pinned to an OS version (certificates #4/#5 name QNX OS for Safety 8.0).** Switching OS, or even taking a new QNX major release, converts a platform-porting task into a **re-certification programme** with assessor time and cost. This is the most durable lock-in in the dossier, and the only one that costs money rather than engineering days. It is also the reason this dossier's `lock_in` is **high** despite MotionWise having zero CUDA-class proprietary compute dependency.
3. **Determinism is a system-wide property, not a library.** "Strong time isolation between tasks, enabling mixed-criticality on the same CPU cores" over a "global time base" means the ECU's temporal architecture is designed around MotionWise. Extracting it invalidates the freedom-from-interference argument for *every* co-hosted function — the integration evidence inverts into re-validation of the whole system.
4. **No public documentation surface.** Knowledge of MotionWise resides in vendor-delivered services and gated artefacts. There is no hireable talent pool with a public reference manual to read, and no self-service evaluation. Dependence on the vendor's integration services (mechanism 6) is caused by this.
5. **Ownership change is now a portfolio risk you cannot hedge.** A 100 % subsidiary of a silicon vendor has a structural incentive to be best on that vendor's SoCs and slowest elsewhere. The public pages show the opposite today (no SoC vendor named, neutrality FAQ, The Autonomous preserved) — which is the mitigation — but the mitigation is a *commitment*, not a *contract*, and it is one acquisition-cycle old.
6. **Integration-as-a-service dependency.** "MotionWise Customer Programs Integration" is the on-ramp, so schedule bring-up competence is rented, and the schedule (mechanism 1) is generated with vendor participation.
7. **Second, independent vendor dependency inside one programme.** N4 network controllers and PM-300/PT-15B/PT-20MG data loggers plus a dedicated customer portal are natural companions to a MotionWise programme, each with its own tooling, licences and EOL clock. (Deep dive belongs to D28 for the debug/trace side.)

**Countervailing factors, stated so the rating is fair:** no proprietary ISA or GPU dependency (unlike CUDA/NvSci in D25, or the Hexagon NPU compiler coupling in D26); AUTOSAR-compliant, SOME/IP and DDS-facing APIs at the boundaries, which reduces *interface* switching cost; a sealed hardware dependency of zero — MotionWise runs on commodity automotive silicon; and the certificates are **publicly verifiable without an NDA**, so a replacement can be assessed against a known evidentiary bar.

**Overall: `high`** — driven by certification-scope pinning and system-timing entanglement rather than by API or instruction-set captivity.

---

## 10. Integration risk and known failure modes

1. **Scheduler unsatisfiability at scale.** Global scheduling of task + network placement is NP-hard; the vendor sells automation of it. In practice, when a schedule will not solve, the debugging loop is "change the constraint model, ask the vendor", which converts a technical problem into a support-ticket problem (mechanism 6). Budget for vendor round-trips on timing convergence, and put response SLAs in the contract, since there is no public advisory/escalation surface.
2. **Re-certification on OS or QNX-version change** (mechanism 2). Plan the OS version as a safety-case dependency at kick-off, not at first port.
3. **Assuming "MotionWise is certified" when "MotionWise *Schedule* is certified."** Communication and the umbrella SKU have no certificate on the index. Buying the umbrella brand and citing the Schedule certificate in an assessment will be challenged.
4. **Carrying "ASIL D" from a product page into a safety case** without opening the certificate and safety manual for the applicable scope, ASIL ceiling and assumptions of use (§5 point 4).
5. **Linux as a safety-channel host.** Compatibility is claimed for Linux; certification exists only for QNX OS for Safety 8.0. A Linux-hosted safety channel needs the customer to supply what the certificates do not.
6. **Entity-rename documentary drift.** Certificates and the CSMS carry "TTTech Auto"; the contracting entity is "TrustMotion Austria GmbH"; the parent is NXP. Auditors ask about name mismatches. Add a novation/name-change evidence pack to the programme binder early (2025-06-17 completion, 2026-04-30 rename).
7. **CSMS issued 2025-01-15 under a defunct name** — confirm re-issue and validity window before relying on it for ISO/SAE 21434 organisational evidence.
8. **Strategy exposure through the parent.** NXP's semiconductor roadmap decisions now bound the vendor's willingness to keep first-class ports on competing SoCs. No public evidence of degradation as of 2026-12-26 (the opposite, in fact); treat as a watch item tied to The Autonomous's continued existence.
9. **No public version/PCN/EOL feed** (§2): platform teams cannot see what changed, so silent behaviour changes between programme builds must be caught contractually, not technically.
10. **TTP as a legacy liability rather than a capability.** If any part of a system still runs TTP/C (or TTP-derived code) and the supplier relationship assumed "TTTech = MotionWise's owner", the actual counterparty for the aerospace-side TTP IP is a different company (TTTech Computertechnik AG). Supply, support and IP licensing for TTP do **not** come from NXP/TrustMotion. Programmes that assumed otherwise have an uncontracted dependency.

---

## 11. Alternatives and the actual trade

| Need | Alternatives | Why it is or is not a swap |
|---|---|---|
| Certified deterministic scheduling on QNX | MotionWise Schedule (TÜV NORD, 2026-03-04) vs. **doing it directly on QNX partitioning** (D01) vs. INTEGRITY/PikeOS partitioning (D02, D03) | If your system is single-SoC and modest in core count, host-OS partitioning plus in-house static scheduling is cheaper than a certified scheduler; MotionWise earns its keep on *distributed, multi-SoC, mixed-criticality* timing where global scheduling is genuinely hard. |
| Safety middleware on AUTOSAR Classic/Adaptive platforms | EB tresos (D05), Vector MICROSAR (D06), ETAS RTA (D07), Hirain INTWORK (D08, China) | These own the AUTOSAR stack; MotionWise positions as *interoperable* with them rather than replacing them, so the realistic question is which layer each occupies in your ECU, not which one to delete. |
| Deterministic communication | TSN on automotive Ethernet (D49) + IEEE 802.1 scheduling; SOME/IP stacks (D10); DDS/zenoh/Iceoryx (D19, D17) | TSN is the standards-based successor to what TTP sold; it delivers determinism at the network layer but not the *task* scheduling or the certificate. |
| The SoC-vendor bundle you already own | NVIDIA Halos / DriveOS + Edge Safety Link (D25); Qualcomm Ride Safe / FastADAS (D26) | Both claim some of the same ground (scheduling, FuSA communication, health monitoring) with the silicon in the box, and both gate their evidence. Trade: fewer vendors and one safety narrative, at the cost of SoC captivity and — critically — **no published certificate for the middleware layer** in either case. |
| TTP / time-triggered fieldbus | aerospace: SAE AS6003 TTP (TTTech Computertechnik AG); automotive: TSN, CAN FD, FlexRay (historical), AFDX in avionics | No automotive restart of TTP is documented; if a system still uses it, the market for second sources and support is essentially the original vendor. |
| Rust-based safety OS / open alternatives | Apex.OS (D12), Eclipse S-CORE (D13), Ferrocene (D33), SCADE (D35) | Open-source safety middleware is the strategic hedge against mechanism 2 (per-port recertification), but none of them currently ships a dated TÜV-NORD-issued ISO 26262 product certificate comparable to row 3 above — which is the whole reason MotionWise is worth money. |

**One-sentence trade:** you buy TrustMotion MotionWise Schedule for a *dated, named-assessor certificate* on a *pinned OS version* and a *global timing solver you cannot generate yourself* — and you pay for it with re-certification exposure on every OS change, zero public documentation, and not one publicly nameable car in which it ships.

---

## 12. Open questions / census conflicts

**Open questions (each needs a specific artefact to close):**

1. **Open the five certificate PDFs.** Extract certificate numbers, exact scope wording, ASIL ceiling, issue/expiry dates, and whether the TÜV NORD certificates are component certifications or SEooC/tool-qualification statements. Filenames and index rows verified; inscriptions not machine-readable at the study cut-off.
2. Has the **CSMS certificate (15 Jan 2025, "TTTech Auto")** been re-issued or amended since the 2026-04-30 rename?
3. Does any **MotionWise Communication** ISO 26262 certificate exist unpublished, given the page's "compliant with ISO 26262 certification" wording and its absence from the index?
4. Which **OEM programmes** are publicly nameable with a dated statement? None found; this is the record's weakest field and the highest-value follow-up.
5. Is there a **dated primary source for USD 625 M / 35.8 %** (the NXP 2025-01-07 release itself), and for the claimed ~EUR 350 M revenue? Neither was confirmed from primary at the study cut-off.
6. Does MotionWise ship on **NVIDIA Thor/Orin or Qualcomm Ride** today (cross-ref D25, D26)? No SoC name appears on TrustMotion pages.
7. Which **IEEE 802.1** clauses back the TSN claims, and who owns that conformance evidence (cross-ref D49)?
8. Was **INTEGRITY** ever a listed MotionWise host, and if so until when? Currently unfindable.
9. Post-acquisition, is there an **NXP commercial bundle** (S32/CoreRide + MotionWise) in customer contracts even though it is absent from public pages?

**Conflicts with census records (reported here; register files not edited):**

1. **SW-L05-038 `certification`: "no public certificate ID" — REFUTED.** Five dated certificates with a named assessor (TÜV NORD for both ISO 26262 rows) are published at `/product-documentation/certifications-compliance`, read 2026-12-26. Replace with "public certificates exist (ISO 26262:2018 + ISO/SAE 21434:2021, TÜV NORD, 2026-03-04) for MotionWise Schedule and its QNX OS for Safety 8.0 variant; certificate numbers pending transcription".
2. **Scope correction:** the certification covers **MotionWise Schedule**, not "MotionWise"/"ASIL-D capable middleware" generically. The census sentence should be product-scoped.
3. **Communication-claim mismatch:** the Communication page claims ISO 26262 compliance; no Communication certificate is published. Census should not treat "MotionWise" as uniformly certified.
4. **`owner_org` stale/wrong legal form:** operating entity as of 2026-12-26 is **TrustMotion Austria GmbH** (site footer, rename release 2026-04-30), not "TTTech Auto AG". Census should carry both names and the rename date.
5. **`homepage` mis-pointed:** record points to `investors.nxp.com`; the product/certification evidence lives on `trustmotion.com`. Keep the NXP release as a secondary source, not as the homepage.
6. **`owner_id: null`** while ownership is documented at 100 % since 2025-06-17 — link to the NXP organisation record in the org register.
7. **SW-L05-048 ownership mis-attribution (largest single correction):** TTP is currently sold by **TTTech Computertechnik AG** (footer "© 2026 TTTech Computertechnik AG"; all TTP product links under `/aerospace/products/…`; TTPController sourced from austriamicrosystems; standards cited as **SAE AS6003**). NXP bought **TTTech Auto**, now TrustMotion, whose catalogue contains no TTP item. The census places TTP in the automotive middleware layer under "TTTech" as if it shares the NXP-owned entity — it does not.
8. **SW-L05-048 `lock_in: "total where used"` violates the enum** (`low|medium|high`) — set `high` and move the qualifier to notes.
9. **SW-L05-048 standards field** mixes protocol properties with standards and cites "IEC 61158 Type 11" from encyclopedic sources; the vendor's own page cites **SAE AS6003**. Keep both but grade the IEC attribution secondary, extending pass 1's existing flag on the BMW X5/X6 item (which also remains secondary/unsourced).
10. **TTP status wording should change** from "displaced by TSN in 2026 SDV designs" alone to: **no automotive restart found; the vendor's own framing is aerospace-proven plus "in commercial applications since 2002"; the time-triggered concept survives inside MotionWise as time-triggered execution over TSN.** Pass 1's directional judgement holds and gains a mechanism.
11. **OS-support correction:** current pages list **Linux, QNX, AUTOSAR OS, Android**; **INTEGRITY is not supported by any current public TrustMotion page**, contradicting the "QNX/INTEGRITY/Linux" formulation carried into this study. If D02 needs it, source it separately.
12. **Adoption grading:** SW-L05-038's `adoption` field (VW/Audi CCP, Porsche, Chinese OEMs, ~EUR 350 M) is unsourced at record level; under this dossier's rule these are `unknown`, not design wins. Recommend either attaching dated primary sources or downgrading, and note `confidence: medium` currently overstates it.
13. **Positive addition to census:** MotionWise Schedule for QNX OS for Safety 8.0 is the **first cross-dossier certified pairing found in this study** (middleware TÜV NORD + OS TÜV Rheinland) and should be recorded as such in D01's evidence set rather than only here.
14. **CoreRide coupling:** no dated primary source found for a MotionWise–NXP CoreRide dependency; the census title's "(+ NXP CoreRide)" should be labelled an inference from ownership, not a documented product fact.
15. **Method note:** TrustMotion publishes certificate PDFs whose text streams resisted machine extraction at the study cut-off (same class of finding as the D26 `docs.qualcomm.com` `.md`-path trick) — "PDF certificate transcription" belongs in the diligence checklist, rather than assuming index pages are the limit of the evidence.

---

## Sources

**TrustMotion primary (all read 2026-12-26 unless noted)**
- Certifications & Compliance index — five certificate rows with product names, standards, dates (2025-01-15, 2026-02-02, 2026-03-04) and TÜV NORD as issuing body, plus PDF filenames.
- Product pages: MotionWise Safety Middleware (features, Compatibility = Linux / AUTOSAR OS / QNX; product-brief resource dated 14 Nov 2025; imagery under `/2026-07/`), MotionWise Schedule ("ASIL D-compliant solution"; "Compatible with Linux and QNX"), MotionWise Schedule for QNX SDP 8.0 and QOS 8.0 (page dated 2026-01-28), MotionWise Communication (content dated 2025-12-11; "ASIL D quality, compliant with ISO 26262 certification"; Linux, QNX, Android), N4 Network Controller, PM-300 Data Logger, Capture Modules, services (Customer Programs Integration, Safety Consulting, Electronic Controls Design).
- NXP completion release, dateline "EINDHOVEN, The Netherlands, June 17, 2025"; `datePublished: 2025-06-17` from embedded schema.org; verbatim platform-independence and The Autonomous FAQ answers.
- Rename release, "VIENNA, Austria, April 30, 2026"; `datePublished: 2026-04-30`; Greentree GM / Poledna CTO; "series production experience from millions of vehicles".
- Site chrome: banner "TTTech Auto Becomes TrustMotion"; footer "2026 TrustMotion Austria GmbH"; schema.org Organization block (Vienna address, "Austrian unicorn", `sameAs` LinkedIn); Responsible Disclosure Policy; data-logger portals.
- QNX partnership item dated 2024-03-07 ("pre-certified to support relevant safety standards (ISO 26262 up to ASIL D) and security standards (ISO 21434)").

**TTTech group primary**
- tttech.com `/know-how/time-triggered-protocol-ttp` — "TTP is used in commercial applications since 2002"; "employed and proven in demanding aerospace programs"; SAE AS6003 citation; TTPController / TTPSimulate product links under `/aerospace/…`; footer "© 2026 TTTech Computertechnik AG"; group-entity list (Aerospace, TTControl, Industrial, Zyne, RT-RK) — notably **no automotive-TrustMotion entity in the group list**, confirming the divestment.

**Siemens/Lauterbach primary (carried into D28)**
- press.siemens.com release HQCOPR202611097495EN, dated 10 November 2026, Munich.

**Third-party / supporting**
- Search index for TTP/C 2025-2026 design wins: MDPI *Applied Sciences* 13(9):5607 (2023-05-01) on the TTP/C AS6003 startup model; IOP *J. Phys.: Conf. Ser.* 3073 012010 "HS-TTP bus design and implementation"; Wikipedia / Grokipedia / Hilscher glossary pages (all encyclopedic — grade C, flagged before reuse).

**Infrastructure / method**
- Certificate PDFs fetched; text not machine-extractable at the study cut-off (open question 1). Census records read verbatim from `registers/software.csv` (SW-L05-038, SW-L05-048, SW-L06-010, SW-L06-011). Cross-references: D01, D02, D03, D05, D06, D07, D08, D09, D10, D12, D13, D17, D19, D25, D26, D28, D33, D35, D46, D49.

---

## Machine-readable summary
```yaml
id: D27
record: SW-L05-038
merged_records: [SW-L05-048]
artifact: MotionWise safety middleware (MotionWise Schedule, MotionWise Schedule for QNX OS for Safety 8.0, MotionWise Communication, MotionWise Creator) + TTP/C-TTP/A lineage
owner: TrustMotion Austria GmbH (former TTTech Auto), 100% NXP Semiconductors since 2025-06-17, renamed 2026-04-30; TTP remains with TTTech Computertechnik AG (not NXP)
buildable: "no"
buildable_note: "no public SDK, download, evaluation licence or developer portal; every product page ends in Request Information; MotionWise Creator is a vendor-licensed tool"
evidence_grade: A
evidence_grade_note: "A for corporate state and certification existence/dates/assessor (dated primary, read directly); C for adoption (no named OEM programme findable)"
cert_refs_found:
  - "MotionWise Schedule - ISO 26262:2018 - TUV Nord - 04 Mar 2026 - TUV Nord Certificate MW Schedule.pdf"
  - "MotionWise Schedule for QNX OS for Safety 8.0 - ISO 26262:2018 - TUV Nord - 04 Mar 2026 - TUV Nord Certificate MW Schedule QNX.pdf"
  - "MotionWise Schedule - ISO/SAE 21434:2021 - 02 Feb 2026 - ISO21434_Certificate_TTTech_MW.pdf"
  - "MotionWise Schedule for QNX OS for Safety 8.0 - ISO/SAE 21434:2021 - 02 Feb 2026 - ISO21434_Certificate_TTTech_MW_QNX.pdf"
  - "Cybersecurity Management System (TTTech Auto) - ISO/SAE 21434:2021 - 15 Jan 2025"
  - "certificate numbers/ASIL ceiling/validity inside PDFs not transcribed - open question 1"
  - "no certificate published for MotionWise Communication despite its ISO 26262 wording"
  - "no certificate for TTP; TTP standard citation on vendor page is SAE AS6003"
licence_model: "proprietary; no public SDK or pricing; certifications and product briefs public without NDA; MotionWise Creator tool licensed separately; integration sold as a service (MotionWise Customer Programs Integration); no public advisory feed, Responsible Disclosure Policy only"
adoption_grade: unknown
adoption_grade_note: "census claims (VW/Audi CCP, Porsche, Chinese OEMs, ~EUR 350M revenue) unsourced at record level and not confirmable from dated primary material at the study cut-off; vendor aggregate 'millions of vehicles' refused as evidence; only Tier-0 platform commitment to QNX OS for Safety 8.0 is corroborated by dated primary sources from two companies plus an assessor; no automotive TTP design win found - aerospace only"
lock_in: high
lock_in_drivers:
  - "system schedule generated by vendor tool = build artefact dependency"
  - "certificate scope pinned to OS version (QNX OS for Safety 8.0) converts OS migration into re-certification"
  - "time-triggered global time base entangles whole-system freedom-from-interference evidence"
  - "no public documentation/API surface; knowledge concentrated in vendor services"
  - "100% silicon-vendor ownership (neutrality is a commitment, not a contract)"
  - "second vendor dependency via N4 / PM-300 data-logger tooling"
standards: [ISO 26262:2018, ISO/SAE 21434:2021, AUTOSAR Classic, AUTOSAR Adaptive, SOME/IP, DDS, TSN, SAE AS6003]
os_support_public: [QNX SDP 8.0, QNX OS for Safety 8.0, Linux, AUTOSAR OS, Android]
os_support_not_found: [INTEGRITY, PikeOS]
cross_refs: [D01-qnx-os-for-safety, D02-green-hills-integrity, D03-sysgo-pikeos, D05-eb-tresos, D06-vector-microsar, D07-etas-rta, D09-autosar-capi-rights, D10-someip-vsomeip, D19-dds-family, D25-nvidia-drive-halos, D26-qualcomm-ride, D28-debug-trace-boot-oligopoly, D46-r155-r156-iso24089-uptane, D49-automotive-ethernet-t1s]
open_questions:
  - "transcribe certificate numbers, ASIL ceiling, scope and validity from the five public PDFs"
  - "was the 2025-01-15 CSMS certificate re-issued after the TrustMotion rename?"
  - "does any unpublished ISO 26262 certificate cover MotionWise Communication?"
  - "which named OEM programmes can be confirmed with a dated primary source? (none found)"
  - "dated primary source for USD 625M / 35.8% stake and for ~EUR 350M revenue"
  - "does MotionWise ship on NVIDIA Thor/Orin or Qualcomm Ride platforms?"
  - "which IEEE 802.1 clauses underwrite the TSN claims and who owns conformance evidence?"
  - "was INTEGRITY ever a supported MotionWise host, and until when?"
  - "is an NXP S32/CoreRide commercial bundle in customer contracts though absent from public pages?"
census_conflicts:
  - "SW-L05-038 certification 'no public certificate ID' REFUTED - five dated public certificates, assessor TUV NORD (read 2026-12-26)"
  - "SW-L05-038 certification scope is MotionWise Schedule, not MotionWise as a whole; Communication uncertified in public"
  - "SW-L05-038 owner_org stale: TrustMotion Austria GmbH since 2026-04-30, not TTTech Auto AG"
  - "SW-L05-038 homepage mis-pointed to investors.nxp.com; evidence lives on trustmotion.com"
  - "SW-L05-038 owner_id null despite documented 100% NXP ownership since 2025-06-17"
  - "SW-L05-038 adoption claims (VW/Audi CCP, Porsche, Chinese OEMs, EUR 350M) unsourced -> downgrade to unknown"
  - "SW-L05-048 ownership mis-attributed: TTP is TTTech Computertechnik AG aerospace product, not the NXP-owned Auto entity"
  - "SW-L05-048 lock_in 'total where used' violates enum (low|medium|high) -> high"
  - "SW-L05-048 standards field: vendor cites SAE AS6003; IEC 61158 Type 11 is secondary/encyclopedic - grade before reuse"
  - "SW-L05-048 no new automotive TTP design win findable 2025-2026; vendor framing is aerospace-proven since 2002"
  - "'MotionWise runs on QNX/INTEGRITY/Linux' unsupported: current pages list Linux/QNX/AUTOSAR OS/Android, no INTEGRITY"
  - "'+ NXP CoreRide' coupling is an inference from ownership; no dated primary source found"
```
