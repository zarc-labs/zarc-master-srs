# 10BASE-T1S and TSN in-vehicle network software — OPEN Alliance / IEEE 802.3cg + vendor stacks

**Layer** L05/L15 · **Census records** SW-L05-039, SW-L15-001, SW-L15-014 · **As of** 2026-12-26 · **Confidence** high (vendor silicon/cert pages verified; single production-programme claim remains single-source)

## 1. What it actually is
There is no product called "10BASE-T1S software". The purchasable layers are: (a) PHY/PMD silicon, (b) MAC-side switch and MCU silicon, (c) vendor Ethernet BSW/MCAL modules that happen to support T1S, and (d) specification documents that constrain all three. Concretely, an integrator assembles:
- **Physical layer**: IEEE 802.3cg-2019 (10BASE-T1S, multidrop single-pair, 10 Mbit/s, PLCA collision avoidance), folded into IEEE 802.3-2022/2024.
- **Automotive profile**: OPEN Alliance TC14/TC8 spec set — system implementation, PLCA management registers, PMD transceiver interface, sleep/wake, topology discovery, EMC test specs (all dated in §2).
- **MAC/config software**: vendor drivers — NXP MCUXpresso SDK drivers for MCX A-series (MCX A577 has an integrated T1S PHY; NXP app note AN15154 "How to implement a 10BASE-T1S network on MCX A577", dated 2026-11-18); TI DP83TD555J-Q1 (MAC-PHY behind SPI); ADI AD3300/3301/3305/3306 MAC-PHYs; Microchip LAN8670/1/2. Above that, either lwIP (BSD-3-Clause) on MCU-class nodes or an AUTOSAR CP Ethernet stack (Eth/EthIf/EthSM, SoAd, IpduM, SomeIpXf, plus the TSN-aware module set) from Vector/EB/ETAS/RTA, all proprietary per-vendor.
- **Time sync/determinism**: IEEE 802.1AS (gPTP/CAS) per SW-L15-014; on Linux, linuxptp + taprio-class tooling; there is **no automotive TSN profile** (census finding, unchanged) and production in-car use is effectively limited to 802.1AS sync plus traffic classes, with full Qbv scheduling confined to prototypes/ADAS boxes.

## 2. Version and release reality
Specification-side movement (OPEN Alliance public spec index, page last modified 2026-12-04):
| Document | Version / date evidence |
|---|---|
| 10BASE-T1S System Implementation Specification | V1.0, published 2023 |
| 10BASE-T1S Advanced Diagnostic PHY Features | V2.1b (posted 2025-06) |
| 10BASE-T1S PLCA Management Registers | v1.4 (2024-12 doc date, posted 2025-03) |
| 10BASE-T1S PLCA Conformance Test Suite | v1.4 (posted 2024-01) |
| 10BASE-T1S Half-Duplex Interoperability Test Suite | v1.5 (posted 2024-03) |
| 10BASE-T1S PMA Compliance Test Specification | v1.0 (posted 2025-05) |
| 10BASE-T1S PCS Compliance Test Specification | v1 (posted 2025-08) |
| 10BASE-T1S digPHY Conformance Test Suite | v1.0 (posted 2026-07 — newest artefact) |
| 10BASE-T1S Topology Discovery | V1.4 (posted 2025-06) |
| 10BASE-T1S PMD Transceiver Interface | 1.5 (posted 2024-01; TC14) |
| 10BASE-T1S Sleep/Wake-up Specification | v1.1 (posted 2024-01; TC10) |
| 10BASE-T1x MAC-PHY Serial Interface | V1.1 (posted 2023-12) |
| EMC specs: CMC v1.1, ESD v1.1 (2025-03), Transceiver v1.0 (2025-10) | |
| Automotive MACsec Specification | v1.0 (posted 2025-05) |
The cadence is fast for automotive — several new test specs in 2025-2026 — but everything is still v1.x: the suite is industrialising now, not mature. Silicon-side: Microchip LAN8670 family first shown 2023-07-13; NXP declared the **industry-first production-released T1S PMD** (TJA1410/TJF1410) on 2026-02-24; TI announced two more PMDs (DP83TD530-Q1/DP83TD535-Q1) at CES 2026 (trade press 2026-02-09).

## 3. Interfaces a developer touches
- **MDIO register space** plus PLCA control/slot registers standardised by the OPEN Alliance PLCA Management Registers spec; digPHY↔PMD interface per the TC14 PMD Transceiver Interface spec (this is where the "split PHY" lands — digital half in MCU/switch, analog PMD external, e.g. TJA1410).
- **Serial attach**: 10BASE-T1x MAC-PHY Serial Interface (SPI-style) for MCUs without an integrated MAC (TI DP83TD555J-Q1 exposes exactly this class of interface with TC10 wake).
- **Vendor SDKs**: NXP MCX A577 SDK Ethernet/PHY drivers per AN15154; AUTOSAR CP modules (EthSM, SoAd, IpduM, SomeIpXf) and EthTSyn (802.1AS client) in the BSW vendors' deliverables; NXP advertises **MACsec-secured 10BASE-T1S ports integrated in S32K5, S32N7, S32J100** (2026-02-24 release) — per §2's MACsec spec (v1.0, 2025-05).
- **Remote wake**: TC10 sleep/wake signalling on the pair — a hardware-visible behaviour OEM body networks rely on; TJA1410 explicitly claims "OA TC10/TC14" support.
- Proprietary surface = PHY extended diagnostics (Advanced PHY Features: cable topology, reflected-distortion style diagnostics), switch config tooling (per-vendor), and EMC design rules per segment type.

## 4. Standards and conformance
Claims stack: IEEE 802.3cg (normative), OPEN Alliance profile + conformance test suites (digPHY v1.0, PLCA v1.4, PMA v1.0, PCS v1, interop v1.5). **Conformance ≠ certification**: OPEN Alliance publishes test suites and runs interop events (TC8 lineage); there is no public register of passing parts, and no third-party certificate reference was found for any T1S part — vendors self-declare spec support (e.g. Nexperia ESD diodes compliant to the OA T1S spec, Feb 2025, census record). IEEE 802.3-2022/2024 folded in 802.3cg; the census's uncertain "ReMA/CD in 802.3-2024" wording was **not confirmable** (iso/IEEE text paywalled; the IEEE catalogue was not reachable at the study cut-off either).

## 5. Certification and safety posture
Nothing here carries a software safety certificate. Component-level: Microchip states LAN8670/1/2 are "functional safety ready, designed for use in ISO 26262 applications" (press release 2023-07-13) — a design claim, not a certificate. NXP states TJA1410 is "fully qualified for automotive functional safety relevant applications" and "offers ISO 26262 ASIL B compliance" (news report 2026-02-24) — vendor claim, **no assessor or certificate reference found in public material**. The ECU-level safety case (ASIL decomposition across PMD/MCU/stack) remains the Tier-1's problem. AEC-Q100 qualification is per-device and typically not publicly evidenced per part either.

## 6. Hardware and OS reach
The practical 2026 silicon map for a tier-1: **NXP** (TJA1410 PMD 2026-02; MCX A577 MCU with integrated PHY, AN15154 2026-11-18; S32K5/S32N7/S32J100 with integrated secured T1S ports), **TI** (DP83TD555J-Q1 SPI MAC-PHY; DP83TD530/535-Q1 PMDs, CES 2026), **ADI** (AD3300/3301/3305/3306 automotive 10BASE-T1S MAC-PHYs per analog.com product pages; ADI pages quote >8 nodes and ~25 m multidrop / 15 m point-to-point — same figures as census SW-L15-001), **Microchip** (LAN8670/1/2 since 2023). Marvell (now Infineon) and Broadcom hold the gigabit-side switch positions; T1S edge ports are being pulled into host MCUs/switches rather than sold as standalone MACs. OS reach: nothing above the driver is T1S-specific — Linux sees an ordinary Ethernet interface; MCU side is vendor SDK or AUTOSAR BSW. Porting to a new PHY vendor = rewriting the PHY driver (registers + wake/diag features), not the stack.

## 7. Licensing and commercial terms
The **OPEN Alliance spec licence is the finding the census row misses**. The download is free but click-through: royalty-free, non-exclusive, **non-transferable, internal-use-only** copyright licence; the spec text "contains valuable, proprietary trade secrets"; **no external redistribution or incorporation into other documents without written consent**; no warranty; cumulative liability capped at the greater of the price paid or **USD 50**; Delaware law, NYC venue (full text rendered on the opensig.org specification download gate, accessed 2026-12-26). Census SW-L05-039's flat "specifications freely downloadable PDFs" understates this: an OEM can implement from them, but cannot circulate them to suppliers as ordinary open documents. IEEE 802.3/802.1 normative text remains paywalled. Implementation software: vendor MCAL/BSW proprietary per-OEM, NDA-gated; lwIP (BSD-3-Clause) and vsomeip (MPL-2.0, COVESA) are the open options at IP/middleware level (see dossier D10 for the SOME/IP stack licence detail).

## 8. Adoption evidence
- **Named production claim (graded B-, analyst)**: SBD Automotive (2026-08-03) describes the **BMW iX3 / Neue Klasse** as the closest production vehicle to a true zonal architecture, in which "by using Ethernet 10Base-T1S, BMW extends Ethernet to many low-bandwidth edge devices such as switches, sensors, lighting modules and comfort electronics", alongside ~600 m wiring reduction / ~30% harness weight claims. BMW itself has not published a BOM-level confirmation reachable here — **single-source**: the answer to "did T1S replace a CAN segment in a production car" is *probably yes on iX3 body/comfort edge segments per SBD, not confirmed by an OEM primary source*.
- **Silicon readiness (graded A, primary)**: NXP "industry-first production-released" TJA1410 with "initial customer programs already underway" (2026-02-24, unnamed) — this is the strongest industrialisation evidence in the record, and consistent with census SW-L05-039's read.
- **TSN (graded C)**: per SW-L15-014, production use is 802.1AS sync + prioritisation; full scheduled-traffic deployments remain prototype/slide territory; Missing Link's 20 ns figure is a lab vendor claim.
- The negative finding stands: no verifiable, OEM-confirmed T1S-replaces-CAN programme exists in the record before the SBD article; the iX3 claim post-dates parts of the census sourcing.

## 9. Lock-in mechanics
"PHY vendor coupling" is the right framing and a sharper one now: (1) the **digPHY/PMD split (TC14) makes the PMD a per-vendor SKU with per-vendor wake, diagnostic and EMC behaviour** — NXP explicitly sells TJA1410 as the companion to *its* MCUs/switches (S32K5/S32N7/S32J100, MCX); choosing the PMD nudges you toward the host-vendor system solution. (2) **Extended PHY diagnostics** (V2.1b) are register-level and driver-bound; porting means re-implementing them. (3) **Switch configuration tooling** and MCAL are SoC-bound (NXP S32 tooling, TI SDK). (4) MACsec-secured T1S ports integrated in NXP silicon tie the security architecture to one vendor's switch family. (5) The OPEN Alliance confidentiality licence prevents sharing the implementable profile with all supply-chain partners freely, quietly favouring members and vertically-integrated system solutions. Escape cost is low at IEEE level, medium-high at the driver + EMC-qualified-cable-plant level: the harness/CMC/ESD component set qualified per the OA EMC specs is a re-qualification project, not a code port.

## 10. Integration risk and known failure modes
New failure modes vs CAN: PLCA slot planning (node count × cycle time vs 10 Mbit/s shared medium — ~8 nodes/segment is the quoted design point), stub/multidrop reflection and EMC (harness teams have no CAN-era equivalent), wake-up semantics on the pair, and **no off-the-shelf middleware story** — census verdict ("vendors ship application notes, not middleware") still holds: NXP's AN15154 is the reference implementation path, meaning each tier-1 writes its own. Two-team risk: the Ethernet team and the body-network team are different organisations in most tier-1s, and T1S forces joint ownership of determinism + power management. Coexistence bugs (half-duplex interop — hence OA's dedicated Half-Duplex Interop Test Suite v1.5) are the predictable class.

## 11. Alternatives and the actual trade
- **CAN/CAN-FD and CAN XL**: cheaper per node in 2026 volume, known tooling; T1S wins on topology consolidation (one IP network end-to-end), diagnostics, and eliminating gateways; XL keeps CAN but not IP/TSN.
- **100BASE-T1 point-to-point star**: higher bandwidth but loses the multidrop bus economics; incumbent choice for cameras/zonal backbones.
- **LIN**: survives below ~a few kbit/s exactly because node cost still beats any Ethernet PMD (census finding, unchanged).
- Industrial rivals **IO-Link / AUTBUS** stay out of the passenger-vehicle cabin (both screened out in the first census pass). The honest axis: T1S is adopted for *network consolidation*, not bandwidth — 10 Mbit/s is deliberately CAN-FD-class.

## 12. Open questions
- **Which OEM primary confirmation of iX3 T1S segments** — would need a BMW press/technical publication or teardown (e.g. bmsystemics-style) naming the PHY suppliers.
- No public **conformance pass list** for any T1S PHY/PMD — OPEN Alliance publishes suites, not results; obtaining them requires membership or vendor disclosure.
- Conflicts with the census rows: (a) SW-L05-039 `license` "specifications freely downloadable PDFs" is materially incomplete — the click-through licence is internal-use + confidentiality + no-redistribution (§7); (b) SW-L15-001 `adoption` "first named production platform still unconfirmed" — by 2026-08 an analyst source names iX3; update the row to "single-source production claim (SBD 2026-08)"; (c) SW-L15-001 names "ADI AD3305" without the sibling family — confirmed real (AD3300/3301/3305/3306 on analog.com) but the record's "TI INVIO family" label was not independently re-verifiable the study cut-off; TI's automotive SPE branding in 2026 press centres on DP83TD5xx-Q1. (d) The census "ReMA/CD 802.3-2024" parenthetical is still unresolved — IEEE text paywalled, not confirmed against the IEEE catalogue.
- Whether NXP's S32K5/S32N7 T1S ports are *integrated PHY* or digPHY+external PMD — the news report implies integrated MAC+PMD in some parts and split in others; datasheet-level confirmation needed.

## Sources
- https://opensig.org/automotive-ethernet-specifications/ (spec index + spec licence agreement text, page modified 2026-12-04, accessed 2026-12-26)
- https://opensig.org/wp-content/uploads/2023/12/20230215_10BASE-T1S_system_implementation_V1_0.pdf
- https://opensig.org/wp-content/uploads/2025/06/OPEN_Alliance_10BASE-T1S_Advanced_PHY_features_for-automotive_Ethernet_V2.1b.pdf
- https://opensig.org/wp-content/uploads/2026/07/OA_10BASE-T1S_DigPHY_Conformance-Test-Suite_v1.0-1.pdf
- https://opensig.org/wp-content/uploads/2024/01/OPEN_Alliance_10BASE-T1S_PMD_Transceiver_Interface_1p5_Final.pdf
- https://www.nxp.com/company/about-nxp/newsroom/NW-NXP-INDUSTRY-FIRST-10BASE-T1S-PMD (2026-02-24)
- https://www.nxp.com/docs/en/application-note/AN15154.pdf (2026-11-18)
- https://www.ti.com.cn/cn/lit/gpn/DP83TD555J-Q1 ; https://en.eeworld.com.cn/news/qcdz/eic717437.html (CES 2026 TI PMDs, trade press 2026-02-09)
- https://www.analog.com/en/solutions/automotive/automotive-ethernet-connectivity/10base-t1s-mac-phy-solutions.html ; https://www.analog.com/cn/products/ad3305.html
- https://ir.microchip.com/news-events/press-releases/detail/61/microchip-introduces-its-first-automotive-qualified-10base-t1s-ethernet-devices (2023-07-13)
- https://www.sbdautomotive.com/post/has-the-bmw-ix3-come-closest-to-being-a-true-zonal-e-e-architecture-with-the-neue-klasse (2026-08-03)
- https://www.ieee802.org/3/cg/ ; https://www.keysight.com/blogs/en/tech/2024/02/8/how-is-10base-t1s-different-from-can (2024)
- Census records SW-L05-039, SW-L15-001, SW-L15-014 as recorded in L05 and L15 (SW-L05-039 and SW-L15-001 carried in `registers/corrections.json`)

## Machine-readable summary
```yaml
id: D49
record: SW-L05-039
artifact: 10BASE-T1S/TSN in-vehicle networking (OPEN Alliance profile + vendor stacks)
owner: OPEN Alliance SIG (specs); NXP/TI/ADI/Microchip (silicon+drivers); AUTOSAR BSW vendors (stack)
buildable: conditional
evidence_grade: A
cert_refs_found: [none public — only vendor self-claims: NXP TJA1410 "ISO 26262 ASIL B" 2026-02-24; Microchip LAN8670 "functional safety ready" 2023-07-13]
licence_model: OPEN Alliance specs free-but-click-through, internal-use-only, confidential, no redistribution, $50 liability cap; silicon/drivers proprietary; IEEE text paywalled
adoption_grade: in-production (single-source claim: BMW iX3 Neue Klasse, SBD 2026-08; silicon production-released NXP 2026-02)
lock_in: medium
open_questions: [OEM primary confirmation of iX3 T1S segments, public conformance-pass register, S32K5/N7 integrated-PMD vs digPHY+PMD split, ReMA/CD wording in 802.3-2024]
```
