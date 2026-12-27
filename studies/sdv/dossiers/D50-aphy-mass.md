# MIPI A-PHY / IEEE 2977-2021 automotive SerDes and the MASS framework — MIPI Alliance

**Layer** L15 · **Census records** SW-L15-008, SW-L15-024 · **As of** 2026-12-26 · **Confidence** medium-high

## 1. What it actually is
MIPI A-PHY is a **long-reach automotive SerDes physical layer** (the wire between a camera/display and the compute ECU), standardised first as MIPI A-PHY v1.0 (2020) and secondarily as **IEEE 2977-2021** (adopted June 2021). It is *not* a network protocol and not Ethernet: it carries an upper-layer protocol via a **Protocol Adaptation Layer (PAL)** — MIPI CSI-2 for cameras, DSI-2 for displays, DisplayPort/eDP, and (in the A-PHY PALs spec) I2C/GPIO, Ethernet, SPI; an I3C PAL is in development. "MASS" (MIPI Automotive SerDes Solutions) is the **system framing** MIPI puts around A-PHY + PALs + CSI-2/DSI-2 + the MIPI Camera Security Framework — an end-to-end architecture claim, not a purchasable SKU. The thing a tier-1 actually buys is **A-PHY SerDes silicon** (serializer + deserializer) that replaces a vendor-private SerDes (GMSL, FPD-Link, MAX967xx), so that a camera from vendor X talks to a compute box from vendor Y over an open PHY. The software consequence is deliberately minimal: MIPI's own pitch is that CSI-2/DSI-2 PALs run **"without a separate software stack"** (§7 of the A-PHY page), i.e. the value proposition is *fewer* drivers/bridges, not a new stack.

## 2. Version and release reality
The ladder from MIPI's own A-PHY specification page (accessed 2026-12-26):
| Version | Date | What it adds |
|---|---|---|
| A-PHY v1.0 | September 2020 | 2/4/8/12/16 Gbps downlink gears, uplink 100/200 Mbps, 15 m, PAM3 |
| IEEE 2977-2021 | June 2021 | IEEE-standard twin of v1.0 |
| A-PHY v1.1 | December 2021 | **Star-Quad (STQ) cable: two downlinks ⇒ 32 Gbps aggregate**; A-PHY PALs split out |
| A-PHY v1.1.1 | May 2023 | errata-01 applied — *the "x.y.z" bug-fix release; this is what a "1.2.3-style" claim almost certainly confuses* |
| A-PHY v2.0 | **July 2024** | PAM4, G6/G7 = **24 / 32 Gbps on a single channel** (4→8 GBaud), new **1.6 Gbps** uplink gear; no upper-layer change, fully interop with v1.0/v1.1 |
| A-PHY v2.1 | **September 2026** | current version at time of writing |
| Power Over A-PHY | v1.1, November 2025 | companion spec (power on the link) |
The honest read the brief asks for: **there is no v1.2, v1.3 … v1.2.3 line at all.** MIPI went 1.0 → 1.1 → 1.1.1 → 2.0 → 2.1. Any source quoting "A-PHY 1.2.3 published" is either (a) misreporting the **v1.1.1** errata release (May 2023), (b) confusing A-PHY with a PAL/CSI-2/DSI-2 document number, or (c) fabricating a point-release that does not exist. Grade such claims **C/unreliable** unless the speaker produces the MIPI document. Also flag the **bandwidth-figure trap**: "32 Gbps" is true of *two different things* — v1.1 via a 4-coax Star-Quad (2×16 Gbps aggregate) and v2.0 via PAM4 on a single channel — so a vendor quoting 32 Gbps must be asked "single-pair or star-quad, which version?".

## 3. Interfaces a developer touches
The whole point of A-PHY is that the developer touches **almost nothing new**:
- **Link bring-up**: the SerDes PAL is configured by the camera/driver firmware over the existing CSI-2/DSI-2 host controller interface; A-PHY adds link-management for **retraining / retransmission** (Application Note P2) and the "Profile 1/2" modes MIPI documents.
- **Control channel**: I2C/GPIO (v1.x) or the newer **Ethernet-over-A-PHY** control PAL — v2.0's marketing is "1 GbE control channel alongside up to 32 Gbps video".
- **Power**: Power Over A-PHY (v1.1, Nov 2025) puts supply on the link cable.
- **Security**: MIPI **Camera Security Framework** (link/stream protection, part of the same member licence) is the security hook for camera payloads.
- The **CTS (Compliance Test Suite)** and application notes are member-gated, so a non-member integrator cannot self-serve the conformance tooling.

## 4. Standards and conformance
A-PHY is genuinely standardised twice (MIPI + IEEE 2977-2021), which is stronger than the private-SerDes baseline. **Conformance ≠ certification, and here even conformance is immature**: as of the MIPI ecosystem blog (2025-05-20) the **A-PHY Compliance Program was still "in the process of rolling out"**; MIPI had held only several *test events* (Hasselt, Belgium mid-July 2025; first official Interoperability Event Warsaw late June 2025; a Taipei event ~Dec 2025 per the Velinktech PR). There is **no public, browsable register of A-PHY-conformant parts** reachable without membership. So the correct answer to "which vendors have A-PHY-conformant parts" is: several self-declare A-PHY products (Valens, Velinktech, and per Valens **seven A-PHY silicon vendors completed product interoperability testing** — PR ref 302404296), but a *conformant* label currently rests on **MIPI test-event participation and vendor self-declaration**, not a public certificate.

## 5. Certification and safety posture
MASS advertises **"built-in functional safety, security and data protection"** as an architecture property (MIPI blog 2025-05-20; A-PHY page §1). That is a framework-level *design intent*, not a product certificate — no ISO 26262 safety certificate for A-PHY/IP itself was found in public material, and the MIPI disclaimer explicitly states "MIPI Alliance does not endorse companies or their products." The ASIL case remains per-device: an A-PHY SerDes part is qualified (AEC-Q100, ISO 26262 SEooC) by its silicon vendor, not by MIPI. **Cannot be determined from public material which A-PHY silicon carries ISO 26262 evidence** — vendor datasheets/assessor reports would be needed.

## 6. Hardware and OS reach
Named A-PHY silicon with dated evidence: **Valens Semiconductor VA7000** family (the reference A-PHY chipset; selected by Mobileye for EyeQ6 High, and the subject of the 7-vendor interop test), **Velinktech** (first A-PHY **mass production**, below), and **ESWIN Computing** (Valens–ESWIN partnership for the China market, Auto Shanghai 2025). IP-side implementers (Synopsys, VeriSilicon, SmartDV, Cadence) exist per census SW-L15-008 — VIPs/test-IP, not end-product parts. Reach beyond cameras/displays is thin: A-PHY is a sensor-to-compute link, so "OS reach" is basically Linux V4L2/media-controller on the host plus vendor firmware inside the SerDes — there is no A-PHY "runtime" an application sees. **MIPI says "over 50 companies are designing A-PHY products"** (Velinktech PR / ecosystem page) — an ecosystem-size claim, not an adoption-grade number.

## 7. Licensing and commercial terms
MIPI is a **membership body**; you implement from the spec under MIPI's IPR regime. Per the MIPI ecosystem blog (2025-05-20): members get **royalty-free cross-licences to patent claims necessary to implement** A-PHY *and* the related automotive specs (CSI-2, the A-PHY PALs, Camera Security Framework, DSI-2). This is friendlier than a private SerDes' per-vendor IP position — *if* you are a member. The gates are: (a) the spec text and especially the **CTS/application notes are behind member access**, (b) non-member royalty/RAND terms are not published in reachable material, and (c) implementing correctly without the CTS means relying on MIPI test-event slots. Net: the licence *terms* are open-ish, but the *conformance tooling* is member-gated — a softer version of the OPEN Alliance confidentiality asymmetry found in D49 §7.

## 8. Adoption evidence
- **First mass production (graded A, primary/MIPI PR 2025-09-22)**: **Velinktech** A-PHY parts shipping in the **Lynk & Co 06 Relive** (Geely/Volvo-Lynk & Co brand). This is the single hardest adoption fact — an A-PHY link in a customer car. It answers the brief's "adoption vs incumbent private SerDes": A-PHY has crossed from demo to one named programme, but that is **one programme**, not displacement.
- **Design wins not yet SOP (graded B)**: Valens **VA7000 selected for Mobileye EyeQ6 High** ADAS/AD programmes with several global brands (Valens PR, ref 302418259 / blog 2025-05-20); Valens cites **three European-OEM design wins targeting SOP 2026** (PR ref 302250154). Valens–**ESWIN** targeting China automakers (2025-05). All are announced/design-win, **not confirmed in-production**.
- **Interoperability (graded B)**: Valens + **seven A-PHY silicon vendors** completed product interop testing (PR ref 302404296) — the best evidence the multi-vendor promise is real, but still vendor-organised.
- **Incumbents remain the installed base**: GMSL2/GMSL3 (Maxim/ADI), FPD-Link III/IV (TI), MAX967xx are in essentially every current ADAS camera ECU; MIPI A-PHY adoption is *additive* at the edges, not a replacement yet.

## 9. Lock-in mechanics
**Wave 1 rated lock-in "currently low because adoption is low" — verify: correct conclusion, shaky reasoning.** Low *realised* lock-in is true, but the reason is not that A-PHY is frictionless; it is that **almost nobody has deployed it**, so there is little to be locked into. As adoption rises the lock-in vector becomes real but different from D49's:
1. **Membership/CTS gate** (§7): you can't self-certify conformant hardware without MIPI access, so the conformance bottleneck is MIPI itself — a softer gate than a proprietary wire, but a gate.
2. **Star-Quad / PAM4 cable plant**: v1.1's 32 Gbps needs STQ 4-coax; v2.0's single-pair 32 Gbps needs PAM4-capable connectors/cable. Once a harness generation is tooled for one gear, you don't freely move — the *cable* is the lock, not the code.
3. **Vendor-specific link management / firmware**: retraining, retransmission and control-PAL behaviour sit in the SerDes vendor's firmware even though the PHY is standardised — so second-sourcing an A-PHY part is easier than a private SerDes but not driver-free.
Compared to the *incumbents*, though, A-PHY genuinely **lowers** lock-in: the entire strategic reason Mobileye, OEMs and the 50+ ecosystem pick it is to escape GMSL/FPD-Link single-vendor capture. So: **lock_in low today**, rising toward *medium* as programmes tool up — but still structurally lower than private SerDes, and lower than D49's spec-suite coupling because the software surface is thinner.

## 10. Integration risk and known failure modes
- **Version/gear confusion** (§2): integrating a "v2.0 / 32 Gbps" claim without asking single-pair-vs-STQ yields cable/retimer mismatches.
- **Conformance gap**: no public CTS pass list means two "A-PHY" parts from different vendors may still fail interop in the field until they've jointly been through a MIPI test event — interop is currently proven *event by event*, not continuously.
- **Membership dependency**: correct implementation without member access to CTS/application notes pushes debug onto the integrator.
- **Security is architectural, not delivered**: MASS "built-in security" ≠ a shipping Camera Security Framework stack on your SoC; link authentication/encryption is still per-vendor firmware you must qualify.
- **Coexistence with Ethernet**: A-PHY carries an Ethernet control PAL; teams must not confuse A-PHY's embedded Ethernet *control* channel with a real automotive-Ethernet data plane (D49 territory).

## 11. Alternatives and the actual trade
- **Private SerDes (GMSL3, FPD-Link IV, MAX967xx)**: mature, second-sourced within one vendor family, shipping everywhere today, but vendor-proprietary and single-supplier at the wire. **This is the incumbent A-PHY must beat on ecosystem breadth, not on bandwidth.**
- **Automotive Ethernet (100/1000BASE-T1) for cameras**: some OEMs push camera streams over Ethernet + TSN instead of a dedicated SerDes — trades A-PHY's per-link bandwidth/PAM4 efficiency for one converged network (D49 world).
- **MIPI C-PHY / M-PHY**: short-reach in-package/box-internal only; not the long-reach ECU-to-sensor case A-PHY targets.
The honest axis: **A-PHY wins where a tier-1 wants multi-vendor camera/display SerDes without ceding the wire to Maxim/TI, and can absorb being an early (single-programme) adopter.** The trade is ecosystem maturity (no public conformance register, one named mass-production programme) for strategic independence from private SerDes.

## 12. Open questions
- **Census conflict (v2.0 date)**: SW-L15-024/census framing gives A-PHY "v2.0 announced 2024-09-27"; **MIPI's own A-PHY page dates v2.0 to July 2024** and lists v2.1 (September 2026) as current — the record's date and "latest = v2.0" framing are both stale. Recommend updating to "v2.0 July 2024; v2.1 September 2026 current."
- **Census figure dispute (v1.1 vs v2.0 bandwidth)**: resolved from MIPI's page — v1.1 = **32 Gbps aggregate via Star-Quad**, v2.0 = **32 Gbps on a single channel (PAM4)**. Records should say which, not quote "32 Gbps" bare.
- **"1.2.3 published" style claims**: confirmed no 1.2.x line exists (ladder is 1.0→1.1→1.1.1→2.0→2.1); treat any 1.2.x quote as an error for v1.1.1 (May 2023).
- **Public conformance register**: not reachable — obtaining the authoritative list of A-PHY-conformant parts requires MIPI membership/CTS access.
- **ISO 26262 / AEC-Q100 evidence for specific A-PHY parts** (Valens VA7000, Velinktech): not determinable from public material; vendor safety manuals needed.
- **Verify wave-1's "lock-in low because adoption low"**: accepted as to the *level*, corrected as to the *reason* (adoption is thin *and* A-PHY is membership/CTS-gated, but it still structurally reduces SerDes lock-in vs private incumbents) — §9.

## Sources
- https://www.mipi.org/specifications/a-phy (MIPI A-PHY specification page: version ladder v1.0 Sept 2020 / v1.1 Dec 2021 / v1.1.1 May 2023 / v2.0 July 2024 / v2.1 Sept 2026; IEEE 2977-2021; gears, STQ, PALs, "no separate software stack", member-gated CTS — accessed 2026-12-26)
- https://www.mipi.org/blog/growth-of-mipi-a-phy-automotive-ecosystem-continues-to-ramp-up (MIPI, 2025-05-20: Mobileye/Valens, Valens–ESWIN, "over 50 companies", Compliance Program "rolling out", Hasselt/Warsaw test events, royalty-free member IPR cross-licences)
- Velinktech first mass production in Lynk & Co 06 Relive — MIPI/PR 2025-09-22 (Taipei compliance test event; 50+ ecosystem claim)
- Valens VA7000 selected for Mobileye EyeQ6 High — Valens PR ref 302418259; three European-OEM design wins SOP 2026 — PR ref 302250154; Valens + seven A-PHY vendors interop — PR ref 302404296
- IEEE 2977-2021 standard page (adopted June 2021)
- Census records SW-L15-008 and SW-L15-024 as recorded in L15 (SW-L15-024 carried in `registers/corrections.json`)

## Machine-readable summary
```yaml
id: D50
record: SW-L15-024
artifact: MIPI A-PHY / IEEE 2977-2021 automotive SerDes + MASS framing
owner: MIPI Alliance (spec/consortium); Valens/Velinktech/ESWIN (silicon)
buildable: conditional
evidence_grade: A
cert_refs_found: [none public — A-PHY Compliance Program still rolling out as of 2025-05; no public conformant-part register; MIPI disclaimer "does not endorse products"; conformant claims rest on MIPI test events + vendor self-declaration]
licence_model: MIPI membership; royalty-free member patent cross-licences to necessary claims (A-PHY + CSI-2/DSI-2/PALs/Camera Security); spec text + CTS + application notes member-gated; non-member RAND not published
adoption_grade: in-production (Velinktech in Lynk & Co 06 Relive, MIPI PR 2025-09-22 — one programme; Valens Mobileye/3 EU-OEM design wins SOP 2026 = announced)
lock_in: low
open_questions: [public A-PHY conformance register, ISO 26262/AEC-Q100 evidence per part, v2.0 date correction (July 2024 not 2024-09-27), v2.1 current, single-channel vs star-quad 32G disambiguation]
```
