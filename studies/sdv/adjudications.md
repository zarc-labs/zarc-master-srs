# Consolidation ledger

Orchestrator's running adjudication record. One dated section per lane as it lands, plus
corrections I verified myself. Nothing here is inferred from a lane's summary alone — the
register files on disk are the arbiter, and load-bearing claims get an independent check.

---

## L01 — OEM in-house software programs & vehicle OS · LANDED 2026-12-26 ~19:12 local

**Register:** lane extract L01 (`registers/build-stats.json`), 84 lines (entity 42 · software 33 · person 9)
**Maturity split (entities):** shipping 14 · ramping 16 · announced 5 · internal 5 · discontinued 2
**Dedupe instructions taken from the lane's own notes, to apply at merge:**

| action | target | reason |
|---|---|---|
| drop | `L01.jsonl` line 24 | malformed (missing comma in `programs`); superseded by appended `L01-042` |
| drop | `SW-L01-017` | self-declared null placeholder from an accidental append |
| retire | `L01-036` | superseded by `L01-039` (corrected Apple sources) |
| retire | `L01-007`, `SW-L01-007` | superseded by `SW-L01-024` (verified) |
| fix | `SW-L01-028` | one article id possibly mistyped (829124 vs 829174) — re-source |

**Cross-lane name collisions to adjudicate:** Daimler Truck, Volvo Group, TRATON, PACCAR all
appear in L01 and L16; AUMOVIO in L03/L07/L10; ETAS in L03/L11. L01 is canonical for the OEM
corporate records; L16 keeps the truck-specific software artifacts only.

### Independent verification of L01's corrections

Verified by me, not inherited:

1. **Tesla Dojo cancelled Aug 2025 — CONFIRMED, but the claim is now STALE and I am correcting
   the correction.** Musk confirmed the Dojo shutdown on 2025-08-11; on **2026-01-19** he
   announced **work resumed on Dojo 3**, explicitly conditioned on the AI5 chip design being
   in good shape. Dojo 3 is a different design from the original: ~512 AI5/AI6 devices densely
   packaged rather than the bespoke D1/D2 training chip. AI5 samples expected later in 2026,
   high-volume production mid-2027.
   → L01's `SW-L01-…`/`L01-003` records must be restated as *halted Aug 2025, Dojo 3 restart
   announced Jan 2026*, not "cancelled".
   Sources: [Yahoo Finance / Reuters relay, 2025-08-11](https://finance.yahoo.com/news/elon-musk-confirms-shutdown-tesla-145026821.html),
   [Yahoo Finance, "Tesla resumes Dojo 3 after solving AI5", 2026-01-21](https://finance.yahoo.com/news/pause-power-tesla-resumes-dojo-150053463.html),
   [EE World, 2026-01-21](https://en.eeworld.com.cn/news/qcdz/eic716797.html),
   [36kr, 2026-01-20](https://m.36kr.com/p/3648833889509251)

2. **VW reassigned CARIAD to coordinator of the Rivian and XPeng architectures — CONFIRMED.**
   Electrive, 2025-10-06. CARIAD retained for legacy platform maintenance.
   → [Electrive](https://www.electrive.com/2025-10-06/vw-reassigns-cariad-as-coordinator-of-rivian-and-xpeng-software/)
   Two further states L01 did not capture, now in the ledger: VW Group China unveiled
   **"VEGA"**, described as its fully in-house local technology stack, at its first Tech Day on
   **2026-10-28** ([VW Group China](https://volkswagengroupchina.com.cn/en/news/55f9c807-f977-42ff-ae18-39587c8561e9)),
   and Reuters reported **2026-10-26** that VW is considering Chinese-derived software for
   Europe ([Reuters](https://www.reuters.com/business/autos-transportation/volksvagen-considers-using-chinese-software-europe-report-says-2026-10-26/)).
   → hand to L02 as a cross-reference.

3. **Rivian–JLR software deal is NOT real — L01's negative finding stands.** Three targeted
   searches failed; JLR's public software partners are NVIDIA and Elektrobit. Recorded as a
   falsified premise, not as an "unverified opportunity".

4. **BMW "IDACE" is not a vehicle OS — accepted as unproven and excluded.** My own search
   returned only iDrive / Neue Klasse / Operating System X material and no IDACE software
   program. Treated as a wrong seed, not a finding.

### New fact L01 surfaced that changes other lanes' picture

**Coretura AB is real and has picked its foundational software layer.** Daimler Truck and
Volvo Group launched the 50/50 commercial-vehicle SDV OS joint venture **Coretura** on
**2025-06-16/17** ([Daimler Truck](https://www.daimlertruck.com/en/newsroom/pressrelease/daimler-truck-and-volvo-group-launch-coretura-a-joint-venture-to-unlock-the-digital-future-of-commercial-vehicles-53102649),
[Volvo Group](https://www.volvogroup.com/en/news-and-media/news/2025/jun/volvo-group-and-daimler-truck-launch-coretura---a-joint-venture-to-unlock-the-digital-future-of-commercial-vehicles.html)),
and on **2026-09-21** Vector announced Coretura selected **Alloy Kore** as the vehicle-OS
foundation ([Vector](https://www.vector.com/en/company/press/press-releases/coretura-selects-alloy-kore-to-advance-a-unique-software-defined-vehicle-platform-for-its-commercial-vehicle-customers/)).
→ **`Alloy Kore` is a lane blind spot.** It is a Vector productized vehicle-OS/data layer that
belongs in L05 (middleware) and L11 (toolchain) registers. Both lanes were not seeded with it.
Ensure it lands at merge; if neither lane produced it, add it from the dossier wave.

### L01 lane-quality notes
- Lane reported stopping record-adding at "turn ~35" to protect narrative budget; it used 90
  tool calls in 13.5 min. The notes file is complete with all five required sections — good.
- 9 records self-marked `confidence: low`, 1 lacking sources. Acceptable; both flagged in QC.
- Its synthesis makes a four-tier split of OEM in-house capability that I intend to keep as the
  spine of MASTER §1, because it is falsifiable per record rather than rhetorical.

---

## L08 — Automotive cybersecurity and functional-safety assurance · LANDED 2026-12-26 ~19:24 local

**Register:** lane extract L08 (`registers/build-stats.json`), 66 lines, all valid JSON (entity 46 · software 17 · person 3)
**Maturity split (entities):** shipping 37 · ramping 5 · research 2 · announced 1 · internal 1
**Schema drift to normalise at merge:** `research` is not in the SHARED.md maturity vocabulary —
map to `internal` or `announced` per record, do not let a non-enumerated value into the register.
**Tool budget:** 112 tool calls in 15.8 min — one call past the instructed stop point, yet the
notes file carries all five required sections. Lane discipline held.

### Corrections I verified as true

| claim | verdict | evidence |
|---|---|---|
| Karamba Security is **not** Bosch-backed; Bosch's embedded-security arm is ESCRYPT via ETAS | **CONFIRMED** — my seed was wrong | [ETAS acquires ESCRYPT](https://www.etas.com/en/about-etas/press-room/press-releases/etas-acquires-system-house-escrypt/); Karamba's capital is VC (Paladin-led $12M Series B 2017, WTI $10M — [Paladin](https://www.paladincapgroup.com/karambaseriesb/), [Karamba press](https://karambasecurity.com/press)) |
| LDRA → **TASKING**, not Aptean | **CONFIRMED**, date pinned | [TASKING/LDRA joint release, 2025-02-12](https://ldra.com/press/tasking-acquires-ldra/): TASKING acquired 100% of LDRA. Aptean was the *prior* owner, which is why the common narrative says Aptean |
| medini and SCADE are **Synopsys** products post-Ansys | **CONFIRMED**, date pinned | [Synopsys IR, completion 2025-07-17](https://investor.synopsys.com/news/news-details/2025/Synopsys-Completes-Acquisition-of-Ansys/default.aspx); [SEC 8-K](https://www.sec.gov/Archives/edgar/data/883241/000114036125026139/ef20051970_8k.htm); announced 2024-01-16 |
| ISO/PAS 8800 already published, Dec 2024 | **CONFIRMED** | [UL](https://www.ul.com/sis/blog/safety-related-systems-road-vehicles-artificial-intelligence-are-addressed-isopas-88002024): ISO/PAS 8800:2024 *Road vehicles — Safety and artificial intelligence*, released Dec 2024; [TÜV](https://tuv.com/de-en/cybersecurity/our-services/data-protection-and-it-compliance/iso-pas-8800) agrees; [SGS](https://www.sgs.com/en-at/news/2025/04/safeguards-04625-introducing-iso-pas-8800-functional-safety-for-ai-in-road-vehicles) |
| Isograph now a Peak Avenue company | **PLAUSIBLE, medium confidence only** | [Peak Avenue / Mantua](https://mantua.group/peakavenue-software/quality-management-systems-qms/) and practitioner LinkedIn bios ("Isograph, Inc. a Peak Avenue company"). No corporate press release reached. Record as *reported*, not fact |

**Refinement the lane did not have:** ESCRYPT was acquired by ETAS in **August 2012** and then
**fully integrated into ETAS in 2022** ([Home of Bosch](https://www.homeofbosch.com/en/projects/cybersecurity-made/)).
Two dates, not one — matters for anyone tracing why the branding still appears separately.

### One lane correction I am OVERRIDING

L08 listed **IDEMIA** among seeds "dropped as wrong/unverifiable". That negative is **false** —
IDEMIA is an active, material SDV supplier: [eSIM for software-defined vehicles](https://www.idemia.com/future-ready-connectivity-software-defined-vehicles),
[connected-car connectivity and digital-key access](https://www.idemia.com/connected-car-solutions),
and on **2026-02-24** IDEMIA Secure Transactions announced a global eSIM connectivity-management
deal with **Hyundai Motor Group** covering Hyundai, Kia and Genesis
([release](https://www.idemia.com/press-release/idemia-secure-transactions-and-hyundai-motor-group-partner-deploy-advanced-global-automotive-connectivity-solution-2026-02-24)).
A lane's failed search is a measurement failure, not absence. **Action at merge:** add an IDEMIA
entity record (canonical: L07 connectivity/trust-services; cross-referenced from L08 and L10),
and note the HMG win for L18 (Korea).

Its other dropped seeds (Divergent, Arx, Humens, Codify, U-Cert, Trustify, OxygenTF3) are
accepted as *not found in the automotive-security sense intended* — recorded as my seed errors,
not as evidence those names do not exist in other industries.

### Value of this lane's evidence posture
Anchoring the ISO/SAE 21434 cost-and-schedule question on **peer-reviewed studies** rather than
consultancy decks is the right call and should be quoted in MASTER: [Chalmers gap analysis](https://research.chalmers.se/en/publication/540328)
and [Mälardalen implementation challenges](https://www.diva-portal.org/smash/record.jsf?pid=diva2:1979973).
Its finding that AI-safety assurance evidence today comes from **assessors** (TÜV SÜD certifying
Mobileye L4, TÜV Rheinland PAS 8800 services) rather than mature tooling is a genuine
cross-cutting result — it belongs in MASTER §2, because the same pattern limits L09, L11 and L12.

---

## L17 — Monetisation, licensing, business models · LANDED 2026-12-26 ~19:30 local

**Register:** lane extract L17 (`registers/build-stats.json`), 47 lines, all valid (entity 44 · software 2 · person 1)
**Ids L17-004/005 deliberately unused** — not a gap.
**Merge action required by the lane:** `L17-008` still reads "Waymo One Club, $30/mo"; the verified
artifact is **Waymo Premier, $29.99/mo, launched 2026-06-11**. Apply the overwrite.

Every load-bearing figure here was checked by me, because this is the lane most likely to carry a
fabricated number.

| claim | verdict |
|---|---|
| NY adds **GBL 198-d**, Hochul signed **2026-11-23**, banning subscription fees for permanently installed features | **CONFIRMED** — bill [S.9348A/A.10411A](https://www.nysenate.gov/legislation/bills/2025/S9348/amendment/A), [Governor's release](https://www.governor.ny.gov/news/money-your-pockets-governor-hochul-signs-bill-restricting-exploitative-vehicle-subscription). The $250-per-point-of-sale penalty and the ADAS carve-out come only from secondary analysis ([lawcommentary](https://www.lawcommentary.com/articles/new-york-bans-car-subscription-fees-built-in-features)) — **pull the statute text before quoting the penalty amount** |
| QNX royalty backlog **>$1.2B** | **CONFIRMED by primary source** — [QNX release 2026-10-20](https://qnx.software/en/press-release/2026/blackberry-qnx-royalty-backlog-exceeds-1-2-billion), up more than $250M in two quarters on SDP 8.0 design wins; [Automotive News 2026-12-18](https://www.autonews.com/manufacturing/suppliers/anc-blackberry-qnx-growth-china-1218/): $1.2B at FY Q2 end (+26% in six months), QNX revenue +35%, >275M vehicles, BlackBerry FY27 outlook raised to $635–643M |
| **Eclipse Connected Services Platform** as a software artifact | **CONFIRMED REAL** — [project page](https://projects.eclipse.org/projects/automotive.ecsp), proposal approved 2024-05-29, [Harman contributed the platform](https://eclipsesdv.org/news/harman-becomes-one-of-the-first-to-open-source-complete-connected-services-platform-with-eclipse-foundation/) 2025-05-12. Absent from all my seeds — a genuine lane find that also belongs in the L05 and L12 registers |
| Avanci 5G Vehicle **$32/vehicle** | **CONFIRMED** — [$32 base, $29 early licensee](https://www.avanci.com/vehicle/5gvehicle/), launched Aug 2023. The lane's second figure ($20) is the *4G* program price (raised from $15) — **label which program**; they are routinely conflated |
| Massachusetts vehicle-data Question 1 was **2020-11-03**, not 2024 | **YEAR CORRECTED, PERCENTAGE MUST BE RE-PINNED.** [Official MA Secretary of State](https://www.sec.state.ma.us/divisions/elections/research-and-statistics/balmresults-open.htm): **adopted**, yes 2,599,182 = **71%**, no 867,674 = 24%. The "~75%" is the AP election-night call, not the certified result |
| EU SEP proposal withdrawn **2025-10-06** | **PARTIALLY RIGHT — needs both dates.** Commission announced withdrawal [2025-02-21](https://intellectual-property-helpdesk.ec.europa.eu/news-events/news/european-commission-withdraws-proposals-standard-essential-patents-regulation-2025-02-21_en); [formal withdrawal October 2025](https://www.europarl.europa.eu/legislative-train/spotlight-JD22/file-patent-licensing-package-1); Parliament then took the Commission to the EU Court of Justice, approving the action in Nov 2025. **The litigation, not the withdrawal, is the live fact** |
| "No Western OEM reports software revenue" | Accepted, and it is the study's sharpest market finding: auditable SDV software revenue is roughly Tesla's deferred-revenue recognition plus QNX at ~$320M annualised plus a ~$0.55B data-monetisation market — **against $20–25B per-OEM ambitions published in 2021 that no OEM has ever reported against.** Quote it with that contrast intact |

**Not yet verified:** the AlixPartners figure ("94% of Western OEMs monetise under half of
features"), which I have not traced to a primary release, and Samsung Checkout inside CARIAD's
store. Neither enters MASTER section 2 without a source pull.

---

## L09 — ADAS/AD software, simulation, HIL/SIL, validation · LANDED 2026-12-26 ~19:32 local

**Register:** lane extract L09 (`registers/build-stats.json`), 90 lines, all valid, every record with at least one URL
(entity 50 · software 39 · person 1; maturity shipping 34 / ramping 12 / announced 2 / discontinued 2)
**Confidence:** high 10 · medium 51 · **low 29.** Keep the low tail; do not let it be silently
upgraded at merge.

### It falsified MY premise, correctly

I seeded "dSPACE insolvency proceedings — get the actual current state". **No such proceeding
exists.** dSPACE's own [2025-04-29 release](https://www.dspace.com/en/pub/home/news/dspace_pressroom/press/dspace-generation-change.cfm)
describes the Hanselmann owner family arranging a **generation change** and reorganising into a
**global group structure**. The lane's reframing is the better finding: the threat to the HIL
installed base is **architectural, not financial**. Recorded as a falsified seed of mine.

### Ownership claims verified

| claim | verdict |
|---|---|
| **TTTech Auto to NXP**, completed 2025-06-17 | **CONFIRMED** — [NXP](https://investors.nxp.com/news-releases/news-release-details/nxp-completes-acquisition-tttech-auto-accelerate-transformation/), [TTTech](https://www.tttech.com/tttech-divests-strategic-stake-to-nxp-reinvests-in-core-business) (definitive agreement 2025-01-07, including TTTech's 35.8% stake). Its middleware surfaces as **TrustMotion** — hand to L05 |
| **Foretellix was not acquired; it bought Metamoto** | **CONFIRMED on both halves**, but **pin the date**: the Metamoto acquisition was [2020-10-07/08](https://www.foretellix.com/foretellix-acquires-metamoto-to-accelerate-development-of-its-simulator-agnostic-scalable-verification-validation-solution/), not recent. No acquisition of Foretellix found |
| **LABCAR HiL IP from ETAS/Bosch to China's Vehinfo** | **CONFIRMED with a scope caveat the lane missed.** [21jingji 2024-01-04](https://www.21jingji.com/article/20240104/herald/419318e8d5e9639857fe84590767a4a3.html): in late 2022 Shanghai firm 蔚赫信息 (Vehinfo, founded 2016) acquired the ETAS/Bosch HiL brand and technology; [first LABCAR HiL delivery 2023-12-18](http://www.news.cn/info/20231218/e6490bb405ce4fac9343a065b065b703/c.html); [ASAM member](https://www.asam.net/members/detail/shanghai-vehinfo-technologies/). **Yet ETAS still distributes DESK-LABCAR v3.8.0** ([downloads](https://www.etas.com/en/downloads/software-downloads-overview/desk-labcar-v3-8-0/)) — so this is a *partial, China-localised* transfer, not an ETAS exit from HiL. Write it that way |
| ASAM ships **two parallel scenario standards** (OpenSCENARIO XML 1.4.0 and DSL 2.2.0, OpenDRIVE 1.9.0), whose own pages concede results differ across simulators, with OpenX in maintenance mode | Accepted — primary ASAM sources. **MASTER section 2 finding:** the scenario-exchange layer that validation evidence rests on is fragmented by its own maintainer's admission |

Also notable: Bosch is on **NVIDIA Thor and Horizon** at the same time; Qualcomm-Wayve on Snapdragon
Ride (2026-03-10); and NHTSA's standing-general-order crash counts (411 vs 194 year on year) carry
**no exposure denominator** — a measurement gap that belongs in MASTER section 4.

---

## L10 — Cockpit, HMI, connectivity, maps · LANDED 2026-12-26 ~19:34 local

**Register:** lane extract L10 (`registers/build-stats.json`), 64 lines (entity 37 · software 27 · person 0)
**Confidence:** high 24 · medium 34 · low 6.

### It falsified four of my seeds

- **Aliro is not a car-key standard.** My brief speculated it was; it is building-access/IoT
  connectivity. Correct negative — the digital-key record set is CCC plus ICCE only.
- **Cerence was not taken private** — still Nasdaq:CRNC, ~$312M FY26. My seed invited a false M&A
  record. **Pin that figure to a dated filing before quoting.**
- **WayRay** is bankrupt (2023), not merely sold or defunct.
- **"Bosch CGR"** could not be confirmed as seeded, and **"AUTOSAR audio"/"Ethernetaudio"** are not
  real artifacts. Both were my inventions; dropped.

It also found and fixed an error **in its own file** (Panasonic versus the DENSO TEN lineage, where
Fujitsu Ten is the actual ancestor) — the right behaviour. Two promotions worth making: **CarUX
completed its merger with Pioneer's car-infotainment business 2025-12-01**, and **Autotalks was
acquired by Qualcomm** (not Astera, as I guessed), alongside LG Innotek as a real V2X module vendor
with a Wi-Fi 7 design win at SOP 2027.

---

## L16 — Non-passenger SDV · LANDED 2026-12-26 ~19:35 local

**Register:** lane extract L16 (`registers/build-stats.json`), 54 lines (entity 44 · software 10 · person 0)
**Maturity:** shipping 17 · ramping 16 · announced 9 · internal 2.
**Confidence:** high 10 / medium 22 / **low 22**, with the low tail honestly attributed to China CV,
Japan CV, bus and two-wheeler, and mine-retrofit coverage.

**Unique deliverable:** the only lane producing non-passenger protocol artifacts — SAE J1939
including J1939-22, ISOBUS plus AEF, FMS, **ISO 17757** (off-highway machinery data interface),
ISO 23725:2024, Modular DISPATCH, agrirouter, Komatsu FrontRunner, Cat MineStar Command. This
materially widens the study past passenger-car assumptions.

Its main correction reframes a narrative I seeded: **truck autonomy did not collapse, it changed
business model.** Dead: TuSimple, Embark, Starsky, Locomation, Waymo Via. Running driverless:
Kodiak (driverless since Dec 2024; [driverless I-45, 2026-12-14](https://www.axios.com/2026-12-14/kodiak-driverless-long-haul-trucking-texas);
[first commercial DTL supply deal, 2026-10-28](https://techcrunch.com/2026-10-28/kodiak-lands-first-commercial-deal-to-supply-driverless-trucks-for-public-highways/)),
Aurora reported fully allocated with ~200 driverless trucks (2026-09-23), and a Volvo/Aurora
Oklahoma City route in final driverless validation (2026-05). "Sell a self-driving truck" became
"sell software or miles per truck". **Cross-corroborated against L09's independent sources —
accepted, except the Aurora "exit 2026" phrasing, which needs its primary source pulled before
entering MASTER section 2.** It also falsified my "SC20" seed: no such truck or SAE artifact exists.

---

## L14 — People, academia, research institutions · LANDED 2026-12-26 ~19:38 local

**Register:** lane extract L14 (`registers/build-stats.json`), 102 lines, 0 parse errors, 0 duplicate ids
(81 `person` · 21 `entity` · 0 `software`)
**Confidence:** high 42 · medium 57 · low 3. **20 of 81 person records are single-sourced**, each
flagged `single-source:` in its own notes — exactly the disclosure this lane needed, given it is
the highest hallucination-risk lane in the campaign.
**Declared store defects to fix at merge:** `P-L14-024` duplicates `P-L14-006`; `P-L14-032` carries
`"layer":"LL14"` (typo); ids 075-090 unused.

This is the lane where a wrong answer is an accusation about a real person, so I verified its
headline role claims individually. **All four confirmed:**

| claim | verdict |
|---|---|
| My seed **"Peter Fichtinger, AUTOSAR GmbH" does not exist** | **CONFIRMED as a bad seed of mine.** AUTOSAR's 2026 chairperson team is [Thomas Rüping of Bosch as Chairperson, Ralf Schneider of Mercedes-Benz AG as Deputy, Christian Nickl as Project Leader Team spokesperson](https://www.autosar.org/news-events/detail/autosar-appoints-new-chairperson-team-2026), effective [2026-01-26](https://www.autosar.org/fileadmin/user_upload/Documents/Annoucements/2025_01_26_AUTOSAR-PR_Chairperson_Handover.pdf). Joachim Langenwalter moderates as spokesperson for the Open Conference. The lane correctly created no record for my name |
| **Markus Schäfer off the Mercedes board from 2025-12-01** | **CONFIRMED** — [Mercedes-Benz Group release](https://group.mercedes-benz.com/company/corporate-governance/board-of-management/bom-changes-dec-2025.html): Jörg Burzer takes the Chief Technology Officer portfolio succeeding Schäfer, who leaves after 30+ years on contract expiry; Michael Schiebe takes production/quality/supply chain |
| **James Kuffner now Symbotic CTO** | **CONFIRMED** — [Symbotic](https://www.symbotic.com/news/symbotic-names-dr-james-kuffner-as-chief-technology-officer/) effective 2025-01-01; he gave up the Woven CEO role in Oct 2023 ([Wikipedia](https://en.wikipedia.org/wiki/James_J._Kuffner_Jr.)), which independently corroborates L01's correction |
| **Amnon Shashua announced step-down as Mobileye CEO, 2026-07-23** | **CONFIRMED** — [Mobileye](https://www.mobileye.com/news/mobileye-announces-planned-leadership-transition/), [SEC exhibit](https://www.sec.gov/Archives/edgar/data/1910139/000110465926086061/tm2621099d1_ex99-1.htm), [Reuters](https://www.reuters.com/world/asia-pacific/mobileye-founder-shashua-plans-step-down-ceo-2026-07-23/). **Wording matters:** he steps down *upon appointment of a successor*, stays as director and is offered chairman. Record as *announced transition*, not *departed* |

It also corrected my other seeds: Kate Stewart is not the framing I gave for LF automotive/AGL,
"Kumar?" resolves to **Raj Rajkumar (CMU)** and not Waymo leadership, Koopman is emeritus, and
Milan Curic remains at Stellantis. Its six dossier candidates are governance-shaped rather than
celebrity-shaped — Eclipse S-CORE, Toyota software succession, consumer-tech talent imports and
exits, the China institutional stack, safety evidence, and autonomy founders pivoting to licensing.
---

## L13 — Services, engineering partners, consultancies, analysts · LANDED 2026-12-26 ~19:33 local

**Register:** lane extract L13 (`registers/build-stats.json`), 84 lines, **0 parse errors, 0 unsourced records**
(76 `entity` · 4 `software` · 4 `person`)
**Confidence:** high 15 · medium 61 · low 8 — a deliberately medium-heavy distribution, because
almost everything in this lane rests on a vendor's own release or a paywalled study. That is the
right instinct for a lane whose product is other people's claims.

**Its own arithmetic reconciles.** I recounted from the parsed rows rather than trusting the prose:
ids L13-001…L13-081 minted minus the declared gap L13-041…045 = 76 entity records, which matches
its stated kind split (services 32 + analyst 22 + consultancy 10 + media 7 + community 4 +
vendor 1 = 76) and the merge tool's count. A lane whose numbers agree with its own file is worth
more than a lane whose numbers look plausible.

I verified its load-bearing corporate claims individually, because this is the lane every other
lane will cite for "who owns the source of that number".

| claim | verdict |
|---|---|
| **Capgemini never acquired Expleo** | **CONFIRMED false seed of mine.** Expleo is independent; an S&P 'B-' rating on Expleo Group SAS (~€1.3bn revenue, €63M adjusted EBITDA 2025) is incompatible with being Capgemini-owned. Capgemini's automotive scale is the 2015 Altran deal |
| **"AKKA → MMT → acquirer"** | **CONFIRMED false seed.** AKKA + Modis = **Akkodis**, an Adecco Group brand. No "MMT" exists |
| **Ricardo "spun off consulting"** | **CONFIRMED backwards.** WSP bought all of Ricardo plc, £281m, completed 2025-10-09 |
| **Strategy Analytics' buyer** | **CONFIRMED** TechInsights (2022) — so post-2022 automotive citations of "Strategy Analytics" belong to a PE-backed teardown house |
| **Canalys vs Omdia** | **CONFIRMED same house.** Any lane citing both as two sources is double-counting |
| **"Luxoft still DXC"** (was the one open item) | **CONFIRMED by primary source.** [luxoft.com/about](https://www.luxoft.com/about), fetched 2026-12-26T18:32Z, is titled "About Luxoft, **a DXC Technology Company**", carries the "DXC Luxoft" logo and "© DXC Luxoft" footer, and states 17,000+ employees, 61 offices, 28–29 countries. **My doubt was wrong and I retract it.** Caveat kept: I measured the live site's branding, not DXC's corporate filings, and I did not resolve whether DXC's 2024–25 IT-services divestiture to CGI was ever intended to include Luxoft. As published, the lane's claim stands |
| **QNX still BlackBerry** | **CONFIRMED** — and note this lane *corrected itself in place* after an interim draft asserted a divestiture. That is the behaviour I want on the record |

**One claim I verified that the lane handed to another lane rather than recording.** L13 explicitly
declined to mint the **Renesas–Aras** deal because "Aras is not an L13 entity" and pushed it to L11.
Handing a fact to a neighbour instead of recording it is the correct ownership rule, but it is also
how facts get lost between lanes, so I checked it: **CONFIRMED.** [Renesas newsroom, dated
2026-12-18](https://www.renesas.com/en/about/newsroom/regarding-acquisition-aras-corporation) —
all-cash US$2.25bn for Aras via its indirect holding company, [seller GI
Partners](https://www.eenewseurope.com/en/renesas-aras-acquisition-plm/) (~US$20M advisory fees,
≈US$2.27bn total), completion expected **first half of 2027**, subject to regulatory approval.
**I had a competing hypothesis that this was the lane confusing Aras with Renesas' 2024 Altium
buy (AU$9.1bn, closed 2024-08-01). That hypothesis is false: they are two separate acquisitions.**
The real finding is therefore stronger than a correction — **a semiconductor vendor now owns a
mainstream open-architecture PLM platform, on top of owning Altium**, and this belongs in MASTER §2
as a cross-cutting fact, not only in L11. I will mint it there if L11 does not.

**Merge actions from this lane:**
- `L13-051` and `L13-061` carry `TUVT` in the `name` field where the shell write path could not hold
  an umlaut. Rename at merge to **TÜV Rheinland eV** and **TÜV SUD AG** respectively. They currently
  collide with each other in the duplicate-name list purely because of this normalisation, so the
  `tuvt` duplicate group is an artifact, not a real duplicate.
- `kind` values `consultancy`, `media`, `community` extend the SHARED.md enum. Keep them as-is in
  `all.jsonl`; roll them up to `services`/`research` only in the CSV columns, so the distinction is
  not destroyed.
- Three records (not two, as its notes say — its own prose miscounts) are group objects rather than
  one entity each: `L13-048` market-report mills, `L13-065` Gasgoo/CnEVPost, `L13-081` EE Times
  group. Keep them; they are analytically useful and `L13-048` is the lane's **negative reference
  class**, which is a genuinely valuable artifact.
- **Do not promote the analyst numbers to MASTER without reading the primaries.** The lane says
  itself it verified McKinsey's Jan-2026 US$519bn/2035, BCG's US$650bn/2030, KPMG's "up to
  US$2 trillion", Gartner's 0.63 correlation and the QNX/Eclipse surveys **at title/date/headline
  level only**. They go into §2 as *claimed by*, with the sponsor named where the study is
  vendor-sponsored (the Sonatus-sponsored "2026 SDV Reality Check" is the concrete case it caught).

**What this lane contributed that no other lane could:** the ownership map of the people who tell
the industry how big it is, plus a behavioural counterweight set that does not depend on market
sizing — QNX's ~35%-of-engineering-time-on-plumbing finding, the Eclipse SDV/Automotive IQ 53%
open-source-use census, and the five mutually incompatible SEO market reports that, taken together,
disqualify an entire class of citation. That last one is a method, not a datapoint, and I will use
it as the template for §3.

---

## Pending-item resolutions (verified this session, before they entered any section)

| open item | verdict |
|---|---|
| AlixPartners "94%" | **CONFIRMED, and the referent is right in the register.** [AlixPartners SDV Survey 2026](https://www.alixpartners.com/newsroom/sdv-survey-2026/) (2026-04-08): "94% of **Western automakers** report they currently monetize less than half of their SDV features". `L17-009` records exactly that framing plus sample n=1,002 senior SDV executives. It is **not** a consumer statistic. Safe to cite |
| New York subscription law | **CONFIRMED as signed.** [Hochul's own release, 2026-11-23](https://www.governor.ny.gov/news/money-your-pockets-governor-hochul-signs-bill-restricting-exploitative-vehicle-subscription); bill text [S5708](https://www.nysenate.gov/legislation/bills/2025/S5708) prohibits manufacturers/dealers charging a subscription fee for certain vehicle functions after sale. The **$250-per-violation** figure is trade press ([MotorTrend](https://www.motortrend.com/news/new-york-to-ban-certain-in-car-subscriptions)), not statute text I read — cite it as reported |
| Aurora "exit 2026" | **RESOLVED — it means "end of 2026", not a program exit.** [Trucking Dive 2026-10-26](https://www.truckingdive.com/news/aurora-targets-30k-driverless-trucks-5b-revenue-in-2030/833800/): "expects to exit 2026 with 200 trucks in operation", then >1,000 and $200M revenue in 2027, 30K trucks/$5B by 2030. L16's usage is correct but the phrase must be **rewritten in MASTER §2** as "200 trucks by end-2026", because in isolation it reads as withdrawal |
| Isograph / Peak Avenue | **CONFIRMED via both parties' own sites** ([isograph.com](https://www.isograph.com/latest-news/isograph-joins-peak-avenue/), [peakavenue.com](https://www.peakavenue.com/solutions/isograph)): Isograph acquired March 2024 by PeakAvenue (Lübeck), a Main Capital Partners portfolio company. **I searched specifically for a competing Daimler-Truck/Microsoft JV of the same name and found nothing** — no such entity is added, and the collision risk I worried about is unsupported. Register spelling: one word, `PeakAvenue` |
| Vector×QNX **Alloy Kore** → Coretura | **CONFIRMED at the highest available standard — it is in a SEC filing.** [BlackBerry 6-K exhibit, dated 2026-09-21](https://www.sec.gov/Archives/edgar/data/1070235/000107023526000110/coretura_vectorxqnxxfinal.htm): "Coretura Selects Alloy Kore…". **Date is 2026-09-21 (L01 was right, L04's 09-22 is the press-coverage date).** [qnx.software](https://qnx.software/en/software/products-and-solutions/foundational-vehicle-software-platform) confirms the product is co-developed by QNX and Vector |
| Infineon × Marvell **BRIGHTLANE** | **CONFIRMED, dual primary.** [Infineon INFXX202508-133](https://www.infineon.com/press-release/2025/INFXX202508-133) and [Marvell's investor release](https://investor.marvell.com/news-events/press-releases/detail/88/marvell-completes-divestiture-of-automotive-ethernet-business-to-infineon-for-2-5-billion-in-all-cash-transaction) both 2025-08-14, US$2.5bn all-cash. The **$225–250M is Marvell's fiscal-2026 guidance** per the [SEC exhibit](https://www.sec.gov/Archives/edgar/data/1835632/000119312525074816/d892114dex991.htm) — a secondary outlet restated it as "calendar 2025", which is the trap L15 correctly avoided |
| Nexteer by-wire | **CONFIRMED with one softening.** [Nexteer's own release](https://www.nexteer.com/release/nexteer-puts-steer-by-wire-into-series-production/) confirms series production at "a leading Chinese OEM" (unnamed). The **>50,000 SbW + >20,000 rear-steer units in 2026 is Gasgoo (secondary)**, and the same article says EMB is "**essentially** ready for mass production" — L15's "production-ready" is a shade strong; soften to "market-ready / essentially mass-production-ready" |

---

## L15 — E/E architecture, in-vehicle networking, harness, Tier-2/3 · LANDED 2026-12-26 ~19:45 local

**Register:** lane extract L15 (`registers/build-stats.json`), 81 lines, 0 parse errors, 0 unsourced
(entity 54 · software 26 · person 1). **Confidence:** high 22 · medium 51 · low 8.
**Schema repair it did itself, honestly:** 37 early entity records lacked the required `layer` key;
it inserted `"layer":"L15"` and re-parsed all 81 lines rather than rewriting content. This is the
`missing_layer` block in `QC.md` collapsing to zero at next merge — no lane-file history was falsified.

This lane changed the shape of the study more than its record count suggests, because it is the only
lane that read the layer where the SDV promise meets copper, plastic and a qualification lab.

**Three claims I accepted only after independent verification, and one I softened:**
- **The automotive-Ethernet socket stopped being a merchant market.** Covered above — Infineon closed
  Marvell BRIGHTLANE on 2025-08-14. L15 marks `L15-005` `superseded`, which is the right call and
  directly contradicts the "2019" date repeated across the industry's own reference material.
- **By-wire chassis, not zonal compute, is the 2025–26 E/E story.** China's **GB 17675-2025** made a
  mechanical steering column optional (in force 2026-07-01), and Nexteer shipped >50,000 steer-by-wire
  units in 2026. Accepted with the sourcing caveat above. This belongs in MASTER §2 as a cross-cutting
  finding precisely because *no software-centric lane would have found it*.
- **"Zonal is shipping" is a much shorter list than the conference circuit implies** — BMW Neue Klasse,
  VW Group China CEA (SOP announced 2026-01-28, concept→series in ~18 months), and Tesla's
  central-plus-region. Accepted.

**The most useful thing L15 produced is a negative with teeth:** *not one OEM or Tier-1 in the record
set published a production ECU count*, while the savings that **were** published are all physical —
BMW's ~600 m less cable, ~30% lighter harness, ~150 fuses replaced. So the circulating "100+ ECUs to
fewer than 10" analyst line (itself sourced to a 2026-06-16 MarketsandMarkets claim and parked in
`SW-L15-012` as a **claim record**, not a fact) has no BOM behind it anywhere. A zone controller in
2026 is first a power-distribution device. **MASTER §3 will carry this as a headline falsification,
and §4 will carry the non-claim: no BOM-level ECU count exists in public material.**

It also killed four of my own seeds — "MIPI A-PPHY" (the spec is **MIPI A-PHY** / IEEE 2977-2021),
ETKA (VW's parts catalogue, not a bus), IO-Link (industrial, not in the vehicle), AUTBUS (IEC 61158
Type 28, factory automation) — and correctly refused to write a production 10BASE-T1S vehicle
programme, "no automotive TSN profile exists", and no verifiable Realtek automotive in-vehicle switch
family. Eleven entity records carry intentional revenue nulls because only aggregator estimates
existed. **`SW-L15-008` vs `SW-L15-024` is a deliberate append-only near-duplicate: read the later one
for A-PHY adoption status.**

**Merge actions:** dedupe `L15-007` Versigent against `L03-009`; `L15-044` ZF and `L15-038` Intrepid,
`L15-049` PEAK, `L15-029` u-blox-class overlaps against their lower-numbered canonicals; keep
`kind: standard_spec` as a legal value (it is honest — the lane is recording specifications, and L12
will want them). **One hole L15 names that the dossier wave must fill:** per-vehicle harness/connector
euro figures do not exist in the record set, yet the entire 48V and zonal business case rests on them.

---

## L04 — Safety OS, RTOS, hypervisor, virtualisation · LANDED 2026-12-26 ~19:44 local

**Register:** lane extract L04 (`registers/build-stats.json`), 74 lines, 0 parse errors, 0 unsourced (entity 18 · **software 49** ·
person 7). Deliberately software-weighted, which is what the layer needs.

**Its schema disclosure is the best in the campaign.** L04 states plainly that lines 1–21 are
SHARED-conformant and lines 22–74 use a flatter shape with `layer` as an array, `confidence` as a
**number 0–1**, and `entity`/`category`/`certs[]` in place of `owner_id`/`kind`/`certification[]`, and
it hands me the mapping it expects (`≥0.8 high, 0.6–0.79 medium, <0.6`) plus explicit
`confidence_label` strings on the last 11 records so the mapping is *checkable rather than implied*.
**Merge actions:** apply that numeric→label mapping, promote `entity`→`owner_id`, `category`→`kind`,
`certs[].claim`→`certification[]`, collapse `layer` arrays to the string, and map the
non-vocabulary maturity values (`active`/`in-production`→shipping, `certification-in-progress`→announced,
`not-automotive`→out-of-scope flag). Sixteen early software records omit `maturity` entirely — default
them to shipping **except** where the record name contains RETIRED.

**This lane is the campaign's certification-vocabulary referee, and I accept its rulings.** Its central
finding is that *"kernel ASIL D" almost never means "platform ASIL D"*, and it splits the claims into
three tiers rather than collapsing them:

- **Evidence tier:** PikeOS 5.1.3 + Certification Kits — TÜV SÜD-assessed pre-certification spanning
  DO-178C DAL A, IEC 61508 SIL 3, ISO 26262-6 ASIL D, EN 50716/50128 SIL 4, plus a BSI CC EAL 5+
  separation-kernel result, **with the evidence itself a purchasable artifact bound to an exact kernel
  version**. Nothing else in the lane is that clean.
- **Claim tier:** QNX OS for Safety 8.0's ASIL D is a product-page claim with **no certificate number
  located**; NIO SkyOS-M's "ASIL D" has no named assessor; Cesium is "pre-certified to four standards"
  with **no level and no assessor**.
- **Pre-certificate/community tier:** Xen has an LF Safety Committee (2026-08-17) and Kate Stewart's own
  words are "the journey of Xen achieving formal certification" — i.e. **no certificate**; seL4 is
  formally *verified* and **not** ISO 26262-certified; ACRN and Jailhouse have no evidence pack to buy.

**Corrections I want propagated to every other lane, because they will otherwise be repeated as fact:**
`COQOS` is a vendor claim at **ASIL B/C, not D**; "INTEGRITY-178" alone is an aerospace product (the
automotive items are INTEGRITY RTOS, INTEGRITY-178 tuMP, mu-velOSity, Multivisor); ETAS's product is
**RTA-HVR**; **Real-Time Systems GmbH is still independent** — my seed said it had merged and the lane
deleted that rather than guessing; **ThreadX→Eclipse is MIT code with the safety documentation sold
separately by the ThreadX Alliance** — code-free/evidence-paid, which is a pattern MASTER §2 should name;
and **Siemens retired Nucleus RTOS / Nucleus SafetyCert in November 2023**, dated, which is the single
best lock-in argument in the library because it stranded live safety evidence.

**Cross-corroboration that resolved a flagged chain independently.** L04 refused to print "Wind River =
Aptiv" in the present tense; L03 verified it on the Wind River site on 2026-12-26; and L11 found and
**corrected its own earlier wrong guess** ("Aconex-owned") to the real chain Intel → TPG (2018) → Aptiv
(announced 2022-01-11 at $4.3bn, completed ~$3.5bn). **Three lanes, one answer, independently reached —
accepted as settled:** Aptiv owns Wind River; Versigent got the wiring business.

**Biggest single new fact, now confirmed at SEC-filing grade:** **Alloy Kore** — QNX OS for Safety +
Vector BSW/middleware sold as one foundational platform — won **Coretura** as first customer, announced
2026-09-21 (BlackBerry 6-K exhibit), press-reported above US$100M. **L04's 09-22 date is the press
date, not the announcement; L01's 09-21 is correct.** The consequence for the whole study: **migration
off an incumbent safety OS now happens by swapping bundles, not OSes**, and it happened first in
commercial vehicles, which is why L16 must carry Coretura as its most important entity.

**Its honest gaps go into MASTER §4 verbatim:** no certificate/report numbers exist in public material
for QNX OS for Safety 8.0, Hypervisor for Safety 8.0, INTEGRITY/Multivisor, RTA-OS, COQOS, MICROSAR Safe,
VOSySmonitor or SkyOS-M; 24 software records have no verified version+date; and there is **no Japanese or
Korean safety-OS coverage** — which L18 has now partially closed (Obigo, CRI MESH, AlphaWare) but not for
Aisin APTOP/ACE or ADVICS.

---

## L03 — Tier-1 integrators, zonal and domain compute · LANDED 2026-12-26 ~19:44 local

**Register:** lane extract L03 (`registers/build-stats.json`), 48 lines, 0 parse errors, 0 unsourced (entity 32 · software 16 · person 0).
**Confidence:** high 13 · medium 31 · **low 4** — one of which (`L03-025` Akebono) carries an explicit
declared source defect: a mismatched URL was swapped for the vendor homepage and the facts were **not**
re-fetched. **Merge action: verify-or-delete Akebono; do not let a flagged record into the CSVs silently.**

**It came in under target and told me why, and I checked the reason rather than the excuse.** 48 records
against 80–150, spent instead on roughly 15 primary corporate pages fetched in full, because in this
layer every interesting sentence is an ownership claim. That is the right trade for this lane, and it is
borne out by the result: its closed-vs-pending M&A table is the most reliable corporate-facts block in
the campaign. It also skipped ids SW-L03-014…016 when a batch was appended — a numbering gap, not lost
data; 32+16=48 reconciles with the parsed count.

**Two of its corrections apply to the brief I wrote, not to sources — and they matter for how §1 is
worded.** **Johnson Controls has not been an automotive Tier-1 since its 2014–2019 exit** (electronics →
Visteon, interiors → Yanfeng, seating → Adient, batteries → Brookfield), yet it still appears in current
SDV landscape lists; and **Continental AG has sold/spun nothing automotive left since 2025-09-18** — the
2026 counterparty is AUMOVIO SE, with Elektrobit moving beneath it. Both names were in my scope list.
`L03-022` is therefore `discontinued` and `L03-003` `superseded`, and **the merge warning is explicit:
neither may be counted as an active 2026 SDV supplier, and AUMOVIO's €18.5bn must not be summed with
Bosch Mobility's €56bn.** Same class of staleness: **TTTech Auto no longer exists as an independent
vendor** — NXP-owned since 2025-06-17, renamed TrustMotion Austria GmbH 2026-04-30.

**It got a widely-reported deal right by refusing to report it as done: ZF → Harman is PENDING at
2026-12-26**, not closed (announced 2025-12-23, reconfirmed 2026-03-19, €1.5bn EV, target entity ZF Capri
GmbH, EU case opened Sept 2026, China SAMR phase II still running as of 2026-09-24). Most 2026 material
states this as complete. **Accepted, and it becomes a §3 entry.** Marelli is likewise still *in* Chapter 11
with ~$10bn of debt — "post-bankruptcy owner" is unknown, not decided.

**Its answer to the layer's actual question is the sharpest in the study.** Split three ways, and *not*
along an East/West axis: (1) real licensed software SKUs a third party can buy — Bosch, AUMOVIO, Aptiv,
Visteon, ZF, Valeo, Panasonic/Mobitera, plus the ex-Tier-2 group Vector, QNX, TASKING; (2) boxes with a
licence, or with nothing disclosed — Denso, Aisin, JTEKT, Akebono, Hitachi Astemo, Mobis, LG VS,
Schaeffler/Vitesco, recorded as *both* an absence of evidence and a business-model fact; (3)
software-first vendors that failed to convert — Sonatus (no funding round after Dec 2022, no verifiable
SOP), Oxa (pivoted to industrial autonomy), AVIN (state-programme funded). **Conclusion adopted for §2:
no Tier-1 in this lane demonstrably holds full-vehicle software responsibility on a named production
programme**, and the Tier-1 that spent the most on software (Aptiv, $4.3bn for Wind River) then separated
its hardware business while **a Tier-2 (Vector) plus an OS vendor (QNX) sold the foundation directly to
an OEM-owned JV, bypassing the Tier-1 layer entirely.** That one transaction is the clearest margin
signal found anywhere in the wave.

**One number I checked before allowing it anywhere near a summary: Vector's ~€207k revenue per head.**
It rests on €930m/2025 against ~4,500 staff, and the lane **rejected** a modelled 3,199-headcount figure
(Revelio via a June 2026 aggregator) in favour of the company's own disclosure — the right call, and worth
noting because the same lane caught an aggregator rendering Mobis's KRW 61.1tn as "USD 429bn", an
order-of-magnitude error where the true scale is ≈$43–45bn. **Also logged: Denso's ¥7,540.0bn is the FY
ending 2026-03 and is not comparable with European calendar FY2025.** Fiscal-basis traps like that are
exactly what a census without a `basis` field would have laundered into a table.

---

## L11 — Engineering toolchain, ALM, AI codegen · LANDED 2026-12-26 ~19:52 local

**Register:** lane extract L11 (`registers/build-stats.json`), 82 lines, 0 parse errors, 0 unsourced. **Merge-counted: entity 30 ·
software 50 · person 2** (the lane's own final prose says 48 software — **the parsed row count is the
arbiter, and it says 50**; it also mis-states confidence as 38/39/3 against its reported 39/40/3).
Neither discrepancy affects a record; both are logged so nobody treats prose totals as data.
**Confidence is the highest of any landed lane** (39 high of 82) — appropriate, because this layer's
facts are product pages with dates rather than strategy statements.

**It resolved six seed questions, and five of them were wrong as I framed them.** Polarion **did not**
change hands (still Siemens DISW since 2015; what changed is the push to **Polarion X**) — my seed
premise was false. **Ansys→Synopsys was announced 2024-01-16 and completed 2025-07-17**, not "Jan 2025";
SCADE pages now sit on `ansys.synopsys.com` and include **SCADE One**. **Ferrocene is source-available
under a commercial licence, not open source** — and it was the **first Rust toolchain certified to
IEC 62304 Class C (2025-01-14)**. **TESSY is Razorcat's, not dSPACE's** (a widely repeated error; dSPACE
is distributor). **Jama went to Francisco Partners** (2024-03-18, reported $1.2bn). **Tasktop is
Planview's, not Celigo's.**

**Two of its claims I verified independently before accepting, because they are large and
cross-cutting:**
- **Siemens agreed to acquire Lauterbach, announced 2026-11-10** — **CONFIRMED by both principals**
  ([Lauterbach's own release](https://www.lauterbach.com/press-releases/lauterbach-signs-agreement-to-be-acquired-by-siemens),
  [Siemens press](https://press.siemens.com/global/en/pressrelease/siemens-expand-portfolio-semiconductor-design-and-verification-planned-acquisition));
  terms undisclosed, close expected H1 2027. **This moves the debug chokepoint**, and it is the reason the
  two automotive debug houses are converging into two competing groups (Siemens/Lauterbach vs
  TASKING/iSYSTEM/winIDEA).
- **Schneider Electric agreed to acquire PTC at $205/share (~$22.6bn, announced 2026-10-05, 42% premium,
  PTC shareholder vote 2026-12-17)** — **CONFIRMED** ([investing.com](https://za.investing.com/news/stock-market-news/schneider-electric-close-to-20-bln-deal-of-us-software-maker-ptc--report-4489078),
  [plmcareers](https://www.plmcareers.com/news/schneider-electric-to-buy-ptc)). **That puts Codebeamer —
  one of the three ALM tools holding automotive requirements — inside an industrial-electrical company,
  which no automotive source is discussing.** §2 material.

**The lane's core finding is the one I most expect a reader to use:** *there are two toolchains, not
one.* The Classic ECU chain (DaVinci/ISOLAR → Embedded Coder/TargetLink/SCADE → TASKING/HighTec/GHS →
TRACE32/winIDEA → CANoe/INCA → TESSY/CAST → Polarion/Codebeamer/DOORS) is complete, mature and **closed**;
the SDV-central chain (Git, GitLab/Azure DevOps, Dev Box, Yocto, CMake, LLVM, sanitizers, pytest/robot,
OTA artefact pipelines) is open, competent and has **almost no safety story**. **No tool spans the
boundary and neither do the people** — an AURIX programmer never sees the cloud pipeline and an SDV
engineer cannot read an A2L. So *any claim that an OEM runs one unified toolchain is a slide, not a
state.* This is the mechanism behind several other lanes' observations and I will cite it in §2.

**"Mandatory by contract, not by merit" is its second durable finding, and the evidence is concrete:**
CANoe is on every AUTOSAR programme because *the OEM test spec names Vector interfaces and CAPL*; DaVinci
because MICROSAR is bought with it; TRACE32 because nobody wants to be first to accept an alternative
debugger on a safety item; DOORS because twenty years of DXL automation plus auditor familiarity beats any
feature comparison. Where merit *did* decide it looks like Embedded Coder (the model is the normative
artefact), SCADE (generator correctness survives an ASIL-D review without an enormous test burden) and
Polyspace (proof of absence of run-time errors is the one deliverable an assessor cannot ask you to redo).

**Its three deliberate negative findings are results, and I checked that they are stated as negatives, not
silences:** **AUTOSAR publishes no build or CI tool and no current SARATOS** — instead it publishes
**CAPI** (`autosar.org/capi`, `github.com/AUTOSAR/capi`), which L02 independently dates to **CAPI 1.0,
2026-10-28**, with **15 Adaptive functional clusters** — **two lanes, one artifact, corroborated**;
**no shipped AI coding or agent feature has a qualification kit** (CANoe 20 SP2 with AI agents/MCP
2026-08-19, Simulink+Polyspace Copilot R2026a, Polarion Copilot API, Visure X 2026-11-12, Vector FLOW —
all undated by certification), and **ARCCORE's 2018 absorption by Vector means the independent second
AUTOSAR BSW source is gone.** *"AI-generated code is approved for ASIL items" is unsupported anywhere in
this library* — I will write that sentence into §4.

**Two more merge-relevant items.** Its **"OpenMAST" resolution is a good catch**: the seed almost
certainly meant **openMDM → Eclipse MDM|BL**, recorded as `SW-L11-037`. Its **"oxygenTF3" flag is
addressed to me**: no such product exists — **that was my seed, and it was wrong**; the real terms are
OTX (ISO 13209) and ODX. `L11-002` and `SW-L11-003` were destroyed mid-run and **re-created under the
same ids at the end of the file, so id order in `L11.jsonl` is not chronological** — no dedupe should be
triggered by that. **Still unresolved and now the campaign's single named ownership gap: TASKING's
corporate parent** (tasking.com returns HTTP 401; the "Hitachi" claim searched and NOT confirmed — the
only sourced Hitachi automotive-software acquisition is seneos GmbH, 2020-04-16). L03 hit the same wall
independently. **Assign this to the dossier wave rather than guessing.**

---

## L18 — Japan, Korea and India vertical slice · LANDED 2026-12-26 ~19:52 local

**Register:** lane extract L18 (`registers/build-stats.json`), 32 lines (entity 13 · software 19), 0 JSON errors, `maturity` present on
every record, confidence 16 high / 15 medium / 1 low, **revenue null on 22 records by choice.**

**32 records against an 80–150 target, and the shortfall is the finding.** The lane reports that the
JP/KR/IN evidence base in this window is mostly undated PR, Japanese- or Korean-only releases with no
product specifics, or corporate news canonically owned by L01/L03 — so its verification discipline
deleted most of my seed list rather than populating it. It also **self-corrected three times in ways I
want on record**: it removed a Chinese-character string it had *guessed* for Toyota Tsusho (violating the
no-invented-names rule), **withdrew a duplicate Astemo Cypomos entity and a duplicate Renesas RoX record**
in favour of the lower-numbered canonical owners (`L03-016`, `L06-023`), and patched `maturity` onto two
software records it had written without it. That is the behaviour the ownership rules were designed to
produce.

**The most important thing this lane did was correct another lane's live record, and I verified it.**
**AFEELA was not delayed — it is cancelled.** My own seed treated it as forthcoming. [Reuters,
2026-03-25](https://www.reuters.com/world/asia-pacific/sony-honda-mobility-cancels-ev-development-refund-early-buyers-2026-03-25/)
and [WardsAuto](https://www.wardsauto.com/news/sony-honda-mobility-cancel-afeela1-evs-reevaluating-joint-venture-future/815719/)
confirm Sony Honda Mobility cancelled the Afeela 1 and the follow-up SUV, refunded California reservations,
and is re-evaluating the JV — after Honda scaled back its EV plans. **Consequently `SW-L01-025` in the
already-adjudicated L01 register is STALE**: it carries `version: "AFEELA 01 deliveries US 2026"`,
`adoption: ["AFEELA 01 (US first)"]` and "2025-26 deliveries slipped", and `L01-034` describes the JV as
live with a mobility-service plan. **Merge action (dated amendment, not a silent rewrite): re-tag
`SW-L01-025` `discontinued`, `L01-034` `ramping→superseded` with the 2026-03-25 cancellation event, and
remove AFEELA from any "competes_with" list — `SW-L01-010` (Honda ASIMO OS) currently lists it as a
competitor.** This is precisely the failure mode the 18-lane design was built to catch: L01 covered OEM
programmes broadly and could not see a March cancellation while chasing a December software story.

**Three structural answers, each with dates, and each contradicting a common framing:**
- **Japan has committees, not a standards decision.** The "one Japanese SDV consortium" does not exist —
  there are **three non-equivalent bodies running two rival national Vehicle APIs**: JASPAR's open-source
  **Yoriito** (v0.1.0 2026-04-22, v0.2.0 2026-10-26, COVESA VSS/VISS-aligned, JASPAR–COVESA MoU 2026-06)
  and the Nagoya-University-run **Open SDV Initiative** API (202603alpha/202609beta), with **JASA's SDxPFC**
  launched 2026-11-05 with exactly **ten members** and an SDV-only scope until end-2027. Meanwhile Toyota's
  model is *governance, not productisation* — "maestro" owning architecture, spec and V&V through a
  "software obeya", nothing sold outside the group — so a competitor-driven "platform war" narrative
  **does not apply to Japan**. **Seed kills:** "AlphaWeb" → **AlphaWare**; "4EVER", Fujitsu TENJIN, SilGen,
  the Mahindra software JV and the "Korea Automated Vehicle Safety Institute" all unfindable; Woven was
  **not** renamed or absorbed in 2025.
- **Korea took the OS and architecture, then bought the intelligence.** CODA (E/E), Pleos (58-partner
  standardisation forum from 2025-08-20), 42dot moving to E2E/VLA — but in **September 2026 the group
  announced integrating NVIDIA's validated vehicle-AI computing platform *and its AD software*** with a
  standardised sensor set intended for most mass-produced vehicles, while **Motional** (US-headquartered,
  reportedly recapitalised by Hyundai Motor + Mobis in Nov 2026) rebranded around Large Driving Models.
  **The one concrete counterweight to "Korea owns its stack" is Obigo** — listed, shipping an in-vehicle
  browser/runtime to Hyundai, **Toyota and Renault**: a rare national vendor selling across rival camps.
  Korea's state moved fastest on connectivity and delivered least: a decade of C-ITS pilots, a contested
  2023 LTE-V2X decision, and a **2026-07 plan to redo it in 5G**.
- **India is regulation ahead of product.** **Bharat NCAP 2.0 effective 2027-10-01** (ADAS/crash-avoidance
  and pedestrian protection, 100-point scale, ARAI-defined India-specific targets), **AIS-189/AIS-190** as
  the R155/R156 analogues with staged enforcement from 2026-10, a 2026 heavy-vehicle ADAS mandate — and
  **no Indian ADS type-approval regime at all**, which is the real gap versus both Korea and Japan. The
  production evidence is foreign-tier-1-led: the OTA shipping on the new **Tata Sierra is Excelfore eSync
  on AWS**, and the most convincing "India-specific software" in the lane **was written by a Korean
  supplier** — HL Klemove's Bengaluru centre retuning ACC and L2+ Highway for Indian cut-in behaviour from
  its own post-2018 road data.

Its honest maturity ranking versus China — **China > Korea > Japan > India on shipping software
differentiation in 2026**, with Japan second only on tooling/silicon breadth — is an *opinion stated as an
ordering with named evidence on both sides*, so I will publish it as such in §2, not as a measurement.
**One unrecorded lead worth a follow-up, flagged by the lane, not adopted:** Goldman Sachs reported to
acquire TMAP Mobility for ~KRW 600bn (Korean trade press, 2026-12-24) — single-sourced, two days old.

---

## L02 — China SDV stack · LANDED 2026-12-26 ~19:55 local

**Register:** lane extract L02 (`registers/build-stats.json`), 110 lines, **0 parse errors, 0 unsourced** (entity 50 · software 55 ·
person 5). Entity maturity: shipping 36 · ramping 6 · announced 5 · piloting 1 · roadmap 1 · **defunct 1**.
This is the campaign's largest lane, the one that worked mainly in Chinese-language primary sources, and
the one that landed the most records with the fewest defects. Romanisations are flagged where no official
English form exists; every record resting on Chinese text says so.

**It repaired its own file twice, auditable both times:** four malformed spots fixed by targeted edits
(bad `founded` values, a stray `}]}` in CARIZON/BAIC, an `apis` typo, junk in HiRain's `products`), then a
**26-record `layer` normalisation** to the SHARED.md layer table after it noticed it had been stamping a
blanket `layer:"L02"` on chips, standards and OEMs. **Merge action, per its own instruction:** remap the
remaining blanket tags — OEMs/vehicle OS→L01, silicon→L06, AD stacks→L09, GB/standards→L12, E/E→L15,
cockpit OS→L10. Cosmetic residue it lists (`SW-L02-026b` referenced where HSD is `SW-L02-027`, a doubled
`SW-L02-008` in the Huawei record, `"homepage":"https:// or null"` template leftovers in five records) is
harmless but should be cleaned in the CSV projection.

**It killed six of my seeds rather than romanising around them** — `eHal` → **ECARX 亿咖通**; **no such
thing** as Horizon "TogetherROS" (the real 2026 artifacts are **HSD V1.6**, **KaKaClaw** and **Starry 6P**);
**Changan 天枢 does not exist** (天枢 is NIO's; Changan's is **SDA "Super DNA"**); **Banma "九章/Jiuzhang" is
unsourced** (the real artifacts are an AliOS cockpit OS and IM AIOS, and Banma's CEO has been **戴玮 since
2024-04**, not 张春晖 — which the lane corrected in its own record); **iSoftStone "LokLink" is not a
product**; and `Adelay` and `TuJRN`'s successor were left unrecorded rather than guessed. **Haomo.AI is
defunct** — standdown from 2025-11-24, ~200 staff, no confirmation from GWM — recorded `maturity: defunct`,
which is the honest way to hold a near-missing-company signal.

**Its answer to "does the in-house claim survive scrutiny" is the calibrated one: mostly yes at the
architecture and application layer, credibly yes at exactly two silicon stories, and no in the cockpit.**
The naming *is* the strategy — every significant Chinese player brands a whole-vehicle intelligence
architecture (BYD 璇玑, NIO SkyOS·天枢, XPeng 天玑XOS, Li Auto MindVLA, Geely 全域AI, Changan SDA, GAC 星灵,
GWM Coffee, Dongfeng 天元, Chery 猎鹰, SAIC 零束, Xiaomi HyperOS, Huawei 乾崑/鸿蒙) — and the lane's judgment is
that **architecture branding is how Chinese OEMs claim system ownership even where the layers underneath
are bought in.** Where the claim then fails is named: SAIC's central brain is Horizon+Qualcomm,
Leapmotor's 四叶草 is Qualcomm, Chery's 猎鹰 tiers lean on third-party compute and Momenta-class partners,
Hongqi's intelligence story is Huawei's. Where it holds: **NIO 神玑 NX9031** (named part, 50bn+ transistors
against an explicit Orin-X comparison, 32-core CPU, in ten production models) and **XPeng 图灵** (750 TOPS
effective per chip on the 2026 G7 spec sheet, **and a Volkswagen mass-production nomination**). Weakest and
correctly flagged: BYD 璇玑A3 "first 4nm AD SoC" (one own-release), Xiaomi 玄戒 D100 "first domestic 3nm"
(no automotive deployment), Hongqi 红旗1号 (a single CAAM recap). **And the caveat nobody else in the library
states: 神玑 and 图灵 are designed domestically but fabbed abroad, and the fab partner is undisclosed** — so
"domestic silicon" is a design claim today, not a supply claim.

**The regulatory finding is the strongest single contribution of any lane to §2, and it is structural
rather than numerical.** China does not run an AUTOSAR-shaped body; it runs **four parallel instruments**,
only one of which resembles a standards consortium — and it **legislates the system boundary and the
marketing claim**, a class AUTOSAR never touches:
1. **Mandatory GB type-approval, with dates:** GB 44495/44496/44497-2024 all published 2024-08-23 with
   **2026-01-01 implementation**; **GB 47955-2026** (combined driving assistance) published **2026-06-27**;
   **GB 44721-2026** (L3/L4 safety) published 2026-08 for **2027-07-01**. GB 47955 explicitly legislates
   功能边界 and 能力阈值.
2. **Voluntary CAAM group standards** — the SDV service-API reference spec v1.0/v2.0 with **290+ atomic
   service APIs**, and the safety vehicle-control OS series still at *comment* stage as late as 2026-10.
3. **State programmes** — the five-ministry 车路云一体化 pilot (20 cities/clusters, **100% C-V2X OBU plus
   vehicle digital-identity certificates** in pilot fleets); MIIT counted **88 national/industry ICV
   standards** as of 2025-09-23.
4. **Inside-AUTOSAR participation** — Puhua as the first Chinese premium partner co-releasing **CAPI 1.0 on
   2026-10-28**; HiRain shipping R19-11/R22-11; Neusoft Reach shipping AP. **China is not forking AUTOSAR;
   it is buying a seat in it while legislating around it.** That sentence belongs in MASTER §2 verbatim.

**Cadence, measured rather than asserted:** 4–8 weeks between substantive releases at the top four,
near-monthly minor builds at Xiaomi (1.10 → 1.18 on 2026-10-19 → 1.20 in 2026-12), XPeng's **XOS 5.2 with
484 features in a single OTA** (2024-07-30), Li Auto OTA 8.7.0 (2026-11-11) across MEGA/i/L in one push, GAC
claiming whole-vehicle OTA time cut from 30 min to **8 min** — and the lane correctly grades the evidence
class: **the Xiaomi and Li Auto sequences come from release notes (strongest obtained), while the market
totals (33 OEMs/92 pushes H1 2022; 290 pushes/74 brands in a half-year) come from 佐思/智见 monitoring with
unpublished methodology.** It also names the thing that now actually constrains cadence: **GB 44496-2024
from 2026-01-01**, not engineering capability.

**Cross-lane contradiction found and adjudicated (this is what the wave is for).** L15 asserted *"not one
OEM or Tier-1 in this record set published a production ECU count."* L02 has one: **Leapmotor LEAP3.5 /
四叶草 claims 200+ ECUs reduced to 22 and 996 m of harness** (`SW-L02-040`), consistently reported across two
independent Chinese write-ups plus a Leiphone teardown — but **vendor-stated**, and the lane itself flags the
8560-vs-8650 AD-SoC digit as disputed. **Both lanes are right; my §3 wording must therefore be narrower
than L15's:** *the only published production ECU count anywhere in this library is Chinese and
vendor-originated; no Western OEM or Tier-1 has published one, and no independent teardown confirms either
number.* Note it also **corroborates** L15's real thesis — the published deltas are harness metres and ECU
counts as *marketing*, while compute consolidation is unquantified. L02's other E/E datapoints (GWM's
three-zone Coffee EEA 4.0, XPeng X-EEA, Dongfeng 天元) are exactly the Chinese column L15 asked for.

**Cross-border transfer, in decreasing order of hardness:** VW×XPeng (**architecture *and* silicon** — CEA
in production from 2026 plus a 图灵 mass-production nomination); **CARIZON**, the CARIAD×Horizon JV,
full-scenario ADAS into **seven** new VW-China models across three JVs from Q3 2026 with L3 targeted H2 2027
— *the same cycle that ended Zhuoyu's eight-year VW courtship*; Geely 千里浩瀚's reported **EU UN R171**
clearance (Chinese reprint, **explicitly needs UNECE-minutes verification — do not print as fact**);
Momenta into SAIC-GM/SAIC-VW; WeRide's RHD robotaxi into Singapore/HK; Inceptio/Plus exporting the truck
programme. **The pattern is the finding: Chinese SDV capability crosses borders as a JV or a nomination,
not as a licensed OS.**

**Its non-claims go into §4 unchanged:** business data is almost entirely null by design (only iSoftStone's
RMB 29.367bn nine-month figure and HIMA's delivery counts — 38,343 in 2026-11, 1.63M cumulative — survived
sourcing); **there is no model-level OS/version matrix**, so BYD's 天神之眼 A/B/C and Geely's H1–H9 per-model
mappings are still vendor framing and would need MIIT 公告 scraping; foundry partners are undisclosed; and
only five person records exist, because the brief asked for entities plus software.


## L05 — Middleware, comms stacks, AUTOSAR implementations · LANDED 2026-12-26 ~19:41 local

**Measured state.** `L05.jsonl` = 80 lines, 0 parse errors, 23 entity / 50 software / 7 person
(QC row `| L05 | 80 | 80 | 0 | 0 | 0 | 3 | 23 | 50 | 7 |` — the lane's own self-report matched disk
exactly). the L05 lane notes = 183 lines, all six required sections present. **The lane's terminating
notification was a `failed` / max-turn-limit event, and the work is substantively complete** — which is
the rule this campaign keeps re-learning: a capped lane's status token describes why it stopped, not
what it left behind.

**The finding that matters most in this layer, and it is a licence finding, not a technology finding.**
L05 recorded CAPI 1.0 as the standards body shipping a base Adaptive implementation and framed it as
reshaping adoption economics. I checked the rights attached to it, and they are not there. AUTOSAR's own
release page confirms the substance — CAPI 1.0 "follows the widely-used AUTOSAR Adaptive Platform release
**R20-11** and has already forward-looking compatibility with some **R23-11** interfaces. It implements all
**15 core functional clusters** including Communication, Execution Management, Logging, and Diagnostics",
with code generators provided as source and a demo ([capi-release](https://www.autosar.org/capi/capi-release)).
But the `LICENSE` at the `AUTOSAR/capi` default-branch tip is the standard AUTOSAR disclaimer, verbatim:
"as released by AUTOSAR, is **for the purpose of information only**"; "**The commercial exploitation of the
material contained in this work requires a license** to such intellectual property rights"; "For any other
purpose, **no part of the work may be utilized or reproduced** … without permission in writing from the
publisher"; and "The work has been developed for automotive applications only."
([LICENSE](https://raw.githubusercontent.com/AUTOSAR/capi/main/LICENSE)).
So the correct sentence for the library is: **AUTOSAR closed the spec-to-code gap and left the code-to-product
gap licensed.** A public GitHub repo of an Adaptive base implementation is a *reference*, not a supplier
substitute. Non-claim, stated so nobody upgrades it: I read the repository-root `LICENSE` at branch tip on
2026-12-26 — not the release tarball's copy, not per-file headers, and not whatever an AUTOSAR partnership
agreement grants. The GitHub repo being public is not the same as the code being usable, and §3 should say so.

**Three-lane attribution conflict resolved.** L05 wrote "CAPI 1.0 donated by **iSOFT**"; L02 wrote "released
together with **Puhua** Basic Software on **2026-10-28**"; L11 cited the repo as "community-source". These are
not three contradictions, they are one sequence that two lanes each saw half of. AUTOSAR's own newsroom dates
"AUTOSAR and iSOFT Announce Major CAPI Contribution" to **2026-06-10**
([autosar.org](https://www.autosar.org/news-events/detail/autosar-and-isoft-announce-major-capi-contribution-to-accelerate-sdv-and-aidv-deployment));
the **1.0 release** itself is dated **2026-08-20** by two independent secondary accounts, one of which names
Puhua Basic Software as the co-releaser
([Baidu](https://baike.baidu.com/en/item/Common%20Adaptive%20Platform%20Practices/4822137),
[technical review](https://www.linkedin.com/pulse/autosar-capi-10-technical-strategic-review-jai-deo-tiwari-fxc1c)).
**Print it as two dated events (June contribution, August baseline) and treat L02's 2026-10-28 as the outlier —
unverified, superseded by the August date, do not restate it.**

**A seed error of mine, corrected against primary source, and the correction is stronger than the seed.**
My brief asserted "vsomeip open source from **Bosch**". It is **BMW**. The COVESA-hosted repo's README carries
"Copyright (C) 2014-2026 Bayerische Motoren Werke Aktiengesellschaft (**BMW AG**)", MPL-2.0, C++20, Boost
≥ 1.75, 1,619 commits — and, usefully for the OS lanes, a `build_qnx` directory and an `Android.bp`, i.e. the
de-facto reference SOME/IP stack is already carried on QNX *and* AOSP
([COVESA/vsomeip](https://github.com/COVESA/vsomeip)). Bosch's actual open middleware gift to the ecosystem is
**eCAL**. The 2026 copyright range is also the cheapest available proof that the reference service-discovery
stack is still being maintained by a carmaker rather than having been handed to a vendor.

**The layer's four answers, all accepted with the lane's own hedges intact.** (a) *How many Adaptive
implementations are in a shipping car?* Seven named implementations exist (Vector MICROSAR Adaptive, ETAS
RTA-VRTE, EB corbos AdaptiveCore, Eclipse S-CORE, iSOFT, Neusoft Reach NeuSAR aCore, HiRain INTEWORK-EAS.AP)
and the honest public answer is "low single-digit vehicle lines, a large number of announced programs, **zero
published conformance certificates**" — and L05's own coverage gap (no AUTOSAR Platform Test register is public)
means that sentence **cannot** be upgraded to certificates by any later pass. (b) *Where did SOME/IP win and
lose?* It won the service-oriented ECU domain and lost three fights: AD/robotics to **DDS** (ROS 2 default plus
the ASIL-certified Fast DDS Safe / Connext Drive slot), the vehicle-to-cloud and tooling plane to **gRPC and
MQTT**, and the "data-in-motion" narrative to **Zenoh and zero-copy IPC** — while R25-11 itself opened Classic to
DDS and introduced a Vehicle Data Protocol, i.e. the standard stopped betting on SOME/IP alone. (c) *Is uProtocol
being built into cars?* No evidence of it: Apache-2.0, GM-originated, Eclipse-SDV-hosted, active, **and still
v1.6.0-alpha.7** with no OEM or Tier-1 confirming a series-production ECU; what actually ships is AAOS VHAL AIDL
plus the VSS/VISS vocabulary that uProtocol itself consumes. (d) *Where is the layer being swallowed?* Into
silicon — NVIDIA DRIVE OS renamed **Halos Core** as a gated SDK, Qualcomm Ride middleware sold as a silicon
accessory, and NXP **buying** the independent vendor (TTTech Auto / MotionWise, USD 625M, completed 2025-06-17,
independently corroborated by L03 — **settled**).

**Remaining seed corrections accepted as written:** "APEx.ORG accepted into the Eclipse Foundation" is not a
thing (apex.org is Apex.AI's own domain; the verifiable Eclipse acceptances are iceoryx 2019 and iceoryx2 2024);
**Eclipse SDV is not governed under COVESA**; "RTA-AD" is RTA-VRTE; "SoMMR" matches no artifact; **"AEE" and
"Arcore" are not companies** (Adaptive Execution Environment = `ara::exec`; EB corbos **AdaptiveCore**);
kuksa.val is archived and the live artifact is `eclipse-kuksa/kuksa-databroker` 0.7.2; "Eclipse ADTF" is DLR-
origin digitalWerk software, not an Eclipse project; and "10BASE-T1S software" is not yet a purchasable product
category — which corroborates L15's network-layer finding from a different direction.

**Held, not printed.** Cyclone DDS's "lineage from PrismTech" and ADLINK's "Vortex DDS" (vendor pages
unreachable — the Eclipse project page does not mention PrismTech); the exact IEEE 802.3 ReMA/CD wording; the
iSOFT ASPICE-L3 / ASIL-D claim sourced only to an NXP partner page; RTA-VRTE's ASIL-B wording sourced to a
Chinese page; HiRain's certifications sourced to its own product page. Each is a dossier-wave re-check, not a
library fact. "EASTCST" from my brief still matches no company; L05 surfaced candidates (RT-Thread's vehicle OS,
上海赫千, 国汽智控, 成都道伟) rather than guessing, which is the disposition I want.

## L06 — Silicon, boards, BSP and firmware · LANDED 2026-12-26 ~19:41 local

**Measured state.** 70 lines, 0 parse errors, 56 entity / 14 software / 0 person, one unsourced record, two
low-confidence (QC `| L06 | 70 | 70 | 0 | 0 | 1 | 2 | 56 | 14 | 0 |`). the L06 lane notes = 250 lines. The lane
states it stopped short of the record range deliberately — "70 records sits at the low end … thin filler records
would have been worse than none" — and I accept that trade rather than backfilling.

**Merge actions this lane owes the registers (all documented, none of them my invention).** Three: (1) it
**extended the `kind` vocabulary** beyond SHARED.md's enums — `chip` 43, `chipmaker` 7, `sdk` 5, `vendor` 3,
`toolchain` 3, `market-factor` 2, plus one each of platform_stack / adas_stack / company / security-stack /
boot-firmware / hypervisor-os / middleware — because SHARED.md has no value for a silicon part; (2) the id gap
**L06-017 … L06-021 is not missing data** — those drafts were merged into L06-016 and L06-022 and the ids were
never reused because the file is append-only; (3) **33 records carry evidence prose in `maturity` instead of the
enum**, so any count or chart must use the lane's normalized maturity map (shipping 33 / ramping 5 / sampling 3 /
announced 6 / cancelled-exited 2 / ongoing-constraint 2 / absent-by-design 19) and not the raw field. This is the
third lane to hit a schema ceiling (L04 remapped numeric confidence, L07 added `maturity` to software), so
"enum cannot hold the basis of a claim" goes to MASTER §5 as a schema-v2 item.

**The finding that should reshape how the library presents silicon: TOPS figures are not comparable and the
vendors' own pages disagree about the same part.** L06 measured it rather than asserting it — Qualcomm's and
NVIDIA's headline numbers are aggregate / "full-modal" / sparse-network marketing figures; MediaTek's 400 TOPS
carries no AEC grade; **Hailo's own page says 40 TOPS INT4 for a part that Microchip's page for the same part
labels 20 TOPS**; Mobileye publishes int8 with a suffix convention. **Adopted as a hard rule for this library: no
consolidated performance table without a per-cell measurement basis.** (L06-001/003/007/022/038/043.)

**The socket is being divided, not opened.** NVIDIA holds premium/China-ADAS (Orin still shipping with named 2026
programs while **Thor ramps** — ZEEKR 7X with Thor-U across trims, Geely Galaxy dual Thor-U, Li Auto, BYD, XPENG,
Leapmotor, plus Nuro/Waabi/WeRide); Qualcomm won cockpit-and-mid-ADAS **on volume rather than TOPS** (SA8775P in
Arcfox V9 and the Alpha pair, 8650 in GAC Aion N60, and its own June 2026 count of 18 design wins / 10 models in or
entering mass production for the 8397/8797 generation); TI TDA4-class and NXP/Mobileye parts are the quiet volume
winner in millions of L2 camera ECUs **where the Tier-1, not the silicon vendor, names the program**; and the
Chinese cockpit franchise — SemiDrive X9 in mass production since 2021 across seven groups, Black Sesame
C1200/Wudang — "moves more units than any single western ADAS SoC but almost never appears in SDV discourse". The
strongest single volume datapoint in the whole library is Horizon's: **>17M automotive-grade chips cumulative,
26.3% of China's ADAS domain-controller chip share in October 2026, Journey 6M designed into 100+ models, Journey
6B with >20M lifecycle design wins, Bosch and Denso as customers** (L06-068) — vendor-reported, and labelled so.
Samsung and Intel have both left the automotive application-processor race (L06-041, L06-066), which is the
competitor-set correction the 2023 version of this list gets wrong.

**Two claims here are answers to questions nobody in the SDV conversation has framed cleanly, so I am promoting
both to §2.** First: *"RISC-V is qualified in the toolchain before it is qualified in the car"* — IAR and TASKING
ship functional-safety RISC-V toolchains and Vector ports MICROSAR, while Quintauris remains demo-stage, Infineon's
first RISC-V automotive MCU (AURIX RC1) is targeted at samples in 1H 2027, and the shipping safety islands are
still Arm Cortex-R52+ lockstep / M7 (L06-025/027/039). Penetration in western production safety ECUs is close to
zero. Second: **the memory shortage is an architectural driver, not a procurement footnote** — cockpit-driving
fusion is being *sold* as a DDR argument (~30% less DDR, roughly $500 of system cost, Horizon), against DRAM
contract prices +70–100% on 2026 contracts and a cumulative move above 400% from 2024 to end-2026 with HBM taking
wafer and stack allocation, while AEC-Q100 takes up to two years and a manufacturing cycle is ~26 weeks (L06-052,
L06-065). Those two records are **not companies** and must not be counted in MASTER §1's layer table; per the
lane's own recommendation they become a shared "constraints" section.

**Its headline correction, verified by me.** "Ferrocene open-sourced?" → **yes**, and the qualified/target story is
bigger than the licence change: ferrocene.dev describes it as "the first quality-managed, **TÜV SÜD–qualified, open
source** Rust toolchain" ([ferrocene.dev](https://ferrocene.dev/),
[repo](https://github.com/ferrocene/ferrocene)), Ferrocene **26.08** (announced 2026-11-17) is the first release
with qualified Armv8-A and x86-64 targets for **QNX SDP 8.0**
([Ferrous Systems](https://ferrous-systems.com/blog/ferrous-systems-brings-safety-qualified-rust-toolchain-to-qnx-sdp-8-0/)),
and Red Hat announced a collaboration with Ferrous Systems on **2026-10-13** for safety-qualified Rust on Red Hat
In-Vehicle OS ([Red Hat](https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system)).
So the Rust-on-MCU question is no longer "will the compiler be usable" but "the compiler is already qualified and
the missing piece is qualified silicon targets" — that sentence belongs in the report.

**Naming corrections accepted, including one deletion from the campaign vocabulary.** **NXP "NCX" does not exist**
— the NPU line is **Ara** (Ara-1 / Ara240, from the Kinara acquisition) plus eIQ / eIQ Auto, with an "eIQ Neutron"
form also appearing (SW-L06-006); SemiDrive **X9 is a cockpit family**, not the ADAS part my brief implied;
Infineon+NVIDIA is power/GaN/robotics, **not** an automotive compute socket (do not let it read as "Infineon makes
the SoC for NVIDIA's car computer"); there is **no Mobileye EyeQ3 tier** in the current line; Vector's "v-HSM" ships
as **MICROSAR HSM** and ESCRYPT's "HSM-BIP" is **CycurHSM**; Qualcomm's naming is a four-axis mess (Ride / Ride Flex
/ Digital Chassis / Elite-and-"Supreme Edition") where **part number ≠ brand name**, so both must be recorded; and
"Thor replacing Orin" overstates 2026 — both are live.

**Non-claims, unchanged into §4.** Design-win evidence in this lane is **press-release grade** — no teardown, no
BOM, no volume audit; process nodes are frequently undisclosed and were left null rather than estimated (Horizon's
node, several Chinese cockpit parts, Journey 7P); radar parts (Arbe, Vayyar, Uhnder) are capability-and-claim
records, not confirmed shipping vehicles; the lead-time figures come from **single-source procurement blogs** and are
flagged not trusted; the board/SoM/carrier layer is thin by admission, which is an L03 follow-up; and there are
**no person records by design**, with the named individuals (Yu Kai, Yang Dongsheng, Jack Weast, Joe Nguyen, Darren
Buttle, Markus Staeblein, Cory Pforzheimer) parked in notes for L14 to harvest. One useful asymmetry came out of
its cross-references and deserves a dossier: **QNX Hypervisor for Safety 8.0 is pre-certified ASIL D while QNX
Hypervisor 8.0.4 is explicitly not safety-certified** — the same vendor's release notes distinguish "certified" from
"compatible" in public, which is the exact distinction my dossier template insists on (SW-L06-012).

## L07 — OTA, diagnostics, telematics, vehicle data, cloud, digital twin · LANDED 2026-12-26 ~19:41 local

**Measured state.** 95 lines, 0 parse errors, 44 entity / 48 software / 3 person, 10 low-confidence (QC
`| L07 | 95 | 95 | 0 | 0 | 0 | 10 | 44 | 48 | 3 |`); notes = 295 lines. **QC trap worth keeping:** the notes file
contains **two `## Progress` headings** — line 3 is the untouched opening stub reading "jsonl lines: 0 / coverage:
~0%" and line 19 is the real one. A check that greps the *first* match of a heading would report a lane that
delivered nothing. **Rule: read the LAST occurrence of a duplicated heading, and reconcile against parsed rows, not
prose** — this is the same failure class as L12's stub, and here the file itself is self-contradictory rather than
the agent's report being wrong.

**Its own schema hygiene, recorded because it bounds what can be trusted from 22 of its records.** The first 22
entity records follow SHARED.md's key set exactly; the later 22 drifted to private keys (`_maturity`, `_bsp`,
`_restructuring`, `_contradictions`) before an additive normalisation pass on 2026-12-26 that renamed them, added
`layer` to the 22 that carried only `layers`, **added `maturity` to all 48 software records** (the canonical
software schema has no such key, so status lived only inside `version`/`notes`), and repaired three malformed
lines. The lane explicitly warns that its drift-era **cross-lane ids should be verified against the target lane
rather than trusted**, and I will apply that at merge like a probe, not a note.

**The layer's real story is a retreat, and it is documented with dates rather than vibes.** The independent OTA
vendor tier collapsed to **one** venture-backed survivor with credible named production programs (Sibros) after
Wind River sold Airbiquity to Aptiv (completed **2022-12-23**) and Karma Automotive took the remaining assets and
key personnel (announced **2024-02-27**), while Vmoso pivoted out of automotive. At the same time **the
hyperscalers retreated from the vehicle-side vertical instead of advancing into it**: AWS IoT FleetWise **stopped
accepting new customers on 2026-04-30** and its successor is a solutions-library blueprint ("Connected Mobility on
AWS") rather than a service; **Azure Sphere is being retired** (announced 2026-03-20, MT3620 EOL 2026-07-31,
service support to 2031-07-31) with migration advice pointing back to generic IoT Hub + Device Registry + Device
Update; Azure IoT Central is scheduled to retire 2029-09-20; and there was **no** "Azure Connected Vehicles" rename
— MCVP is a partner-side composition of existing services, not a SKU. Net: the update back-end commoditised into
components every OEM must integrate and operate itself (EB cadian Sync / EB OTA Master, ETAS VOCARIO + VSP Suite,
Vector MICROSAR + bootloader + vFlash, Harman Ready Upgrade), and ISO 24089:2023 mapped into **UN Regulation
No. 156** SUMS is why that tooling keeps selling even where an OEM claims in-house OTA — **regulation forces
process, not product**, which makes update tooling a compliance purchase rather than an engineering one.

**The structural answer to "why was nothing reused" is better than any vendor claim in the lane: AUTOSAR
standardised the manager and never the campaign.** Adaptive UCM exists; there is **no standard delta format, no
standard cloud-to-vehicle campaign protocol, and no standard A/B or rollback policy**. Classic ECUs still run
vendor bootloaders driven by UDS 0x34/0x36/0x37, and the Android lineage (AOTA, UpdateEngine, Virtual A/B) grew up
in a parallel universe. The one artifact that genuinely crossed ecosystem boundaries is **Uptane — and only its
security model, not a runtime**; OMA LwM2M stayed in general IoT. The two live attempts to close the gap are SOVD
(**ISO 17978**, with AUTOSAR_AP_EXP_SOVD R24-11 dated 2024-11-27 and Eclipse OpenSOVD as the reference
implementation — the only standard where **Vector, Softing and AUTOSAR appear as co-implementers**) and the eSync
Alliance. Independently, L06's SW-L06-010 records that **bootloader updates are handled separately from A/B image
slots on the silicon side and calls it a recurring field-return cause** — two lanes, two layers, the same seam.
That convergence is why I treat "the update seam, not the OS, is where SDV integration cost lives" as a §2 finding.

**A market thesis falsified, with the number that falsifies it.** The independent vehicle-data marketplace is
gone: Wejo entered administration and was delisted, Otonomo sold to Neura and stopped being a marketplace, and
Cubic3 — an *active* player — publishes that **connected-service subscriptions earn most OEMs under 1 percent of
revenue**. The value did not vanish, it moved: into the connectivity-and-provisioning **security** layer, where
GSMA SGP.32 v1.3 with SAS-UP and eSA accreditation plus TCA packaging is where Kigen, Thales/IDEMIA, Telenor IoT,
Vodafone Automotive and Cubic3 actually compete and where operator/TSP revenue demonstrably still sits. Physically,
vehicle data leaves the car three ways only: into an OEM cloud (often on a hyperscaler, occasionally a sovereign
European region brokered by T-Systems, or MDS/Catena-X as the European counter-model), through an OEM-backed
intermediary API (High Mobility for VW Group), or **around** the OEM entirely via aftermarket hardware (Samsara ARR
USD 2.3bn at 2026-12-03, plus Geotab, Gurtam, MiX, Targa).

**Seed corrections, including two of mine that were flat wrong.** "**Vmoso acquired Airbiquity**" is **FALSE** —
the chain is Wind River (2016) → Aptiv (2022-12-23) → Karma (2024-02-27), Vmoso's own news archive contains no such
transaction, and the two companies were competitors with 2016-era litigation (four sources, incl. Karma's and
Wind River's own releases). "**Siemens Presimence**" does not exist in Siemens press material; the real SDV twin
artifact is **Siemens PAVE360 Automotive, unveiled 2025-12-18**. "**Ansys being acquired by Synopsys**" is
historical — **completed 2025-07-17**, per Synopsys' release and the Form 8-K. Also accepted: Octo Telematics'
change-of-control is **unsupported** by any dated announcement (recorded low-confidence instead of asserted);
Geotab's moves are bolt-on capability purchases, not a change of control of Geotab; "**diagnostic cloud**" is not a
product category — what exists is vendor-tied diagnostic *data* platforms plus OEM service systems, recorded as an
absence; Relational AI has no automotive vehicle-data production use on its own site; and "**Nordspace**" was
unreachable and is therefore **not recorded** rather than described from memory.

**Two things I want to single out because they are the behaviour the rest of the wave should be measured against.**
First, a negative finding with a named positive control: Vector's **Virtenio OTA line has disappeared from the
current product index and MICROSAR IO now claims that ground** — the lane did not stop at "absent", it identified
what replaced it, and it cites the Vector product URL (SW-L07-035). Second, the lane caught a **figure conflict
inside its own records** and resolved it rather than averaging: EUR 19.6bn for 2024 is Continental's Automotive
*group sector* sales before the spin, **not** AUMOVIO SE revenue, whose own reported FY2025 basis is ~EUR 18.5bn
with ~82,000 employees and Schaeffler/IHO at roughly 46% (L07-004, L07-032). It also corrected a live narrative
about people: Christian Koetz was appointed CEO of **Continental AG** on 2025-12-17 effective after 2025-12-31,
while **AUMOVIO SE is led by Philipp von Hirschheydt** (appointment 2025-06-05), with AUMOVIO's CFO change announced
2026-10-07.

**Non-claims, unchanged into §4.** The lane's honest limitation is measurement: **no party publishes per-OEM campaign
volumes**, and OTA market-size estimates cannot be reconciled because they differ in basis year and definition
(Mordor USD 4.90bn for 2025 vs Fortune USD 5.32bn for 2026), so **every `adoption` field here is directional, never
audited**; eSync's "largest in-vehicle OTA deployment worldwide" is kept single-source because only the vendor says
it; the ISO catalogue itself was **not** consulted, so ISO 17978 part numbering, ISO 14229 edition numbering and
ISO 13400-2:2025 secured-diagnostic details rest on ASAM, AUTOSAR PDFs and reseller descriptions — **any dossier
citing those editions must label them "not confirmed against the ISO catalogue"**; dSPACE, Tracetronic, INVERS,
Gurtam, High Mobility and Kigen carry null financials by design rather than estimates; the **MIIT OTA filing
database was not reachable**, so there is no OEM-by-OEM filing list (L02 holds the China side); Japanese/Korean OTA
is deferred to L18; and the EB update surface (SW-L07-002) rests on two electrobit.com fetches plus a 2018-era tech
paper because the current product page rendered as CSS — that record is explicitly flagged for re-check in the
dossier wave.

## Wave-1 close-out state (all 18 lanes)

Merge re-run 2026-12-26T18:41Z: **`lanes=18 parsed=1330 entity=696 software=510 person=124 errors=1 dupNames=58`**,
`node tools/merge.js` real exit status **2** (the single known L01 line-24 parse failure — note that piping through
`tail` masks it as 0, which is exactly how a red gate gets read as green). Every lane is now on disk: L12 has grown
to 68 lines (17 entity / 51 software / 0 person) since my last measurement, so its earlier completion report remains
the only self-report in the wave that did not match the file, and its notes are still the opening stub — **its
section stays unwritten until the lane stops.** Remaining ledger sections: L12, then adjudication of the 58
duplicate-name groups.

## Duplicate adjudication — 58 cross-lane groups · LANDED 2026-12-26 ~20:05 local

**Method.** `tools/dedupe.js` (new this section) is read-only over the lane extracts and emits
`registers/dedupe-review.md` (field-by-field worksheet, 487 lines) and `registers/dedupe-plan.json`
(machine canonical map). Canonical rule from `SHARED.md` ownership: **lowest lane number wins, then
lexicographically lowest id**; every other member becomes a cross-reference, not a deletion. Persons are
never auto-merged. Measured over the final wave: **58 groups, 125 members, 67 cross-references** — so
1330 parsed rows build into 1263 distinct records, not 1330.

**Two defects in my own classifier, recorded because they are how a duplicate audit goes quietly wrong.**
The first run escalated **58/58 groups as CONFLICT**. Cause: it compared `layer`, and a shared entity
*legitimately* carries a different layer per lane — that is what an 18-lane partition is for. Removing it
left 56 CONFLICT + 1 RECLASS + 1 PENDING-AFFILIATION. Second: structured fields rendered as
`[object Object] vs [object Object]`, i.e. **23 of the escalations were unreadable but still counted toward
the number a human was asked to adjudicate**. After the values were made legible, 22 of those 23 turned out
not to be disagreements at all (empty placeholders, or the same figure in different units: ETAS
`542` mn vs `542000000`; ZF `41.4` bn vs `41000000000`). Scale is now *labelled*, never silently folded —
guessing a unit from magnitude manufactures false agreements, which is worse than a false conflict.

**These are not 58 disputes; they are five causes.** Field frequency across the worksheet:
`ownership 38 · maturity 16 · kind 14 · founded 12 · version 11 · adoption 9 · hq 8 · owner_org 8 ·
license 7 · role 5 · former 5 · certification 3 · headcount 1 · org 1 · revenue 4`.

1. **Vocabulary / tier-perspective (`kind`, `maturity`) — not fact disputes.** ETAS is `tier2 | company |
   tier1 | vendor` in four different lanes; ZF `tier1 | supplier`; Kodiak `startup | vendor`; QNX `tier2 |
   vendor | analyst`; SAE `std_body | community`; JASPAR `research | consortium`; CoreTura `oem | platform`.
   `maturity` is worse: an OEM programme, a foundation's activity and a tool's release cadence are not the
   same axis, so 16 of 58 groups "disagreed" on it and none of those is a factual contradiction.
   **Disposition:** keep the canonical record's value, store the others as `kind_seen`, and treat `maturity`
   as record-type-scoped (schema-v2, MASTER §5).
2. **Granularity (`hq`, `ownership` prose depth).** 12 groups had only a city-vs-ISO-code difference; e.g.
   PACCAR `listed (pcar)` vs `listed (nasdaq: pcar)`, Valeo `euronext paris` vs `Euronext: FR` — same claim,
   two resolutions. **Disposition:** keep the richest spelling, record the thinner one as agreeing.
3. **Unit / period basis on structured metrics.** 23 revenue assertions and 1 headcount assertion
   reclassified out of CONFLICT by the rule above. **Disposition:** register build stores absolute integers
   plus `period` and `fiscal_year`; an object with no number asserts nothing.
4. **Method difference on software versions (11 groups).** L05 read *repository release tags*; L12 read the
   *Eclipse project API*. Eclipse Zenoh `1.10.2 (2026-10-28, GitHub)` vs `1.9.0 (project page)`; ThreadX
   `6.4.1 verified` vs `6.4.2 per project API`; Ankaios `v1.1.1 (2026-12-18)` vs `1.0.2`. Neither lane is
   wrong; the disagreement is which artefact "version" names. **Rule adopted: repository tags are
   authoritative for version, the project record is authoritative for project state, committers and licence
   declaration** — both kept, each with its basis, never averaged. Same rule resolves EB tresos (no public
   numbered release — project-per-release, which is itself the fact) and Polyspace `R2025x` vs `R2026a`.
5. **Genuine factual error — 15 groups, each checked against a source today.** See the table below.

| group | losing claim | adjudicated | authority |
|---|---|---|---|
| `green hills software` (L04-003 vs L11-021) | "Subsidiary of BAE Systems (acquired 2018)" | **FALSE** — privately held, founder-established 1982, Goleta CA; L11 correct. L04 had hedged it "verify current status" | ghs.com corporate profile |
| `applus idiada` (L09-028 vs L13-022) | "taken private 2024 by Amber Equity" | **FALSE** — TDR Capital + I Squared Capital consortium; €12.78/share, ≈€1.65 bn, 70.65 % accepted, completed 2024-06-14 | Linklaters deal note, TDR release, Iberian Lawyer |
| `panasonic automotive` (L03-018 vs L10-028) | "wholly owned by Panasonic Holdings" | **FALSE** — Apollo funds took majority; Panasonic Holdings disclosed completion of the share transfer **2024-12-02**, retaining a minority | Panasonic Holdings IR disclosure, Apollo release 2024-03-29 |
| `dspace` (L07-036 vs L11-006) | founded 1985; "founded by Prof. Jurgen Abel" | **1988**, Herbert Hanselmann + three research associates, Institute of Mechatronics, University of Paderborn; the 2025-04-29 Hanselmann-family generation change (L11) is corroborated | Wikipedia/dSPACE release |
| `asam e.v.` (L05-023 vs L12-045) | founded 1990 | **1998-12-01**, Stuttgart (e.V. registration); 1990 = predecessor-initiative era, not the association | ASAM/Wikipedia |
| `misra` (L08-019 vs L12-051) | 1994 vs 1998 as *the* founding year | both are **events**: November 1994 = first MISRA guidelines ("Development guidelines for vehicle based software"); 1998 = MISRA C:1998 (© MIRA 1998). Name = Motor Industry **Software Reliability** Association; custodian = The MISRA Consortium Limited | misra.org.uk history |
| `u-blox` (L07-018 vs L10-016) | ticker `SIX: UBXN`; founded 1997 | ticker **SIX: UBN**; founded 2006 (1997 = predecessor lineage) | lane cross-check; carried into dossier list |
| `forvia` (L03-013 vs L10-029) | ticker `FOR`; single founding year | Euronext Paris **FRV**; 1997 = Faurecia, 2022 = Forvia group/name — two events, keep both | Euronext listing symbol |
| `visteon` (L03-011 vs L10-003) | founded 2010; venue dispute NASDAQ vs NYSE | founded **2000** (Ford spin-off), Chapter 11 emergence 2010-10-01 with relisting on Nasdaq Global; a **later NYSE migration** is referenced in company material — the venue claims are period-dependent, not contradictory. Migration date left unresolved | SEC spin-off prospectus, PRNewswire emergence release |
| `tasking` (L03-031 vs L11-014) | parent "NOT VERIFIED" in both lanes — the campaign's named gap | **Closes: FSN Capital** signed to acquire 100 % of TASKING (announced 2020-12-16); TASKING announced acquisition of **LDRA** 2025-02-12. Founding 1977 vs 1978 still unresolved | FSN Capital release, Embedded.com |
| `ptc codebeamer` (L07-038 vs L11-018) | owner_org "PTC Inc." (stale) | **L11 is right and it is material: Schneider Electric agreed on 2026-10-05 to acquire PTC for ≈$22.6 bn ($205/share, all cash), shareholder vote 2026-12-17, closing targeted Q3 2027** — the owner of record for a mainline automotive ALM tool changes inside this register's lifetime | PTC news release, Reuters via Euronext |
| `qnx` (L03-030/L04-001 vs L13-054) | `kind: "analyst"`; `founded: 2025` | both wrong — QNX is a **vendor / division of BlackBerry Limited**, founded **1980**; 2025 is an entity-reorganisation artefact, not a founding | all three lanes agree on ownership; only L13 mis-tags the kind |
| `nxp` (L05-015 vs L06-012) | "formerly tencent/prochip-adjacent" | name drift: the 2017 $17.6 bn bid was **Protium Capital** (Tencent-backed) with KKR and Silver Lake, withdrawn 2018. "Prochip" does not exist. Foxconn stake left explicitly unverified | deal record |
| `covesa` (L05-002 vs L12-040) | "industry consortium under the Linux Foundation umbrella" | **unsupported** — GENIVI Alliance renamed itself COVESA in **October 2021**; it is its own not-for-profit member alliance (collaborates with AGL; AGL ≠ parent). L12's self-description stands | COVESA/Wikipedia |
| `sony honda mobility` (L01-034 vs L18-001) | `maturity: ramping` | **L18 governs: `discontinued`-class status**, following the 2026-03-25 AFEELA programme cancellation already recorded in the L18 and L01 sections. Canonical id stays L01-034 with L18's status | L18 lane verification |

**Two conflicts I could NOT settle, kept open rather than averaged.** `inceptio technology`: L02 says
private (G7/GLP/Nio Capital backing), L16 says public via a 2024/2025 HKEX listing — the HKEX newly-listed
register was not consulted this session, so the register carries **both with `basis: unresolved`** and the
question moves to the dossier wave. `aumovio se` headcount: the issuer's own site carries **two** figures —
circa 82,000 (IR headline, 2025) on the front page and circa 87,000 on the Spin-Off page — while L10
asserts 95,000. Canonical value **82,000 (2025, IR headline)** with the second site figure in the note and
95,000 recorded as pre-demerger Continental Automotive divisional scope rather than the listed entity. Even
a company's own investor site is not one number, which is the register's evidence for requiring `as_of` per
field rather than per record.

**`peak system technik`, `intrepid control systems`, `absint`, `horiba mira`, `autoware foundation`,
`woven by toyota`, `isuzu`, `traton`, `volvo group`, `daimler truck`, `coretura`, `kodiak`, `valeo`,
`paccar`, `nxp`, `nvidia`, `sae`, `jaspar`, `hirain`, `versigent`, `zf`, `etas`:** canonicalised by the
ownership rule with richest-value retention. Notable: `volvo group` — L01's `VOLVR-B.ST` mixes a US symbol
with a Stockholm suffix, so L16's `OM: VOLV B` is kept; `coretura ab` — L01 filed the Volvo Group / Daimler
Truck JV as an `oem`, L03 as a `platform`; it is neither an OEM nor a platform, it is a joint-venture
supplier, and the `kind` becomes `vendor` with `kind_seen: [oem, platform]`.

**Non-merge decisions (three groups that are not duplicates at all).** `tuvt` (L13-051 + L13-061) is **two
companies** collapsed into one normalised slug: Cologne/1872/registered association = **TÜV Rheinland eV**,
Munich/1866/TÜV SÜD AG = **TÜV SÜD**. Both records stay, both slugs get renamed — a normalisation artefact,
not a merge candidate, and the reason the plan file keeps `duplicate_of` separate from `name`.
`alloy kore` (L04-018 entity vs SW-L04-005 software) is a company and its product: keep both, link
`product_of`. `eclipse velocitas and eclipse chariott` (SW-L05-046) is **two projects inside one record** —
the group exists because a lane wrote a compound name; split it at merge.

**Persons (8 groups, incl. 1 PENDING-AFFILIATION).** Differences are employment-window and granularity, and
`former[]` must merge by **union, never adjudication**: Kate Stewart P-L04-001 records Automotive-Grade
Linux/LF, P-L14-005 records SPDX co-founder — both true and non-exclusive. `peter bosch`: `org` =
**CARIAD SE**, with `CARIAD Inc.` recorded as its US subsidiary rather than a competing claim.
`james kuffner` is an **in-lane duplicate**: P-L01-002 retired in favour of P-L01-003, which carries the
exact window (CEO 2021–October 2023), the TMC advisory-fellow follow-on and the 2025-05-30 retirement.
`doug field` keeps L01's departure month (April 2026) over L14's "departing". Remaining person pair
`dan cauchy` (L04-004/L14-022) holds as PENDING-AFFILIATION until an affiliation field proves same-human.
`SW-L10-009` (duplicate id inside L10) is an id collision, not a name duplicate: renumber to `SW-L10-009b`.

**Net effect on the register.** Of 58 groups, **15 carry a source-checked correction**, 3 are non-merges,
1 is an id collision, 1 stays PENDING-AFFILIATION, 2 stay explicitly unresolved, and the remaining 36 are
canonicalised mechanically by lane ownership + richest-value retention. No lane file was modified: the
corrections are applied by the register build, so the lane extracts (not carried into this repository) remained a faithful record of what each lane
found — including what it got wrong.

**Non-claims.** Every "FALSE" above is an adjudication against one external source read today, not a
multi-source audit; the dSPACE, NXP, PTC, MISRA, ASAM, COVESA and Panasonic rows are single-source-plus-
corroboration, and the PTC shareholder-vote *outcome* (2026-12-17) and the Visteon exchange-migration date
were not verified. `dedupe-plan.json` records the mechanical decisions only; the fifteen class-5 corrections
live in this section and must be re-applied if the plan is regenerated. Field-level diffs for every group are
in `registers/dedupe-review.md`, which is regenerated output — do not hand-edit it.

## L12 — Standards, regulation and the open-source registrar · LANDED 2026-12-26 ~20:20 local

**Written from the register, not the lane's notes.** The L12 lane extract (`registers/build-stats.json`) = **69 rows (17 entity / 52 software /
0 person)**, confidence 49 high / 19 medium / 1 low. the L12 lane notes are still the 33-line opening stub whose
narrative headings literally read "(to write at the end)", and the lane's completion notification was its
*first* message ("Both files created. Now beginning research") rather than a report — the only self-report in
the wave that did not describe the file. Everything below is therefore read off the rows, and every claim
here carries L12's own source-disclosure language rather than mine.

**What this lane uniquely owns: the legal corpus as documents, and the registrar as data.** No other lane
filed UN Regulation **No. 185** (type approval for automated driving systems), **UN GTR No. 26**, the four
2024–2026 **GB** standards, or a machine-readable count of Eclipse projects. L12 also filed the ISO/TC 22
subcommittee structure (`SW-L12-007`), `ISO 26262:2018` Parts 1–12, `ISO 21448:2022`, `ISO/SAE 21434:2021`,
`ISO 24089:2023`, `ISO/PAS 8800:2024`, and the EU block: **2019/2144** (general safety), **2023/2854** (Data
Act), **2024/1689** (AI Act), **2024/2847** (Cyber Resilience Act) — plus **SAE J3016**, **UL 4600** and the
**AVSC** as its owner. L02 holds the China *market*; L12 holds the China *text*: `GB 44495-2024`
(cybersecurity), `GB 44496-2024` (software updates), `GB 44497-2024` (ICV), **`GB 44721-2026`** and
**`GB 47955-2026`**, `GB/T 40429-2021` (driving-operation classification), the national technical committee
`L12-062`, the Beijing `NI+C` `L12-064`, CCSA `L12-065` and the C-V2X/vehicle-road-cloud stack `SW-L12-066` —
recorded with **`license: closed (full text not accessible)`** or `registration required`, which is itself the
finding: the Chinese automotive-software corpus is cited by every other lane and readable by none of them.

**The lane's biggest single fact is a date: UN R185 was adopted at the WP.29 June 2026 session (secondary
press: 24 June 2026), with GTR 26 adopted in the same session.** `SW-L12-015` records **zero production
approvals as of 2026-12-26**, EU and Member States voting in favour, Commission implementing text in
preparation (`Ares(2026)9546590`), first approvals expected 2027 — and the UNECE press page returned **403**,
so the date rests on one secondary site corroborated by EUR-Lex. `SW-L12-016` supplies the structural point
that the whole market-intelligence layer needs: **R185 gives immediate type-approval reciprocity among 1958
Agreement parties; GTR 26 is a technical base that must be transposed nationally, and no national
transposition is verified.** So "worldwide harmonised ADS approval law" is false on the register's own
evidence — identical registration law does *not* follow automatically.

**Second, and the one that changes the open-source answer: Eclipse S-CORE reached 1.0 on 2026-12-15**
(`SW-L12-005`; 0.10 in Nov 2026, 0.5 alpha/beta Nov 2025) — founded 2024 by **Accenture, BMW, ETAS,
Mercedes-Benz and Qorix**, now 30+ companies, Apache-2.0, reference integration on **QNX** and a **Qualcomm
mCU/SoC** platform, and explicitly **no certification for the stack**: the project ships safety *evidence
artefacts* and the adopter remains responsible for ISO 26262 compliance (the lane quotes that as an explicit
statement in the 1.0 release). Its own risk call: *"a 1.0 platform released Dec 2026 is a moving target for an
SOP needing a frozen baseline."* Read against the L05 finding on CAPI, the two flagship open core stacks fail
in **opposite** directions — **AUTOSAR published code without rights; Eclipse published rights without a
certificate** — and neither publishes the thing a programme actually buys. That is a MASTER §2 headline.

**Third: the registrar was used as data, not as a logo wall.** `SW-L12-067` is a snapshot of
`projects.eclipse.org` taken 2026-12-26, **600 project records across 30 pages**, from which the lane derives
the campaign's hardest number: **S-CORE 1.0.0 with 279 contributors and 63 committers is the only SDV-tagged
project with triple-digit contributor counts**; Zenoh 1.9.0 and openPASS 1.2.0 (28 committers) follow;
Apache-2.0 is the dominant licence across the SDV-tagged set; and `Eclipse S-CORE Verified` is the *only*
project in the snapshot with a safety-case orientation plus a separate verification-tracking project. L12
also states the limit honestly: those counts are the Eclipse dashboards' **elected-member lists**, which
undercount GitHub authors — they measure *governance participation, not usage* — and empty
`latest_release_name` fields are the stronger signal, because a release must be registered to appear.

**Fourth: two stagnation findings that qualify other sections of this ledger.**
`SW-L12-050`: **ASAM SOVD has had no numbered second release since 1.0.0 (2022-06-30)** while OpenODD reached
1.0.0 only 2025-04-03 — the lane's wording is "an aspirational interface that Eclipse implements and OEMs
cite, rather than one that is shipping in fleets". My L07 section treats SOVD/ISO 17978 as the live attempt to
close the vehicle-data gap; that stays true as a *standardisation* statement but must not be read as
deployment, and it is now recorded here as a **carried caveat, not a retraction**.
`SW-L12-002`: **the current Adaptive Platform release is R26-11** (prior R25-11, R24-11, R23-11), verified by
URL on autosar.org via the AP SWS pages for IntrusionDetectionSystemManager, Firewall, RawDataStream,
TimeSynchronization, VehicleUpdateAndConfigurationManagement and AutomotiveAPIGateway plus EXP docs for
IdentityAndAccessManagement, MACsec, IPsec and DDSSecurityIntegration. This **supersedes the implicit baseline
in my L05 section**, which is anchored on R25-11 events; those event statements remain correct, but the
register now pins R26-11 as current. L12 also preserves L05's discipline point: *AUTOSAR publishes no
production-adoption counts*, so any "Adaptive is in series" claim needs an OEM or Tier-1 source.

**Corroboration worth having, because it strengthens a headline rather than contradicting one.** L12 reached
the CAPI rights question independently of L05 and from a different artefact: `SW-L12-065` records CAPI 1.0.0
announced **2026-08-20**, "source code accessible to all AUTOSAR partners; **the announcement does not state an
OSI-approved licence, which is a material unknown**", kick-off-to-release in one year, the first major
implementation contribution from **iSOFT**, and — the new part — that the **China Hub's Q3 and Q4 2026
newsletters were built around the CAPI 1.0 launch plus a CAPI strategic white paper**, i.e. the hub is used as
a distribution channel for a standard whose licence is unstated. Two lanes, two artefacts (branch-tip LICENSE
text vs launch announcement), same conclusion.

**Also from this lane, at record-level confidence:** `MISRA C:2025` is the current edition and the genuinely
newsworthy item is **Addendum 6, a mainstream automotive coding-guideline body formally reasoning about Rust
applicability** — with the change list (4 rules added, 2 removed, 1 disapplied, 13 modified vs C:2023) sourced
from **Parasoft**, a commercial implementer, and therefore held at *medium* confidence inside an otherwise
high-confidence record. `SW-L12-054`: **Euro NCAP's 2026 protocols** (announced 2025-11-26; Overall v10.0,
Assisted Driving v11; a 50 % minimum in Driving Collaboration; speed-limit accuracy verified **on real roads
rather than in a lab**) are "not a certification" yet gate marketing claims, so OEMs treat protocol
milestones like regulatory dates — which is why L12 nominates **R185 and Euro NCAP as the two 2024–2026
changes that most altered the evidence a programme must produce**. `SW-L12-043/044`: **AGL runs two release
lines on different Yocto bases at the same moment** — `Vibrant Vimba 22.0.0` (announced 2026-10-20, Yocto
Wrynose 6.0.2, rolling) and `Ultimate Unagi` (Scarthgap-based, ~2-year support) — a real integration decision
for anyone adopting "AGL", and **SoDeV** (initial Dec 2025, developer availability 2026-05-14) is contributed
by **Toyota, Honda, Mazda, Panasonic Automotive, AISIN and Renesas**, which is the clearest evidence that the
Japanese OEM axis still invests in a Linux Foundation home rather than a European one. `SW-L12-041`: **VSS 6.1
under MPL-2.0** is the only cross-body artefact in the wave consumed by COVESA, Eclipse SDV (Kuksa), AGL and
— per COVESA — AUTOSAR, plus MathWorks/ETAS/Elektrobit tooling, with the caveat that version *and* licence
come from the same generated-docs host and are therefore **one source**. `SW-L12-031`: **Eclipse TSF is at
v0.5.0, registered under `technology.tsf` rather than `automotive`, with 11 committers** — "a 0.5.0 version
means no stability promise, so claimed production use warrants scrutiny." `SW-L12-027`: **ISO/PAS 8800:2024
was published 2024-12-12** (resolving a pending question from my directive), it is a **PAS not a full
International Standard**, it confers no certificate, and no OEM-publicised conformity claim could be found.

**Corrections this lane caused elsewhere in the ledger** are consolidated in the duplicate-adjudication
section: L12's `asam e.v. founded 1990` lost to **1998-12-01** (Stuttgart e.V. registration); L12's
`eclipse zenoh / threadx / ankaios / uprotocol / opensovd / velocitas` versions are *registrar* values that the
method rule now keeps alongside L05's repository tags rather than averaging; and L12's `not-for-profit
member-driven technology alliance` self-description **defeated** L05's "under the Linux Foundation umbrella"
for COVESA. L12 also lost nothing on `sae international` (`std_body` vs `community`) — that is a vocabulary
split, not an error.

**Register-consequence items (schema-v2), measured across all 18 lanes rather than asserted from this one.**
`owner_id` is *defined* estate-wide but unevenly used: **275 of 511 software records (53.8 %) carry it** — L12
is 52/52, while L17 carries 1, L13 4, L18 7, L03 10, L06 12 — so the register build can resolve just over half
the software→entity edges by explicit link and must fall back on name matching for the remaining 236, which is
precisely where the 58 duplicate groups came from. The revenue column is worse and is now quantified: of **571
`revenue` objects in the census, 0 state a unit, only 69 carry a figure, 502 (88 %) are empty placeholders
whose only content is a `basis` string, and 74 carry a year**. That single measurement explains all 23 of the
fake revenue/headcount conflicts in the dedupe pass, and it means the "market size" axis of MASTER §1 is a
schema failure rather than a research gap. Schema-v2 therefore needs: mandatory absolute-unit integers with
`period` + `fiscal_year` + `currency` on `revenue`; a ban on empty-object assertions (use `null`); a controlled
`kind` vocabulary plus a multi-valued `kind_seen`; `maturity` scoped by record type; `former[]` merged by
union; and `owner_id` promoted to a required field on every software record. L12's out-of-sequence numbering
(`SW-L12-065` CAPI appended after `SW-L12-066`) is unique, so no re-keying is needed. It filed **zero person
records**, so the people layer rests entirely on L14.

**Non-claims.** L12 produced no entity-vs-person cross-references and no non-Western corporate records beyond
the Chinese standards bodies, so it cannot corroborate L02's or L18's market claims; the ISO catalogue was
**never reachable** (iso.org blocks automated fetch), so the `83303` id for PAS 8800 is *inferred from an iTeh
sample PDF URL* and every ISO/PAS/26262 citation built on this lane must say "not confirmed against the ISO
catalogue"; the UNECE press page 403'd, leaving R185's exact 24-June date single-source; S-CORE, TSF, Kuksa,
Muto, iceoryx, OpenSOVD and Velocitas figures come from **the Eclipse registrar alone (src count 1)**, so
"registrar says" is the strongest form available; and the two ISO/GB records with the highest downstream value
for the dossier wave — **Eclipse S-CORE's 1.0 release evidence and the GB 44721/47955-2026 texts** — are
carried as unverified-by-me until a primary fetch is done.

## Register build — 1,332 rows to 1,263 records · LANDED 2026-12-26 ~20:35 local

`tools/build.js` is new and is the only thing that turns the lane extracts into
`registers/{entities,software,people}.csv`, `registers/all.jsonl`, `registers/build-log.md` and
`registers/build-stats.json`. `registers/corrections.json` is new and holds every non-mechanical
judgement as data, each with the field, the value, the authority and the reason — the ledger above
stays the prose, this file is the machine copy, and the build aborts (exit 2, nothing written) if any
op names an id that does not exist. **No lane file was written by the build**, so each lane's record —
including its JSON faults and its own self-corrections — remains auditable.

**Headline, re-derived from disk:** 1,332 parsed rows (not the 1,330 in `registers/QC.md`; L12 gained a
row and L01:24 became parseable) → **1,263 active records** · 65 merged away into a canonical id ·
4 retired with `superseded_by` · 1 dropped · 57 duplicate-name groups merged · 2 declared non-merges.
Entity 651 · software 496 · person 116. Applied in the process: 18 field corrections, 22 id renames,
69 layer fixes, 59 confidence normalisations, 92 maturity derivations/folds, 1 reference repair,
0 dangling references.

**Four of my own pre-build dispositions did not survive contact with the rows.**

1. **L01:24 — drop, then "never drop", then supersede.** The plan note said drop the unparseable line;
   measuring showed the row is `L01-013` Stellantis N.V. (three dated sources, the load-bearing Applied
   Intuition/STLA Brain proof), so I reversed it to *repair, do not drop*. Both readings were half right:
   repairing was necessary (an invisible row cannot be seen to be a duplicate) **and** the L01 lane had
   already written the corrected replacement as `L01-042`, whose name and notes say *"supersedes L01-013 …
   register should drop L01-013 line"*. Field-by-field diff: sources, products, competes_with, founded,
   maturity, confidence, as_of, regions, customers, headcount and revenue are **identical**; hq, ownership,
   capital, programs, design_losses, sdv_role and notes are paraphrases. Final act: repair in memory, adopt
   **L01-042 as canonical** (the first duplicate group the worksheet had never seen — reported in
   build-log §12), merge the repaired `L01-013` into it additively, and move `L01-042`'s instruction out of
   its name into `register_note`. The repair rule needed two attempts: a lazy `[^{}]*?` class crossed into
   `design_losses` and rewrote an array element into `"2025":"..."`, i.e. a *worse* fault than the one being
   fixed; excluding the quote from the value class made it match exactly once.
2. **`L01-039` Apple — direction reversed.** The plan said retire the company row in favour of the
   project row. Measured: `L01-036` "Apple Inc." is the estate's **only** Apple entity record, so retiring
   it would have deleted Apple; the company row is canonical and absorbs the project row's corrected sources.
   Same test applied to `L01-007`: the plan note had grouped it with `SW-L01-007` for retirement, and it is
   the **only BMW entity row** — only the software record `SW-L01-007` retires (into `SW-L01-024`).
3. **"Default the layer for L07's 23 and L15's 37 records" is FALSE.** Every parsed row in all 18 lanes
   carries a `layer`; L07 and L15 contribute zero non-lane values. The real offenders are L02 (43 rows
   tagged to *other* lanes), L04 (11 comma-paired layers), L12 (13 lowercase topic tags) and one L14 typo
   (`LL14`). Rule now: `layer` = owning lane, the other value survives as `layer_ref`, the topic as `layer_tag`.
4. **`dan cauchy` merged, not held.** The worksheet parked it as PENDING-AFFILIATION because no affiliation
   field proved same-human. Re-measured: `P-L04-004` (org "Automotive Grade Linux (The Linux Foundation)",
   role "Executive Director") and `P-L14-022` (org "The Linux Foundation", role "Executive Director,
   Automotive Grade Linux; General Manager") *do* assert the same affiliation and office, which is the proof
   the rule asked for. `former[]` is unioned, never adjudicated.

**Two builder bugs produced 1,286 phantom findings, and both are recorded because the failure mode is
general.** A whole-string reference test reported **85 dangling `products`/`competes_with` references**;
extracting the leading id token shows they are all of the form `"SW-L02-001 Xuanji architecture"` — an id
plus a label in one string — so **exactly one** reference was genuinely broken (`SW-L02-026b`, a stale
pointer to Horizon SuperDrive, now `SW-L02-027`). Separately `sources_n` was only computed inside the merge
path, so the first run reported **1,201 zero-source rows**; the true figure is **1 of 1,263**. An
unreadable conflict and an artifactual count are worse than no report, because they still demand a human's
attention and can be believed.

**The one row a lane flagged for deletion produced the build's only new fact.** `L03-025` Akebono Brake
Industry carried "verify-or-delete … do not let a flagged record into the CSVs silently". Verification
kept the row (its negative finding — a friction/hardware Tier-1 with no SDV software line — is worth more
than a deletion) but changed two things: the Tokyo securities code is **7238**, not 5977 (JPX listed-company
search), and Akebono is **nine days into a change of control no lane recorded** — Samvardhana Motherson
International announced 2026-12-16/17 a ¥64/share tender for 137.76 M common + 13,700 preferred shares held
by Japan Industrial Solutions Fund II (≈¥30 bn; equity reported at ≈¥38.6 bn / $242 M). Founding year went
to `null` instead of an average: the lane's 1926 has no basis in the row and two December deal reports say
1929, and the issuer's own profile PDF was not read this session. `SW-L06-014` is the register's only
zero-source row; it is a lane's synthesis rather than an artifact observation, so it is typed
`record_class: synthesis`, held at `medium`, and flagged `needs_source` rather than deleted — grepping the
L06 section shows the register is the only place that answer exists.

**Non-claims.** The build is not new evidence: every `set` traces to the table in the section above or to a
JPX/deal page read today, and the merge step is additive rather than truthful — a canonical record inherits
its owning lane's errors unless a correction named them. `maturity` is missing on 499 of 1,263 active
records and 8 prose values stayed `unmapped-axis` rather than being coerced, because for regulations and
funding rounds the field is not on the product axis at all; that is a schema-v2 item, not a defect to hide.
`build-log.md` and `build-stats.json` are regenerated output — do not hand-edit; `registers/QC.md` is kept
as the earlier wave-1 measurement, uncorrected, and this section supersedes its row count.

## Dossier wave — 60 dossiers read back into the register · LANDED 2026-12-26 ~21:40 local

**The dossier wave's real product is not 60 Markdown files, it is the 52 register corrections those files
forced.** The census was written by 18 lanes that each saw one slice of the estate and cited what a search
engine surfaced; the dossiers read the primary documents behind those slices — certificate registers, EDGAR
filings, the BSI register, GitHub release assets, a vendor's English page set beside its Chinese page. The
primary documents disagreed with the census repeatedly, and the register stayed trustworthy only because the
disagreements were entered as data rather than argued about in prose.

Measured state at the moment this section was written. `node tools/build.js` and `node tools/dossiers.js`
were re-run after every landing, and both are re-runnable, so nothing here is carried forward:

```
parsed=1332 active=1259 retired=4 dropped=1 merged_groups=60 xrefs=70 corrections=70 not_merged=2 unresolved=4 refs_dangling=0
dossiers: files=60 complete=58 stubs=2 (D42, D43) conflicts=36 problems=13
active records: 650 entity / 493 software / 116 person · confidence 409 high / 708 medium / 142 low
source coverage: 1,258 of 1,259 active records carry >=1 source · 738 carry >=3
```

**Final state, after the rescue lanes, the self-corrections and the register self-audit (same day, later):**

```
parsed=1332 active=1259 retired=4 dropped=1 merged_groups=60 xrefs=70 corrections=98 not_merged=2 unresolved=4 refs_dangling=0
dossiers: files=60 complete=60 stubs=0 conflicts=40 problems=5
active records: 650 entity / 493 software / 116 person · confidence 409 high / 708 medium / 142 low
source coverage: 1,258 of 1,259 active records carry >=1 source · 741 carry >=3
```

`active`, the kind split and the confidence split did **not** move between the two blocks; what moved was the
correction count (70 → 98 field-level ops from 97 records), the dossier completion (58 → 60) with its problem
list narrowing **13 → 7 → 5** (see the two dated sections at the end of this file) and source depth
(738 → 741, from the dossier waves' `sources_append`). Both blocks are reproducible with the two commands above,
which is the only reason publishing a superseded one is safe.

The section above this one reported **1,263 active** and **403 high-confidence**. Both are superseded, and the
difference is worth stating rather than smoothing. 1,263 → 1,259 because **three cross-name duplicate pairs**
were adjudicated by id and merged — Apex (`SW-L09-037` → `SW-L05-019`, `L09-054` → `L05-013`) and Eclipse
S-CORE (`SW-L07-025`, `SW-L12-005` → `SW-L05-006`) — which the automatic merge cannot see because it fires
only on exact normalised-name equality; a fourth S-CORE row, `SW-L12-037` "Eclipse S-CORE Verified", was
checked and deliberately kept separate because the Eclipse registrar lists it as its own project. The
confidence movement is +6 net, of which four rows are attributable to dossier corrections (`SW-L02-028`
medium → high on a published grade table; `SW-L05-036` and `SW-L06-014` high → medium; `SW-L01-020`
medium → low). The residual is **not attributable from disk any more** — regeneration overwrote the wave-1
per-layer snapshot, which is the standing argument for publishing counts revision-pinned instead of as prose.
`registers/build-stats.json` and `registers/dossier-index.md` are generated output and are the authority over
any number typed in this file or in `LANDSCAPE.md`.

Five outcomes of the wave matter more than the field edits. Two census **headline narratives inverted** (Green
Hills, SemiDrive). One product was found **discontinued while its own README still badges it maintained**
(Eclipse Chariott). One framework had **the wrong registered name and an assessor claim no document supports**
(Eclipse TSF). A whole **chronology block** — SOVD, A-PHY, AUTOSAR revisions, UN R155/R156/R185, GB
44495/44496 — had been dated from secondary sources and is now dated from primary ones. And **four of the
campaign's own tooling defects surfaced while doing it**, recorded below because they each silently hid
something.

### The corrections, as data


| id | D | fields touched | what the dossier established (source in parentheses) |
|---|---|---|---|
| `L04-003` | D02 | capital | D02 5: the row's ownership field was already corrected from L11-021, but capital still asserted 'Acquired by BAE Systems in 2018'. No such transaction exists in any source read; exida names the manufacturer as 'Green Hills Software LLC, Santa Barbara, CA' with no parent. Probable origin of the myth  *(ghs.com/corporate (fetched 2026-12-26); exida certificates GHS 1411049 C003 / GHS 1105010 C001-C002)* |
| `L04-002` | D03 | name hq ownership notes+ | D03 read the vendor's own legal pages: the register's 'AG' suffix and 'Obertshausen' address are both wrong (SYSGO is a GmbH in Klein-Winternheim). *(SYSGO imprint/legal pages read 2026-12-26)* |
| `SW-L04-006` | D03 | version certification notes+ | D03 resolved the census's own EAL 3+/5+ open question from the BSI register: cert id, TOE build strings, assurance augmentations and validity are published. The '6.x marketing generation' had no public evidence and the version field carried it. *(BSI certificate register entry BSI-DSZ-CC-1146-2022 (read 2026-12-26); PikeOS product page)* |
| `SW-L04-008` | D02 | version certification standards notes+ | D02 read the exida certificates: the certified INTEGRITY line is 20.1.4/19.1.6 (not '11.x'), and the ISO 26262 grade is 'ASIL C Capable', not ASIL D. ASIL D belongs to mu-velOSity (SW-L04-010). This inverts a headline the census carried. *(exida certificates GHS 1411049 C003, GHS 1105010 C001/C002 (rev 5.0, 2026-10-07); Safety Manual V20.1 Rev A)* |
| `SW-L04-010` | D02 | notes+ | D02 confirms the ASIL D marketing lives on this product, and that no assessor name, certificate number or kernel version is public for it. *(GHS release 2025-04-02 (TI AM26x); NXP blog 2026-12-17; D02 search pass)* |
| `SW-L04-047` | D03 | certs notes+ | D03 read the EN 50716 claim in context and the BSI record: EN 50716 (railway signalling control equipment - software) is a real standard and appears in an assessor's certificate list, so the census's 'typo' caveat must be retracted. *(BSI-DSZ-CC-1146-2022; exida certificate set GHS 1105010 C002 (EN 50716:2023))* |
| `L03-030` | D01 | capital founded notes+ | D01 found the dated primary source that the row deliberately left unstated ('the historic acquisition ... is deliberately not stated'), and it fixes both the acquisition and the founding year in one document. *(RIM/Harman Form 6-K exhibit pr041310.htm, accession 0001070235-10-000016, press release 2010-04-09)* |
| `SW-L05-034` | D08 | certification license notes+ | D08 narrows the census's 'no certificate numbers published - single-source': the assessor, date and a scope narrative ARE public (in Chinese), the identifiers are not, and the certificates are posted as JPG images only. D08 also finds the EN and CN pages of the same product id disagree. *(hirain.com news pages published 2020-10-10 (10:06 product cert, 10:12 Tianjin plant); en.hirain.com product pa)* |
| `SW-L02-034` | D08 | notes+ | D08 confirms zero safety wording on the AP page and that R19-11/R22-11 belong to the AP product only. *(www.hirain.com EAS.AP product page 484 (fetched 2026-12-26))* |
| `SW-L05-038` | D27 | certification notes+ | D27 falsifies the census's 'no public certificate ID': five certificates are listed with product, standard, issuer and date. It also dates the corporate rename the record does not mention. *(TrustMotion 'Certifications & Compliance' page (fetched 2026-12-26); NXP completion release 2025-06-17; rename)* |
| `SW-L05-048` | D27 | owner_org notes+ | D27: the merged TTP record attributes the protocol to the wrong corporate body today - TTP is sold by TTTech Computertechnik AG out of an aerospace product tree, not by the NXP-owned automotive entity. *(tttech.com /know-how/time-triggered-protocol-ttp (footer 'c 2026 TTTech Computertechnik AG'); trustmotion.com )* |
| `SW-L06-011` | D28 | notes+ sources_append | D28 read the acquisition release directly; the census record describes the oligopoly without the then-current ownership event. *(Siemens/Lauterbach press release 2026-11-10 (reference HQCOPR202611097495EN))* |
| `SW-L12-010` | D46 | version notes+ | D46 fixed the unverified publication month and found the amendment. *(D46 4 (ISO catalogue/announcement pages))* |
| `SW-L12-012` | D46 | notes+ | D46 carries the live amendment state that the record's 'Amendment 3 / Supplement 3' version string misses. *(D46 4 (GRVA/WP.29 session reports, VamiSec 2026-11-23 secondary))* |
| `SW-L12-013` | D46 | adoption notes+ | D46: the adoption field stopped at the 2024-07-07 date and missed the 2026-07-07 step for all new complete vehicles plus the 01-series binding date. This is the row that most programs rely on. *(D46 4 (UNECE R156 01-series; EU 2019/2144 dates; VamiSec 2026-11-23))* |
| `SW-L12-027` | D48 | adoption certification notes+ | D48 falsifies this row's 'no OEM-publicised PAS 8800 conformity claim could be found' - a named OEM with a named third party and a date exists. The distinction that survives is process-vs-product. *(SGS-TUEV Saar GmbH news 2025-06-22 (full text read via the branch mirror; sgs.com returns 403) + SGS group ann)* |
| `SW-L12-050` | D14 + D40 | version notes+ | Two independent lanes reached the same conclusion: SOVD is NOT frozen at 1.0.0 (2022-06-30). ASAM SOVD 1.1.0 is available (Dec 2025), ISO 17978-1/-2/-3:2026 are published, ISO/AWI 17978-4 opened 2026-08-18 and work item P_2025_05 targets SOVD 1.2.0. Wave 1's 'stagnant' verdict and this row's version *(asam.net standard pages and ISO catalogue entries read 2026-12-26 (D14); D40 12)* |
| `SW-L05-025` | D14 | version notes+ standards | D14 measured the org: zero registered Eclipse releases, first code release 2026-11-30, bus factor ~1, and UDX effectively absent from the code - the real lock-in is ODX -> MDD, an unpublished proprietary intermediate. *(eclipse-opensovd GitHub repos + Eclipse project API, read 2026-12-26)* |
| `SW-L05-046` | D15 | version notes+ | D15 found three disagreeing version registers, one of which is an untraceable artifact, and measured real activity on the default branch. *(GitHub eclipse-velocitas releases/tags + PyPI velocitas-sdk + Eclipse project API, read 2026-12-26)* |
| `SW-L12-031` | D16 | standards certification notes+ | D16 falsified wave 1's 'exida / ASIL D kernel elements' note by measurement (the strings do not occur in the docs corpus at all) and by identity: the reported exida ASIL D is Codethink's own ISO 26262 ASIL D TOOL certification. The registered project name is also wrong in this row. *(TSF docs corpus (416 k chars), gitlab.eclipse.org repo + releases, d-fine case study 2026-02-24, read 2026-12-)* |
| `SW-L05-006` | D13 | version certification notes+ | D13 found the campaign's only genuine assessor statement about an open stack and it is negative: 'Safety Package(s) not completed', 'not fully conformant with the defined quality process', 'the software is not seen as SEooC as there is no one overtaking the product liability'. It also established th *(exida report R087 (Project 19/02-152_2025, V4 R0, 2026-11-23); Eclipse SDV registrar release 2026-12-14; press)* |
| `SW-L02-028` | D60 | certification standards version confidence not | D60 read the vendor pages verbatim and found two FALSE NEGATIVES in this row: the pages DO state AEC-Q100 grades and DO state ISO 26262 ASIL B per tier, and volume started 2021, not 2022. Left as written, wave-3 synthesis would have asserted that Chinese cockpit silicon publishes no qualification da *(semidrive.com X9 and X10 product pages (read 2026-12-26))* |
| `SW-L02-026` | D60 | notes+ | D60 read the page DOM directly: Journey 6 carries NO AEC-Q100 grade, NO ASIL wording, NO process node and NO 6P TOPS figure in the DOM - only a textual AEC-Q104 claim for the 6E/M SiP minimum system. So the SemiDrive/Horizon difference is per-vendor disclosure practice, not a China-wide silence. *(Horizon EN Journey 6 product page (read 2026-12-26))* |
| `SW-L15-003` | D31 | apis notes+ | D31: the STMicroelectronics/Hilscher origin story carried here (and repeated on entity L15-012) has NO support in the material read, and the association's own parameters contradict this row's. The provider list is Rosenberger, Weidmuller, KLG Smartec; the only implementation lineage found is Kyland  *(AUTBUS association pages (EN + CN), Rosenberger/Weidmuller/KLG Smartec listings, D31 read 2026-12-26)* |
| `L15-012` | D31 | notes+ | The 'ST invented the bus' claim was carried on the ST entity row too; D31 found nothing supporting it. *(D31 read of AUTBUS association material, 2026-12-26)* |
| `SW-L05-040` | D31 | notes+ adoption | D31: the row's hedges are now out of date in BOTH directions, and it carries two naming errors for the Chinese vendor. *(association technology page; 2024-09-19 news; C财联社 2025-04-22; CAAM 2025-12-18 project opening; 2026-04-28 Aut)* |
| `SW-L15-024` | D50 | version notes+ | D50: the row's 'v2.0 announced 2024-09-27' date is wrong and 'latest = v2.0' is stale; MIPI's own page dates v2.0 to July 2024 and lists v2.1 (September 2026) as current. It also disambiguates the 32 Gbps figure, which the row deliberately avoided. *(MIPI A-PHY page read 2026-12-26)* |
| `SW-L15-001` | D49 + D59 | adoption | Two lanes independently reached the same state: a named production platform now exists, but only from one analyst source with no OEM primary confirmation or teardown. *(Single analyst source (SBD, 2026-08) naming BMW iX3; NXP release 2026-02-24)* |
| `SW-L05-039` | D49 | license notes+ | D49: 'specifications freely downloadable PDFs' is materially incomplete - the click-through licence restricts use. *(OPEN Alliance specification download flow, read 2026-12-26)* |
| `SW-L10-016` | D30 | name standards notes+ | D30: the title's '5G NR sidelink' is not supported by the Chinese regulatory record (LTE-V2X PC5 only), and the row omits the two architectural layers that actually differentiate the stack. *(MIIT 2024-12-18 instrument; MIIT 2022-08 study framing; T/CCSA 961-2026; GB/T 47324-2026)* |
| `SW-L12-066` | D30 | standards certification notes+ | D30 found dated 2026 CCSA items the row's 'YD/T 3400 series' citation misses, and confirms the no-registry finding still holds. *(CCSA standards pages as of 2026-12-26; 21jingji 2024-07-31)* |
| `SW-L02-010` | D29 | adoption notes+ | D29 falsifies two discriminator heuristics in this row and one adoption bullet. *(Huawei/Yinwang product pages and Gasgoo 2026-04-10 (Chinese) and 2026-12-26 reads)* |
| `L02-005` | D29 | notes+ | D29: the ADS 5 note mis-attributes the 896-line LiDAR and needs a status split - the brand is live on Huawei's own page, the tier is in production. *(Huawei product pages read 2026-12-26)* |
| `L02-026` | D29 | notes+ | D29 explicitly endorses keeping founded null and records what the new evidence proves and does not prove. *(developer.yinwang.com ICP record 粤ICP备2024323366号, c 2026 notice)* |
| `L02-038` | D29 | maturity notes+ | D29: several HIMA models are now confirmed shipping with prices, so programme maturity rises while OEM attribution for 尚界/尊界 stays secondary; and 五菱华境S sits outside the 五界 count, breaking the tally. *(Huawei/HIMA model pages with prices, read 2026-12-26)* |
| `SW-L02-046` | D29 | notes+ | D29 recommends labelling the L3 line as a region-gated capability claim and naming which approvals actually exist. *(MIIT L3 grants Dec 2025; Huawei statements 2026-12-26)* |
| `SW-L05-036` | D25 | confidence apis standards notes+ | D25: 'NvStreams (deprecated predecessor)' is contradicted by NVIDIA's own current pages; the record's high confidence overstates a claim whose certificate reference is absent; and no AUTOSAR conformance publication for Halos Core was found. *(NVIDIA DRIVE OS pages + 2026 Halos architecture figure read 2026-12-26)* |
| `SW-L01-020` | D25 | confidence notes+ | D25: the primary GM release does not name NVIDIA in its headline, so 'GM centralised computing on NVIDIA' must be carried as announced with press-sourced attribution. *(GM release dated 2025-10-22 (primary) vs the secondary article the row cited)* |
| `SW-L12-056` | D40 | licence | D40: the licence string in the register is wrong, and the correct one has real consequences for derivative spec text. *(modelisar / FMI LICENSE.txt in the specification package, read 2026-12-26)* |
| `SW-L12-032` | D40 | notes+ | D40 flags a category slip: the note calls the group 'the most lifecycle-mature IPC candidate', but openPASS is not middleware and has stalled ~23 months, so it cannot carry that claim. *(D40 12 (eclipse-openpass release history))* |
| `SW-L12-054` | D48 | notes+ | D48 records the access reality precisely (and it constrains what the row can claim): protocol PDFs were not decodable to text in this environment, so no clause was read from the authoritative document. It also adds the 2029 protocol cycle as a planning constraint. *(Euro NCAP press material; cdn.euroncap.com protocol filenames; D48 access log 2026-12-26)* |
| `SW-L07-010` | D46 | standards notes+ | The synthesis claim 'AUTOSAR standardised the manager and never the campaign' is now too strong: V-UCM exists and models a vehicle-level 'ready to start a software update campaign' state. The claim must be sharpened, not deleted. *(AUTOSAR V-UCM requirements R23-11 (2023-11-23) and SWS R24-11 (2024-11-27), read via D46/D45)* |
| `SW-L09-013` | D39 | licence version notes+ | D39 read the licence composition from the repo (which the row itself asked for) and measured the project health; the NVIDIA/TRI sponsorship claim did not hold up. *(CARLA repository LICENSE/NOTICE + GitHub release metadata + contributor stats, read 2026-12-26)* |
| `SW-L11-040` | D43 (in progress) | notes+ | Flagged for the ledger rather than corrected: D43's own stub header records that wave 1 created NO SCM/Helix Core product record anywhere in the 18 lanes, so 'the Helix bundle' cannot currently be evidenced from the register. Rescue dossier in progress. *(wave-1 census note retained)* |
| `SW-L05-019` | D12 | notes+ | The two lanes disagree on the certified ASIL level (D in company material, B on the current product page) and on whether LG acquired the company. Both disagreements are recorded rather than averaged, and neither number is restated as a fact. *(census rows SW-L05-019 (L05) and SW-L09-037 (L09), merged cross-name 2026-12-26)* |
| `SW-L05-006` | D29 + D30 | notes+ | Three lanes recorded the same project under three names; the register now carries one row with the registrar lifecycle nuance, the ETAS vendor commitment and the Berylls economic projection absorbed from the two losers, and the disagreements preserved in conflicts_seen. *(cross-name duplicate merge 2026-12-26; projects.eclipse.org/pages automotive.score and automotive.score-verifi)* |
| `SW-L10-013` | D55 | license version certification lock_in notes+ s | The census wrote 'adopted royalty-free FRAND'. D55 read the IPR policy: it grants irrevocable FRAND licences and the word 'royalty' never appears in a royalty-free sense, so 'royalty-free' is an invented qualifier that reverses the commercial nature of the standard. The release chronology was also a *(CCC-IPR-Policy-042424.pdf clause 6.1 (approved 2024-04-24, read in text form); CCC specification download page)* |
| `L07-040` | D56 | headcount_value headcount_unit headcount_perio | The row carried a third-party employee count and no financials. D56 found the disclosed figures, which are the estate's only public number for the OEM-class diagnostic toolchain market - and they are small and currently loss-making. *(Softing AG H1-2026 / 9M-2026 reporting (read 2026-12-26))* |
| `SW-L07-008` | D56 | bsp apis certification adoption distribution e | Six fields in this row are wrong or unevidenced, and one of them (the hardware) belongs to a competitor. The most important is the negative finding: no certification scheme for diagnostic tools exists at all. *(Softing product pages and ASAM/ISO interface names (read 2026-12-26); Softing 9M-2026 report)* |
| `SW-L07-011` | D56 + D14 | version lock_in notes+ | The census asserted 'up to current 4.x releases' with no 4.x artefact found anywhere, and 'lock-in: none by design', which the schema's copyright gate contradicts. The bigger finding is regulatory and was not in any lane. *(ASAM MCD-2 D revision history and the 2026 RMI delegated act (ST-7952-2026-ADD-1, annex read in full))* |
| `SW-L07-024` | D53 | notes+ | D53 established that the absence of pricing is structural, not a research gap, which changes how the row should be read upstream. *(GSMA SAS-UP/eSA pages; TrustCB and eSA audit-fee listings; vendor certification announcements)* |
| `SW-L07-047` | D54 | notes+ | D54 separated what is verifiable (dated third-party CC applet certificates) from what is analyst estimate (market-share reports) and from what is simply not public (the commercial split between the two portfolios). *(Common Criteria certificate listings (BSI/CB) for the automotive applets; vendor portfolio pages)* |

**Renamed this wave** (the id stays, the display name was wrong):


**Links added this wave** (a company/product or spec/implementor pair the census had as two unrelated rows):

- `SW-L04-005` → {"id":"SW-L04-005","field":"product_of","value":"L04-018","reason":"Alloy Kore the product belongs to Alloy Kore the company; the RECLASS group is resolved by linking, not merging."} — Alloy Kore the product belongs to Alloy Kore the company; the RECLASS group is resolved by linking, not merging.
- `SW-L06-011` → {"id":"SW-L06-011","add":["SW-L06-001","L07-001"],"reason":"D28: the Siemens-Lauterbach agreement (2026-11-10) makes the debug toolchain an EDA-portfolio question and couples it to the simulation lane — D28: the Siemens-Lauterbach agreement (2026-11-10) makes the debug toolchain an EDA-portfolio question and couples it to the simulation lane.

**Verification tasks opened this wave** (each now sets `needs_verification` on its row, which is a CSV column):

- `L03-025` — Akebono Brake Industry — flagged low-confidence in the L03 lane section with a ‘verify-or-delete before the CSVs are built’ instruction. · *status:* RESOLVED_AT_BUILD_2026-12-26
- `SW-L11-040` — Perforce is the only ALM vendor in this register marketing an actual ISO 26262 certification of the ALM product · *status:* single-sourced from the census note; certificate reference not seen
- `SW-L05-031` — 'STAR-RTE' as a Vector product name and Vector's founding year (1988 vs D06's 1987) · *status:* two sources in the campaign disagree, neither with a primary citation
- `SW-L05-039` — the L05 lane notes (line 17) pointed this row at EB zoneo; the row is 10BASE-T1S/TSN · *status:* pointer error, not a field error (recorded in `registers/corrections.json`)
- `L02-024` — Puhua (L02-024) vs iSOFT (L05-007) describe one company · *status:* duplicate unresolved - not in any merge group
- `SW-L05-040` — 'Kyland (科瑞)' and '(Kirin/东土 Technology)' name the same vendor as 北京东土科技股份有限公司 (300353.SZ) · *status:* naming errors corrected in notes; entity rows for Kyland/东土 and 神经元 still absent from the census
- `SW-L05-019` — Apex.Grace 'certified to ISO 26262 ASIL D' (company material, TÜV flow, no public certificate reference) versus the current Apex.AI product page stating ASIL B; and 'acquired by LG Electronics (announced 2022)' versus LG appearing as one of thirteen investors. · *status:* open - no certificate number seen by any lane; D12 is the dossier that owes the answer
- `SW-L10-013` — Digital Key 4.0 announcement dated ~Sep 2025 rests on a 403-blocked wire-service URL; and whether LRP UWB is formally supported in 4.0 needs the member-only V4.1.0 conformance annexes. · *status:* open - graded B in D55, not upgradeable in this environment
- `SW-L07-008` — Row provenance: the L07 lane noted 'Re-appended after a heredoc write failed', and D56 then found a competitor's hardware named in bsp. · *status:* corrected field-by-field by D56; the rest of the row is trusted but was hand-recreated once
- `SW-L07-011` — ASAM MCD-2 D '4.x releases' - no 4.x artefact found by any lane or dossier. · *status:* assertion removed from the version field and left as a question for an ASAM-side pass

**Register-side counts measured while writing this section** (re-derived from disk, not carried):

```
field_corrections total 69 (of which 52 dossier-wave) · renames 8 · link_additions 2 · verification_tasks 10 · explicit_merges 3 · no_merge_groups 2 · unresolved_fields 4
```

### Brief premises the lanes refused

**A brief is a hypothesis, and so is a census row. Thirteen of this wave's brief premises or register claims
were wrong in their own wording.** The rule given
to every dossier lane was *an empty section is a finding, an invented one is a defect*; what follows is the
list of places where the campaign's own seeds failed that test, with the record each one would have
corrupted:

- **"OpenSynergy COQOS HSM"** — no such product exists in any source D04 could reach. COQOS is the
  hypervisor line; the HSM qualifier was invented by the brief.
- **"atb" as an AUMOVIO software brand** — undeterminable from public material; reported as such rather
  than resolved into something plausible (`L07-002` / `L10-004`).
- **"EMVA Aurora"** — the correct designation for the automotive Ethernet test specification is
  **IEEE-ISTO 5001-2011**; EMVA is a machine-vision association that has nothing to do with it.
- **MotionWise running on INTEGRITY** — a plausible-sounding pairing that no vendor or assessor document
  supports; the certificate trail runs to TÜV NORD on MotionWise itself (`SW-L05-038`).
- **"No OEM publicises PAS 8800 conformity"** — falsified. **Geely holds an SGS-TÜV Saar ISO/PAS 8800
  *process* certificate, announced 2025-06-22** (`SW-L12-043` / the L12 AI-safety row). The sentence I had
  written into `LANDSCAPE.md` §1 and §4 is now a dated retraction there.
- **"AUTOSAR standardised the update manager and never the campaign"** — falsified by **AUTOSAR V-UCM**
  (requirements R23-11 of 2023-11-23, SWS R24-11 of 2024-11-27), which *does* model a vehicle-level
  campaign-readiness state. It is Adaptive-only, and the back end, signing and fleet orchestration are
  still unstandardised — which is the finding the original claim was reaching for.
- **Wave-1's "S-CORE: exida-certified, ASIL D kernel elements"** — inverted by the actual assessor report.
  exida **R087** (Project 19/02-152_2025, V4 R0, 2026-11-23) states *"Safety Package(s) not completed"*,
  *"not fully conformant with the defined quality process"* and *"the software is not seen as SEooC as there
  is no one overtaking the product liability"* (`SW-L05-006`).
- **"Eclipse Technical Safety Framework (TSF)"** — the registered name is **Eclipse TRUSTABLE Software
  Framework**, the repo is **98.23 % Python with no C and no kernel elements**, its docs corpus contains
  **zero occurrences** of ISO 26262, SOTIF or exida, and six releases publish zero download assets
  (`SW-L12-031`, renamed this wave).
- **STMicroelectronics / Hilscher as AUTBUS originators** — unsupported; the EN and CN pages of the same
  product id disagree with each other (`SW-L05-034`, `SW-L05-036`).
- **"Green Hills acquired by BAE Systems in 2018"** — no such transaction exists. Green Hills has been
  privately held since 1982, and exida names the manufacturer as "Green Hills Software LLC, Santa Barbara,
  CA" with no parent (`L04-003`).
- **The QNX "NLP Investment Holdings, ~USD 425 M" story** — zero hits in EDGAR. The primary document is
  RIM's Form 6-K, accession 0001070235-10-000016, press release 2010-04-09 (`L03-030`).
- **CCC Digital Key "adopted royalty-free FRAND"** — the policy is FRAND with permitted reciprocity and the
  phrase "royalty-free" appears nowhere in it (`SW-L10-013`, D55).
- **Softing's platform named as "VN5620 class hardware"** — that is **Vector**'s device, and the ecosystem
  field cited **"CANoe.Diagnost"**, which does not appear in Vector's documentation (`CANoe.DiVa` does)
  (`SW-L07-008`, D56). The row had been hand-recreated after a failed write, so this is a transcription
  defect, not a reasoning one — which is exactly why the register needs dossiers.

### Two inversions worth naming

**`SW-L04-008` Green Hills INTEGRITY is exida-certified "ASIL C Capable", and the ASIL D marketing belongs to
µ-velOSity.** The certificate set is public and specific: **GHS 1411049 C003** (rev 5.0, 2026-10-07, scope
INTEGRITY 20.1.4 with 19.1.6 also listed, Safety Manual V20.1 Rev A, surveillance due 2029-09-01), plus
**GHS 1105010 C001** (SC 3 / SIL 3 capable) and **C002** (EN 50716:2023 SIL 3/4 capable — which also
retracted the census's guess that "EN 50716" was a typo). µ-velOSity carries the ASIL D marketing with **no
assessor name, no certificate number and no kernel version published** (`SW-L04-010`). Every safety case in
this estate that assumed an off-the-shelf ASIL-D RTOS sat one grade lower than advertised, and the certified
version line was not the "11.x" the census carried.

**`SW-L02-028` SemiDrive publishes its grades.** The census recorded two negative findings — no AEC-Q100 grade
and no ISO 26262 claim — and both were false: the vendor page attaches **AEC-Q100 Grade 2/3 and ISO 26262
ASIL B per tier**, with X9 in mass production since 2021. It went medium → high. The same lane's assumption
that Chinese SoC vendors are opaque is therefore wrong for the part of the market that actually ships.

### The chronology block, now dated from primary documents

SOVD is **not frozen at 1.0.0**: ASAM SOVD 1.1.0 (December 2025), **ISO 17978-1/-2/-3:2026** published,
ISO/AWI 17978-4 opened 2026-08-18, ASAM roadmap item P_2025_05 pointing at 1.2.0 (`SW-L12-050`). **MIPI A-PHY
v2.1 (September 2026) is current** — the ladder is v1.0 → 1.1 → 1.1.1 (May 2023) → v2.0 (July 2024) → v2.1,
and the two "32 Gbps" figures are not comparable: v1.1's is *aggregate over a Star-Quad*, v2.0's is
*single-channel PAM4*. AUTOSAR Adaptive is at **R26-11**, Classic at baseline **R25-11 (2025-11-27)**.
**UN R156 applies to all new complete vehicles in the EU from 2026-07-07**, with the 01-series amendments
binding since 2026-06-04 — which re-opens the RXSWIN question the census had closed — and multi-stage
vehicles from 2029-07-07. R155 Supplement 4 was adopted at GRVA in September 2026 with the WP.29 vote in
March 2027 (EU category L 2027-12-11, 2029-06-11). **R185 is not in force**: the deemed-adoption window runs
to ≈2027-01-28, EU act *Ares(2026)9546590* is unadopted, there are zero R185 approvals and no GTR 26
transposition. China's **GB 44495/44496** attach to new type approvals from 2026-07-01 per MIIT
装备中心〔2026〕347号, and **GB 44497 is absent** from that notice. On the corporate side: TTTech Auto became
**TrustMotion Austria GmbH** (NXP completion 2025-06-17, rename 2026-04-30) with five dated TÜV NORD
certificates, and **Siemens agreed to acquire Lauterbach on 2026-11-10** (press reference
HQCOPR202611097495EN). Eclipse Chariott is **discontinued** — last release 0.2.1 on 2024-03-13, last mainline
commit 2024-07-15, README still badging `status: maintained` — while Velocitas ships 0.16.0 to PyPI
(2026-11-12) **with no matching tag**; the two must be graded separately (`SW-L05-046`, `SW-L05-046b`).

### Defects in the campaign's own tooling, found by using it

**Five defects, each of which silently hid something.** These are recorded here rather than fixed quietly,
because the class of error — a builder that reports success while writing the wrong thing — is the one an
evidence register cannot survive.

1. **`build.js` set `needs_verification` on the lane row after the emitted records had already been shallow-copied**,
   so five verification tasks were absent from `all.jsonl` and all three CSVs while `build-log.md` cheerfully
   reported each one as set. The failure was invisible because the log and the data disagreed. Fixed by
   flagging the *copies* and skipping tasks whose status says `RESOLVED` at build; the positive control is now
   **9 flagged rows in JSONL, 8 in `software.csv`, 1 in `entities.csv`**, matching the open task count.
2. **The aggregator was CRLF-blind.** `D32`'s machine block parsed to nothing on disk because its author's
   editor wrote ```` ```yaml\r\n ```` and the regexes demanded `\n`; separately `D08`'s 77 KB of research
   reported as `no-machine-block` because its fence sits under `## Sources` with no heading of its own. Both
   now tolerated, plus quoted (`buildable: "no"`) and compound (`lock_in: "medium technical / high strategic"`)
   enum values, and the `records: [A, B]` list form. **A measurement artifact is worse than no measurement
   here, because a "missing block" reads as a lane that failed.**
3. **Build order makes split-derived ids unreachable**: a `field_corrections` entry naming `SW-L05-046b`
   aborted the whole build (`BUILD ABORTED (no files written)`), because splits create their ids *after*
   field corrections run. The fix is to write such corrections inside `split_operations[].into[].fields`.
   The abort is the good part — nothing was written.
4. **The automatic duplicate merge cannot see a cross-name duplicate.** It fires on normalised-name equality,
   so Apex appeared twice (`SW-L05-019` / `SW-L09-037`, `L05-013` / `L09-054`) and Eclipse S-CORE **three**
   times (`SW-L05-006` / `SW-L07-025` / `SW-L12-005`) while 57 name-collision groups merged happily. Added
   `explicit_merges` (adjudicated by id, lowest-lane canonical, conflicts preserved in `conflicts_seen`),
   merged three pairs, and checked a fourth S-CORE row (`SW-L12-037` "S-CORE Verified") before deciding it is
   genuinely a separate project. **Name-collision dedup is a floor, not a census of duplication.**
5. **The correction loaders are not idempotent, and one ran twice.** A 45-entry batch applied twice produced
   106 corrections and 16 premise lines. Recovery was clean only because a backup had been taken *after*
   proving the file round-trips byte-identically through `JSON.stringify(JSON.parse(t), null, 2)` and contains
   no CRLF. That is now the standing rule for every mutation of a governance JSON in this campaign:
   round-trip test, timestamped backup, run once, re-measure.

### What was deliberately not done

**Dossier prose was not edited to fix stale id citations.** Six dossiers cite pre-canonicalisation ids
(`D05`→`SW-L05-029`, `D07`→`SW-L07-020`, `D08`→`L05-009`, `D13`→`SW-L12-005`, `D40`→`SW-L12-046`, and `D42`
→`SW-L11-018`). The aggregator resolves each through `merged_into` and prints the problem line, so the record
is reachable and the lane's authorship is intact; hand-rewriting another lane's citations would destroy the
more useful fact, which is that the census renamed things mid-wave. **Conflicting sources were not averaged.**
Vector's founding year (1988 in the census, 1987 in `D06`) and ASAM MCD-2 D's "4.x releases" are open
verification tasks, not fields. **Running lanes were not restarted when a sibling died.** `dE`, `dI` and
`dC` all terminated at the 150-turn cap having landed three of their four files; the correct act was to
salvage what was on disk (`D17`–`D19` 45 KB/36 KB/43 KB, `D33`–`D35` 46 KB/43 KB/47 KB) and dispatch
single-file rescue lanes for the true orphans (`D12`, `D20`, `D36`), leaving `D42`/`D43` to the lane already
working in them. **`LANDSCAPE.md` is corrected in place, as dated retractions**, not silently rewritten — see
next section.

### Schema measurement carried for v2

**The fields the campaign assumed symmetric are not.** `maturity` is populated on **644 of 650** active
entity records but only **120 of 493** software records (24 %) and **0 of 116** person records, so for most
software rows the dossier prose is the only version/maturity signal — while `version` itself is populated on
429 of 493 and `certification` on 252. Single-value `standards` arrays cannot represent EN-vs-CN page
divergence (`SW-L05-034`), a scalar `lock_in` cannot carry the system-versus-institution split that `D55` and
`D56` both had to argue for in prose, and `record:` as a list is used by three lanes while the template says
singular. The L01 lane extract's line 24 was invalid JSON (repaired by the builder's salvage path; `registers/build-stats.json` records the repair) and
`SW-L02-053` carried layer `L03` in its L02 lane file (normalised). All of these are recorded, none were
migrated mid-wave.

### Evidence-grade ceilings caused by access, not effort

**Several rows are capped at grade B or C by the network, and the register says so rather than implying
thoroughness.** Certificate images are JPGs with no text layer and were not OCR'd (`D08`, HiRain); annual
report PDFs returned compressed object streams; **iso.org and sgs.com return 403 in this environment** (which
is why the PAS 8800 and Euro NCAP rows could not be closed, `D46`/`D48`); **tuvsud.com's certificate database
returns 403** (`D33`, Ferrocene); Euro NCAP protocol PDFs were not decodable to text (`D48`); and the CCC
release-4.0 date rests on a 403-blocked wire URL (`D55`). The honest reading of the register is that a grade
is *evidence actually reached*, not diligence withheld.

### Wave-3 candidates

Recorded in `corrections.json → dossier_wave_followups` rather than lost: **EB zoneo** (invisible to the
census, and the L05 lane notes mis-point `SW-L05-039` at it, per `registers/corrections.json`), **SemiDrive's G9X/G9Q central gateway,
G9H central computing platform and E3 MCU family** (SemiDrive appears only in L02/L06 — zero coverage in the
connectivity and zonal lanes), **Horizon Matrix 6** and D-Robotics/Sunrise as artefacts, **Black Sesame
SesameX/Hanhai** (`L06-036` has no software row), **Puhua 小满** open-source BSW released alongside CAPI 1.0
on 2026-10-28, a **RISC-V automotive IP/toolchain** dossier (Nucleisys + Quintauris + TASKING/Green Hills
support, where `D59` and `D60` both terminate), **per-artefact corbos** Linux/Link/Hypervisor versions (`D58`
found none), **SPARQOS** pre-certified AAOS distributions, the uncensus'd HiRain SKU **INTEWORK-EAS-Boot**,
plus three gaps this close-out found: **no register row for codency** (the L07 brief's Vector/codency premise
is unverified *and* uncensused), **no Helix Core SCM row**, and Softing's 2026 corporate changes (Buxbaum
sale, WeiDiTec/Ingolstadt acquisitions, E&S merger, segment renaming) existing only as prose inside
`L07-040`'s notes.

### Non-claims

> **The paragraph immediately below is a mid-wave snapshot and is superseded by the dated correction at the
> end of this section.** It is kept verbatim rather than rewritten, because a record that quietly edits its own
> past is worse than one that carries both readings.

This section is a record of what sixty dossiers read, **not** an independent verification of the vendors: no
lane opened a paywalled certificate, no OCR pass was run, and the two or three facts that would overturn a
headline grade are exactly the ones sitting behind a 403. The register is `as_of 2026-12-26` and does not
self-refresh — a certificate expiring or a deal closing after that date is not reflected anywhere here. Two
files are still stubs (`D42`, `D43`) and three are mid-write by rescue lanes (`D12`, `D20`, `D36`), so
`complete=58` and `problems=13` are live measurements, not a close-out state. The merge step is additive
rather than truthful: a canonical record inherits its owning lane's errors unless a correction names them,
which is why 52 corrections and 10 verification tasks are the deliverable, not a nicer-looking row count.
And the wave found no way to fix the census's structural blindspot in one pass — duplication is caught by
name equality, so the pairs nobody thought to search for twice are still out there.

### Correction (2026-12-26, after the rescue lanes landed)

The snapshot above is superseded in four respects, all measured on the merged tree the same evening. Re-run
`node tools/build.js 2>&1 | tail -1`, `node tools/dossiers.js`, `node tools/certscan.js` to reproduce.

**No dossier is a stub any more.** **D12, D20, D36 and D42–D44** were re-dispatched as single-file rescue
lanes, and the aggregator reads **files=60 complete=60 stubs=0 conflicts=40 problems=5** — so
`complete=58`/`problems=13` was a live measurement at the moment of writing, not a close-out. The count moved
twice that evening: **13 → 7** as the rescue lanes completed their machine blocks, then **7 → 5** when the
register self-audit closed the two **format** gaps — **D29** had populated `certification_artefacts` but never
emitted the template's `cert_refs_found` key (filled from its own five dated entries, each already marked
`cert_id: not published`), and **D32** had described its `openstd` access terms in prose without filing the
`licence_model` field (filled from its own §13 and its measured 200/0-byte result). **Neither fix read a new
source, so neither adds a claim** — that is the test for whether the orchestrator may touch a landed dossier
file at all, and it is available only after the wave, because `SHARED.md` had confined each lane to four files.

The five **residual** problems are **stale-id re-pointings** (**D05** `SW-L05-029`+`SW-L11-019`, **D07**
`SW-L07-020`, **D08** `L05-009`, **D13** `SW-L12-005`, **D40** `SW-L12-046` — each pointing at an id the
canonicalisation merged away). They are deliberately *left visible* in
`registers/dossier-index.md` rather than silently rewritten, so lane authorship stays intact and the defect
stays countable.

**The corrections ledger grew to roughly double the figure above.** `registers/corrections.json` now holds
**97 field_corrections over 88 distinct ids**, **10 renames**, **24 verification_tasks (16 open)**,
**26 premise_corrections_this_build**, **8 dossier_wave_followups**, **3 explicit_merges**, **2
no_merge_groups**, **4 unresolved_fields** and **2 link_additions**. `build-stats.json` reports
**field_corrections_applied: 98**, which is *one more than the 97 records* for two mechanical reasons that a
reader must know before reconciling them: the build counts **field-level ops, not records**, and it adds its
own synthetic AUMOVIO headcount derivation (`tools/build.js:344`). On the register side, **89 of the 1,259
active rows now carry a `corrections` trail (244 entries)** and **64 carry `merged_from`/`conflicts_seen`**.
Nothing was overwritten in place: a dossier that contradicted a census row produced a dated, sourced op
against that row, which is the only reason the earlier claim is still auditable here.

**The final register scale, restated.** parsed **1,332** → active **1,259** (entity **650** · software **493**
· person **116**), **69 merged**, **4 retired**, **1 dropped**, **70 cross-references**, **2 duplicate groups
deliberately not merged**, **0 dangling references**.

**One durable claim of my own failed re-verification and is retracted here as well as in `LANDSCAPE.md`.** A
paragraph in §2 finding 4 asserted "a Vector Invariance IPO prospectus published 2026-11-20 naming its
customer concentration — BMW, Mercedes-Benz and Volkswagen (D43)". **There is no such artefact in this
library**: the string `Invariance` occurs in no register row, no lane record and no dossier
(`grep -rl Invariance .` returned only `LANDSCAPE.md`), and **D43 is the Perforce/ALM dossier, which never
mentions a Vector IPO**. The sentence is withdrawn; the open question — whether a Vector Informatik filing
exists and discloses OEM-named customer concentration — is now a `verification_tasks` row anchored to the
real id **`L03-029` (Vector Informatik GmbH, active)**. This is the exact defect class the study reports in
vendor material: a production or financing event cited to a source that does not carry it. It survived because
no lane reads `LANDSCAPE.md`, so the instrument has to be pointed at the synthesis too. The same review *closed*
a gap the register had named permanent: TASKING's parent is **FSN Capital** (D36), and **`isystem.com` now
301-redirects to `tasking.com`**, so the 2022 iSYSTEM absorption is complete at product identity, not only
ownership.

**The structural blindspot named above is now measured rather than suspected.** The dossier wave proved that
partitioning 18 lanes by SDV layer leaves every *cross-layer* product uncensused: **0 version-control product
rows** (Perforce appears as 1 entity + 3 analysis/ALM products; Git, GitLab, Gerrit and any
"version/source control" phrase match 0 rows), **`pure::variants` mentioned in 4 rows' prose with no record of
its own**, **`codency` in 0 rows at all**, and **`USCAR-53` present only as a substring of `SW-L05-045`'s
name**. The remedy for a next wave is a rule, not more lanes: **a dossier lane must be permitted to add a row,
not only cite one.**

### Register self-audit (2026-12-26, last act)

Pointing the measurement instrument at the register's own *shapes* — not its facts — produced four findings that
no dossier would have, because every lane trusts the column it reads.

**The financial axis is unit-ambiguous, not merely sparse.** Of the **532 active rows carrying a `revenue`
object**: **67 hold a figure**, **465 (87%) are empty placeholders whose only content is a `basis` string**,
**`revenue.unit` is present in 0 rows** (the key was never used), **118 fill `revenue.currency` but only 15 of
those name a scale**, and **69 carry a year**. The decisive number: **of the 67 figures, 25 are absolute units
(>1e6, largest 78,900,000,000) and 42 are scaled (<1e5, e.g. 847.9 meaning USD millions), with nothing in
between** — so the column cannot be summed or sorted as written. This is why the study reports the market-size
axis as a *schema failure*, and it could not be seen from any single row.

**Three malformed revenue objects, repaired as key-shape only** (`tools/one-shot/_rev_norm.js`, which round-trips
`corrections.json`, writes `.bak-revnorm`, and refuses to run twice): **`L07-034`** Targa Telematics had its
figure nested one level too deep as `revenue.revenue` — invisible to any query for `revenue.value`, though the
lane had done the work; **`L07-038`** MiX Telematics held its only number inside a prose `note`; **`L07-041`**
Samsara wrote `revenue.arr`. **The third was not normalised into `value`, and that is the point of recording it:
annual recurring revenue is not revenue**, so `value` stays `null`, the 2.3bn is preserved under an explicit
`arr` key with its as-of date, and the basis says why no revenue figure exists. No number was rescaled and none
was invented — rescaling would have been the same error as D39's leaked "$1.2B", only quieter. The act raised the
ledger to **97 field corrections over 88 ids**, applied as **98 field-level ops**, with **89 active rows carrying
a correction trail (244 entries)**.

**Two more key-shape splits, found but deliberately NOT "fixed" — including one causal claim of mine that the
generator disproved.** I first wrote that **64 active rows carry both an object-shaped `revenue` and a flat
`revenue_value`** because "the flat keys came from an earlier loader". **That cause is wrong and is retracted in
place:** the flat keys are *derived by the build itself* (`tools/build.js:182–196`) as a CSV projection, so the
pair is by design rather than key chaos. What the same code exposes is the real defect — the projection **infers
the scale from prose** via `unitOf()` (`build.js:175–181`), and **of the 67 numeric `revenue.value` figures it can
find a scale token for only 9; 58 are carried verbatim with the scale undetermined**, logged as *"figure carried
verbatim, no unit token present — not scaled, not guessed"*. Separately **headcount is spread across three names —
`headcount` on 560 rows, `employees` on 22, derived `headcount_value` on 3**. Folding them is a
schema migration with a generated-artifact blast radius, not a correction, so it is recorded for a next wave in
`LANDSCAPE.md` §4's schema list rather than done silently now. **A key rename applied mid-build would have made
every earlier count in this ledger unrestatable.**

**A stale generated file with a near-identical name was retired, not deleted.** The superseded wave-1 person export (124 rows,
wave-1's person export from `tools/merge.js`) sat beside `registers/people.csv` (116 rows, `tools/build.js`'s
current output) with a different column set — an open invitation to cite the wrong headcount. That export was not carried into this repository;
the live person register is `registers/people.csv`, and the earlier `corrections.json.bak-*` states and a
`LANDSCAPE.md` snapshot are likewise not retained — **the register's prior states are the Git history of this repository**, and the only prior
states the build recorded. The seven dossier-wave loaders plus this one moved to `tools/one-shot/` with a README stating what each
applied and that none may be re-run — including the one honest infidelity: `_selfcorr.js`'s source still contains
the free-text verification id `"L11 vector entity"` that the JSON was repaired away from afterwards.
