# AUTBUS — a China-origin IEC broadband TSN fieldbus knocking on the automotive door

**Layer** L05 (census lane) · **Census record** SW-L05-040 (+ conflicting record SW-L15-003, entity L15-012) · **As of** 2026-12-26 · **Confidence** high on the standardisation timeline and on who makes silicon (primary Chinese corporate disclosure), low on the normative content of the IEC text (paywalled)

Language note: the substantive AUTBUS record is **Chinese-language** (证券时报/钛媒体/财联社/东土科技 corporate pages, MIIT coverage). The English autbus.org site is thin, image-based, and does not name any silicon vendor — a measured access fact worth recording: on 2026-12-26 its "AUTBUS and Other Fieldbus Standards" comparison page rendered as **an image with no extractable text**, so no written comparison exists from the association.

## 1. What it actually is

AUTBUS is a **two-wire (single twisted pair), broadband, deterministic fieldbus** that combines **TSN-style time-triggered scheduling with OFDM on the physical layer and IPv4/IPv6 above it**. The association's own formulation: "AUTBUS 国际标准是全球第一个基于时间敏感网络技术（TSN）和IPv6 技术的两线制宽带总线国际标准，也是我国2008年以来工业控制网络领域唯一的IEC国际标准" (autbus.org.cn 专委会介绍; repeated in stcn, 2023-09-21). The English site adds the load-bearing engineering claims (autbus.org/autbus-technology/, fetched 2026-12-26):

> "With a qualified twisted pair cable, up to **254 multi-drop data network nodes** can be reached over a distance of up to **500 meters**, at a transmission speed of **100Mbit/s** at the same time." … "On physical layer, AUTBUS uses **OFDM** technology … it can easily achieve accurate time synchronization result (**less than 100ns**) without complicated software protocol like IEEE 1588." … "AUTBUS supports **data tunnelling**, with which, for example, Ethernet-based transmission protocols such as traditional Ethernet, PROFINET, EtherNet/IP, ModbusTCP, and other communication protocols like **CAN, UART, LIN/FR** can be transmitted from one data connection point to another via the multi-drop data network without having to translate these protocols."

Two consequences for the SDV lens, both important and both easy to miss:

1. AUTBUS is **not Ethernet**. It is IEC 61158 *Type 28* — a peer of PROFINET/EtherCAT/CC-Link in the fieldbus list — with its own PHY and its own scheduler. OFDM-based multidrop at 100 Mbit/s is closer to a powerline/PLC-style modem than to 802.3. Anyone comparing it to automotive Ethernet is comparing a *fieldbus* to a *LAN*.
2. Its stated automotive pitch is **tunnelling, not replacing**: keep CAN/LIN/UART software running, swap the copper. That is the honest way to position it against 10BASE-T1S, and it is what the vendor material argues ("大幅削减整车线束重量与复杂度、支撑平台化电子电气架构", 东土科技 2026-04-28).

Ownership: the standard is Chinese. The **technology and silicon are concentrated in one corporate group**: 北京东土科技股份有限公司 (Kyland Technology, 300353.SZ, 北京石景山) and its investee/incubee **神经元信息技术（成都）有限公司** ("Neuron"). 证券时报 (2023-09-21) describes the drafting chain precisely: "AUTBUS 系列标准是依托于工业和信息化部相关专项，由全国工业过程测量控制和自动化标委会（**SAC/TC124**）组织，基于东土科技在工业通信领域长期的技术研究和产业实践，联合**机械工业仪器仪表综合技术经济研究所**（ITEI）、**中国科学院沈阳自动化研究所**、**重庆邮电大学**、**中国信息通信研究院**等科研单位、高校及企业…共同制定而成。"

## 2. Version and release reality (dated)

| Date | Event | Source |
|---|---|---|
| 2017 | Preparation of the international standardisation began ("自2017年筹备策划AUTBUS国际标准") | stcn 2023-09-21 |
| **2019-11** | **IEC/SC65C** (Industrial networks subcommittee) vote passed → new work item registered | stcn 2023-09-21 |
| 2022-10-14 | **GB/T 42019-2022**《基于时间敏感技术的宽带工业总线AUTBUS系统架构与通信规范》 issued (national standard mirror of the IEC work) | census SW-L05-040 (openstd record); corroborated by zhihu/东土 industry article 2022-10-27 |
| **2023-03** | **First batch of 5 AUTBUS international standards officially published** by IEC | stcn 2023-09-21; MIIT coverage reproduced 2023-05-12 / 2023-07-13 |
| 2023-09-19 | **工业网络总线（AUTBUS）专家委员会** (expert committee) formally established at the 2023 中国国际工业博览会 in Shanghai, under MIIT guidance; 东土科技 described as "牵头制定AUTBUS国际标准的上市公司" | stcn 2023-09-21 |
| per 东土 2023 annual report (disclosed 2024-04) | "**6项国际标准**获IEC正式发布 … 编号为工业通信系列国际标准**IEC 61158的Type28和IEC 61784的CPF22**"; company states it has led **6 IEC + 36 national** industrial-network standards | sina finance filing text; AI汽车网 2024-08-12 |
| **2024 / 2025 IEC profiles** | Association site states: "IEC 61784-1-22:2023 defines Communication Profile Family 22 (CPF 22)"; "**IEC 61784-5-22:2024** specifies the installation profile for CPF 22 (AUTBUS) … read in conjunction with IEC 61918:2018, /AMD1:2022 and /AMD2:2024" | autbus.org/iec-standard/, fetched 2026-12-26 |
| **2025-12-18** | At the 第七届全国工业过程测量控制和自动化标准化会议 in 重庆, the **中国机电一体化技术应用协会工业网络总线（AUTBUS）专业委员会** (professional committee) was founded, and three standard projects were launched — 国家标准《机器人通信总线协议》(revision), 《油气现场高速总线技术规范》, and **中国汽车工业协会团体标准《AUTBUS车载总线》** | 钛媒体 2025-12-18 |

**IEC-status answer with a dated reference:** as of 2026-12-26 AUTBUS is a *published* IEC standard set — IEC 61158 Type 28 / IEC 61784 CPF 22, with CPF profile IEC 61784-1-22:2023 and installation profile IEC 61784-5-22:2024 — first batch published **March 2023** after IEC/SC65C approval in **November 2019**. Caveat, stated plainly: **iso.org/IEC web pages block automated fetching** (SHARED-2 measured fact), so the publication dates above come from Chinese primary disclosure and the AUTBUS association's own site, not from the IEC webstore; IEC edition numbers and the exact part list (which of 61158-1/-2/-3/-4/-5 carries Type 28) could not be confirmed, and **the normative text itself was not read**. Nothing in this dossier quotes the IEC document.

## 3. Interfaces a developer touches

There is **no public SDK, no reference stack, no open evaluation board** for AUTBUS. What is actually reachable, by party:

- **Industrial side (purchasable today):** Kyland **KY3000** "AUTBUS 总线系统可支持 254 个有效节点" module line (kyland.com.cn product page), Kyland's 工业通信芯片 family and its **Intewell** industrial OS; **KLG Smartec** converter products ("Convert to Ethernet / CAN / RS485", listed at autbus.org/autbus-solution-providers/); cabling/connector parts from **Rosenberger** (ROSPE industrial) and **Weidmüller** (SPE connectors). That is the *entire* named non-Chinese provider list on the association site.
- **Vehicle side (not purchasable):** 神经元 **ATB3000** series — "基于中国自主国际标准AUTBUS，创新融合TSN、OFDM（正交频分复用）与IPv6技术，**以单对双绞线实现100Mbps**高速可靠数据传输" (东土科技 news, 2026-04-28, from the 2026 北京车展 "中国芯"展区, where it won the show's "最具影响力芯片奖"). No public datasheet, no pin model, no toolchain, no sample-terms page.
- **Software side:** AUTOSAR integration is **still absent**. The census's "no AUTOSAR integration published" stands (2026-12-26, nothing found). AUTBUS's answer to the AUTOSAR question is architectural, not tooling-based: tunnel LIN/CAN frames rather than expose a COM stack. The 中汽协 (CAAM) group standard《AUTBUS车载总线》only started drafting on **2025-12-18** — an in-vehicle profile does not yet exist as a published document, which is the single most important fact for any programme decision.

## 4. Standards and conformance

- IEC: **61158 Type 28**, **61784 CPF 22** (profiles above). This is the only claim that matters for "is it a real standard": yes, it is inside the same normative family as PROFINET (CPF 10/13), EtherNet/IP (CPF 14/15), CC-Link IE (CPF 6) etc.
- China: **GB/T 42019-2022** (architecture and communication specification); a further national standard plan **20194001-T-604** appears in the 智能网联汽车电子电气架构产业技术路线图 corpus (microbell digest, 2023-05-31) — plan number, not a publication; the standards-designation record for the remaining GB items was not readable.
- In-vehicle profile: **CAAM group standard《AUTBUS车载总线》, project launched 2025-12-18, no published version**.
- Conformance regime: none found. There is no AUTBUS interoperability test campaign, no plugfest analogue, no conformance test spec public, and no certified-product list. The 专家委员会/专业委员会 are promotion bodies, not certification bodies. **Assessor + certificate number + date for AUTBUS conformance: does not exist in public material** — this is a standards-and-chip story with no third-party verification layer at all.
- Where safety *does* appear in this corpus, it is on the **adjacent Ethernet switch chip, not on AUTBUS**: "车规级TSN交换网络芯片于**2021年流片成功**，并通过车规级**ISO 26262功能认证，功能安全级别达到ASIL-B级**；通过**AEC-Q100可靠性认证，达到Grade2**可靠性等级" (东土科技 via AI汽车网, 2024-08-12). No certificate/report identifier, no assessor named — grade this as a **vendor assertion** (C). As of 2026-12-26 there is **no** published ISO 26262 or AEC-Q100 claim for ATB3000 in any source I could reach; the 2026-04-28 piece calls it "车规总线芯片" without qualification, which is a marketing use of 车规 and should not be read as certified.

## 5. Certification and safety posture

Separating the three words the brief insists on:
- **Conformant** — no third-party statement of conformity to IEC 61158-6 Type 28 exists publicly for any implementation. Kyland/神经元 self-declare compliance.
- **Certified** — nothing. No functional-safety certificate for the AUTBUS stack or the ATB3000; no ASIL decomposition claim; no safety manual or FMEDA published. The only certificates in the family are the vendor-asserted ISO 26262 ASIL-B + AEC-Q100 Grade2 for the **KD6610** automotive TSN switch.
- **Compatible** — no interop event. Two vendors cannot be shown talking AUTBUS publicly; the association lists one converter vendor and two connector makers, i.e. the compatibility question has not been exercised.

For an engineering-diligence reader this is the crux: **AUTBUS today is an ISO-licensed-standard-in-name-plus-one-silicon-vendor**, not a supply chain.

## 6. Hardware and silicon — who actually implements it

| Artefact | What is proven | Dated evidence |
|---|---|---|
| 神经元 AUTBUS chip (first gen) | Exists and was announced as shipping product | 东土科技 investor-channel statements: "公司参股公司神经元网络基于AUTBUS的芯片已经正式推出" (界面/财联社, 2020-06-11; repeated 2023-06-12) |
| **ATB3000** series (AUTBUS bus chip, 100M, TSN+OFDM+IPv6, single pair) | Exhibited as 车规总线芯片; show award; **no public datasheet, no AEC-Q100 document** | 东土科技 news 2026-04-28 covering 2026-04-24→05-03 北京车展 |
| **KD6610 / KD6610B** (automotive TSN **Ethernet switch** — adjacent product, not AUTBUS) | Claimed first fully-domestic design/tape-out/package automotive switch chip; "已进入量产阶段，并与多家国内头部车企展开合作"; "已在中国头部车型上落地应用"; earlier: 10万片 order from 国家新能源汽车技术创新中心 (NEVTC/国创) for 车载网关; first entry in MIIT's 国产汽车芯片名录 | AI汽车网 2024-08-12 (order, MIIT catalogue, ISO 26262 ASIL-B, AEC-Q100 Grade2); 东土科技 2026-04-28; 网通社 auto.news18a.com 2026-04-29 |
| 第二代车规芯片 | "神经元公司**第二代车规级芯片已完成流片**，国内多个主流车企已测试" | 财联社 2025-04-22 (东土科技 investor-platform reply) |
| Capital/industrial tie | "2024年，东土科技参股公司神经元获得**一汽战略投资**" | AI汽车网 2024-08-12 |
| SDR radio baseband chip (vehicle↔RSU/cloud) | 孵化 product line (V2X-adjacent) | AI汽车网 2024-08-12 |
| Non-Chinese implementation | **None found.** Association provider list = Rosenberger, Weidmüller, KLG Smartec | autbus.org, fetched 2026-12-26 |

So: real tape-outs, real customer tests, one named strategic investor (FAW), one named institutional buyer (NEVTC), no announced vehicle programme, and no Western implementation.

## 7. Licensing and commercial terms

- Standard text: paywalled at IEC; the Chinese open-standards portal's GB detail page **renders empty under automated fetch** (openstd.samr.gov.cn, measured 2026-12-26) — the record exists (census source URL) but was not readable.
- Implementation rights: no public royalty/FRAND statement, no developer licence, no NDA-free evaluation path. Everything runs through Kyland/神经元 investor and sales channels. That is the opposite of Ethernet, where PHY/MAC IP is licensed from multiple vendors (Synopsys, Cadence, NXP, TI, ADI, Infineon).
- Market framing from the promoter side (label these as **vendor/association forecasts, grade C**): "预计到2030年将形成'亿颗级'国产通信芯片市场" (钛媒体 2025-12-18); "未来每辆汽车中使用各类东土科技孵化的芯片数量将达到150～200颗"; and "中国车载以太网交换芯片市场规模将在2025年达到137亿元（2021～2025 CAGR 63.1%，引自Mouser贸泽预测）" plus a self-set goal to be "我国汽车、机器人、智能装备等领域的网络技术及芯片的核心供应商" by 2027 (all AI汽车网 2024-08-12).

## 8. Adoption evidence

- **Automotive-adjacent, verified-ish:** ATB3000 shown at a motor show and awarded ("展台更吸引众多国内外主流主机厂及Tier 1专家到场深入交流" — 东土科技, 2026-04-28; note this is the vendor describing its own booth traffic). Second-gen automotive chip taped out with "多个主流车企已测试" (2025-04-22). FAW strategic investment in 神经元 (2024). These are **design-win-grade signals, not in-production evidence**.
- **Automotive, unverified:** no OEM, Tier-1, or 车型 in China has announced an AUTBUS-based production E/E architecture as of 2026-12-26. The CAAM group standard that would define the in-vehicle profile started drafting only in December 2025.
- **Industrial:** the honest base — deployments in 过程控制/离散控制, 矿山, 电力, 轨道交通 (Kyland's existing industrial estate), plus the association's own application pages (factory automation, EV charging, parking management, building infrastructure, rail — note that **all five are fixed installations; not one is in-vehicle**).
- Grade for the YAML: **announced** for automotive; the census's "automotive use still pre-production" is accurate but incomplete (see §12).

## 9. Lock-in mechanics — verdict on wave 1's hedge (upgrade or downgrade, with evidence)

Wave 1 wrote `lock_in: "potentially high if Chinese OEMs adopt AUTBUS in E/E architectures, since implementation IP is concentrated in a few domestic vendors"`. **Split verdict:**

- **Upgrade the capability/strategic half.** This is not a paper standard. IEC Type 28/CPF 22 is published (2023-03 first batch; profile/installation-profile editions 2023/2024), GB/T 42019-2022 exists, the automotive chips are taped out and being tested by multiple domestic OEMs (2025-04-22), the chip company is strategically backed by FAW (2024), a sister product is in mass production in Chinese vehicles, and a CAAM in-vehicle standard project was opened 2025-12-18 with two MIIT-blessed committees behind it (专家委员会 2023-09-19, 专业委员会 2025-12-18). "Potentially high impact" should become **"active, single-sourced, pre-production"**.
- **Do not upgrade the adoption half — if anything tighten it.** There is still **zero** program-confirmed in-vehicle AUTBUS, no published in-vehicle profile, no AUTOSAR path, no interop/conformance regime, one silicon vendor, and no non-Chinese implementation. For a Western programme the practical risk profile is unchanged and worse than the census implies: you could not multi-source it even if you adopted it.
- Net: **lock_in: high** (single vendor, single country's standards body, no second source), **integration_risk: high** (no AUTOSAR, no SDK, no public spec), **impact in 2026: strategic/policy signal, not shipping car software**.

## 10. Integration risk and known failure modes — honest comparison for in-cabin sensor/actuator wiring against 10BASE-T1S and IO-Link

Failure modes an integrating engineer should expect, from the record rather than from field reports (there are none, which is itself the finding): no public errata, no bug tracker, no interop reports, no third-party stack — so any AUTBUS integration carries **single-vendor debug risk** and **no second source for a silicon respin**, and its E/E architecture would have to run AUTBUS beside, not instead of, AUTOSAR Ethernet (the tunnel claim removes the COM-stack migration problem but adds a protocol-gateway hop whose latency budget nobody outside the vendor has measured).

| | **AUTBUS (IEC Type 28)** | **10BASE-T1S (IEEE 802.3cg-2019)** | **IO-Link (IEC 61131-9)** | **LIN / CAN(CAN XL)** |
|---|---|---|---|---|
| Speed | **100 Mbit/s** claimed on one pair, 500 m, 254 nodes (association/vendor figures; IEC text unread) | 10 Mbit/s, short-reach multidrop bus (~25 m class) | 230.4 kbit/s COM2 max, point-to-point, ~20 m | LIN ≤~20 kbit/s; CAN 1 Mbit/s; CAN FD ~5–8 Mbit/s |
| Topology | true multidrop bus + tunnelled legacy protocols | multidrop bus at the zone edge; switch-attached | star of point-to-point links to an IO-Link master | LIN bus / CAN bus |
| Determinism | native TSN-style frame scheduling; vendor claims **<100 ns sync without IEEE 1588** | 802.1 Qbv/Qav family + Packet Burst/PLCA mechanisms (Open Alliance profile) | master-polled cycles, no cross-node sync | priority arbitration (CAN), time-triggered options (CAN FD/TTCAN) |
| What rides on it | Ethernet/IPv4/IPv6 + **PROFINET, EtherNet/IP, ModbusTCP, CAN, UART, LIN/FR tunnelled** | native Ethernet (AUTOSAR COM, SOME/IP, DoIP) | process data + IODD device descriptions | raw signals |
| Automotive silicon | **one announced chip (ATB3000), no published qualification documents** | multiple qualified PHY/switch vendors; the Chinese alternative (东土/神经元 KD6610B) is itself an Ethernet switch chip, in mass production | industrial parts; not automotive-qualified as an in-cabin bus | installed base of billions; cost per node still lowest |
| AUTOSAR/tooling | none published | mature (CP/COMMON APIs, OEM Open Alliance specs) | irrelevant in-vehicle | mature |
| Ecosystem | IEC 61158 fieldbus world + Chinese committees | IEEE + Open Alliance + automotive OEMs (the incumbent roadmap) | factory automation | SAE/CiA + every ECU supplier |

The trade, stated plainly: **AUTBUS is the only bus in this table that offers 100 Mbit/s and hundreds of nodes on one pair over hundreds of metres**, which is genuinely attractive for long zone legs (door/mirror/seat/lighting runs, and 254-node sensor fields). But 10BASE-T1S wins on everything an OEM actually buys: **multiple qualified sources, Open Alliance interoperability, AUTOSAR integration, and an existing toolchain** — which is exactly how the industry describes it today ("10BASE-T1S, running at 10 Mbit/s, the likely candidate to replace the CAN bus"; zonal controllers "throw out, essentially, a multi-hop cable … a single twisted pair that can go to multiple endpoints" — Synopsys and Siemens EDA in Semiconductor Engineering, **2026-03-23**). That same article — a Western industry survey of in-vehicle networking with quotes from Synopsys, Infineon, Keysight, Cadence, Rambus and Siemens — **never mentions AUTBUS once**, and lists IEEE 802.3cy (25 Gbps automotive PHY), MACsec, ASA Motion Link 2.0 and A-PHY as the frontier. IO-Link, for its part, is not an automotive competitor at all: it is a factory-automation sensor interface (point-to-point, sub-Mbit, IODD-based device description), and the honest statement for the study is that **AUTBUS's own association does not position it in-vehicle either** — its five application pages are all fixed infrastructure.

Also recorded for contrast: 东土's own framing of the rival lineage is not European Ethernet but **ERIKA** — ATB3000 "在性能指标上全面超越欧洲ERIKA计划相关技术，为中国汽车产业赢得下一代车载总线话语权" (2026-04-28). ERIKA was an EU-funded in-vehicle broadband/OFDM research line. The claim is unquantified and unsourced; it is included here because it reveals which technology AUTBUS's sponsors consider the real competitor.

## 11. Alternatives and the actual trade

- **10BASE-T1S + existing CAN/LIN** for cabin/body I/O: multi-sourced, AUTOSAR-native, and already on zonal programmes. The cost of choosing it is bandwidth ceiling, not supply risk.
- **CAN XL / CAN FD** where 1 Mbit/s suffices: zero new wiring architecture risk.
- **Automotive Ethernet backbone (BroadR-Reach/Open Alliance + TSN switch silicon)** — the same Kyland/神经元 family already ships here (KD6610B), which is a useful observation: **the credible Chinese path to in-vehicle networking is Ethernet with domestic silicon, not AUTBUS**; AUTBUS is the fieldbus extension play for smart actuators.
- **Where AUTBUS genuinely wins** if the CAAM profile lands: smart sensors and actuators that want IP addressing and long runs without a switch tree — 门/后视镜/座椅/灯组 edge nodes, charging-station and robot cells, and the same silicon used in 具身机器人 (the committee explicitly names robotics, and 东土 positions AUTBUS for 工业具身机器人 networks).
- **The strategic read:** China has an IEC fieldbus and is now writing an automotive profile for it. The realistic 2026–2028 outcome is Chinese OEMs qualifying AUTBUS for a non-safety body/sensor domain, not a European programme adopting it. Any Western OEM should treat this as a **supply-chain-sovereignty signal (Chinese silicon into Chinese cars)** rather than as an emerging bus standard to implement.

## 12. Open questions

1. Whether any **production** Chinese vehicle (as opposed to test/sample) carries ATB3000 or an AUTBUS node. Needs an OEM platform announcement, a teardown, or a 公告 filing.
2. IEC part-level truth: which of IEC 61158-1/-2/-3/-4/-5/-6 and 61784-1-22 / -3-22 / -5-22 are published, at which edition/date, and the **subcommittee proposer** (China vs. elsewhere). Requires IEC webstore access (blocked to automated fetch here) or a paid copy.
3. Whether the **CAAM《AUTBUS车载总线》** group standard is a full profile (PHY + data-link + application) or a tunnelling spec; who drafted it (CAAM vs. 中汽中心/汽标委 route). Started 2025-12-18; draft not public on 2026-12-26.
4. **AEC-Q100 / ISO 26262 evidence for ATB3000** — qualification report IDs, grade, ASIL claim. None published; would need the vendor's product brief or the test-house reference.
5. Real node-count/latency under load: 254 nodes at 100 Mbit/s on 500 m is the *maximum-configuration* claim; the achievable combination (reach × speed × nodes × cycle time) is in the unread normative text.
6. Whether any second source exists (a second fab, a licensed PHY IP vendor, or an FPGA IP) — nothing found beyond Kyland/神经元.
7. GB/T 42019-2022's exact IEC correspondence (does the national standard deviate from Type 28?) — openstd page renders empty; the text is not free.

**Conflicts with census records (reported, not edited):**
- **SW-L15-003 vs SW-L05-040 — origin conflict, and the stronger claim is the unsupported one.** SW-L15-003 states AUTBUS "technology originated at **STMicroelectronics**, industrialised with **Hilscher**", lists "Hilscher netX-based AUTBUS controllers and IP cores" and "STMicroelectronics AUTBUS PHY lineage", and entity L15-012 repeats "it invented the bus (AUTBUS)". **Nothing in the material read on 2026-12-26 supports this**: the association's own Solution Providers page names only Rosenberger, Weidmüller and KLG Smartec; the drafting record names SAC/TC124 + Kyland + ITEI + Shenyang Automation + Chongqing Univ. of Posts + CAICT; and the IEC/SC65C work item was registered 2019-11 after China-led preparation from 2017. Recommend either deleting the ST/Hilscher provenance or marking it **unverified/likely-confused** (possibly contamination from a differently-named European research line; the Kyland press itself invokes the European "ERIKA" programme as the technology it beats). This is a factual error of the kind wave 2 exists to catch.
- **SW-L15-003 vs SW-L05-040 — parameter conflict.** L15-003 says "up to 24 nodes per segment … 1 to 60 Mbit/s"; L05-040 and the association's technology page say "**254 nodes, 500 m, 100 Mbit/s**". These cannot both describe the same profile; the association's own numbers (English site) match the Chinese record, so L15-003's figures should be treated as a different (possibly EU-project-era) profile or as wrong.
- **SW-L05-040 hedge is now out of date in both directions.** (i) "automotive use still pre-production" is correct but understated: add the dated signals — 神经元 second-gen automotive chip taped out with multiple domestic OEMs testing (财联社 2025-04-22), FAW strategic investment in 神经元 (2024), ATB3000 shown at 2026 北京车展 (2026-04-28), CAAM in-vehicle standard project opened (2025-12-18). (ii) "no AUTOSAR integration published" remains true and should be strengthened, not softened.
- **SW-L05-040 naming errors:** "Kyland (**科瑞**)" and "(**Kirin**/东土 Technology)" are wrong — Kyland Technology Co., Ltd. is **北京东土科技股份有限公司** (300353.SZ); 东土 ≠ Kirin and ≠ 科瑞. Its chip partner is 神经元信息技术（成都）, described by 东土 as a 参股公司/incubated company, not a subsidiary it fully owns.
- **`adjudications.md` L05 section** dismissed AUTBUS as "factory-automation-only" in favour of 10BASE-T1S. That judgement is defensible for 2026 *adoption* but is too strong as a statement of fact: the record now shows an automotive profile in drafting and automotive-claimed silicon from a FAW-backed vendor. Recommend restating as "no in-vehicle deployment; automotive profile under drafting at CAAM since 2025-12".
- Version-field hygiene: SW-L05-040's `version` field mixes a GB standard with "CAAM group standard … under development as of 2025-12". The exact start date (2025-12-18, 重庆, alongside two other standard projects) is now available and worth recording; the IEC batch dates (2019-11 approval, 2023-03 first 5, 6 total per the 2023 annual report) are missing entirely from the record.

## Sources

Primary / corporate (Chinese unless noted):
- AUTBUS association (English, image-light): [IEC Standard](https://autbus.org/iec-standard/) (IEC 61158 Type 28; IEC 61784 CPF22; IEC 61784-1-22:2023; IEC 61784-5-22:2024 + IEC 61918:2018/AMD1:2022/AMD2:2024), [AUTBUS Technology](https://autbus.org/autbus-technology/) (254 nodes / 500 m / 100 Mbit/s / OFDM / <100 ns / tunnelling of PROFINET, EtherNet/IP, ModbusTCP, CAN, UART, LIN/FR), [Solution Providers](https://autbus.org/autbus-solution-providers/) (Rosenberger, Weidmüller, KLG Smartec), [Applications](https://autbus.org/application/) — all fetched 2026-12-26; comparison page contained no extractable text.
- 东土科技 / Kyland: [神经元ATB3000 车规总线芯片获"最具影响力芯片奖" (2026-04-28)](https://www.kyland.com.cn/index.php?menu=16&id=1466), [KY3000 product page (254 nodes)](https://www.kyland.com.cn/products/KY3000.html).
- [证券时报网, 2023-09-21: 东土科技：AUTBUS专委会国际标准牵头制定参与者](https://www.stcn.com/article/detail/986271.html) — 2017 prep, IEC/SC65C 2019-11, first 5 standards 2023-03, SAC/TC124 drafting chain, committee founding at 工博会 2023-09-19.
- [钛媒体快报, 2025-12-18: 工业通信自主化实现系统性突破，AUTBUS专业委员会成立](https://www.tmtpost.com/nictation/7813779.html) — 重庆 meeting, CAAM《AUTBUS车载总线》project, 2030 "亿颗级" forecast.
- [AI汽车网 (弗戈) 厂商动态, 2024-08-12: 东土科技车规级网络芯片获批量应用](https://auto.jgvogel.cn/c1432158.shtml) — NEVTC 100k order, MIIT 国产汽车芯片名录, ISO 26262 ASIL-B + AEC-Q100 Grade2 (2021 tape-out), FAW strategic investment in 神经元 (2024), SDR baseband, 6 IEC + 36 GB standards, 2027 ambition.
- [财联社 2025-04-22 (东土科技: 神经元第二代车规级芯片已完成流片，国内多个主流车企已测试)](https://www.cls.cn/detail/2011206); [界面/财联社 2020-06-11 (AUTBUS 芯片已正式推出)](https://www.jiemian.com/article/4517009.html); [财联社 2023-06-12](https://www.cls.cn/detail/514697).
- 东土科技 2023 年度报告 (sina finance mirror, disclosed 2024-04): 6 IEC standards as "IEC 61158的Type28和IEC 61784的CPF22".
- 网通社 auto.news18a.com 2026-04-29 (KD6610B 进入量产、与多家国内头部车企合作) — headline and snippet verified via search; page fetch failed.
- [GB/T 42019-2022 openstd record](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2D3F38F13CA3D4A96E63AF613BBEBF9B) — **renders empty under automated fetch (2026-12-26)**; dates taken from census record.
- MIIT coverage of the standard's publication (reproduced): [CSDN/Kyland blog 2023-05-12](https://blog.csdn.net/kyland2020/article_details/130640516) and 工信部报道 mirror 2023-07-13.

English, for the competitive baseline:
- Semiconductor Engineering, **2026-03-23**: [Auto Ethernet 10BASE-T1S Steps Up, With Tbps On The Horizon](https://semiengineering.com/auto-ethernet-10base-t1s-steps-up-with-tbps-on-the-horizon/) — 10BASE-T1S as CAN replacement, zonal multi-hop cable, Open Alliance specs, IEEE 802.3cy 25 Gbps, Infineon's SDV ~5%→50% by 2030 figure, no mention of AUTBUS.
- Analog Devices, [How 10BASE-T1S Ethernet Simplifies Zonal Architectures](https://www.analog.com/en/resources/analog-dialogue/articles/how-10base-t1s-ethernet-simplifies-zonal-architectures.html); Hilscher [Single Pair Ethernet](https://www.hilscher.com/technology/netx-firmware-overview/single-pair-ethernet-simple-connection-technology) (checked for any AUTBUS product — none found).

Internal cross-references: the L05 record SW-L05-040; the L15 record SW-L15-003 + entity L15-012 (STMicroelectronics) — all three carried in `registers/corrections.json`; `adjudications.md` L05 disposition; `dossiers\D30-c-v2x-stack.md` (the SDR/roadside chip line at the same vendor); `dossiers\D32-gb-corpus-what-it-requires.md` (GB-standard machinery that AUTBUS's GB/T entry illustrates).

## Machine-readable summary
```yaml
id: D31
record: SW-L05-040
artifact: AUTBUS broadband TSN fieldbus (IEC 61158 Type 28 / IEC 61784 CPF 22) and its automotive profile ambition
owner: 北京东土科技股份有限公司 (Kyland, 300353.SZ) and investee 神经元信息技术（成都）; standardised via SAC/TC124 into IEC/SC65C
layer: L05
buildable: conditional
buildable_note: industrial modules/converters (Kyland KY3000, KLG Smartec) are purchasable; no public SDK, no datasheet for ATB3000, no AUTOSAR integration, no in-vehicle profile published
evidence_grade: B
cert_refs_found:
  - "IEC 61158 Type 28 / IEC 61784 CPF22; IEC 61784-1-22:2023 (CPF 22 profile); IEC 61784-5-22:2024 (installation profile, with IEC 61918:2018/AMD1:2022/AMD2:2024)"
  - "IEC/SC65C work item approved 2019-11; first 5 AUTBUS international standards published 2023-03; 6 total per 东土科技 2023 annual report"
  - "GB/T 42019-2022 (issued 2022-10-14)"
  - "adjacent product only: KD6610 automotive TSN switch chip claimed ISO 26262 ASIL-B + AEC-Q100 Grade2 (vendor assertion, 2024-08-12, no certificate identifier)"
conformant: self-declared
certified: false
compatible: not demonstrated publicly
standards: ["IEC 61158-1/-3/-4/-5 Type 28", "IEC 61784-1-22:2023", "IEC 61784-5-22:2024", "GB/T 42019-2022", "CAAM group standard AUTBUS车载总线 (project opened 2025-12-18, unpublished)"]
licence_model: IEC standard text paywalled; implementation single-sourced from Kyland/神经元 with no public licence or SDK
deployment_gate: publication of an in-vehicle profile (CAAM) plus a second silicon source; automotive qualification evidence for ATB3000
adoption: announced
adoption_grade: announced
adoption_note: automotive chips taped out and under test at multiple domestic OEMs (2025-04-22), FAW strategic investment in 神经元 (2024), ATB3000 shown at 2026 Beijing Motor Show, but no program-confirmed production vehicle and no non-Chinese implementation; industrial deployments are real
lock_in: high
lock_in_note: high because of single-sourced implementation IP and one national standards lineage, not because of installed base
languages_read: [zh-CN, en]
key_gap: normative IEC text unread (paywalled, webstore blocks automated fetch); no conformance/interop regime; no ATB3000 datasheet or qualification document
open_questions:
  - production vehicle carrying an AUTBUS node
  - exact IEC part list, editions and proposer of record
  - content and scope of the CAAM AUTBUS车载总线 draft
  - AEC-Q100 / ISO 26262 evidence for ATB3000
  - achievable reach x speed x node-count combination
  - existence of any second-source silicon
```
