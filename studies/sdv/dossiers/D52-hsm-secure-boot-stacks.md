# Automotive HSM / secure-boot software stacks: Vector MICROSAR HSM, ESCRYPT CycurHSM, EB/AUMOVIO, OpenSynergy COQOS, atb — and the R155 CSMS audit surface

**Layer** L06 · **Census record** SW-L06-009 (context: L08-015 R155) · **As of** 2026-12-26 · **Confidence** medium-high (vendor certification claims verified from vendor pages; certificate register refs are NOT public; two products named in the assignment brief could not be substantiated — see §12)

## 1. What it actually is

Commercial **HSM firmware / embedded-security stacks** that run *on or beside* a chip's Hardware Security Module and serve the ECU applications above them. They are products, not codebases you can inspect: closed firmware images + AUTOSAR integration modules + a certification evidence pack. The verified public inventory of this category (census SW-L06-009, cross-checked 2026-12-26):

- **Vector MICROSAR HSM** — firmware for chip HSMs providing "cryptographic services, a secure key memory, and secure boot mechanisms" (Vector PR wording, 2025-06-05). Sits next to Vector's tooling (CANoe/CAPL, vTESTsuite) and the MICROSAR FblSm/FblUcb flash-boot family from D51 §3.
- **ESCRYPT CycurHSM** (ETAS/Bosch) — modular HSM security software; current generation **CycurHSM 3.X**, TÜV SÜD certified, marketed for SDV/zonal/vehicle-computer targets (ETAS product page fetched 2026-12-26).
- **Elektrobit EB tresos** — HSMAbstr/CSRM modules and security stack inside the Classic BSW portfolio.
- **Chip-vendor HSM firmware** — NXP HSE2/EdgeLock (S32Z/E/N), Infineon AURIX TC3x/TC4x HSM FW, Renesas RH850 HSM — shipped with the silicon, certification does not transfer to your ECU story (census).
- **HITEX** — HSM integration/testing services and tooling around these stacks (census-listed; no dated public product artifact found this session — treat as services-grade evidence C).

**Not substantiable (report in §12, do not edit lane files):** the assignment brief's "OpenSynergy COQOS HSM" — OpenSynergy's catalog as of 2026-12-26 is COQOS Hypervisor SDK and Blue SDK (automotive Bluetooth, "400M+ cars"); **no HSM product exists** on their site, and census SW-L06-009 never mentions OpenSynergy. The brief's "atb/Continental-AUMOVIO" ownership claim also could not be verified from public material (see §12).

## 2. Version and release reality

This is the anti-D51: **no public version ladders, changelogs, or issue trackers exist** for any of these stacks. Everything shipped is per-programme under NDA; what is public:

| Date (verified) | Artifact | Source |
|---|---|---|
| 2024-09-04 | Vector–Infineon joint hardware/software HSM solution page ("MICROSAR HSM firmware already supports this new technology") | vector.com resource page |
| 2025-06-05 | Vector PR: MICROSAR HSM firmware "officially certified according to ISO/SAE 21434" | vector.com press page (fetched full text 2026-12-26) |
| as of 2026-12-26 | ETAS page positions **CycurHSM 2.x vs 3.x** (2.x = classic ECUs, low/mid-end MCUs, CERT-C "up to L1"; 3.x = zonal/domain/vehicle computer, hypervisor + multi-core partitioning, PQC via HW accelerators, "up to level 3 under consideration" for CERT-C) | etas.com product page (fetched 2026-12-26) |
| 2025-09-18 | Continental Automotive listed as independent **AUMOVIO SE** (Frankfurt, ticker AMV0); FY2025 revenue ~€18.5bn, ~82,000 employees, IHO/Schaeffler ~46%+ | Wikipedia (rev. 2026-12-11) + Solactive/Reuters/Deutsche Börse refs cited therein; AUMOVIO CES 2026 PR (BusinessWire 2025-12-09) |

Version-claim hygiene for assessors: ETAS talks in "2.x / 3.X" generations, Vector publishes no version at all. Any dated document claiming a specific numeric version ("CycurHSM 3.2.1", "MICROSAR HSM R18-10-style revision") originates from a customer contract, not from public material — treat third-party version quotes as grade C.

## 3. Interfaces a developer touches

- **AUTOSAR Classic CSM/CSIM + HSM abstraction** (HSMAbstr) — the standard seam all vendors implement; this is the census's "portability layer". Crypto jobs go CSM → CSIM → HSM driver → mailbox/SPI/shared-memory/PCIe transport to the security peripheral.
- **"PKCS#11-style" object/key APIs** (census) — key handles, never raw key material, leave the HSM boundary. NXP's public analog is `pkcs11-hse` (BSD-3, D51 §3) — useful as a *reference for the shape* of the commercial APIs even though the commercial stacks themselves are closed.
- **Secure boot service calls**: trust-anchor-based signature verification, secure/authenticated/trusted boot modes (CycurHSM 3.X feature list, ETAS page 2026-12-26); OEMs consume these during the D51 stage-1/stage-2 checks.
- **Update plumbing**: "fail-safe HSM update", "secure host flashing", "bank swap SOTA support", "memory unlock (flash password protection)" — ETAS feature names, fetched 2026-12-26; the Vector equivalents live in MICROSAR FblSm/FblUcb.
- **OEM-specific protocols**: CycurHSM's "qualified OEM-specific configurations / support for OEM-specific protocols" (ETAS page) — the honest signal that the API surface below is standardized but **the contract above it is per-OEM** (challenge-response schemes, diagnostic access, SHE+ component protection).
- **SecOC**: on-board MAC verification for CAN/Ethernet frames (D49/D50 cross-ref) — every one of these stacks implements it; performance claims ("bulk mode no longer required", HW-CSP utilization) are the real differentiator text.

## 4. Standards and conformance

- **ISO/SAE 21434** (2021): the governing process standard; both headline vendors now brand against it (Vector cert below; ETAS "Compliant with ... ISO/SAE 21434" claim, 2026-12-26). Separate **conformant / certified** carefully: 21434 "compliance" claims at organization level are self-declared; the Vector and TÜV SÜD/ETAS items are third-party assessments (with the caveat in §5).
- **UN Regulation No. 155 (CSMS) + 156 (SUMS)**: what the type-approval authority audits is the **OEM's CSMS**; vendors sell *evidence packages* to feed it. Vector's own PR states exactly this: "In addition to the Cybersecurity Management System (CSMS) certification, Vector now also offers product-specific certification in accordance with ISO/SAE 21434 to support the implementation of UN Regulation No. 155" (PR text, 2025-06-05). The product cert does not certify the car; it shortens the OEM's audit argument per ECU.
- **EVITA profiles** (legacy Medium/Full): still the census's shorthand for RH850-class HSM feature sets; the working document itself (2010) long predates 21434 — conformance to EVITA today is a design pattern, not a certificate.
- **AUTOSAR SecOC/CSM**: spec-conformant implementations, no public conformance certificates.
- **PKCS#11, SHE/SHE+ (Component Protection)**: CycurHSM lists "SHE+ support" (ETAS page 2026-12-26).
- **CERT-C**: automotive security evaluation scheme referenced by ETAS for CycurHSM 3.x ("up to level 3 under consideration") — note the careful language: *under consideration*, not achieved.

## 5. Certification and safety posture — the R155 audit surface per stack

- **Vector MICROSAR HSM**: ISO/SAE 21434 product certification announced **2025-06-05**; Vector is also one of the earliest certified CSMS providers as a company (census/CONSOLIDATION context). **Diligence finding:** the PR names no assessor and no certificate number; grep of the full PR text (2026-12-26) found no TÜV/exida/assessor reference. The claim is dated and attributable (grade B — vendor source), but the artifact (certificate itself) is not public and no register entry was found.
- **ESCRYPT CycurHSM 3.X**: "**TÜV SÜD certified** solution with support for crypto agility"; "Compliant with ISO 26262 ASIL-D, Automotive SPICE, and ISO/SAE 21434" (ETAS page fetched 2026-12-26). Same caveat: assessor named, certificate/report number not. "ASIL-D compliant" is the classic formulation — a *capability* claim about the development process, not a component safety certificate; HSM firmware is generally not an SEooC with published safety manual publicly obtainable.
- **EB tresos**: no public product-level certificate found for the security modules (2026-12-26); safety manuals ship under NDA with the BSW license.
- **Chip-vendor HSM firmware**: certified to smartcard-style schemes in some cases (e.g. Infineon OPTIGA/SLX2 have public Common Criteria certificates — *chip* certs; census: "the silicon HSM certificate does not transfer" — correct: CC for a secure element ≠ 21434 for your ECU firmware).
- **What the OEM inherits, in custody terms**: root-of-trust key hierarchy (SRK/CA roots), personalization/provisioning process (fab vs plant vs aftermarket), field-return and lifecycle transitions (D51 §3), and the CSMS itself — audit surface = organization, not purchased code. Buying a certified stack transfers *evidence work*, not legal custody. That distinction is the single most mis-sold line in this category.

## 6. Hardware and OS reach

Per the census record (unchanged, plausible) plus vendor pages: AURIX TC3x/TC4x, NXP S32Z/S32E/S32N (HSE2/EdgeLock), RH850, low-end→high-end MCUs (CycurHSM 3.x explicitly extends to Zone/Domain Controllers and "vehicle computers" with hypervisor integration — ETAS page 2026-12-26). Vector's PR describes MICROSAR HSM as accessing "available hardware resources of the HSM" with a reference architecture diagram "on microcontrollers" — i.e. same multi-vendor positioning. High-end Linux/cockpit SoCs increasingly use the **security island + virtualized HSM** pattern; that is precisely the CycurHSM 3.x "virtual instances in multi-core, multi-user, multi-session environments" pitch.

## 7. Licensing and commercial terms

Closed-source, per-programme: license + per-unit royalty is the norm; source escrow occasionally negotiable at OEM level (not public). No OSS obligations (contrast D51 GPL-2 U-Boot); no self-serve pricing. Evaluation paths: Vector portal/developer program; ETAS/EB trials via sales. **The certification evidence pack is part of the product** — the R155 audit artifact set (assessment reports, process descriptions) is contract-licensed, which is why "switching cost = re-audit + re-provision + re-test", not re-code (§9).

## 8. Adoption evidence

- **ESCRYPT CycurHSM**: "millions of vehicles already equipped with our software security stack" (ETAS page, 2026-12-26) — vendor-side, unaudited number, but ESCRYPT is the oldest name in the field (Cycur product line since ~2004-2012 era; ETAS acquired ESCRYPT **August 2012** — Bosch Press/Wikipedia/eurobits, all consistent 2026-12-26). Grade B on the mechanism, C on the number.
- **Vector MICROSAR HSM**: product cert PR 2025-06-05 + Infineon co-solution page 2024-09-04 prove design-side traction; Vector's general MICROSAR installed base is the strongest distribution argument of the category. Grade B (vendor).
- **AUMOVIO**: post-spin-off (2025-09-18) AUMOVIO markets connectivity/TCU engineering services with "OTA and cybersecurity" (engineering-solutions.aumovio.com TCU page, found 2026-12-26) — they are an HSM-stack **integrator/customer**, not, on public evidence, a CycurHSM owner (CycurHSM brand sits with ETAS).
- **Named OEM programmes**: none — no public material in any market links a specific car programme to a specific HSM stack. Adoption_grade therefore recorded as **in-production** for the category (multiple vendors claim volume) but per-programme attribution is not determinable from public material.

## 9. Lock-in mechanics

The census's "process, not silicon" formulation survives verification and gets sharper here:

1. **Test/verification toolchain**: Vector's CANoe/CAPL + vTESTsuite HSM test beds (census) — the HSM stack is only the visible part of an owned methodology; ETAS counters with its own integration services.
2. **Key custody & PKI**: OEM root keys, CA hierarchy, provisioning lines are re-established per programme and re-argued under R155 every time the stack changes (D51 §9 parallel).
3. **Certified-evidence amortization**: the ISO/SAE 21434/TÜV assessment artifacts are program-specific derivatives; switching vendors restarts the audit narrative mid-programme — the census's "HSM firmware is where 2025-2026 programmes actually slip" is the market-intel consequence.
4. **OEM-specific protocols** on top of standardized CSM/CSIM (§3) — a thin but real wedge.
Net: **high lock-in** despite an abstraction-layer standard. But note the honest counterweight for §11: at the API seam (CSM/CSIM) the stacks are substitutable *between programmes*; the lock-in binds the programme, not the market.

## 10. Integration risk and known failure modes

- **Closed firmware = no vulnerability visibility**: no public CVE feeds exist for MICROSAR HSM or CycurHSM (checked 2026-12-26); patch cadence is contract-bound. Compare D51: open-source chain at least shows its CVEs. This asymmetry is an engineering-diligence talking point per stack.
- **The update-of-the-updater problem**: "fail-safe HSM update" is a product feature (ETAS) because HSM firmware updates are themselves the highest-risk flash operation in the ECU (a bricked HSM = unrecoverable at field level, ties directly to D51 field-return lifecycle).
- **Certification ≠ transferability** (§5): a chip CC cert or a silicon vendor's HSE cert buys you nothing at type-approval; only the ECU-firmware assessment counts.
- **PQC timing risk**: CycurHSM 3.X explicitly sells "post-quantum cryptography" readiness (2026-12-26 page); Vector's public PR is silent on PQC for HSM (grep, 2026-12-26). Programmes locked to 2.x-class firmware without PQC headroom face a mid-lifecycle re-cert — this is a concrete 2026 procurement discriminator.
- **R155 market-access risk**: CSMS lapse or scope gap blocks type approval in UNECE markets — the audit surface (process docs, key lifecycle evidence) is a delivery item, not an afterthought.

## 11. Alternatives and the actual trade

- **Chip-vendor standard firmware (free)**: NXP HSE2/EdgeLock, Infineon AURIX HSM FW with vendor BSP drivers — zero license cost, fastest path on a single-SoC programme; you inherit the certification gap (§5) and no cross-SoC portability.
- **Commercial stack (this dossier)**: pay for evidence + integration; optimal for multi-SoC programmes feeding several OEM CSMSs.
- **In-house on OSS primitives** (mbedTLS/HACL/OP-TEE + open PKCS#11 wrappers, D51 §6): maximum control, zero purchased audit surface — realistic only for OEMs building a permanent security org; the census's D51 punchline (the open chain pushes the certificate purchase to exactly these vendors) closes the loop.
- **Differentiator vs compliance bundle** — the brief's core question, answer on the evidence: at the CSM/CSIM abstraction level, the stacks are **substitutable compliance bundles**; the genuine differentiators that are visible in public material are (a) certified-evidence completeness (Vector/TÜV SÜD items), (b) PQC/crypto-agility roadmap (CycurHSM 3.X vs 2.x), (c) virtualized-HSM support for zonal/central computers, and (d) the surrounding test/KMS process moat. Call it: a compliance bundle with two real engineering frontiers (multi-app HSM virtualization, PQC migration).

## 12. Open questions and census/brief conflicts

Conflicts to report (lane files untouched):
1. **Brief's "OpenSynergy COQOS HSM" — refuted.** OpenSynergy public catalog 2026-12-26: COQOS Hypervisor SDK (virtualization; e.g. Renesas/Parrot Faurecia cockpit design from 2018-09-12) and Blue SDK Bluetooth ("400M+ cars", opensynergy.com). No HSM product; census SW-L06-009 also never lists OpenSynergy. Likely confusion of hypervisor isolation with HSM stacks.
2. **Brief's "atb/Continental-AUMOVIO" supply-chain claim — not determinable from public material** (2026-12-26): atb-electronic.com fetch failed; no dated press coverage connects atb electronic (Bingen) to Continental or AUMOVIO; AUMOVIO's corporate structure (Wikipedia rev. 2026-12-11) lists no cybersecurity-product subsidiary; census record lists AUMOVIO-era Continental only as ECU context. What *is* dated and public: ETAS acquired ESCRYPT Aug 2012; Bosch press 2017-02-08 describes ETAS+ESCRYPT as one cybersecurity offering under Bosch. Ownership chain for CycurHSM today: **ETAS/Bosch — not Continental/AUMOVIO.**
3. Vector 2025-06-05 certification: existence verified with exact date (PR page fetched); **assessor and certificate reference not disclosed anywhere in the PR body** (full-text grep 2026-12-26). Census should ideally grade this "vendor-announced product cert, no public register ref" rather than A.
4. Census employee/revenue facts re-verified 2026-12-26 via Wikipedia AUMOVIO (rev. 2026-12-11): ~82,000 employees / €18.5bn FY2025 / listing 2025-09-18 / CEO Philipp von Hirschheydt (board appointed 2025-06-05) — consistent with CONSOLIDATION; the 87k spin-off-page figure remains the outlier noted in wave 1.
5. Census names "HITEX" in this category: plausible (services/test tooling) but no dated public HSM-product artifact found this session — grade C.

Open questions:
- Whether the Vector product cert was issued by a named accredited body — **not determinable from public material**; the certificate PDF or an assessor press release would settle it.
- Per-programme attribution of any stack (which OEM uses which CycurHSM/MICROSAR version) — only contracts know.
- Whether CERT-C matures into a real procurement requirement (ETAS "level 3 under consideration", 2026-12-26) — scheme is young; watch 2027.

## Sources

- Vector press release 2025-06-05, full text — https://www.vector.com/en/company/press/press-releases/vector-hsm-firmware-for-ecus-has-been-successfully-certified-according-to-iso-sae-21434/ (fetched 2026-12-26; date, ISO/SAE 21434 cert claim, CSMS+R155 quote, no assessor named)
- Vector MICROSAR HSM product page — https://www.vector.com/en/product/microsar-hsm/ (search snippet 2026-12-26: "has been officially certified according to ISO/SAE 21434")
- Vector–Infineon joint HSM solution page — https://www.vector.com/en/business-unit/software-platform/resources/joint-hardware-and-software-solution-from-vector-and-infineon/ (dated 2024-09-04)
- ETAS ESCRYPT CycurHSM product page — https://www.etas.com/en/products-services/cybersecurity-products/escrypt-cycurhsm/ (fetched 2026-12-26: TÜV SÜD cert, CycurHSM 2.x/3.x comparison table, ISO 26262 ASIL-D/ASPICE/21434 claims, PQC, SHE+, CERT-C, feature names)
- ETAS acquisition press pages — https://www.etas.com/en/about-etas/press-room/press-releases/etas-acquires-system-house-escrypt/ ; https://us.bosch-press.com/pressportal/us/en/press-release-761.html (2017-02-08); https://en.wikipedia.org/wiki/ETAS ; https://www.eurobits.de/en/mitglieds-details/escrypt-gmbh/ (2024-10-01; ETAS acquired ESCRYPT 2012)
- AUMOVIO / demerger dates — https://en.wikipedia.org/wiki/Aumovio (rev. 2026-12-11, fetched 2026-12-26: 2025-09-18 listing, FY2025 €18.5bn, ~82k employees, board 2025-06-05, IHO ~46%); https://www.continental.com/en/press/studies-publications/other-publications/spin-off-automotive/ ; https://audioxpress.com/news/continental-s-automotive-systems-business-now-successfully-listed-as-aumovio (2025-09-18); https://www.businesswire.com/news/home/20251209364266/en/AUMOVIO-Unveils-Next-Gen-Automotive-Tech-at-CES-2026 (2025-12-09); https://www.wardsauto.com/news/continental-s-stand-alone-auto-wing-relaunches-as-aumovio/778497/ (2025-08-05)
- OpenSynergy product evidence (refutation) — https://www.opensynergy.com/ (2026-12-26: Blue SDK, "400M+ cars", no HSM); https://www.renesas.com/en/about/press-room/renesas-and-opensynergy-adopted-parrot-faurecia-automotive-s-safe-multi-display-cockpit (2018-09-12, COQOS Hypervisor SDK); https://www.hipeac.net/network/institutions/2978/opensynergy/ ; https://www.sysgo.com/press-releases/sysgo-and-opensynergy-cooperate-for-the-automotive-market
- AUMOVIO engineering/cyber surface — https://engineering-solutions.aumovio.com/components/tcu/ ; http://www.aumovio.com/en/solutions/vehicle-e-e-architectures/connectivity-solutions.html (both found 2026-12-26)
- Census record SW-L06-009 as recorded in L06, extracted 2026-12-26 — module inventory, EVITA/SecOC, silicon pairings, "process not silicon" lock-in, cert-non-transfer note, "programmes slip in 2025-2026" risk framing, naming corrections (no Vector "v-HSM" product; "CycurHSM" not "HSM-BIP")

## Machine-readable summary
```yaml
id: D52
record: SW-L06-009
artifact: commercial HSM firmware / embedded-security stacks (Vector MICROSAR HSM; ESCRYPT CycurHSM 2.x/3.x by ETAS/Bosch; EB tresos security modules; chip-vendor HSE firmware; HITEX services) supplying secure boot, crypto services, key storage and ISO/SAE 21434 evidence toward UN R155 CSMS audits
owner: Vector Informatik; ETAS (Robert Bosch); Elektrobit; NXP/Infineon/Renesas (silicon firmware)
buildable: no
evidence_grade: B
cert_refs_found: [Vector MICROSAR HSM ISO/SAE 21434 cert announced PR 2025-06-05 (no assessor or cert number disclosed), ESCRYPT CycurHSM 3.X "TUV SUD certified" per ETAS page 2026-12-26 (no public register ref), Infineon secure-element CC certs exist but do not transfer (census)]
licence_model: proprietary per-programme licence + per-unit royalties; certification evidence packs contract-licensed
adoption_grade: in-production
lock_in: high
open_questions: [assessors and certificate numbers for both headline certs not public; per-programme stack attribution not public; brief's atb/AUMOVIO and OpenSynergy COQOS HSM claims unsubstantiated; CERT-C adoption trajectory]
```
