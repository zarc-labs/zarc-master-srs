# C-V2X in China — direct communication stack and the vehicle-road-cloud standard set

**Layer** L10 + L12 (census layers) · **Census records** SW-L10-016, SW-L12-066 (+ entity L12-065 CCSA; cross-refs L12-062 SAC/TC114, L02-027 Thundersoft) · **As of** 2026-12-26 · **Confidence** high on regulatory/spectrum facts (primary Chinese notices), high on city-level deployment evidence (dated trade reporting), medium on standards-content claims (texts are closed)

Record language note: essentially all evidence here is **Chinese-language primary or trade material**; the English-language V2X literature (5GAA, ETSI) does not cover the Chinese app-layer or platform standards.

## 1. What it actually is

Two objects are habitually merged in English coverage; they must be kept apart.

**(a) The radio/protocol stack.** "C-V2X 直连通信" is sidelink PC5 communication in the **5905–5925 MHz** intelligent-transportation band, built on 3GPP **LTE-V2X (Release 14/15)** with a Chinese application layer. It is a licensed-spectrum technology whose use is governed by MIIT's radio regulator, not by an automotive standards body alone. The deployed mode in China today is LTE-V2X PC5; **NR-V2X (Release 16+/17 sidelink) is not yet authorised in that band** — see §2.

**(b) The 车路云一体化 ("vehicle-road-cloud integration") architecture and its standard set.** This is China's distinctive contribution: a three-layer system in which roadside units (RSU) plus multi-access edge computing (MEC) perceive the road, a **city-level 云控基础平台** (cloud-control foundation platform) fuses and distributes it, and the vehicle consumes it over both PC5 and the cellular uplink (Uu). It is an *infrastructure programme with a standards tail*, funded by municipal tenders, not a purchasable product.

Consequence for engineering diligence: **there is no single owner of the "C-V2X stack."** Radio origin and standards leadership sit with 中国信科/大唐 (CICT/Datang — the LTE-V2X proponent lineage; 陈山枝 of 中国信科 remains its most senior public advocate, quoted in 经济参考报/Xinhua 2025-08-14), application-layer messages with 中国汽车工程学会 (CSAE, T/CSAE series), radio/network-layer industry standards with CCSA (YD/T series, census L12-065), the trust root with 中国信通院 (CAICT) on behalf of MIIT, and the cross-industry coordination with 国汽智联 CICV. The vehicle-side product is a **module + protocol-stack library + certificate client**; the roadside-side product is an RSU/MEC box plus a platform contract.

## 2. Version and release reality — the spectrum decision is the gate

The answer to "which regulator decision gates deployment" is a single date sequence:

| Date | Instrument | What it did |
|---|---|---|
| **2018-10** (工信部无〔2018〕203号) | 《车联网（智能网联汽车）直连通信使用5905-5925MHz频段管理规定（暂行）》 | China was, in MIIT's own framing, **the first in the world** to allocate 20 MHz of dedicated spectrum for C-V2X direct communication (roadside, on-board and portable devices). Band aligned with the international 5.9 GHz ITS band, i.e. deliberately interoperable in spectrum even where messages are not. |
| 2020-08 | First **频率使用许可** issued to an enterprise (启明信息, FAW-affiliated IT arm) | Spectrum use requires a per-entity licence — the licence holder is the deployment operator/integrator, not the car buyer (中国证券报 2020-08-07). |
| 2022-08-19 | MIIT statement on the industry | 5G-V2X frequency planning is at the level of **"适时开展…研究"** — i.e. *no* NR-V2X band decision had been made (北京日报). |
| **2024-12-18** | 《国家无线电办公室关于进一步明确车联网直连通信无线电发射设备有关技术要求的通知》 (工信部无线电管理局 / 国家无线电办公室, published on miit.gov.cn 2024-12-18) | Channel plan changed from a **single 20 MHz** configuration to **10 MHz or 20 MHz** options: on-board/portable devices may use **5905–5915 MHz or 5905–5925 MHz**; roadside devices **5915–5925 MHz or 5905–5925 MHz**. Stated purpose: flexibility, spectral efficiency, interference resilience, and "为产品研制、规模部署、应用推广提供更多选择". |

Reading of that record: as of 2026-12-26 China has **widened the channel options inside the same 20 MHz and still has not opened a new NR-V2X band**. The 10 MHz split is what a deployment needs to run roadside and on-board links concurrently, so the 2024 notice is the enabling artefact for denser RSU reuse — but **the deployment ceiling remains LTE-V2X PC5**, and the census framing of "LTE-V2X PC5 / 5G NR sidelink" overstates the current regulatory position (§12).

For contrast (needed because pass 1's other layers cite it): the **US FCC** decision to make C-V2X the sole technology in the 5.9 GHz band took effect **2025-02-11**, ending the DSRC/802.11p path; NHTSA had already withdrawn its V2V DSRC FMVSS proposal in Nov 2023. The **EU** still legally recognises ITS-G5 while shifting to C-V2X. So all three regions now point at C-V2X in the same band — and the divergence is entirely at the message/platform/security layer (§4).

## 3. Interfaces a developer touches

- **Vehicle side:** a C-V2X module (Qualcomm 9150-lineage or Chinese silicon) exposed by AT-style/vendor SDK, plus a **V2X protocol stack library** implementing the T/CSAE message set — the practical deliverables are the ASN.1 encodings for BSM/RSM/MAP/SPAT-type messages, the positioning input, and the certificate client. Named vendors with a full stack: **星云互联 Starneto** (Beijing, founded 2015, Tsinghua smart-road lineage, self-described 国内车路协同 C-V2X 领域全栈技术服务商 offering 通信终端 + 软件, product name 星钥 V2X 协议栈), **华砺智行** (Wuhan), **移远 Quectel** modules (participated in the 四跨 inter-op demonstrations with multiple production models, 2021-10), **中信科智联** (CICT subsidiary, won roadside lots), **东软睿驰**, **经纬恒润**. RSU/OBU suppliers visible in tenders: 万集科技, 金溢科技, 高新兴, 千方科技, 中科创达 (Thundersoft — census L02-027, here appearing as a *roadside-sensing* bidder), 速腾聚创 (lidar).
- **Roadside side:** RSU + MEC + camera/radar fusion, with the **platform–RSU data interface** now standardised and testable (YD/T 7143-2026, and a C-V2X abnormal-behaviour management interaction protocol test method listed by CCSA on 2026-11-27).
- **Cloud side:** city 云控基础平台 contracts (e.g. 上海车云数据科技有限公司 won the 2025 Jiading O&M lot; 之江/城投-type platform companies elsewhere), increasingly signed by a *platform company* per city — hence the **应用试点城市平台公司联盟 first working meeting, Beijing 2026-05-26** (CICV news list).
- **Security side:** SCMS integration — 根CA / 中间CA / 注册CA / 假名CA / 应用CA chain, with 假名证书 rotation (products from 卫士通/infosec, 北京数字认证 bjca). This is the most under-estimated integration cost and the one with no Western analogue at scale.
- **What is not available:** no open reference stack, no public conformance test suite free of charge, and the standards texts themselves sit behind CSAE/CCSA membership or paid channels (same access problem as the GB corpus — see D32). Pass 1's finding that "every other layer cites the Chinese corpus and none can read it" applies here too: the message-level field tables were **not** readable at the study cut-off; §4 statements about content are therefore reconstructed from the standards-designation list, test-method titles and Chinese secondary technical material, and are labelled as such.

## 4. Standards and conformance — what the Chinese texts require that ETSI ITS does not

The Chinese set is **not** a translation of ETSI EN 302 663 / EN 302 637 (CAM/DENM/IVIM/MAAP + GeoNetworking + BTP). Five structural additions, each traceable to a dated artefact:

1. **A mandatory cloud layer.** ETSI ITS is an ad-hoc, vehicle-to-vehicle/vehicle-to-infrastructure message system with no normative platform. China makes the **城市级云控基础平台** a pilot requirement with a defined architecture — "分层解耦、跨域共用" — that must connect vehicle, roadside, MEC and other traffic/urban-management platforms (MIIT 解读 of the pilot notice, 2024-01-19; 重庆 draft plan repeats the same phrase, 2025-07). Platform-level cybersecurity then gets its own national standard: **GB/T 47324-2026 《车联网平台网络安全防护要求》, published 2026-03-31, effective 2026-10-01** (SAMR openstd record).
2. **Roadside-sensing object messages rather than event advertisements.** The Chinese application layer (T/CSAE 53-2020 第一阶段, 135 pages, dated 2020-12-21 in the CSAE catalogue; T/CSAE 157-2020 第二阶段) carries roadside-derived safety/information messages (RSM/RNPM/MAP/SPAT/TSM family) designed so the **infrastructure's fused perception object list** reaches the car. ETSI has no equivalent object-list-from-the-road message type; its CAM/DEM are self-originated.
3. **Signal-infrastructure connectivity as a numeric obligation.** The pilot requires **traffic signal controllers and traffic signs/markings联网率 ≥90%** and full communications coverage in the pilot cities, with 100% of pilot-operating vehicles fitted with C-V2X OBU and new-vehicle fitment targets of 50% (解读, 2024-01-19). SPAT/MAP in ETSI is an optional service; here it is a KPI.
4. **Uu + PC5 coordinated operation.** CCSA's group standard **T/CCSA 961-2026 《车联网系统中Uu和PC5协同技术要求》** (CCSA 团体标准 list, seen 2026-12-26) normalises using the cellular network *together with* direct mode — network-assisted scheduling/handover of sidelink. ETSI ITS-G5 has no Uu concept at all; 3GPP Rel-16/17 V2X does, but the Chinese text is where it becomes a deployment requirement.
5. **A national identity/trust regime, with cross-city mutual recognition as an explicit task.** MIIT ran a dedicated **车联网身份认证和安全信任试点** (办公厅 notice, 2021-06; technical guide 1.0 covering 车与云/车与车/车与路/车与设备, 2021-09), and CAICT operates the **工信部车联网安全信任根管理平台** which issues and maintains the trusted root certificate list to enable cross-enterprise, cross-region mutual recognition (CAICT service pages, 2020-11-26 and 2021-04-29, the latter claiming **100+ enterprises served** — the census rightly flags this number as stale, since the source page dates to 2021). The pilot's item 7 repeats it as an obligation: 健全 C-V2X 直连通信身份认证基础设施, certify roadside devices and vehicles into the network, support 跨车型、跨城市互联互认互通. National-crypto (SM-series) certificate chains are the practical form — an artefact ETSI/US stacks do not require.

The deployable designator list is **车路云一体化标准体系及应用试点推荐标准清单** published through CICV (2025-03-06; census SW-L12-066 already cites it, and it is the single best artefact showing which CCSA + TC114 items are actually designated — organised by category numbers such as 网联功能与应用 630 / 协同预警功能 631 → T/CSAE 53-2020, T/ITS 0058-2020). The copy at the CICV file URL 404'd on 2026-12-26 — the list exists and is cited, but **its full text could not be re-read at the study cut-off**; field-level claims should stay graded B.

Conformance vocabulary: module and RSU vendors claim **conformant** to the YD/T and T/CSAE items; the 四跨 / 新四跨 inter-op campaigns demonstrate **compatible** across vendors; nothing here is **certified** in a functional-safety sense, and there is **no public conformant-product registry** (the census's own finding, unchanged by this pass).

## 5. Certification and safety posture

What actually gates market placement for the radio, in order:
- **型号核准 (SRRC-type radio approval)** and network-access testing for the发射设备; the 2018 rules plus the 2024-12-18 technical-requirements notice are the conformity baseline the equipment must satisfy.
- **Vehicle type approval (公告)** for the car, with the V2X terminal as an on-board component — the cybersecurity/software-update/DSSAD obligations are GB 44495/44496/44497-2024 (reconstructed in D32); V2X itself is not a type-approval function in China.
- **Frequency licence** per operating entity (启明信息 precedent, 2020-08).
- **Certificate/CA enrolment** against the MIIT trust root, with 假名证书 rotation.
- No ISO 26262 / ISO 21448 / safety certificate specific to V2X functions was found from any Chinese vendor at the study cut-off, and none is required. **Assessor + certificate number + date: not applicable/not published** — the honest statement is that V2X in China is a *conformance-and-authorization* regime, not a safety-certification regime. Cooperative functions remain assistance-level; no regulator document reviewed here attributes an autonomous-driving safety credit to infrastructure.

## 6. Hardware and OS reach

- **Silicon/Modules:** Qualcomm 9150 C-V2X chipset was integrated by ~11 module vendors from 2018 (Chinese/EET-China material, 2020-04-01); Chinese alternatives come from the CICT/Datang lineage; ZTE's R16 5G module ZM9300 with in-house S1V chip supports 5G + C-V2X dual mode and is reported in 2024 volume (secondary, 2025-08-12). Huawei participates on the network/5G-A side rather than as the PC5 module supplier of record.
- **Network:** 2025-05 上海联通 built, in 嘉定/杨浦, the claimed largest domestic 5G-A "双20" vehicle-network demonstration area — **20 ms one-way end-to-end latency and 20 Mbps uplink per user** (7its, 2025-08-04). This is the practical evidence that the Chinese deployment is 5G-A + C-V2X, not NR-V2X.
- **Roadside:** RSU + MEC + camera/radar suppliers as listed in §3; 金溢科技 reports a **RISC-V based** vehicle-road-cloud pilot in 雄安新区 in 2025 with roadside cameras and MEC (zhihu industry digest — grade C, vendor-sourced).
- **Vehicle OS reach:** no vehicle-OS-level integration is specified by the standards; the V2X stack is a service on the connectivity domain controller. Nothing found ties it to any Western foundation OS (QNX/AGL/Android Automotive) either way — treat as vendor-neutral middleware, with the qualification that the security client is Chinese-CI-specific.

## 7. Licensing and commercial terms

No FRAND-style licence regime applies; the standards are Chinese national/industry/group documents, generally requiring purchase or membership to read (the access problem). The money moves through **infrastructure tenders and municipal platform companies**, not per-unit software licences. Concrete, dated numbers (all Chinese sources; 赛文交通网 2025-08-04 unless noted):
- 长春: **127 亿元** committed over the three-year pilot, plus a 17.1 亿元 project scope (≈400 intelligent intersections, 5,877 pure-vision sensing points, 1,300 signal controllers, 12,500+ connected vehicles retrofitted, three-tier cloud platform with 8 application systems, 360 km HD map, 1,900 km transmission network); partners signed: 中国一汽, 中国移动, 国汽智联 CICV.
- 桐乡: ≈**3.96 亿元** fusion-sensing project (2025-06). 广州 (海珠): **2.3 亿元**, ~200 intersections, 500 km, 2,000 vehicles with V2X terminals.
- 上海 (嘉定) 2025 O&M contract: **2,050 万元** for **287 intelligent intersections** plus the city-level digital-twin cloud platform — the rare *recurring* O&M figure, and the reason 十堰 matters below.
- Unit economics: an intelligent intersection retrofit still costs **数十万元** each (西部智联 褚文博, in 经济参考报/Xinhua 2025-08-14); sell-side sizing put the first-batch city roadside infrastructure at **317–528 亿元** (dfcfw 2024-08-05) and RSU revenue at ≤91 亿元 in 2025 rising to 378 亿元 by 2030 (国联证券 via fxbaogao, 2024-07).
- **Terminations are part of the record:** 十堰 published a vehicle-road-cloud **concession (特许经营) tender in 2025-01 and cancelled it in 2025-02** citing changed construction content and method; Beijing's flagship "4.0" new-infrastructure project, tendered 2024-05, slipped into 2025 with only the survey packages awarded by 2025-05.

## 8. Adoption evidence (dated, by city/corridor)

Baseline the ministry itself published: as of **end-2023** — 17 national test demonstration zones, 7 C-V2X 先导区, 16 双智 (city-infrastructure + ICV) pilot cities, 22,000+ km of open test roads, 5,200+ test plates, 88 million km cumulative test mileage (MIIT 解读 2024-01-19); by 2024-07 the same tallies had grown to 32,000+ km and 7,700+ plates (cls.cn 2024-07-03). Pilot period for the 20 cities: **2024–2026** (工信部联通装〔2023〕268号; list notice 工信部联通装函〔2024〕181号, dated 2024-07-01).

Vehicle-side reality, which is the number that matters:
- CAICT 车联网白皮书 (2023-01): **20+ production models** with C-V2X direct communication fitted, some standard across the range — **红旗 E-HS9, 高合 HiPhi X, 蔚来 ET7** named.
- 佐思汽研 (2024-05): **2023 passenger-car C-V2X pre-installation rate ≈1.2%, >270,000 vehicles**, with the scale-up window projected 2026–2027.
- L2 辅助驾驶 new-vehicle penetration **>57%** (经济参考报 2025-08-14) — i.e. single-vehicle intelligence is being fitted roughly **50× faster** than the radio that the integration architecture needs.

Infrastructure-side, 2025 evidence (赛文 2025-08-04; Xinhua/经济参考报 2025-08-14):
- **北京亦庄/经开区**: 600 km² contiguous (3.0 phase complete by end-2024, covering 经开区+通州+顺义), 车路云网图 five systems, **30+ OEMs with 800+ autonomous vehicles**, citizen hailing via app in normal use; 4.0 plan = "北京环" >2,000 km² across 12 districts; 《北京市自动驾驶汽车条例》 effective **2025-04-01**.
- **长沙**: 486 RSU + ~1,900 sensing devices, 200 km² open roads + 100 km smart highway, 1,107.1 km test roads; 岳麓 high-tech zone targeting full intersection coverage by 2027.
- **武汉/经开区**: 3,487 km city-wide open test roads (>3,000 km², 13 districts), 669.6 km in the development zone, 582 signalised intersections with cooperative functions; 2025-01 first "可信数据验证" activity putting **48 schemes across 10 scenarios** through real roadside validation with mainstream OEMs.
- **重庆**: 高新区 ~50 km continuously sensed urban road, **1,200+ connected vehicles**, cloud platform + 9 application systems; 2025-07 draft plan targets **600 sensed intersections and 2,500 km and >20,000 OTA-upgraded cooperative-warning vehicles by 2027**.
- **鄂尔多斯** (only north-west dual pilot): 300 autonomous heavy trucks on 8 freight routes, 182 mining trucks in 28 open-pit mines, 70 robotaxis, ~2,000 roadside units, local compute; plus local legislation drafting.
- **福州**: 120 km² / 150 intelligent intersections in phase 1; 9 test entities, 22 plates. **济南起步区**: 2026 target of 100 unmanned delivery vehicles with **100% OBU + vehicle digital-identity certificate** fitment. **深圳**: 2025-06 released its 车路云 system results (supervision platform 1.0, AVP 2.0, "4+3" platform体系). **南京**: first pilot city with a three-year plan (2025-01): 3,777 intersections networked, 500 sensing-covered, 46 demo scenarios by 2025-09. **海口-三亚-琼海**: 1,950 km² + 1,230 km of highway/tour road open. **成都**: 2025-06 published China's first 自动驾驶公交 车路云 系统联调导则 white paper.

Grade for the YAML: the radio is **in-production** (named mass models, dated fitment statistics) but at ~1% pre-installation; the *roadside/cloud* half is **announced-to-in-production per city**, and the system-level value case is unproven. There is **no evidence of a Chinese C-V2X stack shipping outside China**, and no foreign-market programme.

## 9. Lock-in mechanics

`lock_in: medium` for the vehicle radio, **`high` for the market** — and the lock-in is regulatory, not proprietary:
1. **Spectrum band decision** gates any product (2018 rules + 2024-12 channel plan + per-entity licence).
2. **Certificate regime** (MIIT trust root, national-crypto CA chain, 假名证书 lifecycle) makes the security stack non-portable and binds a car's V2X identity to Chinese CAs.
3. **Map/positioning compliance** — HD-map review and 时空数据 management are explicitly part of the pilot (上海's 2025-03 审图 project, 高精地图技术审查; 自然资源部 as a co-issuer of the pilot) — this structurally excludes foreign map providers and binds the vehicle to a Chinese data pipeline.
4. **Per-city platform fragmentation**: 经济参考报's own complaint is that 各城市路侧设备接口、通信协议不兼容, so every OEM integration is a city-by-city project; the 2026 platform-company alliance is the attempt to fix it.
5. **Positive-sum note for diligence:** because the app layer derives from 3GPP and shares ASN.1 DNA with ITS, a global platform can carry a Chinese variant as a build target — the cost is the message/security/data-compliance triple, not the silicon.

## 10. Integration risk and known failure modes

- **Demand-side void.** The ministry's own diagnosis: 智能化道路基础设施投资模式与建设标准不清晰、车辆智能化与网联化相互赋能效果不明显、跨行业跨领域融合不充分 (解读, 2024-01-19), and a year into the pilot, "应用落地不够、车企参与不足、商业模式不清" (经济参考报 2025-08-14): OEM data not flowing into cloud platforms, weak user perception, low fitment on buses/taxis, funds carried by government/城投 with little private capital, 数据增值服务 not at scale, no 智慧路网运营商 class of operator.
- **Utilisation vs build.** Concrete symptom: 长沙 has 486 RSU for 200 km² while its connected-vehicle base is dominated by test fleets; 十堰 cancelled its concession tender outright; Beijing's flagship project slipped ~a year after a policy adjustment.
- **Chicken-and-egg is asymmetric now that single-vehicle intelligence improved**: an ADS stack with 896-line LiDAR and end-to-end models (see D29) substitutes for much of what cooperative perception was supposed to buy, which is precisely why 中国信科's own recommendation is to spend narrowly ("精准投资, 优先在事故高发路段、高速匝道部署") and to force **营运车辆前装** — commercial fleets first, not private cars.
- **Programme risk for a Western assessor**: the architecture has no export market; a stack built to it cannot be reused in EU (ITS-G5/C-V2X + EN 303 926) or US (CPST messages, now C-V2X-only band) without re-engineering the app layer and the whole security chain.
- **Not established at the study cut-off**: whether any *consumer* production car in 2026 actively uses cooperative features (as opposed to carrying the hardware); which city's platform has actually consumed OEM data at scale; per-module BOM cost.

## 11. Alternatives and the actual trade

- **Single-vehicle intelligence (the incumbent winner):** Huawei ADS tiers, XPeng VLA, Li Auto, NIO, Xiaomi — see D29. It needs no municipal capex, ships nationally, and its OTA cadence is controlled by one vendor instead of 20 city platform companies.
- **ETSI ITS-G5 / EU C-V2X** — for a vehicle selling in Europe: EN 303 926 radio, CAM/DENM/SPATEM/MAP/IVIM, no cloud layer, no national crypto. Different standards, same band.
- **US CPST 1.0/2.0 over C-V2X** (5GAA/SAE) post-FCC-sunset — message-layer divergence again.
- **Where the Chinese architecture genuinely wins:** city-scale operations where the OEM stack cannot reach — signal priority/GLOSA for bus and freight fleets, mine and port automation (鄂尔多斯's 182 mining trucks), unmanned delivery/sanitation (济南, 深圳, 长沙), and accident-blackspot/ramp coverage where per-vehicle sensing is worst.
- **The actual trade for an OEM:** fitting C-V2X buys (a) eligibility in the 20 pilot cities' commercial-fleet and demo programmes, (b) future L3 conditional-approval friendliness and (c) data access to signal/road events — and costs a module, a certificate-operations burden, per-city integration, and Chinese data-compliance machinery, in exchange for a today-measurable benefit of roughly "warning messages a good camera system already provides".

## 12. Open questions

1. **NR-V2X band decision** — has any 2026 instrument opened a wider/different band or a Rel-16/17 sidelink mode for automotive? Not found; MIIT's 2022 "适时开展研究" remains the latest positioning evidenced from public material. This is the gating artefact.
2. Full text of T/CSAE 53-2020 / 157-2020 field tables (message IDs, ranges, cycle times) — closed; needs CSAE membership.
3. Whether the 2024-12-18 10 MHz option has actually been *used* in any 2025–2026 tender spec (evidence of OBU operating 5905-5915 while RSU uses 5915-5925).
4. Consumer-facing cooperative features in 2026 production cars (beyond fleets) — need OEM feature lists + an owner's manual, not vendor decks.
5. 2026 mid/pilot-end evaluation results for the 2024–2026 pilot window (the notice requires annual city reports by end-March; the reports are not published).
6. Whether a public conformant-product registry exists for YD/T 3400-series items (census said no; still no).
7. Module BOM cost and per-intersection total cost of ownership trend.

**Conflicts with census records (reported, not edited):**
- **SW-L10-016** is titled "LTE-V2X PC5 / **5G NR sidelink**". The Chinese regulatory record supports LTE-V2X PC5 only; 5G-V2X frequency planning was still framed as a study as of 2022-08, and the 2024-12-18 instrument adjusts **channel bandwidth inside the existing 5905–5925 MHz** without authorising an NR band. Recommend the record state "LTE-V2X PC5 deployed; NR-V2X spectrum not allocated (MIIT study)".
- **SW-L10-016** lists `3GPP Rel-14+`, ETSI ITS-G5, SAE J2735/CPST, and "China CVIS/GB C-V2X messages" as standards, but omits the two Chinese-specific architectural layers that actually differentiate the stack: the **cloud-control platform** and the **Uu+PC5 coordination** standard (T/CCSA 961-2026), plus **GB/T 47324-2026** for platform cybersecurity. Recommend adding the dated 2026 items.
- **SW-L12-066**: the record's YD/T citation is limited to "3400 series"; CCSA's own pages as of 2026-12-26 additionally list **YD/T 7143—2026** (platform↔RSU data interface protocol test method) and a **车辆C-V2X异常行为管理交互协议测试方法** item dated 2026-11-27, and **T/CCSA 961/962-2026** group standards. Also the record says "no public conformant-product registry was located" — that still holds (grade the record's compliance claim as vendor-asserted). The 100+ enterprise CAICT figure should stay marked stale (source page dated 2021-04-29).
- Spectrum dates: any census text implying the band was allocated in **2018-11** should be reconciled — MIIT's own 2024 write-up dates the 管理规定 to **2018-10**, while publicised coverage runs 2018-10-23 (people.cn) and 2018-11-13 (people.cn/CAICT, "拟规划"/release). Prefer "October 2018 (工信部无〔2018〕203号), publicised through November 2018".
- Cross-layer note: **L02-027 Thundersoft** appears in this corpus as a *roadside sensing equipment* tender candidate (21jingji 2024-07-31), not only as a cockpit software vendor — worth reflecting in the L02 record's role description.

## Sources

Chinese-language primary/regulatory:
- 《车联网（智能网联汽车）直连通信使用5905-5925MHz频段管理规定（暂行）》工信部无〔2018〕203号 — full text mirror: [waizi.org.cn](https://www.waizi.org.cn/doc/45718.html), [shanghaiinvest.com](https://www.shanghaiinvest.com/cn/viewfile.php?id=13344); official commentary [CAICT 2018-11-13](https://www.caict.ac.cn/xwdt/hyxw/201811/t20181113_188647.htm), [people.cn 2018-10-23](http://auto.people.com.cn/n1/2018/1023/c1005-30357391.html).
- **2024-12-18 通知** (国家无线电办公室, channel plan 10/20 MHz) — [中国证券报·中证网 2024-12-18](https://jnzstatic.cs.com.cn/zzb/htmlInfo/a170659e1b3447ddb0145da3ac42d9ad.html); [财联社 2024-12-18](https://www.cls.cn/detail/1893315).
- 2022-08-19 MIIT on 5G-V2X frequency study — [北京日报](https://xinwen.bjd.com.cn/content/s62ff711ee4b07333817380a3.html).
- Pilot notice + list: [五部门名单通知 工信部联通装函〔2024〕181号 (2024-07-01), republished 2024-07-04](https://www.ncsti.gov.cn/kjdt/tzgg/202407/t20240704_170320.html); [官方解读 2024-01-19](https://www.ncsti.gov.cn/zcfg/zcjd/202401/t20240119_147563.html); [CCTV 经济 2024-07-03](https://jingji.cctv.com/2024-07-03/ARTI24eZYhw1aPFkR1hmAhHT240703.shtml); [新华网 2024-07-03](http://www.news.cn/auto/20240703/ad8dea6cf6e541e3930d5a67e965aae1/c.html); pilot period 2024–2026 [上海市规划资源局转载 2024-01-18](https://ghzyj.sh.gov.cn/hyxw/20240118/694a84ecd4534100a6c9c36228b2eef8.html).
- 2021 身份认证和安全信任试点 notice — [policy.mofcom mirror](https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=89857); [技术指南1.0 commentary 2021-09-24](https://www.secrss.com/articles/34604); CAICT [车联网安全信任根管理平台](https://service.caict.ac.cn/ywjs/202011/t20201126_1324.html) and [C-V2X安全通信技术验证服务 2021-04-29](https://service.caict.ac.cn/jpal/202104/t20210429_2994.html).
- Standards catalogues: [CCSA 团体标准 list (T/CCSA 961-2026, 962-2026)](https://www.ccsa.org.cn/ttbz/); [CCSA 行业标准 page (YD/T 7143—2026; 车辆C-V2X异常行为管理… 2026-11-27)](https://www.ccsa.org.cn/txhb/); [GB/T 47324-2026 record](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=90F36FFBED2E85627B648B837A522527); [T/CSAE 53-2020 catalogue entry](http://zhishi.sae-china.org/ppt.html?id=3650) and standard front matter [c-its.org.cn PDF](https://c-its.org.cn/Uploads/ueditor/file/20200924/5f6c49a25a13c.pdf); [车路云一体化标准体系及应用试点推荐标准清单 (2025-03-06, CICV) — URL 404 on 2026-12-26](https://mgr-api.china-icv.cn/profile/upload/2025-03-06/6fb33a64-2a2e-44a0-9f62-7d139411898f.pdf); [CICV 车路云一体化 news index (2026-05-26 platform-company alliance)](https://www.china-icv.cn/integration.html).

Chinese trade/secondary:
- 经济参考报 via 新华网, 2025-08-14: [应用落地不够、车企参与不足、商业模式不清](http://www.news.cn/fortune/20250814/cf760424ac35498b854a2051e5d2e4d9/c.html) — L2 penetration >57%, 北京 600 km²/30+ OEMs/800+ vehicles, 重庆 50 km/1,200 vehicles, quotes from 蘑菇车联, 西部智联, 西部车网(重庆), 中国信科, 中国汽车工程学会.
- 赛文交通网, 2025-08-04: [车路云试点一周年：20城的蜕变与新局](https://www.7its.com/?m=home&c=View&a=index&aid=28530) — per-city projects, amounts, dates, named winning bidders, 十堰 termination, 上海 "双20" 5G-A.
- CAICT 车联网白皮书 (2023-01 PDF) — 20+ production models, 红旗E-HS9/高合HiPhi X/蔚来ET7 standard-fit.
- 21世纪经济报道 2024-07-31 (roadside lot bidders incl. 中信科智联, 万集, 中科创达); 国联证券 RSU report via fxbaogao (2024-07); 东方财富 sell-side 2024-08-05 (317–528 亿元); 瞭望 2024-09-10; 佐思汽研 figures via db.shujubang (2024-05-17); 星云互联 brand profile (chinapp); 移远 四跨 coverage (eeworld 2021-10-23); 中国证监报/cnstock 启明信息 frequency licence (2020-08-07).

Internal cross-references: the L10 record SW-L10-016 and the L12 records SW-L12-066, L12-065 (SW-L10-016 and SW-L12-066 carried in `registers/corrections.json`); `studies/sdv/dossiers/D32-gb-corpus-what-it-requires.md` (GB 44495/44496/44497 and the 公告 mechanism that the V2X terminal rides in); `studies/sdv/dossiers/D29-huawei-qiankun-ads.md` (the single-vehicle alternative that competes with this architecture).

## Machine-readable summary
```yaml
id: D30
record: SW-L10-016
artifact: Chinese C-V2X stack (5905-5925MHz PC5 direct communication) + vehicle-road-cloud standard set
owner: no single owner — MIIT radio regulator (spectrum), CCSA (YD/T radio/network), CSAE (T/CSAE messages), CAICT (trust root), CICV (cross-industry coordination), CICT/Datang (radio lineage)
layer: L10 + L12
buildable: conditional
buildable_note: hardware and modules are purchasable; standards texts are not openly readable and every cloud-side interface is a per-city contract; certificate/CA integration is mandatory
evidence_grade: B
cert_refs_found:
  - "工信部无〔2018〕203号 (5905-5925MHz 管理规定, 2018-10)"
  - "国家无线电办公室 通知 2024-12-18 (10/20MHz channel configuration)"
  - "工信部联通装〔2023〕268号 pilot notice; 工信部联通装函〔2024〕181号 20-city list (2024-07-01)"
  - "GB/T 47324-2026 (platform cybersecurity, effective 2026-10-01)"
  - "no V2X functional-safety certificate exists; 四跨 inter-op is compatibility demonstration only"
conformant: vendor-claimed
certified: false
compatible: demonstrated-in-interop
standards: ["3GPP LTE-V2X Rel-14/15 PC5", "YD/T 3400 series", "YD/T 7143-2026", "T/CCSA 961-2026 (Uu+PC5)", "T/CSAE 53-2020", "T/CSAE 157-2020", "T/ITS 0058-2020", "GB/T 47324-2026", "ETSI ITS-G5 incompatible at message layer"]
licence_model: no patent/royalty gate identified; costs are module BOM, tender participation, CA certificate operations
deployment_gate: MIIT spectrum decisions (2018 allocation; 2024-12 channel plan; NR-V2X band still unstudied publicly)
adoption: in-production
adoption_grade: in-production
adoption_note: radio in 20+ production models (红旗E-HS9, 高合HiPhi X, 蔚来ET7) but 2023 passenger pre-installation rate only ~1.2% (>270k vehicles); roadside built to 2024-2026 pilot targets in 20 cities with dated project evidence and at least one cancelled concession (十堰 2025-02)
lock_in: medium
lock_in_note: medium at component level, high at market level — spectrum licence, national-crypto certificate chain and HD-map/geo-data compliance are non-portable
languages_read: [zh-CN]
key_gap: NR-V2X band decision absent; T/CSAE field tables unreadable; no public conformant-product registry; consumer-facing cooperative features unproven
open_questions:
  - any 2026 NR-V2X spectrum instrument
  - full T/CSAE 53/157 message field requirements
  - evidence of 10MHz channel split in live tenders
  - production consumer vehicles actively using cooperative features in 2026
  - 2026 pilot-window evaluation outcomes
  - module BOM cost and intersection TCO trend
```
