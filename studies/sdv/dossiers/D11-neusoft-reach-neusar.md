# NeuSAR platform family (aCore / cCore / NeuSAR OS / Service Framework) — Neusoft Reach Automotive Technology (Shanghai)

**Layer** L05 / L02 · **Census records** SW-L05-033 (primary), merged: SW-L02-031, entities L05-008, L02-023 · **As of** 2026-12-26 · **Confidence** high on certification events and release status (vendor pages + dated trade press, Chinese primary); low on licence terms outside China (nothing public to read)

**Dossier question:** which certification claims have an assessor and a reference; which Chinese OEM programmes
are in production versus announced; licence and source-access terms outside China; how NeuSAR positions against
HiRain (see D08 — cross-reference, do not duplicate) and iSOFT (see D09).

---

## 1. What it actually is

**The company.** Legal entity: 东软睿驰汽车技术（上海）有限公司 — "Neusoft Reach Automotive Technology
(Shanghai) Co., Ltd." Registration, from Chinese corporate-registry data surfaced via Tianyancha
(read 2026-12-26): **established 2015-10-23**, Shanghai, registered capital **RMB 1,594,332,579**
(≈¥1.59 bn), legal representative **王勇峰 (Wang Yongfeng)** — who appears in the vendor's own news
as 董事长兼CEO at the 2026-09 brand relaunch — company type **有限责任公司（外商投资、非独资）**
("limited liability company, foreign-invested, non-wholly-owned"), consistent with the
Toyota-affiliated/strategic-investor capital the census notes. Neusoft Corporation (SZ:600718)
backing is the origin of the name. Since 2026-09 the product/brand identity is simply **"睿驰 /
Reach"** ("睿驰董事长兼CEO王勇峰发布睿驰全新品牌标识", reachauto.com news list, 2026-09) — a
contract-naming hazard, because the legal entity did not change.

Site layout (English "About Us / Company Layout", fetched 2026-12-26): headquarters and R&D plus
business centres in **11 Chinese cities** (Beijing, Shanghai, Chongqing, Wuhan, Nanjing, Hangzhou,
Guangzhou, Shenzhen, Hefei, Changchun, Baoding) and **Japan only** (Tokyo, Utsunomiya). Company
addresses listed: Shanghai (Jiading District), Shenyang, Dalian, Wuhan, Guangzhou, Chongqing,
Shenzhen. Site languages: 简体中文 / English / 日本語.

**The product.** NeuSAR is a full AUTOSAR Classic + Adaptive + middleware stack sold as one
platform, currently packaged as **NeuSAR Vehicle OS 6.0** (launched 2026-12-18 at the AUTOSAR China
Center Q4 user-group meeting in Shanghai):

| Component | What it is |
|---|---|
| **NeuSAR cCore** | AUTOSAR Classic Platform BSW + AUTOSAR OS; multi-core deployment (34 multicore modules across communication, storage, diagnostics, security, system-management clusters); extension modules the vendor names **Dds, Tpsp, FvM, NeuLink** |
| **NeuSAR aCore** | AUTOSAR Adaptive Platform implementation (ara:: APIs) for central computing / ADAS / cross-domain HPC |
| **NeuSAR SF** (Service Framework) | vendor SOA layer above ara::, plus VUCM (vehicle-level update & configuration management), SOVD-style service-oriented diagnostics, cross-domain service communication |
| **NeuSAR Creator / DevKit** | one-stop toolchain: design → configuration → code implementation → flashing; AI-assisted "智能FAE / 智能配置 / 智能编码" |
| **AIOS, Cloud OS** | the other two legs of "NeuSAR OS" (Vehicle OS / AIOS / Cloud OS) |
| **X-Cube / X-Box / X-Center, BMS, EVCC** | hardware domain controllers and EV powertrain products built on the stack |

**The rights fact that makes this company possible:** "In 2017, Reach joined AUTOSAR as a **Premium
Member**" — vendor's own English Vehicle OS page, fetched 2026-12-26. Against the D09 §7 entitlement
matrix, Premium is one of the tiers that carries both specification exploitation rights and working
group cooperation. So NeuSAR is a **licensed, paying AUTOSAR partner shipping executable software**,
whereas the same standard's own code release (CAPI) is distributed to non-members under an
information-only disclaimer with the copyright held by a different Chinese vendor (D09 §7). The two
are the opposite route to the same platform, and the comparison is the study's cleanest control
experiment.

## 2. Version and release reality

Reconstructed from vendor pages and dated trade press (all fetched 2026-12-26):

| Date | Event | Source status |
|---|---|---|
| 2015-10-23 | Entity registered in Shanghai | corporate registry (secondary) |
| 2017 | Joins AUTOSAR as **Premium Member** | vendor statement (EN page) |
| 2018 | First NeuSAR basic-software release; claimed first domestic "AP + CP + middleware" full-stack platform in mass production | vendor statement (neusar.com) |
| 2018-04-13 | ISO 26262 **functional safety management** (process) certification | Neusoft Group news |
| **2020-03-26** | **SGS issues ISO 26262:2018 certificate to NeuSAR, "ASIL D" level — first in China in the AUTOSAR field and the first such AUTOSAR certificate issued by SGS's Global Functional Safety Technology Center in China** | vendor news (published 2021-04-11) |
| 2020-11-30 | NeuSAR 3.0: ASIL-D capability, information-security features, high-performance SOA protocol stack | interview (Tencent Cloud news) |
| 2022-05 | NeuSAR DS rapid-development prototype adapted to NXP S32G | trade press 2022-08-26 |
| 2022-07 | **aCore upgraded to AUTOSAR Adaptive R21-11**, claimed world-first to that revision | vendor news |
| 2022-12 | NeuSAR 4.0 (SOA cross-domain infrastructure, SF, DevKit); **SGS ISO/SAE 21434:2021 cybersecurity process certificate — first company in China certified by SGS** | vendor news 2022-12-20 |
| 2024 | "Next-generation NeuSAR OS" launched; **Renesas strategic partnership 2024-04-25** (R-Car) | vendor EN page; Renesas press release |
| 2026-12-01 | **QNX / BlackBerry partnership: NeuSAR OS + QNX OS for Safety "integrated and jointly validated"**, aimed at international OEM global-platform projects | vendor news |
| **2026-12-18** | **NeuSAR Vehicle OS 6.0: both cCore and aCore upgraded to AUTOSAR R25-11** | trade press (jgvogel) + vendor news |

**The census's central premise is now stale.** SW-L05-033 describes "aCore 4.0 implements AUTOSAR
Adaptive R21-11" and calls "release lag versus AUTOSAR R25-11 … the concrete gap". As of
2026-12-18 both halves of the stack are on **R25-11**, i.e. **one release behind the current R26-11**
(pass 1) — the same lag as AUTOSAR's own CAPI code, which is baselined on R20-11 (D09 §2).

**Internal inconsistency worth flagging in an audit:** the vendor's own pages disagree about the
current baseline on the same day. `reachauto.com/neusar/acore/` still says "NeuSAR aCore 4.0提供符合
功能安全的AUTOSAR Adaptive **R21-11**标准平台"; the English Vehicle OS page says cCore "Based on
AUTOSAR **R21-11**" and aCore "implements the AUTOSAR Adaptive Platform **R21-11**"; the Chinese
Vehicle OS page says aCore is built "在AUTOSAR **R25-11**标准基础上". Marketing copy lags the
engineering release by a full generation — a real traceability problem for a supplier quality audit.

**Escalating self-reported breadth** (no per-item list published at any stage): "近10家国内外芯片厂商，
超过30款主流芯片" (aCore page, 2022-era) → "已适配100余款国内外主流车规级芯片" (Gasgoo interview,
2026-09-17) → "已适配130多款国内外主流芯片，在110多款车型实现量产应用，在数千万辆级量产项目中得到充分
验证" (Vehicle OS 6.0 launch, 2026-12-18). All vendor-sourced; `single-source:` for the 110-model and
tens-of-millions figures.

## 3. Interfaces a developer touches

- **aCore:** the AUTOSAR `ara::` API set (census SW-L05-033 lists ara::com with **SOME/IP and DDS
  options**, ara::exec, ara::ucm, ara::phm, ara::diag, ara::log — treat the enumeration as
  census-sourced, since the vendor publishes no API matrix). New in the 6.0 release: **Python
  bindings** on top of the Adaptive Platform's native C++ bindings, so AI algorithms can reach the
  vehicle stack from Python (2026-12-18 launch report).
- **cCore:** standard AUTOSAR CP BSW APIs + AUTOSAR OS/OSEK; multicore RTE; the vendor-named
  extension modules **Dds, Tpsp, FvM, NeuLink** (their exact mapping to AUTOSAR CP modules is **not
  determinable from public material** — a module list or the cCore manual would be needed).
- **NeuSAR SF:** vendor-specific service-oriented layer above ara::, plus VUCM, SOVD-style
  diagnostics and cross-domain service communication — this is where the non-standard surface lives.
- **Toolchain:** NeuSAR Creator / DevKit covering design → implementation → flashing; claimed
  AI-assisted gains of **+70 % configuration efficiency and +45 % code/document generation**
  (2026-12-18). Third-party ecosystem confirmed by artefacts rather than claims: an Infineon tool
  store entry `com.ifx.tb.tool.aurixdrivecoreforneusar` ("AURIX driveCORE for NeuSAR", linked from
  the vendor's own page), the **HighTec** compiler partnership (Infineon TC4x combination completed
  first, per vendor news) and an **IAR** strategic partnership (2026 news item).
- **Adjacent hardware:** X-Cube / X-Box / X-Center domain controllers; X-Box 5.0 L2+ urban NOA
  domain controller on Horizon Journey 6E was described as the first mass-produced "大模型智驾应用套件"
  product (2024-12-11 launch report).

## 4. Standards and conformance

- **AUTOSAR:** Premium Member since 2017; implements CP + AP; the vendor claims inclusion of NeuSAR
  in **AUTOSAR's 20th-anniversary success-case booklet** (neusar.com news headline; the booklet
  itself was not retrievable at the study cut-off). Host-level involvement is visible: the Vehicle OS 6.0
  launch was staged at the **AUTOSAR China Center** Q4 user-group meeting (2026-12-18).
- **Chinese ecosystem:** AUTOSEMO standard/technology workshop host (2026-09), co-editor of
  《中国汽车基础软件发展研究/白皮书》 (2026-11-05 news item), Liaoning/China Association of
  Automobile Manufacturers software sub-committee activity (2026-09-08), RISC-V automotive
  basic-software work (cCore selected as an annual RISC-V automotive BSW representative product,
  2026-12-11, in the context of MIIT/NDRC document 工信部联规[2026]216号).
- **Conformance testing:** **no AUTOSAR conformance test result is published** for aCore or cCore.
  This matches pass 1's finding of zero published conformance certificates across the named Adaptive
  implementations. Separate the three words: NeuSAR **claims conformity** (self-declared, credible
  given Premium membership), is **certified against ISO 26262/21434** by a named third party (§5),
  and is **not** independently conformance-tested in any public artefact.

## 5. Certification and safety posture (headline finding)

**The assessor is named and the events are dated — the census is wrong that no third-party
evidence exists. But the certificate numbers are not published, and the ASIL level is split by
product.**

1. **ISO 26262:2018 product certification — ASIL D — assessor SGS, 2020-03-26.** Vendor news
   (neusar.com, published 2021-04-11): "2020年3月26日，东软睿驰NeuSAR团队…达到了产品级认证要求，成为了
   国内**首个**获得ISO26262:2018认证，并达到'**ASIL D**'级别的同类产品。这也是**SGS全球功能安全技术中心**
   在国内AUTOSAR领域颁发的**首张**ISO 26262:2018证书。SGS中国汽车功能安全中心主任李明勋先生、东软睿驰
   NeuSAR业务线副总监关旭先生等参加了颁证仪式。" → assessor **SGS**, certificate **event** dated,
   named officials on both sides. **No certificate number, scope statement or report ID is
   published anywhere on the vendor site.**
2. **Scope of that ASIL D is the Classic stack, not the Adaptive one.** The cCore product page
   (fetched 2026-12-26) states: "国内首家通过ISO26262 **ASIL-D**功能安全认证，覆盖**OS、Rte、WdgM、
   WdgIf、Crc、E2E等模块**，其中近10款主流芯片通过OS功能安全认证" — i.e. module-level certification of
   OS, RTE, WdgM, WdgIf, CRC and E2E, plus OS certifications tied to roughly ten specific chips.
3. **aCore (Adaptive) is ASIL B, not ASIL D.** Both language versions of the product page agree:
   "NeuSAR aCore…是**全球率先通过ISO 26262 ASIL-B功能安全认证的AUTOSAR AP产品**" (CN Vehicle OS) and
   "one of the first AUTOSAR Adaptive Platform product globally to receive **ISO 26262 ASIL-B**
   functional safety certification" (EN Vehicle OS); the aCore page repeats "符合ISO 26262标准的
   功能安全设计规范和**ASIL-B认证**". **No assessor is named for the aCore certificate on any page
   read.**
4. **Process certifications:** ISO 26262 **functional safety management** certification reported by
   Neusoft Group on 2018-04-13, scope "功能安全管理、概念阶段、系统阶段、软硬件阶段以及支持阶段"; and
   **ISO/SAE 21434:2021 automotive cybersecurity process certification from SGS, 2022-12-20**,
   described as "国内首家" (first company in China) certified by SGS under that standard.
5. **The OS safety case for Adaptive deployments is borrowed.** The 2026-12-01 announcement states
   NeuSAR OS and **QNX OS for Safety** have "完成集成和联合验证" (integration and joint validation
   complete), and that the pairing already supports production work: "双方此前已携手支持多个量产项目。
   **2023年4月**，睿驰基于NeuSAR OS平台、搭载QNX® OS for Safety打造的新一代智能辅助驾驶域控制器，已在
   **一家中国头部车企实现量产**" — a dated, concrete production milestone, but the OEM is unnamed.

**Net assessment for the study.** "ASIL-D" as a blanket capability statement (SW-L05-033, and the
2020-11 NeuSAR 3.0 marketing) is **imprecise**: ASIL D is claimed for named Classic BSW modules;
the Adaptive product is ASIL B. This is the mirror image of the iSOFT case in pass 1 ("held, not
printed": ASIL-D/ASPICE-L3 asserted on a partner page with no certificate reference). Neusoft Reach
is better than iSOFT on one axis — the assessor (SGS) and the ceremony dates are public — and no
better on the axis that matters to a diligence buyer: **there is still no certificate identifier a
third party could verify.**

## 6. Hardware and OS reach

- **Silicon:** Renesas R-Car / H3 (strategic partnership 2024-04-25), NXP S32 family incl. CoreRide
  Z248 zone-controller reference and S32G (NeuSAR DS, 2022-05), Infineon AURIX TC4x with HighTec
  compiler plus the Infineon "driveCORE for NeuSAR" tool component, 紫光同芯 (Unigroup Guoxin) THA6
  domain-control chips, 欧冶半导体 (Ouye, 2026-12), Horizon Journey 6E in X-Box 5.0, and RISC-V
  (cCore, 2026-12). Claimed breadth 130+ chips (2026-12-18). Domestic-silicon enablement is an
  explicit strategy ("加速智能汽车'中央+区域'架构自主化进程").
- **Host OS:** QNX (QNX OS for Safety, QNX SDP 8.0) and Linux-class SoC for the Adaptive side;
  AUTOSAR OS/OSEK via cCore for Classic. The QNX SDP 8.0 multi-agent demo was shown at QNX's global
  developer conference (2026-12-03).
- **Note the pattern:** the platform runs on foreign silicon in most documented wins (census L02-023
  says the same) — domestic software, largely non-domestic compute, with the domestic-silicon
  programmes (Unigroup, Ouye, RISC-V) arriving 2025-2026.

## 7. Licensing and commercial terms — and access outside China

**What is publicly documented: essentially nothing, and that is itself the finding.**

- Licence model: proprietary commercial, per-project. No price list, no EULA, no order form, no
  evaluation licence, no downloadable binary, no source-access statement. The DevKit page
  (`reachauto.com/en/neusar-os2/neusar-devkit/`, fetched 2026-12-26) contains product description and
  a "Contact Us" call — no licence text. The neusar.com site likewise exposes no terms of use beyond
  the corporate site's generic "使用条款 / Terms of use / Privacy treaty" footer links.
- Distribution channels observed: direct sales, co-developed reference designs with Renesas/NXP/
  Infineon, and bundled domain controllers (X-Cube/X-Box/X-Center). The Infineon tool-store entry is
  the only artefact a stranger can reach, and it sits behind an Infineon account.
- **Outside China:** no non-Chinese OEM programme is named in any public artefact found. The
  strongest available statement is directional, not evidential — the 2026-12-01 QNX release is
  titled "睿驰携手QNX打造智能驾驶软件底座，**助力国际车企全球平台项目加速量产**" ("helping international
  carmakers' global platform projects accelerate mass production"). That implies Western OEM
  programmes exist or are targeted; it names none, gives no programme ID, SOP or region. Census
  L05-008's "design_losses: no public non-Chinese OEM program" therefore **still holds as of
  2026-12-26**, though it is now contradicted at the level of implication rather than fact.
- Entity/regions: the Company Layout page lists China and Japan only. There is **no EU or North
  American business centre**, which constrains the census L02-023 `regions: [CN, JP, EU, NA]` claim.
- Source code: no public statement on source delivery, escrow, field-of-use or sublicensing.
  **not determinable from public material — a signed licence/EULA (or a channel agreement) would be
  needed**; Chinese OEM programmes of this type commonly negotiate source-escrow or full-source
  terms, but that is market convention, not evidence.
- Export/data posture: the entity is registered as foreign-invested (非独资), the documentation is
  predominantly Chinese, and no English-language technical documentation set was found. For a
  Western OEM this is the practical barrier, ahead of price.

## 8. Adoption evidence

**In production (best available evidence, all vendor-sourced):**
- "NeuSAR Vehicle OS已适配130多款国内外主流芯片，**在110多款车型实现量产应用**，在数千万辆级量产项目中
  得到充分验证" — Vehicle OS 6.0 launch coverage, 2026-12-18. `single-source:` (one vendor event,
  one trade outlet, no per-model list).
- **2023-04**: ADAS domain controller on NeuSAR OS + QNX OS for Safety in mass production at "一家
 中国头部车企" (unnamed) — vendor release, 2026-12-01.
- neusar.com corporate counters: "服务客户 **200家+**", 技术人员占比 70 %, 成立时间 8年+ (fetched
  2026-12-26).
- **UAES / 联合电子** strategic partnership: jointly developed next-generation cross-domain central
  computing platform using Neusoft Reach AUTOSAR basic software and middleware (aCore page,
  fetched 2026-12-26) — the most concrete named customer relationship found, though it is a Tier-1
  partner rather than an OEM line.
- X-Box 5.0 L2+ urban-navigation domain controller described as first mass-produced large-model
  driving application product on Horizon Journey 6E (2024-12-11).

**Announced / design-win only:** NXP CoreRide Z248 reference pairing (census; sourced in pass 1 to a
paywalled 佐思汽研 database — treat as secondary), Renesas R-Car co-development (2024-04-25 press
release), 欧冶半导体 and IAR/HighTec partnerships, the "international OEM global platform" work
(2026-12-01).

**Not substantiated:** the census's specific OEM attributions "FAW Bestune, Chery, GAC sphere" were
**not found** on any Neusoft Reach page, news item or trade article fetched at the study cut-off
(reachauto.com CN/EN, neusar.com, Gasgoo, jgvogel, eet-china, yicai). Worse, the trade article that
anchors the "three domestic AUTOSAR players" framing assigns **Changan, Chery, GAC, Geely and SAIC to
Puhua/iSOFT**, not to Neusoft Reach (eet-china, 2022-08-26). See §12.

`adoption_grade: in-production` — for cCore/Classic and for the QNX-based ADAS controller; aCore's
own production footprint is asserted but never named.

## 9. Lock-in mechanics

- **Rights lock-in: high, because it is opaque.** No published licence terms means every constraint
  (field of use, sublicensing, source access, escrow, exit) is negotiated per project.
- **Technical lock-in: medium.** The standard API surface (AUTOSAR CP BSW, ara::) is genuinely
  portable in principle; the seams are NeuSAR SF, VUCM, SOVD-style diagnostics, NeuLink/Dds/Tpsp/FvM
  modules and the proprietary configurator (NeuSAR Creator / DevKit), all of which must be replaced
  if the stack is.
- **Organisational lock-in: high inside a Chinese programme.** Stack + tools + local FSE + OEM
  standard customisation ("支持企标定制化") are sold as one bundle; the value proposition is the
  localized support, which is also the switching cost.
- **For a Western programme the lock-in is inverted:** the risk is not exit, it is entry — no EU/NA
  entity, no English technical documentation, no verifiable certificate identifiers, and an
  audit-trail gap between marketing pages that say R21-11 and releases that say R25-11.

`lock_in: medium` (medium as a technical property; the commercial terms make it high in practice for
any buyer without negotiating leverage).

## 10. Integration risk and known failure modes

1. **Baseline traceability.** Three vendor pages, fetched the same day, state two different AUTOSAR
   baselines (§2). Any supplier audit must demand the release note that fixes the exact ASR revision
   per module, not the marketing copy.
2. **ASIL scope confusion.** "ASIL D" in company-level marketing, "ASIL B" for the Adaptive product,
   "ASIL D covering OS/RTE/WdgM/WdgIf/CRC/E2E" for Classic modules, and "近10款主流芯片通过OS功能安全
   认证" chip-limited OS certificates are four different claims. A safety case that inherits the
   blanket ASIL-D statement will fail an assessment.
3. **No certificate identifiers.** SGS is named for the 2020 and 2022 certificates; the aCore ASIL-B
   certificate has no named assessor on the pages read; none has a public number. Verification
   requires asking SGS directly.
4. **Unverifiable breadth claims.** 30 → 100+ → 130+ chips and 110+ models with no published list;
   "数千万辆级" units with no breakdown. Treat as marketing arithmetic until a per-chip matrix exists.
5. **Non-standard seams.** NeuSAR SF/VUCM/SOVD-style services and the named cCore extension modules
   (NeuLink, Dds, Tpsp, FvM) are vendor constructs; portability claims must exclude them.
6. **Language and jurisdiction.** Primary documentation Chinese; site offers Japanese; no EU/NA
   business centre; entity is foreign-invested non-wholly-owned — relevant for OEMs with
   export-control or data-residency constraints.
7. **Brand transition.** 东软睿驰 → 睿驰/Reach (2026-09) with the legal entity unchanged; contracts,
   certificates and tool licences may carry different names across the transition.
8. **No public vulnerability process.** An ISO/SAE 21434 process certificate exists (SGS, 2022-12-20)
   but no published advisory/CVE/PSIRT page was found on either domain.

## 11. Alternatives and the actual trade

Cross-references only — do not duplicate D08/D09.

- **HiRain Technologies (D08; census SW-L05-034 / SW-L02-034, INTEWORK-EAS.CP / EAS.AP)** — the other
  of the three domestic players in the standard trade framing "国产AUTOSAR三大玩家：东软睿驰、经纬恒润、
  普华基础软件" (eet-china, 2022-08-26). HiRain's differentiator is that it is also a Tier-1 with its
  own controllers and a large electronics business; Neusoft Reach's differentiator is the earliest
  dated third-party ISO 26262 certificate events and the deepest AUTOSAR-membership seniority
  (Premium since 2017).
- **iSOFT / 普华基础软件 (D09; census L05-007)** — the vendor that authored the code AUTOSAR now
  distributes as CAPI, and the one the trade press credits with Changan/Chery/GAC/Geely/SAIC
  customer lists. Where iSOFT's safety/ASPICE claims are "held, not printed" (pass 1), Neusoft
  Reach prints assessor names and dates but not certificate IDs. Neither gives a verifiable
  reference.
- **Puhua (普华) is iSOFT's Chinese brand family in these lists** — census L05-007 names it
  "iSOFT Infrastructure Software Co., Ltd. (普华基础软件)"; keep the two names together when
  reconciling the "three players" article.
- **European incumbents in China (Vector, ETAS, Elektrobit — census L05-004, L05-006)** — win where
  the OEM needs English/German audit artefacts, global programme parity and a conformance story;
  lose on price, local FSE response and domestic-silicon bring-up speed.
- **Open-source route (D10)** — vsomeip/CommonAPI/iceoryx + QNX or PetaLinux: free code, but the
  buyer owns the safety case that NeuSAR's SGS certificates are meant to shortcut.
- **The trade in one line:** a Chinese programme that needs an ASIL-certified Classic stack, an
  Adaptive stack on the silicon it can actually buy, and same-timezone engineers picks NeuSAR; a
  programme that needs an auditable certificate identifier and an English safety manual picks
  Vector/ETAS/EB; a programme that needs neither picks open source and pays in verification effort.

## 12. Open questions / census conflicts

**Open questions**
1. Certificate identifiers and scopes: what are the SGS certificate numbers for the 2020-03-26
   ISO 26262:2018 (ASIL D) and 2022-12-20 ISO/SAE 21434 events, and who assessed the aCore ASIL-B
   certificate? Only SGS or the vendor can answer; nothing is published.
2. Which specific vehicle models are in production with NeuSAR aCore (Adaptive) as opposed to
   cCore (Classic)? The "110多款车型" claim has no list.
3. Are there any non-Chinese OEM programmes in production, and does the QNX partnership (2026-12-01)
   name one? Not determinable publicly.
4. What are the licence terms outside China — source access, escrow, field of use, support SLAs?
   Requires an NDA-level artefact.
5. What exactly are the cCore extension modules Tpsp, FvM and NeuLink, and how do they map to
   AUTOSAR CP modules (e.g. TLS/DTLS SecOC-style protection) or to Chinese national standards work?
6. Is the AUTOSAR 20th-anniversary success-case inclusion documented in a retrievable AUTOSAR
   artefact, or only in the vendor's news headline?

**Conflicts with census records**
1. **SW-L05-033 / L05-008 — "founded 2018" is wrong; L02-023's 2015 is right.** Corporate registry:
   entity established **2015-10-23** (Tianyancha, read 2026-12-26). 2018 is the year the **first
   NeuSAR release** shipped (neusar.com: "2018年，东软睿驰正式发布NeuSAR基础软件版本"). L05-008
   should be amended to 2015; the 8年+ counter on neusar.com is consistent with 2015-2018 depending
   on which clock it measures.
2. **SW-L05-033 — "vendor states ASIL-D capability; no public third-party certificate identifier
   found" is half wrong.** There **is** a named assessor and a dated event: **SGS, 2020-03-26,
   ISO 26262:2018, "ASIL D", first in China in the AUTOSAR field, first such SGS AUTOSAR certificate
   in China** (vendor news). What is missing is the certificate number. Recommend rewriting the
   field as: "ISO 26262:2018 ASIL D for cCore modules (OS, RTE, WdgM, WdgIf, CRC, E2E), assessor
   SGS, 2020-03-26, no public certificate ID; ISO 26262 ASIL B for aCore, assessor not disclosed."
3. **SW-L05-033 — the ASIL-D claim must not be attached to the Adaptive product.** aCore is
   **ASIL-B** certified per both the Chinese and English product pages. The census's "NeuSAR
   platform 3.0 announced 2022-01 with ASIL-D claim" conflates a platform-level marketing statement
   (2020-11 interview, NeuSAR 3.0) with the Adaptive product.
4. **SW-L05-033 — "aCore 4.0 implements AUTOSAR Adaptive R21-11" is out of date.** Both cCore and
   aCore were upgraded to **R25-11** at the NeuSAR Vehicle OS 6.0 launch, **2026-12-18**. The
   record's "release lag versus AUTOSAR R25-11 is the concrete gap" no longer holds; the gap is now
   R25-11 → R26-11.
5. **SW-L05-033 — adoption attributions "FAW Bestune, Chery, GAC sphere" are unsubstantiated here.**
   Not found on any vendor or trade page fetched 2026-12-26; the trade article that discusses the
   domestic big three assigns Changan/Chery/GAC/Geely/SAIC to **Puhua/iSOFT** instead (2022-08-26).
   Recommend downgrading to "vendor-claimed mass production across 110+ models, no OEM named
   publicly".
6. **SW-L05-033 / L05-008 — chip breadth figures are stale.** "nearly 10 chip vendors and 30+ SoCs"
   (aCore page, 2022-era) is superseded by 100+ (2026-09-17) and 130+ (2026-12-18). Keep the aCore
   page quote but date it.
7. **L02-023 — `regions: [CN, JP, EU, NA]` is not supported by the vendor's own Company Layout
   page**, which lists China (11 cities) and Japan (Tokyo, Utsunomiya) only. Recommend `regions:
   [CN, JP]` with a note that export ambition is stated but no EU/NA entity is published.
8. **L02-023 — `products` field lists "cpCore" and "御SAr"; the current family names are cCore,
   aCore, SF, DevKit/NeuSAR Creator, and the Vehicle OS / AIOS / Cloud OS grouping under
   "NeuSAR OS" (2026-12-18).** Also add the 2026-09 rebrand to 睿驰/Reach and the 2026-12-01 QNX /
   BlackBerry partnership, which is the strongest outside-China signal available.
9. **SW-L02-031 — "ISO 26262 qualification evidence not identified in sources read" is now
   superseded** by the SGS findings in §5. Its `certification` field ("AUTOSAR-compliant
   implementation claimed; ISO 26262 qualification evidence not identified") should be corrected to
   "third-party ISO 26262 certificates from SGS (2020-03-26 ASIL D) and a functional-safety
   management certificate (2018-04-13); no certificate identifiers published; no AUTOSAR conformance
   test result published".
10. **SW-L05-033 — "runs on Linux/QNX-class SoC for Adaptive" is now evidenced, not assumed**: the
    QNX OS for Safety integration is "完成集成和联合验证" (2026-12-01) and a QNX-based NeuSAR ADAS
    controller has been in production since 2023-04.
11. **Membership fact absent from all three records:** Neusoft Reach is an **AUTOSAR Premium Partner
    since 2017** (vendor statement). This is the rights-side counterpart to D09's fee matrix and
    should be recorded — it is the mechanism by which a Chinese vendor can lawfully ship an
    Adaptive Platform implementation while a non-member cannot ship CAPI code.

## Sources

Vendor primary (all fetched 2026-12-26):
- `https://www.reachauto.com/neusar/acore/` — aCore 4.0 / R21-11 / "全球首个升级至R21-11版本" /
  "符合ISO 26262标准的功能安全设计规范和ASIL-B认证" / ISO/IEC 21434 / UAES collaboration / 近10家
  芯片厂商、30+款芯片.
- `https://www.reachauto.com/neusar/ccore/` — cCore R21-11, 34 multicore modules, Dds/Tpsp/FvM/NeuLink,
  "国内首家通过ISO26262 ASIL-D功能安全认证，覆盖OS、Rte、WdgM、WdgIf、Crc、E2E等模块".
- `https://www.reachauto.com/neusar-os2/vehicle-os/` — aCore on R25-11, "全球率先通过ISO 26262
  ASIL-B功能安全认证的AUTOSAR AP产品", NeuSAR Creator toolchain.
- `https://www.reachauto.com/en/neusar-os2/vehicle-os/` — English: cCore ASIL-D and aCore ASIL-B
  statements; **"In 2017, Reach joined AUTOSAR as a Premium Member"**; NeuSAR 1.0-4.0 lineage;
  "Full stack based on AUTOSAR R21-11".
- `https://www.reachauto.com/en/about-us/`, `https://www.reachauto.com/en/about-us/enterprise-layout/`
  — company profile, China + Japan footprint, contact addresses, ICP 16049754, Hynex link.
- `https://www.reachauto.com/corporate-news/` — news index with dates: 2026-12-18 Vehicle OS 6.0,
  2026-12-11 RISC-V cCore, 2026-12-10 高工智能汽车年会, 2026-12-08 铃轩奖 Cloud OS, 2026-12-05 QNX
  developer conference, **2026-12-01 QNX/BlackBerry partnership**, 2026-11-05 basic-software white
  paper, 2026-10-26 欧冶半导体, 2026-09 brand relaunch / 向文玲 interview / AUTOSEMO workshop.
- `https://www.reachauto.com/2026/12/睿驰携手qnx打造智能驾驶软件底座…/` — QNX OS for Safety joint
  validation, 2023-04 production milestone, QNX SDP 8.0 multi-agent demo, BlackBerry/QNX boilerplate.
- `https://www.neusar.com/` — 2018 first release, "AP+CP+中间件全栈" claim, R21-11 current-version
  statement, 200+ customers, 70 % engineers, product family (cCore/aCore/SF/DevKit), news list
  including Infineon TC4x + HighTec, Unigroup THA6, HighTec partnership, AUTOSAR 20th-anniversary
  inclusion, NXP S32 CoreRide summit.
- `https://www.neusar.com/neusar获得iso262622018认证/` — **the SGS certificate article, event
  2020-03-26, published 2021-04-11** (verbatim quotes in §5).
- `https://www.reachauto.com/about-us1/system-authentication/` — SGS ISO/SAE 21434:2021 process
  certificate, 2022-12-20, "国内首家".
- `https://www.reachauto.com/en/neusar-os2/neusar-devkit/` — DevKit description; **no licence or
  evaluation terms published**.
- `https://softwaretools.infineon.com/tools/com.ifx.tb.tool.aurixdrivecoreforneusar` — Infineon tool
  store component for NeuSAR (linked from the vendor page).

Third-party:
- AI汽车网 / jgvogel, "睿驰NeuSAR Vehicle OS 6.0正式发布…", 2026-12-18 — cCore **and** aCore upgraded
  to AUTOSAR R25-11; 130+ chips; 110+ models in mass production; Python bindings on aCore; VUCM/SOVD;
  cCore CAN-stack changes >80 %; +70 %/+45 % tooling claims.
- Gasgoo (盖世汽车), "睿驰向文玲：AI OS需要更坚固的底座，NeuSAR OS已适配100余款芯片", 2026-09-17.
- Renesas press release, "Neusoft Reach and Renesas Electronics strategic partnership", 2024-04-25.
- Neusoft Group news, "东软睿驰成功通过ISO26262功能安全管理认证", 2018-04-13.
- eet-china, "国产AUTOSAR三大玩家：东软睿驰、经纬恒润、普华基础软件", 2022-08-26 (Puhua customer list;
  NeuSAR DS on S32G).
- Tencent Cloud developer news, "对话东软睿驰曹斌", 2020-11-30 (NeuSAR 3.0 ASIL-D capability claim).
- reachauto.com 2023-03 article by GM 曹斌 — NeuSAR 4.0 released 2022-12; 2022-12 AUTOSAR China Day.
- Tianyancha corporate records for 东软睿驰汽车技术（上海）有限公司 — established 2015-10-23, registered
  capital RMB 1,594,332,579, legal representative 王勇峰, type 有限责任公司（外商投资、非独资）
  (secondary aggregator; read 2026-12-26).
- Census records SW-L05-033, SW-L02-031, L05-008, L02-023 (`registers/software.csv`, `registers/entities.csv`, as of 2026-12-26).

Access limitations: AUTOSAR's public site returned 404 for every partner-list path tried
(`/partner-network`, `/partner-network/partners`, `/association/partners`, `/partners/`,
`/the-autosar-partnership/`) on 2026-12-26, so the Premium-membership statement could not be
confirmed against an AUTOSAR-published roster; it rests on the vendor's own English page.
`iso.org` remains unfetchable for standards verification.

Cross-references: **D09** (AUTOSAR partnership classes, fee matrix, CAPI rights instrument — the
control case for §1/§7), **D08** (HiRain, do not duplicate), **D10** (SOME/IP + DDS inside aCore's
ara::com), **D12** (the certified-Rust/RTOS contrast and what a real ASIL certificate trail looks
like).

## Machine-readable summary
```yaml
id: D11
record: SW-L05-033
merged_records: [SW-L02-031, L05-008, L02-023]
artifact: "NeuSAR platform family - cCore (AUTOSAR Classic BSW + OS), aCore (AUTOSAR Adaptive), SF Service Framework, NeuSAR Creator/DevKit, Vehicle OS 6.0 packaging, plus X-Cube/X-Box/X-Center domain controllers"
owner: "Neusoft Reach Automotive Technology (Shanghai) Co., Ltd. (东软睿驰 / 睿驰 / Reach), AUTOSAR Premium Partner since 2017"
latest_version: "NeuSAR Vehicle OS 6.0, cCore + aCore on AUTOSAR R25-11, announced 2026-12-18; vendor product pages still cite R21-11"
buildable: no
buildable_note: "proprietary commercial stack; no evaluation download, no public SDK, no EULA; access requires a negotiated licence"
evidence_grade: B
evidence_note: "certification events, release dates and product claims read from vendor pages and dated trade press (Chinese primary); no certificate identifiers, no customer names, no licence terms obtainable"
cert_refs_found:
  - "ISO 26262:2018 product certification, ASIL D, assessor SGS, event dated 2020-03-26, first in China in the AUTOSAR field; certificate number not published"
  - "ISO 26262 ASIL-B functional safety certification for NeuSAR aCore (AUTOSAR AP); assessor not disclosed on vendor pages"
  - "ISO 26262 functional safety MANAGEMENT (process) certification, reported 2018-04-13 by Neusoft Group"
  - "ISO/SAE 21434:2021 automotive cybersecurity process certification, assessor SGS, 2022-12-20, first Chinese company certified by SGS"
  - "AUTOSAR conformance test result: none published"
licence_model: |
  Proprietary commercial, per-project licence plus toolchain and services; evaluation/tool bundles
  advertised but no public price, EULA, trial or source-access terms. No public statement on source
  code delivery or escrow. Outside China: no published licence artefact and no named non-Chinese
  programme; the 2026-12-01 QNX/BlackBerry release refers to international OEM global-platform
  projects without naming one. Rights basis is AUTOSAR Premium membership since 2017 (contrast D09:
  CAPI is distributed to non-members under information-only terms).
adoption_grade: in-production
adoption_note: "vendor-claimed mass production in 110+ models / tens of millions of vehicles (2026-12-18) and 200+ customers; one dated production milestone (2023-04 ADAS domain controller on QNX OS for Safety at an unnamed leading Chinese OEM); UAES named as strategic partner; no OEM line named for aCore"
lock_in: medium
lock_in_note: "standard AUTOSAR API surface keeps theoretical portability; real seams are NeuSAR SF/VUCM/SOVD-style services, cCore extension modules (NeuLink/Dds/Tpsp/FvM), the proprietary configurator and undisclosed per-project licence terms"
key_findings:
  - "Assessor is SGS and the events are dated (2020-03-26 ISO 26262 ASIL D; 2022-12-20 ISO/SAE 21434) - the census's 'no third-party evidence' line is wrong, but no certificate identifier is published"
  - "ASIL D belongs to the Classic modules (OS, RTE, WdgM, WdgIf, CRC, E2E); the Adaptive product aCore is ASIL-B certified"
  - "Both cCore and aCore moved to AUTOSAR R25-11 on 2026-12-18, closing the census's 'R25-11 lag' to a one-release gap behind R26-11 - the same lag as AUTOSAR's own CAPI"
  - "Vendor pages contradict each other on the current baseline (R21-11 vs R25-11) on the same fetch date - an audit-trail problem, not a product problem"
  - "Company founded 2015-10-23 (registry), not 2018; footprint is China + Japan only, contradicting the census regions CN/JP/EU/NA"
  - "Licence and source-access terms outside China are entirely unpublished: not determinable from public material"
census_conflicts:
  - "SW-L05-033/L05-008 founded 2018 -> 2015-10-23 (2018 is the first NeuSAR release)"
  - "SW-L05-033 'no public third-party certificate identifier found' -> assessor SGS and two dated certificate events exist; identifiers still absent"
  - "SW-L05-033 ASIL-D capability -> ASIL D is cCore module scope; aCore is ASIL-B"
  - "SW-L05-033 aCore 4.0 = R21-11 -> cCore and aCore both on R25-11 since 2026-12-18"
  - "SW-L05-033 adoption 'FAW Bestune, Chery, GAC sphere' -> not found; Chery/GAC/Changan/Geely/SAIC are attributed to Puhua/iSOFT in trade press"
  - "SW-L05-033/L02-023 chip breadth 10 vendors/30+ chips -> 100+ (2026-09) and 130+ (2026-12-18), all vendor-sourced"
  - "L02-023 regions CN/JP/EU/NA -> vendor Company Layout lists China + Japan only"
  - "SW-L02-031 certification field 'qualification evidence not identified' -> superseded by the SGS findings"
  - "All three records omit that Neusoft Reach is an AUTOSAR Premium Partner since 2017"
open_questions:
  - "SGS certificate numbers and exact scopes for the 2020 and 2022 certificates; assessor of the aCore ASIL-B certificate"
  - "Named vehicle models shipping aCore (Adaptive) versus cCore (Classic)"
  - "Any non-Chinese OEM programme in production; whether the QNX partnership names one under contract"
  - "Licence terms outside China: source access, escrow, field of use, support SLA"
  - "Definition and AUTOSAR mapping of cCore extension modules Tpsp, FvM, NeuLink, Dds"
  - "Whether the AUTOSAR 20th-anniversary success-case inclusion is verifiable outside vendor news"
sources_n: 18
as_of: 2026-12-26
confidence: medium-high
```
