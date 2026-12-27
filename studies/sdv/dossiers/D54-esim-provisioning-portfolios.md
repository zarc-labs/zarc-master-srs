# Automotive eSIM / remote-provisioning portfolios — Thales DIS and IDEMIA Secure Transactions

**Layer** L07 · **Census record** SW-L07-047 (+ Thales/IDEMIA entity rows owned by other lanes) · **As of** 2026-12-26 · **Confidence** high on the GSMA accreditation registers and on IDEMIA's own dated releases (read directly), medium on Thales (thalesgroup.com is bot-gated to this toolchain; its releases are read via search-indexed snippets and mirrors), low on commercial economics (nothing is disclosed)

## 1. What it actually is

Neither vendor sells "an eSIM". Each sells **a role in the GSMA RSP trust model, plus the silicon that
role manages**, and the two are commercially bundled. Separated, the automotive portfolio of both
Thales DIS and IDEMIA Secure Transactions (IST) has three procurable layers:

1. **The secure element itself** — the soldered eUICC (MFF2 / WLCSP) with an ISD-R and a GSMA-
   certified OS. This is a per-unit component sold into a telematics ECU or module, and its evidence
   is an **eSA certificate** (SGP.25 protection profile), not a press release.
2. **The provisioning platform role** — **SM-DP+** (profile preparation/download), **SM-SP**
   (the service-provider relationship with networks), and since SGP.31/32 the **eIM** (eSIM IoT
   Remote Manager). This is a hosted, accredited *service*; its evidence is a **SAS-SM site
   accreditation** with an address, a start year and an expiry.
3. **The connectivity-management layer above provisioning** — what IDEMIA calls **Connectivity
   Manager** ("hosted on Microsoft Azure Cloud" per its own 2026 release) and what Thales sells as
   IoT/automotive connectivity management. This is the subscription-brokerage surface an OEM back
   end actually integrates against, and it is the only layer with a visible API footprint [3][15].

The census record frames this as two vendor "portfolios"; the sharper framing for a build decision is
**who holds the SM-DP+/eIM custody for the life of the vehicle**, because that is the variable the
vehicle cannot change after the eUICC is soldered (§9). See D53 §1 and §9 for the architecture and for
SGP.21/SGP.22 vs SGP.31/32; this dossier covers the two incumbents who would be contracted to operate it.

**Access caveat, stated once:** `thalesgroup.com` refused both fetch routes used here (curl returns a
212-byte Incapsula shell; the fetcher returns an Incapsula incident page). Thales facts below are
therefore sourced from (a) the GSMA registers, which are vendor-independent and were read directly,
and (b) dated press-release records recovered from search indexes and trade mirrors, labelled as such.

## 2. Version and release reality

For this class of artifact the observable cadence is **not** the vendor's software release notes
(private) — it is the *specification baseline* and the *accreditation clock*.

**Specification baseline.** The automotive-relevant versions are SGP.21/SGP.22 (consumer flow, still
what most in-vehicle infotainment eSIM deployments run) and SGP.31/SGP.32 **V1.3, both published 22 May
2026** (GSMA status page, read 2026-12-26; see D53 §2) [17]. Counterpoint's February 2026 competitive
assessment is the cleanest public statement of where the vendor estate actually sits against that
baseline: "**nearly half of the vendors ranked in the CORE assessment now report certified eSIM IoT
Manager (eIM) capabilities, while over half are conducting pilots or early-stage deployments**", and
"most providers continue to deliver **certified SM-DP+ stacks**" — i.e. at 2026-02-26 the industry's
SGP.32 position was *certification acquired, deployment pending* [2]. Counterpoint's own words: SGP.32
provisioning "is transitioning from roadmap positioning to early commercialization" [2].

**Accreditation clock (GSMA SAS register, read 2026-12-26)** — this is the dated, vendor-independent
record of which organisation runs which role, and it is where the re-selection risk lives:

| Vendor | Register | Site | First accredited | Valid until |
|---|---|---|---|---|
| Thales DIS France SAS | **SAS-SM** | La Ciotat, France | 2022 | **Jan 2027** |
| Thales DIS USA, Inc. | **SAS-SM** | Dallas, USA | 2017 | Mar 2027 |
| IDEMIA France SAS | **SAS-SM** | St-Denis, Paris, France | **2026** | **Aug 2028** |
| IDEMIA America Corp. | **SAS-SM** | Ashburn, USA | 2025 | Mar 2028 |
| IDEMIA Technologies Romania S.R.L. | **SAS-SM** | Sema Park, Bucharest | 2025 | Apr 2027 |
| Thales DIS France SAS | SAS-UP | Pont-Audemer, France | 2001 | Apr 2027 |
| Thales DIS USA, Inc. | SAS-UP | Montgomeryville, USA | 2006 | Jun 2027 |
| Thales DIS Sp. z o.o. | SAS-UP | Tczew, Poland | 2019 | Jun 2027 |
| Thales DIS India Pvt Ltd | SAS-UP | Noida, India | 2014 | Jan 2027 |
| Thales DIS Mexico S.A. de C.V. | SAS-UP | Cuernavaca, Mexico | 2012 | Aug 2027 |
| Thales DIS (Shanghai) Co. | SAS-UP | Shanghai, China | 2014 | Jun 2028 |
| Thales DIS Deutschland GmbH | SAS-UP | Ditzingen, Germany | 2022 | Jun 2028 |
| Thales DIS Brasil | SAS-UP | Pinhais, Paraná | **2026** | Sep 2028 |
| IDEMIA France SAS | SAS-UP | Vitré, France | 2024 | Feb 2028 |
| IDEMIA Germany GmbH | SAS-UP | Flintbek, Germany | 2006 | Sep 2027 (**UICC only**) |
| IDEMIA (Shenzhen) Technologies | SAS-UP | Shenzhen, China | 2006 | Aug 2027 |
| IDEMIA SYSCOM India Pvt Ltd | SAS-UP | Noida, India | 2008 | Jan 2027 |
| IDEMIA Colombia SAS | SAS-UP | Yumbo, Colombia | 2023 | May 2028 (**UICC only**) |

Source: GSMA SAS Accredited Sites page [1]. Reading of the table that matters commercially:

- **Both of Thales's SM-provider sites are inside a re-accreditation cycle within ~3 months of
  as_of** (La Ciotat ends **Jan 2027**, Dallas ends Mar 2027). That is not a red flag — it is normal
  5-year windows landing together — but a 2027 programme awarding provisioning to Thales should ask for
  the renewed certificate as a contractual deliverable rather than assume it.
- **IDEMIA's SM estate is freshly accredited** (St-Denis newly listed with a 2026 start running to Aug
  2028, Ashburn 2025→Mar 2028), which matches Counterpoint's separate observation that IDEMIA showed up
  in the 2026 ranking for "**early traction in live IoT SGP.32-based deployments**" [2].
- **Thales's manufacturing footprint is deeper than IDEMIA's on SAS-UP** (8 sites vs 6, and IDEMIA's
  Flintbek and Yumbo sites are UICC-only, i.e. **not** eUICC-accredited). Only Thales's Pinhais plant
  was added in 2026. Note the register still carries legacy corporate names (e.g. "Gemalto Southern
  Africa"), so site counts are evidence about plants, not about brand history.
- **The eIM scope of these five SAS-SM sites could not be read**: the register renders scope as images
  (same limitation recorded in D53, open questions). So "accredited for SM-DP+" is provable from the
  row; "accredited for eIM" is not, per site. Ask for the SAS-SM certificate itself.

**IDEMIA corporate versioning — dated chain, all four steps verifiable on idemia.com** [5]:

| Date | Event |
|---|---|
| 2024-02-02 | "**IDEMIA Reorganizes to Accelerate Growth and Customer-Centricity**" — the group splits into **IDEMIA Secure Transactions** (Payment / Connectivity / Cybersecurity) and **IDEMIA Public Security** (Trusted access / Justice & Public Safety / Travel / Identity–North America) |
| 2024-09-19 | "IN Groupe and IDEMIA Group enter into **exclusive negotiations** for the acquisition of IDEMIA Smart Identity" |
| 2025-06-03 | "IDEMIA strengthens its governance to support the Group's transformation" |
| **2025-07-01** | "**IDEMIA completes the sale of IDEMIA Smart Identity to IN Groupe**" (same completion date carried independently on ingroupe.com [6]) |

The consequence for an automotive buyer is precise: the **third** IDEMIA division that disappeared in
the 2025 sale was the identity-documents/cards unit, and the automotive SIM/eUICC plus provisioning
assets sit in the retained **IST** unit — which is why every 2026 automotive release is branded
"IDEMIA Secure Transactions", including the Hyundai one [3]. IDEMIA's own boilerplate now describes
"**two market-leading divisions**" [3]. IST's leadership is reported as co-CEO **Philippe Oliva** from
May 2025 alongside Executive President Jean-François Cirelli (idemia.com governance/news; **single-source**, not independently confirmed).

**Thales corporate versioning — the brief's premise does not hold.** The post-2024 divestiture the
lane brief expected for Thales's automotive identity unit **could not be substantiated**. What is
verifiable:

- Thales **bought** the identity business rather than selling it: the **€4.8bn Gemalto acquisition was
  completed and the entity renamed "Thales Digital Identity and Security"** in reporting dated
  2019-04-02 [12b][12c]. The register rows in §2 still show the acquired legal entities.
- Thales's *identity* divestitures are pre-2024 and small: **identity management business to Imprimerie
  Nationale Group, announced 2017-03-24**, a business that "generated sales of 50 million euros in 2016"
  and was consolidated under **Defence & Security** [12a]; and a **General Purpose / trusted IT products**
  disposal to Entrust Datacard announced 2019-02-22 [12d]. Neither touches the eUICC/SM-DP+ estate.
- Thales's dated 2026 M&A is elsewhere and unrelated to automotive identity: **Exail (2026-07-06)** and
  **Lumibird (2026-11-27)**, per D53's companion regulatory/market reads.
- What *has* changed post-2024 is Thales's **reporting segmentation, not its ownership**: the identity
  business is now reported inside a "**Cyber & Digital**" segment — Thales's standard boilerplate now
  describes the group as serving "Defence, Aerospace, and **Cyber & Digital**" [9]. This is the single
  most consequential fact for market intelligence here: **the automotive eSIM line no longer has a
  named reporting unit at all**, so the question "how big is Thales's automotive provisioning business"
  is unanswerable by construction (§7, §12).

## 3. Interfaces a developer touches

The interface surface is asymmetric, and that asymmetry is itself the finding: **the standards-side
interfaces are public (D53 §3) and the vendor-side interfaces are not.**

- **GSMA-normalised surface (public):** SM-DP+ ↔ eIM/SM-SP and IPA ↔ SM-DP+/eIM messaging over HTTPS
  (SGSME-style transport), with the device-side alternatives **IPAd** (application processor or modem
  firmware) or **IPAe** (inside the eUICC, reached over **BIP / SIM Toolkit**). An integrator's real
  contact point with either vendor is *the same GSMA interface* — the vendors differ in who operates it
  and under what contract, not in the wire protocol. Details and version gaps are in D53 §1–§4 [17].
- **IDEMIA (public names, private specs):** **Connectivity Manager** (Azure-hosted car connectivity
  management, "Managing car connectivity with cloud-based services"), plus product surfaces
  "**eSIM for vehicle telematics**" ("remote subscription activation") and "**eSIM for in-car
  infotainment systems**" ("onboard Wi-Fi and digital services") [15]. The release's own functional
  description of what an OEM integrates is unusual in being explicit: the automaker gains "the ability to
  **dynamically switch mobile operators in vehicles** whenever it needs" and "eliminate the need for
  **region specific SIM variants**" [3]. Request the Connectivity Manager API reference during RFI —
  it is not published.
- **Thales (no public interface documentation reachable).** The one architectural statement available
  is from the Cubic release: "This partnership introduces Thales's **eSIM management platform – compliant
  with the GSMA SGP.32 standard** – to Cubic's existing multi-network" connectivity offering [7]. Treat
  the interface list as **contract-supplied**.
- **What neither vendor exposes: any public REST surface.** The census wording — "remote provisioning
  APIs to OEM back ends (**vendor-specific**)" and "not public REST" — was re-checked against everything
  read here and still holds [4]. Any evaluation that requires a sandbox before contract is a
  negotiation, not a download.

## 4. Standards and conformance

Keeping the three words apart, because the marketing collapses them:

| Claim | Status | Evidence |
|---|---|---|
| Thales eSIM management platform "compliant with the GSMA SGP.32 standard" | **conformant — vendor claim**, no certificate reference published | Thales/Cubic release 2025-02-27 [7] |
| Thales DIS France **TESS v6.1** eSA certified (Consumer and IoT PP, SGP.25 v2.1) | **certified** — GSMA certificate reference, evaluator named | GSMA-CB-TS-25RSP00177-01-r1, SGS Brightsight, issued 2026-06-26 [8 via D53 §5] |
| Thales DIS France **MSM IOT 9.3.1** (v2.1/v3.1) | **certified** | GSMA-CB-TS-24-RSP00157-02 / -158-02, Applus+, 2026-05-04 [D53 §5] |
| Thales DIS France **Connected eSE 5.3.4** (Embedded UICC for Consumer Devices PP v1.0) | **certified** | GSMA-CB-TS-24RSP00117-03, Serma Safety & Security, 2026-10-28 [D53 §5] |
| IDEMIA **DAKOTA IoT v1.1 on ST33** (Consumer and IoT PP, SGP.25 v2.1) | **certified** | GSMA-CB-IA-25-RSP00119-01, Serma Safety & Security, **2026-12-17** [D53 §5] |
| IDEMIA **DAKOTA IoT v1.1 Phase 3 on SCE900U** | **certified** | GSMA-CB-IA-25-RSP00088-02, SGS Brightsight, 2026-01-09 [D53 §5] |
| Thales DIS / IDEMIA **SM-DP+ service operation** | **accredited** (SAS-SM site rows, §2) — this is a *process* accreditation, not a product certificate | GSMA SAS register [1] |
| "GSMA-certified technologies" (IDEMIA Hyundai release) | **conformant-by-reference**; the release names no certificate | 2026-02-24 [3] |
| IDEMIA "post-quantum" / "quantum-ready" | **marketed capability, not a conformance claim in this product line** — IDEMIA's public post-quantum material is HSMs, cryptographic libraries and consulting under *Cybersecurity*; there is no GSMA SGP.14 post-quantum requirement in the active spec list (D53 §2, §4) | idemia.com nav, read 2026-12-26 [15] |

**Compatible** claims: the Cubic³ pairing is exactly a *compatibility/integration* claim (one vendor's
platform embedded in another's multi-network stack) and should not be read as evidence of a network or
OEM acceptance [7]. Note the structural point: **both vendors supply both the certified chip and the
accredited platform**, which is what makes the certification evidence in this row unusually strong and
the commercial terms unusually opaque.

## 5. Certification and safety posture

- **Assessor / certificate / date for every layer is public** — that is the good news and it is why this
  sub-layer grades better than most of the lane. eSA (component) certificates name the **evaluator**
  (SGS Brightsight, Serma Safety & Security, Applus+) and carry a GSMA-CB reference and issue date
  (§4 table; full register discussion in D53 §5). SAS-SM (service) accreditation names the **audited
  site** and a validity window [1]. GSMA SGP.24 V3.1 requires the SAS certificate reference inside
  compliance declarations, which is the lever an OEM should pull in due diligence (D53 §4).
- **No functional safety claim exists, and none should be asked for.** These are back-office and secure
  element products; ASIL/SIL vocabulary does not apply. The safety-adjacent surface is indirect: the
  provisioning path is in scope of the OEM's **UN R155 cyber security management system** as part of the
  connected-vehicle attack surface, and eUICC OS update capability is being pulled by the **EU CRA**
  (both treated in D53 §5/§10 and in the regulatory dossiers — cross-reference, not duplicated here).
- **What the certification does not cover:** the *operational* custody arrangements — HSM key
  protection, separation of duties, and the cloud regions actually running production — are inside the
  SAS-SM audit report, which is **not public**. The register lists cloud regions as accredited *targets*
  (AWS/Google/Azure/Oracle rows in D53 §5) but not per-vendor production mapping. The custody question
  is therefore only answerable by contract language (§7, §9).

## 6. Hardware and OS reach

- **Thales**: broadest SAS-UP plant estate (8 sites, §2) covering China and both Americas, i.e. a genuine
  regional-supply-chain answer for a global vehicle programme; plus **iSIM** certifications (D53 §6 —
  SGP.18 "Integrated eUICC based on PP-0117" path, and Thales holds entries against it).
- **IDEMIA**: six SAS-UP sites, **two of them UICC-only** (Flintbek, Yumbo), so the eUICC-capable plant
  set is effectively four (Shenzhen, Vitré, Noida, and—via ST33/SCE900U certifications—the OS work). Its
  certified OS lines are **DAKOTA IoT on ST33** and **Phase 3 on SCE900U** [D53 §5], i.e. two different
  controller families, which is useful leverage in a SoC transition.
- **The binding constraint is form factor, not vendor**: MFF2 soldering fixes the trust anchor for the
  vehicle life; D53 §9.2 states the consequence (Kigen leads publicly on "eSIM OS secure updates" because
  the alternative is a frozen capability).
- **Hosted-platform reach**: IDEMIA's automotive management plane is declared Azure-hosted [3]; Thales's
  production regions are not publicly mapped to its SAS-SM sites (open question, §12).

## 7. Licensing and commercial terms

**Everything that matters here is NDA-gated, and the absence is structural rather than accidental.**

- **No published price exists** for Thales or IDEMIA automotive provisioning. Not for per-profile
  transactions, not for eIM/SM-DP+ platform subscription, not for the per-unit eUICC. The only price
  list found anywhere in this lane is the **assessor's** — TrustCB's eSA fee schedule (EUR 27,500–58,000
  initial, EUR 19,000–23,000 re-certification, excluding GSMA administration and lab fees) documented in
  D53 §7 [D53]. That asymmetry is itself the market-intelligence result: **the certification layer prices
  in public; the provisioning layer does not.**
- **No product datasheet or interface spec** is downloadable (§3), which means no evaluation-before-buy
  path exists for the platform layer.
- **Typical commercial shape, to be verified per RFI, not asserted:** per-unit eUICC cost at award;
  per-profile or per-transaction platform fee; annual management-fee uplift; multi-year take-or-pay
  tied to plant/regional allocation; and — the clause that decides the exit cost — the **data and key
  hand-back obligation** at contract end.
- **What IS disclosed, and it is worth reading as the disclosure it is:**
  - IDEMIA (private, audited figures published for investors): "**€2.8BN+ in revenue in 2024**",
    "**12500** employees", "**3000** R&D engineers", "**€1B** invested in R&D over 5 years",
    ">1,500 active patent families"; customers claimed as "**1900** financial institutions and FinTechs",
    "**500** mobile operators", "**4 of the top 10** car makers", "⅔ of US States" for driving licences,
    NPS **+40** (investors page, dateModified **2025-11-25**) [4]. **No automotive-connectivity revenue
    line is broken out**; "4 of the top 10 car makers" is a self-reported customer-count, not a volume or
    revenue statement.
  - IDEMIA credit posture: **Fitch revised IDEMIA Group S.A.S.'s outlook to Negative while affirming the
    'B' Long-Term IDR, 2025-11-10** [16]. For a 15-year vehicle programme, a B-rated/negative-outlook
    supplier is a continuity term to price, alongside the fact that IDEMIA has now demonstrated
    willingness to sell a whole division (§2).
  - Thales (public, but the unit no longer exists as a reporting object): Group 2025 sales **€22.1bn**
    (results release **2026-03-03**); the segment containing the identity/eSIM business — "**Cyber &
    Digital**" — posted **adjusted EBIT €526m, 13.7% of sales, "a decline in 2025, both in value and
    margin"**, i.e. segment revenue ≈ €3.8bn (arithmetic derived from the two disclosed figures,
    *not* a disclosed number) [8]; **H1 2026 sales €1,797m, −2.8% reported (+0.4% at constant scope and
    FX)** with adjusted EBIT **€195m**, down [9]; **Q1 2026 €859m, +2.0% organic** [10];
    **9M 2026 €2,742m, +0.2% at constant scope** [11]. Independent trade read of the same segmentation:
    H1 2025 Cyber & Digital "was down 3.7 percent to 1.86 billion euros" and contains "Thales' digital ID
    and biometrics business" [12].

**Monetisation verdict for the theme.** The wave-1 falsification (feature marketplaces <1% of OEM
revenue; real value in provisioning security) survives contact with this evidence, and gets sharper:
the two companies the market treats as the automotive-eSIM incumbents publish **no revenue for the
activity at all**, and the disclosed proxy — Thales Cyber & Digital — is **flat to declining** on
reported terms through 2026 [8][9][11]. Meanwhile the analyst evidence for the layer is transaction- and
certification-based, not revenue-based: "around **1.4x** growth in transaction volumes" across consumer
and IoT in 2025, "largely driven by the rapid expansion of **travel eSIM** services" — a *consumer
mobile* driver, not an automotive one [2]. The money being made in eSIM right now is not being made in
the car; what the car buys is the **certified, accredited, hard-to-replicate trust machinery** — which is
exactly where D53 located the value and where Thales's ~twenty parallel eSA entries per year (D53 §7)
constitute a barrier rather than a feature.

## 8. Adoption evidence — graded by sourcing quality

| # | Claim | Grade (sourcing) | Date | Source |
|---|---|---|---|---|
| 1 | IDEMIA IST supplies **Hyundai Motor Group** (Hyundai, **Kia**, **Genesis**) with eSIM + Connectivity Manager; "HMG producing **several million vehicles annually**", "set to equip **millions of connected cars each year**"; "**Deployment has begun in 2025 starting in the Middle East**", worldwide out-of-the-box connectivity, Azure-hosted | **B+ — vendor press release, indexed under "customer successes / Asia-Pacific" (i.e. customer-visible framing); *no Hyundai-side publication found*. Not OEM-confirmed** | **2026-02-24** (page dateModified 2026-03-09) | [3] |
| 2 | Thales embeds its "eSIM management platform – compliant with the GSMA SGP.32 standard" into **Cubic**'s multi-network offering for connected vehicles | **B — two-party vendor press release; no operator, no OEM** | **2025-02-27** (Thales release) | [7] |
| 3 | AT&T adopts Thales IoT eSIM / RSP capability | **A− — operator co-announced (trade mirror read), IoT scope, *not* automotive** | 2025-11-03 | [13] |
| 4 | Telefónica launches an eSIM solution "under the new GSMA SGP.32 standard" in collaboration with Thales | **A− (operator-led) but *IoT scope* and only the indexed snippet recovered — treat as unconfirmed detail** | 2026-07-09 | [14] |
| 5 | Thales "reinforces its leadership in eSIM and IoT connectivity, ready for use" | **B — vendor press release** | 2025-07-08 | [D53 §8] |
| 6 | eSA certificates issued to Thales DIS France (TESS v6.1; MSM IOT; Connected eSE) and IDEMIA (DAKOTA IoT on ST33, on SCE900U) | **A — certificate reference + evaluator + issue date in the GSMA register** | 2026-01-09 → **2026-12-17** | [1][D53 §5] |
| 7 | SAS-SM accreditation of Thales (La Ciotat, Dallas) and IDEMIA (St-Denis, Ashburn, Bucharest) sites | **A — independent register row with dates** | read 2026-12-26 | [1] |
| 8 | Counterpoint CORE 2026: Thales/G+D/IDEMIA Pacesetters "for the **sixth consecutive year**"; "Valid advanced to the Pacesetters quadrant"; "**Thales secured the highest overall placement**"; "**G+D … narrowly leading in live deployments and transaction volumes**"; "**IDEMIA stood out for its early traction in live IoT SGP.32-based deployments**" | **B — third-party analyst, but ranking-based (capability + execution), *not* audited revenue** | **2026-02-26** | [2] |
| 9 | IDEMIA "wins Best eSIM Solution at MVNO Nation Global Awards 2026" | **D — award, self-published news item; zero engineering content** | 2026-12-23 | [3b] |
| 10 | "Every automotive customer working with IDEMIA is now **testing** SGP.32" | **B — trade press quoting an IDEMIA executive; the operative word is *testing*** | 2025-04-14 | [D53 §8] |
| 11 | **Negative finding:** no OEM has publicly announced a *production* vehicle shipping SGP.32 v1.3 provisioning, and no vendor discloses automotive eSIM revenue | negative, across [1][2][7][8][9] | as of 2026-12-26 | — |
| 12 | **Negative finding:** no post-2024 divestiture of Thales's automotive identity/eSIM unit could be substantiated | negative | as of 2026-12-26 | [8][9][12a] |

Note the shape of this evidence: **the only A-grade rows are registers.** Every commercial "win" is
vendor-published, and the single strongest of them (Hyundai) is the only one that names volumes, brands
and a start date — and it still lacks an OEM-side publication. That is the honest ceiling of public
sourcing in this niche.

## 9. Lock-in mechanics

The census scores `lock_in: medium`; the evidence supports **high** (see §12).

1. **Custody of the provisioning authority is decided before the vehicle has a name.** The ISD-R key
   material and the profile-download relationship are bound to the **accredited SM-DP+/eIM operator** at
   manufacture. Both Thales and IDEMIA sell the chip *and* run the accredited platform, so the default
   award bundles both — and the register (§2) shows how few alternative accredited sites exist per
   region. This is the "provisioning authority becomes the dependency once the SIM is soldered in"
   mechanism [4], now with the site-level evidence attached.
2. **Accreditation is per site and per window.** Moving a programme between regions — or between two
   sites of the *same* vendor — is not a free configuration change; the destination must be inside a
   valid SAS-SM accreditation, and Thales's La Ciotat window ends **Jan 2027** [1]. Contract for the
   renewed certificate, and for the eIM scope explicitly.
3. **Cloud-region mapping is invisible from outside.** IDEMIA declares Azure hosting [3]; the accredited
   hyperscaler regions are listed by GSMA without per-vendor attribution (D53 §5). Residency commitments
   therefore exist only in contract, and re-platforming means re-qualifying regions.
4. **Management-plane workflow lock.** The CMP (IDEMIA Connectivity Manager / Thales equivalent) is where
   the operator-selection rules, activation journeys and OEM back-end integrations live. The stated
   benefit — "dynamically switch mobile operators in vehicles whenever it needs" [3] — is also the lock:
   those switching policies are the asset the OEM cannot lift out.
5. **The SGP.32 remedy is real but administrative.** eIM portability was designed precisely to break
   mechanism 1 (D53 §9.1). It works only if a second accredited eIM exists and interoperates with the
   incumbent SM-DP+ estate — which is *Counterpoint's* finding too: certification breadth is spreading
   ("nearly half report certified eIM capabilities") but live deployments are not yet [2]. **Portability
   is a contractual obligation to make, not an entitlement you receive.**
6. **Post-sale custody gap.** If a vehicle changes owner (or a fleet is remarketed), the provisioning
   relationship must be transferable without vendor intervention; nothing in either vendor's public
   material addresses it. Same finding as D53 §10 — it is *the* unanswered question of this layer.

## 10. Integration risk and known failure modes

- **Modem firmware vs IPAe/BIP coupling.** The census line remains the truest in the lane: the eUICC
  lifecycle must be coordinated with the update pipeline because "a modem firmware update can break
  provisioning", and this is "almost nobody documented" [4]. Confirmed again: no public document from
  either vendor read for this dossier addresses it. Treat as a named test-case requirement in the
  supplier DVP.
- **Certificate-expiry as a programme risk.** §2 shows five of thirteen relevant Thales/IDEMIA site
  windows expiring in calendar 2027. An OEM award should require advance-notice-of-lapse clauses.
- **eIM scope ambiguity.** "SAS-SM accredited" is often quoted as if it covered eIM; the register's scope
  columns are images and could not be read [1]. Assume nothing: ask for the certificate scope.
- **Corporate discontinuity risk is demonstrated, not hypothetical, for IDEMIA.** IDEMIA has, inside
  eighteen months, reorganised (2024-02-02), entered exclusive negotiations on a division (2024-09-19)
  and completed the sale of that division (2025-07-01) [5] — with a B/Negative Fitch outlook layered on
  (2025-11-10) [16] and a reported sale process around Public Security in the same period. The automotive
  assets stayed in IST, which is the retained side; the diligence point is that a 15-year provisioning
  relationship now has a documented precedent of the counterparty redrawing its own perimeter, and the
  shareholder register of IDEMIA Group could not be verified from public material (§12).
- **Thales's risk is different in kind: deprioritisation, not disappearance.** Cyber & Digital revenue is
  ~flat and margin is down in every 2026 disclosure [8][9][11], and the identity business no longer has
  a named segment. Expect slower roadmap response and cross-selling pressure from the cyber side rather
  than exit — but demand a roadmap commitment in writing.
- **Aspiration in the record set is a live hazard.** This lane contains LLM-syndicated finance content
  with invented figures (a January 2026 "Thales Deepens eSIM Role" article carries
  `canonical-srl-source=llm` metadata and no verifiable numbers) and vendor-authored award items [3b].
  Any diligence pack assembled from search alone will import these; the countermeasure is the register
  discipline used in §4/§8 (reference + evaluator + date, or it is a claim).
- **Post-quantum claims are unbacked in this product line.** Counterparty note for the census
  `standards` field: IDEMIA's verifiable post-quantum assets are HSMs, cryptographic libraries and
  consulting under the *Cybersecurity* umbrella [15]; GSMA has no post-quantum requirement in the active
  eSIM specification set (D53 §2). "Post-quantum readiness for long-life fleets" is currently a
  marketing statement, not a conformance claim.

## 11. Alternatives and the actual trade

| Alternative | Why it is credible | Where it loses |
|---|---|---|
| **G+D** | Same Pacesetter tier, and Counterpoint credits it with "**narrowly leading in live deployments and transaction volumes**" [2]; holds an in-car SGP.32 eSA certificate (D53 §8, 2025-08-19) | Same bundle structure — chip + platform custody |
| **Valid** | **New Pacesetter in 2026 on the strength of "strengthened SGP.32-focused platform capabilities"** [2] — i.e. a next-generation entrant rather than a legacy re-brand | Thinner SAS-SM site estate than Thales/IDEMIA (§2 counts) |
| **Kigen** | Software-only/iSIM challenger: Leaders quadrant in the same ranking; automotive eSA certificate 2026-09-09 and MFF2 automotive samples "from October 2026" [D53 §8] | Younger production estate; per-certificate rather than per-programme track record |
| **TCA (the alternative packaging)** | An OEM can provision through the Trusted Connectivity Alliance profile model instead of GSMA RSP (D53 §12 conflict) | No GSMA-accredited interop with the MNO SM-DP+ estate; choice is made by module vendors |
| **Hyperscaler/operator-direct** | IDEMIA already runs its CMP on Azure [3]; GSMA's register accredits cloud regions [D53 §5] — an OEM can insist the accredited instance lives in *its* chosen region | Regions are accredited, but the *operator of the trust relationship* still has to be someone |
| **Build on a licensed SM-DP+ stack** | Counterpoint: "most providers continue to deliver certified SM-DP+ stacks" — the stacks are licensable [2] | You inherit SAS-SM accreditation as an obligation, plus the ~EUR 20–58k per product revision certification economics (D53 §7) and a certification queue at one CB / five labs |

**Honest axis.** Thales and IDEMIA do not win on technology — the technology is a GSMA specification that
a dozen vendors implement. They win on **certificate throughput and multi-region accredited estate**
(§2, §4: 14 SAS-UP sites and 5 SAS-SM sites between them, several renewed in 2026). They lose on
**custody bundling and price opacity**: you cannot see the commercial terms before contract, and the
default award makes one company both your silicon supplier and your provisioning trust anchor. The
counter-move is not to switch vendors, it is to **split the two awards and contract for eIM portability
with a named second accredited eIM**, which is the one thing SGP.32 was designed to make possible.

## 12. Open questions and census conflicts

**Not determinable from public material:**

1. **Automotive eSIM provisioning revenue for either vendor.** Thales no longer has an identity reporting
   unit (the business is inside Cyber & Digital, [8][9]); IDEMIA is private and publishes group figures
   only [4]. What would be needed: an IDEMIA registration-document bond prospectus, or a Thales segment
   restatement that names identity revenue — or paid analyst data (Counterpoint's *Global eSIM
   Provisioning Landscape, 2026* is the underlying paid report; the free insight page carries only
   rankings and directional growth [2]).
2. **Design-win confirmation at OEM level.** Hyundai/Kia/Genesis is IDEMIA-published only; no OEM-side
   publication found [3]. Needed: an HMG IR/press confirmation or a type-approval/homologation trace.
3. **Which SAS-SM sites hold the eIM scope.** The register renders scope as images [1]. Needed: the
   SAS-SM certificates themselves, or GSMA publishing the table as text.
4. **Thales's production cloud regions per accredited site**, and the HSM/key-custody arrangement inside
   each. Needed: contract or audit summary; not public.
5. **IDEMIA Group's shareholder register** (the group is rated 'B' with Negative outlook by Fitch [16],
   but ownership percentages are not published on idemia.com/investors). Needed: AMF/ORFAC filing or the
   bond documentation at investors.idemia.com, which sits behind a "need an access" gate.
6. **Whether Thales will dispose of the identity estate.** Unanswerable; no dated evidence found either
   way (§2). If a future record asserts such a deal, demand the release date and the counterparty.

**Conflicts with SW-L07-047 (reported here, lane files not edited):**

| # | Census field | Census text | Finding | Recommendation |
|---|---|---|---|---|
| 1 | `version` | "Thales and Cubic3 announced next-generation automotive eSIM partnership on **2025-03-18**" | Thales's press release is dated **2025-02-27** [7]; Cubic³'s follow-up blog is **2025-10-08**. No source dated 2025-03-18 was found. D53 §8 line 277 inherited the census date and is corrected in place | Correct to **2025-02-27**; note `version` is being used for a *partnership date*, which is a schema mismatch — this belongs in `adoption` |
| 2 | `certification` | "Counterpoint's 2026 eSIM Enablement Core report names **G+D, Thales and Valid** as pacesetters (**third-party analyst, single-source**)" | Actual publication: "**Thales, G+D, IDEMIA, Valid Emerge as 'Pacesetters' in eSIM Provisioning CORE Report 2026**", Counterpoint Research, **2026-02-26** — the framework is "**Global eSIM Provisioning Competitive Ranking and Evaluation (CORE)**", the pacesetter set is **four** (IDEMIA omitted in the census) and the record's `/cn/` URL does not match the `/en/` page now read [2] | Retitle, add **IDEMIA**, change URL to the `/en/` path, and **remove the `single-source` tag** (page read directly) |
| 3 | `certification` / `standards` | "GSMA eSA/SAS accreditations at platform level"; "post-quantum readiness marketed for long-life vehicle fleets" | First half is now supported with named certificate references and site windows (§2, §4) — upgrade. Second half is **not** evidenced for the automotive eSIM product line and conflicts with D53's finding that PQC is outside the active GSMA specification set | Keep PQC as an explicit *marketing* claim with the Cybersecurity-portfolio caveat (§10), or move it to `notes` |
| 4 | `adoption` | "Counterpoint: eSIM hardware shipments grew **32 percent** in 2025 versus 2024"; "Fortune Business Insights: OEM segment holds the largest automotive eSIM share in 2025" | Neither is in the 2026-02-26 provisioning insight, which instead reports **~1.4x transaction growth** driven by *travel* eSIM [2]. The 32% figure belongs to a different (hardware-shipments) Counterpoint study that was **not re-verified here**; the market-size vendor cited is a commercial report-mill source | Label the 32% figure "hardware shipments, separate study, not re-verified"; demote or drop the Fortune Business Insights row (the census `notes` already instruct "labelled estimated upstream") |
| 5 | `lock_in` | "medium + the provisioning authority becomes the dependency once the SIM is soldered in" | The prose is right; the score is low. Register evidence shows **five SAS-SM sites** cover Thales+IDEMIA's global SM operation, eIM-scope is unreadable, and site windows lapse on a 5-year clock (§2, §9) | Raise to **high**; D53 also scores the surrounding architecture `high` |
| 6 | `owner_org` | "Thales (DIS) and IDEMIA — both entities owned by another lane" | Accurate as a lane-boundary statement, but stale as an entity statement: the automotive unit is **IDEMIA Secure Transactions** (since 2024-02-02) and Thales's DIS business is now reported inside **Cyber & Digital** (§2) | Rename in the entity records owned by the vendor lane; flag cross-lane |
| 7 | `integration_risk` | "medium + eUICC lifecycle must be coordinated with the update pipeline (a modem firmware update can break provisioning), which almost nobody documents" | **Confirmed and strengthened** — re-checked across every vendor page read here; still no public documentation (§10) | Keep; consider promoting the wording into the lane-level summary, it is the most actionable line in the record |
| 8 | *gap* | record does not mention **Hyundai Motor Group / IDEMIA (2026-02-24)**, nor the **2025-07-01 IDEMIA Smart Identity sale to IN Groupe** | These are, respectively, the strongest automotive adoption datapoint found and the corporate event the brief asked about (§2, §8) | Add both, with dates |

Also recorded for the wave-2 reconciliation note in D53 §12: the register cross-check that neither
Truphone/Obscuri nor Hologram appears in the GSMA SAS-SM accredited-sites table still holds — the five
rows listed in §2 are complete for Thales and IDEMIA, and the page's SAS-SM provider table is short
enough that a newcomer's absence is meaningful [1].

## Sources

1. GSMA Services — **SAS Accredited Sites** (SAS-UP production sites table; SAS-SM service-provider sites table with first-accredited / valid-until columns; SAS-SM cloud regions). https://www.gsmaservices.com/assurance-services/security-accreditation-scheme-sas/sas-accredited-sites/ — **read 2026-12-26**.
2. Counterpoint Research — *Thales, G+D, IDEMIA, Valid Emerge as 'Pacesetters' in eSIM Provisioning CORE Report 2026* (Global eSIM Provisioning Competitive Ranking and Evaluation "CORE" 2026; quotes attributable to Senior Analyst Varun Gupta and Research Director Mohit Agrawal). https://counterpointresearch.com/en/insights/thales-gd-idemia-valid-emerge-as-pacesetters-in-esim-provisioning-core-report-2026 — **published 2026-02-26**, full text read 2026-12-26 (page blocks some fetch routes; text retrieved directly).
3. IDEMIA — press release, *IDEMIA Secure Transactions and Hyundai Motor Group Partner to Deploy Advanced Global Automotive Connectivity Solution*. https://www.idemia.com/press-release/idemia-secure-transactions-and-hyundai-motor-group-partner-deploy-advanced-global-automotive-connectivity-solution-2026-02-24 — schema.org `datePublished` **2026-02-24T08:39:46Z**, `dateModified` 2026-03-09; "Posted on 02.24.26". **Read 2026-12-26.**
3b. IDEMIA — news item, *IDEMIA Secure Transactions wins Best eSIM Solution at MVNO Nation Global Awards 2026*, https://www.idemia.com/news/idemia-secure-transactions-wins-best-esim-solution-mvno-nation-global-awards-2026-2026-12-23 — **2026-12-23** (self-published; used only as an aspiration example).
4. IDEMIA — *Investors – Our market, performance and governance*. https://www.idemia.com/investors — `datePublished` 2022-03-28, **`dateModified` 2025-11-25**; **read 2026-12-26**.
5. IDEMIA — dated news/press-release items listed on [4] and at /media-center: *IDEMIA Reorganizes to Accelerate Growth and Customer-Centricity* **2024-02-02**; *IN Groupe and IDEMIA Group enter into exclusive negotiations for the acquisition of IDEMIA Smart Identity* **2024-09-19**; *IDEMIA strengthens its governance to support the Group's transformation* **2025-06-03**; *IDEMIA completes the sale of IDEMIA Smart Identity to IN Groupe* **2025-07-01** (https://www.idemia.com/news/idemia-completes-sale-idemia-smart-identity-groupe-2025-07-01).
6. IN Groupe — completion announcement for the IDEMIA Smart Identity transaction, dated **2025-07-01** (read 2026-12-26; independent confirmation of the IDEMIA date).
7. Thales Group — press release, *Thales partners with Cubic to launch next-generation eSIM solutions for connected vehicles* ("This partnership introduces Thales's eSIM management platform – compliant with the GSMA SGP.32 standard – to Cubic's existing multi-network…"), https://www.thalesgroup.com/en/news-centre/press-releases/thales-partners-cubic-launch-next-generation-esim-solutions-connected — **2025-02-27**. *Site Incapsula-gated to this toolchain; text recovered from the search index; treat quotations as press-release grade and single-source.*
8. Thales Group — *Thales reports its 2025 full-year results*, https://www.thalesgroup.com/en/news-centre/press-releases/thales-reports-its-2025-full-year-results (PDF: …/2026-03/Thales_reports_its_2025_full_-_year_results_-_press_release_-_3_March_2026_0.pdf) — **2026-03-03**. Group sales €22.1bn; Cyber & Digital adjusted EBIT €526m / 13.7% of sales, "a decline in 2025, both in value and margin". Figures via indexed press-release text; PDF not machine-readable here.
9. Thales Group — *Thales reports its 2026 half-year results* — **2026-07-23** ("At €1,797 million, sales in the Cyber & Digital segment were down (2.8)% compared with the first half of 2025 (+0.4% at constant scope and exchange rates)"). Related: Thales **2026 Half-Yearly Financial report**, AMF/OPENDATA filing FCECO082685_20260723.pdf (adjusted EBIT Cyber & Digital €195m; "Identity and Biometrics activities"), https://echanges.dila.gouv.fr/OPENDATA/AMF/ECO/2026/07/FCECO082685_20260723.pdf — **2026-07-23**.
10. Thales Group — *Thales reports its order intake and sales for the first quarter 2026* — **2026-04-21** (Cyber & Digital €859m, +2.0% organic).
11. Thales Group — *Thales reports its order intake and sales as of September 30, 2026* — **2026-10-22** (Cyber & Digital €2,742m, +0.2% at constant scope and exchange rates).
12. biometricupdate.com — *Thales identity and biometrics sales finally return to post-pandemic normal*, https://www.biometricupdate.com/202508/thales-identity-and-biometrics-sales-finally-return-to-post-pandemic-normal — **2025-08-01** (confirms the identity business sits inside the "Cyber & Digital" segment; H1 2025 −3.7% to €1.86bn). Trade press.
12a. Thales Group — *Thales to sell identity management business to Imprimerie Nationale Group* — **2017-03-24** (business "generated sales of 50 million euros in 2016"; consolidated in Defence & Security). The only Thales *identity* divestiture located.
12b. Thales Group / ComputerWeekly — *Thales completes acquisition of Gemalto* (€4.8bn) — **2019-04-02**, https://www.computerweekly.com/news/252460813/Thales-completes-acquisition-of-Gemalto.
12c. biometricupdate.com — *Gemalto now known as Thales Digital Identity and Security with acquisition completed* — **2019-04-02**.
12d. Entrust — *Thales signs a definitive agreement to sell its General Purpose … products business to Entrust Datacard* — **2019-02-22** (pre-2024 identity-adjacent disposal).
13. iot-now.com — *AT&T … Thales IoT eSIM* operator co-announcement — **2025-11-03** (secondary mirror; **single-source**; IoT scope, not automotive).
14. Thales Group via search index — *Telefónica and Thales simplify IoT connectivity in global …* ("launching an eSIM solution under the new GSMA SGP.32 standard") — **2026-07-09** (snippet only; page Incapsula-gated; **single-source**).
15. IDEMIA — product/nav surfaces read 2026-12-26: `/car-connectivity-management`, `/esim-vehicle-telematics`, `/esim-car-infotainment-systems`, `/unlock-full-potential-esim-technology`, `/connected-car-solutions`, `/future-ready-connectivity-software-defined-vehicles`, and under Cybersecurity `/hardware-security-module-hsm`, `/quantum-ready-cryptographic-libraries`, `/post-quantum-security-consulting`.
16. Fitch Ratings — *Fitch Revises IDEMIA's Outlook to Negative; Affirms 'B' IDR* (IDEMIA Group S.A.S.), https://www.fitchratings.com/research/corporate-finance/fitch-revises-idemia-outlook-to-negative-affirms-b-idr-10-11-2025 — **2025-11-10**. Page body is a JS shell; headline, entity and date from the index — **single-source**.
17. **Cross-references (do not duplicate):** D53 — GSMA SGP.32 dossier (specification versions and status, SGP.21/02 vs SGP.31/32 architecture, eSA certificate register incl. the Thales/IDEMIA rows quoted in §4/§6, TrustCB price list, SAS auditor/lab market, TCA coexistence, PQC absence); SW-L07-047 and SW-L07-008 as recorded in L07, both carried in `registers/corrections.json`; adjudications.md (wave-1 monetisation falsification, IDEMIA lane correction).

## Machine-readable summary
```yaml
id: D54
record: SW-L07-047
artifact: "Thales DIS and IDEMIA Secure Transactions automotive eSIM / remote-provisioning portfolios (eUICC + SM-DP+/SM-SP/eIM + connectivity management)"
owner: "Thales Group (reported in Cyber & Digital segment) and IDEMIA Secure Transactions (IDEMIA Group)"
buildable: conditional
evidence_grade: B
cert_refs_found:
  - "GSMA-CB-TS-25RSP00177-01-r1 / SGS Brightsight / issued 2026-06-26 / Thales DIS France TESS v6.1 (SGP.25 v2.1)"
  - "GSMA-CB-TS-24-RSP00157-02 / Applus+ / issued 2026-05-04 / Thales DIS France MSM IOT 9.3.1"
  - "GSMA-CB-TS-24RSP00117-03 / Serma Safety & Security / issued 2026-10-28 / Thales DIS France Connected eSE 5.3.4"
  - "GSMA-CB-IA-25-RSP00119-01 / Serma Safety & Security / issued 2026-12-17 / IDEMIA DAKOTA IoT v1.1 on ST33 (SGP.25 v2.1)"
  - "GSMA-CB-IA-25-RSP00088-02 / SGS Brightsight / issued 2026-01-09 / IDEMIA DAKOTA IoT v1.1 Phase 3 on SCE900U"
  - "GSMA SAS-SM accredited sites: Thales DIS France La Ciotat 2022-Jan2027; Thales DIS USA Dallas 2017-Mar2027; IDEMIA France St-Denis 2026-Aug2028; IDEMIA America Ashburn 2025-Mar2028; IDEMIA Technologies Romania Bucharest 2025-Apr2027"
  - "GSMA SAS-UP: 8 Thales DIS plants and 6 IDEMIA plants (2 of the IDEMIA sites UICC-only), read 2026-12-26"
licence_model: "commercial, NDA-gated; no published price for per-unit eUICC, per-profile transaction or SM-DP+/eIM platform service; evaluation access contract-only; only published price in this lane is the eSA assessor's (TrustCB, EUR 27,500-58,000 initial / 19,000-23,000 re-cert)"
adoption_grade: in-production
lock_in: high
open_questions:
  - "automotive eSIM provisioning revenue for either vendor - not disclosed by any route"
  - "OEM-side confirmation of the IDEMIA / Hyundai Motor Group programme (2026-02-24)"
  - "which SAS-SM sites hold the eIM scope (register renders scope columns as images)"
  - "Thales production cloud regions per accredited site and HSM key-custody arrangements"
  - "IDEMIA Group shareholder register (investors.idemia.com is access-gated)"
  - "whether Thales disposes of the identity estate - no dated evidence either way as of 2026-12-26"
```
