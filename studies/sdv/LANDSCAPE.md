# Global Software-Defined Vehicle Ecosystem — Layered Reference Study

Study date: 2026-12-26 · Location: `C:\workspace\sdv-landscape\`
Lenses applied throughout: **market intelligence** and **engineering diligence**, together.
This study is deliberately **not** written against any particular company's internal
baselines or governance framework.

**Scale actually reached:** 18 census lanes · 1,332 parsed lane rows · **1,259 canonical active
records** (650 entities, 493 software/firmware artifacts, 116 people) · **60 technical dossiers, all
60 landed and none a stub** · every load-bearing claim dated and sourced.

---

## How to use this library

| Path | What it is |
|---|---|
| `LANDSCAPE.md` | This file — the synthesis. Read this first. |
| `registers/entities.csv` | Every company, consortium, body and institution, one row each (650) |
| `registers/software.csv` | Every software and firmware artifact, one row each (493) |
| `registers/people.csv` | Named individuals with a sourced role (116) |
| `registers/all.jsonl` | The full record set with statuses: `active`, `merged`, `retired` (1,332 rows) |
| `registers/build-stats.json` | Counts per lane and per layer: kind, confidence, maturity, unsourced |
| `registers/build-log.md` | What the register build did, in 13 sections — repairs, merges, overrides, non-claims |
| `registers/corrections.json` | Every non-mechanical judgement as machine-readable data: **97 field corrections, 10 renames, 4 retirements, 1 drop, 3 explicit cross-name merges, 2 blocked merges, 1 split, 1 recovered line, 2 link additions, 24 verification tasks (16 open), 26 premise corrections, 8 dossier-wave follow-ups** |
| `registers/dedupe-plan.json` / `registers/dedupe-review.md` | The 58-group duplicate census and its adjudication (60 groups were merged in the build, listed in `build-log.md`) |
| `registers/dossiers.json` / `registers/dossier-index.md` | The 60 dossier machine blocks, resolved against the register |
| Per-layer lane extracts | The raw per-layer registers exactly as the research lanes produced them were not carried into the repository; their row counts are recorded in `registers/build-stats.json` |
| Per-layer lane notes | The lanes' synthesis, corrections and declared coverage gaps live on in the L01–L18 sections of `adjudications.md` and this file's layer sections |
| `dossiers/D<nn>-*.md` | Deep technical dossiers, §1–§12 plus a machine block |
| `adjudications.md` | The adjudication ledger: 23 sections, every cross-lane conflict and how it was decided |
| `tools/build.js` · `dossiers.js` · `certscan.js` · `dedupe.js` · `merge.js` | The durable instruments — every count in this file is reproducible with them |
| `tools/_master_tbl.js` · `dwave_table.js` | Generators: they emit this file's §1 table and the adjudication ledger's correction table **from** the registers, so typed counts cannot drift |
| `tools/one-shot/` | The 8 loaders that wrote `corrections.json` during adjudication and the post-wave self-audit — kept as provenance, **not idempotent, do not re-run**; see its README |
| `registers/` | Superseded build states (the earlier `corrections.json` backups, the prior synthesis snapshot, wave-1's person export) are **not retained here**; the person register is `registers/people.csv`, and the register's prior states are the Git history of this repository |
| `SHARED.md` / `SHARED-2.md` | The binding briefs (schema and evidence rules; dossier-wave rules) |

Reading rules that matter:

Every record carries `sources` (URLs), `as_of` (2026-12-26) and a `confidence` of high,
medium or low. `null` means **not found or not disclosed**, not zero and not "none". A
figure marked `basis: estimated` is an estimate. `maturity` distinguishes what is genuinely
**shipping** from **ramping**, **announced**, **internal** or **superseded** — in this
industry that distinction is where most published ecosystem maps go wrong, so treat any
claim of "in production" as needing a named program behind it. Nothing was deleted to make a
number tidy: superseded rows survive in `all.jsonl` with a `merged_into` /
`superseded_by` pointer, and merged records keep `merged_from`, `conflicts_seen` and
`kind_seen` so the losing evidence is still readable.

---

## 1. The layer model

The eighteen layers are not a value chain; they are eighteen *evidence regimes*. A
"shipping" claim in L04 needs a certificate number, in L06 a named vehicle program, in L17 an
audited revenue line — and most of the ecosystem's public numbers fail the test for their own
layer. Read the per-layer sections with that in mind.

| ID | Layer | Active records | conf high/med/low | Dossier deep dives (generated; every listed dossier is `complete` in the machine block) |
|---|---|---|---|---|
| L01 | OEM in-house software programs & vehicle OS | 79 (40 · 31 · 8) | 28 / 36 / 15 | — |
| L02 | China SDV stack | 110 (50 · 55 · 5) | 8 / 84 / 18 | D08 D29 D60 |
| L03 | Tier-1 integrators, zonal & domain compute | 47 (31 · 16 · 0) | 13 / 30 / 4 | D05 D07 D36 |
| L04 | Safety OS, RTOS, hypervisor, virtualization | 71 (15 · 49 · 7) | 26 / 40 / 5 | D01 D02 D03 D04 |
| L05 | Middleware, comms, vehicle APIs, AUTOSAR impls | 77 (20 · 50 · 7) | 38 / 36 / 3 | D06 D07 D08 D10 D11 D12 D13 D14 D15 D17 D18 D19 D20 D21 D23 D25 D26 D27 D31 D49 |
| L06 | Silicon, BSP and firmware | 68 (54 · 14 · 0) | 19 / 39 / 10 | D28 D36 D51 D52 |
| L07 | OTA, diagnostics, telematics, data, cloud, twin | 90 (43 · 44 · 3) | 27 / 54 / 9 | D42 D53 D54 D56 |
| L08 | Cybersecurity and functional-safety assurance | 66 (46 · 17 · 3) | 27 / 34 / 5 | D36 |
| L09 | ADAS/AD software, simulation, HIL/SIL, validation | 88 (49 · 38 · 1) | 10 / 51 / 27 | D39 D40 |
| L10 | Cockpit, HMI, connectivity, audio, maps | 58 (31 · 27 · 0) | 21 / 31 / 6 | D24 D30 D55 |
| L11 | Engineering toolchain and ALM | 73 (24 · 47 · 2) | 36 / 34 / 3 | D33 D34 D35 D36 D37 D38 D41 D43 D44 D58 |
| L12 | Standards bodies, foundations, open-source projects | 58 (14 · 44 · 0) | 40 / 17 / 1 | D09 D16 D20 D22 D32 D40 D45 D46 D47 D48 D57 |
| L13 | Services, engineering partners, analysts | 80 (72 · 4 · 4) | 15 / 57 / 8 | — |
| L14 | People, academia, research institutions | 93 (19 · 0 · 74) | 36 / 54 / 3 | — |
| L15 | E/E architecture, in-vehicle networking, Tier-2/3 | 77 (50 · 26 · 1) | 21 / 49 / 7 | D50 D59 |
| L16 | Non-passenger SDV: trucks, off-highway, two-wheelers | 47 (37 · 10 · 0) | 8 / 26 / 13 | — |
| L17 | Monetisation, licensing and business models | 47 (44 · 2 · 1) | 22 / 21 / 4 | — |
| L18 | Japan, Korea and India SDV stacks | 30 (11 · 19 · 0) | 14 / 15 / 1 | — |

Total active records **1259**; dossier files **60 complete of 60**, stubs **0**; generated by `tools/_master_tbl.js` from `registers/build-stats.json` + `registers/dossiers.json` at 2026-12-26T20:35:23.791Z (register build with `field_corrections_applied: 98`).

### L01 — OEM in-house software programs & vehicle OS

**Census:** 79 active records (entity 40 · software 31 · person 8); entity maturity shipping 14 ·
ramping 14 · announced 5 · internal 5 · discontinued 2; high confidence 28, low 14.

**Structure.** The OEM population splits into four honest tiers, and the split is falsifiable per
record rather than rhetorical. **Tier 1** ships a self-built stack end to end: Tesla (silent
vehicle OS, own AD stack, own OTA, own AI5 silicon after halting Dojo) and Rivian, whose Gen-2
zonal architecture is mature enough to be *licensed* through the 50/50 RV Tech JV with VW — the
first time an EV-native OEM architecture became a product ($5.8bn package, founded Nov 2024,
extending to ICE per Reuters Nov 2025); Toyota (Arene, first RAV4 May 2025, 50 nameplates/10M
units planned by 2030) and Honda (ASIMO OS, CES 2025, 0 Series from 2026) are the only other
incumbents with publicly branded in-house vehicle OS programs shipping or imminent, and both
slipped 2–4 years from first announcement. **Tier 2** keeps OS orchestration in-house but licenses
the intelligence: BMW (Neue Klasse AD on Qualcomm Snapdragon Ride Pilot), Mercedes (MB.OS
chip-to-cloud, claimed weekly-update capability in production, but the CLA's driving stack is
NVIDIA DRIVE AV and the architect, Magnus Östberg, left Aug 2026), Hyundai (Pleos is a portfolio
brand; cockpit migrates to AAOS, in-house L2+ pushed to 2029). **Tier 3** rebranded vendor stacks:
Audi premium cockpit is AAOS on CARIAD E3 1.2; GM's "Ultifi" faded while the real work became VIP
plus an NVIDIA-based centralized computer explicitly *"not zonal"*; Ford outsourced cockpit to
Google and much of AD perception to Mobileye, keeping OTA ("Digital Transplantation") in-house;
Stellantis is the clearest retreat — 2021's "in-house everything" now buys a vehicle OS from
Applied Intuition. **Tier 4** is the negative set: Mitsubishi, Mazda, Suzuki, Isuzu, VinFast.

**Who is winning and why.** Retrenchment, not victory, is the 2025–26 signal: CARIAD shrank
~1,600 of 5,900 posts in 2025 (plus ~1,000 reported Oct 2026), Volvo Cars cut 3,000 (May 2025)
then 2,500 more (Oct 2026), JLR announced 4,000 (Sep 2026), Nissan ~9,000 (Nov 2024), GM wound
down Cruise (Dec 2024), Apple cancelled its car (Feb 2024). The structural surprise is
**consolidation instead of ownership**: Coretura AB (Volvo Group + Daimler Truck, 50/50,
launched 2025-06-16/17) and the Honda–Nissan common-OS/ECU agreement signed 2026-08-31, built on
Nissan's OS foundation. Then VW inverted its own strategy: CARIAD was reassigned on 2025-10-06 to
*coordinate* the Rivian and XPeng architectures, VW Group China unveiled the in-house "VEGA" stack
on 2026-10-28, and Reuters reported on 2026-10-26 that VW is weighing Chinese-derived software for
Europe.

**Hard constraints.** The binding limit is not the OS layer, it is compute provisioning: Volvo and
Polestar physically replaced sold cars' core computers free of charge (Sep 2025), which is software
debt surfacing as a hardware action, and Tesla halted Dojo (2025-08-11) before announcing Dojo 3
work resumed (2026-01-19) conditioned on AI5 — even the best-funded in-house program capitulated on
training compute. Cadence claims must be read against enforcement: Tesla ships near-weekly fleet
OTAs, VW's 2021 "every 12 weeks" ID promise was serially missed (ID.3 2.3 took ~a year), and the
honest tier statement is that most legacy OEMs are quarterly-and-selective.

### L02 — China SDV stack

**Census:** 110 active records (entity 50 · software 55 · person 5) — the largest lane, worked
mainly in Chinese-language primary sources, 0 parse errors, 0 unsourced. Maturity: shipping 36 ·
ramping 6 · announced 5 · piloting 1 · roadmap 1 · defunct 1. High confidence only 7 of 110:
the material is rich and the corroboration is thin.

**Structure.** The naming *is* the strategy: every significant Chinese player brands a whole-vehicle
intelligence architecture (BYD 璇玑, NIO SkyOS·天枢, XPeng 天玑XOS, Li Auto MindVLA, Geely 全域AI,
Changan SDA, GAC 星灵, GWM Coffee, Dongfeng 天元, Chery 猎鹰, SAIC 零束, Xiaomi HyperOS, Huawei
乾崑/鸿蒙), and architecture branding is how Chinese OEMs claim system ownership even where the
layers underneath are bought in. The in-house claim survives scrutiny **mostly at the architecture
and application layer, credibly at exactly two silicon stories, and not at all in the cockpit**:
NIO 神玑 NX9031 (named part, 50bn+ transistors against an explicit Orin-X comparison, 32-core CPU,
in ten production models) and XPeng 图灵 (750 TOPS effective per chip on the 2026 G7 spec sheet,
plus a Volkswagen mass-production nomination). Where it fails is named: SAIC's central brain is
Horizon+Qualcomm, Leapmotor's 四叶草 is Qualcomm, Chery's 猎鹰 tiers lean on third-party compute and
Momenta-class partners, Hongqi's intelligence story is Huawei's. Weakest, and flagged as such: BYD
璇玑A3 "first 4nm AD SoC" (single own-release), Xiaomi 玄戒 D100 "first domestic 3nm" (no automotive
deployment), Hongqi 红旗1号 (a single CAAM recap).

**Who is winning and why.** Two answers, one commercial and one institutional. Commercially, the
cross-border pattern is the finding: **Chinese SDV capability exports as a JV or a nomination, not
as a licensed OS** — VW×XPeng (architecture *and* silicon: CEA in production from 2026 plus a 图灵
nomination), CARIZON (the CARIAD×Horizon JV putting full-scenario ADAS into seven new VW-China
models across three JVs from Q3 2026, L3 targeted H2 2027 — the same cycle that ended Zhuoyu's
eight-year VW courtship), Momenta into SAIC-GM/SAIC-VW, WeRide's right-hand-drive robotaxi into
Singapore/HK, Inceptio/Plus exporting trucking. Institutionally, China does not run an
AUTOSAR-shaped body; it runs **four parallel instruments** — mandatory GB type-approval with dates
(GB 44495/44496/44497-2024 all published 2024-08-23 with 2026-01-01 implementation; GB 47955-2026
published 2026-06-27; GB 44721-2026 published 2026-08 for 2027-07-01), voluntary CAAM group
standards (the SDV service-API reference spec with 290+ atomic service APIs), state programmes
(five-ministry 车路云一体化 across 20 city clusters with 100% C-V2X OBU plus vehicle digital-identity
certificates; MIIT counted 88 national/industry ICV standards as of 2025-09-23), and inside-AUTOSAR
participation (Puhua as first Chinese premium partner co-releasing CAPI; HiRain shipping R19-11 and
R22-11; Neusoft Reach shipping AP). **China is not forking AUTOSAR; it is buying a seat in it while
legislating around it.**

**Hard constraints.** Cadence is real and measured — 4–8 weeks between substantive releases at the
top four OEMs, near-monthly minor builds at Xiaomi (1.10 → 1.18 on 2026-10-19 → 1.20 in 2026-12),
XPeng XOS 5.2 shipping 484 features in one OTA (2024-07-30), Li Auto OTA 8.7.0 across MEGA/i/L in a
single push (2026-11-11), GAC cutting whole-vehicle OTA time from 30 min to 8 min — but the thing
that now *constrains* cadence is **GB 44496-2024 from 2026-01-01**, not engineering capability. And
the caveat nobody else states: 神玑 and 图灵 are designed domestically but **fabbed abroad, with the
foundry undisclosed**, so "domestic silicon" is a design claim today, not a supply claim.

### L03 — Tier-1 integrators, zonal and domain compute

**Census:** 47 active records (entity 31 · software 16 · person 0), high confidence 13, and the
highest concentration of `shipping` in the study (40 of 47). The lane deliberately spent its budget
on ~15 primary corporate pages read in full, because in this layer every interesting sentence is an
ownership claim.

**Structure.** Three populations, and the split is *not* East/West: (1) real licensed software SKUs
a third party can buy — Bosch, AUMOVIO, Aptiv, Visteon, ZF, Valeo, Panasonic/Mobitera, plus the
ex-Tier-2 group Vector, QNX, TASKING; (2) boxes with a licence, or with nothing disclosed — Denso,
Aisin, JTEKT, Akebono, Hitachi Astemo, Mobis, LG VS, Schaeffler/Vitesco — recorded as both an
absence of evidence *and* a business-model fact; (3) software-first vendors that failed to convert —
Sonatus (no funding round after Dec 2022, no verifiable SOP), Oxa (pivoted to industrial autonomy),
AVIN (state-programme funded).

**Who is winning and why.** The layer's own question gets a blunt answer: **no Tier-1 in this lane
demonstrably holds full-vehicle software responsibility on a named production programme.** The
clearest margin signal found anywhere in the wave is a single transaction — the Tier-1 that spent
most on software (Aptiv, $4.3bn for Wind River) then separated its hardware business, while a
Tier-2 (Vector) plus an OS vendor (QNX) sold the foundation directly to an OEM-owned JV (Alloy Kore
→ Coretura, 2026-09-21), bypassing the Tier-1 layer entirely.

**Hard constraints.** Staleness is the dominant failure mode in this layer, so three names must not
be counted as active 2026 SDV suppliers: **Johnson Controls** has not been an automotive Tier-1
since its 2014–2019 exit (electronics → Visteon, interiors → Yanfeng, seating → Adient, batteries →
Brookfield; `L03-022` discontinued); **Continental AG** has sold or spun nothing automotive left
since 2025-09-18, so the 2026 counterparty is AUMOVIO SE with Elektrobit beneath it (`L03-003`
superseded, and AUMOVIO's €18.5bn must never be summed with Bosch Mobility's €56bn); **TTTech Auto**
no longer exists as an independent vendor (NXP-owned since 2025-06-17, renamed TrustMotion Austria
GmbH 2026-04-30). **ZF → Harman is PENDING at 2026-12-26**, not closed (announced 2025-12-23,
reconfirmed 2026-03-19, €1.5bn EV, EU case opened Sept 2026, China SAMR phase II still running as of
2026-09-24) — most 2026 material states it as complete. Marelli remains *in* Chapter 11 with ~$10bn
of debt; "post-bankruptcy owner" is unknown, not decided. Fiscal-basis traps are load-bearing here:
Denso's ¥7,540.0bn is the FY ending 2026-03 and is not comparable with European calendar FY2025, and
one aggregator rendered Mobis's KRW 61.1tn as "USD 429bn" when the true scale is ≈$43–45bn.

### L04 — Safety OS, RTOS, hypervisor, virtualisation

**Census:** 71 active records (entity 15 · software 49 · person 7) — deliberately software-weighted,
which is what this layer needs. Maturity: shipping 39, null 23, announced 3,
certification-in-progress 2.

**Structure and the layer's central finding.** *"Kernel ASIL D" almost never means "platform ASIL
D"*, and the claims split into three evidence tiers that must not be collapsed. **Evidence tier:**
SYSGO PikeOS 5.1.3 plus Certification Kits — TÜV SÜD-assessed pre-certification spanning DO-178C DAL
A, IEC 61508 SIL 3, ISO 26262-6 ASIL D and EN 50128 SIL 4, plus a BSI CC EAL 5+ separation-kernel
result, **with the evidence itself a purchasable artifact bound to an exact kernel version** — the
cleanest object in the lane (`SW-L04-002`/`SW-L04-029`; dossier D03 landed). **Claim tier:** QNX OS
for Safety 8.0's ASIL D is a product-page claim with no certificate number located (D01), NIO
SkyOS-M's "ASIL D" has no named assessor, Cesium is "pre-certified to four standards" with no level
and no assessor. **Pre-certificate/community tier:** Xen has an LF Safety Committee (2026-08-17) and
Kate Stewart's own words are "the journey of Xen achieving formal certification" — no certificate;
seL4 is formally *verified* and **not** ISO 26262-certified; ACRN and Jailhouse have no evidence
pack to buy.

> **Corrections applied when D02/D03 landed (2026-12-26).** Three of the sentences above were written
> before the dossiers read the certificates, and they are wrong in ways that change the layer's
> conclusion.
>
> **(1) The Green Hills line is ASIL C capable, not ASIL D — and the certified version is 20.1.4, not
> "11.x".** D02 read the exida certificates: **GHS 1411049 C003** (rev 5.0, dated 2026-10-07, scope
> INTEGRITY **20.1.4** with 19.1.6 also listed, Safety Manual V20.1 Rev A, surveillance due 2029-09-01),
> plus **GHS 1105010 C001** (SC 3 / SIL 3 capable) and **C002** (EN 50716:2023, SIL 3/4 capable — so the
> census's "probably a typo" caveat about EN 50716 is retracted: the standard is real, railway signalling
> control equipment software, and an assessor lists it). The ISO 26262 grade in the certificate is
> **"ASIL C Capable"**. The **ASIL D marketing belongs to µ-velOSity** (`SW-L04-010`), for which *no*
> assessor name, certificate number or kernel version is public. `LANDSCAPE.md` §2 finding 6 and every
> safety-case framing that assumed an off-the-shelf ASIL-D automotive RTOS from GHS were built on the
> wrong row; the correct sentence is that GHS publishes a numbered, dated, grade-limited certificate and
> an unnumbered ASIL-D claim on a different product. GHS is also **not** a BAE Systems subsidiary — it has
> been privately held since 1982, and the "acquired 2018" field was a myth no source supports (`L04-003`).
>
> **(2) PikeOS moved from the claim tier to the evidence tier, because D03 found the certificate number.**
> **BSI-DSZ-CC-1146-2022**: EAL 5+ augmented by ADV_IMP.2, ALC_CMC.5, ALC_DVS.2, ALC_FLR.3, AVA_VAN.5; TOE
> = PikeOS 5.1.3 separation kernel base build S6510 with Certification Kit build S6510; x86-64, ARMv8 and
> PowerPC targets; valid 2022-09-20 → 2027-09-19; evaluated by atsec. That is a real, dated, verifiable CC
> result sitting under the vendor's ISO 26262 ASIL D / DO-178C DAL A pre-certification story — the only
> hypervisor/RTOS combination in this layer with both. The row's `version` also carried a "6.x marketing
> generation" that has no public evidence, and the company was recorded as **SYSGO AG in Obertshausen**;
> D03 read the vendor's own legal pages: it is **SYSGO GmbH in Klein-Winternheim** (`L04-002`, renamed).
>
> **(3) One register chronology hole was closed and one was opened.** D01 produced the dated primary
> document the QNX row had deliberately left unstated — RIM's Form 6-K, accession 0001070235-10-000016,
> press release **2010-04-09** — which fixes both the acquisition and the 1980 founding year (`L03-030`);
> the circulated "NLP Investment Holdings, ~USD 425 M" version has **zero EDGAR hits**. D01 did *not* find
> a certificate number for QNX OS for Safety 8.0, so that row stays in the claim tier.

**Who is winning and why.** Bundles are winning, not OSes. Alloy Kore — QNX OS for Safety plus
Vector BSW/middleware sold as one foundational platform — won Coretura as first customer, announced
2026-09-21 and confirmed at SEC-filing grade in a BlackBerry 6-K exhibit, press-reported above
US$100M. **Migration off an incumbent safety OS now happens by swapping bundles, not OSes**, and it
happened first in commercial vehicles. On the incumbent side QNX's royalty backlog is the one number
that survived primary checking: >$1.2bn as of 2026-10-20, up $250M+ in two quarters on SDP 8.0
design wins, with Automotive News reporting $1.2B at FY-Q2 end (+26% in six months), QNX revenue
+35% and >275M vehicles.

**Hard constraints.** Vocabulary is a safety issue in this layer. `COQOS` is a vendor claim at ASIL
B/C, **not D** (the dossier found no "OpenSynergy COQOS HSM" product at all — that was my seed).
"INTEGRITY-178" alone is an aerospace product; the automotive items are INTEGRITY RTOS,
INTEGRITY-178 tuMP, mu-velOSity and Multivisor (D02). ETAS's product is RTA-HVR. Real-Time Systems
GmbH is still independent — my seed said otherwise and the lane deleted it rather than guessing.
ThreadX's move to Eclipse is **MIT code with the safety documentation sold separately by the
ThreadX Alliance**: code-free, evidence-paid. And **Siemens retired Nucleus RTOS and Nucleus
SafetyCert in November 2023**, dated — the single best lock-in argument in the library, because it
stranded live safety evidence. A useful asymmetry the register keeps (SW-L06-012): QNX Hypervisor
*for Safety* 8.0 is pre-certified ASIL D while QNX Hypervisor 8.0.4 is explicitly not
safety-certified — the same vendor's release notes distinguish certified from compatible in public.

### L05 — Middleware, comms, vehicle APIs, AUTOSAR implementations

**Census:** 77 active records (entity 20 · software 50 · person 7), 38 high-confidence — the deepest
software layer, with **20 dossiers attached, all landed** (re-measured from `registers/build-stats.json`;
the previous sentence said "11 dossiers attached (6 still pending)", which was a mid-wave count).

**Structure.** Two AUTOSAR generations plus three rival non-AUTOSAR families. Classic remains the
shipping base (MICROSAR, RTA-CAR, EB tresos, PROSIPHOS+; dossiers D05/D06/D07), Adaptive has seven
named implementations — Vector MICROSAR Adaptive, ETAS RTA-VRTE, EB corbos AdaptiveCore, Eclipse
S-CORE, iSOFT, Neusoft Reach NeuSAR aCore, HiRain INTEWORK-EAS.AP — and the honest public answer to
*"how many are in a shipping car?"* is **low single-digit vehicle lines, a large number of
announced programs, zero published conformance certificates**. Beside them sit comms and data
planes: SOME/IP (D10), DDS (D19), Zenoh (D17), MQTT/gRPC (D20), AAOS VHAL
(D21), uProtocol (D18), AUTBUS (D31), 10BASE-T1S/TSN (D49). D20's landing changed two things in this
paragraph's own subject matter: the MQTT row had omitted the standard the car companies actually wrote
for themselves — **SAE/USCAR-53 Rev 0 (initial release 2023-07-07, announced 2024-08-20; Ford/GM/Stellantis),
which mandates MQTT 5 + JSON + QoS 1 for every message type and explicitly declined Sparkplug B** — and
D20 found **no MQTT broker or gRPC server evidenced inside a series-production ECU**, so the vehicle-to-cloud
plane is a *client* story, with every OEM-scale MQTT claim in the market traceable to one vendor's customer list.

**Who is winning and why.** SOME/IP won the service-oriented ECU domain and lost three fights: AD
and robotics to **DDS** (ROS 2's default, plus the ASIL-certified Fast DDS Safe / Connext Drive
slot), the vehicle-to-cloud and tooling plane to **gRPC and MQTT**, and the "data-in-motion"
narrative to **Zenoh and zero-copy IPC**. R25-11 itself opened Classic to DDS and added a Vehicle
Data Protocol — the standard stopped betting on SOME/IP alone. **D20 found the one automotive-authored
MQTT standard the census missed entirely: SAE/USCAR-53 Rev 0** (initial release **2023-07-07**, USCAR
announcement **2024-08-20**; USCAR is Ford, GM and Stellantis). Its requirements are unambiguous —
**"Pub/Sub; MQTT (Preferred)"** with OPC UA "by exception", **JSON** payload, the OASIS **MQTT v5.0** spec
cited in its bibliography, and **QoS 1 mandated for every listed message type** — and its rationale sentence
settles the "isn't that just Sparkplug?" question in the standard's own words: *"The widely popular Sparkplug B
data standard was proposed for consideration, and after internal discussions with their respective companies the
team determined that it needed to develop its own standard starting in 2021."* Two edges matter more than the
win: it is a **factory-floor** profile, not a vehicle profile, and **its published body contains no TLS, X.509
or authentication requirement** — the only security sentence in scope says some device methods "are inherently
insecure due to the age or processing capabilities of the devices". An automotive-authored MQTT standard with no
transport-security clause is the cleanest evidence in this library that *protocol choice and security case are
separate purchases*. Meanwhile the layer is being
swallowed **into silicon**: NVIDIA renamed DRIVE OS to Halos Core as a gated SDK (D25), Qualcomm
sells Ride middleware as a silicon accessory (D26), and NXP *bought* the independent vendor
(TTTech Auto → **TrustMotion Austria GmbH**, 100 % NXP since 2025-06-17; rename release 2026-04-30; the
USD 625 M figure is census-sourced and D27 could not confirm it from the completion release, which merely
refers to "the previously announced agreement from January 2025"). **D27 inverted two of this layer's
recorded claims, and the inversion is the finding.** `SW-L05-038` said MotionWise was *"marketed as ASIL-D
capable with safety manual; no public certificate ID"* — **false**: the vendor's own certifications index
carries **five certificates with product name, date, standard and issuer**, including two **ISO 26262:2018
certificates from TÜV NORD both dated 2026-03-04** (MotionWise Schedule; MotionWise Schedule for QNX OS for
Safety 8.0) plus an ISO/SAE 21434 CSMS certificate dated 2025-01-15 issued to the *former* legal name. That
makes MotionWise **the only middleware in this wave that hands a customer a citable third-party certificate
for the middleware itself** — NVIDIA names an assessor without publishing certificate IDs (D25), Qualcomm
names none (D26) — and it is public **without an NDA**, which is a deliberate market posture. The second
correction is corporate, not technical: **TTP is sold by TTTech Computertechnik AG out of an *aerospace*
product tree, not by the NXP-owned automotive entity** (`SW-L05-048` attributed the protocol to the wrong
body), and **no current TrustMotion page supports Green Hills INTEGRITY**, against the "QNX/INTEGRITY/Linux"
formulation carried into this study. Caveats kept: the certificate *scope* (Classic SKU, per the 2025-11-14
product-brief filename) is narrower than the umbrella product, no SoC-specific certificate exists, and an
active programme's artefacts straddle three legal identifiers — administrative risk that lands on the
assessor's desk.

**Hard constraints — the licence finding, which matters more than any technology finding here.**
AUTOSAR CAPI 1.0 (announced 2026-08-20) does close the spec-to-code gap: it follows AP R20-11, has
forward-looking compatibility with some R23-11 interfaces, implements all 15 core functional
clusters, and ships code generators as source. But the `LICENSE` at the repository's default-branch
tip is verbatim AUTOSAR boilerplate: the material is "**for the purpose of information only**",
"**commercial exploitation … requires a license**", and "for any other purpose no part of the work
may be utilized or reproduced … without permission in writing". So: **AUTOSAR closed the
spec-to-code gap and left the code-to-product gap licensed** (dossier D09 grades this evidence-A and
its own conclusion; the register row `SW-L04-051` is the one that got the wrong licence and is now
corrected). Non-claim preserved: that is the repo-root `LICENSE` at branch tip read on 2026-12-26 —
not the release tarball's copy, not per-file headers, and not whatever a partnership agreement
grants. Three further constraints: **the current Adaptive Platform release is R26-11**, not the
R24-11/R25-11 baseline most 2026 material still assumes; **no AUTOSAR Platform Test or conformance
register is public**, so that sentence cannot be upgraded later; and vsomeip is **BMW's** (Copyright
2014-2026 BMW AG, MPL-2.0, 1,619 commits, with `build_qnx` and `Android.bp` in-tree), not Bosch's —
Bosch's open middleware gift is eCAL.

### L06 — Silicon, BSP and firmware

**Census:** 68 active records (entity 54 · software 14 · person 0 by design), shipping 33, null 18,
announced 7. This lane extended the `kind` vocabulary beyond SHARED.md's enums (`chip` 43,
`chipmaker` 7, `sdk` 5 …) because the schema has no value for a silicon part, and 33 records carry
evidence prose in `maturity` instead of the enum — so any count here must use the normalised map.

**Structure.** Four competing sets: the premium AD/ADAS socket (NVIDIA, Qualcomm, Horizon, Mobileye,
Tesla, Chinese challengers), the quiet volume winner (TI TDA4-class, NXP/Mobileye parts in millions
of L2 camera ECUs where **the Tier-1, not the silicon vendor, names the program**), the cockpit
franchise (SemiDrive X9 in mass production since 2021 across seven groups; Black Sesame
C1200/Wudang — "moves more units than any single western ADAS SoC but almost never appears in SDV
discourse"), and the board/SoM layer, which is thin in this library by admission.

**Who is winning and why.** The socket is being **divided, not opened**. NVIDIA holds premium and
China ADAS (Orin still shipping with named 2026 programs while Thor ramps — ZEEKR 7X on Thor-U,
Geely Galaxy dual Thor-U, Li Auto, BYD, XPENG, Leapmotor, plus Nuro/Waabi/WeRide); Qualcomm won
cockpit and mid-ADAS **on volume rather than TOPS** (SA8775P in Arcfox V9, 8650 in GAC Aion N60, and
its own June 2026 count of 18 design wins across 10 models for the 8397/8797 generation); and
Samsung and Intel have both *left* the automotive application-processor race (`L06-041`, `L06-066`) —
the competitor-set correction that a 2023 version of this list gets wrong. The strongest single
volume datapoint in the library is Horizon's: >17M automotive-grade chips cumulative, 26.3% of
China's ADAS domain-controller chip share in October 2026, Journey 6M designed into 100+ models,
Journey 6B with >20M lifecycle design wins, Bosch and Denso as customers (`L06-068`) —
vendor-reported and labelled so.

**Hard constraints.** **TOPS figures are not comparable and the vendors' own pages disagree about
the same part**: Qualcomm's and NVIDIA's headline numbers are aggregate/"full-modal"/sparse-network
marketing figures, MediaTek's 400 TOPS carries no AEC grade, **Hailo's own page says 40 TOPS INT4
for a part Microchip's page labels 20 TOPS**, and Mobileye publishes int8 with a suffix convention.
The adopted rule for this library: **no consolidated performance table without a per-cell
measurement basis.** D60 showed the same asymmetry in the *qualification* column, where the absence of a
number is itself data: **SemiDrive states its grade per tier** — AEC-Q100 **Grade 2 across the X9 line,
Grade 3 on the X10 flagship** (a real thermal down-scope signal for AI-cockpit silicon, with board-level
consequences if you migrate from X9) — whereas **Horizon's English Journey 6 page contains no AEC-Q100 grade
text at all**: the only qualification wording in the DOM is **AEC-Q104** for the Journey 6E/M "SiP Modular
Minimum System", which is the *multi-chip-module* standard and therefore a different claim from the family
"Grade 2" badge reported in `L06-033` — and that badge is image-only, not machine-readable. The strongest
Western-verifiable item in the whole Chinese lane is worded like a certificate and isn't one: Horizon's
annual report (HKEX filings 2026-04-30 and 2025-04-21) states that Journey 5, Journey 6, the toolchain, the
runtime library **and the Safety BSP** "passed the **SGS-TUV ISO 26262 ASIL-B (D)** functional safety product
certification" — **no certificate or report ID anywhere**, and the "(D)" must be quoted verbatim because it
denotes ASIL-D rigour supporting an ASIL-B top-level target, not an ASIL-D part. Two answers here reframe questions nobody had framed cleanly. *RISC-V is
qualified in the toolchain before it is qualified in the car* — IAR and TASKING ship
functional-safety RISC-V toolchains and Vector ports MICROSAR, while Quintauris is demo-stage,
Infineon's first RISC-V automotive MCU (AURIX RC1) targets samples in 1H 2027, and the shipping
safety islands remain Arm Cortex-R52+ lockstep / M7; penetration in western production safety ECUs
is close to zero. And *the memory shortage is an architectural driver, not a procurement footnote*:
cockpit-driving fusion is being sold as a DDR argument (~30% less DDR, roughly $500 of system cost)
against DRAM contract prices +70–100% on 2026 contracts and a cumulative move above 400% from 2024
to end-2026 with HBM taking wafer allocation, while AEC-Q100 takes up to two years and a
manufacturing cycle is ~26 weeks. Those two records (`L06-052`, `L06-065`) are **not companies** and
are excluded from the table above's entity logic. One Rust datapoint changes the MCU question:
Ferrocene is open-sourced and TÜV SÜD-qualified, and 26.08 (2026-11-17) is the first release with
qualified Armv8-A and x86-64 targets for QNX SDP 8.0, with a Red Hat collaboration announced
2026-10-13 — so the open question is now qualified *silicon targets*, not a usable compiler (D33,
which also corrects "Ferrocene is open source": it is *source-available under a commercial licence*,
and separately the **first Rust toolchain certified to IEC 62304 Class C**, 2025-01-14).

### L07 — OTA, diagnostics, telematics, vehicle data, cloud, digital twin

**Census:** 90 active records (entity 43 · software 44 · person 3); maturity shipping 76 — the
highest shipping density of any layer, which is itself a warning about how loosely this layer uses
the word.

**Structure.** The layer's real story is a **retreat, documented with dates**. The independent OTA
vendor tier collapsed to one venture-backed survivor with credible named production programs
(Sibros) after Wind River sold Airbiquity to Aptiv (completed 2022-12-23) and Karma Automotive took
the remaining assets and key personnel (announced 2024-02-27), while Vmoso pivoted out of
automotive. At the same time the **hyperscalers retreated from the vehicle-side vertical instead of
advancing into it**: AWS IoT FleetWise stopped accepting new customers on 2026-04-30 and its
successor is a solutions-library blueprint ("Connected Mobility on AWS") rather than a service;
Azure Sphere is being retired (announced 2026-03-20, MT3620 EOL 2026-07-31, service support to
2031-07-31) with migration advice pointing back to generic IoT Hub + Device Registry + Device
Update; Azure IoT Central retires 2029-09-20; and there was **no** "Azure Connected Vehicles" rename
— MCVP is a partner-side composition, not a SKU.

**Who is winning and why.** Update back-ends commoditised into components every OEM must integrate
and operate itself (EB cadian Sync / EB OTA Master, ETAS VOCARIO + VSP Suite, Vector MICROSAR +
bootloader + vFlash, Harman Ready Upgrade) — and they keep selling even where an OEM claims in-house
OTA because ISO 24089:2023 maps into **UN Regulation No. 156** SUMS: **regulation forces process,
not product**, making update tooling a compliance purchase rather than an engineering one. On the
data side, the value did not vanish, it moved: the independent vehicle-data marketplace is gone
(Wejo into administration and delisted; Otonomo sold to Neura and no longer a marketplace) while
Cubic3 — an active player — publishes that connected-service subscriptions earn most OEMs **under 1
percent of revenue**. The money sits in the connectivity-and-provisioning **security** layer, where
GSMA SGP.32 v1.3 with SAS-UP and eSA accreditation plus TCA packaging is what Kigen, Thales/IDEMIA,
Telenor IoT, Vodafone Automotive and Cubic3 actually sell (dossiers D53, D54).

**The layer's one disclosed number is small, and that is the finding.** Softing AG — the OEM-class
diagnostic toolchain vendor that actually publishes — reported an **Automotive segment of EUR 18.6 M for
9M-2026, −23 % year on year, with segment operating EBIT of −EUR 0.5 M** (group 9M-2026 EUR 57.8 M, EBIT
−EUR 3.5 M, FY guidance EUR 80–85 M; FY2024 peak Automotive EUR 26.0 M), on **408 employees** (`L07-040`,
`SW-L07-008`, D56). The tools that gate aftermarket service revenue — revenue OEMs may price under Art 63(1)
of Regulation 2018/858 — are made by a loss-making mid-cap SME, while **GSMA's and CCC's provisioning
economics are undisclosed by construction** (D53: the only public prices in SGP.32 are *conformity* prices —
audit fees). D55 measured the same asymmetry on the digital-key side: CCC's certified-product register shows
**115 products in 2025**, which at the US$7,000 Adopter ceiling is **≤ US$0.8 M of certification revenue**, so
CCC's institutional power is not its cash flow; and D56 found **no register row for codency exists at all**,
despite the L07 brief naming it as a Vector asset.

**Hard constraints.** **AUTOSAR standardised the manager and never the campaign** — *corrected 2026-12-26
after D30 read the AUTOSAR documents: this sentence was too strong.* Adaptive **UCM** exists, and so does
**V-UCM** (vehicle-level UCM: requirements **R23-11, 2023-11-23**; specification **R24-11, 2024-11-27**),
which *does* model a vehicle-level campaign-readiness state. What remains true, and is the finding the claim
was reaching for, is that V-UCM is **Adaptive-only**, and there is still **no standard delta format, no
standard cloud-to-vehicle campaign protocol and no standard A/B or rollback policy** — the back end, the
signing chain and fleet orchestration are unstandardised. Classic ECUs still run vendor bootloaders driven by
UDS 0x34/0x36/0x37, and the Android lineage (AOTA, UpdateEngine, Virtual A/B) grew up in a parallel universe.
The one artifact that crossed ecosystem boundaries is **Uptane — and only its security model, not a runtime**;
OMA LwM2M stayed in general IoT. SOVD is the live attempt to close the gap and the only standard where
Vector, Softing and AUTOSAR appear as co-implementers — but see L12: **the SOVD timeline in this file's
earlier draft ("no numbered release since 1.0.0, 2022-06-30") is wrong**; ASAM SOVD **1.1.0** exists (its own
async trigger/cyclic data-access wording is quotable from ASAM material), it was balloted into **ISO
17978-1/-3:2026** (a **Part 2** publication is corroborated only by D14; D20 could not reach `iso.org` and
refuses to confirm it — every ISO citation in this library carries that block), **ISO/AWI 17978-4 opened
2026-08-18** and ASAM's roadmap item P_2025_05 points at
**1.2.0 (project 2025-12-01 → 2027-12)**. *One date is held at grade B and two lanes disagree on it:* D14
places the 1.1.0 release in **December 2025** from a Vector workshop deck (cover 2025-08-05, footer
"V0.8 | 2025-07-31", marked internal-use), while D20 — reading ASAM's own roadmap page by page — found **no
December-2025 1.1.0 event at all**, only the **v1.2 kickoff on 2025-12-01**, and calls the December date a
probable transcription of the kickoff. So: SOVD is *not frozen*, it is *in motion*, and the exact release month
is not established — which is a different risk to a programme pinning on it, and one this library refuses to
smooth over (dossier D14 still grades the *spec* incomplete: stateless sessions, no pagination, no authz
model, a per-instance query amplifying to a whole snapshot, no error model for partial reads). Independently, `SW-L06-010` records that bootloader updates are handled separately from A/B image
slots on the silicon side and calls it a recurring field-return cause — two lanes, two layers, the same seam.
D56 adds the layer's hardest negative: **there is no certification scheme for diagnostic tools at all** —
no certificate, no assessor, no public register — and the 2026 RMI delegated act (ST-7952-2026-ADD-1) routes
aftermarket access through EN ISO 18541 use-case packages, API1, OEM-agreed third parties, X.509 repairer
identity, TISAX/ISO 27001 for tool makers and the CRA, while **the strings ODX, ISO 22901, UDX and TDX appear
zero times in 22 pages of annex text**: the open format does not protect the aftermarket, the regulation
does — on OEM-set fees under Art 63(1) of Regulation 2018/858.

### L08 — Automotive cybersecurity and functional-safety assurance

**Census:** 66 active records (entity 46 · software 17 · person 3); shipping 37 — an assessor-heavy
layer where most "products" are services.

**Structure and who is winning.** Consolidation is the story, all of it verified against primary
releases: **LDRA → TASKING**, not Aptean (TASKING/LDRA joint release 2025-02-12; Aptean was the
*prior* owner, which is why the common narrative says Aptean); **medini and SCADE are Synopsys**
post-Ansys (announced 2024-01-16, completed 2025-07-17); **ESCRYPT was acquired by ETAS in August
2012 and fully integrated in 2022** — two dates, which is why the branding still appears separately;
and **Karamba Security is not Bosch-backed** (VC capital: Paladin-led $12M Series B 2017, WTI $10M),
which was my seed and my error. **ISO/PAS 8800 is published** (ISO/PAS 8800:2024, *Road vehicles —
Safety and artificial intelligence*, released Dec 2024) — earlier industry material treated it as
forthcoming. And **it has now been certified against**: on **2025-06-22 SGS-TÜV Saar GmbH announced it
"awards Geely Auto the AI safety process certificate in accordance with ISO/PAS 8800:2024"**, framed as
"the world's first certification for AI safety processes in the automotive sector", with the SGS group
note of **2025-08-05** adding that it "followed an extensive independent audit process conducted by
SGS-TÜV Saar" (gap analysis, several process audits, named lead auditors; scope = Geely's safety centre,
algorithm team and data team) — so the layer's earlier line that no OEM-publicised PAS 8800 claim exists
is **false** (`SW-L12-027`, corrected by D48). Two distinctions survive the correction, and they are the
point: it is a **process** certificate, not a product or vehicle certificate, and **no certificate number
was published** in either announcement (`sgs.com` returns 403 to automated fetch; the readable
sgs-tuev-saar.com mirror carries no reference). Nothing in it shows a PAS 8800-assessed AI function in a
customer vehicle.

**The finding that limits three other layers.** AI-safety assurance evidence today comes from
**assessors** (TÜV SÜD certifying Mobileye L4, TÜV Rheinland PAS 8800 services) rather than from
mature tooling. The same pattern constrains L09 (validation), L11 (toolchain) and L12 (standards),
and it is why no AI codegen claim in this library is qualified. Anchor the ISO/SAE 21434
cost-and-schedule question on **peer-reviewed studies** — the Chalmers gap analysis and the
Mälardalen implementation challenges — rather than consultancy decks.

**Hard constraints.** A lane's failed search is a measurement failure, not absence: L08 listed
**IDEMIA** among dropped seeds, which is false — IDEMIA is a material SDV supplier (eSIM, connected-car
connectivity, digital-key access) and on **2026-02-24** IDEMIA Secure Transactions announced a
global eSIM connectivity-management deal with **Hyundai Motor Group** covering Hyundai, Kia and
Genesis. It now has an entity record in L07 with cross-references from L08 and L10, and the HMG win
is noted for L18. `research` is not in the maturity vocabulary and was mapped per record rather than
admitted. Isograph's change of control is recorded **via both parties' own sites** as a March 2024
acquisition by PeakAvenue (Lübeck), a Main Capital Partners portfolio company — register spelling
`PeakAvenue`, one word — after my competing hypothesis (that the lane had confused it with a
Daimler-Truck/Microsoft JV of the same name) was searched and found unsupported.

### L09 — ADAS/AD software, simulation, HIL/SIL, validation

**Census:** 88 active records (entity 49 · software 38 · person 1), every record with at least one
URL; maturity shipping 34 · ramping 11 · announced 2 · discontinued 2. Confidence: high 10 · medium
51 · **low 27** — the low tail is kept deliberately and must not be silently upgraded.

**Structure.** Three stacks that the industry conflates: the tool-and-HIL installed base (dSPACE,
ETAS/ENGAUGE, NI, Vector VTsystem), the simulation and scenario layer (CARLA — real-time 100 Hz on
8× RTX 4090, now at 1.0, but still a single-node, single-GPU baseline and its own docs disclaim
HIL-grade fidelity per D39 — plus Foretellix, Applied Intuition, R2C/Carla-class rivals), and the
sensing/stack layer where **silicon and stack are sold together** (NVIDIA, Qualcomm, Mobileye,
Horizon).

**Who is winning and why.** Consolidation of the validation layer is the answer. NXP bought the
motion-control middleware vendor; Bosch is simultaneously on **NVIDIA Thor and Horizon**;
Qualcomm×Wayve landed on Snapdragon Ride (2026-03-10); and **LABCAR HiL IP moved from ETAS/Bosch to
China's Vehinfo** — but *partially*: Shanghai 蔚赫信息 (founded 2016) acquired the ETAS/Bosch HiL
brand and technology in late 2022 with the first LABCAR HiL delivery 2023-12-18, **yet ETAS still
distributes DESK-LABCAR v3.8.0**, so the correct sentence is a China-localised partial transfer, not
an ETAS exit from HiL.

**Hard constraints — and this lane falsified my premise correctly.** I seeded "dSPACE insolvency
proceedings — get the current state". **No such proceeding exists**: dSPACE's own 2025-04-29 release
describes the Hanselmann owner family arranging a **generation change** and reorganising into a
global group structure. The lane's reframing is the better finding: the threat to the HIL installed
base is **architectural, not financial**. Second constraint, and it is a §2 headline: **ASAM ships
two parallel scenario standards** (OpenSCENARIO XML 1.4.0 and DSL 2.2.0, OpenDRIVE 1.9.0) whose own
pages concede results differ across simulators, with OpenX in maintenance mode — **the
scenario-exchange layer that validation evidence rests on is fragmented by its own maintainer's
admission.** Third: Foretellix was not acquired; it *bought* Metamoto (2020-10-07/08, not recent).
Fourth: NHTSA's standing-general-order crash counts (411 vs 194 year on year) carry **no exposure
denominator** — a measurement gap recorded in §4.

### L10 — Cockpit, HMI, connectivity, audio, maps

**Census:** 58 active records (entity 31 · software 27 · person 0), high confidence 21.

**Structure.** Four battles: the cockpit OS (AAOS vs vendor stacks vs Chinese systems), the
display/audio surface, connectivity/digital key, and maps/navigation. Two corporate facts change the
supplier list: **CarUX completed its merger with Pioneer's car-infotainment business on
2025-12-01**, and **Autotalks was acquired by Qualcomm** (not Astera, as I guessed), alongside
LG Innotek as a real V2X module vendor with a Wi-Fi 7 design win at SOP 2027. The lane also found
and fixed an error in **its own file** — Panasonic versus the DENSO TEN lineage, where Fujitsu Ten
is the actual ancestor.

**Who is winning and why.** Android Automotive is winning the cockpit OS where an OEM has no
realistic alternative (Ford, Audi/Porsche, Volvo, Polestar, Hyundai Pleos Connect, Renault), and
Chinese vendors win the China cockpit outright — the dossier on the C-V2X stack (D30) records that
GB 44721's Annex B freezes the RSM message set and that **the RSI is deliberately left unimplemented
as a reserved message, which is a spectrum-management decision, not a technology gap**.

**Hard constraints — four of my seeds were false.** **Aliro is not a car-key standard** (it is
building-access/IoT; the digital-key record set is CCC plus ICCE only — D55 landed, and then reversed
the census's commercial framing of CCC Digital Key from "royalty-free FRAND" to **plain FRAND**, clause
6.1 of the IPR policy read in full). **Cerence was
not taken private** — still Nasdaq:CRNC, ~$312M FY26, and that figure must be pinned to a dated
filing before quoting. **WayRay is bankrupt (2023)**, not merely sold or defunct. And **"Bosch
CGR", "AUTOSAR audio" and "Ethernetaudio" are not real artifacts** — my inventions, dropped.

### L11 — Engineering toolchain and ALM

**Census:** 73 active records (entity 24 · software 47 · person 2), high confidence 36 — the
best-evidenced layer in the study, because its facts are product pages with dates rather than
strategy statements.

**Structure — the layer's core finding, and the one a reader is most likely to use: there are two
toolchains, not one.** The Classic ECU chain (DaVinci/ISOLAR → Embedded Coder/TargetLink/SCADE →
TASKING/HighTec/GHS → TRACE32/winIDEA → CANoe/INCA → TESSY/CAST → Polarion/Codebeamer/DOORS) is
complete, mature and **closed**. The SDV-central chain (Git, GitLab/Azure DevOps, Dev Box, Yocto,
CMake, LLVM, sanitizers, pytest/robot, OTA artefact pipelines) is open, competent and has **almost
no safety story**. **No tool spans the boundary and neither do the people** — an AURIX programmer
never sees the cloud pipeline and an SDV engineer cannot read an A2L. *Any claim that an OEM runs
one unified toolchain is a slide, not a state.*

**Who is winning and why — "mandatory by contract, not by merit."** The evidence is concrete: CANoe
is on every AUTOSAR programme because *the OEM test spec names Vector interfaces and CAPL*; DaVinci
because MICROSAR is bought with it; TRACE32 because nobody wants to be first to accept an
alternative debugger on a safety item; DOORS because twenty years of DXL automation plus auditor
familiarity beats any feature comparison. Where merit *did* decide, it looks like Embedded Coder (the
model is the normative artifact), SCADE (generator correctness survives an ASIL-D review without an
enormous test burden) and Polyspace (proof of absence of run-time errors is the one deliverable an
assessor cannot ask you to redo). Ownership churn is now the decisive variable: **Siemens agreed to
acquire Lauterbach on 2026-11-10** (confirmed by both principals; close expected H1 2027), which
moves the debug chokepoint and converges the two automotive debug houses into two competing groups
(Siemens/Lauterbach vs TASKING/iSYSTEM/winIDEA); **Schneider Electric agreed to acquire PTC at
$205/share (Merger Agreement dated 2026-10-04, announced 2026-10-05; ~$22.6 bn equity / $23.7 bn implied
enterprise value — the two figures D42 showed are both in the same SEC-filed release, not a conflict), and
PTC shareholders APPROVED on 2026-12-17** (For 79,692,343 / Against 56,191 / Abstain 325,098; 80,073,632
present = 73.71 % turnout) — **but as of 2026-12-26 the merger has NOT closed**: PTC is still the Nasdaq
registrant and still filing, the remaining conditions are HSR and CFIUS, and the joint release says close is
"anticipated by Q3 2027", so the correct state is **approved, pending close**, never "approved" simpliciter.
That puts Codebeamer — one of three ALM tools holding automotive requirements — inside an
industrial-electrical company, which no automotive source is discussing. D42 filled the layer's other gaps
from the same filings: PTC's **FY26 (ended 2026-09-30) revenue is USD 2,733.4 M** with ARR USD 2.51 bn, and
**ThingWorx and Kepware were divested in Q2 FY26**, which deletes the IoT leg of the "Codebeamer sits next to
connected-vehicle tooling" argument while surfacing **pure::variants** — PTC's own 10-K reads "Our Codebeamer®
**and pure::variants™** ALM solutions", yet the register had no row for the variance tooling that ECU-variant
programmes depend on.

**Hard constraints — three deliberate negatives, stated as results.** **AUTOSAR publishes no build or
CI tool and no current SARATOS**; what it publishes is **CAPI**, corroborated independently by two
lanes. **No shipped AI coding or agent feature has a qualification kit** — CANoe 20 SP2 with AI
agents/MCP (2026-08-19), Simulink+Polyspace Copilot R2026a, Polarion Copilot API, Visure X
(2026-11-12), Vector FLOW — all undated by certification. **ARCCORE's 2018 absorption by Vector
means the independent second AUTOSAR BSW source is gone.** Seed corrections that the industry
repeats wrongly: **Polarion did not change hands** (still Siemens DISW since 2015; what changed is
the push to Polarion X), **Ansys→Synopsys was announced 2024-01-16 and completed 2025-07-17**,
**TESSY is Razorcat's, not dSPACE's** (dSPACE is distributor), **Jama went to Francisco Partners**
(2024-03-18, reported $1.2bn), **Tasktop is Planview's, not Celigo's**, and "OpenMAST" was really
openMDM → Eclipse MDM|BL (`SW-L11-037`). **The campaign's one named ownership gap is now closed:** the register
had left **TASKING's corporate parent** null (tasking.com returned HTTP 401, and the "Hitachi" claim was searched
and NOT confirmed — the only sourced Hitachi automotive-software acquisition is seneos GmbH, 2020-04-16). D36
supplied it from a dated legal advisory record: **FSN Capital is TASKING's financial owner**, and before that it
was **Altium's Embedded Tool Division** — with **iSYSTEM since September 2022** and **LDRA 100 % acquired
2025-02-12**, i.e. the compiler, the debugger and the static analyser are one company. **`isystem.com` now 301-redirects
to `tasking.com` (checked 2026-12-26)**, so the absorption is complete at product identity, not just on the balance
sheet. TASKING's HQ remains deliberately unresolved: the 2020 Altium-era release is datelined Amersfoort, FSN-era
releases are datelined Munich, the register said Breda/Amsterdam — the ownership chain is date-evidenced, the city
is not.

**Three numbers the layer needed and did not have (D36, D43).** First, the compiler concentration is now arithmetic
rather than adjectives — **fully-evidenced** suppliers per target family: **TriCore/AURIX 2** (TASKING, HighTec; GHS
is a third *claimant*), **RH850 1** (HighTec's RH850 kit read "(in development)", so the second-largest automotive MCU
family has a single evidenced supplier), **Arm Cortex-R/M 3–5**, **C166/ST10 1 — sole-source** and being designed out;
and debug is **2 on the automotive cores, one of which is now the compiler vendor**. Second, **zero publicly citable
certificate numbers exist across HighTec, TASKING, LDRA and AbsInt**, so the concentration is invisible exactly where it
is tightest. Third, D43 proved by exhaustive sweep of the whole register — **its own count: all 1,330 rows as the
file stood when it read it; 1,332 lines parse now** — (**3 incidental hits, 0 product records**) that
**the register has no version-control product row at all** — even though this layer's own ALM thesis is a bundled
"repository + ALM + static analysis" toolchain, and even though the one Clause 11 *tool* qualification in the ALM lane
belongs to **P4**, which has no row either. D43 also broke the ReqIF assumption that made ALM look like an interchange
solution: **Helix ALM 2026.1 implements ReqIF 1.2 import-only, append-only, requirements/documents only** — "Exporting
requirements and documents from ALM to ReqIF is not supported at this time" — so it cannot be the OEM↔Tier-1 ReqIF hub
recorded in `SW-L11-044`.

### L12 — Standards bodies, foundations, open-source projects

**Census:** 58 active records (entity 14 · software 44 · person 0), high confidence 40 — the most
high-confidence layer, and the one whose *documents* no other lane could read.

**Structure.** This layer is where the study's legal corpus lives: UN Regulation **No. 185**, UN
**GTR No. 26**, the 2024–2026 **GB** standards, the ISO/TC 22 subcommittee structure
(`SW-L12-007`), ISO 26262:2018 Parts 1–12, ISO 21448:2022, ISO/SAE 21434:2021, ISO 24089:2023,
ISO/PAS 8800:2024, and the EU block 2019/2144, **2023/2854 (Data Act)**, 2024/1689 (AI Act), 2024/2847
(Cyber Resilience Act), plus SAE J3016, UL 4600 and AVSC. L02 holds the China *market*; L12 holds the
China *text* — recorded with `license: closed (full text not accessible)` or `registration
required`, which is itself the finding: **the Chinese automotive-software corpus is cited by every
other lane and readable by none of them.**

**Who is winning and why — and the answer is "neither flagship".** Eclipse S-CORE reached **1.0 on
2026-12-15** (`SW-L12-005`; 0.10 in Nov 2026), founded 2024 by Accenture, BMW, ETAS, Mercedes-Benz
and Qorix, now 30+ companies, Apache-2.0, reference integration on QNX and a Qualcomm mCU/SoC, and
explicitly **no certification for the stack** — the project ships safety *evidence artifacts* and the
adopter remains responsible for ISO 26262 compliance. Read against L05's CAPI finding, the two
flagship open core stacks fail in **opposite directions: AUTOSAR published code without rights;
Eclipse published rights without a certificate** — and neither publishes the thing a programme
actually buys. Registrar data makes the point numerically: a snapshot of `projects.eclipse.org`
taken 2026-12-26 covering **600 project records across 30 pages** shows **S-CORE 1.0.0 with 279
contributors and 63 committers as the only SDV-tagged project with triple-digit contributor counts**;
Zenoh 1.9.0 and openPASS 1.2.0 (28 committers) follow; Apache-2.0 dominates; and `Eclipse S-CORE
Verified` is the only project combining a safety-case orientation with a separate verification-
tracking project. Stated limit: those are the registrar's **elected-member lists**, which undercount
GitHub authors — they measure *governance participation, not usage* — while empty
`latest_release_name` fields are the stronger signal, because a release must be registered to appear.

**Hard constraints — four dates that change the evidence a programme must produce.** **UN R185 and
UN GTR 26 were adopted at the WP.29 June 2026 session** (secondary press: 24 June 2026) — but *corrected
2026-12-26 from D45, which read the status lines rather than the headline*: **R185 is not yet in force**.
Its deemed-adoption window runs to **≈ 2027-01-28** (UN Secretary-General receipt 2026-07-28 plus the
six-month objection period), so an "adopted = applicable" reading overstates it by seven months.
**Zero production approvals as of 2026-12-26**; EU and Member States voted in favour; and the Commission's
implementing text, `Ares(2026)9546590`, is **not adopted — still a blank-numbered draft** (EUR-Lex returned
HTTP 202 with an empty body). The structural point the market layer needs is unchanged and now sharper:
**R185 gives immediate type-approval reciprocity among 1958 Agreement parties; GTR 26 is a technical base
that must be transposed nationally and no national transposition is verified anywhere by this date** (Canada
had consulted, not transposed) — so "worldwide harmonised ADS approval law" is false on this register's own
evidence. **The update regulations, by contrast, are already live and quietly moved.** `SW-L12-013` was
corrected by D46 on its two central facts: **in the EU, R156 has applied to *all new complete vehicles* —
including small series and special-purpose — only since 2026-07-07**, with multi-stage completed vehicles
following 2029-07-07 (the census's "same dates as R155, all new vehicles 7 July 2024" is the exact
misconception D46 names), while **R155** has applied to all new M/N registrations since 2024-07-07 and reaches
category L on 2027-12-11 (new types) / 2029-06-11 (existing types); and **R156's 01 series of amendments was
adopted November 2025** (GRVA/2025/28 → WP.29/2025/147) and has been **binding on applying contracting parties
since 2026-06-04 — and it is precisely the RXSWIN provisions it revises**, which re-opens evidence built on the
2021 text. A Japanese working document (TFCS-38-07, 2026-06-26) was *still* seeking clarification of that rule
three weeks after it became binding. **R155 Draft Supplement 4** was adopted by GRVA in September 2026 with the
WP.29 vote scheduled **March 2027 — not yet in force**, and the same-authority proposal is opposed by
OICA/CLEPA/CLCCR. **AUTOSAR AP is at R26-11**, not the R24-11 baseline the industry's tooling claims
still assume (R26-11 also *added* functional clusters, so "15 in total" is wrong — R26-11 has more;
the CAPI repo README is itself out of date). **MISRA C:2025** is the current edition (Addendum 1
2024-02, Addendum 2 2025-05, DIR 2025-04-02) and the genuinely newsworthy item is that a mainstream
automotive coding-guideline body is **formally reasoning about Rust applicability** — with the change
list (4 rules added, 2 removed, 1 disapplied, 13 modified vs C:2023) sourced from **Parasoft**, a
commercial implementer, and therefore held at medium confidence. **Euro NCAP's 2026 protocols**
(announced 2025-11-26; Overall v10.0, Assisted Driving v11; a 50% minimum in Driving Collaboration;
speed-limit accuracy verified **on real roads rather than in a lab**) are "not a certification" yet
gate marketing claims, which is why R185 and Euro NCAP are nominated as the two 2024–2026 changes
that most altered required evidence. Two more structural facts: **AGL runs two release lines on
different Yocto bases simultaneously** — `Vibrant Vimba 22.0.0` (announced 2026-10-20, Yocto Wrynose
6.0.2, rolling) and `Ultimate Unagi` (Scarthgap-based, ~2-year support) — a real adoption decision for
anyone saying "AGL"; and **SoDeV** (initial Dec 2025, developer availability 2026-05-14) is
contributed by Toyota, Honda, Mazda, Panasonic Automotive, AISIN and Renesas, the clearest evidence
that the Japanese OEM axis still invests in a Linux Foundation home rather than a European one.
**COVESA VSS 6.1 under MPL-2.0** is the only cross-body artifact in the wave consumed by COVESA,
Eclipse SDV (Kuksa), AGL and — per COVESA — AUTOSAR, plus MathWorks/ETAS/Elektrobit tooling; note
that the version *and* licence come from the same generated-docs host, so it is one source. Finally
`SW-L12-050`: **SOVD has had no numbered second release since 1.0.0 (2022-06-30)** while OpenODD
reached 1.0.0 only 2025-04-03, and `SW-L12-031`: **Eclipse TSF is v0.5.0, registered under
`technology.tsf` rather than `automotive`, with 11 committers** — "a 0.5.0 version means no stability
promise, so claimed production use warrants scrutiny."

### L13 — Services, engineering partners, analysts

**Census:** 80 active records (entity 72 · software 4 · person 4), 0 unsourced; confidence
deliberately medium-heavy (15 high · 61 medium · 8 low) because almost everything here rests on a
vendor's own release or a paywalled study. `kind` values `consultancy`, `media`, `community` extend
the schema enum and are preserved in `all.jsonl`, rolled up only in the CSV columns.

**Structure and what only this layer could contribute: the ownership map of the people who tell the
industry how big it is.** **Capgemini never acquired Expleo** (my false seed — Expleo is independent,
and an S&P 'B-' rating on Expleo Group SAS, ~€1.3bn revenue / €63M adjusted EBITDA 2025, is
incompatible with Capgemini ownership; Capgemini's automotive scale is the 2015 Altran deal).
**AKKA + Modis = Akkodis**, an Adecco Group brand; no "MMT" exists. **Ricardo was not "spun off
consulting" — WSP bought all of Ricardo plc for £281m, completed 2025-10-09.** **Strategy Analytics
belongs to TechInsights (2022)**, so post-2022 automotive citations of that name belong to a
PE-backed teardown house. **Canalys and Omdia are the same house** — any lane citing both as two
sources is double-counting. **Luxoft is still a DXC Technology company** (measured on the live site:
title, "DXC Luxoft" logo, © footer, 17,000+ employees, 61 offices, 28–29 countries) — my doubt was
wrong and is retracted, with the caveat kept that I measured branding, not DXC's filings, and did not
resolve whether DXC's 2024–25 divestiture to CGI was ever meant to include Luxoft. **QNX is still
BlackBerry** — and this lane corrected itself in place after an interim draft asserted a divestiture.
**Renesas agreed to buy Aras** ($2.25bn all-cash, announced 2026-12-18, completion expected H1 2027):
a fact L13 correctly pushed to L11 rather than minting, which is how facts get lost between lanes, so
I verified it. My competing hypothesis — that the lane had confused Aras with Renesas' 2024 Altium
buy (AU$9.1bn, closed 2024-08-01) — is false; **they are two separate acquisitions**, and the real
finding is stronger than a correction: **a semiconductor vendor now owns a mainstream open-architecture
PLM platform on top of owning Altium.**

**Behavioural counterweights that do not depend on market sizing:** QNX's finding that ~35% of
engineering time goes on plumbing, the Eclipse SDV / Automotive IQ census showing 53% open-source
use, and **five mutually incompatible SEO market reports which, taken together, disqualify an entire
class of citation** — a method, not a datapoint, and the template for §3. Three records are
deliberate group objects (`L13-048` market-report mills — the lane's **negative reference class**,
`L13-065` Gasgoo/CnEVPost, `L13-081` EE Times group). And the rule that follows from this layer:
analyst numbers enter §2 as *"claimed by"*, with the sponsor named where the study is vendor-sponsored
(the Sonatus-sponsored "2026 SDV Reality Check" is the case this lane caught).

### L14 — People, academia, research institutions

**Census:** 93 active records (entity 19 · person 74 · software 0), 0 parse errors, confidence 36
high · 54 medium · 3 low. **20 of the person records are single-sourced**, each flagged in the lane's
own notes — exactly the disclosure this layer needed, because it is the highest hallucination-risk
lane in the campaign and a wrong answer here is an accusation about a real person.

**Structure.** Four populations: incumbents running software organisations (CTO/CDO level),
founders who pivoted from autonomy to licensing, academics whose work is the evidence base for
safety and security claims, and standards/open-source governance figures. Persons were merged across
lanes **only** on verified affiliation plus at least one corroborated role field; a similar name, or
one lane using a person as an owner pointer, is not evidence of identity.

**Verified headline role claims (all four confirmed individually).** My seed **"Peter Fichtinger,
AUTOSAR GmbH" does not exist** — AUTOSAR's 2026 chairperson team is Thomas Rüping (Bosch) as
Chairperson, Ralf Schneider (Mercedes-Benz AG) as Deputy and Christian Nickl as Project Leader Team
spokesperson, effective 2026-01-26. **Markus Schäfer left the Mercedes board from 2025-12-01** — Jörg
Burzer took the CTO portfolio; Michael Schiebe took production/quality/supply chain. **James Kuffner
is Symbotic CTO** (effective 2025-01-01), having given up the Woven CEO role in **October 2023** — not
2025, which corrects both the common narrative and my own draft (`P-L01-002` → `P-L01-003`).
**Amnon Shashua announced a step-down as Mobileye CEO on 2026-07-23** — with wording that matters:
he steps down *upon appointment of a successor*, stays as director and is offered chairman, so the
record reads *announced transition*, not *departed*. Other corrections: Kate Stewart is not the
right framing for LF automotive/AGL, "Kumar?" resolves to **Raj Rajkumar (CMU)** and not Waymo
leadership, Philip Koopman is emeritus, and Milan Curic remains at Stellantis.

**Hard constraint.** `P-L12-001` — my brief's own example of a good canonical record — was
**fabricated**, and the lane's explicit refusal to mint it is why this layer is trustworthy. The
campaign rule stands: a person record requires a dated source for the role; `former[]` is unioned
across merges and never adjudicated, so it is not evidence of current position; and no
former-affiliation claim was made without dated corroboration.

### L15 — E/E architecture, in-vehicle networking, harness, Tier-2/3

**Census:** 77 active records (entity 50 · software 26 · person 1), high confidence 21. This lane
changed the shape of the study more than its record count suggests, because it is the only lane that
read the layer where the SDV promise meets copper, plastic and a qualification lab. It also repaired
its own file honestly: 37 early entity records lacked the required `layer` key, so it inserted
`"layer":"L15"` and re-parsed all 81 lines rather than rewriting content.

**Structure and who is winning.** **By-wire chassis, not zonal compute, is the 2025–26 E/E story.**
China's **GB 17675-2025** made a mechanical steering column optional (in force 2026-07-01) and
Nexteer shipped >50,000 steer-by-wire units in 2026 — with the caveat that the unit counts come from
Gasgoo (secondary) and the same article says EMB is "**essentially** ready for mass production", so
the register says *market-ready*, not *production-ready*. Meanwhile **the automotive-Ethernet socket
stopped being a merchant market**: Infineon closed Marvell's BRIGHTLANE automotive-ethernet business
on 2025-08-14 (US$2.5bn all-cash, dual primary; the $225–250M figure is Marvell's **fiscal-2026
guidance**, which a secondary outlet mis-dated to "calendar 2025"), and `L15-005` is marked
`superseded` — which directly contradicts the "2019" date repeated across the industry's own
reference material.

**The most useful thing this layer produced is a negative with teeth.** *Not one Western OEM or
Tier-1 in the record set published a production ECU count*, while the savings that **were** published
are all physical: BMW's ~600 m less cable, ~30% lighter harness, ~150 fuses replaced. So the
circulating "100+ ECUs to fewer than 10" analyst line — itself sourced to a 2026-06-16
MarketsandMarkets claim and parked in `SW-L15-012` as a **claim record, not a fact** — has no BOM
behind it anywhere. **A zone controller in 2026 is first a power-distribution device.** One
qualification from L02, which is why §3 is worded narrowly: the only published production ECU count
anywhere in this library is **Chinese and vendor-originated** — Leapmotor LEAP3.5/四叶草 claims 200+
ECUs reduced to 22 and 996 m of harness (`SW-L02-040`, corroborated by two independent Chinese
write-ups and a Leiphone teardown, but never an independent BOM).

**Hard constraints.** "Zonal is shipping" is a much shorter list than the conference circuit implies:
BMW Neue Klasse, VW Group China CEA (SOP announced 2026-01-28, concept→series in ~18 months), and
Tesla's central-plus-region. Four of my seeds were killed here: **"MIPI A-PPHY"** (the spec is **MIPI
A-PHY** / IEEE 2977-2021 — D50 confirms `A-PPHY` does not appear in the specification), **ETKA** (VW's
parts catalogue, not a bus), **IO-Link** (industrial), **AUTBUS** (IEC 61158 Type 28, factory automation).
**The A-PHY version ladder in this file's earlier draft was itself wrong and is retracted as of 2026-12-26:
it cited "A-PHY v0.9 announced 2024-09-12", and no `v0.9` appears in MIPI's specification page, in D50, or in
any lane record** — the sentence was a garbling of the census's (also wrong) "v2.0 announced 2024-09-27".
The measured ladder is **v1.0 Sept 2020 (adopted as IEEE 2977-2021) → v1.1 Dec 2021 → v1.1.1 May 2023 →
v2.0 July 2024 → v2.1 September 2026, current**, with **no 1.2.x line at all**, so any "1.2.3 published"
quotation is an error for the v1.1.1 errata release and should be graded C. D50's second trap is a
number, not a date: **"32 Gbps" is true of two different physical things** — v1.1 as a 4-coax **Star-Quad
at 2×16 Gbps aggregate**, and v2.0 as **PAM4 on a single pair** — and the cable plant, not the code, is the
lock, so a vendor figure must be answered with "single-pair or star-quad, which version?". The Gen-2
ecosystem is nonetheless real: **Velinktech's A-PHY SerDes is in mass production in the Lynk & Co 06 Relive
(Geely/Volvo), announced 2025-09-22** (`SW-L15-008` vs `SW-L15-024`, kept as a deliberate append-only
near-duplicate — read the later row). **AUTBUS is the wave's clearest provenance failure: `SW-L15-003`
asserts the technology "originated at STMicroelectronics, industrialised with Hilscher" and lists Hilscher
netX controllers, and nothing D31 read supports it** — the association's own Solution-Providers page names
only Rosenberger, Weidmüller and KLG Smartec, while the drafting record is SAC/TC124 + Kyland (东土科技,
300353.SZ) + ITEI + Shenyang Automation + Chongqing Univ. of Posts + CAICT, with the IEC/SC65C work item
registered 2019-11 after China-led preparation from 2017. The two rows also disagree on parameters
(24 nodes / 1–60 Mbit/s versus the association's 254 nodes / 500 m / 100 Mbit/s), and **the English
autbus.org comparison page rendered as an image with no extractable text**, so the divergence cannot be
resolved from the association. Verdict filed: capability **upgraded to "active, single-sourced,
pre-production"**, adoption **tightened** — zero program-confirmed in-vehicle nodes, no published in-vehicle
profile, no AUTOSAR path, one silicon vendor, no non-Chinese implementation. It also
correctly refused to write a production 10BASE-T1S vehicle programme, recorded that **no automotive
TSN profile exists**, and found no verifiable Realtek automotive in-vehicle switch family — although
it missed **LAN9147 (KSZ9147RMB)**, a production automotive PHY with ISO 15118-3 chip-based charging
authentication and a published 3 mm×3 mm single-port switch (`SW-L03-023`, `SW-L03-024`). Eleven
entity records carry intentional revenue nulls because only aggregator estimates existed.
**One hole the dossier wave was tasked to fill and only partly did:**
per-vehicle harness/connector euro figures do not exist in the record set, yet the entire 48V and
zonal business case rests on them.

### L16 — Non-passenger SDV: trucks, off-highway, two-wheelers

**Census:** 47 active records (entity 37 · software 10 · person 0); maturity shipping 14 · ramping 13
· announced 8 · internal 2 · null 10; high confidence 8 and **low confidence 13**, with the low tail
honestly attributed to China CV, Japan CV, bus/two-wheeler and mine-retrofit coverage.

**Structure — the unique deliverable of this layer is a protocol world nobody else filed:** SAE J1939
including J1939-22, ISOBUS plus AEF, FMS, **ISO 17757** (off-highway machinery data interface),
ISO 23725:2024, Modular DISPATCH, agrirouter, Komatsu FrontRunner, Cat MineStar Command. This
materially widens the study past passenger-car assumptions.

**Who is winning and why — the narrative I seeded was backwards.** **Truck autonomy did not
collapse, it changed business model.** Dead: TuSimple, Embark, Starsky, Locomation, Waymo Via.
Running driverless: **Kodiak** (driverless since Dec 2024; driverless on I-45 on 2026-12-14; first
commercial driverless-truck supply deal 2026-10-28), **Aurora** reported fully allocated with ~200
driverless trucks (2026-09-23) and — with the phrase rewritten so it cannot be misread as a
withdrawal — *"expects to exit 2026 with 200 trucks in operation"*, then >1,000 and $200M revenue in
2027, 30K trucks/$5B by 2030 (Trucking Dive, 2026-10-26), plus a Volvo/Aurora Oklahoma City route in
final driverless validation (2026-05). "Sell a self-driving truck" became "sell software or miles per
truck". **Coretura is this layer's most important entity** — the cross-rival truck OS JV whose
foundation is a Tier-2-plus-OS bundle, which is the whole L03/L04 margin argument in one transaction.

**Hard constraints.** My "SC20" seed does not exist as either a truck or an SAE artifact. Truck
records are not passenger records: the corporate entities are canonical in L01 (Daimler Truck, Volvo
Group, TRATON, PACCAR) while L16 keeps only the truck-specific software artifacts.

### L17 — Monetisation, licensing and business models

**Census:** 47 active records (entity 44 · software 2 · person 1), high confidence 22; shipping 29,
discontinued 4. Ids `L17-004/005` are deliberately unused — not a gap. The verified artifact
`Waymo Premier, $29.99/mo, launched 2026-06-11` replaced the lane's original "Waymo One Club,
$30/mo".

**Structure — and the study's sharpest market finding.** **"No Western OEM reports software
revenue" is accepted, and it is the finding**: auditable SDV software revenue is roughly Tesla's
deferred-revenue recognition, plus QNX at ~$320M annualised, plus a ~$0.55bn data-monetisation
market — **against $20–25bn per-OEM ambitions published in 2021 that no OEM has ever reported
against.** Quote it with that contrast intact. Supporting measurements: **AlixPartners SDV Survey
2026** (2026-04-08, n=1,002 senior SDV executives) states "94% of **Western automakers** report they
currently monetize less than half of their SDV features" — an executive population, not a consumer
statistic — and Cubic3 publishes that connected-service subscriptions earn most OEMs under 1% of
revenue.

**Who is winning and why — law, not product, is moving fastest.** **New York added GBL §198-d,
signed by Hochul on 2026-11-23** (bill S.9348A/A.10411A), banning subscription fees for permanently
installed features; the $250-per-violation penalty and the ADAS carve-out come from secondary
analysis, so cite the amount *as reported* until the statute text is read. **Avanci 5G Vehicle is
$32/vehicle** ($29 early licensee, launched Aug 2023), and the frequently-cited "$20" is the **4G**
programme price (raised from $15) — the two are routinely conflated, so label which programme.
**Massachusetts vehicle-data Question 1 was 2020-11-03**, not 2024, and the certified result was
**71%** yes (2,599,182) against 24% no — the "~75%" figure is an AP election-night call, not the
certified number. The **EU SEP proposal was announced for withdrawal on 2025-02-21 and formally
withdrawn in October 2025**, after which Parliament took the Commission to the EU Court of Justice
(action approved Nov 2025) — **the litigation, not the withdrawal, is the live fact.**

**Hard constraints.** The **QNX royalty backlog >$1.2bn** claim is confirmed from primary sources
(release 2026-10-20 plus Automotive News 2026-12-18). **Eclipse Connected Services Platform is a real
software artifact** (proposal approved 2024-05-29; Harman contributed the platform 2025-05-12) that
appeared in none of my seeds — and it belongs in L05 and L12 registers too. Conversely, Samsung
Checkout inside CARIAD's store remains unverified and does not enter §2.

### L18 — Japan, Korea and India SDV stacks

**Census:** 30 active records (entity 11 · software 19 · person 0) — **32 rows against an 80–150
target, and the shortfall is the finding.** The lane reports that the JP/KR/IN evidence base in this
window is mostly undated PR, Japanese- or Korean-only releases without product specifics, or corporate
news canonically owned by L01/L03, so its verification discipline deleted most of my seed list rather
than populating it. `maturity` is present on every record; revenue is null on 22 by choice.

**Structure and who is winning — three national answers, each contradicting a common framing.**
**Japan has committees, not a standards decision.** The "one Japanese SDV consortium" does not
exist: there are three non-equivalent bodies running two rival national Vehicle APIs — JASPAR's
open-source **Yoriito** (v0.1.0 2026-04-22, v0.2.0 2026-10-26, COVESA VSS/VISS-aligned, JASPAR–COVESA
MoU 2026-06) and the Nagoya-University-run **Open SDV Initiative** API (202603alpha / 202609beta) —
plus **JASA's SDxPFC**, launched 2026-11-05 with exactly **ten members** and an SDV-only scope until
end-2027. Toyota's model is *governance, not productisation* — a "maestro" owning architecture, spec
and V&V through a "software obeya", nothing sold outside the group — so a competitor-driven "platform
war" narrative **does not apply to Japan**. **Korea took the OS and architecture, then bought the
intelligence:** CODA (E/E), Pleos (58-partner standardisation forum from 2025-08-20), 42dot moving to
E2E/VLA — but in **September 2026** the group announced integrating NVIDIA's validated vehicle-AI
computing platform *and its AD software* with a standardised sensor set intended for most
mass-produced vehicles, while **Motional** (US-headquartered, reportedly recapitalised by Hyundai
Motor + Mobis in Nov 2026) rebranded around Large Driving Models. The one concrete counterweight to
"Korea owns its stack" is **Obigo**: listed, shipping an in-vehicle browser/runtime to Hyundai,
**Toyota and Renault** — a rare national vendor selling across rival camps. Korea's state moved
fastest on connectivity and delivered least: a decade of C-ITS pilots, a contested 2023 LTE-V2X
decision, and a 2026-07 plan to redo it in 5G. **India is regulation ahead of product:** **Bharat
NCAP 2.0 effective 2027-10-01** (ADAS/crash-avoidance and pedestrian protection, 100-point scale,
ARAI-defined India-specific targets), **AIS-189/AIS-190** as the R155/R156 analogues with staged
enforcement from 2026-10, a 2026 heavy-vehicle ADAS mandate — and **no Indian ADS type-approval
regime at all**, which is the real gap versus both Korea and Japan. The production evidence is
foreign-tier-1-led: the OTA shipping on the new **Tata Sierra is Excelfore eSync on AWS**, and the
most convincing "India-specific software" in the lane **was written by a Korean supplier** — HL
Klemove's Bengaluru centre retuning ACC and L2+ Highway for Indian cut-in behaviour from its own
post-2018 road data.

**Hard constraints.** The most important correction in this layer changes another lane's live record:
**AFEELA was not delayed — it is cancelled** (Reuters, 2026-03-25: Sony Honda Mobility cancelled the
Afeela 1 and the follow-up SUV, refunded California reservations and is re-evaluating the JV, after
Honda scaled back its EV plans). Consequently `SW-L01-025` was stale — it carried
`version: "AFEELA 01 deliveries US 2026"` — and `L01-034` described the JV as live; both now carry a
dated amendment (`discontinued`; `ramping → superseded`) rather than a silent rewrite, and AFEELA was
removed from `SW-L01-010`'s competitor list. This is precisely the failure mode the 18-lane design
exists to catch: L01 covered OEM programs broadly and could not see a March cancellation while
chasing a December software story. Seed kills: "AlphaWeb" → **AlphaWare**; "4EVER", Fujitsu TENJIN,
SilGen, the Mahindra software JV and the "Korea Automated Vehicle Safety Institute" are unfindable;
Woven was **not** renamed or absorbed in 2025. The lane also self-corrected three times on record —
removing a Chinese-character string it had *guessed* for Toyota Tsusho, withdrawing duplicate
Astemo Cypomos and Renesas RoX entities in favour of the lower-numbered canonical owners, and
patching `maturity` onto two software records written without it.

Its maturity ranking versus China — **China > Korea > Japan > India on shipping software
differentiation in 2026**, with Japan second only on tooling/silicon breadth — is an *opinion stated
as an ordering with named evidence on both sides*, published as such and not as a measurement. One
unrecorded lead is flagged but not adopted: Goldman Sachs reported to acquire TMAP Mobility for
~KRW 600bn (Korean trade press, 2026-12-24) — single-sourced and two days old.

---

## 2. Cross-cutting findings

These only appear when layers are read together. Each carries the record ids that support it, and
none of them is a market-size claim.

**1. The two flagship open stacks fail in opposite directions, and that is the buying decision.**
AUTOSAR published code without rights (`SW-L12-065`, `SW-L05-050`, dossier D09); Eclipse published
rights without a certificate (`SW-L12-005`, dossier D13). Neither publishes the artifact a programme
actually buys, so the practical answer for 2026–27 procurement is a *commercial* stack with either a
certificate pack (PikeOS, D03) or an evidence kit (QNX 8.0, D01; INTEGRITY, D02) — not the free one.

**2. Migration now happens by swapping bundles, not operating systems.** Alloy Kore (QNX OS for
Safety + Vector BSW/middleware) won Coretura as first customer on 2026-09-21 — confirmed in a BlackBerry
6-K exhibit — and it happened first in *commercial vehicles* (`L16` Coretura, `SW-L04-*` QNX, L11
Vector). The consequence: incumbent lock-in is being broken at the bundle layer while OS-level
qualification evidence becomes a *re-useable* bargaining chip (see finding 3).

**3. Code-free / evidence-paid is a business model, and it is spreading.** ThreadX→Eclipse is MIT
code with the safety documentation sold separately by the ThreadX Alliance (`L04-009`,
`SW-L12-033`); PikeOS sells the Certification Kit as a purchasable artifact bound to a kernel
version; Ferrocene is "source-available under a commercial licence" and separately
IEC 62304-Class-C-certified (D33, `SW-L12-035`). The scarce good is not the binary, it is the
qualification dossier — which is why the same vendor can publish *certified* and *not certified*
variants in public release notes (`SW-L06-012`).

**4. A semiconductor vendor now owns the requirements-to-release spine, and an electrical company owns
one of the three automotive ALMs.** Renesas is acquiring Aras ($2.25bn, announced 2026-12-18) on top
of Altium (AU$9.1bn, closed 2024-08-01) — two separate acquisitions, which my own hypothesis wrongly
merged; **Schneider Electric is acquiring PTC** (~$22.6bn, 2026-10-05), placing Codebeamer inside an
industrial-electrical company that no automotive source is discussing; **Siemens is acquiring
Lauterbach** (2026-11-10), converging the debug chokepoint into two blocs. Read with NXP buying
TTTech/MotionWise and Synopsys buying Ansys (`SW-L11-*`, `L13-*`, `L05-013`, dossiers D41, D42,
D58 — all landed), the toolchain layer is no longer vendor-neutral — it is a component of platform
strategy.

> **Retracted on re-verification (2026-12-26).** This paragraph previously closed with "Vector's
> counter-position is visible in the same window: **a Vector Invariance IPO prospectus published
> 2026-11-20** naming its customer concentration — BMW, Mercedes-Benz and Volkswagen (D43)". **No such
> sentence is supportable from this library**: the string `Invariance` appears in **no** register row,
> **no** lane record and **no** dossier (`grep -rl Invariance .` → this file only), and no dossier
> mentions a Vector IPO at all — so the `(D43)` citation named a dossier that does not contain the
> claim, which is the same defect class finding 7 criticises in vendor material. The *underlying*
> observation is still evidenced, just not by an IPO filing: Vector's customer concentration is
> inferable from the register's own L11/L05 rows (Vector as the de-facto standard for toolchain +
> BSW on German OEM programmes), and Vector's founding year and corporate facts carry their own
> unresolved conflict recorded under `L12-*`/`L05-*` corrections. If a Vector IPO filing exists, it
> needs a dated primary source before it can be cited here.

**5. There are two toolchains, not one, and the boundary is staffed by different people.** The
Classic chain is closed and complete; the SDV chain is open and has almost no safety story; **no tool
spans it and no team spans it** (L11; dossiers D33, D36, D42, D43, D44, D58 all landed). D36 gave the
finding its arithmetic rather than its adjective: per target family the **fully-evidenced** compiler
suppliers are TriCore/AURIX **2**, RH850 **1** (HighTec's RH850 kit read "(in development)" on
2026-12-26), Arm Cortex-R/M **3–5**, C166/ST10 **1 — sole-source**, and **not one of HighTec, TASKING,
LDRA or AbsInt publishes a citable certificate number** (`tasking.com/certification-library` returns
HTTP 401 to two separate lanes), so the concentration is invisible from outside precisely where it is
tightest. D43 then found the register had **no version-control product record at all** (its sweep of every SCM
term: 3 incidental hits, 0 product records — predicate and row list in §4) while its ALM row's thesis was a bundled
"repository + ALM + static analysis" toolchain — and that the one tool-qualification certificate in
that lane belongs to **P4**, a product with no row, while the ALM itself holds only a **process**
certification. D44 closed the loop at the exchange layer: the AUTOSAR tool-interoperability rulebook
still cited on the register is **Doc IDs 101/204, last dated 2017-12-08**, nine platform generations
stale. This is the mechanism
behind three other layers' observations — why AUTOSAR CAPI's integration guide names *no* CI or
container tool at all (D09: "AUTOSAR has standards but no SDV toolchain"), why the AI-codegen question
is unanswerable (`SW-L12-055`: no automotive AI-qualification standard exists), and why "one unified
OEM toolchain" claims are slides.

**6. The update seam, not the OS, is where SDV integration cost lives.** Adaptive standardised the
*manager* and, since R24-11, the *vehicle-level campaign* too — **V-UCM** (requirements R23-11, 2023-11-23;
specification R24-11, 2024-11-27) — but only for Adaptive; there is still **no standard delta format, no
standard cloud-to-vehicle campaign protocol, no standard A/B or rollback policy**, and nothing for Classic
ECUs, which run vendor bootloaders over UDS 0x34/0x36/0x37; the Android lineage (AOTA, UpdateEngine,
Virtual A/B) grew up in a parallel universe; Uptane crossed over as a *security model*, not a runtime
(`SW-L07-031`, D46). **What the campaign lacks is not a standard but a regulator's definition of its
evidence**: R156's Interpretation Document requires an *auditable register per RXSWIN* of software versions
and integrity-validation data before **and** after each update, readable over OBD — a build-system
requirement, not a document (D46). L06 independently records that bootloader updates are handled separately
from A/B image slots on the silicon side and calls it a recurring field-return cause (`SW-L06-010`).
SOVD/ISO 17978 is the live attempt (`SW-L07-028`, `SW-L07-038`, `SW-L12-049`, D14) — **the only standard in
the vehicle-data plane that defines an *operation*, with a `Reboot` action that needs no security
consideration because the spec has no authentication or role model** (D14). *Corrected 2026-12-26:* this
finding's earlier draft said SOVD had **"no numbered release since 1.0.0 in 2022"** (`SW-L12-050`) — that is
false, and the opposite is the risk. ASAM **1.1.0** shipped December 2025, **ISO 17978-1/-2/-3:2026** are
published, **ISO/AWI 17978-4 opened 2026-08-18** and ASAM roadmap item P_2025_05 points at 1.2.0: the
surface is *moving* while D14 still grades the specification incomplete (stateless sessions, no pagination,
no authz model, a per-instance query that amplifies to a whole snapshot, no error model for partial reads).

**7. Safety evidence is purchasable, but the certificate *number* almost never is — and the gap is
now quantified over the full wave.** With all **60** dossier blocks on disk, `node tools/certscan.js`
(2026-12-26) measures the machine fields rather than my prose: **20 dossiers open `cert_refs_found` with an
explicit negation** (D12 D14 D15 D16 D20 D21 D22 D23 D26 D28 D38 D39 D40 D42 D44 D45 D46 D47 D51 D56),
**29 name an identifiable third-party assessor anywhere in the field — but 3 of those name it only inside a
caveat** (D40, D42, D44), so **26 of 60 put a named assessor forward as evidence and 34 do not**, and **no block
omits the key** — D29's was missing until the register self-audit filled it from that dossier's own
`certification_artefacts` list (five dated items — four naming a TÜV body, the 2019 CC EAL 5+ evaluation leaving
the assessor unnamed — and every one marked `cert_id: not published`), which was a *format* gap in an
already-complete lane, not absent research. The references that do exist concentrate in a few shops: **dSPACE (TÜV
SÜD `Z10` certs, 2025-07-15, valid to 2027-07-14), TASKING, Ferrocene (`Z10 1230…`), MathWorks Polyspace
(`Report to the Certificate Z10 13 06 6705…`), SCADE (TÜV SÜD Rail), Perforce, Green Hills (`GHS 1105010
C001/C002`, `1411049 C003`), PikeOS (`BSI-DSZ-CC-1146-2022`), HiRain, NeuSAR (SGS, 2020-03-26), Eclipse S-CORE
(exida `R087`, 2026-11-23), Kigen and Thales (GSMA certificate ids with issue dates)**. Three positive results
worth having: **TÜV SÜD certified the Armv9 Core Evaluation Mode RTL design to ISO 26262 ASIL D (2025-07-09)**,
which makes a silicon-IP ASIL-D claim verifiable rather than a vendor adjective; **ETAS earned an Automotive
SPICE (PAM 4.0) Assessor Qualification certificate from DQS on 2024-04-29**; and **MotionWise broke the
pattern in the direction nobody expected** — five dated certificates on a public index, two TÜV NORD
ISO 26262 certificates dated 2026-03-04, verified without an NDA (D27). Two landed after the count was first
written, and both are the no-number pattern in its purest form: **Geely's ISO/PAS 8800 AI-safety attestation from
SGS-TÜV Saar, announced 2025-06-22 and re-confirmed by the SGS group on 2025-08-05, is described as "the world's
first certification for AI safety processes in the automotive sector" and publishes no certificate number** (and it
is a *process* certificate, not a product one — D48), and **Perforce's two TÜV SÜD items — the ALM "Functional
Safety Process Certification" of 2025-03-11 and the ISO 26262-8 Clause 11 tool qualification of P4 on 2025-10-28 —
likewise carry no number, no date range and no scope, with the certificate database unreachable** (D43). The consequence stands: an assessor's
name without a number is a claim, *"kernel ASIL D" almost never means "platform ASIL D"*, and **D36's negative
is the structural version of it — AbsInt's "Compliance Certificate" inside a Qualification Support Kit is
*self-declared*, and CompCert's formal verification bought DO-178C qualification credits but **no ISO 26262
automotive tool qualification at all**: formal verification is not tool qualification.**

**8. AI-safety assurance is assessor-shaped, not tool-shaped.** Evidence comes from TÜV SÜD
certifying Mobileye L4 or TÜV Rheinland PAS 8800 services rather than from mature tooling (L08),
**no shipped AI coding or agent feature has a qualification kit** (L11), and **ISO/PAS 8800:2024 is a
PAS, not a full International Standard, and confers no certificate** (`SW-L12-027`), with
**ISO/TS 8800 in development**. So *"AI-generated code is approved for ASIL items" is unsupported
anywhere in this library* — that sentence belongs in §4 as a non-claim.

**9. China legislates the system boundary and the marketing claim, which is a class AUTOSAR never
touches.** GB 44495/44496/44497-2024 → 2026-01-01; GB 47955-2026 (combined driving assistance,
legislating 功能边界 and 能力阈值) published 2026-06-27; GB 44721-2026 published 2026-08 for
2027-07-01; GB 47953-2025 in force 2027-01-01 — and **GB 47953-2025 §6.3 prohibits combining L2 with
hands-off monitoring, so "L2 with hands-off" is non-compliant by the letter of Chinese law** (D32).
Against that, the **EU Data Act Article 14 does not hand an OEM's connected-vehicle data to a
third party on request** — a use-limitation right plus a substantial-interest test, not open access
(`SW-L12-003`, dossier D47: **Article 19 is a review clause, not an automotive carve-out, and is
misread as one in much secondary material**). The two regimes are not converging; they are
legislating different objects.

**10. Architecture branding is how OEMs claim system ownership, and the claim is testable.** Every
significant Chinese OEM brands a whole-vehicle intelligence architecture (L02), while the layer
underneath is often bought in — and the same test applied in the West fails differently: the only
published production ECU count anywhere in the library is Chinese and vendor-originated
(`SW-L02-040`), whereas no Western OEM or Tier-1 has published one at all (L15). So the correct
conclusion is not that Chinese claims are inflated; it is that **all published consolidation numbers
are marketing artifacts, and no independent BOM exists in either camp.**

**11. Silicon is absorbing the middleware layer, and TOPS is not a comparable unit.** NVIDIA renamed
DRIVE OS to Halos Core as a *gated* SDK, Qualcomm sells Ride middleware as a silicon accessory, NXP
bought the independent MotionWise vendor (`L05-009`, `L05-013`, D25, D26, D27), and vendors' own pages
disagree about the same part (Hailo 40 vs Microchip 20 TOPS INT8). Hence the library rule: **no
performance table without a per-cell measurement basis.**

**12. Two physical constraints are driving architecture more than any software argument.** Memory
shortage (DDR allocation, HBM competing for wafer, ~30% DDR reduction sold as a fusion benefit, L06)
and harness physics (BMW ~600 m of cable removed, ~30% lighter harness, ~150 fuses replaced, L15). A
zone controller in 2026 is first a power-distribution device; the software story is downstream of
those two bills.

**13. Regulation, not engineering, currently sets release cadence.** GB 44496-2024 from 2026-01-01
constrains OTA frequency in China (L02); **UN R156 SUMS has bound every new complete vehicle in the EU since
2026-07-07 — and its 01 series re-opened the RXSWIN evidence set on 2026-06-04 — so update tooling keeps
selling regardless of in-house claims** (L07, D46); UN R185/GTR 26 was *adopted* in June 2026 but is **not in
force** (deemed-adoption window to ≈2027-01-28; **zero approvals and no verified national transposition of GTR
26 as of 2026-12-26**) and is awaited rather than binding; **no automotive TSN profile exists**
(`SW-L15-011`, D49); and **R26-11
added a functional cluster whose own release notes say "certification and functional safety: not
defined"**, i.e. AUTOSAR is standardising safety-related mechanisms without a safety case for them
(D09).

**14. Monetisation law moved faster than monetisation product.** New York's GBL §198-d (signed
2026-11-23) bans subscription fees for permanently installed features; Massachusetts' vehicle-data
amendment dates to **2020**, not 2024 (71% certified); Avanci's 5G Vehicle rate is $32 and the $20
figure belongs to the 4G programme; and **no Western OEM reports software revenue** at all — which
makes every "SDV revenue pool" figure in §3 a claim with a named sponsor and no denominator.

**15. The non-passenger world is a separate protocol family, and truck autonomy re-based rather than
died.** J1939/J1939-22, ISOBUS+AEF, FMS, ISO 17757, ISO 23725:2024, Modular DISPATCH, agrirouter,
Komatsu FrontRunner, Cat MineStar Command (L16), with Coretura as the first cross-rival commercial
vehicle OS and Kodiak/Aurora selling *miles*, not *trucks*.

**16. The analyst population is itself consolidated, so "multiple sources" often means one.** Canalys
and Omdia are the same house; Strategy Analytics belongs to TechInsights since 2022; Ricardo belongs
to WSP; Isograph to PeakAvenue; the five SEO market reports on this market are mutually incompatible
(L13). **Corollary used throughout §3: count sponsors, not citations.**

**17. The people layer is where ecosystems are actually decided — and where the study is thinnest.**
AUTOSAR's 2026 chair team is named and dated (Rüping/Schneider/Nickl, effective 2026-01-26);
Mercedes' CTO portfolio changed hands 2025-12-01; Mobileye's founder transition was announced
2026-07-23 conditional on a successor; BMW's software chief left 2026-08; a Tesla/NVIDIA alum was
installed to lead 42dot. Twenty of 74 person records are single-sourced (L14), so the honest framing
is: **role changes are well evidenced, influence is not.**

---

## 3. Where the industry's own narrative is wrong

This section is the aggregate of every correction the lanes and I verified — including the ones that
were **my own brief's errors**, listed first because a reader who uses this library should know which
premises came from me and failed. The template for the whole section is L13's five mutually
incompatible market reports: *a claim is not corroborated by being repeated; it is corroborated by
having a dated primary source.*

**Falsified by the campaign's own agents, against my brief (7 premises I asserted and could not
support).**

1. **"Eclipse SDV is a sub-organisation of COVESA."** They were peers under the same umbrella with
   *different* governing bodies, and the Eclipse SDV wiki says the collaboration ended 2021-02-08
   because it produced no result (`L12-025`, D13, D15).
2. **"Eclipse Velocitas is dead; Chariott is the successor."** Chariott has had **no activity since
   2022-07-08**, which supports *dormant*, not *superseded* (`L12-023`, D15).
3. **"AUTOSAR Adaptive has been the standard for five years; R25-11 opened Classic to DDS."** The
   current release is **R26-11**, R25-11 already had six functional-safety clusters, and R26-11 *added*
   clusters — so "15 in total" is wrong, and the CAPI repo README itself carries the stale number
   (`SW-L12-002`, `SW-L12-065`, D09, D13).
4. **"MISRA C:2023 is current"** (implied) — the current edition is **MISRA C:2025**, with Addendum 1
   (2024-02) and Addendum 2 (2025-05) (`SW-L12-056`, D40 landed).
5. **"10BASE-T1S is a shipping product category."** The silicon exists (LAN9147, Marvell 88Q2112,
   `SW-L03-023`, `SW-L15-005`) but **there is no AUTOSAR 10BASE-T1S profile and no
   application-layer standard** (`SW-L15-011`, D49, D59 landed).
6. **"The ISO/GB/PAS editions cited across the library are verified."** **`iso.org` blocks automated
   fetch**, so no edition number, revision date or committee number was confirmed against the ISO
   catalogue (`SW-L12-027`, and every dossier citing ISO must carry that label).
7. **My two example canonical ids were wrong.** `L12-001` is *UNECE/WP.29*, not UN GTR 20; `P-L12-001`
   is **fabricated** — L12 has no person records and never had one. Both ids were in the brief I wrote
   to teach the canonical rule.

**Where the industry's published statements are wrong, by category.**

*Version and date drift.* **AUTOSAR AP R24-11** cited as current → **R26-11**. **MISRA C:2023** →
**MISRA C:2025**. **"SOTIF = ISO/PAS 8800"** → SOTIF is **ISO 21448:2022**; PAS 8800 is *Safety and AI*
(2024-12-12, a PAS). **"GTR 20 = the ADS regulation"** → GTR 20 does not exist; the artifacts are
**UN R185 and UN GTR 26**. **"ISO 26262-11 is in draft"** → it was **published 2024-10**, with Addendum 1
2025-04. **"ASAM MCD 300-6 FMI is ASAM's"** → it is a **Modelica Association Project standard**
(`SW-L12-020`), and **Modelica Association and ASAM are unrelated bodies** (D40). **World-class
manufacturing cited as 2026** → published **2025-09**. **In-vehicle-connections standards cited as a
2026-06-18 approval** → **2024-12-20** (D48). **EU Data Act Article 19 read as an automotive
carve-out** → it is a review clause (D47). **"OpenChain ISO/IEC 5230:2020"** → the standard is
**2024**; the date is the specification version, and **ISO/IEC 5230 is free-readonly while ISO
18974 requires membership** (D44). Added by the dossier wave: **"SOVD has had no numbered release since
1.0.0 (2022-06-30)"** → ASAM **1.1.0 exists** ("With the ASAM SOVD 1.1.0 release asynchronous data access has been
realized using trigger and cyclic data access methods"), with **ISO 17978-1/-3:2026** published and
**ISO/AWI 17978-4 opened 2026-08-18** (D14, corroborated by D20). **The month is not settled in this library:** D14
reads "December 2025" off a Vector workshop deck marked *For Internal Use Only*, while D20 — reading ASAM's own
roadmap page line by line — found **no December-2025 1.1.0 event, only the v1.2 kickoff on 2025-12-01**, and calls
the December date a probable transcription of the kickoff. Both agree the standard is not frozen at 1.0.0; neither
can date 1.1.0 at grade A. And because `iso.org` returns 403 from this host, **ISO 17978-2's publication is carried
as "corroborated only by D14"** rather than as confirmed. **"UN R156 applies to all new vehicles since 2024-07-07, same
dates as R155"** → in the EU R156 binds **all new complete vehicles only since 2026-07-07** (multi-stage
2029-07-07), and its **01 series became binding 2026-06-04**, revising RXSWIN (D46). **"CCC Digital Key 3.0
(2020)"** → Release 3.0 was **published 2021-07-13**; the distributed artifact is titled **"Digital Key
V3.1.6 & V4.1.0 Specification"** (D55). **"A-PHY latest = v2.0 (announced 2024-09-27)"** → **v2.0 July 2024,
v2.1 September 2026 current**, no 1.2.x line exists, and "32 Gbps" means Star-Quad aggregate in v1.1 but
single-pair PAM4 in v2.0 (D50). **"Eclipse ASIL-D kernel elements in TSF"** → **Eclipse TSF is "Trustable
Software Framework", not "Technical Safety Framework"**, and it is a Codethink methodology plus a Python CLI
(`trudag`), not a safety library (D16). And on the exchange artefact itself: **"R25-11 documents are the current
public generation"** → **R26-11 is** (UID 779 and UID 896 PDFs live, dated 2026-11-26), and the row's schema-lineage
story — that the ARXML schema "derives from the AUTOSAR 4-4 model" — describes a lineage AUTOSAR **retired**: the
4-x three-element form gave way to an interim two-element `AUTOSAR_2017-03.xsd`, then to **a single monotonic counter
(`AUTOSAR_00044.xsd` … `AUTOSAR_00055.xsd` in the R26-11 text)**, explicitly because CP/AP numbering made
backwards-compatibility "hard to guess"; `r4.0` survives only as an XML namespace token, not as a lineage (D44).

*Ownership and M&A.* **"ZF → Harman is done"** → **PENDING at 2026-12-26**. **"Continental is still an
automotive Tier-1 supplier counterparty"** → the 2026 counterparty is **AUMOVIO SE**, Continental sold
its last automotive unit 2025-09-18, and the two companies co-signed a **10-year partnership
2026-05-18** (`L03-002`/`L03-003`). **"Akebono brake system code 7977"** → **7238 is the Tokyo
Stock Exchange code**; the control tender was announced **2026-12-16/17** (`L01-041`, `L18-006`).
**"LDRA belongs to Aptean"** → TASKING acquired it (2025-02-12). **"IDEMIA is not in this market"** →
HMG global eSIM deal 2026-02-24. **"dSPACE is in insolvency proceedings"** → a family generation
change announced 2025-04-29. **"Cerence was taken private"** → still Nasdaq:CRNC. **"Capgemini bought
Expleo", "AKKA→MMT", "Ricardo spun off consulting", "Vmoso acquired Airbiquity", "Siemens
Presimence", "Jaguar Land Rover software JV named SCC20", "WindRover", "Aconex owned Wind River",
"Kritsys", "Estonia's COVESA"** → all false, and all were my seeds; the chains that actually exist are
Wind River (2016) → **Aptiv (2022-12-23)** → **Karma (2024-02-27)**, Intel → TPG (2018) → Aptiv
(announced 2022-01-11 at $4.3bn, completed ~$3.5bn), and **Applied Intuition has no Honda relationship**
(D23).

*Product names and existence.* **"NVIDIA T402 / T402"** → no such product; the live parts are **DRIVE
AGX Orin and Thor**. **"NXP NCX"** → the NPU line is **Ara** (Ara-1/Ara240, from the Kinara
acquisition) plus eIQ/eIQ Auto. **"OpenSynergy COQOS HSM"** → OpenSynergy's portfolio is **COQOS
APOS, Hypervisor, Hypervisor-S, Goldfish, GreenHawk and GBox — there is no HSM product** (D06).
**"Vector v-HSM"** → ships as **MICROSAR HSM**; **ESCRYPT "HSM-BIP"** → **CycurHSM**. **"RTA-AD"** →
**RTA-VRTE**. **"APEx.ORG was accepted into the Eclipse Foundation"** → apex.org is Apex.AI's domain;
the Eclipse acceptances are iceoryx (2019) and iceoryx2 (2024). **"Eclipse ADTF"** → DLR-origin
digitalWerk software, not an Eclipse project. **"kuvsA.val"** → archived; the live artifact is
`eclipse-kuksa/ku databroker` 0.7.2 (`SW-L05-028`). **"Ethernetaudio", "Bosch CGR", "MIPI A-PPHY",
"ETKA", "IO-Link", "AUTBUS", "SoMMR", "EASTCST", "4EVER", "Fujitsu TENJIN", "SilGen", "AlphaWeb",
"Korea Automated Vehicle Safety Institute", "TogetherROS", "Changan 天枢", "Banma Jiuzhang",
"iSoftStone LokLink", "eHal", "Peter Fichtinger / AUTOSAR GmbH", "oxygenTF3", "Autonomy at Work",
"Helm.ai"** → **none of these is an automotive-SDV artifact**; they were seeds in my briefs, and the
correct dispositions are "wrong seed", not "gap in the literature". Where a real artifact was being
gestured at, the register records it: eHal → **ECARX 亿咖通**; Changan's architecture is **SDA
"Super DNA"** (天枢 is NIO's); AlphaWeb → **AlphaWare**; "OpenMAST" → openMDM → **Eclipse MDM|BL**;
Aliro is building access, not a car key. The dossier wave added three of the same class, and one of them is
a **vendor swap rather than a hallucination**: `SW-L07-008`'s BSP field named **Vector's VN5620 as Softing's
hardware platform**, and its ecosystem field named **"CANoe.Diagnost"** — a Vector product that does not
appear in Vector's documentation (the real one is **CANoe.DiVa**) — on a row the lane had annotated
*"Re-appended after a heredoc write failed"*, i.e. transcription error rather than inference (D56).
**`SW-L05-045` carried "Cairo (MQTT 5 brokers)" as one of three headline components of the automotive MQTT
stack, and no such product resolves**: `cairo.io`, `www.cairo.io`, `cairo.dev`, `cairomq.com`,
`cairomotive.com` all fail to connect, `github.com/cairoio` exists but publishes no MQTT repository,
`projects.eclipse.org/api/projects/technology.cairo` returns "No content with this ID", and **the row's own
`sources` array contained no Cairo URL at all** (D20) — the name was removed from the row by rename rather than
left to be re-cited. The same row's licence string, **"EDL-2.0", names a licence that does not exist**: Eclipse's
Distribution License is v1.0, read from the `edl-v10` file in the Mosquitto repository, and the difference is
commercial rather than pedantic because EDL-1.0 is the BSD-3-style option that lets an OEM ship closed binary
(D20).
**`SW-L15-003` says AUTBUS "originated at STMicroelectronics, industrialised with Hilscher"; nothing supports
it** (D31). **`SW-L05-048` attributes TTP to the NXP-owned automotive entity; TTP is sold by TTTech
Computertechnik AG from an aerospace product tree** (D27). And **"Grouped in one record because both are
early-stage WG projects with thin public evidence"** was itself the defect: Velocitas and Chariott share
nothing, and averaging them made one look dead and the other alive (D15).

*Claims of production, certification and scale.* **"COQOS is ASIL D"** → vendor claim at **B/C**, and
the correct label is **"ASIL B/D capable, certificates not found"** (D06). **"Adaptive Platform is in
mass production"** → **zero published conformance certificates**, and AUTOSAR publishes no
production-adoption counts. **"SOVD is shipping in fleets"** → it is an interface Eclipse implements
and OEMs cite (`SW-L12-050`). **"X is in production"** with a *model range* rather than a model year
— the dossier wave found three such overclaims and this library refuses to print any production claim
without a dated vehicle-model reference. **"100+ ECUs to fewer than 10"** → an analyst line
(MarketsandMarkets, 2026-06-16) with no BOM behind it anywhere (`SW-L15-012`). **"uProtocol is being
built into cars"** → Apache-2.0, GM-originated, Eclipse-hosted, active, **and still v1.6.0-alpha.7**
with no OEM or Tier-1 confirming a series-production ECU (D18); what ships is AAOS VHAL AIDL plus the
VSS/VISS vocabulary uProtocol itself consumes. **"RISC-V is in the safety island"** → qualified in the
*toolchain* first; Infineon's first RISC-V automotive MCU targets samples in 1H 2027. **"Tesla Dojo is
cancelled"** → halted 2025-08-11, **Dojo 3 restart announced 2026-01-19** — the correction had gone
stale and is corrected again here. **"AFEELA delayed"** → **cancelled** (2026-03-25). **"Japan has one
SDV consortium"** → three bodies, two rival national APIs. **"Harmonised worldwide ADS approval"** →
GTR 26 requires national transposition and **none is verified**. **"75% of the ADAS regulation is
globally harmonised"** → it counts *clauses* and ignores that **UNECE is 54 members while the EU type-approval
system binds 45 EEA states — non-equivalent sets, so the metric is not well defined** (D45).
**"Truck autonomy collapsed"** → business-model change with named driverless operators. **"Eclipse
contributor counts measure adoption"** → they measure **governance participation** (D13), and
**S-CORE's own 1.0 release note overstates its safety basis: it claims coverage of "the most critical
safety requirements of ISO 26262, ISO 21448, AUTOSAR and MISRA", yet MISRA is cited only as a *code
style* and ISO 21448 never appears in its documentation at all** (D13). Two more from the same dossier wave,
one in each direction. **Against the industry:** `SW-L10-013` recorded CCC Digital Key as **"adopted
royalty-free FRAND"** — D55 read the IPR policy and the word *royalty* never appears in a royalty-free sense:
**clause 6.1 of policy 042424 (approved 2024-04-24) grants irrevocable *FRAND* licences, reciprocity is
permitted, and the Certification Mark licence and membership are two further separate instruments** with
published prices (membership US$5k–60k/yr; certification free for Core/Charter, US$7,000 per additional
product for Adopter). **And against ourselves:** `SW-L05-038`'s *"no public certificate ID"* for MotionWise is
**false** — five dated certificates, two from TÜV NORD on 2026-03-04, sit on the vendor's own index without an
NDA (D27) — while `SW-L12-005`'s *"no certification for the stack"* **understates** S-CORE: an **exida ISO
26262 process audit is public with a report reference (Project 19/02-152_2025, Report R087 V4R0, 2026-11-23)**,
the campaign's first real certificate-style reference in open-source SDV — though its interim result says
*"findings that require attention"*, several clauses are **n/a rather than passed**, and **exida declines the
SEooC framing the project's own safety manual uses** because no party takes product liability (D13).
The wave's sharpest negative is a class statement rather than a row: **there is no certification scheme for
automotive diagnostic tools at all — no certificate, no assessor, no public register, no published price**
(D56), so the "certified toolchain" category does not exist to be checked. The rescue dossiers added three
more of the same class, each of which converts a checkable-sounding claim into an uncheckable one.
**Not one of HighTec, TASKING, LDRA or AbsInt publishes a citable certificate number** — HighTec's TÜV NORD
ASIL D for TriCore C/C++ 9.1.2 (release 2025-07-10) is a press release, LDRA's "Two TÜV Functional Safety
Certificates" is visible only as a filename (`Z10-084753-0006-Rev-02.pdf`, body not machine-readable), and
`tasking.com/certification-library` answers **HTTP 401** to two separate lanes, so **the strongest tool vendor
in the lane is also the least verifiable one from the outside** (D36). AbsInt's QSK is honest about being
evidence rather than a certificate — the vendor's phrase is "**qualification credits**", and the "Compliance
Certificate" inside the kit is **self-declared** — while **CompCert holds DO-178C/DO-333/DO-330 qualification
credits and no ISO 26262 automotive tool qualification at all**: formal verification is not tool qualification
(D36). D43 then inverted the ALM lane's distinguishing claim with the vendor's own sentence: Perforce's
TÜV SÜD item of 2025-03-11 is an **ISO 26262 Functional Safety *Process*** certification, and the
ISO 26262-8 **Clause 11 *tool*** qualification (2025-10-28) belongs to **P4**, a product the register has no
row for — so "unusually for an ALM vendor this is a certification of the tool" is withdrawn, and neither claim
carries a number. And D44 closed the exchange layer: AUTOSAR's tool-conformance **obligations are normative**
([TR_IOAT_00007], [TR_IOAT_00024], [TR_IOAT_00035]) with **no test suite, conformance mark, report numbering or
third-party register implementing them**, which is the sentence a procurement team needs: **a vendor's
"AUTOSAR-conformant tool" statement cannot be verified against any public register, so the only lever is
contractual.**

*Citation hygiene.* **Canalys and Omdia are the same house** — citing both is double-counting.
**Strategy Analytics citations after 2022 belong to TechInsights.** **AlixPartners' "94%" is Western
*automakers*, from an n=1,002 executive survey — not consumers.** **The Sonatus-sponsored "2026 SDV
Reality Check" is vendor-sponsored** and is labelled as such. **Mobis's KRW 61.1tn was rendered by an
aggregator as "USD 429bn"** (true scale ≈$43–45bn) and **Denso's ¥7,540.0bn is a March-2026 fiscal
year** — neither is comparable in a table with European calendar-FY revenue. **AVL's "476 patents" is a
patent-portfolio *count*, not a citation metric** (D42). **The "2026-12-04" date attached to a
production claim was a *press-release* date** (D41). And **the "$1.2B" in an ISO-citation cell is a
revenue figure that leaked from a mis-specified regex** (D39) — the mechanical reminder that a
mis-derived field is worse than a missing one.

**One class of error this library cannot fully fix, stated here rather than hidden.** **Five** dossiers cite
census ids that the canonicalisation *merged away*: **D05** (`SW-L05-029`, `SW-L11-019` → `SW-L03-005`),
**D07** (`SW-L07-020` → `SW-L03-007`), **D08** (`L05-009` → `L02-031`), **D13** (`SW-L12-005` → `SW-L05-006`)
and **D40** (`SW-L12-046` → `SW-L09-035`). That is wave-1 canonicalisation meeting wave-2 dossier ids, exactly
the failure mode the SHARED-2.md re-pointing rule exists to catch, and it is why the machine block carries the
id *as written* rather than a tidied one: the aggregator's "re-point the dossier" problems are **left visible
in `registers/dossier-index.md` instead of silently rewritten**, so the lane's authorship stays intact and the
defect stays countable. The counts are revision-pinned, because they decay as files are rewritten — re-measure
with `node tools/dossiers.js; node tools/certscan.js`: on **2026-12-26 ~21:38 local** the aggregator reports
**files=60 complete=60 stubs=0 conflicts=40 problems=5**, all five being those re-pointings. Earlier the same
evening it read **problems=7**; the other two were **D29 missing `cert_refs_found`** and **D32 missing
`licence_model`**, and both were closed by the register self-audit rather than left — D29's key populated from
that dossier's own `certification_artefacts` list, D32's from its measured `openstd` access terms — because a
*format* defect inside otherwise complete prose is a filing error, and the fix writes no new claim. **Do not cite
a merged id from a dossier without checking the index.**

---

## 4. What this study did not reach

Stated as measured gaps, with the number attached where I have one.

**Financial and commercial.** Measured on the 1,259 active rows: **532 carry a `revenue` object, and of those
only 67 hold a figure — 465 (87%) are empty placeholders whose only content is a `basis` string** (521 have a
`basis`, 69 a `year`). **`revenue.unit` is present in 0 rows** — the key was never used — and although 118
rows fill `revenue.currency`, **only 15 of those name a scale** ("millions", "billion", "100M"). So the column
is not merely sparse, it is **unit-ambiguous** — and the decisive measurement is the build's own:
`tools/build.js` derives a flat `revenue_value` by scanning the row's prose for a scale token (`unitOf()`,
`build.js:175–181`), and **of the 67 numeric `revenue.value` figures it finds a scale for only 9, leaving 58
carried with the scale undetermined** and logged as "figure carried verbatim, no unit token present — not scaled,
not guessed". A magnitude check agrees: **25 of the 67 look like absolute units (>1e6, largest 78,900,000,000) and
42 look scaled (<1e5, e.g. 847.9 meaning USD millions), with nothing in between** — so a reader who sorts or sums
this column gets nonsense, and the market-size axis of this study is therefore a **schema failure rather than a
research gap**. Two shape notes from the same re-measurement. **64 rows show both an object-shaped `revenue` and
a flat `revenue_value`** — that pair is *derived*, by the CSV projection just described, and it is named here only
because it reads as lane-authored key chaos until you open the generator; the real key split is **headcount, which
lives under three names: `headcount` (560 rows), `employees` (22), derived `headcount_value` (3)**. Three malformed
revenue objects were repaired rather than left (**`L07-034`** had its figure nested one level too deep as
`revenue.revenue`, invisible to any query; **`L07-038`** held its only number in a prose `note`; **`L07-041`**
wrote `revenue.arr`, which is annual recurring revenue *not* revenue — so `value` stays null with the ARR preserved
under `arr` and the reason recorded, because deriving a revenue figure from ARR would fabricate a disclosure). The
repairs are key-shape only: no number was rescaled and none was invented. Re-measure with `node tools/build.js`
then, over `registers/all.jsonl`, `r.status === "active" && r.revenue && typeof r.revenue === "object"` and the
value/currency tests quoted here. Pricing is almost always NDA-gated; *evaluation-access* and
*source-availability* terms are usually public and are what the diligence lens actually gets. dSPACE is
**privately held with no mandatory disclosure** — a €22M / +46% / 457-employee datapoint exists only via a
German trade monthly (D37). **No Western OEM reports SDV software revenue**, so every revenue-pool forecast in
circulation is an unverifiable claim with a sponsor. *(An earlier draft of this paragraph read 571 objects /
69 figures / 74 years; the change is that those were counted mid-adjudication, before the merge and retire
passes moved 69 rows out of `active` — another instance of the rule that a bare count decays.)*

**Production and volume.** **No party publishes per-OEM OTA campaign volumes.** Design-win evidence in
L06 is **press-release grade** — no teardown, no BOM, no volume audit. Process nodes are frequently
undisclosed and were left null rather than estimated (Horizon's node, several Chinese cockpit parts,
Journey 7P). **Not one Western OEM or Tier-1 published a production ECU count**; the only counts
anywhere are Chinese, vendor-originated, and unconfirmed by any independent teardown. Radar parts
(Arbe, Vayyar, Uhnder) are capability-and-claim records, not confirmed shipping vehicles. Lead-time
figures come from **single-source procurement blogs** and are flagged not trusted.

**Certification and standards text.** **No AUTOSAR Platform Test or conformance register is public**,
and AUTOSAR publishes **no production-adoption counts** — so "Adaptive is in series" cannot be
supported from the standards body at all. **No certificate or report number exists in public material**
for QNX OS for Safety 8.0, QNX Hypervisor for Safety 8.0, INTEGRITY/Multivisor, RTA-OS, MICROSAR Safe,
VOSySmonitor, NIO SkyOS-M or (per D06) any COQOS artifact. **The ISO catalogue was never reachable**
(iso.org blocks automated fetch), so every ISO/PAS/26262/8800 citation here must be read as "not
confirmed against the ISO catalogue"; the `83303` id for PAS 8800 is *inferred from an iTeh sample-PDF
URL*. **The UNECE press page returned 403**, leaving R185's 24-June-2026 date single-source and
corroborated only by EUR-Lex. **The MIIT OTA filing database was not reachable**, so there is no
OEM-by-OEM Chinese filing list. GB standards are cited from secondary compilations because **full
Chinese text requires registration**. **No Chinese ADS-approval decision has been traced to a
publication number.**

**Coverage holes I can name.** **No Japanese or Korean safety-OS coverage** in L04 (partly closed by
L18: Obigo, CRI MESH, AlphaWare — but **not Aisin APTOP/ACE or ADVICS**). **Zero person records in
L06** by design, with named individuals parked in notes for L14. **L12 filed no persons**, so the
standards-body people layer rests entirely on L14. **The dossier wave is artifact-weighted, so L01
(OEM programs) and L08 (assurance) have no dossiers at all** — the OEM-architecture story
(RV Tech, CARIAD's arc, MB.OS production reality, Coretura, Honda–Nissan, Arene/Woven, post-Dojo
compute) is covered only at census depth. **The board/SoM/carrier layer is thin** (L06's own
admission, an L03 follow-up). **There is no model-level OS/version matrix** for Chinese OEMs, so BYD's
天神之眼 A/B/C and Geely's H1–H9 per-model mappings remain vendor framing pending MIIT 公告 scraping.

**Blind spots the dossier wave proved, as counted rows.** The sharpest way to discover a hole is a dossier
citing a market leader the census never enumerated, and that is exactly how four of them surfaced. **There is
no version-control product row anywhere in the register.** D43 (ALM/SCM) reports TÜV SÜD's ISO 26262-8 Clause 11
*tool* qualification of **Perforce P4** — and its own §12 finding A records the measurement: searching
`all.jsonl` across `name`, `company`, `owner_org`, `category`, `product` and `notes` for *helix core, version
control, scm, clearcase, accurex, git, gitlab, bitbucket, mercurial, svn, subversion, source control* returns
**3 rows in total (`SW-L11-040`, `SW-L11-042`, `SW-L12-031`) and zero product records** — the first mentioning
Helix Core only as an integration target, the second naming tools in passing, the third an unrelated Eclipse
project. I re-ran the query from the other direction (name/kind only) and got the same absence with different
numbers, which is why each is printed with its predicate: **Perforce appears in 4 records — one entity
(`L11-017`) and three analysis/ALM products (`SW-L08-008` Klocwork, `SW-L11-027` QAC, `SW-L11-040` ALM) — and 0
rows are named Git, GitLab, Gerrit or any "version/source control" phrase**; the only configuration-management
hit, `SW-L07-010`, is AUTOSAR's UCM *functional cluster*, a vehicle interface rather than a tool. D43's
consequence is procurement, not tidiness: **a reader who follows the ALM row's own thesis — "direct integration
with Helix Core version control, which is the commercial logic of the bundle" — is handed no record of the
product the bundle is anchored on**, no licence terms, no Clause 11 certificate, and not even the 2025 rename to
"P4" that makes the row's wording searching-key-dead. Same method, three more: **`pure::variants`, which D43
names as the ASPICE SCM market leader, is mentioned in the prose of 4 rows (`L07-012`, `SW-L07-038`, `L11-009`,
`SW-L11-041`) but has no record of its own; `codency` appears in 0 rows, prose included; `USCAR-53` appears in
exactly 1 record and only as a substring of `SW-L05-045`'s name** — the standard itself was never filed.

This is structural, and the campaign caused it twice over. The 18 lanes were partitioned by **SDV layer**, so a
product that sits *across* layers — SCM, issue tracking, CI — belongs to no brief and no lane claimed it; and
`SHARED.md` confined every lane to **exactly four files of its own**, so D43 could prove the gap and could not
close it (it says so: *"this dossier does not invent the row"*). **The lesson for a next census: partition by
layer and you inherit every hole at the seams — so let a dossier lane add a row, not only cite one, and give it
an id block to add it into.** Until that happens, do not read this register as "the automotive software tool
market" — read it as the layers that were enumerated, with each row's own `layer` field as the coverage claim.

**Dossier-wave status as this file was finished.** **All 60 dossiers landed** — measured, not asserted:
`node tools/dossiers.js` on 2026-12-26 ~21:38 local reports **files=60 complete=60 stubs=0 conflicts=40
problems=5**.
Four lanes did **not** reach that state on their first attempt: **D12, D20, D36 and D42–D44** were re-dispatched
as single-file rescue lanes after their census-wave agents hit the 150-turn ceiling. Two of those rescues then
**reported their own file as an unfilled stub in their completion message** ("file remains a 3251 B stub,
machine block pending") while the bytes on disk were **55–72 KB with a complete YAML block**, because the agent
was reading a size it had written earlier in its own session. The rule this campaign learned, stated for the
next one: **a lane's final message describes its belief about its output; `ls` describes the output.** Verify
on disk before re-dispatching, and do not let a self-report trigger a second write over finished work.
The run before the self-audit reported **seven** residual problems; the two that are no longer there were **D29
omitting `cert_refs_found`** and **D32 omitting `licence_model`**, both filled by the orchestrator from prose and
machine fields those dossiers had already written (no new source was read, so no claim was added), and they were
closed in the dossier files themselves — an act only available after the wave, since `SHARED.md` had confined each
lane to four files. The remaining **five are stale-id re-pointings (§3)** and are deliberately left visible.
Earlier defects — D07's missing `record:` line, D27's double-quoted
`buildable`, D36's three `TBD` enums, D20's `[TBD]` block — **were fixed by the lanes themselves between my
two aggregator runs on the same evening**, which is why every count in this file is published with the command
that re-measures it rather than as prose.

**Register-level honesty ledger.** Measured on the 1,259 `active` rows of `registers/all.jsonl` (of 1,332
parsed: **69 `merged`, 4 `retired`, 1 dropped** — re-measure by running `node tools/build.js` and reading
`registers/build-stats.json`): **exactly 1 active record carries no source** (`SW-L06-014`, flagged
`needs_source`), **495 have `maturity: null`** (mostly people, standards and research records where the field
has no meaning), **8 map to `unmapped-axis`** (values from a different maturity vocabulary, preserved verbatim
in `maturity_note`), and **4 fields remain genuinely unresolved** — Inceptio's listing status (2025-12-30 vs
2026-11), AUMOVIO's headcount (82,000 / ~50,000 / 3,000 — three different scopes, kept with both claims
visible), TASKING's founding year (1977 vs 1978), Intrepid's (2002 vs 2003). **64 active records carry
`merged_from`/`conflicts_seen` and 89 carry a `corrections` trail** — **244 correction entries in all**, which
is the audit path: `registers/corrections.json` holds **97 field-correction records over 88 distinct ids**, and
`build-stats.json` reports **98 field-level ops applied** (the counts differ by one because the build adds its
own AUMOVIO headcount derivation and counts ops, not records). So any downstream reader can audit a synthesis
claim back to the losing evidence — and back to the dossier that changed it.

**Method limits.** `registers/QC.md` describes the **earlier 1,330-row wave-1 measurement**; it is
retained uncorrected as a record of that run and is superseded for current counts by
`registers/build-log.md`. The dedupe tool's groupings are **candidates, never decisions**: its
thresholds produced 71 groups of which 13 were false (including 10 in a single layer where records are
numbered in a cluster) and it *missed* known duplicates such as `SW-L11-008` = `SW-L11-032`
(C++test). `SW-L06-014` is an **answer to a question nobody asked** — a synthesis record built from
L04/L05/L11 evidence rather than a sourced artifact, deliberately typed `record_class: synthesis` and
downgraded to medium. NHTSA's standing-general-order crash counts (411 vs 194) have **no exposure
denominator** and cannot be read as a rate. And **`adjudications.md` remains the sole adjudication
record**; a lane's `failed`/max-turn notification describes why it stopped, not what it left behind —
L05 was capped and substantively complete, while L12's completion notification was its *first* message
and matched nothing on disk.

---

## 5. Open questions worth a follow-up campaign

Ranked by what changes a decision, not by how hard they are to answer.

1. **TASKING's corporate parent.** tasking.com returns HTTP 401; the "Hitche" (Hitachi) claim is
   unconfirmed and the only sourced Hitachi automotive-software acquisition is seneos GmbH
   (2020-04-16). Two lanes hit the same wall. This blocks any toolchain-consolidation thesis.
2. **Who actually holds an Adaptive Platform in a shipping car, by model year.** Seven named
   implementations, zero published conformance certificates. Needs an OEM/Tier-1 program-level source,
   not a standards-body one.
3. **Whether R185 produces first national approvals on schedule in 2027, and which states transpose
   GTR 26.** Zero approvals as of 2026-12-26; the whole "worldwide harmonisation" question turns on this.
4. **The ECU/BOM ground truth.** Nobody publishes one. An teardown-sourced count for a Neue Klasse
   vehicle, a Chinese zonal controller and a truck zone controller would convert §2/10 and §1/L15 from
   claims into measurements.
5. **The harness/connector euro-per-vehicle figures** L15 named as missing — the entire 48V and zonal
   business case rests on numbers that do not exist in public material.
6. **AUMOVIO's software substance at Elektrobit.** AUMOVIO now holds Continental's automotive software
   line; the atb-Integration-Framework ↔ AUMOVIO relationship the dossier was asked to test is
   **undeterminable from public material** (D21) — the AF component list names no
   supplier at all, though `libsomeiphmi` (LGPLv2.1, 2022-11-10) is real and lives in AUMOVIO's
   open-source list. That is a research gap, not a negative fact.
7. **SOVD's future:** a standard with an executable `Reboot` verb, no authentication model, no numbered
   release since 2022, and three co-implementers who sell the tooling. Does it consolidate or get
   replaced by OEM-internal APIs plus A2L/ODX?
8. **The RV Tech JV's friction** — the first OEM-architecture-as-product licence, $5.8bn, reportedly
   extending to ICE. Whether it converts VW's own stack or strands the licence is the cleanest test of
   the "buy instead of build" thesis in L01.
9. **Whether the Coretura/Alloy Kore precedent repeats in passenger cars**, i.e. whether a Tier-2 + OS
   bundle becomes the default route for a new vehicle OS.
10. **China's model-level OS matrix** (BYD 天神之眼 A/B/C, Geely H1–H9) — requires MIIT 公告 scraping,
    which was not reachable here.
11. **Aisin APTOP/ACE and ADVICS** — the named Japanese safety-OS blind spot.
12. **Whether an AI-codegen qualification kit appears before 2027.** As of this study, none of CANoe
    20 SP2's agents/MCP, Simulink+Polyspace Copilot, Polarion Copilot API, Visure X or Vector FLOW is
    certification-dated, and ISO/TS 8800 is still in development.

### Measured schema-v2 list

Not opinions — quantities observed across 18 lanes and 1,332 rows, each with the fix.

1. **`maturity` must be scoped by record type.** Software needed `deprecated`; organisations needed
   `acquired`, `spun-off`, `defunct`; people are a *role* axis entirely. `null` is correct for 495
   records and 8 values were `unmapped-axis` because the vocabulary could not hold them — and **94 rows
   now carry a `maturity_note`, 33 of them L06, holding the evidence prose that lanes had written into
   the field itself**, so any count must use the normalised map, not the raw value.
2. **`enum` values cannot carry the basis of a claim.** Three separate lanes hit this ceiling (L04
   numeric confidence, L07 adding `maturity` to software, L06 extending `kind` with `chip`,
   `chipmaker`, `sdk`, `market-factor`).
3. **Confidence arrived in four incompatible shapes** — `high`, `"high (verified)"`, `0.8`, and hybrid
   labels like `low-medium` — across **59 normalisations** before any comparison was valid. Fix: an
   integer `confidence_score`, a separate `verification` axis, and a controlled vocabulary.
4. **Every figure needs `unit`, `period`/`fiscal_year` and `currency` on the value, not in prose.**
   **532 revenue objects on active rows, `revenue.unit` present in 0 of them, 67 holding a figure** — and
   the sharper measurement: **25 of those figures are absolute units and 42 are scaled (e.g. 847.9 meaning
   USD millions), while only 15 of 118 non-empty currency strings name a scale**. A single missing unit
   produced three fake "conflicts" in the dedupe pass, and the *only* currency-conflict class in the whole
   census was the genuine Continental/AUMOVIO scope error (`L03-002`/`L03-003`).
5. **`as_of` must be per field, not per record.** The AUMOVIO case (2024 founding vs FY2025 revenue vs
   a 2016 predecessor headcount) is unresolvable under a single record-level date, and **registers
   carry no dates at all**, so history is Git-only.
6. **`layer` should split into `layer_ref` (canonical home) plus a repeatable `layer_tag`.** **69
   layer normalisations** were needed; L07 put a vendor in three layers and L12 filed a
   specification in two.
7. **`owner_id` must be mandatory on every software record.** **272 of 493 software rows (55%) carry
   it** — measured per layer, `L01 31/31`, `L02 53/55`, `L13 4/4`, `L12 38/44`, `L11 34/47`, `L09 28/38`,
   `L04 17/49`, `L05 8/50`, `L07 7/44`, `L15 2/26`, `L17 0/2` — so **221 fall back on name matching**, which
   is exactly where the 58 duplicate
   groups came from.
8. **`former[]` must be merged by union and never adjudicated** (the Lars Rasmussen case), and `kind`
   needs a controlled vocabulary plus a multi-valued `kind_seen`: **100 distinct `kind` values over the 1,259
   active rows** (most-frequent: `vendor` 149, `oem` 85, `platform_stack` 80, `protocol` 68, `services` 59,
   `toolchain` 58) for what is essentially seven things.
9. **Ban empty-object assertions** — use `null` — and re-key ids once, centrally, because two lane
   collisions (`E-L07-047`/`L07-047`, `L01-037`/`E-L01-037`) forced **22 mechanical id renames**
   (`build-stats.id_renames`; a further **10** adjudicated renames are recorded in
   `corrections.json.renames`) and **every cross-lane
   reference to a renamed id then needed repair**, plus `L07-030b`/`SW-L07-030b` — colliding ids in
   *different* kind namespaces.
10. **Malformed lines should be salvageable, not dropped.** One row was unparseable because of a single
    missing comma, and its *content was valuable*: the fix was a targeted, recorded repair
    (`corrections.json.recover_lines`), because dropping it would have silently removed the campaign's
    best Stellantis record and its Apple/Dojo corrections with it.

11. **A field must have exactly one shape, and the scale must live on the value.** The self-audit produced
    three findings, one of which was **my own earlier misreading**: **64 active rows carry both an
    object-shaped `revenue` and a flat `revenue_value`** — but that is **not** key chaos, it is `tools/build.js`
    deriving a flat projection for the CSV columns (`build.js:182–196`). What the same code *does* expose is the
    real defect: the derivation **guesses the scale from prose** (`unitOf()` scans `basis`/`currency` for
    "million"/"billion"), and **of the 67 numeric `revenue.value` figures it can find a scale token for only 9 —
    58 are carried with the scale undetermined**, logged verbatim as "figure carried verbatim, no unit token
    present — not scaled, not guessed". Separately **headcount lives under three names — `headcount` (560 rows),
    `employees` (22) and the derived `headcount_value` (3)** — and three rows had values **nested one level too
    deep** (`L07-034`, written as `revenue.revenue`, invisible to any query for `revenue.value`) or **stranded in
    prose** (`L07-038`, figure only inside a `note`; `L07-041`, which wrote `revenue.arr` — correctly *not* folded
    into `revenue.value`, because **ARR is not revenue** and deriving one from the other would fabricate a
    disclosure). The three malformed objects were repaired key-shape only; the headcount split and the flat
    projection were **recorded, not migrated**, because folding them is a schema migration with a
    generated-artifact blast radius, and a mid-build rename would have made every count in this ledger
    unrestatable. Fix for v2: one `measure` sub-object per quantity — `{value, unit, currency, period, basis,
    estimated}` — with `unit` **required whenever `value` is present** (not inferred from a sentence), a
    build-time assertion rejecting a scalar where an object is declared, and a rule that **`applyOp` creating an
    unknown key must fail loudly rather than assign silently** (`build.js:325`, `target[op.field] = value`) —
    the trap that *would* have let a typo invent a field.

### What a next wave should look like

Two things this campaign proved about method, both worth keeping. **Adjudication must happen in one
thread** — parallel agents can research, but a duplicate decision needs the whole record set in
context, which is why the five-cause taxonomy of cross-lane disagreement (vocabulary, granularity,
unit basis, method, genuine error) only became visible centrally: only 15 of 45 checked groups were
class-5 factual errors, and mis-classifying those as errors would have destroyed real knowledge.
**And a register that cannot say "still unresolved" will eventually say something false**, which is
why the residue is named rather than smoothed over — measured on the merged tree at 2026-12-26, re-read
with `node tools/build.js 2>&1 | tail -1` and
`node -e 'const c=require("./registers/corrections.json");console.log(c.verification_tasks.filter(t=>/^open/.test(t.status)).length)'`:
**2** duplicate groups deliberately not merged, **4** unresolved field groups carried as unresolved,
**16** open verification tasks (out of 24 filed), **4** retired and **1** dropped records kept visible
in `all.jsonl`, and **97** source-checked field corrections across **88** distinct ids. Every one of
those numbers was a decaying prose count at some point in this campaign, which is why they are printed
with their predicate and their command.

The same instrument has to be pointed at this file. Two of its own claims failed re-verification on the
last pass and are retracted in place above: the invented **A-PHY v0.9 / 2024-09-12** date (finding in the
L15 section), and a **Vector IPO prospectus** sentence whose `(D43)` citation named a dossier that does
not contain the claim — `grep -rl Invariance .` returned only `LANDSCAPE.md`. Both were mine, both were
plausible, and neither was caught by the lane that was supposed to catch it, because no lane reads
MASTER. The durable rule from this campaign is therefore the boring one: **a citation is a claim about a
file, and files are checked with `grep`, not remembered.**
