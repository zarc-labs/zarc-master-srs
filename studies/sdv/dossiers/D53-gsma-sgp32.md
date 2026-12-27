# GSMA SGP.32 IoT eSIM remote provisioning (with SAS-UP / SAS-SM / eSA accreditation) — GSMA

**Layer** L07 · **Census record** SW-L07-024 · **As of** 2026-12-26 · **Confidence** high on the specification and certification registers (primary GSMA pages read directly), medium on deployment claims

## 1. What it actually is

SGP.32 is not a product and not installable software. It is the GSMA's **eSIM IoT technical
specification**: the wire protocol and object model by which a **profile** (an operator's
credential set) is prepared, downloaded, enabled, disabled and deleted on an **eUICC** that has
no screen, no user and possibly no operator interaction at all. Its companion **SGP.31** carries
the architecture and requirements; GSMA's own status page pairs them strictly (SGP.31 V1.3 ↔
SGP.32 V1.3, both published 22 May 2026) [1].

Three components, and the whole argument for the specification lives in how they are split [1][2]:

- **eIM (eSIM IoT Remote Manager)** — server-side orchestrator. It is the functional replacement
  for two things that SGP.21/SGP.22 could not provide in a vehicle: the *human user* of the
  consumer flow and the *operator-owned SM-SR* of the legacy M2M flow (SGP.02). GSMA's SAS-SM
  register now carries **eIM as a distinct accreditation scope column**, i.e. the eIM is a
  separately auditable role, not an incidental feature of a SIM vendor's back end [3].
- **IPA (IoT Profile Assistant)** — device-side agent, in two placements: **IPAd** on the device
  (application processor or modem firmware) or **IPAe** inside the eUICC. IPAe is the architecturally
  interesting one for vehicles: the profile-management logic lives on the secure element and the
  host only needs Bearer Independent Protocol / SIM Toolkit services that telematics modems already
  expose, so the vehicle OS is not in the provisioning path [2].
- **SM-DP+** — reused unchanged from the consumer specification, deliberately, so operator
  back ends already built for SGP.22 can serve IoT profiles [2].

The wave-1 framing in SW-L07-024 ("IP eSIM profile download/bind architecture") is correct but
understates the change. **What SGP.32 changes architecturally versus SGP.21/SGP.22 for in-vehicle
use is the locus of control, not the transport:**

| | SGP.21/SGP.22 (consumer) | SGP.02 (legacy M2M) | SGP.31/32 (IoT) |
|---|---|---|---|
| Who initiates | a human with a screen and a QR/eID | the operator's SM-SR | the eIM, acting for the device owner |
| Device-side agent | LPA | none standardised | IPA (IPAd or IPAe) |
| Binding | device ↔ user | device ↔ **operator** (SM-SR lock-in) | device ↔ **eIM**, and the eIM is portable |
| Transport | IP | SMS (fails on NB-IoT/LTE-M) | IP |
| Vehicle fit | needs an occupant with a phone | needs the operator's permission to change anything | fleet-scale, zero-touch, in-life |

The portability claim is the load-bearing one and it is a *vendor* claim, not a GSMA claim:
the explainer literature states the enterprise "can change eIM providers without replacing
hardware", which is what distinguishes SGP.32 from SGP.02 structurally [2]. Nothing in the GSMA
status page itself guarantees it; the guarantee is commercial (contract + accredited eIM scope)
and the practical constraint is that a second eIM must interoperate with the same SM-DP+ estate.

## 2. Version and release reality

From GSMA's own specification status page, read 2026-12-26 (this is the authoritative register;
the page states that "Active" means the version "is valid as evidence of GSMA eSIM compliance"
and "Expired" means it "may no longer be valid as evidence") [1]:

| Spec | Version | Published | Status |
|---|---|---|---|
| SGP.31 (IoT architecture & requirements) | V1.0 | 19 April 2022 | Expired |
| SGP.31 | V1.1 | 26 May 2023 | Expired |
| SGP.31 | V1.2 | 26 April 2024 | Active |
| **SGP.31** | **V1.3** | **22 May 2026** | **Active (flagged "NEW!" on the page)** |
| SGP.32 (IoT technical) | V1.0.1 | 04 July 2023 | Expired |
| SGP.32 | V1.1 | 26 April 2024 | Expired |
| SGP.32 | V1.2 | 27 June 2024 | Active |
| **SGP.32** | **V1.3** | **22 May 2026** | **Active** |
| SGP.33-1 / -2 / -3 (IoT test specs) | V1.2 | 27 January 2025 | Active |
| SGP.21 (consumer architecture) | V2.6 / V2.7 | 20 Sept 2024 / 24 April 2026 | Active |
| SGP.22 (consumer technical) | V2.6.1 / V2.7 | 15 April 2025 / 24 April 2026 | Active* |
| SGP.06 (eSA principles) | V2.3 → **V2.4** | 27 May 2025 → **26 October 2026** | V2.4 Active |
| SGP.07 (eSA methodology) | V2.3 → **V2.4** | 27 May 2025 → **26 October 2026** | V2.4 Active |
| SGP.14 (eUICC PKI certificate policy) | v2.3 | 22 May 2026 | Active |
| SGP.25 (Consumer **and IoT** device protection profile) | V2.1 | 20 February 2025 | Active |
| SGP.17-3 (Security Target Template for IoT eUICC) | V1.0 | 30 September 2024 | Active |
| SGP.41 (In-Factory Profile Provisioning, architecture) | v1.0 | 28 February 2025 | Active |

Cadence and its mismatch with the vehicle cycle:

- The IoT line moved **four times in 35 months** (July 2023, April 2024, June 2024, May 2026),
  including two versions inside nine weeks in 2024 (SGP.32 V1.1 on 26 April 2024, V1.2 on 27 June
  2024). That is a specification still converging.
- The **v1.2 → v1.3 gap is 23 months** — the first gap long enough to sit inside a vehicle
  programme's qualification window rather than beside it.
- Consumer SGP.21/22 V2.2-family versions expire **30 June 2026**; V2.3/V2.4 expire
  **31 December 2026**; V2.5 on **31 December 2027** [1]. GSMA also states that "a product declared
  compliant to a specific eSIM specification version remains compliant even after that eSIM
  specification version has expired" — so expiry is about *new* evidence, not about stranded fleets.
  This materially softens the usual "spec churn strands the car" argument.

**The most important version finding is a gap, not a date.** GSMA's own table maps SGP.32 V1.3 to
test specifications **SGP.33-1/-2/-3 V1.2** — the v1.2 test suite published 27 January 2025 [1].
There is no published SGP.33 v1.3. Similarly SGP.25 V2.1 (the protection profile actually used for
eSA evaluations) lists applicable specifications up to **SGP.32 V1.2**, not V1.3 [1]. So a product
can be eSA-certified while the *conformance-test* and *protection-profile* artefacts it is evaluated
under still name the previous technical revision. See §4.

## 3. Interfaces a developer touches

There is no public header or SDK; SGP.32 is a gated GSMA document and the implementable surface is
what the vendor stacks expose. What is public and nameable:

- **Profile packages.** The eUICC Profile Package format is where the two authority ecosystems
  collide: GSMA's RSP lineage and the **Trusted Connectivity Alliance (TCA)** publish different
  packaging, and the census record's `standards` field already flags that TCA packaging "coexists"
  with the GSMA delivery spec [4]. GSMA's status page does not adjudicate this; it simply does not
  list TCA. An integrator choosing a module today is choosing which packaging its eUICC OS speaks.
- **EID and the AC token.** The GSMA eUICC Identity scheme is a separate specification family
  (SGP.29 "GSMA EID Definition and Assignment", V1.1 dated 22 March 2024, listed on the same page)
  and the **AC (Activation Code) token** is the SGP.32 v1.3 "digital activation" path. Kigen's
  release describes v1.3's content as "direct and indirect profile downloads, digital activation
  codes, and emergency profile handling" [5] — the emergency-profile item is the one with direct
  vehicle-safety relevance (eCall adjacency) and the one with no public test coverage.
- **SM-DP+ / SM-DS interfaces** — inherited from the consumer stack; the operator-facing side of an
  automotive deployment is the same ES2+/ES8+ style surface the consumer ecosystem already runs.
- **SGP.24 compliance process** — the document that makes accreditation *contractual*: it requires
  the "SAS-UP or SAS-SM certificate reference" to be included in the compliance declaration for an
  eUICC, SM-DP+ or SM-DS [6]. This is the artefact that turns a certificate into procurement
  evidence, and it is readable as a .docx on gsma.com.
- **SGP.41 / IFPP** — in-factory provisioning, i.e. how a profile is loaded at manufacture rather
  than over the air. Directly relevant to a vehicle plant that wants "naturally connected"
  vehicles off the line; v1.0 active since 28 February 2025 [1].

## 4. Standards and conformance — separate conformant from certified

Three different words are in play and the market conflates all of them:

1. **Specified** — SGP.32 V1.3, published 22 May 2026, Active [1].
2. **Tested** — the published IoT test suite is **SGP.33-1/-2/-3 V1.2** (27 January 2025). GSMA's
   own table applies the *v1.2* test specs even to *v1.3* of the technical spec [1]. So "tested to
   SGP.32 v1.3" cannot be substantiated from the public register; the v1.3 deltas (digital
   activation, indirect download, emergency profile) are not covered by a numbered public test
   specification.
3. **Certified** — the GSMA **eSA** (eUICC Security Assurance) scheme, which is a *security*
   certification of the eUICC product (hardware + firmware + OS + crypto libraries) at
   **EAL4 augmented with AVA_VAN.5 and ALC_DVS.2**, run under SGP.06/SGP.07 against the SGP.25
   protection profile [7][8]. eSA is **not** an interoperability or functional-conformance
   certificate for SGP.32. Interoperability is a separate activity — Kigen's release says it "will
   join GSMA interoperability testing in October" 2026 [5], which is *after* its eSA claim.

**Who is actually certified, with references.** From the GSMA eSA certified-products register
(www.gsmaservices.com, read 2026-12-26). Certificate reference / evaluator / issue date, automotive-
relevant subset [7]:

| Vendor | Product | Protection profile | Evaluator (ITSEF) | Certificate ref | Issued |
|---|---|---|---|---|---|
| Kigen | Kigen Consumer & IoT eUICC (**ETu22**) | Consumer and IoT PP (v2.1) | Applus+ | GSMA-CB-KN-26RSP00038-01 | 2026-09-09 |
| Kigen | Kigen Consumer & IoT eUICC (ETu20) | Consumer and IoT PP (SGP.25 v2.1) | Applus+ | GSMA-CB-KN-25RSP00003-01 | 2026-02-23 |
| Giesecke+Devrient | Sm@rtSIM **Tabit800** Consumer/M2M **SGP.32** | Consumer and IoT PP (v2.1) | Applus+ | GSMA-CB-GD-25RSP00158-01 | 2026-09-11 |
| G+D | Sm@rtSIM **Polaris1.5M SGP.22/SGP.32** | Consumer and IoT PP (SGP.25 v2.1) | Applus+ | GSMA-CB-GD-22RSP00017-05 | 2026-06-05 |
| G+D | **SCX Luna1.xM M2M/In-Car SGP.32** | Consumer and IoT PP (SGP.25 v2.1) | Serma Safety & Security | GSMA-CB-GD-24-RSP00146-01-r1 | 2025-08-19 |
| IDEMIA | **DAKOTA IoT v1.1 on ST33** | Consumer and IoT PP (SGP.25 v2.1) | Serma Safety & Security | GSMA-CB-IA-25-RSP00119-01 | **2026-12-17** |
| IDEMIA | DAKOTA IoT v1.1 Phase 3 on SCE900U | Consumer and IoT PP (SGP.25 v2.1) | SGS Brightsight | GSMA-CB-IA-25-RSP00088-02 | 2026-01-09 |
| Thales DIS France | TESS v6.1 | Consumer and IoT PP (SGP.25 v2.1) | SGS Brightsight | GSMA-CB-TS-25RSP00177-01-r1 | 2026-06-26 |
| Thales DIS France | **Connected eSE 5.3.4** | Embedded UICC for Consumer Devices PP (v1.0) | Serma Safety & Security | GSMA-CB-TS-24RSP00117-03 | 2026-10-28 |
| Thales DIS France | MSM IOT 9.3.1 (v2.1 / v3.1) | Consumer and IoT PP (SGP.25 v2.1) | Applus+ | GSMA-CB-TS-24-RSP00157-02 / -158-02 | 2026-05-04 |
| STMicroelectronics | ST4SIM-300v2 2.1.7 / ST4SIM-CP2_5Gv2 | Consumer and IoT PP (v2.1) | SGS Brightsight | GSMA-CB-SM-24RSP00173-02 / -174-02 | 2026-10-29 |
| Valid | Valid eUICC IoT v1.0 | Consumer and IoT PP (v2.1) | Applus+ | GSMA-CB-VD-26RSP00037-01 | 2026-07-31 |

Register-level observations that matter more than any single row:

- **The register is small and slow.** Roughly 60 entries span 2022-05-27 → 2026-12-17, and only a
  handful name SGP.32 in the product name at all (G+D's Polaris, Tabit800 and SCX "In-Car" lines).
  **No certificate in the register names SGP.32 v1.3.** The PP column tops out at "Consumer and IoT
  PP (v2.1)", whose applicability list ends at SGP.32 V1.2 [1][7].
- **Kigen's "first" is defensible but narrow.** The claim "industry's first eSA-certified eSIM
  supporting SGP.32 v1.3" (release dated 2026-09-23) maps to certificate
  GSMA-CB-KN-26RSP00038-01 issued 2026-09-09, whose register product name is "**Consumer & IoT
  eUICC (ETu22)**" — not "Automotive" — and whose PP is the v2.1 profile that names SGP.32 V1.2 [5][7].
  Read it as: first eSA certificate *advertised* against a v1.3 implementation, on an evaluation
  framework that is v1.2-scoped. That is a materially weaker statement than the headline.
- Several entries are deliberately anonymous — "Unpublished – see certificate document for more
  info", with `GSMA-CB-00-…-withheld` file names, evaluated by TÜV Informationstechnik and SGS
  Brightsight [7]. Vendors can certify without disclosing; absence from the named rows is therefore
  **not** evidence of absence of certification. This is the register's known blind spot.
- **Accreditation bodies, precisely.** eSA: certification body **TrustCB B.V.** (Netherlands),
  acting for GSMA; five licensed ITSEFs — **Applus+ Laboratories, Keysight/Riscure B.V., Serma
  Safety & Security, SGS Brightsight B.V., TÜV Informationstechnik GmbH** [8]. GSMA's own page adds:
  *"There is an ongoing Request For Proposal (RFP) for the onboarding of an additional GSMA
  Certification Body"* [1] — i.e. as of 2026-12-26 the eSA certification route is effectively
  **single-certification-body**. That is a schedule risk nobody in the vendor material mentions.
  SAS (production and subscription-management security accreditation): GSMA Services, with auditors
  **NCC Group** and **SRC Consulting** for subscription-management sites, and **Chase Waterford,
  Serma Group, FML Solutions** for UICC production sites [3].

## 5. Certification and safety posture

eSA is a **security-assurance** certification (Common Criteria methodology, EAL4 + AVA_VAN.5 +
ALC_DVS.2) [7]; it is not a functional-safety artefact. There is no ASIL claim, no FMEDA and no
safety manual in the SGP.32 ecosystem, and none should be expected — the eUICC is a trust anchor,
not a safety element. Two honest observations:

- **Reuse is the mechanism that makes eSA affordable and also the mechanism that hides risk.** The
  scheme prices a eUICC evaluation by how much of it is already certified (certified hardware +
  certified crypto library + certified JavaCard → cheapest tier) [9], and the register contains
  "IC/TRE certified for eSIM certification reuse. Details not published (ref SGP.06)" rows [7].
  So a vehicle's provisioning trust anchor typically inherits a silicon TRE/IC certification whose
  identity is not public. Buyers who want the assessor and reference for the *chip* cannot always
  get them.
- **Post-quantum is not in the specification.** Kigen's own release states plainly: *"Although PQC
  is not yet part of the GSMA specifications"*, and offers hybrid key-encapsulation as a vendor
  implementation outside the standard [5]. Any "quantum-safe eSIM for 15-year fleets" claim in this
  market is therefore a **vendor property outside the interoperable surface**, not a GSMA
  conformance item. This is a correction to a common reading of SW-L07-047's "post-quantum readiness
  marketed for long-life vehicle fleets" [4].
- Integrated eUICC (iSIM) has its own evaluation document — **SGP.18 "Security Evaluation of
  Integrated eUICC based on PP-0117", V1.2 Active 27 May 2025** [1] — and Thales holds iSIM
  certificates going back to GSMA-CB-TS-22-RSP00015-01 (iSIM v4.0, 2023-01-27) and
  GSMA-CB-TS-23-RSP00094 (iSIM for Snapdragon SM8650, 2023-12-19) [7].

## 6. Hardware and OS reach

- **Form factors.** The automotive-relevant packages are MFF2 (soldered) and iSIM. Kigen's release
  says automotive samples ship in **ETSI MFF2 from October 2026** [5] — i.e. as of 2026-12-26 the
  v1.3-capable automotive part is at *sampling*, not in a vehicle.
- **Silicon.** Certified automotive eUICC stacks are tied to specific controllers: Kigen's
  automotive eSA covers the **Infineon TEGRION SLx22** family (SLI22 automotive, SLC22 consumer,
  SLM22 industrial IoT, one OS across all three) [5]; IDEMIA's DAKOTA IoT line is certified on
  **STMicro ST33** (2026-12-17) and on **SCE900U** [7]; G+D certifies its own Polaris/Tabit/SCX
  lines. STMicroelectronics and NXP appear both as certified eUICC vendors and as silicon suppliers.
- **No AUTOSAR coupling** — confirmed in the census record and consistent with everything above:
  the eUICC/IPA sits below or beside the vehicle OS, and IPAe removes the host from the loop
  entirely [2][4]. The integration risk is therefore *not* in the application stack; it is in the
  modem firmware and the TCU power/network state machine.
- **Module ecosystem.** Kigen claims 60+ "Secure with Kigen" IoT modules and interoperability with
  20+ networks ready for digital activation [5]; the census names the automotive module set as
  Quectel / Telit / u-blox class plus OEM eSIM [4]. Treat the "20+ / 60+" figures as vendor counts.

## 7. Licensing and commercial terms

- **Specification access.** GSMA specifications are available under GSMA's own terms; the status
  page and the compliance-process document (SGP.24) are directly readable, and the SAS/eSA
  registers are public [1][3][6][7]. The gated part is the full normative text and the
  certification-body working documents.
- **The rare thing: the certification price is published.** TrustCB's *GSMA eSA Pricelist v1.3
  (2026)* gives hard numbers, excluding VAT, and excluding licensed/administration costs to GSMA
  and to the evaluation lab [9]:

  | Item | Meetings | Price |
  |---|---|---|
  | eUICC on certified hardware, certified crypto library and certified JavaCard, minor changes | 3 | **€27,500** |
  | eUICC on certified hardware and certified crypto library | 3 | €39,500 |
  | eUICC on certified hardware | 3 | €49,500 |
  | eUICC Hardware TRE | 3 | €58,000 |
  | Maintenance, minor changes | 0 | €6,300 |
  | Maintenance, major changes (localised, no scope change) | 2 | €15,000 |
  | Maintenance, major changes | 2 | €23,000 |
  | Re-certification, no scope change | 2 | €19,000 |
  | Re-certification, with scope change | 2 | €23,000 |
  | In-person meeting surcharge | per meeting | +€2,000 |
  | Additional evaluation meeting after a fail conclusion | 1 | €8,250 |
  | Additional extended evaluation meeting | 1 | €11,000 |

  Two diligence notes on the artefact itself: the price list is written "against GSMA eSA scheme
  requirements **under SGP.06 v1.0**" while the active scheme document is SGP.06 **V2.4** (2026-10-26)
  [1][9], and the page-2 footer of the v1.3 (2026) document still reads "eSA Pricelist v1.1 (2023)".
  The document is stale in two places — use the numbers as an order of magnitude, not as a quote.
- **What this price list proves.** The *certification* of a connectivity trust anchor costs tens of
  thousands of euros per product revision, and re-certification recurs (€19k–€23k) with every scope
  change. Against that, the register shows the big vendors running **many parallel certificates per
  year** — Thales DIS France alone holds roughly twenty entries [7]. Certification throughput is a
  competitive asset, and it is the reason the money in this layer accrues to accredited platform
  vendors rather than to software marketplaces.
- **Commercial terms of the provisioning services themselves are NDA-gated.** Per-profile or
  per-device eIM/SM-DP+ pricing is not published by Thales, IDEMIA, G+D or Kigen; see D54 §7.

## 8. Adoption evidence — deployment status at 2026-12-26

Graded by sourcing quality. The honest summary is: **certified components exist; certified
automotive *deployments* are not yet publicly evidenced at v1.3.**

| Claim | Grade | Date | Source |
|---|---|---|---|
| Kigen automotive eSA certificate issued (GSMA-CB-KN-26RSP00038-01, Applus+) | **A — register entry with reference** | 2026-09-09 | [7] |
| G+D "SCX Luna1.xM **M2M/In-Car** SGP.32" eSA certificate | **A — register entry** | 2025-08-19 | [7] |
| IDEMIA DAKOTA IoT v1.1 on ST33 eSA certificate | **A — register entry** | 2026-12-17 | [7] |
| Kigen automotive eSIM samples in ETSI MFF2 | B — vendor release, "from October 2026" | 2026-09-23 | [5] |
| Kigen joins GSMA interoperability testing | B — vendor release, planned | October 2026 | [5] |
| China Mobile International partners with Kigen to bring SGP.32 to Chinese automakers | B — vendor release quote, no programme named | 2026-09-23 | [5] |
| "Every automotive customer working with IDEMIA is now **testing** SGP.32" | B — trade press quoting an IDEMIA executive | 2025-04-14 | [10] |
| Thales eSA + IoT connectivity leadership | B — vendor press release | 2025-07-08 | [11] |
| Cubic³/Thales automotive eSIM partnership | B — vendor press release, **2025-02-27** (date corrected from the census's 2025-03-18; see D54 §12 conflict 1) | 2025-02-27 | [4][18] |
| No named OEM has publicly announced a **production vehicle** shipping SGP.32 v1.3 provisioning | **negative finding** | as of 2026-12-26 | absence across [1][5][7][10][11] |

The word to hold vendors to is the one IDEMIA's own executive used in 2025: **testing**, not
deploying [10]. The register shows the component side is real and moving (three certificates in the
last four months of 2026) while the vehicle side is still at sampling.

## 9. Lock-in mechanics

Wave 1's `lock_in` note — "profile-management vendors become chokepoints instead of operators" —
is right, and the mechanism is now visible in the public artefacts:

1. **The eIM is the new SM-SR.** SGP.32 makes the eIM a *separately accredited scope* in the SAS-SM
   register [3]. Whoever holds the eIM contract holds the in-life operator-switch decision. Portability
   is designed in, but the switching cost is administrative (re-accredited eIM, re-registered devices,
   EID/PKI trust) rather than zero.
2. **Soldering is irreversible.** MFF2 means the trust anchor cannot be swapped. If the eUICC OS
   cannot be updated, the vehicle's provisioning capability is frozen at manufacture — which is why
   Kigen's release leads on "**eSIM OS secure updates**" as a distinct capability tied to EU CRA
   compliance, certified about six months before the automotive certificate [5].
3. **Certification capacity is the scarce input.** One GSMA eSA certification body under contract,
   five licensed labs, an open RFP for a second CB [1][8]. Every re-certification (€19k–€23k, plus
   lab fees) is on the programme critical path when a spec version lands mid-programme.
4. **PKI is a single root.** SGP.14 eUICC PKI Certificate Policy v2.3 (2026-05-22) and the GSMA Root
   CI sit above every profile download [1]. There is no competitive alternative to the GSMA trust
   hierarchy for GSMA-modeled RSP.
5. **Two ecosystems, one vehicle.** TCA packaging coexists with GSMA delivery [4], so an OEM can end
   up paying to integrate both, and the choice is made by module vendors, not by the OEM.

## 10. Integration risk and known failure modes

- **v1.3 features are untested in public.** Digital activation codes, indirect download and emergency
  profiles are v1.3 items with no numbered public test spec (§2, §4). An OEM building to v1.3 is
  building against a specification whose conformance harness has not shipped.
- **Modem firmware can break provisioning.** The census record flags this and it remains the truest
  sentence in the lane: eUICC lifecycle must be coordinated with the update pipeline because a modem
  firmware update can break provisioning, "which almost nobody documents" [4]. No public document in
  any source read for this dossier addresses it.
- **IPAe hides the failure from the vehicle.** Convenient for integration, hostile for diagnostics:
  if the profile state machine lives on the eUICC, the vehicle's own logs may not explain why a
  switch failed. Ownership of the failure lands in the connectivity contract, not the E/E one.
- **Certification-body single point of failure** (§9.3). A backlog at TrustCB or at one of five labs
  moves a vehicle SOP.
- **Silence is not absence.** Withheld register entries [7] mean competitive intelligence derived
  from the eSA register undercounts; use it for *proof of presence*, never for proof of absence.
- **Stale scheme paperwork.** The published price list cites SGP.06 v1.0 while v2.4 is active [1][9] —
  a sign the scheme documentation itself lags the spec train.

## 11. Alternatives and the actual trade

- **Stay on SGP.02 (SM-SR) for the TCU.** Operationally simplest if you have one operator per market
  and no in-life switching requirement; structurally locked; SMS transport is dying with 2G/3G and
  is unreliable on NB-IoT/LTE-M [2]. Chosen by most legacy fleets; the sunset risk is the reason
  SGP.32 exists.
- **Consumer SGP.21/SGP.22 with an LPA in the head unit.** Works only where a driver with a phone
  is in the loop; it is what several OEMs effectively did before eSIM. It puts a consumer UX in the
  provisioning path and cannot serve a headless or shared-mobility vehicle.
- **Multi-IMSI instead of eUICC.** No certification, no profile download, no GSMA dependency — and no
  real operator change. The connectivity-provider ecosystem (Eseye AnyNet, 1NCE, emnify, Wireless
  Logic, Velos, 1oT) sells this as the pragmatic option [2]. For a 15-year vehicle the honest trade is
  *multi-IMSI is simpler today, eUICC/SGP.32 is the only path that survives a network sunset*.
- **TCA eSIM packaging** as the parallel authority ecosystem [4].
- **iSIM** (eUICC inside the SoC) — SGP.18 evaluation path exists, Thales holds iSIM certificates
  [7]; G+D describes **SGP.42** as the forthcoming in-factory-provisioning companion to SGP.41 [12].
  **Caution: SGP.42 does not appear on GSMA's specification status page as of 2026-12-26** [1], and
  secondary sources disagree about what it is — Juniper Research (2024-02-26) describes it as
  "similar functionality as SGP.32 but specifically for iSIM devices" [13], while Watchdata
  (2025-07-23) and G+D describe it as the SGP.41/IFPP technical specification "still under
  development" [12][14]. Do not architect to SGP.42; it is not a published, active specification.

## 12. Open questions / census conflicts

**Conflicts with the census (reported, not edited):**

1. **SW-L07-024 `version` field** says "SGP.32 v1.3 (certification milestone referenced 2026-09)".
   Correct, but incomplete in a way that misleads: **SGP.32 v1.3 was published 22 May 2026**, and the
   applicable test specification remains **SGP.33 v1.2**. Recommend the version field carry both dates.
2. **SW-L07-024 `certification` field** says "Kigen states first automotive eSA certification against
   SGP.32 v1.3 (vendor claim, 2026-09)". The register entry is stronger than "vendor claim" and
   weaker than the headline: certificate **GSMA-CB-KN-26RSP00038-01, Applus+, issued 2026-09-09**, for
   a product named "Consumer & IoT eUICC (ETu22)" under **Consumer and IoT PP v2.1**, which names
   SGP.32 **V1.2**. The record should cite the certificate reference and drop the implication that a
   v1.3-scoped evaluation exists.
3. **SW-L07-024 `ecosystem`** lists "Cubic3-style integrators" and "Truphone/Obscuri, Hologram".
   Neither Truphone/Obscuri nor Hologram appears in the GSMA SAS-SM accredited-sites register [3];
   Kigen, Thales DIS, IDEMIA, G+D, Valid, 1GLOBAL, 1oT, Samsung and SpaceX do. Worth reconciling in
   the L07 lane.
4. **SW-L07-047 `certification`** carries "post-quantum readiness marketed for long-life vehicle
   fleets" as a standards entry. Per Kigen's own release, **PQC is not part of the GSMA
   specifications** [5]. It should be labelled a vendor-side capability outside the standard.
5. **Wave-1 monetisation finding, confirmed and refined.** The census/consolidation claim that
   "connected-service subscriptions earn most OEMs under 1 % of revenue" traces to a **Cubic³ blog
   dated 2026-09-24 co-referencing SBD Automotive** [15] — a vendor content-marketing surface, not a
   filed figure. It is directionally supported by Counterpoint (2026-07-07), which reports the
   revenue gap as *uneven* rather than uniformly negligible: **GM recognised USD 2.7 bn of
   connected-services revenue in 2025 with 12 M OnStar subscribers, +34 % YoY** [16]. The correct
   sentence is "under 1 % for most OEMs, with GM a disclosed outlier", not "the value is not there".

**Open questions:**

- Which OEM programme is first to ship SGP.32-modeled provisioning in a production vehicle, and at
  which spec version? Not determinable from public material; would need an OEM TCU sourcing
  disclosure or an operator/OEM joint release naming an SOP.
- What does the *eIM* scope column actually cover, per accredited site? The register publishes the
  column but renders the check marks as images, so per-site eIM accreditation cannot be read
  mechanically [3]. Needed: the downloadable SAS accreditation-scope definitions or the certificate
  PDFs.
- How many eSA certificates are currently in force against **SGP.32 v1.3** specifically? Not
  determinable — the register names the protection profile, not the RSP spec version, except where
  the product name happens to include "SGP.32".
- When will SGP.33 v1.3 test specifications publish, and will SGP.25 V2.2 extend applicability to
  SGP.32 V1.3? Not published as of 2026-12-26; the GSMA status page is the artefact to re-watch.
- Outcome of the GSMA RFP for an additional eSA certification body [1]. Not published.

## Sources

1. GSMA — *eSIM Consumer and IoT Specifications* (status register: SGP.21/22/31/32/33, SGP.06/07, SGP.14, SGP.17-x, SGP.18, SGP.25, SGP.41, SGP.24, and the certification-body RFP notice). https://www.gsma.com/solutions-and-impact/technologies/esim/esim-specification/ — read 2026-12-26.
2. euicc.co.uk — *What Is SGP.32? The Definitive Guide* (third-party explainer; eIM/IPAd/IPAe/SM-DP+ architecture, SGP.02 vs SGP.22 vs SGP.32 comparison, eIM portability claim). https://euicc.co.uk/what-is-sgp-32/ — page dated 2026-02-12, read 2026-12-26. *single-source for the portability claim.*
3. GSMA Services — *SAS Accredited Sites* (SAS-UP production sites; SAS-SM service-provider sites with M2M / Data Preparation+ / Data Centre Operations / Discovery Service / **eIM** scope columns; SAS-SM cloud regions for AWS, Google Cloud, Azure, Oracle Cloud; named auditors NCC Group, SRC Consulting, Chase Waterford, Serma Group, FML Solutions). https://www.gsmaservices.com/assurance-services/security-accreditation-scheme-sas/sas-accredited-sites/ — read 2026-12-26.
4. SDV census record SW-L07-024 and SW-L07-047 as recorded in L07, both carried in `registers/corrections.json` (TCA coexistence, module ecosystem, NDA-gated engagements, Thales/Cubic³ partnership 2025-03-18).
5. Kigen — *Kigen Automotive eSIM first to achieve GSMA eSA certification…* (PR Newswire / CNW). https://kigen.com/resources/press-releases/kigen-automotive-esim-first-to-achieve-gsma-esa-certification/ — **2026-09-23**; full text also at https://ca.finance.yahoo.com/news/kigen-automotive-esim-first-achieve-080000244.html
6. GSMA — *SGP.24 eSIM Compliance Process* V3.1 (requires SAS-UP / SAS-SM certificate reference in compliance declarations). https://www.gsma.com/esim/wp-content/uploads/2024/03/SGP.24-V3.1-2.docx — 2024-03.
7. GSMA Services — *eSA Certified Products* (customer, product, protection profile, evaluator, issue date, certificate reference and PDF link; EAL4 + AVA_VAN.5 + ALC_DVS.2). https://www.gsmaservices.com/assurance-services/euicc-security-assurance-esa/esa-certified-products/ — read 2026-12-26 (page last modified 2026-02-09, rows through 2026-12-17).
8. TrustCB — *GSMA eSA* (certification body; licensed ITSEF lists for eUICCs and for ICs/TREs; scheme documents; application form v1.6; pricelist; certificate index). https://trustcb.com/gsma/esa/ — page modified 2026-12-02.
9. TrustCB — **GSMA eSA Pricelist v1.3 (2026)**, PDF. https://trustcb.com/download/trustcb-gsmaesa-pricelist-2026_v1-0/?wpdmdl=6228 — downloaded and read 2026-12-26.
10. GSMA/IDEMIA interview coverage, "every automotive customer working with IDEMIA is now testing SGP.32 for deployment in connected vehicles" — 2025-04-14 (trade press quoting IDEMIA; surfaced via search snippet, full article not retrieved).
11. Thales Group — *Thales reinforces its leadership in eSIM and IoT connectivity, ready for use…* — 2025-07-08. https://www.thalesgroup.com/en/news-centre/press-releases/thales-reinforces-its-leadership-esim-and-iot-connectivity-ready-use
12. G+D — *Automotive eSIM management platform* (mixed RSP standards, migration SGP.02 → SGP.32 and "upcoming SGP.42"). https://www.gi-de.com/en/digital-security/connectivity-iot/esim-management/automotive-esim — read 2026-12-26.
13. Juniper Research — *Emerging GSMA Specifications to Grow Global IoT eSIM & iSIM Connections* — 2024-02-26. https://www.juniperresearch.com/press/pressreleasesemerging-gsma-specifications-to-grow-global-iot-esim-isim-connections/
14. Watchdata — *IFPP Technology: Enabling "Naturally Connected" Devices* (SGP.41 architecture; SGP.42 technical spec "still under development") — 2025-07-23. https://www.watchdata.com/1182/
15. Cubic³ — *Connected vehicle value: where it actually sits* (subscriptions earn most OEMs under 1 % of revenue; SBD Automotive co-reference) — 2026-09-24. https://www.cubic3.com/blog/connected-vehicle-value/ *(403 to automated fetch on 2026-12-26; headline and date from search index — treat as vendor content marketing.)*
16. Counterpoint Research — *Connected Car Revenue Gap: Strong Volumes, Uneven Monetization* (GM USD 2.7 bn recognised connected-services revenue 2025, 12 M OnStar subscribers, +34 % YoY) — 2026-07-07. https://counterpointresearch.com/en/reports/connected-car-revenue-gap-strong-volumes-uneven-monetization
17. GSMA — *GSMA Announces First eSIM Security Certification* (eSA scheme launch framing) — 2022-07-19. https://www.gsma.com/newsroom/press-release/gsma-announces-first-esim-security-certification/

18. Thales Group — *Thales partners with Cubic to launch next-generation eSIM solutions for connected vehicles* ("compliant with the GSMA SGP.32 standard") — **2025-02-27**. https://www.thalesgroup.com/en/news-centre/press-releases/thales-partners-cubic-launch-next-generation-esim-solutions-connected (site Incapsula-gated to automated fetch on 2026-12-26; date and quotation from the search-indexed press-release record — see D54 source 7).

## Machine-readable summary
```yaml
id: D53
record: SW-L07-024
artifact: GSMA SGP.32 IoT eSIM remote provisioning (SGP.31/32 v1.3) + SAS-UP / SAS-SM / eSA accreditation
owner: GSMA (specs and schemes); TrustCB B.V. as eSA certification body
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "GSMA-CB-KN-26RSP00038-01 / Applus+ / issued 2026-09-09 / Kigen Consumer & IoT eUICC ETu22 / Consumer and IoT PP v2.1"
  - "GSMA-CB-GD-24-RSP00146-01 / Serma Safety & Security / issued 2025-08-19 / G+D SCX Luna1.xM M2M-In-Car SGP.32"
  - "GSMA-CB-GD-25RSP00158-01 / Applus+ / issued 2026-09-11 / G+D Sm@rtSIM Tabit800 SGP.32"
  - "GSMA-CB-IA-25-RSP00119-01 / Serma Safety & Security / issued 2026-12-17 / IDEMIA DAKOTA IoT v1.1 on ST33"
  - "GSMA-CB-TS-25RSP00177-01 / SGS Brightsight / issued 2026-06-26 / Thales DIS France TESS v6.1"
  - "GSMA-CB-VD-26RSP00037-01 / Applus+ / issued 2026-07-31 / Valid eUICC IoT v1.0"
  - "no public certificate names SGP.32 v1.3; SGP.33 test suite still v1.2 (2025-01-27); SGP.25 PP still v2.1 (2025-02-20)"
licence_model: "GSMA specification under GSMA terms; eSA certification fee published by TrustCB (EUR 27,500-58,000 initial, 19,000-23,000 re-cert, excl. GSMA admin and lab fees); service contracts NDA-gated"
adoption_grade: in-production
lock_in: high
open_questions:
  - first production vehicle shipping SGP.32-modeled provisioning and at which spec version
  - which SAS-SM accredited sites hold the eIM scope (register renders it as an image)
  - when SGP.33 v1.3 test specs and an SGP.25 revision covering SGP.32 v1.3 will publish
  - outcome of the GSMA RFP for a second eSA certification body
  - what SGP.42 actually is (absent from the GSMA status page; secondary sources conflict)
```
