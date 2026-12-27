# Regulation (EU) 2023/2854 (Data Act) vs the China vehicle-data / OTA regime — access obligations versus update-event control — European Union / PRC MIIT-SAC

**Layer** L12 · **Census records** SW-L12-018 (Regulation (EU) 2023/2854); China side: SW-L12-058 (GB 44496-2024), SW-L12-057 (GB 44495-2024), SW-L12-059 (GB 44497-2024), entity L12-062 (SAC/TC114 + MIIT machinery), SW-L07-040 (China OTA/data regime) · **As of** 2026-12-26 · **Confidence** high on the EU obligation set and its application dates (article text read verbatim from documentation mirrors, not from EUR-Lex — §7), high on the Chinese instrument (full official text of the joint notice read from a state portal), medium on what the Chinese annexes add technically (annex PDFs not parsed).

Template adapted for a legal instrument: §1 = what the instrument is and its legal basis,
§3 = the concrete obligation set, §5 = the conformity-assessment mechanism, §9 = what binds a programme,
§12 = what is not yet in force.

**Access caveat that shapes this dossier.** `eur-lex.europa.eu` is not machine-reachable at the study
cut-off: the `CELEX:32023R2854` and `CELEX:52025XC05026` PDF/TXT endpoints returned **HTTP 202 with an
empty body**, `op.europa.eu` returned **403 (Azure WAF)**, and `/eli/C/2025/5026/oj/eng` renders behind
a JavaScript requirement. The Commission's vehicle-data guidance PDF
(`ec.europa.eu/newsroom/dae/redirection/document/119325`) returned raw PDF bytes that automated retrieval
could not decode. So every quoted EU clause below comes from a **documentation mirror of the Official
Journal text**, named per quote in §7, and the guidance's content is reconstructed from the
Commission's own library page plus a law-firm analysis. The Chinese side is better: the **full official
text of the joint MIIT/SAMR notice** was read from a state portal (§3.2). That asymmetry is the reason
this dossier carries `evidence_grade: B` rather than A, despite quoting articles verbatim.

**The thesis this dossier exists to test.** The usual framing — *"the EU regulates access, China
regulates the update event"* — is **directionally right about the centre of gravity and wrong as a
dichotomy.** The EU also regulates the update event (UN R156 SUMS made mandatory for new types from
July 2022 and all new vehicles from 2024-07-07 by Reg (EU) 2019/2144 — census SW-L12-013; and the
Data Act's Art 3(1) is itself a *design* mandate, i.e. product law). China also regulates access
(GB 44495-2024 carries vehicle-level **data security** requirements, census SW-L12-057; and CAC
cross-border vehicle-data rules drive domestic cloud architecture, census SW-L07-040). What the
framing correctly captures is the **enforcement artefact**: the EU hands a *private, actionable right
to a third party* to get data out of the vehicle, with no certificate and no pre-market gate; China
hands the *state a pre-clearance hook on each release*, with a licence (公告 admission + 变更许可) as the
thing you must possess before you push code.

## 1. What the instrument is, and its legal basis

### 1.1 EU side — one horizontal regulation, directly applicable

**Regulation (EU) 2023/2854** ("the Data Act"), published in **OJ L, 2023/2854, 22.12.2023**
[citation line reproduced on springlex.eu's article index and data-act-law.eu, both mirroring the OJ
pagination]. It is a **regulation**, not a directive: no national transposition, no member-state
implementing text needed, identical obligations in 27 markets from the application dates in §3.1. Its
legal logic is internal-market: it creates rights and obligations on **data holders**, **users** and
**data recipients** around "connected products" and their related services, plus separate chapters on
B2B contract fairness (Ch. IV), public-sector data requests (Ch. V), **cloud/edge switching and
lock-in** (Ch. VI), unlawful third-country governmental access (Art 32), and interoperability (Ch. VIII).

For an automotive programme the relevant part is narrow: **Chapter II (Arts 3–7)** — design-for-access
plus the user's right to obtain data and to hand it to a third party. The Commission's own vehicle
guidance is explicitly scoped to that chapter only: it "provides tailored advice to automotive
stakeholders on how to implement **Chapter II** of the Data Act" and "only concerns the automotive
sector … original equipment manufacturers (OEMs), suppliers, aftermarket service providers and
insurance providers. Its content cannot therefore be automatically extrapolated to other industries or
to the public sector" [Commission library page, published 12 September 2025].

There is **no type approval, no notified body, no certificate and no assessor** anywhere in this
instrument. That is not an oversight; it is the design (see §5).

### 1.2 China side — not one instrument but a licensing stack

The Chinese regime is an assembly of administrative instruments whose spine is **vehicle product
admission** (《道路机动车辆生产企业及产品准入管理办法》 — MIIT's producer-and-product admission measure) plus
**defect recall law** (《缺陷汽车产品召回管理条例》 and its implementation measure), with **mandatory
national standards** (GB) enforced through that admission system and, increasingly, through CCC
compulsory certification.

The load-bearing new instrument for this dossier is the joint notice:

> **《工业和信息化部 市场监管总局关于进一步加强智能网联汽车产品准入、召回及软件在线升级管理的通知》
> — MIIT and SAMR notice on further strengthening intelligent-connected-vehicle product admission,
> recall and online software upgrade management, document number 工信部联通装〔2025〕45号, signed
> 2025年2月25日, public copy dated 2025-03-03 with 来源: 工业和信息化部网站, and "本通知自印发之日起施行"
> — effective from the date of issuance** [full text read from
> `ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html`].

The notice's own stated parents confirm the mechanism it is tightening: the 2021 opinion on ICV
producer and product admission, the safe-**box regulation** trial notice (汽车安全沙盒监管), the earlier
notice on strengthening **OTA-as-recall** supervision, the admission measure and the recall regulation.
So the update event is policed by the *homologation and recall* authorities jointly, not by a data
protection authority. That is the structural difference from the EU, and §9 shows what it costs.

## 2. Version and release reality

- **Data Act**: unamended single text as far as the mirrors at the study cut-off show; no consolidated
  amended version exists to track. Its "version reality" is **the staggered application calendar** in
  Art 50 — a single article with five different dates (§3.1) — plus a set of **still-missing
  Commission instruments**: the non-binding model contractual terms for data sharing (Art 41) and the
  cloud standard contractual clauses were **not finalised** as of late 2025: "the European Commission
  has yet to finalise its (non-binding) Model Contractual Terms ('MCT') for data sharing, and Standard
  Contractual Clauses ('SCC') for cloud computing contracts" [Bird & Bird, 2025-11-12]. Re-check at any
  later as_of; that statement is 13 months old at the time of writing.
- **Commission vehicle-data guidance**: 12 September 2025 (Commission library page) / OJ series
  reference **C/2025/5026**, CELEX **52025XC05026**; law-firm citation gives the OJ date as
  "15 September 2025" [Wiley analysis, 2026-12-07, citing "paragraphs 21–32" and "paragraph 24"].
  Non-binding. It is the only sector-specific interpretation an OEM can point to.
- **Chinese notice 45号**: effective on issuance (2025-02-25), with a **retroactive supplement
  deadline** — products already admitted had to file the added information **before 2025-06-01**
  ("已取得准入产品须在2025年6月1日前补充报送" as read). Three annex PDFs accompany it (管理与技术指南 /
  新增技术参数 / 事件事故报告内容) — republication-relative paths
  `./P020250303549457347435.pdf`, `./P020250303549457480339.pdf`, `./P020250303549457707468.pdf` on the
  same portal path. **Annex technical content was not parsed in the study cut-off** (§12).
- **Mandatory GBs**: GB 44495-2024 (vehicle cybersecurity), GB 44496-2024 (software update general
  technical requirements), GB 44497-2024 (ADS data recording system) — all issued **2024-08-23**,
  standard implementation date **2026-01-01**. Amendment No. 1 of 2026 moved the *type-approval
  enforcement* for GB 44495 and GB 44496 to **2026-07-01** per MIIT Equipment Centre notice
  **装备中心〔2026〕347号 of 2026-06-22**; **GB 44497 was not in the deferral list** and keeps its own
  timetable [census SW-L12-057/058/059, high confidence, single-source on the exact 1 Jul 2026 date].
  Translation of the operative rule for a programme: the standard is *available* from 1 Jan 2026 but
  the authority **will not grant a new-type approval** for a non-conforming submission after 1 Jul 2026.

## 3. The concrete obligation set

### 3.1 EU — the application calendar is Article 50, verbatim

From the mirrored OJ text [springlex.eu article index for the Data Act, self-described documentation
tool carrying the "authentic version … published in the OJ"]:

> "1. This Regulation shall enter into force on the twentieth day following that of its publication in
> the Official Journal. 2. **It shall apply from 12 September 2025.** 3. **The obligation resulting from
> Article 3(1) shall apply to connected products and the services related to them placed on the market
> after 12 September 2026.** 4. **Chapter III** shall apply in relation to obligations to make data
> available under Union law or national legislation adopted in accordance with Union law, **which
> enters into force after 12 September 2025**. 5. **Chapter IV shall apply to contracts concluded after
> 12 September 2025.** 6. **Chapter IV shall apply from 12 September 2027** to contracts concluded on or
> before 12 September 2025 provided that they are: (a) **of indefinite duration**; or (b) **due to
> expire at least 10 years from 11 January 2024**."

Read against entry into force on **11 January 2024** (20th day after 22 December 2023), that gives a
programme five distinct dates, of which **only one is a design milestone**: 12 Sept 2026 bites on
*products newly placed on the market*, i.e. on the SKU whose architecture was frozen 18–24 months
earlier. Vehicles already on the market before that date carry the Art 4/5 access duties without ever
having been designed for them — the hybrid-fleet trap in §10.

### 3.2 EU — the operative Chapter II duties, verbatim

**Article 3(1)** — the design mandate [data-act-law.eu mirror of Art 3]:

> "Connected products shall be designed and manufactured, and related services shall be designed and
> provided, in such a manner that product data and related service data, including the relevant metadata
> necessary to interpret and use those data, are, **by default, easily, securely, free of charge, in a
> comprehensive, structured, commonly used and machine-readable format**, and, where relevant and
> technically feasible, **directly accessible to the user**."

Article 3(2)(a)–(d) adds pre-contract information duties: the **type, format and an estimate of the
volume** of data generated; **whether generation is continuous and/or real-time**; whether data are
stored **on the product or remotely, and the retention period**; and **how** to access, retrieve or
erase, "including … the technical means, the terms of use and the quality of service". Article 3(3)(a)–(i)
extends disclosure to related services, including the identity of the prospective data holder, the
right to lodge a complaint under **Article 37**, the identity of a trade-secret holder, and contract
duration/termination. For an SDV programme this is not a legal annex — it is a **catalogue deliverable**
that must exist per variant before the sales configurator does.

**Article 4** — the access right [data-act-law.eu mirror of Art 4, publisher intersoft consulting
services AG, page dateModified 2025-06-27]:

> 4(1): the data holder shall, **upon request of the user**, make the data available "**without undue
> delay, of the same quality as is available to the data holder, easily, securely, free of charge** …
> where relevant and technically feasible, **continuously and in real-time** … on the basis of a simple
> request through electronic means where technically feasible".

The rest of Article 4 is where the engineering argument actually lives:

- **4(2)** — the only genuine escape hatch: an contractual restriction or prohibition is permitted where
  processing "could **undermine security requirements of the connected product, as laid down by Union or
  national law, resulting in a serious adverse effect on the health, safety or security of natural
> persons**", with a duty to **notify the Article 37 competent authority**. This clause is why R155/R156
  evidence pays a second dividend: a refusal that cites security needs a documented, legal, traceable
  basis, not an engineering opinion.
- **4(4)** — anti-dark-pattern: the access procedure must not be designed to deceive or manipulate the
  user, and must not impair the right. This reaches existing mobile-app flows.
- **4(5)** — the holder may verify identity and **minimise** the data requested and **limit retention of
  logs**.
- **4(6)–(9)** — trade secrets: they must be **identified "including in the relevant metadata"**,
  proportionate confidentiality measures may be imposed, and the holder may **suspend or withhold** in
  defined circumstances; refusal reasons include "**the enforceability of trade secrets protection in
  third countries, the nature and level of confidentiality of the data requested, and the uniqueness and
  novelty of the connected product**" (4(9)). Note what that means operationally: **semantic annotation
  of signals is a legal requirement**, not a data-governance nicety.
- **4(10)** — the user "shall not use the data … to **develop a connected product that competes with the
  connected product from which the data originate**".
- **4(13)–(14)** — non-personal product data usable only for the contracted purpose; no onward disclosure
  to third parties beyond contract fulfilment.

**Article 5** — third-party transfer [data-act-law.eu mirror of Art 5, page dateModified 2025-07-29]:
5(1) the user may require the data be supplied **directly to a nominated third party, free of charge to
the user**, under Chapter III's Arts 8–9; **5(3)** DMA **gatekeepers are not eligible third parties**;
**5(5)** a third party "shall not … **abuse gaps in the technical infrastructure of a data holder**";
**5(6)** no derived insights structured so as to undermine the third party's position. Article 5(2)–(13)
carry the consent/withdrawal mechanics, pre-contract transparency on compensation and liability
allocation, and anti-circumvention rules for contracts.

**Article 7** — scope relief, read in full: it contains only **7(1)** the exemption of **micro and small
enterprises** from Chapter II (with one-year transition rules for newly-qualified medium-sized
enterprises) and **7(2)** the statement that users' (and where applicable third parties') **rights are
not derogable**. **Correction of a plausible misreading**: the trade-secret and competition limits are
**not** in Article 7 — they are in Arts 4 and 5. A small aftermarket firm cannot be told "you're an SME,
the user's right doesn't apply".

**Article 44(1)** — why the Data Act did not replace the aftermarket route [mirrored OJ text]:

> "The specific obligations for the making available of data between businesses, between businesses and
> consumers, and on exceptional basis between businesses and public bodies, **in Union legal acts that
> entered into force on or before 11 January 2024**, and delegated or implementing acts pursuant thereto,
> **shall remain unaffected**."

44(2)(a)–(c) likewise preserve sectoral Union law on the technical aspects of access, on limits to data
holders' rights, and on matters beyond access and use. Consequence: **Regulation (EU) 2018/858 Article 6
repair-and-maintenance information remains its own regime**, and an OEM ends up with two independent
access obligations on overlapping signal sets, with different beneficiaries and different review paths.

### 3.3 EU — what the Commission says is *in* and *out* of scope (the decisive part)

The guidance's practical contribution is a three-way split of vehicle data [Bird & Bird analysis,
2025-11-12, reporting the guidance]:

| Category | Guidance examples | Chapter II status |
|---|---|---|
| **Raw** | wheel speed, tyre pressure, brake pressure, oxygen-sensor readings; door/hood/window lock state; data directly from manual commands (wiper, A/C); microphone sound waves | **in scope** |
| **Pre-processed** | oil/coolant/engine/battery-cell/catalyst/ambient temperatures; vehicle speed and acceleration; fluid and battery levels; trip summaries (time driven, average distance) | **in scope** |
| **Information inferred or derived** | **ADAS data — object detection and classification, risk assessment, emergency braking**; driver-analysis outputs (driving or eco scores); engine-control algorithm outputs; crash-severity analysis | **outside scope** |

"Vehicle data" is defined at **paragraph 19** of the guidance [Commission library page; Wiley,
2026-12-07, citing guidance ¶¶21–32 and ¶24]. The guidance's implementation posture is
**technology-neutral**: "the regulation maintains technological flexibility, allowing data holders
discretion in determining how to fulfil these obligations", with the concrete tests being — keep
**readily available** data accessible to users and authorised third parties on request; deliver **the
same quality as the data holder has**; remove unnecessary obstacles, costs and procedural friction; and
**do not require special equipment** to retrieve data, or supply the tool yourself if you do
[Bird & Bird, 2025-11-12].

For an SDV programme the strategic reading is blunt: **the perception/decision layer is legally
invisible; the CAN/Ethernet signal layer is not.** An OEM can therefore comply by exposing a
signal-level plane it already produces, while keeping the ADS internals — exactly the asset it fears
most — outside Chapter II. That is also why supplier-side bodies are pushing on enforcement rather than
scope: CLEPA issued a joint statement "urging the European Commission to uphold robust implementation",
responding to "calls from certain technology industry groups for **delayed enforcement and relaxed
interoperability definitions**" [Bird & Bird, 2025-11-12].

### 3.4 China — the obligation set, verbatim from 工信部联通装〔2025〕45号

Core rule, quoted as read:

> "企业实施OTA升级活动，应当按要求向**工业和信息化部、市场监管总局备案**，并确保实施OTA升级活动后的汽车
> 产品符合国家法律法规、技术标准及技术规范等相关要求。市场监管总局及时开展**备案评估与监督检查**，规范
> OTA升级应用方式，避免企业通过OTA升级**隐瞒车辆缺陷或规避责任**。"

*Translation:* an enterprise carrying out an OTA upgrade activity must **file with both MIIT and SAMR**
as required, and must ensure the vehicle product **after** the upgrade still complies with national
laws, technical standards and technical specifications; SAMR promptly conducts **assessment of the
filing and supervisory inspection**, regularises how OTA is applied, and prevents enterprises from
**using OTA to conceal vehicle defects or evade liability**.

The gating rule — this is the sentence that justifies that framing [point (七), as read]:

> "**不涉及产品主要技术参数变更**的OTA升级活动，企业在完成备案后，即可实施升级；**涉及产品主要技术参数
> 变更**的，企业应当在**取得产品变更许可**并完成备案后，方可实施升级。**涉及汽车自动驾驶功能**的OTA升级
> 活动，应当按照**准入管理有关规定，取得相应许可**。"

*Translation:* an OTA activity that does **not** change the product's **main technical parameters** may
be shipped **once the filing is complete**; one that **does** change them requires the enterprise to
**obtain a product-change permit (变更许可) and complete filing first**; and an OTA activity touching the
**automated-driving function** must obtain the **corresponding permission under the admission-management
rules**.

So Chinese OTA releases sort into three classes with three different lead times: file-and-go,
permit-then-go, and admission-permit-then-go. Everything else in the notice supports that triage:

- **New fields in the technical-parameter sheet** for **combined driving assistance** and **OTA
  information** (annex 2), folded into MIIT admission and **生产一致性 (production consistency)**
  management, and filed with SAMR — i.e. the update capability becomes part of the homologation record.
- **Self-declared test reports are permitted where no national standard exists** for an inspection
  item, with an undertaking that the report is truthful — a deliberate gap-filler for fast-moving ADAS.
- **Already-admitted products must file the supplementary information before 2025-06-01.**
- **Sandbox deep-test plans** (沙盒监管深度测试方案) submitted to SAMR.
- **Event and accident reporting** content prescribed in annex 3.
- **Voluntary certification** pushed into 数据安全 / 网络安全 / 功能安全 / 预期功能安全 (data security,
  cybersecurity, functional safety, SOTIF) — the Chinese analogue of asking for ISO 21434 / 26262 /
  ISO 21448 / 24089-style evidence, but through Chinese certification bodies.
- **Mandatory national standards to be folded into CCC "适时" (when appropriate)** — the pending lever.
- Non-declaration, non-filing, concealment of the true situation, or false materials are handled
  "依规处理" — sanctioned under existing rules.

## 4. Standards and conformance relationships

- **Data Act ↔ UNECE/automotive type approval**: the Data Act is *not* a type-approval regulation and
  Art 44(1) keeps pre-11-Jan-2024 sectoral law alive, so **Reg 2018/858 Art 6 RMI, Reg 2019/2144
  cyber/software-update requirements, and R155/R156 remain separate regimes**. There is no cross-reference
  from the Data Act to a vehicle standard, and no vehicle standard that satisfies it.
- **Data Act ↔ data models**: Chapter II demands a "structured, commonly used and machine-readable
  format" but **prescribes no signal model**. The practical candidates for describing accessible vehicle
  signals are **COVESA VSS** and **Eclipse S-CORE / Kuksa** data-model work [census SW-L12-018
  `standards`]. Interoperability obligations sit in Chapter VIII (Arts 33–36) plus Annex 8 essential
  requirements for data-processing services — the same chapter family that also governs **smart
  contracts**.
- **Data Act ↔ cloud contracts**: Chapter VI (Arts 23–31) is the anti-lock-in machinery — switching
  support, egress/charges constraints, functional-equivalence obligations. This is the clause set that
  reaches a **vehicle telemetry back-end contract**, and it is the part most SDV programmes never read.
- **China ↔ UNECE**: GB 44496-2024 is a **functional analogue of UN R156, not a transposition**; GB
  44495-2024 likewise for R155; GB 44497-2024 for the R157 DSSAD provisions [census SW-L12-057/058/059].
  The consequence is stated in the census and is the operative commercial fact: "requires China-specific
  CSMS evidence and testing at designated Chinese inspection bodies, so **a UNECE R155 CSMS alone is not
  accepted as-is**", and GB 44496 "pairs the R156-style SUMS process obligation with a China-specific
  test regime, **duplicating evidence work for global platforms**".
- **Where the two regimes genuinely touch**: the Data Act's Art 4(2) security carve-out refers to
  "security requirements … **as laid down by Union or national law**" — which for a vehicle means
  R155/R156 as applied through Reg 2019/2144. That is the only seam where an EU security approval
  strengthens a data-access position.

## 5. Conformity-assessment mechanism

**EU: there is none, and that is the finding.** No certificate, no assessor, no audit, no technical
service, no ex-post approval. Compliance is **self-executing and enforced from the outside**, through:
the **user's right to complain to a competent authority (Art 37)**, the powers of the **Chapter IX
competent authorities** (Arts 37–42, including penalties set by Member States, plus the European Data
Innovation Board as the coordination forum), and, for the B2B chapter, through **contract-law exposure**
— an unfair term in a data-sharing or cloud contract is simply not applied. **No "Data Act conformity
claim" is even possible as an artefact**, which is why §8 finds none.

What substitutes for a certificate in a diligence review is **architecture evidence**: a per-variant
signal catalogue with trade-secret annotation, a documented request→authorise→deliver path, an
"equal-quality" statement per signal, a security-requirement trace for every Art 4(2) restriction,
retention/erase documentation, and the pre-contract disclosure text (Art 3(2)–(3)). An OEM that cannot
produce those five artefacts has no way to demonstrate anything when a complaint lands.

**China: the assessment is a licence gate, and it is witnessed.**
`certification` = mandatory for China type approval (the **公告** catalogue), tested at **designated
inspection bodies** (CATARC-class), with **production consistency** audits tying series builds to the
approved configuration; plus **SAMR filing assessment and supervisory inspection** on each OTA, a
**product-change permit** where main technical parameters move, and **recall** as the enforcement backstop
[census SW-L12-057/058, high]. The census's own risk reading of GB 44495 is the sharpest single sentence
available on the Chinese mechanism: "it **converts cybersecurity from a paper process into a witnessed
type test on the exact configuration submitted**".

So the two regimes differ not in strictness but in **where the checkpoint sits**: EU = continuous,
third-party-triggered, no artefact; China = discrete, state-triggered, licence-or-nothing, before the
bit goes out.

## 6. Scope and applicability reach

- **EU**: every **connected product placed on the EU market**, irrespective of where the manufacturer is
  established, plus related services; the Art 3(1) design duty attaches only to products placed
  **after 12 September 2026**, while Arts 4–5 duties flow from the general application date of
  **12 September 2025**. Chapter II obligations do not bind micro/small enterprises (Art 7(1)), but user
  rights survive (Art 7(2)). A motor vehicle plainly qualifies as a connected product — the Commission
  wrote sector guidance for it — but the *scope of the data* is what actually bounds the work, and that
  bound is the raw/pre-processed vs derived line in §3.3, not the product definition.
- **Territorial tail**: Art 32 addresses unlawful **third-country governmental access** to data made
  available in the EU; Chapter V (Arts 14–22) lets public bodies demand data on exceptional grounds. Both
  matter to a Chinese-owned or China-hosted platform serving EU vehicles.
- **China**: every product inside the **公告** catalogue with software-update capability — "OTA and
  offline update", per census SW-L12-058 `apis` — so the rule is not OTA-only. No SME relief comparable
  to Art 7(1) was found; the relief that does exist is the **self-inspection-report allowance where no
  national standard covers the test item**. Cross-border data flows sit outside 45号, under CAC rules
  (census SW-L07-040), which is "the reason China-market vehicles keep telemetry on domestic clouds".

## 7. Access to the text and cost

| Text | Authenticity route used | Status in the study cut-off |
|---|---|---|
| Data Act (Reg 2023/2854) | EUR-Lex `/eli/reg/2023/2854` | **blocked** — CELEX endpoint 202/empty, op.europa.eu 403, ELI page needs JS. Free to read in a browser; the OJ PDF is free. |
| Data Act article text | `data-act-law.eu/article/3/`, `/4/`, `/5/` (publisher: intersoft consulting services AG); `springlex.eu` for Art 50 and Art 44 | **readable mirrors of the OJ text**; springlex gates some paragraphs behind a free account (`isAccessibleForFree: false`) and truncated Art 3 at 3(1)–(3) — hence Art 3 quoted from data-act-law.eu. Both are documentation mirrors, **labelled as such wherever quoted**. |
| Commission vehicle-data guidance | Commission library page `digital-strategy.ec.europa.eu/en/library/guidance-vehicle-data-accompanying-data-act`; PDF via `ec.europa.eu/newsroom/dae/redirection/document/119325` | library page read in full (dates, scope, Ch. II focus, ¶19); **PDF returns raw bytes and could not be parsed**; substance of the data-category split taken from Bird & Bird, 2025-11-12. |
| MIIT/SAMR notice 45号 | `ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html` (state portal; 来源 工业和信息化部网站) | **full Chinese body text read**; annex PDFs not parsed. The `miit.gov.cn` original was not reached directly. |
| GB 44495/44496/44497-2024 | `openstd.samr.gov.cn` full-text viewing portal | viewable but not downloadable; per census `license`: "closed (full text publicly viewable on openstd)". English titles in the census are the study's own translation. |

Both sides are **legally free and mechanically hostile** — which is the practical finding for anyone
automating regulatory watch here.

## 8. Adoption evidence

- **EU**: nothing to adopt, nothing to certify. Adoption evidence = the existence of **sector guidance on
  the application day** (12 September 2025) plus enforcement politics. **No OEM has published a "Data Act
  conformity" claim, and none can** — there is no conformity notion in the instrument. Explicitly stated
  for this instrument: **assessor = none, certificate = none, reference = none public, and none is expected to
  exist.**
- **China**: **no public list of OTA filings and no public list of GB 44496 certificate holders was found
  in the study cut-off** [census SW-L12-058 `adoption`: "no public list of certificate holders"; and no
  per-filing registry surfaced]. The public enforcement artefacts are the **MIIT admission batch lists**
  (《道路机动车辆生产企业及产品》公告 batches) and **SAMR recall notices**, which is where an OTA used as a
  remedy becomes visible. So the Chinese side is *harder* to audit from outside than the EU side, even
  though it is the one with licences.
- **Market-intelligence read**: the EU obligation is already re-shaping who can compete — suppliers and
  SME fleets are its intended beneficiaries (CLEPA statement, 2025-11-12 reporting), and the fight is now
  about **enforcement vigour and the definition of interoperability**, not about the text. Chinese
  obligations instead reshape **release cadence economics**: a brand advertising weekly OTA (census
  SW-L07-040 names the CATL/BYD/NIO-class cadence and Chinese OTA specialists such as Carota) is
  advertising a weekly filing workload, and a permit-backed release whenever parameters move.

## 9. What binds an OEM architecture (EU access duties vs Chinese event control)

**EU — a data plane plus a consent plane, and a catalogue.** Concretely, from §3:
1. A **per-variant machine-readable signal inventory with metadata sufficient to interpret and use the
   data**, including trade-secret flags (Art 3(1) + 4(6) "including in the relevant metadata") — that is a
   schema and tooling problem, not a legal one.
2. A **by-default, free, self-service export path**, ideally direct-from-vehicle, needing no special
   equipment (Art 3(1), Art 4(1), guidance on special equipment).
3. A **real-time or continuous feed capability** where data are generated continuously (Art 4(1)
   "continuously and in real-time"; Art 3(2)(b) disclosure of whether they are) — which forces raw
   signals out of the vehicle rather than only downsampled aggregates into the OEM's cloud.
4. A **third-party delivery path with consent, withdrawal, identity and scope verification, and bounded
   log retention** (Arts 5(1)–(2), 4(5)), and a **contract stack** that binds recipients to Art 4(10),
   4(13)–(14), 5(5)–(6) limits.
5. A **documented security-requirement basis** for every restriction (Art 4(2)) plus an Art 37 notification
   workflow — i.e. homologation-grade traceability reused for a data-legal purpose.
6. **Retention/erase capability and disclosure of where data live** (Art 3(2)(c)) — touches cloud
   architecture, and Chapter VI then constrains that cloud contract.
7. **The deadline that is actually a freeze**: because Art 3(1) attaches to products **placed on the
   market after 12 September 2026**, an SOP in 2027 whose architecture was locked in 2025/26 either has
   the export path on the design list or becomes a permanent liability on the installed base. The
   derived-data exclusion (§3.3) is the only scope relief of real value, and it does not help a signal that
   the E/E architecture does not publish.

**China — a release pipeline welded to the homologation file.** Concretely, from 45号:
1. A **classification step at release-planning time**: does this update touch **main technical
   parameters**? If yes, the release is blocked until **变更许可** issues; if it touches the
   **automated-driving function**, admission permission is needed. That decision must be made by people
   who can read the 公告 technical-parameter sheet, not by a release manager.
2. **Dual filing (MIIT + SAMR) with a single consistent payload**, and evidence that the post-update
   product still meets laws/standards/specifications — i.e. **the compliance claim travels with the
   package**, not with the vehicle.
3. **ADAS + OTA fields inside the technical-parameter sheet**, managed under admission **and production
   consistency** — which makes the update system *auditable at the factory*, not only on paper.
4. **Incident and event reporting** in the annex-3 format, plus **sandbox deep-test submissions**.
5. **A China-resident data path** (from the CAC export side, census SW-L07-040) and **Chinese-body test
   evidence** for GB 44495/44496 — neither reusable from the EU package.
6. **An anti-shortcut control**: no OTA that narrows, hides or works around a defect, because SAMR
   explicitly polices filings to prevent 隐瞒车辆缺陷或规避责任.

**The combined engineering cost for one global platform**: two catalogues (EU: signal-level access;
CN: parameter-change classification), two consent surfaces (EU: user authorises a third party; CN: user
consent per the update flow, which secondary analysis reads as stricter than R156 on user consent —
"GB 44496 mandates user consent for over-the-air (OTA) updates, stricter handling", dissec.to,
2025-03-17), and two immutable evidence trails — one that answers a complaint, one that answers a licence
application. Neither is substitutable for the other. **The realistic market-intelligence conclusion:
this is a two-team tax on the update platform, not a two-region configuration of one platform.**

## 10. Integration risk and known failure modes

**EU failure modes**
- **Running it as a GDPR project.** Chapter II is product law owned by E/E, cloud and product-management;
  an art-30 record of processing does not produce a signal catalogue or a real-time export path.
- **Assuming a certificate-shaped check will tell you you're wrong.** There is none; the first external
  signal is a complaint to an Art 37 authority or a competitor's refusal-to-serve case.
- **Downsampling in the back-end and then promising "same quality".** Art 4(1) ties the deliverable to
  what the holder itself has, so an OEM that discards raw signals in the gateway creates an unfixable gap.
- **Hybrid fleet.** Products placed before 2026-09-12 have **no design duty but full access duties** —
  the "readily available data" obligation bites on architecture that never intended to serve it. This is
  the single most under-priced risk in the comparison.
- **App-store/dark-pattern assumptions.** Art 4(4) reaches UX flows that currently bury "export my data".
- **Long-dated contracts.** Chapter IV sweeps in contracts of **indefinite duration** or expiring **≥10
  years from 11 Jan 2024** from **12 September 2027** — a 2020-vintage cloud or data-platform master
  agreement is squarely in scope even though it predates the regulation.
- **Over-claiming trade secrets.** 4(6)–(9) require prior identification in metadata; a bolt-on refusal is
  weak, and refusals require authority notification under 4(2).

**China failure modes**
- **Shipping a parameter-changing update before the permit.** That is not a paperwork slip; it is an
  unlicensed change to an admitted product, exposing the 公告 status.
- **OTA as defect concealment** — the explicitly named target of SAMR's filing assessment.
- **Config drift against a witnessed type test** (census: GB 44495 is tested "on the exact configuration
  submitted"), which penalises the global-platform habit of regional feature flags.
- **Stale date assumptions.** The GB 44495/44496 enforcement date moved from 2026-01-01 to **2026-07-01**
  by a June 2026 notice, while GB 44497 did **not** move; programmes built on either assumption need
  re-checking.
- **Self-inspection reports are a commitment, not a shield** — truthfulness undertakings shift liability to
  the OEM.
- **Filing throughput**: weekly-OTA brands need a repeatable, evidence-generating release process, which
  is the opposite of the R156-style annual audit rhythm.

**Cross-regime failure mode**: assuming one SUMS artefact satisfies both. Census lock-in field is
explicit for GB 44496 ("duplicating evidence work for global platforms") and for GB 44495 ("a UNECE R155
CSMS alone is not accepted as-is").

## 11. Alternatives and the actual trade

- **EU — the pre-existing route**: Reg 2018/858 Art 6 RMI access for repair and maintenance, untouched by
  Art 44(1). Third parties can use either channel; the OEM's practical choice is whether to **converge**
  them into one authenticated vehicle-data API (expensive, commoditising, but ends duplicate
  maintenance) or **operate them separately** (cheap per-line, permanently double-annotated, and hard to
  defend as "no unnecessary obstacles" under Art 4).
- **EU — the control trade**: honest open plane vs maximal use of the two lawful narrowings (derived-data
  exclusion + Art 4(2) security). Both are legal; they differ in enforcement exposure and in what they do
  to the aftermarket/insurance relationship. Chapter III's Arts 8–12 compensation and liability-allocation
  machinery gives a middle path — charge and contract rather than refuse — but the **model contractual
  terms were not final** when the guidance landed, so that path is being built without the Commission's
  templates [Bird & Bird, 2025-11-12].
- **EU — cloud**: accept single-provider coupling and manage Chapter VI exposure contractually, or build
  portability in from 2026. Chapter VI is where lock-in gets priced.
- **China — no alternative route exists.** The only discretionary choice is **where the release design
  sits relative to "main technical parameters"**: keep OTA within non-parameter-affecting scope (UI,
  calibration that does not move declared values, bug fixes) and batch parameter-affecting change into
  scheduled, permit-backed releases with a known lead time. Programmes that skip that partition get their
  cadence set by licensing throughput, which is precisely the census observation about China's OTA
  stack being "a separate ecosystem" (census SW-L07-040 `portability`).
- **Reframing for the register**: this pair is not "light-touch vs heavy-touch". It is **an access right with
  no gate** versus **a gate with no access right**, and the interesting engineering consequence is
  asymmetric — the EU forces *capabilities into the product*, China forces *process into the organisation*.

## 12. Open questions, what is not yet in force, and census conflicts

**Not yet in force / not yet complete (as of 2026-12-26)**
- **Art 3(1) design-by-default** applies only to products placed on the market **after 12 September
  2026**; for a 2027–2028 SDV SOP it is a live future obligation, not a present one.
- **Chapter III** applies only where the underlying obligation to make data available arises under Union
  or national law **entering into force after 12 September 2025** — so much of the vehicle sector's public
  data-sharing duty sits outside it.
- **Chapter IV** reaches contracts concluded on/before 12 September 2025 only **from 12 September 2027**,
  and only those of indefinite duration or expiring ≥10 years after 11 January 2024.
- **Commission model contractual terms (Art 41) and cloud SCCs were not final** as of 2025-11-12; no
  evidence of completion found in the study cut-off — **re-check before treating as absent**.
- **No delegated/implementing act fixes a vehicle data format**; the model layer (COVESA VSS / Eclipse
  S-CORE) remains de facto, not legal.
- **China: CCC incorporation of the mandatory ICV GB standards is still "适时"** (when appropriate) per
  45号 — announced direction, not in force. The **annex 1 管理与技术指南** technical detail was not read
  here and may add substantive filing content; GB 44497's own enforcement timetable needs confirming
  against the 2026 amendment list.
- **Not in either regime**: no instrument here governs the ADS safety case itself (that is R185/GTR 26,
  D45 — and note R185's in-service-monitoring duty is a *reporting* obligation to an authority, whereas
  the Data Act is an *access* obligation to a private requester; do not conflate them).

**Conflicts and gaps against the census records**
1. **SW-L12-018 `version`** is substantively correct but incomplete in a way that matters: the
   12 September 2026 trigger is specifically **Article 3(1)**, per **Article 50(3)**; general application
   is 12 September 2025 (**Art 50(2)**), and Art 50(4)–(6) add the Chapter III/IV dates. The census does
   not name **Article 50** as the application article — and it is Art 50, **not Art 46**. Recommend adding
   the full five-date ladder.
2. **SW-L12-018 `adoption`** says "the exact document title and date [of the Commission guidance] were not
   captured the study cut-off". Captured here: **《Guidance on vehicle data, accompanying Regulation (EU)
   2023/2854 (Data Act)》**, **published 12 September 2025**, OJ reference **C/2025/5026** / CELEX
   **52025XC05026** (OJ date cited as 15 September 2025 by Wiley, 2026-12-07); **non-binding**, addressed
   to OEMs/suppliers/aftermarket/insurance, scoped to **Chapter II only**, "vehicle data" defined at
   **paragraph 19**, and expressly not extrapolable to other sectors or the public sector.
3. **SW-L12-018 `standards` / `certification`** omit the single most consequential legal fact for
   automotive: **Article 44(1)** preserves pre-11-Jan-2024 sectoral acts, so **Reg 2018/858 Art 6 RMI
   remains a parallel, un-replaced access regime**, and **Chapter VI (cloud switching)** applies to the
   telemetry back-end. Both belong in the row.
4. **SW-L07-040 `version` / `notes`** say the AD-OTA approval requirement was "announced **2025-02-28**"
   and "Exact document numbers for the MIIT rules … **were not verified** the study cut-off". Verified here:
   **工信部联通装〔2025〕45号**, signed **2025-02-25**, public copy **2025-03-03**, effective on issuance;
   **2025-02-28 is Reuters' reporting date, not the instrument date.** The census also under-scopes the
   rule: filing is required for **every OTA activity**, not only AD-related ones, with AD-function updates
   as one of three classes.
5. **SW-L07-040 `version`** mentions a "mandatory national standard for intelligent connected vehicle
   safety released **2025-07-01**" — **not reconciled in the study cut-off.** The update-relevant mandatory GB
   set is GB 44495/44496/44497-2024 (all published **2024-08-23**, implementation **2026-01-01**, with the
   2026-07-01 type-approval shift for 44495/44496 only). Needs reconciliation; do not cite the
   2025-07-01 standard number.
6. **Framing correction to the `notes`** ("China regulates the update event, the EU regulates access"):
   keep it as a **centre-of-gravity statement**, not a dichotomy — see the opening of §1. Suggest the row
   add that GB 44495 carries vehicle-level **data security** requirements (access-adjacent) and that the
   EU separately regulates updates through R156/Reg 2019/2144.
7. **SW-L12-018 `confidence: medium`** can be raised on the obligation text (article-level verbatim
   obtained) but the row's `homepage` EUR-Lex URL remains machine-unreachable — worth recording that the
   **authentic-text endpoint fails automation**, since every downstream automation will hit it.

**Open questions for a later re-check**
- Does any Member State designate more than one competent authority for Chapter II, and has any Art 37
  complaint against an automotive data holder been made public (24+ months after application)?
- What exactly does the 45号 annex 1 指南 require in the filing payload — it converts the notice's
  principles into the form an OTA team must fill in.
- Has the "no corresponding national standard → self-inspection report" allowance been used for L3
  functions, and were those reports ever made public in an admission batch?
- Does R185's DSSAD/in-service-monitoring data stream create a *new* Data Act data set for products
  placed after 2026-09-12 — i.e. do ADS logs become "product data" that a user may demand, or are they
  derived/safety-regulatory data outside Chapter II? **Unresolved and material.**
- Is there any EU enforcement precedent yet distinguishing "readily available" from "must be newly
  engineered", because that boundary determines whether pre-2026 vehicles need hardware work.

## Sources

Primary / instrument text (verbatim quotes taken from these):
1. `https://www.data-act-law.eu/article/3/`, `/article/4/`, `/article/5/` — documentation mirror of
   Regulation (EU) 2023/2854 OJ text (publisher: intersoft consulting services AG); page dateModified
   2025-06-27 (Art 4) and 2025-07-29 (Art 5). **Read in full in the study cut-off.**
2. `https://springlex.eu/en/packages/data-act/data-act-regulation/article-50/` — mirrored OJ text of
   Art 50 (application dates) and Art 44 (sectoral preservation); OJ line "OJ L, 2023/2854, 22.12.2023".
   Note: partial paragraph gating for free accounts.
3. `https://ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html` — **full Chinese text of 工业和信息化部
   市场监管总局 notice 工信部联通装〔2025〕45号**, signed 2025-02-25, published 2025-03-03, source line
   工业和信息化部网站. Annex PDFs at `./P020250303549457347435.pdf` (管理与技术指南),
   `./P020250303549457480339.pdf` (新增技术参数), `./P020250303549457707468.pdf` (事件事故报告内容) —
   **listed, not parsed**.
4. `https://digital-strategy.ec.europa.eu/en/library/guidance-vehicle-data-accompanying-data-act` —
   Commission: "Publication 12 September 2025"; Chapter II scope; automotive-only scope statement;
   "vehicle data as defined in paragraph 19 of this guidance". Download link
   `https://ec.europa.eu/newsroom/dae/redirection/document/119325` returned undecodable PDF bytes.
5. `https://eur-lex.europa.eu/eli/reg/2023/2854` — canonical reference; **HTTP 202 with empty body /
   403 / JS-gated in the study cut-off** (see §7).

Secondary, dated:
6. Bird & Bird (Lennart Schüßler), "Navigating the Data Act: EU Commission guidance for the automotive
   sector", **2025-11-12** — guidance title and 12 September 2025 date; raw / pre-processed /
   inferred-or-derived split with ADAS and driver-scores **outside scope**; the four implementation
   requirements; MCT/SCC not yet final; CLEPA joint statement on delayed enforcement and relaxed
   interoperability definitions.
7. Wiley analysis, **2026-12-07** — cites the guidance as "(15 September 2025), paragraphs 21–32" and
   "paragraph 24"; OJ dating corroboration.
8. dissec.to, **2025-03-17** — "While both require a Software Update Management System (SUMS), GB 44496
   mandates user consent for over-the-air (OTA) updates, stricter handling…".
9. cms.law, **2025-03-17**; Digital Policy Alert event **27750**, **2025-02-28**;
   Reuters, **2025-02-28** — reporting dates for the Chinese notice (used only for the date discrepancy
   in §12/4).
10. Eversheds Sutherland, **2025-10-15**; Garrigues, **2025-11-14**; streamlex, "Data Act vehicle data
    guidance explained"; optivologistics, **2026-09-08**; dataguidance, **2026-01-01** — consulted for
    cross-checks on the guidance's existence and posture.
11. UNECE document `WP.29-197-16e.pdf`, **2025-11-03** — "In September 2025, the European Commission
    published a dedicated Guidance on Vehicle Data to clarify how the Data Act applies to…".

Census rows read (read-only from the registers):
12. The L12 register rows **SW-L12-018, SW-L12-057, SW-L12-058, SW-L12-059**
    and the L07 row **SW-L07-040**, all `as_of 2026-12-26` — GB numbers/dates, the
    **装备中心〔2026〕347号** notice of **2026-06-22** moving GB 44495/44496 type-approval compliance to
    **2026-07-01**, GB 44497 excluded from the deferral, R155/R156 non-portability statements, and the
    COVESA VSS / Eclipse S-CORE candidate data models.
13. Companion dossier **D45** (`dossiers/D45-un-r185-gtr26.md`) for the R185/GTR 26 evidence bundle this
    comparison is set against.

## Machine-readable summary
```yaml
id: D47
record: SW-L12-018
artifact: Regulation (EU) 2023/2854 (Data Act) vs GB 44495/44496-2024 + MIIT OTA filing regime
owner: European Union (OJ L, 2023-12-22) / PRC SAMR-SAC and MIIT
buildable: conditional
evidence_grade: B
cert_refs_found: ["none public — and none expected: the Data Act has no conformity-assessment mechanism (Art 37-42 complaint/penalty model); no public list of GB 44496 certificate holders or MIIT OTA filings (checked 2026-12-26)"]
licence_model: public law text (EUR-Lex blocked to automation; read via data-act-law.eu + springlex.eu mirrors); PRC notice text free on ncsti.gov.cn state portal; GB standards view-only on openstd.samr.gov.cn
adoption_grade: in-production
lock_in: high
open_questions:
  - "Article 3(1) design duty binds only products placed on the market after 2026-09-12 (Art 50(3)) - has any 2027-SOP architecture frozen without a by-default signal export path?"
  - "Pre-2026 vehicles carry Arts 4/5 access duties with no Art 3(1) design duty - what is the 'readily available' boundary, and is there any enforcement ruling on it?"
  - "Commission model contractual terms (Art 41) and cloud SCCs were unfinalised as of 2025-11-12 - status not re-checked at 2026-12-26"
  - "Do R185 DSSAD / in-service-monitoring logs count as Data Act 'product data' or as excluded derived data?"
  - "Annex 1 管理与技术指南 of MIIT notice 45号 not parsed - it defines the actual OTA filing payload"
  - "CCC incorporation of mandatory ICV GB standards still announced as 适时 (when appropriate), not in force"
  - "Census SW-L07-040 'mandatory national standard ... released 2025-07-01' unreconciled with the GB 44495/44496/44497-2024 set"
  - "No public MIIT OTA-filing register found - is any per-release filing data disclosed anywhere, or is Chinese compliance only auditable by insiders?"
```
