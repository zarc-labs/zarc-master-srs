# CCC Digital Key release 3.0 — Car Connectivity Consortium

**Layer** L10 · **Census record** SW-L10-013 · **As of** 2026-12-26 · **Confidence** *high — the licence
artefact was read in text form, the commercial schedule is published, and adoption is checked against
CCC's own dated certificate showcase*

---

## 1. What it actually is

CCC Digital Key Release 3.0 is a **specification plus a certification scheme for a vehicle-access
credential that lives in a secure element inside the phone**. It is not a stack you buy, not a
service you consume, and — decisively for this lane — not a revenue line anyone discloses. Three
separable things are being procured when an OEM "adopts Digital Key 3.0":

1. **The specification.** Published as *Digital Key Release 3.0* on **13 July 2021**; the artefacts
   CCC currently distributes are titled **"Digital Key V3.1.6 & V4.1.0 Specification"** and are
   downloadable only after submitting a form on the CCC site [1][2]. CCC states the Digital Key
   specification "is available for free for review and educational purposes" while "much of our
   member-developed material is available only to members" [3]. Free-to-review, member-gated to
   implement in detail.
2. **The certification programme.** A member-only scheme run through **Authorized Test
   Laboratories (ATLs)**; passing yields a certificate, the right to display the *CCC Digital Key™*
   mark, and a listing in the public Certified Products Showcase [4][3].
3. **Membership itself.** Three tiers (Charter / Core / Adopter) with a **published annual fee
   schedule** [5] — rare in this whole sub-sector, and it changes the monetisation arithmetic
   relative to D53/D54 (see §7).

Functionally, Release 3.0 is Release 2.0 (NFC contactless key, May 2020) **plus** Bluetooth Low
Energy for discovery and authentication **plus** Ultra-Wideband for secure ranging, so that the key
works while the phone stays in a pocket or bag. CCC's own release text is precise about the split:
Release 3.0 "adds Bluetooth Low Energy and Ultra Wideband (UWB) wireless connectivity technologies
to enable compatible mobile devices with passive keyless access and engine start"; it "complement[s]
the Release 2.0 specification, which leverages Near Field Communication (NFC)"; it "maintains
support for NFC technology as a **mandatory back-up solution**"; and it works by "authenticating the
Digital Key between a vehicle and the mobile device over Bluetooth Low Energy and then establishing
a secure ranging session with UWB, which allows the vehicle to perform secure and accurate distance
measurement to localize the mobile device" [2].

Two boundaries matter more than the feature list, because every later section keeps running into
them:

- **The credential is a secure-element applet.** "Mobile devices create and store the Digital Keys in
  Secure Elements that provide the highest level of protection against hardware or software-based
  attacks. The UWB exchange also generates critical cryptographic parameters in the Secure Elements"
  [2]. Owner pairing, key sharing, suspension and termination are applet operations. Whoever supplies
  that applet owns the ten-year lifecycle of the key.
- **The wallet is not CCC's.** Apple, Google and Samsung decide which of their own devices may hold a
  car key, and on what terms. CCC certifies components; it does not control the front door. That is
  the phone-ecosystem dependency wave 1 flagged, and §9/§10 quantify it from Apple's own published
  device constraints.

**What the spec does not cover**, from public material: vehicle-side implementation detail (the
vehicle controller, anchor placement and OEM backend remain proprietary per OEM/Tier 1); any REST or
SDK surface an unrelated developer can call; the wallet UX; and anything resembling a commercial
price for the technology itself.

---

## 2. Version and release reality

| Artefact | Date (as established) | Quality of the date |
|---|---|---|
| Digital Key Release 2.0 (NFC, PKI, tap) | May 2020 | B — CCC release materials, corroborated by press |
| R3.0 **announced / previewed** ("planned for completion by the middle of 2021") | **2021-04-21** (CCC repost of the BusinessWire release, page states "Posted on April 21st, 2021"; JSON-LD `datePublished` 2021-04-21T15:24:14+00:00) | A — CCC page, machine-readable date [2] |
| Digital Key Release 3.0 **published** | **2021-07-13** | A/B — BusinessWire slug `20210713005019` "Car Connectivity Consortium Publishes Digital Key Release 3.0" (403 to direct fetch, dated via URL and search index), corroborated by three independent secondary hits [6] |
| Certification programme first certificates issued (BMW Group, NXP) | 2024-05 ("the first companies to certify one of their products"; showcase entries dated **2024-05-12 / 2024-05-13 / 2024-06-07**) | A — CCC register [7][4] |
| Certification extended to **BLE and UWB** end-to-end | **March 2025** ("In March 2025, CCC extended the certification program to cover Bluetooth LE and UWB") | A — CCC page [7] |
| "Throughout 2025, CCC certified **115 products**" | 2025 (statement on a page last modified 2026-03-03) | A — CCC page [7] |
| Digital Key **Release 4.0** (interoperability release) | announced ~Sept 2025 (trade press; no dated CCC announcement page located); v4 test cases public at Plugfest #15 coverage dated **2025-11-10**, cross-version v3↔v4 interop testing at Plugfest #20 **2026-10-12/16** | B/C — see conflict 2 in §12 [8][9][10] |
| Currently published spec versions | **V3.1.6 and V4.1.0** (download page title) | A — CCC site, read 2026-12-26 [1] |

The engineering-diligence consequences:

- **The census date for 3.0 is wrong by a year.** `version: "3.0 (2020) shipping"` conflates R2.0
  (2020) with R3.0 (published 2021-07-13). See §12 conflict 1. This is not pedantry: 2020 vs 2021 is
  the difference between "UWB phone silicon existed in volume" and "it did not", which drives every
  vehicle-programme decision below.
- **The specification is ~5.5 years old but its certification scheme is ~2.5 years old, and the
  BLE/UWB portion is ~1.75 years old.** Any "CCC 3.0 compliant" claim made before March 2025 is a
  self-declaration, because there was no test route for the passive-entry half of the spec. A large
  share of the installed 2021–2024 base therefore sits on **conformance by assertion**, not by
  certificate.
- **Release number is not recoverable from the certificate register.** Showcase entries expose
  product, company, category and certificate date — not the Digital Key release the product conforms
  to [4]. So the question the census asks ("who shipped 3.0") **cannot be answered from the strongest
  public evidence source**; it can only be answered per-OEM from vendor statements. Recorded as an
  open question (§12), not papered over.
- Point-release churn is real: 3.0 → **3.1.6** and 4.0 → **4.1.0** means the shipped documents are
  maintained errata-level releases, and the certification test specs are a separate family from the
  functional spec [1].

---

## 3. Interfaces a developer touches

There is no public SDK. What a developer actually meets, by side:

**Device / applet side (the only portable code in this system)**
- A **GlobalPlatform / Java Card applet** in a secure element (eSE in the phone, or an embedded
  element), implementing the Digital Key credential operations: owner pairing, key sharing,
  suspension, termination. This is the layer CCC certifies as "Digital Key Applet compliance and
  security evaluation" [4][11].
- **NFC transport** (contactless, ISO/IEC 14443-class; 18092 for the peer mode) — mandatory fallback
  per the release text [2].
- **BLE** for discovery, transport and authentication; the certified BLE parts are, e.g., NXP
  KW45/KW47 (certificate dated 2025-09-05) and Infineon CYW89829 (2026-04-14) [4].
- **UWB** for time-of-flight secure ranging on **IEEE 802.15.4z** frames with a scrambled timestamp
  sequence; certified examples: NXP Trimension **NCJ29D6** (2026-02-20), Qualcomm **FastConnect 7900**
  (2025-03-28) [4][11].
- **Wallet integration**, which is an OEM↔Apple/Google/Samsung contract and API, not a CCC interface:
  Apple's documented setup path is "Your automaker's app" or "the email or text message from your
  automaker, sent when you register" [12].

**Vehicle side**
- NFC reader in the door handle / B-pillar (tap), one or more BLE anchors, and **≥2 (practically 3–4)
  UWB anchors** distributed around the body for the localization the spec requires. Vehicle-side
  implementations remain proprietary to each OEM/Tier 1; the published certification scopes cover
  vehicle products by name but no public vehicle API exists [4][11].

**Backend / roles**
- Owner-pairing and key-lifecycle server roles. The census names these "KTS (Key Tracking System)
  roles" plus "Vehicle/Device/Reader/Infrastructure roles"; **that vocabulary is not visible in CCC's
  public pages** — the public artefacts describe applet, end-to-end BLE/UWB, and key-sharing scopes,
  and the newly added v4 test coverage is named "Server-Based Owner Device, Server-Based Fleet Device,
  Fleet Management Server, Service Provider Server" [10]. Treat "KTS" as spec-internal terminology
  (single-source: census + one analyst blog), see §12 conflict 7.

**Test and interop surface — this is the part a supplier really buys**
- **ATL** scheduling ("Select your preferred Authorized Test Laboratory. Schedule your test date")
  [11]; DEKRA opened CCC-recognized UWB/Digital Key test capability in Michigan and Virginia, announced
  2025-11-30 [13].
- **Plugfests** — member-gated interoperability events (Core/Charter only; Adopters are excluded from
  Plugfests and working groups by the published benefit matrix) [5].
- **Interoperability Device List (IDL)** candidates are curated through those events [10].

The census API line — "implementation-specific, not public REST" — remains accurate. Anyone claiming
a public Digital Key API is describing an OEM's private cloud, not CCC.

---

## 4. Standards and conformance — conformant / certified / compatible

Kept strictly apart, because this lane is dense with the third category:

| Claim type | What it looks like here | Evidence route |
|---|---|---|
| **Conformant** | Product implements the normative behaviour of Digital Key V3.1.x or V4.1.x | Self-declared; the spec is only fully readable by members, so a third party cannot audit it [1][5] |
| **Certified (CCC)** | CCC certificate, dated, holder named, mark permitted | Certified Products Showcase [4]; programme requires an ATL and a Certification Mark License Agreement [11] |
| **Certified (CC/ Common Criteria)** | The *applet silicon and OS* get evaluated against a **Digital Key application protection profile**: **EAL4 augmented with ALC_DVS.2 and AVA_VAN.5, strict conformance, composed from PP0084 (IC) + PP0099 (Java Card System)**, PP authored by Red Alert Labs, certification authority **BSI (Germany)** | Public CC certificates; **CCC certification and Common Criteria are different schemes and neither covers the vehicle** [11][14] |
| **Compatible / marketed** | OEM-branded "Digital Key Plus", "Phone as Key", wallet support pages; vendor claims of compliance | Vendor press only, e.g. Samsung's UWB chipset (2023-03-21) described as complying with CCC Digital Key **Release 3.0** [15]; Apple's own wallet constraint page [12] |

Underlying standards the spec stands on (public record):
- **IEEE 802.15.4z** — the secure-ranging mechanism R3.0 depends on [2][6].
- **ISO/IEC 14443 / 18092** — NFC tap and peer modes [16].
- **GlobalPlatform / Java Card** — secure-element applet platform; CC composition PP0099 above [14].
- **Bluetooth LE** — Core spec as transport/authentication (CCC certifies the CCC-defined usage, not
  Bluetooth qualification itself) [4].
- **Regulatory interface:** CCC issued a joint statement with respect to the **FCC UWB NPRM on
  2026-09-30**, i.e. the operational band/ power envelope is still moving under the spec [17].
- **Adjacent bodies:** CCC and FiRa run a **joint UWB MAC/PHY working group formed November 2023**
  (chaired by Apple), and CCC's own release notes that "along with Apple, CCC members include most
  vehicle manufacturers" while FiRa covers the UWB radio layer [18]. **Aliro** (CSA, 1.0) is
  building-access scope, not vehicle access — the census treats it as an alternative, which overstates
  the overlap (§11).
- **China:** a parallel national digital-key standard track (ICCE) coexists; CCC's own Plugfest #19
  was **hosted by Geely Holding Group in Ningbo, 7–10 September 2026**, and CCC's release for it quotes
  ResearchInChina: **13.3 million passenger vehicles in China had digital keys in 2025, a 58.1 %
  installation rate, with >60 % expected in 2026** [9]. CCC publishing a third party's number is not
  the same as CCC data — labelled accordingly.

**Not determinable from public material:** which release (3.x vs 4.x) any given certificate corresponds
to, and whether the IDL is publicly readable. Both would need a member login or the spec's conformance
annexes.

---

## 5. Certification and safety posture

The brief's discipline — *assessor + reference + date* — can be partly satisfied here, which is
already more than D54 could say:

- **Assessor:** CCC-recognized **Authorized Test Laboratories**. CCC names them per programme
  announcement; DEKRA (Michigan and Virginia, announced 2025-11-30) is a public example of an
  independent lab in the loop [11][13].
- **Certificate reference:** CCC does **not** publish certificate numbers. The register publishes
  **holder + product + category + certificate date** [4]. So a certificate *can* be verified to exist
  and be dated, but not cited as an identifier. Recorded as a limitation rather than invented.
- **Dates are the strong part.** Verified showcase certificate dates used in this dossier (A-grade,
  read 2026-12-26): BMW Group **2024-05-12** and **2024-06-07** batches; NXP **2024-05-13**; Qualcomm
  FastConnect 7900 **2025-03-28**; Thales Mobile Digital Key (DK Applet Security) **2025-06-25**;
  Audi Q6 e-tron **2025-07-17**; NXP KW45/KW47 **2025-09-05**; Mahindra BE 6 **2025-09-08**; Ingeek
  platform **2025-09-19**; Volvo EX90 and Polestar 3 **2025-11-11**; Audi batch **2025-11-18/21**;
  Hyundai Grandeur **2025-11-21**; Mercedes-Benz S-Class **2025-11-26**; Volvo ES90 **2025-11-26**;
  large Hyundai/Kia/Genesis vehicle batch **2025-11-28 → 2025-12-10**; ZEEKR 001 **2025-12-07**;
  Mercedes-Benz C-Class/EQE/E-Class/EQS/EQE SUV/CLE/EQS SUV/GLC **2026-01-20**; Huf phone-as-a-key
  platform **2026-06-12**; Infineon SECORA Connect SLS21 D1 applet **2026-10-24**; NXP NCJ29D6
  **2026-02-20** [4].
- **Programme scope (published):** certification currently spans roughly seven scopes including
  "Digital Key Applet compliance and security evaluation", cross-platform key sharing, and BLE and
  UWB end-to-end passive entry and start [4][11].
- **Certification is a member benefit with a published price** (see §7), and the mark is licensed
  through a separate **Certification Mark License Agreement** — i.e. the trademark licence and the IP
  licence are different instruments [11].
- **No functional-safety claim exists or should be requested.** A digital key is an ASIL-QM-class
  convenience/security function; the safety-relevant link is indirect (door unlock state, engine-start
  interlock) and belongs to the vehicle's own safety case.
- **Regulatory hooks, cross-referenced not duplicated:** under **UN R155/R156** an OEM's cyber
  management system must cover remote access paths, so a certified key stack is evidence but not a
  certificate; the **EU Cyber Resilience Act** touches the applet/backend vendors as products with
  digital elements (cross-ref the regulatory dossiers, and D54 §5 for the same argument applied to
  provisioning). Common Criteria EAL4+ / AVA_VAN.5 on the applet is the closest thing to an externally
  audited security assurance claim in this whole chain — and **it explicitly excludes the vehicle**
  [14]. That asymmetry (a heavily evaluated phone applet, an unassessed vehicle side) is the most
  interesting security fact in the lane.

---

## 6. Hardware and OS reach

**Phone side — the constraint is published by the wallet owner, not by CCC.**
Apple's own car-key page states (read 2026-12-26) [12]:
- passive entry requires **iPhone 11 or later, excluding iPhone SE 2nd/3rd generation, iPhone 16e and
  iPhone 17e**, or **Apple Watch Series 6 or later**;
- NFC tap entry works on **iPhone XS or later, iPhone SE (2nd gen), Apple Watch Series 5 or later or
  Apple Watch SE**;
- "you must be within Bluetooth range"; setup runs through the automaker's app or an automaker
  email/SMS;
- power reserve keeps the key alive "up to 5 hours" after the phone appears dead.

The exclusions are precisely the **non-UWB** models. In other words: **CCC Release 3.0's headline
feature is available only on phone SKUs that carry UWB silicon, and the phone vendor's SKU roadmap —
not the vehicle programme — decides your addressable population.** Apple's Security guide documents
the same architecture ("For vehicles using an ultra-wideband-enabled (UWB) key, a Bluetooth LE session
is established between the vehicle and the iPhone") [19].

Silicon and component reach, evidenced by dated CCC certificates [4][11]:
- **UWB:** NXP Trimension family (NCJ29D6 certified 2026-02-20; SR040/SR100/NCX series per census),
  Qualcomm FastConnect 7900 (2025-03-28). Samsung's in-house UWB chipset compliance claim 2023-03-21
  [15]. Apple U1/U2 in-device, unassessable from outside.
- **BLE:** NXP KW45/KW47 (2025-09-05), Infineon CYW89829 (2026-04-14).
- **Applet / SE:** Thales Mobile Digital Key (2025-06-25), Infineon SECORA Connect SLS21 D1
  (2026-10-24) [4] — note that **the D54 vendors are also in this lane**, and that the same secure
  element in a telematics unit may host the eSIM ISD-R *and* a key applet, which is a real
  resource-contention and supply-concentration issue (§10).
- **Access hardware / Tier 1:** Ingeek (platform, 2025-09-19), Huf phone-as-a-key (2026-06-12),
  AUMOVIO CoSmA Cloud Solutions [4].

**Vehicle side:** UWB needs multiple anchors plus a synchronized clock budget and careful placement for
localization; this is a **new BOM and a new mechanical design** — a car cannot be brought from R2.0 NFC
to R3.0 passive entry by software. That single fact explains why the certified vehicle list is
model-specific (Q6 e-tron, EX90, ES90, EV3/EV6/EV9, Grandeur, i5/i7 line-ups, S-Class) rather than
brand-wide [4][7].

**OS reach:** iOS (Apple Wallet), Android / Wear OS via Google Wallet, Samsung Wallet. Cross-platform
key sharing is a **certified scope in Release 4.0** [10][8] — its absence from 3.x is the reason mixed
Apple/Android households fragment the experience, which is a product problem that shows up in the
certification schedule, not in the spec marketing.

---

## 7. Licensing and commercial terms

This is the best-documented commercial structure of any artefact in this wave, and the only one whose
**price list is public and primary**.

**Membership fees** (CCC /membership/ page, `dateModified` 2026-04-01) [5], verbatim:

| Tier | Annual fee, non-profits and companies with revenue **< $100 M** | Annual fee, **$100 M or more** |
|---|---|---|
| Charter | **$20,000** | **$60,000** |
| Core | **$15,000** | **$45,000** |
| Adopter | **$5,000** | **$15,000** |

"Revenues include revenues of the member and all of its affiliates." [5]

Published benefit matrix (same page) [5]:

| Benefit | Charter | Core | Adopter |
|---|---|---|---|
| Board of Directors | Yes | No | No |
| Voting rights | Yes | Yes | **No** |
| Chairperson candidacy | Yes | Yes | No |
| CCC meeting attendance | Unlimited | Unlimited | Limited |
| Participate in Plugfests | Yes | Yes | **No** |
| Participate in working groups | Yes | Yes | **No** |
| Access to certification programme | Yes | Yes | Yes |
| Access to **draft** specs and guidance | Yes | Yes | **No** |
| Access to **final** specs | Yes | Yes | **Yes** |
| Use of Digital Key™ logo | Yes | Yes | Yes |
| Marketing programmes | Yes | Yes | Yes (Limited) |

The engineering meaning of that table: **for $15,000/yr a $100 M+ supplier can implement, certify and
market Digital Key — but it cannot see a draft, cannot attend a Plugfest, and cannot influence the
spec.** Anyone who needs to be early on v4.x behaviour, or who needs pre-release silicon to be tested
against upcoming test cases, must pay Core ($45k) and staff working groups. This is a deliberate,
cheap-on-purpose adoption funnel paired with an expensive-in-effectiveness influence tier.

**Certification pricing** (CCC /digital-key/ page, `dateModified` 2026-03-03) [3], verbatim:
> "Members also enjoy complimentary certifications: **Adopter Members 1 Free Certification Annually,
> $7K For Each Additional Certification. Core or charter members UNLIMITED Free Certifications**"

The certification programme page states more loosely "Certification is Free for all CCC Members (Some
restrictions apply)" [11] — the /digital-key/ page is the one that defines the restriction. Process:
join → **Certification Application + Certification Mark License Agreement** → choose an ATL → schedule
→ use the mark under Brand Usage Guidelines [11].

**IP terms — the licence artefact read directly.** `CCC-IPR-Policy-042424.pdf` (linked from
/membership/, filename denotes approval 2024-04-24, PDF `/CreationDate D:20240426133811-04`, 14 pages,
14-body Word-derived production) [20]. From the extracted text of clause 6:

- A member "shall not have the right to refuse to license under the terms of the POLICY any ESSENTIAL
  IPR contained in its CONTRIBUTION to the extent such CONTRIBUTION is incorporated in a FINAL
  SPECIFICATION"; silence during the review period is treated as agreement; members "agree effective
  upon adoption of the DRAFT SPECIFICATION by the Board as a FINAL SPECIFICATION to **grant
  irrevocable licenses on fair, reasonable and non-discriminatory (FRAND) terms and conditions** under
  such IPR to at least the following extent: **MANUFACTURE**, including the right to make or have made
  customized components and sub-systems to the licensee's own design for use in MANUFACTURE; **offer to
  sell, sell, lease, or otherwise dispose of EQUIPMENT** so MANUFACTURED; **repair, use, or operate
  EQUIPMENT**; and **use METHODS**."
- "**The above FRAND commitment may be made subject to the condition that those who seek licences agree
  to reciprocate.**" (reciprocity is expressly permitted)
- §6.2 FRAND commitments "shall be interpreted as encumbrances that bind all successors-in-interest",
  with an obligation to flow the commitment down in patent-assignment documents.
- §6.3 a commitment for one member of a PATENT FAMILY covers all existing and future ESSENTIAL IPR of
  that family "unless there is an explicit written exclusion of specified IPRs at the time the
  commitment is made".
- §6.4 if a requested commitment is not granted, the committee chair consults the Board on **suspending
  work on the affected parts of the draft**.
- §6.5 members must use the **CCC IPR Licensing Declaration forms at the Appendix**; §7.1 requires each
  published FINAL SPECIFICATION to carry IPR information.

**Crucially, the string "royalt[y]" does not occur anywhere in the extracted policy text.** The policy
is a FRAND policy, not a royalty-free policy. FRAND by construction permits royalties; the only public
monetary terms in this ecosystem are the membership and certification fees above. The census's
"adopted royalty-free FRAND" is therefore **half-verified and half-wrong** (§12 conflict 3).

**Derived monetisation arithmetic — clearly labelled as derived, not disclosed.** Taking only the
published numbers: >300 members [21] at $5k–$60k/yr puts CCC's membership income in the **low single
digit millions per year** (order of magnitude, not a disclosure); 115 certifications in 2025 [7] priced
at the adopter rate ceiling of $7,000 is **≤ $0.8 M**. So the entire direct cash flow of the standard
is roughly **one mid-tier OEM engineering programme per year**. That is the wave-1 pattern repeated:
**the standard is not where the money is.** The money is in what the certificate gates — SE applet
supply (Thales, Infineon, and the OEM's own), UWB/BLE silicon (NXP, Qualcomm), anchor hardware and
integration (Huf, Ingeek, AUMOVIO), and above all the wallet platform fee/negotiation that each OEM
cuts with Apple, Google and Samsung, none of which is disclosed anywhere. The only published *price*
in the whole provisioning-and-access sub-sector remains the GSMA eSA assessor's fee schedule
(D53 §5/D54 §7); CCC now adds a second one. Two public price lists, both for **conformity**, neither
for the technology — that is the honest summary of monetisation in this lane.

**Contractual gap:** the operative member contract,
`/wp-content/uploads/2026/02/CCC-Membership-Agreement-062426_APPROVED-6-24-26.pdf` (9 pages, produced
by Adobe PDF Library 26.1.187, filename states approval 2026-06-24), **was fetched but its text layer
is subset-font encoded and did not yield reliable machine-readable prose** in this environment. Its
existence and date are A-grade; its terms are **not determinable from the fetch route used** — a
manual read or a proper PDF text extractor is needed (recorded in §12). Fragments confirm the shape:
an agreement "between CAR CONNECTIVITY CONSORTIUM LLC and [Company] … entered as of [date]".

---

## 8. Adoption evidence — graded by sourcing quality

Grade **A** = CCC's own dated register/primary pages. **B** = vendor primary statement. **C** = press or
analyst only. **D** = third-party market sizing / aspiration.

| Claim | Grade | Date | Evidence |
|---|---|---|---|
| "Throughout 2025, CCC certified 115 products" | **A** | page modified 2026-03-03 | [7] |
| First certificates ever: BMW Group and NXP "the first companies to certify one of their products" | **A** | 2024-05 (showcase dates 2024-05-12/13, 2024-06-07) | [7][4] |
| Certification extended to BLE and UWB | **A** | March 2025 | [7] |
| 2025 newly-certified automakers: Audi, BMW, Genesis, Hyundai, Ingeek, Kia, Lotus, Lynk & Co, Mahindra, Mercedes-Benz, NIO, Polestar, smart, Volvo, XPENG, ZEEKR; newly-certified module companies: NXP, Qualcomm, Texas Instruments, Thales | **A** | 2025 | [7] |
| Hyundai/Kia/Genesis volume rollout — model-level certificates incl. Ioniq 5/5N/9, Sonata, Tucson, Palisade, Santa Fe, Grandeur; Kia EV3/EV6/EV9/Tasman/Sportage/K4/K5/Sorento/Carnival; Genesis G80/G90/GV60/GV70/GV70 EV/GV80 | **A** | 2025-11-21 → 2025-12-10 | [4] |
| Volvo EX90 / Polestar 3 / ES90; Mercedes S-Class then C-Class/EQE/E-Class/EQS/GLC; Audi Q6 e-tron; Mahindra BE 6; ZEEKR 001; NIO/XPENG/Lotus/Lynk & Co/smart | **A** | 2025-07-17 → 2026-01-20 | [4] |
| BMW Digital Key Plus **with UWB, first on BMW iX for iPhone** | **B+** | announced 2021-01-13 (BMW newsroom / BMW Group Americas) | [22] |
| Apple implements the CCC flow (BLE session then UWB ranging) and restricts passive entry to UWB-equipped iPhones/Watches | **B** | pages current at 2026-12-26; security guide indexed 2026-01-28 | [12][19] |
| Samsung UWB chipset "complies with the CCC Digital Key Release 3.0" | **B** | 2023-03-21 | [15] |
| Thales certified applet for digital key (CCC certificate) | **A** | 2025-06-25 | [4] |
| Infineon SECORA Connect SLS21 D1 applet; NXP NCJ29D6; Qualcomm FastConnect 7900; NXP KW45/47; Huf platform; Ingeek platform; AUMOVIO CoSmA cloud | **A** | 2025-03-28 → 2026-10-24 | [4] |
| Ecosystem depth: Board of Directors includes Apple, BMW, CARIAD, DENSO, Ford, General Motors, Google, Honda, Hyundai, Mercedes-Benz, NXP, Panasonic Automotive Systems, Samsung, Thales, Xiaomi; ">300 member companies" | **A** | pages read 2026-12-26 | [21][23] |
| Interop reality-check events: Plugfest #18 at DEKRA Lausitzring, June 2026, 16 organisations incl. Apple, BMW Group, Google, Hyundai, JLR, Robert Bosch; **#19 hosted by Geely (Ningbo, 2026-09-07/10); #20 hosted by Google (San Jose, 2026-10-12/16)** with Apple, BMW, DEKRA, Ellisys, Ford, Google, Motorola, Rivian, VW Group Technologies, Samsung, TTA | **A** | 2026-06-08 (Business Wire), 2026-09-08, 2026-10 | [24][9][10] |
| China installed base: 13.3 M passenger vehicles with digital keys in 2025, 58.1 % installation rate, >60 % expected 2026 | **C−** | 2026-09-08 (CCC release quoting ResearchInChina) | [9] |
| "Digital key market $2.1 bn → $11.6 bn by 2031" | **D — aspiration** | 2026-01-06 (CCC release quoting Transparency Market Research) | [25] |
| Release 4.0 technical content (tighter BLE/UWB coupling in the approach state machine, cross-platform sharing, explicit v3↔v4 compatibility, HRP still the secure default, LRP support "unconfirmed") | **C** | 2026-09-07 (needcode analysis) — corroborated on the v4 test-case list [10] | [8] |

**Negative findings (these are the useful part):**
1. **No Apple or Google product entry is visible in the public Certified Products Showcase window I
   could read** (~85 entries, sorted date-descending, back to mid-2024; pagination parameters were
   rejected as no-ops). That is **absence from the public window, not proof of non-certification** —
   both are on the Board [23] and both attend Plugfests [24][10]. A member login would settle it.
2. **Honda and GM are board members but do not appear in CCC's own 2025 newly-certified automaker
   list** [7][23]. **Toyota/Lexus appear nowhere** in the 2025 list. The census's adoption rows for
   "Honda/Acura 2024+", "GM brands 2024–2025", "Lexus/Toyota new gen" are therefore **not supported by
   the strongest public source** (§12 conflict 6). Membership ≠ certification; the census conflates
   them.
3. **CCC publishes no revenue, no unit volumes, and no per-OEM deployment counts.** The only quantity
   it publishes is certificates/year. Counted certificates are a **proxy for supplier activity, not for
   cars on the road** — which is exactly the trap wave 1 avoided on the feature-marketplace thesis, and
   the reason row D above is scored aspiration-grade.

---

## 9. Lock-in mechanics

Six mechanisms, ranked by how much they actually hurt:

1. **The wallet vendor, not the spec (severe).** The credential lives in Apple/Google/Samsung Wallet;
   the OEM cannot move it, cannot replicate the passive-entry experience without the phone vendor's
   UWB stack and SKU roadmap, and cannot migrate users on exit. Apple's published device whitelist
   (§6) is the operative constraint on the OEM's marketing claim. The census is **directionally right**
   here ("phone-ecosystem … is the real gate, not CCC spec") — but it draws the wrong consequence:
   this makes the OEM dependent on three consumer platforms, while the *standard itself* is close to
   free and non-proprietary. **Lock-in runs phone→vehicle, and it is shared by every OEM, so it is not
   a competitive moat for anybody.**
2. **The certified applet is the ten-year custody point (high).** Owner pairing, sharing, suspension
   and termination are applet operations in a secure element; a car bought in 2026 needs key lifecycle
   support into the 2040s. Changing SE OS or applet supplier means recertification plus CC-evidence
   regeneration (§4/§5) plus backend interop re-test.
3. **Certification + trademark as the gate (medium, but sticky).** The mark requires a Certification
   Mark License Agreement [11]; only members can certify [11]; recertification cost is $7k per
   additional product for adopters [3]. Individually trivial, but it means *every* variant (per model,
   per region, per radio module) is a paid/lab-scheduled event, which is how a low price becomes a real
   programme cost.
4. **UWB is a hardware architecture decision, not a feature flag (high, one-way).** Multi-anchor
   placement, clock synchronisation, and a link budget that only became workable with 4z and improves
   ~20 dB with IEEE 802.15.4ab [8][26]. A vehicle designed without anchors can never be sold as
   passive-entry capable.
5. **HRP-only default (medium, roadmap risk).** If LRP (low rate pulse) support in v4 remains
   "unconfirmed" [8], silicon selection is pinned to HRP parts, and the ecosystem's later pivot would
   strand designs — a classic BOM bet masked as a spec detail.
6. **Fleet/server-based key management (new, and the actual monetisation vector).** The v4 test cases
   added at Plugfest #20 cover **Server-Based Owner Device, Server-Based Fleet Device, Fleet Management
   Server and Service Provider Server** [10] — i.e. access as a *managed service* for rentals,
   car-sharing, dealer loaners and delivery drivers. Unlike the falsified feature-marketplace thesis
   (wave 1: <1 % of OEM revenue), this is a B2B workflow with a real paying customer and a real
   operational need. **Value in this lane accretes to whoever runs the key lifecycle server and holds
   the certificate** — the same structural conclusion as D53/D54: the money is in provisioning and
   custody, not in the storefront.

**Verdict:** `lock_in: high` for the *system* (applet + wallet + UWB BOM), **low-to-medium for CCC
itself** (the specification is FRAND-licensed with a defined grant including manufacture/sell/use/
methods, binding on successors [20], and the annual fee caps at $60k). Those two sentences must not be
merged; the census's single prose field invites exactly that error.

---

## 10. Integration risk and known failure modes

- **Relay-attack class is the reason 3.0 exists, and the residual failure mode is design culture.**
  BLE RSSI proximity is spoofable; UWB time-of-flight bounding is the countermeasure [2]. Practical
  failures come from implementations that fall back to BLE-only "proximity" for convenience — the safe
  rule is fail-closed (require an active gesture or tap when UWB is unavailable), and the vehicle side
  is where that policy lives, unassessed by either certification scheme (§5) [14].
- **Device-matrix churn.** Apple's supported-device list has already accumulated exclusions (SE 2nd/3rd
  gen, 16e, 17e) [12]; Samsung/Xiaomi add their own. Every cheap phone SKU silently invalidates the
  "your phone is your key" claim in the configurator. Support matrices need a UWB-presence check per
  SKU, per region — an ops burden no contract anticipates.
- **Certification lag → untested installed base.** R3.0 published 2021-07 but BLE/UWB certification only
  from **March 2025** [7]: 2021–2024 deployments are self-declared. Expect interop regressions in the
  field that CCC's own test suite never saw.
- **Cross-version fragmentation.** Phones on v4 wallet stacks meeting vehicles certified on 3.x. v4↔v3
  backward compatibility is claimed [8] and cross-version interop was explicitly tested at Plugfest #20
  [10] — the fact that it needed a dedicated test programme indicates the risk is live, not theoretical.
- **Secure-element contention.** The same SE/eSE may host the Digital Key applet, carrier profiles
  (ISD-R, see D53/D54) and other credentials; applet size, OTA channels and personalisation flows collide
  across two different supply chains (SE OS vendor vs wallet platform vs MNO). No public document governs
  that arbitration — it is solved privately per OEM, and it is where programmes slip.
- **Regional radio regulation.** The CCC/FCC statement of 2026-09-30 on the UWB NPRM [17] and Japan/EU
  duty-cycle-and-power differences mean a single vehicle design cannot assume one ranging profile.
  Regional SKUs and re-test cycles follow.
- **China coexistence risk.** A parallel national digital-key standard is gaining volume (58.1 % 2025
  installation rate per ResearchInChina via CCC [9]) and CCC's own interop events are being hosted by
  Chinese OEMs (Geely, #19) [9] — a market where CCC may be a participant rather than the default.
- **Key-inventory continuity at resale.** Nothing public defines who controls the "who holds a key"
  record after ownership transfer (OEM backend, wallet vendor, applet). This is a privacy, support and
  liability gap that the certification programme does not test.
- **No cost transparency on the implementation side.** CCC publishes fees for membership and
  certificates but **nothing** for ATL test time, anchor hardware, or applet licensing; combined with
  the unreadable 2026 membership agreement (§7), budgeting an implementation from public sources is
  guesswork. Label any figure "to be established by RFI".
- **Single-source hazard.** The v4 technical detail relied on here is one practitioner analysis
  (needcode, 2026-09-07) [8] corroborated only by CCC's test-case list [10]; the LRP/HRP point is
  explicitly flagged as unconfirmed by its own author. Tag: `single-source` on that claim.
- **Governance/person drift is visible in the record** (CCC president quoted in 2021 was Daniel
  Knobloch [2]; current people cited are President Alysia Johnson, Senior Director Bahar Sadeghi,
  Certification Architect Dr Jörg Brakensiek) — useful for anyone estimating how fast test specs move.

---

## 11. Alternatives and the actual trade

| Alternative | What you actually get | What you lose | Honest verdict |
|---|---|---|---|
| **NFC-only, Release 2.0 route** | Cheapest certified path; works on far more phone SKUs, incl. powered-off tap [12] | No passive entry — the feature customers notice | Real option for cost-sensitive segments; CCC certifies it |
| **FiRa / raw IEEE 802.15.4z-4ab UWB without CCC** | Full control of ranging, own key model | No wallet credential, no cross-OEM interop, no IDL, own security case | Viable only for an OEM willing to own the whole stack (Tesla-style) |
| **ICCE (China)** | National-standard compatibility and the China install base [9] | CCC's global wallet reach | Coexistence, not substitution — dual-implementation cost |
| **Aliro (CSA IoT, 1.0)** | Building/home access interoperability | **Not a vehicle-access scheme** | The census treats it as an alternative; that is a category error (§12 conflict 6) |
| **CCC "Mobile" (MCS) / server-based key without SE** | Cheaper device coverage, no applet | Weaker anti-relay/anti-cloning posture; not what wallets ship | Suitable for shared-mobility fleets, not for owner keys |
| **OEM proprietary app-only key (BLE + cloud)** | No CCC fee at all; full UX control | No passive-entry security story, no wallet, per-OEM forever maintenance | What most low-cost programmes actually ship |
| **Key fob (status quo)** | Proven, regulated, no phone dependency | Two devices, sharing friction, loss/delivery cost | Never goes away; digital key is additive, not a replacement |

**The axis on which vendors genuinely differ is not spec elegance.** It is: (a) whether the customer's
phone SKU holds a UWB-capable CCC credential in a supported wallet, (b) whether your chosen SE/applet
supplier holds both a CCC certificate and CC-evaluated evidence, and (c) how many anchors your body
design supports. Choose the wallet partners first; the standard follows. That ordering is the opposite
of how RFPs in this area are usually written, and it is why some 2021-vintage "digital key" cars still
cannot do passive entry.

---

## 12. Open questions and census conflicts

**Not determinable from public material — and what would be needed:**
1. Which Digital Key **release** each certificate corresponds to → CCC register does not expose it; the
   certificate PDF or a member login would.
2. Whether **Apple and Google hold CCC Digital Key certificates** (and how many) → the public showcase
   window is partial; member area or a full IDL export settles it.
3. **Cumulative** certified-product count since 2024 (only "115 in 2025" is published) → CCC annual
   report or press-kit stat.
4. **Terms of the 2026 Membership Agreement** → PDF fetched, text layer not machine-readable here
   (Adobe-subset fonts); needs a proper PDF text extraction or a manual read [26].
5. Whether **LRP UWB** is formally supported in 4.0 → needs the V4.1.0 conformance annexes (member).
6. **Who runs the key inventory** after resale/lease end (OEM backend vs wallet vendor), and its
   regulatory treatment → not addressed by any public CCC document; would need an OEM architecture
   disclosure.
7. Per-OEM **unit volumes** with UWB digital key → no public source; CCC gives certificates, China
   gives installation-rate percentages from a research house [9]. Neither is auditable.

**Conflicts with the census record (reported, not edited):**

| # | Census field / value | Finding | Action |
|---|---|---|---|
| 1 | `version: "3.0 (2020) shipping"` | Release 2.0 = May 2020; **Release 3.0 published 2021-07-13** (BusinessWire slug/index; CCC preview 2021-04-21) [6][2] | Correct to `3.0 (2021-07-13)`; current docs are V3.1.6 / V4.1.0 |
| 2 | `version` "Digital Key 4.0 announced ~Sep 2025" | No dated CCC announcement page located; dated public v4 evidence is Plugfest #15 test-case coverage **2025-11-10** and #20 **2026-10** [8][10][9] | Keep as *press-grade*; do not cite as CCC-dated |
| 3 | `license: "membership-gated spec; adopted royalty-free FRAND"` | **FRAND confirmed verbatim** in CCC-IPR-Policy-042424.pdf §6.1 (irrevocable; MANUFACTURE incl. make/have-made, sell/lease/dispose, repair/use/operate, use METHODS; reciprocity permitted; binds successors; patent-family scope unless written exclusion) — **"royalty-free" appears nowhere in the policy** (string absent) [20] | Drop "royalty-free"; state "FRAND, reciprocity-permitted, plus separate Certification Mark License Agreement; membership fees $5k–$60k/yr, extra certification $7k for Adopters" |
| 4 | `license` "membership-gated spec" | Nuance: final spec is available **free for review** via a form; drafts/working material are member-gated; Adopter tier gets final specs but **no drafts, no Plugfests, no working groups, no vote** [1][5] | Refine wording; add tier matrix |
| 5 | `certification: "CCC compliance test specs, ATS lab certification"` | Term is **Authorized Test Laboratory (ATL)**; certification is **members only**, free for Core/Charter, 1 free + $7k/each for Adopters; CCC certification ≠ Common Criteria (applet PP: EAL4 + ALC_DVS.2 + AVA_VAN.5, strict conformance, PP0084+PP0099, CB BSI, **vehicle side excluded**) [3][11][14] | Fix acronym; add the two-scheme distinction |
| 6 | `adoption` rows "Honda/Acura 2024+", "GM brands … 2024-2025", "Lexus/Toyota new gen"; `ecosystem` "Aliro is building-access scope" alongside alternatives | Honda, GM and Toyota/Lexus are **absent from CCC's 2025 newly-certified automaker list** (Honda and GM *are* on the Board) [7][23]; no showcase entries found in the readable window. Aliro is not a vehicle-access alternative [18] | Re-score these rows as **membership, not certification**; move Aliro to adjacent-scope |
| 7 | `apis` "KTS (Key Tracking System) roles" and "Vehicle/Device/Reader/Infrastructure roles" | Not visible in public CCC material; the public v4 scope names are Server-Based Owner Device / Server-Based Fleet Device / Fleet Management Server / Service Provider Server [10] | Tag `single-source`, attribute to spec-internal vocabulary |
| 8 | `standards` "UWB (3.0, IEEE 802.15.4z HRP UWB)" | Correct and now dated/cited; **add**: NFC is a *mandatory* fallback in 3.0 [2]; HRP remains the defined secure default and LRP support is unconfirmed [8] | Confirmed with citations |
| 9 | `lock_in: "phone-ecosystem … is the real gate, not CCC spec"` | Direction confirmed; magnitude split — **system lock-in high, CCC-level lock-in low/medium** (public FRAND grant + capped fees) [20][5] | Keep prose, add two-value scoring |
| 10 | `bsp` "NXP Trimension SR040/SR100 + NCX series; Apple U1/U2, Samsung/Broadcom" | Replaceable with **dated certified parts**: NXP NCJ29D6 (2026-02-20), NXP KW45/47 (2025-09-05), Qualcomm FastConnect 7900 (2025-03-28), Infineon CYW89829 (2026-04-14), Infineon SECORA SLS21 D1 (2026-10-24) [4] | Strengthen with register citations |
| 11 | `integration_risk: medium` | Supported. Drivers: cross-version fragmentation, device whitelist churn, untested 2021–24 base, SE contention with eSIM applets [7][12] | Confirmed |
| 12 | Census gap | The census omits the **certification economics** entirely (the only public prices in this lane) and the **fleet/server-based v4 scope** that is the actual monetisation signal [3][10] | Add rows: `licence` fees; `commercial_signal` = fleet/server-based key management |

---

## Sources

Primary (CCC) unless noted. All read **2026-12-26** except where a publication date is given.

1. Car Connectivity Consortium — *Digital Key V3.1.6 & V4.1.0 Specification Download* —
   https://carconnectivity.org/digital-key-specification-download-2/ (alias
   /digital-key-specification-v3-1-6-and-v4-1-0/); form-gated download.
2. CCC — *Car Connectivity Consortium Delivers Digital Key Release 3.0 Specification (BusinessWire)* —
   **posted 2021-04-21** (`datePublished` 2021-04-21T15:24:14+00:00) —
   https://carconnectivity.org/car-connectivity-consortium-delivers-digital-key-release-3-0-specification-businesswire/
3. CCC — */digital-key/* page — `dateModified` **2026-03-03** — certification pricing
   ("Adopter Members 1 Free Certification Annually, $7K For Each Additional Certification; Core or
   charter members UNLIMITED Free Certifications"), "available for free for review and educational
   purposes", Beaverton OR address — https://carconnectivity.org/digital-key/
4. CCC — *Certified Products Showcase* (dated certificate entries; ~85 visible, mid-2024 → 2026-01;
   pagination not exposed) — https://carconnectivity.org/certified-products-showcase/
5. CCC — */membership/* — `datePublished` 2022-11-03, `dateModified` **2026-04-01** — fee schedule and
   Charter/Core/Adopter benefit matrix — https://carconnectivity.org/membership/
6. Business Wire — *Car Connectivity Consortium Publishes Digital Key Release 3.0* — **2021-07-13** —
   https://www.businesswire.com/news/home/20210713005019/en/Car-Connectivity-Consortium-Publishes-Digital-Key-Release-3.0
   (**403 to direct fetch**; date taken from the URL slug and search index — B-grade date)
7. CCC — Digital Key certification-programme history statements ("Throughout 2025, CCC certified 115
   products"; "In 2024, BMW Group and NXP became the first companies to certify one of their products";
   "In March 2025, CCC extended the certification program to cover Bluetooth LE and UWB"; 2025
   newly-certified automaker/module lists) — on /digital-key/ pages, `dateModified` 2026-03-03 [3]
8. needcode — *CCC Digital Key 3.0 vs 4.0* — **2026-09-07** — https://needcode.io/… (C-grade, practitioner
   analysis; `single-source` for the HRP/LRP point)
9. CCC news — *Plugfest #19 hosted by Geely Holding Group, Ningbo, 2026-09-07/10* — **2026-09-08** —
   incl. ResearchInChina 13.3 M vehicles / 58.1 % installation rate 2025.
10. CCC news — *Plugfest #20 hosted by Google, San Jose, 2026-10-12/16* — participants and the v4
    server-based / fleet / cross-version test-case list.
11. CCC — *CCC Digital Key Certification* — `datePublished` 2023-05-10, `dateModified` **2026-07-24** —
    3-step process, Certification Application + **Certification Mark License Agreement**, ATL selection,
    "Certification is Free for all CCC Members (Some restrictions apply)" —
    https://carconnectivity.org/digital-key/ccc-digital-key-certification/
12. Apple — *Car key in Apple Wallet* — https://learn.wallet.apple/carkey (device whitelist: iPhone 11+
    excluding SE 2/3, 16e, 17e for passive entry; iPhone XS+/SE2 for NFC tap; Watch Series 6/5; power
    reserve up to 5 hours; setup via automaker app or automaker email/SMS). No date on page; read
    2026-12-26.
13. DEKRA / CCC — CCC-recognized test capability at DEKRA (Michigan, Virginia) — **2025-11-30**.
14. Common Criteria — CCC Digital Key application protection profile route: **EAL4 + ALC_DVS.2 +
    AVA_VAN.5, strict conformance, composed from PP0084 (IC) and PP0099 (Java Card System)**, PP author
    Red Alert Labs, certification body **BSI (Germany)**; vehicle side out of scope. (Public CC
    certificate corpus; per-product examples not individually re-verified here.)
15. Samsung Newsroom / CCC news — Samsung UWB chipset "complies with the CCC Digital Key Release 3.0" —
    **2023-03-21**.
16. ISO/IEC 14443 and ISO/IEC 18092 — NFC contact cards / near-field interface (standards bodies; cited
    as the normative base, not re-read here).
17. CCC — statement regarding the **FCC UWB NPRM** — **2026-09-30** — https://carconnectivity.org/news/
18. CCC — *Digital Car Key and Ultra Wideband Groups Team Up* — **2023-11-21** — CCC × FiRa joint UWB
    MAC/PHY working group (formed Nov 2023; chaired by Apple).
19. Apple Support — *Car key transactions* (Security Guide) — "For vehicles using an
    ultra-wideband-enabled (UWB) key, a Bluetooth LE session is established between the vehicle and the
    iPhone" — guide indexed 2026-01-28 — https://support.apple.com/guide/security/car-key-transactions-secf6c8f1fa7/web
20. CCC — **CCC IPR Policy, `CCC-IPR-Policy-042424.pdf`** (approved 2024-04-24; PDF `/CreationDate`
    `D:20240426133811-04`; 14 pages) — **read in text form**; clause 6.1–6.5 and 7.1 quoted in §7 —
    https://carconnectivity.org/wp-content/uploads/2022/11/CCC-IPR-Policy-042424.pdf
21. CCC — ">300 member companies"; three-tier membership; /membership/ and /about/ pages (read
    2026-12-26).
22. BMW Group Newsroom — *BMW announces BMW Digital Key Plus with Ultra-Wideband technology coming to the
    BMW iX* — announced **2021-01-13** —
    https://newsroom.bmwgroup.com/americas/en-ca/bmw-announces-bmw-digital-key-plus-with-ultra-wideband-technology-coming-to-the-bmw-ix/
    (page itself not re-fetched; date from index + BMW press corroboration)
23. CCC — Board of Directors list (Apple, BMW, CARIAD, DENSO, Ford, General Motors, Google, Honda,
    Hyundai, Mercedes-Benz, NXP, Panasonic Automotive Systems, Samsung, Thales, Xiaomi) —
    https://carconnectivity.org/about/
24. Business Wire — *CCC Plugfest #18* at DEKRA Lausitzring, June 2026, 16 organisations — **2026-06-08**.
25. CCC news — **2026-01-06** release quoting Transparency Market Research ("$2.1 bn … to $11.6 bn by
    2031") — **aspiration-grade, market-research figure, no methodology**.
26. CCC — **`CCC-Membership-Agreement-062426_APPROVED-6-24-26.pdf`** (9 pages, Adobe PDF Library
    26.1.187, approval date 2026-06-24 in filename) — fetched; text layer subset-font encoded, **terms
    not extracted**. Also linked from /membership/: `CCC_Third_Amended_LLC_Agreement-042424.pdf`,
    `CCC-Antitrust-Guidelines-042424.pdf` (both 2024-04-24).

---

## Machine-readable summary
```yaml
id: D55
record: SW-L10-013
artifact: "CCC Digital Key Release 3.0 (BLE + UWB secure-ranging passive entry/start; current published docs V3.1.6 and V4.1.0) and its member-only certification programme"
owner: "Car Connectivity Consortium LLC (Beaverton, OR; board incl. Apple, BMW, CARIAD, DENSO, Ford, GM, Google, Honda, Hyundai, Mercedes-Benz, NXP, Panasonic, Samsung, Thales, Xiaomi; >300 members)"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "CCC Digital Key certificates (holder + product + date; CCC publishes no certificate numbers): BMW 2024-05-12 and 2024-06-07, NXP 2024-05-13, Qualcomm FastConnect 7900 2025-03-28, Thales Mobile Digital Key 2025-06-25, Audi Q6 e-tron 2025-07-17, NXP KW45/KW47 2025-09-05, Mahindra BE 6 2025-09-08, Ingeek 2025-09-19, Volvo EX90/Polestar 3 2025-11-11, Audi batch 2025-11-18/21, Hyundai Grandeur 2025-11-21, Mercedes S-Class 2025-11-26, Volvo ES90 2025-11-26, Hyundai/Kia/Genesis batch 2025-11-28 to 2025-12-10, ZEEKR 001 2025-12-07, Mercedes batch 2026-01-20, NXP NCJ29D6 2026-02-20, Huf 2026-06-12, Infineon SECORA SLS21 D1 2026-10-24"
  - "programme milestones: first certificates 2024-05; BLE and UWB certification added March 2025; 115 products certified throughout 2025"
  - "separate from CCC: applet Common Criteria PP route EAL4 + ALC_DVS.2 + AVA_VAN.5, strict conformance, PP0084 + PP0099, CB BSI Germany, vehicle side excluded"
licence_model: "member-gated spec (final spec free to review via form; drafts member-only); CCC IPR Policy 042424 clause 6.1 = irrevocable FRAND licences covering MANUFACTURE, sell/lease/dispose, repair/use/operate, use METHODS, reciprocity permitted, binding on successors-in-interest; NO royalty-free commitment in the policy text; membership US$20k/15k/5k (<US$100M revenue) or US$60k/45k/15k (>=US$100M) per year for Charter/Core/Adopter; certification free for Core/Charter, 1 free + US$7,000 each additional for Adopter; separate Certification Mark License Agreement; 2026 Membership Agreement PDF exists but text layer not machine-readable here"
adoption_grade: in-production
lock_in: high
open_questions:
  - which Digital Key release each published certificate corresponds to (register does not expose it)
  - whether Apple and Google hold CCC Digital Key certificates (public showcase window is partial)
  - cumulative certified-product count since 2024 (only 115 in 2025 published) and any per-OEM unit volumes
  - operative terms of CCC-Membership-Agreement-062426_APPROVED-6-24-26.pdf (unreadable text layer)
  - whether IEEE 802.15.4z LRP is formally supported in Digital Key 4.0 (HRP is the confirmed secure default)
  - who controls the key inventory record at vehicle resale or lease end (OEM backend vs wallet platform)
```
