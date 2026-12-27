# Huawei Qiankun ADS (乾崑智驾) — Huawei IAS / Yinwang

**Layer** L02 (census layer) · **Census record** SW-L02-010 (+ entity L02-005, L02-026, L02-038, SW-L02-008, SW-L02-046, SW-L02-036) · **As of** 2026-12-26 · **Confidence** medium-high on certificates and tier content (Huawei primary pages, Chinese); medium on adoption grading; low on commercial terms (not public)

Lens applied: market intelligence + engineering diligence. Almost everything below is from **Chinese-language primary material** (huawei.com/cn, auto.huawei.com, developer.yinwang.com) plus Chinese trade press; the source language is tagged per entry in Sources.

## 1. What it actually is

华为乾崑智驾 ADS (Qiankun Advanced Driving System; Huawei writes it 华为乾崑智驾® ADS™) is a **closed, vertically-integrated driver-assistance system sold as a vehicle-level bundle**, not a middleware, not an SDK, and not a purchasable library. The deliverable to an OEM is a co-specified system: sensor suite (LiDAR / camera / mmR bill of materials, including a windshield-integrated sensing module), an autonomous-driving compute unit, the platform software under it, the perception/decision model chain, the cloud data engine that trains it, and the in-car feature brands (城区NCA, 高速NCA, 车位到车位, 泊车代驾 VPD) that ride on top.

The contracting entity has moved. The stack is now marketed under 引望智能技术有限公司 (Yinwang Intelligent Technology Co., Ltd., Shenzhen) — its own developer portal describes Yinwang as an "智能网联汽车增量部件供应商" (incremental/added-value component supplier for intelligent connected vehicles) whose portfolio is 乾崑智驾 ADS + 车控 + 车载光 + 车云 + 鸿蒙座舱 HarmonySpace (developer.yinwang.com, Chinese, retrieved 2026-12-26). Census L02-005 (Huawei IAS BU) and L02-026 (Yinwang) describe one business at two corporate layers; that split is real and matters for anyone reading supplier contracts.

**The most load-bearing legal fact about ADS is Huawei's own disclaimer**, carried on its product page as of 2026-12-26 (auto.huawei.com/cn/ads, Chinese): *"目前乘用车所搭载的华为乾崑智驾® ADS™ 仅为辅助驾驶系统，不能替代驾驶员操控，不能应对所有路况、天气和交通"* — what is fitted in passenger cars today is an **assistance** system, it cannot replace the driver, and it cannot handle all traffic, weather and road conditions; operating method, cautions and limits are deferred to the OEM's owner's manual. Whatever the marketing register ("为自动驾驶而来"), Huawei itself lands the product at L2 with the driver liable.

Form factor for the OEM differs by engagement model (see §7): at the component end you buy MDC compute, optics, or XMC; at the HIMA end you buy a car definition in which ADS is the lead spec.

## 2. Version and release reality

Version naming is Huawei's weakest evidential area and the census inherits it. Reconstructed:

| Claim | Status | Evidence quality |
|---|---|---|
| ADS 1.0 / 2.0 / 3.0 (2022–2024, Avatr 11 → 问界 → ADS 3.0 with GOD/PDP end-to-end) | historical, released | B — Chinese press, no archived Huawei release checked at the study cut-off |
| **ADS 4** launched **2025-04-22**, with HarmonyOS Cockpit 5 | released | B (census L02-005 + Huawei launch coverage); architecture = **WEWA** (cloud 世界引擎 World Engine + vehicle 世界行为模型 World Action Model) — this attribution to ADS 4 is explicit in Gasgoo, 2026-04-10 (Chinese) |
| **ADS 4 four tiers SE / Pro / Max / Ultra all in series production** | **production** — confirmed by 2026-04 tier mapping (§6, §8) | B, corroborated by named shipping models and prices |
| **ADS 5** — "为自动驾驶而来", WEWA 2.0 | brand is **live on Huawei's own ADS page as of 2026-12-26**; Huawei's page does not date a fleet-wide OTA. Census says "announced". | C — treat as *announced/rolling out, no independently dated mass OTA found*. Do not cite an ADS 5 ship date. |
| 896-line dual-optical-path LiDAR | shipping in **ADS 4-era** cars (尚界Z7 全系标配, 智界S7/R7 896线版, 问界M6 全系标配, 岚图泰山Ultra) | B (Gasgoo 2026-04-10) — the census ties this sensor to the ADS 5 announcement; the sensor evidence ties it to ADS 4 vehicles |
| Dual-brand split: 乾崑 (premium AD) / 星驰 Xingchi (volume assistance, SW-L02-036) | announced, not shipping | B (STCN ~2026-12-21 via census L02-047); Yinwang's 靳玉志 framed L3 as the industry watershed at WIINTC 2026 |
| "ADS 4 top tier supports highway L3" | capability claim; the *regulatory* fact is separate | see §8 — MIIT granted the first L3 market approvals in Dec 2025 |

Cadence signal: Huawei renamed the stack roughly annually and re-tiered it mid-cycle (ADS Pro 功能包 repriced 2026-04-08, Chinese/Gasgoo). Any dossier or procurement document that pins "ADS 4" without a tier and a date is unusable.

## 3. Interfaces a developer touches

There is **no public ADS SDK and no public API surface for the driving stack**. The observable access planes:

1. **MDC platform software (OEM/Tier-1 route).** Software packages, toolchain and documentation for MDC sit behind **support.huawei.com** (enterprise support portal; account + contract entitlement required). The public face is developer.huaweicloud.com "智能驾驶计算平台 MDC" tech-field page (Chinese, retrieved 2026-12-26) which offers description, community forum and courses but not the deliverable packages. Platform software names in Huawei material: **AOS / VOS / MDC Core** plus Huawei's own hypervisor; 确定性调度引擎 (deterministic scheduling) is the claimed differentiator.
2. **乾崑开发者社区 — developer.yinwang.com** (Chinese, retrieved 2026-12-26). Self-description: *"乾崑开发者社区，是引望的生态和开发者社区，是面向生态伙伴、开发者、高校人才的统一交互门户"*. Registration is via **华为账号 or W3账号**; a 文档 (documentation) tree exists (`/zh/document`, userguide entry path visible) and the contact address is QiankunCommunity@yinwang.com; footer: ©2026 引望智能技术有限公司, 粤ICP备2024323366号. **Measured access fact:** the portal is a Nuxt/Vue SPA whose server-rendered payload returned an upstream error (`getaddrinfo ENOTFOUND ascendgateway`), so the document catalogue could not be enumerated by automated fetch — the *existence* of a gated Yinwang developer doc set is proven, its *contents* are not.
3. **OpenChassis 智能底盘开放生态平台** — Yinwang's chassis-openness platform, reported launch **2026-11-30**, described as open to 车企、执行器伙伴、标准组织及高校 (OEMs, actuator suppliers, standards bodies, universities) (Chinese: ithome / qctt / ifeng). This is the first Huawei automotive surface explicitly addressed to third-party actuator suppliers rather than to OEMs. Grade B (multi-outlet Chinese coverage of one Huawei event; the platform itself was not reachable).
4. **App/ecosystem plane** — the cockpit side (鸿蒙座舱 / HarmonySpace, census SW-L02-008) is where ordinary third-party development happens; the driving stack is not.

**What an engineering assessor cannot get:** no public interface control document, no AUTOSAR conformance statement, no published sensor/actuator abstraction layer, no versioned API changelog. ADS is delivered as a system, and the interface is the programme.

## 4. Standards and conformance

The census record SW-L02-010 has **empty `standards` and `certification` arrays** — that is now wrong (see §12). Adjacent standards that actually bite:

- **ISO 26262:2018** — the axis on which Huawei published four separate artefacts (§5).
- **CC / ISO-IEC 15402 + 18045, EAL 5+** — security certification of the same OS kernel (2019-09). Huawei's release does **not name the assessor or a certificate number**.
- **GB/T 40429-2021** (组合驾驶辅助系统, Chinese national recommended standard, effective 2022-03-01) and the **GB 44495/44496/44497-2024** mandatory corpus are the regulatory frame ADS L2 products must satisfy via the MIIT 公告 catalogue; requirements and timing are reconstructed in **D32**. Huawei publishes no ADS-side self-declaration text against them — the OEM is the certificate holder of record for the vehicle.
- **灵衢 / UnifiedBus** — Huawei's own in-vehicle (and interconnect) bus named in 乾崑OS marketing. As far as this pass could establish, it is a **proprietary interconnect, not an adopted SDO deliverable**; no IEEE/ISO/SAE or T/CSAE reference was found. Treat as vendor-defined.
- **AUTOSAR** — no ADS AUTOSAR profile, adaptive-platform conformance or membership status was verified at the study cut-off; do not assert either way (recorded in §12).

Conformance vocabulary for this record: ADS is **conformant-by-vendor-assertion** at system level; the certified artefacts are the OS kernel, the MCU and the compute platform design — **not** the ADS feature set.

## 5. Certification and safety posture

This is the strongest provable part of the Huawei story, and the most commonly mis-cited in Western coverage. From Huawei's own Chinese-language newsroom:

| Date | Artefact | Assessor | What it actually is | Reference |
|---|---|---|---|---|
| 2019-09 | ADS OS kernel **CC EAL 5+** | not named in the release | product security evaluation level | huawei.com/cn/news/2020/5/aos-core-asil-d-certificate (states the 2019-09 date) |
| **2020-05-18** | **ISO 26262 ASIL-D product certificate for the 自动驾驶操作系统内核 (incl. virtualisation mechanism)** — Huawei states it is 我国首个获得 ASIL-D 认证的操作系统内核 and the first commercial OS kernel with Security & Safety "双高" certification | **TÜV Rheinland (TÜV莱茵)** | **product** certification. Release describes 多轮交付件评审、现场审核、专家终审 and a certification cycle "比行业缩短 1 年" | same release, Shenzhen dateline |
| 2020-05-18 (same release) | ISO 26262 **ASIL-D 功能安全管理体系** certificates for **华为智能电动 (mPower)**, **华为高阶自动驾驶全栈解决方案 (ADS)** and **华为MDC智能驾驶计算平台** | TÜV (莱茵) per the release | **process / management-system** certification for all three — explicitly *not* product certification. Huawei's own text draws this line: *"这三者是研发流程和管理体系认证，但华为自动驾驶操作系统内核是产品本身获得车规功能安全ASIL-D认证"* | same release |
| **2020-12-11** | **MDC 610 设计审核通过报告** — design review pass report confirming the then-current system design meets **ISO 26262:2018 ASIL D**; design review completed 2020-09-30; Huawei calls MDC 610 the first intelligent-driving platform product to pass this type of assessment | **TÜV SÜD (TÜV南德意志集团)** | **design review report**, not a certificate and not a production release | huawei.com/cn/news/2020/12/huawei-passes-asild-certification-mdc-610-design |
| 2021 | mPower MCU — 德国莱茵TÜV **全流程全要素** certification (management system + 量产产品 + 8 named-track 功能安全工程师 certified) | TÜV Rheinland | mixed product/process/people certification; Huawei claims 国内首家 across all three | huawei.com MCU release (date not re-verified at the study cut-off — grade C) |
| 2022-08-15 | mPower **车载MCU ASIL-D 产品功能安全认证**, claimed 国内首个 | TÜV SÜD | product certificate for the motor-control MCU (not ADS) | huawei.com newsroom listing, date from the index entry |

**Certificate-number hunt result: none published.** No TÜV Rheinland/TÜV SÜD certificate identifier, no publicly resolvable database entry, and no ADS-specific (as opposed to kernel/MDC/MCU) functional-safety certificate exists in the material reached. ISO 26262 management-system certificates are also not the kind of artefact a buyer can re-verify in a public register.

Safety claims that are **marketing, not evidence** (all Huawei-originated, all unaudited, Chinese sources):
- The comparative-safety ratios (e.g. 5.5× / 6.06× "safer than average driver") and the cumulative ADS mileage figures (157亿 / 170亿 km class numbers appear in Huawei safety material; a 4.7亿公里 figure appears in the 2026-04 tier article). The **statistical basis, population and third-party audit are not published**; the figures are not comparable to any regulator's collision database.
- "6亿公里 L3 仿真与验证" — a **cloud simulation** claim, not an on-road approval.
- "中国唯一量产高速L3方案" — rests on tier hardware plus the Dec-2025 MIIT approvals, and is region-gated by law; the exclusivity half is a vendor superlative (see §8).
- 全维防碰撞 CAS 4.0/5.0, 车位到车位 3.0, 泊车代驾 VPD, 六重冗余 / R-Lock style fail-operational framing: feature brands with no public test report behind them.

## 6. Hardware and OS reach

**Compute lineage (Huawei-published, Chinese):** MDC 210 / MDC 300 (2019, L2-class) → **MDC 610** (announced 2020-09, 160 TOPS, positioned L3–L4; TÜV SÜD ASIL-D design review 2020-12) → MDC 810 (2021, ~400 TOPS class, L4/L5 headroom). SoC: Huawei **昇腾 Ascend** family (Ascend 610 cited as the in-vehicle part; census L02-005 rightly instructs **not to state node or foundry** — capacity on domestic process is the unverifiable constraint). MDC remains a documented, purchasable platform with an enterprise support portal.

**Sensor content by tier** (Gasgoo/第一电动, Chinese, 2026-04-10 — the cleanest tier teardown found):
- **ADS SE** 基础版: pure vision — 6× 8 MP cameras + 3 mmR, **no LiDAR**; 高速NCA national coverage, 城区LCC+, 全维AEB, parking. Cars: 深蓝L07 (from 13.59万 post-incentive), 尚界H5 Pro (from 15.98万).
- **ADS Pro** 增强版: SE + **Limera 舱内激光视觉** behind the windscreen — Huawei's claimed world-first 共光路一镜双模 physical-level 0-time-difference LiDAR/camera fusion. Stated detection: 35 cm obstacle at 120 m; +43% 30 cm small-target range vs class. Cars: 五菱华境S (15–20万, standard-fit, lifetime-free), 问界M7 Pro/Pro+, 深蓝S07激光版, 阿维塔06 Pro.
- **ADS Max** 超阶版: top-mounted **192-line** main LiDAR + full sensor set; mapless 城区NCA nationwide, 车位到车位 P2P 2.0 incl. ETC toll-booth traversal, 泊车代驾 VPD 2.0. Cars: 问界M8, 智界S7/R7, 岚图追光L. (Note 尚界Z7/智界896线版/问界M6 carry **896-line** units with 30 stated sensing components — the line count is not a clean tier discriminator, contrary to census L02-005's framing.)
- **ADS Ultra** 旗舰版: 1 main LiDAR + **3 solid-state LiDAR** + **六重冗余** architecture; the "highway L3, hands-off where law permits" tier. Cars: 尊界S800 (70.8–101.8万), 岚图泰山Ultra (45.99万, 黑武士 50.99万) with 896-line dual-path LiDAR, 162 m @30 cm and 120 m @14 cm detection claims, four-LiDAR matrix, 34 sensors.

**Vehicle OS:** 乾崑OS is marketed with 确定性调度引擎, 灵衢 (UnifiedBus) in-vehicle interconnect, 全链路零信任 and 全维冗余; below it AOS/VOS/MDC Core (Huawei naming, Chinese). **XMC 数字底盘引擎** (digital chassis) is the vehicle-control layer; 乾崑车载光 covers optical/X-display components. None of this is independently documented; the OS claim that *is* certified is the 2020 kernel ASIL-D product certificate (§5).

**SoC per model is not published by Huawei** — the census caution on SW-L02-008 (do not assert Kirin vs Qualcomm for the cockpit) applies equally to the AD unit.

## 7. Licensing and commercial terms

**OEM side: not public.** No rate card, no licence text, no published interface agreement. What is knowable:
- Four engagement models, in ascending order of Huawei control: **部件供应** (component: buy MDC / optics / XMC) → **HI** (Huawei Inside: full stack, OEM owns brand and integration) → **HI Plus** → **HIMA / 鸿蒙智行** (Huawei-led product definition and retail channel; census L02-038; 五界 as of 2026 reporting, 四界 in 2024–2025).
- **Yinwang is the legal holder** of the business and the counterparty, and OEMs are shareholders in it — that equity design (reported: Seres and Changan/Avatr each taking a 10% stake for RMB 11.5 bn, announced 2024-12, with completion reported in 2025) is **grade C at the study cut-off**: widely reported in Chinese financial press, not re-verified from a filing here. Use it as background, not as a documented term.
- The third-party access terms that *do* exist are portal terms of use: Huawei enterprise support entitlement for MDC artefacts; 华为账号/W3账号 registration plus 用户协议/法律声明/隐私声明/Cookie协议 on developer.yinwang.com (Chinese). That is the whole visible licence artefact set.

**End-user side (the real market-intel signal, Chinese/Gasgoo 2026-04):** ADS capability is sold as a **per-vehicle software feature pack priced against the OEM's subsidy**:
- ADS Pro 高阶功能包: one-time **18,000 → 12,000 RMB** (promo to 2026-06-30); annual **3,599 → 2,499**; rolling monthly from **249**. H2-2025 policy was a 32,000 list price with 20,000 OEM subsidy → owner paid 12,000.
- ADS Max: 36,000 one-time list, 20,000 OEM subsidy, owner pays 12,000.
- 五菱华境S: hardware **plus all functions free for the life of the car** (全系标配, 终身免费).
So in China the "SDV software revenue" question is answered by subsidy-driven feature packs and lifetime-free bundles, not by per-seat developer licences.

## 8. Adoption evidence (graded)

**Programme-confirmed (shipping, named model + price + tier, Chinese trade press 2026-04, consistent with Huawei's own 合作车型 list retrieved 2026-12-26):**
问界M7 / M8 / M6, 智界S7 / R7, 享界, 尊界S800, 尚界H5 / Z7, 深蓝L07 / S07, 阿维塔06 / 11 / 12, 岚图追光L / 梦想家乾崑版 / 泰山Ultra, 五菱华境S. Huawei-sourced fleet framing: ~35 车型 and cooperation with ~80% of (Chinese) car enterprises — **grade C vendor claim, definition of "合作" unpublished**.

**Regulatory-confirmed (the L3 question):**
- MIIT granted the first **L3 conditional-automation market-access approvals in December 2025** to two models: **深蓝SL03** (running Changan's in-house 天枢智能 stack) and **极狐阿尔法S** (BAIC Arcfox) — People's Daily Weekly 2025-12-30 (Chinese). Note the framing consequence: the *first* Chinese L3 approval was **not** a Huawei car.
- Huawei's IAS business-unit Weibo and Chinese secondary reporting identify the approved **BJ7001A61NBEV** 极狐阿尔法S L3 版 as carrying 华为乾崑智驾 ADS — **grade C, single-chain social/secondary attribution**; obtain the 公告 entry and the Huawei-BAIC statement before citing it in anything contractual.
- 46 深蓝 SL03 L3 vehicles were plated and running **11 days after approval** (cls.cn, Chinese) — the operational reality of Chinese L3 is small fleets in designated zones.
- 问界 reportedly holds **11 L3 test plates**; 岚图 was tied to ADS 4.0 for a Q4-2025 highway-L3 slot (eastmoney-hosted industry PDF 2025-12-23, Chinese) — **announced/ramping**, not confirmed in production.

**Negative-space findings:** no independent audit of ADS safety statistics; no public recall notice naming ADS as cause surfaced at the study cut-off; no non-Chinese OEM programme confirmed (the census's "Jeep" attribution is wrong — see §12); no European or North American certification footprint at all.

**Adoption grade for the YAML: in-production** (multi-brand, multi-tier, dated model list). The L3 element is programme-confirmed only through the Arcfox approval and only on the C-grade attribution above.

## 9. Lock-in mechanics

`lock_in: high` at the HI/HI Plus/HIMA end; **low at the 部件供应 end** — the tier depends entirely on which door you entered.

Mechanisms, concretely:
1. **Sensor-assembly coupling.** Limera is bonded to the windshield optical path; the 896-line top unit and the solid-state trio define the bumper/roof and the harness. A perception swap is not a software change, it is a body and homologation change.
2. **Compute + OS coupling.** The certified kernel and MDC/AOS-VOS stack are one unit; nothing in Huawei's public material offers an alternative runtime or a portable abstraction above the OS.
3. **Cloud-side training loop.** WEWA's world engine is a cloud capability on Huawei infrastructure; the data flywheel that produces the OTA feature list does not travel with the car to another supplier.
4. **Feature-brand ownership.** 车位到车位, VPD, CAS, 城市NCA are Huawei-marketed names delivered through Huawei OTAs. The OEM's advertised capability set is a function of Huawei's cadence, and the end-user price is set by Huawei's promo calendar (§7).
5. **Equity and channel.** Yinwang shareholder structure plus the HIMA retail channel makes exit expensive commercially as well as technically; the OEM loses dealer-floor differentiation if it leaves.
6. **Dual-brand funnel.** 乾崑 (premium) with 星驰 (volume assistance, announced for the low tiers) lets Huawei occupy an OEM's entry line as well as its halo — the substitution risk is not confined to a single trim.

Countervailing force: ADS is **not** an AUTOSAR-adjacent layer you can interoperate into; the exit path an OEM keeps is buying only components (MDC, optics, XMC) — which is precisely why the component mode exists.

## 10. Integration risk and known failure modes

- **Interface opacity** is the primary engineering risk: no public IC/ICD, no conformance doc, no certificate numbers. An integrator's diligence must be done inside an NDA programme; nothing in this dossier's public corpus substitutes for it.
- **Naming risk.** "乾崑" labels ADS, the OS, XMC, optics, the developer portal and the alliance; ADS has four tiers and two major architectures (WEWA, WEWA 2.0) with overlapping marketing; 天玑/天枢/星驰 collisions are already flagged in census records SW-L02-005, L02-006. Western secondary reporting routinely conflates a tier, an OS and a sensor into one "Huawei ADS version". Any requirement written against "ADS 4" without tier/date is unenforceable.
- **Claim-vs-artifact gap.** Product-level ASIL-D exists **for the kernel**, not for the driving functions; MDC 610 has a **design review report**, not a certificate. Anyone in a procurement chain citing "Huawei ADS is ASIL-D certified" has mis-stated the artefact.
- **Liability posture.** Huawei's own disclaimer puts the driver in the loop; the vehicle type-approval holder is the OEM. In an incident, the interface between Huawei telemetry and OEM responsibility is not publicly documented — this is the diligence hole a buyer should price.
- **Supply constraint.** Ascend/MDC fabrication capacity and export-control exposure cannot be assessed from public material; ramp claims from Huawei events (milestones quoted in units of 万辆) are not reconcilable to any published volume.
- **Not established here:** ADS field-safety performance, OTA failure history, and any SAMR/recall record. Closing these needs SAMR 召回 notices (Chinese) and the OEM owner's-manual limitation text (the actual legal interface).

## 11. Alternatives and the actual trade

Competitors named in the same Chinese trade coverage (2026-04, Gasgoo) with their own evidence grades:
- **Horizon Robotics HSD / 征程6P** (560 TOPS, claimed first mass-produced single-stage end-to-end in China, design wins with 10 OEMs / 20+ models, 25,000 activations in 8 weeks) — cheaper, and it **leaves the OEM its brand and its data**; Huawei's advantage over it is consumer brand pull and the top-tier redundancy stack.
- **Momenta** (reinforcement-learning end-to-end; BMW iX3 long-wheelbase 2026, 别克至境) and **DeepRoute/元戎启行** on Qualcomm SA8650 (~250,000 city-NOA cars delivered cumulatively, ~40% single-month share claimed 2025-10) — the "fast to fit, low cost" third-party path.
- **WeRide × Bosch WePilot 3.0** (single-stage end-to-end, **QNX, ASIL-D claimed**, L4-derived; 星途星纪元 ES/ET in production) — the closest foreign-partnered analogue to ADS's safety-posture argument.
- **OEM in-house**: XPeng 图灵/Turing + VLA (750–1500 TOPS, 11.98万 up), Li Auto 理想 VLA + Thor-U (700 TOPS), NIO 神玑 NX9031 (5 nm, in cars since 2025-03, 150,000+ units claimed), Xiaomi XLA, Geely-affiliated 千里科技 G-ASD (H9 L3 design, 5 LiDAR, dual Thor-U, Hangzhou city-wide L3 test plate covering 9,224 km²), plus 卓驭 (ex-DJI).
- Critically: **the first Chinese L3 approval went to an in-house stack (Changan 天枢), not to Huawei** — so "buy Huawei to get L3" is not established by the record.

**The actual trade:** with ADS you buy the fastest credible route to a differentiated, nationally-scaled L2/L2+ product and a supplier that already holds kernel-level ASIL-D and CC EAL5+ artefacts — and you hand over the interface, the OTA calendar and part of your brand. With Horizon/Momenta/DeepRoute you keep the interface and your data, and you own the consequences of the integration. For a Western assessor, the relevant asymmetry is that **Huawei's certified artefacts stop at the component layer**: the driving functions are certified nowhere, exactly as they are in every other L2 programme.

## 12. Open questions

1. Does an ADS-level (function-level, not kernel-level) ISO 26262 or ISO 21448 artefact exist anywhere? Needed: a TÜV certificate ID or a safety-concept summary from an OEM 公告 submission.
2. Is ADS 5 in mass production, and on which dated OTA to which model? Huawei markets it; no dated fleet OTA was found.
3. What is inside developer.yinwang.com's 文档 tree, and does it require an ecosystem-partner agreement (the SPA blocked enumeration)? Needed: authenticated capture of the doc catalogue plus its 用户协议.
4. What exactly is OpenChassis (2026-11-30) open *to*: actuator driver interface? E/E spec? Under what licence?
5. Is Huawei an AUTOSAR member (user/partner), and does any ADS-layer component claim AUTOSAR Adaptive conformance? Unverified here.
6. Which party is the type-approval holder for 极狐阿尔法S L3版, and what does its approval scope permit? Needed: MIIT 公告 entry + the approval document, not a Weibo post.
7. Yinwang equity table and per-OEM licence structure — no filing read at the study cut-off.
8. Ascend/MDC capacity and process node constraint on ADS ramp — unknowable from public material; would need supply-chain evidence.
9. 灵衢/UnifiedBus automotive status: any T/CSAE, CCSA or IEEE activity behind it?

**Conflicts with census records (reported here, register files not edited):**
- **SW-L02-010**: (a) "Pro = vision+radar no LiDAR in some markets" is contradicted by the shipped Pro definition, which is defined *by* the Limera in-windshield LiDAR-vision module (Gasgoo 2026-04-10, Chinese); (b) "192-line vs 896-line LiDAR is a clean version discriminator" does not hold — 896-line units appear across ADS 4 models (尚界Z7, 智界S7/R7 896线版, 问界M6, 岚图泰山Ultra) and Max is described with a 192-line main unit; (c) the record's `standards` and `certification` arrays are empty while six dated certification artefacts exist (§5); (d) the record's tier note omits that tiers differ by **licence/feature pack and redundancy architecture**, not only sensors.
- **L02-005**: "ADS 5 announced with 896-line LiDAR" mis-attributes the sensor — it is shipping in ADS 4-era vehicles; and the ADS 5 brand is live on Huawei's own product page as of 2026-12-26, so "announced" needs a status split (brand announced / tier production).
- **L02-026 (Yinwang)**: founding year is null; the developer portal's ICP record number **粤ICP备2024323366号** and ©2026 copyright prove the site is operated by Yinwang and are consistent with a 2024 establishment, but they are not a founding record — keep null rather than infer.
- **L02-038 (HIMA 五界)**: 尊界S800 and 尚界H5/Z7 are now **confirmed shipping models with prices**, so their maturity should rise from "reported partner attribution, unconfirmed" for the *programme* (the OEM attribution for 尚界/尊界 still rests on secondary Chinese coverage); separately, 五菱华境S carries ADS Pro standard-fit and sits outside the 五界 count — the alliance tally needs a second axis distinguishing HIMA brands from HI/component fitments.
- **SW-L02-046 (VPD/车位到车位)**: the record's "ADS 4 top tier is stated to support highway L3" is corroborated as a *vendor statement*; recommend labelling it "capability claim, region-gated, L3 approvals to date are Dec-2025 MIIT grants to 深蓝SL03 (in-house) and 极狐阿尔法S (ADS per secondary attribution)".
- **Unowned census claim**: a Huawei-ADS "Jeep"/Stellantis programme does not belong here — the discovered Chinese-market off-road name is 路虎 FREELANDER/神行者 (Jaguar Land Rover China), not Jeep. Any census row pairing Huawei ADS with "Jeep" should be corrected or re-sourced.

## Sources

Huawei / Yinwang primary (all Chinese-language; retrieved 2026-12-26 unless dated):
- [华为自动驾驶操作系统内核获车规功能安全ASIL-D认证 (2020-05-18)](https://www.huawei.com/cn/news/2020/5/aos-core-asil-d-certificate) — ASIL-D product cert (TÜV Rheinland), CC EAL 5+ 2019-09, and the explicit statement that ADS / mPower / MDC hold **研发流程和管理体系** (process/MS) ASIL-D certs.
- [安全优先：华为MDC 610设计通过ASIL D级功能安全评估 (2020-12-11)](https://www.huawei.com/cn/news/2020/12/huawei-passes-asild-certification-mdc-610-design) — TÜV SÜD design-review-pass report, review completed 2020-09-30, 160 TOPS, L3–L4 positioning.
- huawei.com MCU releases: 德国莱茵TÜV 全流程全要素 (management system + 量产产品 + 8 engineers) and [智能电动 车载MCU ASIL-D 产品认证 (2022-08-15)](https://www.huawei.com/cn/news/) — dates from the newsroom index; the first was not re-dated at the study cut-off (grade C).
- [auto.huawei.com/cn/ads — 华为乾崑智驾 ADS™ 5 "为自动驾驶而来"](https://auto.huawei.com/cn/ads) — ADS 5 branding live, plus the driver-assistance disclaimer quoted in §1 (page renders as a CSS shell to automated fetch; text recovered from the readable capture).
- [auto.huawei.com/cn/vehicle-models](https://auto.huawei.com/cn/vehicle-models) — Huawei's own 合作车型 list used for programme grading.
- [developer.yinwang.com 乾崑开发者社区](https://developer.yinwang.com/) — Yinwang self-description, five solution domains, 华为账号/W3账号 registration, gated 文档 tree, 粤ICP备2024323366号, QiankunCommunity@yinwang.com; SSR payload error blocked catalogue enumeration.
- [developer.huaweicloud.com 智能驾驶计算平台 MDC tech field](https://developer.huaweicloud.com/techfield/car/mdc.html) — public MDC description/forum/courses; packages gated behind support.huawei.com.

Trade press and secondary (Chinese unless noted):
- [华为乾崑ADS四大方案量产落地，细分市场智驾竞争格局初探 — Gasgoo/第一电动, 2026-04-10](https://m.gasgoo.com/news/70452943.html) — tier-by-tier sensor sets, named models and prices, ADS Pro/Max feature-pack pricing and promo dates, 53.2% 35万+ city-NCA share claim, competitor table (Horizon, Momenta, DeepRoute, WeRide×Bosch/QNX ASIL-D, XPeng/Li/NIO/Xiaomi/千里).
- People's Daily Weekly 2025-12-30 (Chinese) — first MIIT L3 market-access approvals: 深蓝SL03 (Changan 天枢), 极狐阿尔法S.
- cls.cn 财联社 (Chinese) — 46 深蓝 SL03 L3 vehicles on the road 11 days after approval.
- eastmoney-hosted industry PDF 2025-12-23 (Chinese) — 问界 11 L3 test plates; 岚图 ADS 4.0 highway-L3 slot.
- zhihu + Huawei IAS BU Weibo (Chinese) — BJ7001A61NBEV = 极狐阿尔法S L3版 with 乾崑智驾 ADS (single-chain attribution).
- ithome / qctt / ifeng 2026-11-30 (Chinese) — OpenChassis 智能底盘开放生态平台 launch, openness scope.
- Securities Times Network (STCN) ~2026-12-21 (Chinese), via census L02-047 — Yinwang 乾崑/星驰 dual-brand split; 靳玉志 L3-watershed framing at WIINTC 2026.

Internal cross-references: the L02 records (L02-005, L02-026, L02-038, SW-L02-008, SW-L02-010, SW-L02-036, SW-L02-046; several carried in `registers/corrections.json`); `studies/sdv/dossiers/D32-gb-corpus-what-it-requires.md` (GB 44495/44496/44497, GB/T 40429 — the regulatory frame ADS sits in); `studies/sdv/dossiers/D30-c-v2x-stack.md` (cooperative sensing, which ADS does not depend on).

## Machine-readable summary
```yaml
id: D29
record: SW-L02-010
artifact: Huawei Qiankun ADS (乾崑智驾)
owner: Yinwang Intelligent Technology Co., Ltd. (深圳引望) under Huawei IAS
layer: L02
buildable: "no"   # quoted: bare `no` parses as boolean in YAML 1.1
buildable_note: closed vendor stack; no public SDK or interface control document; MDC software behind support.huawei.com, Yinwang docs behind developer.yinwang.com registration
evidence_grade: B
certification_artefacts:
  - {date: 2019-09, subject: ADS OS kernel, scheme: "CC EAL 5+", assessor: not named, type: product-evaluation, ref: huawei.com/cn/news/2020/5/aos-core-asil-d-certificate, cert_id: not published}
  - {date: 2020-05-18, subject: "ADS OS kernel incl. virtualisation", scheme: "ISO 26262 ASIL-D", assessor: "TUV Rheinland", type: product-certification, ref: huawei.com/cn/news/2020/5/aos-core-asil-d-certificate, cert_id: not published}
  - {date: 2020-05-18, subject: "ADS / mPower / MDC platform", scheme: "ISO 26262 ASIL-D", assessor: "TUV", type: process-and-management-system, cert_id: not published}
  - {date: 2020-12-11, subject: "MDC 610 system design", scheme: "ISO 26262:2018 ASIL-D", assessor: "TUV SUD", type: design-review-pass-report, ref: huawei.com/cn/news/2020/12/huawei-passes-asild-certification-mdc-610-design, cert_id: not published}
  - {date: 2022-08-15, subject: "mPower vehicle MCU", scheme: "ISO 26262 ASIL-D", assessor: "TUV SUD", type: product-certification, cert_id: not published}
conformant: true
cert_refs_found: ["TUEV Rheinland - ISO 26262 ASIL-D certification of the ADS OS kernel incl. virtualisation, 2020-05-18 (ref: huawei.com/cn/news/2020/5/aos-core-asil-d-certificate); cert_id not published", "TUEV SUD - ISO 26262:2018 ASIL-D design-review pass report for the MDC 610 system design, 2020-12-11 (ref: huawei.com/cn/news/2020/12/huawei-passes-asild-certification-mdc-610-design); cert_id not published", "TUEV SUD - ISO 26262 ASIL-D product certification of the mPower vehicle MCU, 2022-08-15; cert_id not published", "Common Criteria EAL 5+ evaluation of the ADS OS kernel, 2019-09; assessor not named in the source; cert_id not published", "ISO 26262 ASIL-D process-and-management-system certification of the ADS / mPower / MDC platform, 2020-05-18, assessor written as 'TUV' only; cert_id not published", "no certificate or report identifier is published for any Huawei Qiankun ADS artefact (checked 2026-12-26), and no ADS driving-function-level certificate (as opposed to kernel/MCU/platform) exists in public material"]
certified: partial   # kernel/MCU/product-level only; ADS driving functions are not certified
compatible: false    # no published interoperable interface or profile conformance statement
standards: ["ISO 26262:2018", "ISO/IEC 15402 (CC EAL 5+)", "GB/T 40429-2021 (frame, via OEM)", "GB 44495/44496/44497-2024 (frame, via OEM)", "Huawei Lingqu/UnifiedBus (proprietary, no SDO status found)"]
licence_model: closed vendor stack; OEM programme agreement (not public) + per-vehicle end-user feature packs (ADS Pro 12,000 RMB one-time promo, 2,499/yr, 249/mo; ADS Max 36,000 list less 20,000 OEM subsidy) with lifetime-free bundling at the volume end
adoption: in-production
adoption_grade: in-production
adoption_note: multi-brand shipping (AITO/Luxeed/Stelato/Maextro/Shangjie, Avatr, Deepal, Voyah, Wuling Huajing S); L3 confirmed only via Dec-2025 MIIT approvals, Huawei attribution of the Arcfox unit is secondary
lock_in: high
safety_grade: L2 assistance by Huawei's own disclaimer; tier Ultra claims region-gated highway L3
languages_read: [zh-CN, en]
key_gap: no certificate identifiers published; no public interface control document; ADS 5 production status undated
open_questions:
  - ADS function-level (not kernel) safety or SOTIF artefact
  - ADS 5 dated mass OTA and model list
  - developer.yinwang.com document catalogue and partner-agreement terms
  - OpenChassis scope and licence
  - Huawei AUTOSAR membership and Adaptive conformance
  - type-approval holder and scope for the L3-approved Arcfox Alpha S
  - Yinwang equity table and per-OEM licence structure
  - Ascend/MDC supply capacity constraint
```
