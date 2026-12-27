# Google Automotive Services — "Google built-in": the licensed app layer that decides the cockpit fight

**Layer** L10 (cockpit app layer / commercial platform) · **Census record** SW-L10-002 (entity context L10-001,
Google LLC) · **As of** 2026-12-26 · **Confidence** high for §1–§6 and §8 (Google's own platform docs, Google
newsroom, Geely/ZGH and DOJ primary releases, two dated German automotive-press investigations read directly on
2026-12-26); medium for §7 — the actual money and contract terms are NDA-gated and are described here only
through their **publicly disclosed anatomy** (US remedies order, EU judgments), not through their amounts.

**Headline for the orchestrator:** GAS is not an OS and not a standard — it is a proprietary binary app/service
bundle that an OEM licenses *on top of* the open-source AAOS it already has. Google's own documentation states the
gate in one sentence: *"For details and access to latest version of GAS applications, reach out to your Google
point of contact."* That is why this row, not the VHAL/VSS rows, is where the Android-vs-Linux and
open-vs-proprietary fights are decided commercially: an OEM that skips GAS keeps defaults, accounts and data but
must fund maps, an assistant and an app catalogue itself; an OEM that takes GAS buys a 700-app store and Gemini in
one contract and hands over the update cadence. Google's own dated scale figure is **16 brands / 100+ models**
(2026-10-13). The census's `standards: []` is correct and `revenue: unverified` is structurally correct.

---

## 1. What it actually is

**Google Automotive Services (GAS)** — verbatim from Google's own platform documentation, fetched 2026-12-26:
*"Google Automotive Services (GAS) is a collection of applications and services that automotive OEMs can choose to
license and integrate into their in-vehicle infotainment (IVI) systems. For details and access to latest version of
GAS applications, reach out to your Google point of contact."*
([source.android.com/docs/automotive/start/what_automotive](https://source.android.com/docs/automotive/start/what_automotive))

Three things follow from that sentence and they are the whole dossier:

1. **GAS is optional and separable from the OS.** The same page describes AAOS as *"not a fork or parallel
   development of Android. It is the same codebase"*, *"completely free, and open source"*. The marketing name
   blurs this deliberately — even Wikipedia's lede for the platform reads *"Android Automotive (AAOS), marketed as
   Cars with Google built-in"* (see §12i).
2. **The integration artifacts are not public.** Unlike AOSP, there is no GAS repository, manifest, or release
   feed. Distribution is contractual ("reach out to your Google point of contact"), which is Google's own written
   confirmation of the census `distribution: binary license with OEM contract`.
3. **The consumer-visible bundle** on [built-in.google/cars](https://built-in.google/cars/) (fetched 2026-12-26) is
   Google Maps (native, not projection), Gemini/Assistant voice ("Hey Google"), the Google Play Store for cars,
   Google Search surfaces, and parked media incl. YouTube — plus, materially, *"Cars with Google built-in receive
   automatic updates directly from Google while parked or on the go, delivering new apps, features, and more."*

For the SDV-wide thesis, one boundary matters: everything Google documents on the **vehicle-services** side
(VHAL, VSIDL, `.apex` vehicle-service bundles, SDV Gateway, Display Safety / Safety Monitor / telltales) lives in
the **AOSP** docs, not in GAS. GAS stops at the IVI app layer. So an OEM can run AAOS-without-GAS and still use
VSIDL/VHAL; what it loses is not architecture, it is the consumer ecosystem. Independent journalism describes the
same object: *"Google Built-in, on the other hand, is a group of applications that manufacturers license to
integrate into their Android automotive systems. Debuted in 2020…"*
([Engadget, 2026-10-11](https://www.engadget.com/)).

## 2. Version and release reality

There is **no public GAS version number, changelog, or artifact feed** — this is the finding, not a gap in this
dossier. What is observable:

| Signal | Public reality | Source (dated) |
|---|---|---|
| GAS platform build | Not published; obtained via Google contact | source.android.com (2026-12-26) |
| AAOS release train | Quarterly-code releases (26Q2 etc.), docs updated 2026-11-26; release notes reference the **Compatibility Test Suite-Verifier (CTS-V)** | source.android.com AAOS docs |
| GAS app surface | Updated **over-the-air by Google**, out-of-band from the OEM's build: redesigned in-car Play, new apps (STARZ, Firefox, Ludo King, JioHotstar), YouTube parked-to-drive background audio — *"will begin rolling out over the coming weeks and will automatically update on your vehicle's display"* | [blog.google, 2026-10-13](https://blog.google/products-and-platforms/platforms/android/cars-with-google-built-in-google-play-updates/) |
| Assistant → Gemini | Gemini is replacing Assistant across the installed base ("rolled out across sixteen car brands") | Engadget, 2026-10-11 |

Consequence for diligence: an OEM shipping GAS is not shipping a frozen version; it is operating a **channel** whose
feature dates Google sets. Census note about 2026 quarter-code naming is consistent with this.

## 3. Interfaces a developer touches

Deliberately asymmetric — the **app** side is fully public, the **platform** side is not:

* Public: Android for Cars app development (projection + native IVI targets), Play distribution, Maps SDK,
  Assistant/Gemini actions. Google's developer portal: *"Android apps that support AAOS requirements can be
  downloaded from the Google Play Store to any car manufactured by a Google Automotive Services (GAS) partner."*
  ([developers.google.com/cars](https://developers.google.com/cars))
* Not public: the GAS system image, GAS-specific privileged-app interfaces, certification fixtures, the contract,
  and the vehicle-property exposure policy (which `CarPropertyManager` properties an OEM exposes is an OEM decision
  — see `dossiers/D21-aaos-vhal-aidl-vsidl.md`; the reason COVESA wrote an app-level SDK at all is precisely that
  gap — see `dossiers/D23-covesa-kuksa-aosp-sdk.md`).
* Consumer-facing gating inside GAS: parked-only behaviour for video, and subscription walls — Google's own footnote:
  *"Using the YouTube parked-to-drive feature requires a YouTube Premium subscription."* (blog.google, 2026-10-13).

## 4. Standards and conformance

Census `standards: []` — **correct and worth keeping.** GAS conforms to nothing external: it is a commercial product
bound by Google's compatibility program, not by AUTOSAR, COVESA/VSS, W3C/VISS or IFEX. Where GAS appears in
standards work, it appears as the *problem statement*: the COVESA Automotive AOSP App Framework Standardization
Expert Group exists to *"enable a 'White Label App Store' for Android by identifying and closing gaps between AAOS
with/without GAS"* (COVESA expert-group page, `dateModified` 2025-12-22 — quoted in D23 §1). That is the clearest
available evidence for this study's theme: a consortium standardising group was chartered **because of** the GAS
binary.

## 5. Certification and safety posture

* **Gate:** OEM certification by Google. Census records *"Google GAS device certification (CTS-V based)"*;
  independently corroborated in kind (CTS-V is named in Google's AAOS release documentation as the verifier
  component of the compatibility program) but **Google publishes no GAS-specific certification scope, checklist, or
  fee schedule** — searched 2026-12-26. Treat the certification burden as real and undocumented.
* **Safety:** no public GAS safety claim of any kind (no certificate, no ASIL/QM statement, no tool qualification).
  The safety-relevant cockpit material in Google's docs (Display Safety, Safety Monitor, telltales/chimes, rear-view)
  is **AOSP-side**, i.e. available to GAS and non-GAS OEMs alike. Any statement that GAS is or is not safety-related
  is unsourced; do not write one.
* **Regulatory qualification of the business model is now settled in two jurisdictions** — see §7.

## 6. Hardware and OS reach

* Google's own dated scale claim: cars with Google built-in are *"available across 16 brands and more than 100
  models"*; in-car app library *"more than 700 apps"* (blog.google, 2026-10-13).
* Brand row on built-in.google/cars (2026-12-26) shows **17** logos: Polestar, Volvo, Chevrolet, GMC, Cadillac,
  Renault, Honda, Acura, Nissan, Infiniti, Lincoln, Ford, Buick, Mitsubishi, Mazda, BYD, Alpine (see §12c).
* Silicon reach is visible only indirectly: ECARX states *"Models configured with Google Automotive Services ('cars
  with Google built-in') will use the ECARX Antora® 1000 computing platform."*
  ([ECARX investor release, 2025-11-13](https://www.ecarxgroup.com/))
* **Hardware floor, not a software option:** VW told press that current cars cannot get Google services *"because
  Google services require new hardware"* (heise, 2026-11-19).
* **Geographic floor:** the ZGH/Geely deal covers *"overseas markets where Google services are available"*, with the
  first application *"in global markets outside of China and the United States"* (Geely newsroom, 2026-10-16) —
  i.e. GAS availability itself is a market-by-market negotiation.

## 7. Licensing and commercial terms

**The pricing is NDA-gated and cannot be reported.** No GAS price list, royalty rate, revenue-share percentage,
minimum commitment, or term length is public for automotive; Google's own instruction is to contact a Google point of
contact (see §1), and census `revenue: unverified` should stay as-is. What *can* be reported is the disclosed
**structure** of Google's licensing/revenue-share architecture, from two courts and one consent decree:

**(a) United States — DOJ remedies, 2025-09-02** (updated 2026-04-15). The court *"prohibited Google from entering
or maintaining exclusive contracts relating to the distribution of Google Search, Chrome, Google Assistant, and the
Gemini app"*, and specifically barred agreements that:
*"(1) condition the licensing of any Google application on the distribution, preloading, or placement of Google
Search, Chrome, Google Assistant, or the Gemini app anywhere on a device; (2) condition the receipt of revenue share
payments for the placement of one Google application on the placement of another Google application; (3) condition
the receipt of revenue share payments on maintaining Google Search, Chrome, Google Assistant, or the Gemini app on
any device … for more than one year; or (4) prohibit any partner from simultaneously distributing any other GSE,
browser, or GenAI product"*
([DOJ press release 25-902, 2025-09-02](https://www.justice.gov/opa/pr/department-justice-wins-significant-remedies-against-google)).
Read as a contract diagram, this is the public anatomy of exactly the bargain GAS sells: **app licensing bundled with
default placement, cross-app revenue-share linkage, and multi-year default commitments.** Note the scope limit
honestly: the order's named products are Search/Chrome/Assistant/Gemini on devices generally; Google's filings and
the public text do not spell out an automotive-specific carve-out either way.

**(b) European Union — the bundling model was twice adjudicated illegal.** Commission decision of 2018-07-18
(AT.40099, fine €4.34bn — press release IP/18/4581) found abusive conditions; the General Court largely upheld it on
2022-09-14; and on **2026-07-02 the Court of Justice upheld the General Court**, described by BEUC as confirming
*"that the pre-installation conditions Google imposed on manufacturers of mobile devices, requiring manufacturers to
pre-install the Google search app and browser app (Chrome) as a condition for licensing Google's app store (the Play
Store), were indeed abusive"*, together with restrictions on *"alternative versions of Android that were not
pre-approved by Google"* ([BEUC press release, 2026-07-02](https://www.beuc.eu/press-releases/beuc-welcomes-eu-court-antitrust-ruling-confirming-google-used-illegal-practices)).
*Extraction caveat:* the Commission's own presscorner pages are JS-rendered and the PDF text layer was not
machine-readable on 2026-12-26, so the 2018 findings above are quoted from a dated third-party account of the
judgment rather than from the decision text itself.

**(c) Play-store economics, EU-facing (secondary, not primary-verified for cars):** Google's post-settlement
commitments removed the mandatory use of Google Play Billing (*"Google will not require the use of Google Play
Billing in apps distributed on the Google Play Store…"*, Google support page 15582165) and introduced own-billing /
external-offer paths and a reduced-commission tier for the EEA from 2025
([android-developers blog, 2026-03-04](https://android-developers.googleblog.com/);
[Revera legal note](https://revera.legal/)). Whether these apply to the in-car Play catalogue is **not** stated in
public; flagged in §12.

**(d) What the OEM gives up — the observable, non-NDA part:**

| Given up | Evidence (dated) |
|---|---|
| Default position for nav, voice assistant, search, store | DOJ prohibitions (a) above describe the mechanism; built-in.google markets the defaults directly |
| App distribution relationship with its own customers | Play for cars is the channel; 700+ apps (blog.google 2026-10-13) |
| Update cadence | *"automatic updates directly from Google while parked or on the go"* (built-in.google/cars) |
| Account and data plane | VW *"resisted the move for a long time because it wanted to retain control of its data"* (heise, 2026-11-19) |
| In-house software roadmap / strategic autonomy | VW deal replaces CARIAD-built nav and IVI apps with native Google services; HERE-based nav and the Cariad/Harman app store are the incumbent stack being displaced (heise, 2026-11-19) |
| A slice of connectivity revenue is *retained*, not lost | GM monetises the required data plan: `onstar.com` Google built-in sits inside OnStar plans (Connect **$14.99/mo**, Connect Plus **$24.99/mo**, shop.onstar.com, 2026-12-26) |

## 8. Adoption evidence — named, dated, split by accepted vs refused

**Accepted (in-production unless noted):**

| OEM / brand | Status | Date & source grade |
|---|---|---|
| Polestar (Polestar 2), Volvo, Renault | in-production | *"the Polestar 2 which has featured the built-in services beginning in 2020"* — ZGH/Geely global newsroom release (2026-10-16) (primary); *"Manufacturers such as Volvo, Polestar and Renault have integrated 'Google built-in' for some time to reduce development costs"* (heise, 2026-11-19) |
| GM (Chevrolet/Buick/GMC/Cadillac) | in-production; withdrew from Android Auto in favour of built-in | Engadget, 2026-10-11; Google names the 2027 Chevrolet Silverado / GMC Sierra Denali Ultimate AT4X (blog.google, 2026-10-13) |
| Honda/Acura, Nissan/Infiniti, Mazda, Mitsubishi, Alpine, BYD | in-production / shipping | built-in.google/cars brand row (2026-12-26); e.g. 2026 Infiniti QX60 Sport |
| Ford / Lincoln | in-production (contradicting 2023 exit reports) | census L10-001; built-in.google brand row |
| Geely Holding Group (ZGH) — Geely, Lynk & Co, Proton, Riddara, smart | **announced** | ZGH release dated 2026-10-16: first application *"planned for the second half of 2027 … outside of China and the United States, subject to applicable product, regulatory and market-readiness requirements"*, services *"Google Gemini, Play, Maps and more"* |
| Volkswagen (Core brand group: VW, Škoda, SEAT/Cupra; MQB + MQB evo) | **announced, timing disputed** | heise, 2026-11-19 (Handelsblatt first; VW confirmed to heise but said rollout would come *"considerably later than reported"* with **no specific timeline**; **Audi and Porsche explicitly excluded** |

**Publicly refused / moved away / partially declined:**

| OEM | Position | Date & source grade |
|---|---|---|
| BMW | AAOS base **without** GAS on iDrive/OS9 | CES 2023-01-06: *"When OS 9 is released next year, BMW intends to take a more open-source approach. This means the company doesn't intend to use Google Automotive Services"* ([Android Police](https://www.androidpolice.com/)) |
| Porsche | announced openness in 2023, did not ship it | *"The Macan and Cayenne Electric use Android Automotive, but lack integrated Google services such as Maps and the Play Store"* (heise, 2026-11-19) |
| Rivian | AAOS-based Rivian OS, **declines Google branding**; own assistant | Engadget, 2026-10-11 |
| Ford | takes GAS **and** builds its own assistant (hedging) | Engadget, 2026-10-11 |
| GM | dual-track: GAS plus proprietary in-vehicle AI (*"GM vehicle knowledge and OnStar intelligence"*, Anna Santos to CNBC, 2026-07-31) | Engadget, 2026-10-11 |
| Hyundai Motor Group (Hyundai/Kia/Genesis) | AAOS from 2026; census says no GAS — **not confirmed by an HMG primary source**, but HMG brands are absent from Google's own built-in brand row as of 2026-12-26 | census L10-001; built-in.google/cars |
| Stellantis | 2022 pivot away from the 2021 AAOS commitment, then **pivot back to Android May 2025** | [TechCrunch, 2025-05-28](https://techcrunch.com/) (citing Reuters): *"Stellantis pivots to Google's Android as in-car partnership with Amazon ends"* |

## 9. Lock-in mechanics

`lock_in: high`, on five independent mechanisms:

1. **Defaults** — nav, assistant, search and store are Google's by contract, not by quality; the DOJ order exists
   because default placement is the whole prize (§7a).
2. **Catalogue dependency** — third-party developers target *"any car manufactured by a GAS partner"*; a non-GAS
   head unit is a distribution channel developers must justify separately (this is the COVESA "White Label App Store"
   gap, D23).
3. **Account/data plane** — the driver's Google account, not the OEM's ID, is the identity in the car.
4. **Update channel** — Google ships features to certified cars on its own schedule (§2).
5. **Hardware ratchet** — a "no" cannot be reversed in-life: existing VWs are excluded because *"Google services
   require new hardware"* (heise). Conversely, once certified, GAS carries forward across model years — so the
   decision is effectively made at platform-hardware freeze.
   Counter-pressure exists and is documented: the EU/US remedies weaken exclusivity and cross-app tying, and OEMs
   publicly hedge (BMW, Porsche, Rivian, Ford's own assistant, GM's own AI).

## 10. Integration risk and known failure modes

* **Certification overhead + contractual app exclusivity** — census rates `integration_risk: medium` with exactly
  these two drivers; the US order (2025-09-02) removes parts of the exclusivity machinery but not the certification
  effort, and Google publishes no scope (§5).
* **Fragmentation *inside* GAS:** Google's own disclaimer — *"Not all services … may vary by car manufacturer and
  model"* — so the OEM cannot promise the marketing site's feature set across a portfolio.
* **Program-schedule exposure:** VW's public walk-back of the reported October 2027 start is the canonical example of
  relying on an undisclosed, counterparty-controlled timeline.
* **Regulatory exposure:** the licensing architecture is now twice-adjudicated in the EU and court-restructured in the
  US; terms that OEMs signed under the old architecture are a live compliance question for any automotive contract
  with the same structure.
* **Consumer-politics exposure:** built-in systems are widely read as new monetisation surfaces — *"likely intended to
  open new revenue streams, either through subscription models or the sale of driver data"* (Engadget, 2026-10-11),
  and paywalls sit inside the advertised experience (YouTube Premium footnote; GM's OnStar plan gate).
* **Market exclusion:** China cannot have it at all; ZGH had to carve China (and the US) out of the deal — a real
  constraint on any "single global cockpit stack" plan.

## 11. Alternatives and the actual trade

| Alternative | What it buys | What it costs |
|---|---|---|
| **AAOS without GAS** (BMW, Porsche, Rivian; Hyundai per census) | Open codebase, OEM owns defaults, accounts, data and OTA | OEM funds maps, assistant, and a store; 3rd-party app ecosystem must be signed one logo at a time |
| **Non-Android cockpit** (AGL / Qt / QNX-based stacks, L04/L09 dossiers) | Full control, other safety story | Same app-ecosystem problem, plus no AAOS-compatible developer pool |
| **Native + phone projection (CarPlay / Android Auto)** | Cheap, familiar, no Google app bundle | Projection is a shrinking product; GM's trajectory (away from Android Auto toward built-in since 2023) shows the direction of travel |
| **OEM nav + HERE/Mapbox + own assistant + COVESA/VSS data plane** | Retains the strategic surfaces | This is VW's current stack (Cariad/Harman-based app store + HERE mapping), which the reported Google deal displaces on MQB/MQB evo — the cost is the in-house program itself (heise, 2026-11-19) |

**The trade, stated plainly:** GAS converts the four most strategic cockpit surfaces (navigation, assistant, store,
identity/data) into a licensed dependency, in exchange for shipping a competitive ecosystem in one hardware cycle
instead of a multi-year in-house program. That is why Volvo/Polestar/Renault (cost), GM/Ford (catalogue), Geely
(global portfolio) and now VW's Core brands signed, and why BMW, Porsche and Rivian — brands whose differentiation
argument depends on owning that layer — declined while still adopting the open OS underneath.

## 12. Open questions / census conflicts

a. **`standards: []` — confirmed correct.** GAS has no external conformance target; keep the empty list as a
   finding, not an omission.
b. **`certification: ['Google GAS device certification (CTS-V based)']` — plausible, not primary-documented.** CTS-V
   is named in Google's public AAOS docs; a GAS-specific certification scope document is not public. Grade as B.
c. **Brand count conflict.** Census implies 16 customers; Google's own 2026-10-13 blog says *"16 brands and more than
   100 models"* while built-in.google/cars lists **17 logos** today (Mitsubishi and Alpine may be counted under
   parent brands). Recommend recording the dated Google figure (16, 2026-10-13) with the 17-logo observation.
d. **Porsche in L10-001 `customers` is contradicted.** heise (2026-11-19) states the Macan/Cayenne Electric ship
   Android Automotive *without* integrated Google services (Maps, Play). Porsche belongs in a separate
   "AAOS, no GAS" field, not in the GAS customer list.
e. **`design_losses: Stellantis revoked 2021 AAOS commitment in 2022` — stale/incomplete.** Stellantis returned to
   an Android-based system in the May 2025 reporting (TechCrunch, 2025-05-28, citing Reuters). The row should show
   2022 loss **and** 2025 recovery.
f. **VW row needs scope + a timing caveat.** Census: *"Volkswagen (announced Nov 2026, SOP Oct 2027)"*. Primary
   reporting: scope is the **Core brand group (VW, Škoda, SEAT/Cupra), MQB and MQB evo**, with **Audi and Porsche
   excluded**, and VW itself corrected the reported start: *"considerably later than reported … no specific timeline"*.
   "SOP Oct 2027" is a third-party report that the OEM has publicly declined to confirm; also note the no-retrofit
   constraint.
g. **Geely timing wording.** Primary text is *"second half of 2027"* and *"outside of China and the United States"*;
   census's "from late 2027" is looser and drops the US carve-out, which is commercially material.
h. **Hyundai "AAOS core, no GAS" — carried, not verified.** Best available corroboration is absence from Google's own
   built-in brand list (2026-12-26); no HMG primary statement found in this pass.
i. **Gemini rollout specifics ("30 Apr 2026, Polestar US first")** were not verifiable against a primary source;
   Engadget (2026-10-11) independently confirms Gemini replacing Assistant across ~16 brands, but not the date or the
   Polestar-first claim. Keep as unverified census content.
j. **`revenue: unverified` — recommend keeping unverified** and adding the disclosed-structure citations (§7a/§7b)
   instead of a number; there is no public automotive revenue split.
k. **AAOS/GAS naming conflation is a real market-intel hazard** (Wikipedia and even vendor marketing merge the open OS
   with the licensed bundle). Any downstream census row should record the two separately per platform decision.
l. **Open questions:** whether the EU Play-store billing/steering commitments extend to cars with Google built-in;
   whether GAS certification obligations changed after the 2025-09-02 order; whether any OEM publishes a GAS feature
   matrix per model; whether the DOJ data-sharing/syndication remedies create a competitive on-ramp for non-GAS
   assistants in cars.

## Sources

1. Google, "What is Android Automotive?" — GAS definition and "reach out to your Google point of contact" —
   source.android.com/docs/automotive/start/what_automotive (read 2026-12-26). **Primary.**
2. Google, "Cars with Google built-in" (brand row, service list, update + disclaimer text) —
   built-in.google/cars (read 2026-12-26). **Primary vendor marketing.**
3. Haris Ramic (Product Director, Android for Cars), "A new app experience is coming to cars with Google built-in" —
   blog.google, **2026-10-13** (16 brands / 100+ models; 700+ apps; STARZ/Firefox/Ludo King/JioHotstar; YouTube
   parked-to-drive Premium footnote; named automaker partners Mazda, Honda, Polestar, BYD, Volvo; 2027 Chevrolet
   Silverado / GMC Sierra). **Primary.**
4. Google for Developers, "Android for Cars" — GAS-partner distribution statement — developers.google.com/cars
   (read 2026-12-26). **Primary.**
5. US Department of Justice, "Department of Justice Wins Significant Remedies Against Google", PR 25-902,
   **2025-09-02** (updated 2026-04-15) — four contract prohibitions, exclusivity ban, data sharing, ~90 % search
   figure. **Primary government.**
6. BEUC press release, **2026-07-02** — CJEU upholds General Court (2022-09-14) upholding Commission AT.40099
   (2018-07-18, €4.34bn); verbatim on pre-installation as a condition for licensing the Play Store and on Android
   forks. **Dated third-party account of the judgments** (Commission presscorner body text and PDF not machine-
   readable on 2026-12-26 — extraction caveat recorded in §7b).
7. Geely Holding Group (ZGH) newsroom release, dateline **2026-10-16** — global Google Automotive Services
   partnership, "second half of 2027", outside China and the US, brand list, Polestar 2 since 2020. **Primary OEM.**
8. heise online (Andreas Floemer), "Volkswagen opens infotainment to Google, but not in Audi models", **2026-11-19**
   (lede: *"Volkswagen plans to open its infotainment system to Google services such as Maps and the Play Store. But
   only in MQB-based combustion models."*) — Core brand scope, Audi/Porsche excluded, VW's "considerably later than
   reported" correction, no-retrofit statement, data-control motive, Volvo/Polestar/Renault cost motive.
   **Dated trade press; VW confirmed to the author.**
9. Engadget (Alec Hively), Google Built-in vs Android Auto explainer, **2026-10-11** — licensing definition, debuted
   2020, sixteen brands, Rivian's refusal of Google branding, Ford/Rivian own assistants, GM/Anna Santos CNBC remark
   (2026-07-31), subscription/data criticism. **Trade press.**
10. TechCrunch, **2025-05-28**, "Stellantis pivots to Google's Android as in-car partnership with Amazon ends"
    (confirming Reuters); earlier 2022 plan context via mobilityglobal (2022-07-05). **Trade press.**
11. Android Police, **2023-01-06** (CES 2023), "BMW won't use Google apps when it transitions to Android Automotive".
    **Trade press quoting BMW.**
12. ECARX investor communication, **2025-11-13** — Antora 1000 for "cars with Google built-in". **Primary supplier.**
13. Google Play developer policy answer 15582165 + android-developers blog **2026-03-04** ("A new era for choice and
    openness"); Revera legal note on EEA 3 % commission from 2025 — **secondary, application to cars unconfirmed.**
14. OnStar plan pricing (Connect $14.99/mo, Connect Plus $24.99/mo) — shop.onstar.com, read 2026-12-26. **Primary OEM.**
15. Wikipedia, "Android Automotive" / "Antitrust cases against Google by the European Union" — used only for the
    naming-conflation observation (§1) and as corroboration flagged as such. **Encyclopedic.**
16. SW-L10-002 and L10-001 as recorded in L10 (read-only; verbatim row content quoted throughout; conflicts in §12).
17. Cross-references: `dossiers/D21-aaos-vhal-aidl-vsidl.md` (VHAL/VSIDL, CTS-V context, OEM property exposure),
    `dossiers/D23-covesa-kuksa-aosp-sdk.md` (COVESA EG charter "closing gaps between AAOS with/without GAS").

## Machine-readable summary
```yaml
id: D24
record: SW-L10-002
artifact: "Google Automotive Services (GAS / 'Google built-in') — proprietary licensed app+service bundle (Maps, Gemini/Assistant, Play for cars, Search, parked YouTube) on top of open-source AAOS; no public version, artifact feed, or price list"
owner: "Google LLC (Android for Cars product org; built-in.google) — licensed to OEMs, integrated by each OEM's IVI team"
buildable: no
evidence_grade: B
cert_refs_found:
  - "Google GAS device certification (census claim, CTS-V based) — CTS-V confirmed as a compatibility-program component in Google's public AAOS docs; GAS-specific certification scope/fees not public (searched 2026-12-26)"
  - "No public GAS safety qualification of any kind (no certificate, ASIL/QM statement, or tool-qualification claim); safety cockpit material (Display Safety / Safety Monitor) is AOSP-side and applies with or without GAS"
  - "Business model adjudicated: EC AT.40099 decision 2018-07-18 (EUR 4.34bn) -> General Court 2022-09-14 -> Court of Justice 2026-07-02 (upheld); US DOJ remedies 2025-09-02 ban conditioning app licensing on placement and cross-app revenue-share linkage"
licence_model: "Proprietary binary license under NDA OEM contract; pricing/royalty/revenue-share undisclosed (Google: 'reach out to your Google point of contact'); disclosed structure only via DOJ remedies and EU judgments; Play catalogue monetisation subject to EU billing/steering changes (automotive applicability unconfirmed)"
adoption_grade: in-production
lock_in: high
open_questions:
  - "GAS certification scope, duration, and per-device economics under NDA — no public document"
  - "Whether EU Play commitments (own billing, external offers, 3% tier) apply to cars with Google built-in"
  - "Whether the 2025-09-02 DOJ remedies changed GAS automotive contract terms (defaults, cross-app linkage) in practice"
  - "VW actual SOP for Google services (OEM declined to give a timeline on 2026-11-19) and whether Audi/Porsche ever sign"
  - "Hyundai Motor Group GAS status: no primary statement found; inferred from absence on built-in.google brand row"
  - "Gemini in-car rollout date sequence (census '30 Apr 2026, Polestar US first') unverified against a primary source"
```
