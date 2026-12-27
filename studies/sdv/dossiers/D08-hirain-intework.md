# HiRain INTEWORK-EAS.CP / EAS.AP — HiRain Technologies (经纬恒润)

**Layer** L05 · **Census records** SW-L05-034 (product), SW-L02-034 (AP), L02-031 + L05-009 (entity/Tier-1) ·
**As of** 2026-12-26 · **Confidence** medium-low (primary vendor text in two languages plus dated vendor news;
**zero third-party documents** — no independent report, no public datasheet, no public docs portal)

This is the fourth of the four CP-BSW dossiers and it answers the same question as D05 §11, D06 §11 and D07 §11:
**what does a Tier-1 actually pay for, and what does it give up?** For HiRain the answer is structurally different
from the Western three: it is the only vendor in this study that publicly offers **source code** and
**module-by-module purchase**, and it is the only one where the supplier is also your **competitor in the same
market segment**, and the only one whose entire public safety-evidence trail consists of **two news items published
six minutes apart on 2020-10-10**.

## 1. What it actually is

**The product name.** "INTEWORK-EAS（ECU AUTOSAR Software，以下简称EAS）是经纬恒润自主研发的符合AUTOSAR标准的软件产品"
— i.e. EAS = *ECU AUTOSAR Software*, self-developed, "符合AUTOSAR标准" (AUTOSAR-standard-compliant, a claim, not a
certificate). The Chinese page adds the packaging: "解决方案涵盖了嵌入式标准软件、AUTOSAR工具链、集成服务和培训等各个方面
的内容" — embedded standard software + AUTOSAR tool chain + integration services + training (www.hirain.com/product/
AUTOSAR解决方案---INTEWORK-EAS-CP-480.html, page-CMS timestamps 2025-03-16, fetched 2026-12-26). The English page of
the *same* product id says "INTEWORK-EAS (ECU AUTOSAR Software, Abbreviated as EAS) is a software product
independently developed by Hirain" (en.hirain.com/product/480.html, page timestamps 2025-03-18, fetched 2026-12-26).

**Named objects inside the family** (all verified on the vendor's own navigation on 2026-12-26):

- **INTEWORK-EAS-CP** (`/product/…-480.html`) — the Classic Platform BSW line, the subject of this dossier.
- **INTEWORK-EAS-AP** (`/product/…-484.html`) — the Adaptive Platform line, for "MPU 端" (MPU-side) high-performance
  domain controllers. Recorded separately by wave 1 as SW-L02-034.
- **INTEWORK-EAS-Boot** (`/product/Bootloader解决方案-INTEWORK-EAS-Boot-728.html`) — a boot-loader solution page that
  is the *previous* link to EAS-AP in the product carousel, i.e. a fourth SKU the census does not carry at all.
- **EAS.Configurator** and **EAS.SwcDesigner** — the CP configuration and SWC-design tools (§3).
- **AP.Assistor** — the AP design/configure/generate tool (§3; the spelling is the vendor's, verbatim).
- **HIRAIN OS** — a separate OS brand name that appears in the vendor's own 2026 news ("经纬恒润HIRAIN OS成功适配芯必达
  IM94系列车规级MCU", hirain.com/news_detail/527.html, dated **2026-10-22**) and in the partner's version of the same
  story as "**HIRAIN OS.EAS-CP**" (immorta.com/news/504.html, 2026-10-22). The census knows only "INTEWORK-EAS.CP".

**The vendor's dual role is the defining fact.** HiRain is simultaneously (a) a listed automotive-electronics Tier-1
that builds domain controllers, and (b) the BSW vendor selling the software inside them. Wave 1 encoded this in a
separate record: `L05-009` has `kind: tier1` with the note "both a Tier-1 hardware supplier and a BSW vendor, so EAS
ships in its own controllers at volume". The Chinese site's own navigation shows the three reportable business
segments — 汽车电子产品 (electronics products), 研发服务 (development services, where EAS sits), 大总成及特种载具
(large assemblies and special vehicles) — plus 工业智能 and 智能运输. **EAS is published inside the services menu, not
as a product-line store**, which is the single clearest signal of how it is actually sold (§7).

**Entity facts worth fixing in the census.** Legal name in Chinese: 北京经纬恒润科技股份有限公司; English:
"**Beijing Jingwei Hirain Technologies Co., Inc.**" (site footers, © 2025, both language sites fetched 2026-12-26).
Listed on the SSE STAR Market, **stock code 688326**, ticker 经纬恒润**-W** — the "-W" suffix marks a
**differentiated (weighted) voting-rights** share structure, which is a governance datum no census record carries (hirain.com footer
links cninfo `stockCode=688326&orgId=9900048779`; investor relations pages of the site, fetched 2026-12-26).
Wave 1 left `L02-031.founded: null` with the note "2003 commonly cited but not confirmed" while `L05-009` states 2003
(§12 Conflict E).

## 2. Version and release reality

**(a) The two language sites give two different answers, and the Chinese one is four years stale in a different way.**
Verbatim, same product page:

- Chinese page: "基于AUTOSAR标准开发，**支持AUTOSAR R21-11版本**，可提供主流OEM定制版本" — supports **AUTOSAR R21-11**,
  OEM-customised versions available.
- English page: "supports **AUTOSAR 4.x** version, and can provide OEM customized version" — a *Classic-platform
  specification-number* range, not an ASR release, and one that stopped being current when ASR moved to date-based
  naming (4.9 was the last of that series).

So a procurement or functional-safety diligence team that reads only `en.hirain.com` gets **no ASR identifier at all**,
while the Chinese page names R21-11. Neither is the campaign's reference baseline: **R25-11** is the dated current CP
release (autosar.org R25-11 release overview, 2025-11-27, the same anchor D07 used) and wave 1 / D09 record the
current Adaptive release as **R26-11**. R21-11 → R25-11 is a four-release gap on Classic.

**(b) The Adaptive side confirms wave 1 exactly — and only for Adaptive.** "遵循AUTOSAR Adaptive **R19-11和R22-11**
规范，使用**C++11、C++17**语言开发" and, in the tool section, "兼容多种数据库：支持ARXML、ODX/PDX等标准数据库文件，
**向下兼容R19-03对应ARXML文件**" (EAS-AP page, fetched 2026-12-26). This is the source of the census/CONSOLIDATION
line "HiRain shipping R19-11/R22-11" (the L02 lane notes line 74; adjudications.md line 697-699) — **but that pair is
an AP-only statement.** Any record that applies R19-11/R22-11 to the CP line is conflating the two platforms
(§12 Conflict H). D58 §12 already used "R21-11/R22-11 (Neusoft/HiRain)" as data points; the CP figure R21-11 is now
sourced verbatim here.

**(c) There is no product version string anywhere.** No "EAS x.y", no release letter, no build date, no ASR matrix, no
download page, no release notes, no documentation portal, no known-issues list, no changelog. Contrast the other three
dossiers, where dated technical artefacts *do* exist in public: Vector Driver Package **26.41.0** release notes
(2026-12-10, D06 §2), ETAS **RTA-FBL STLA V2.1.0** release notes PDF (2024-11-25) plus a public-but-JS certificate and
known-issue folder (D07 §2). For HiRain the honest statement is: **no machine-readable engineering version data
exists at all — not behind a portal, not at all.**

**(d) Release cadence is visible only through co-announcements.** The dated trail is:

| Date | Item (vendor or partner page) | What it proves |
|---|---|---|
| 2020-10-10 10:06 | INTEWORK-EAS ISO 26262 **product** ASIL-D certificate, TÜV NORD | product line existed and was certifiable |
| 2020-10-10 10:12 | Tianjin plant ISO 26262 **production-process** ASIL-D, TÜV NORD | process/production certificates |
| 2022-11-07 | "多核操作系统AUTOSAR OS及INTEWORK-EAS-CP基础软件成功适配芯驰…'控之芯'E3" (semidrive.com) | multicore OS + CP on SemiDrive E3 |
| 2023-03-07 | 旗芯微/HiRain "正式推出AUTOSAR CP解决方案…完成了对FC4150FXXX系列芯片的支持…MCAL软件" (flagchip.com.cn) | BSW + MCAL for FlagChip FC4150 |
| 2024-04-11 | "INTEWORK-EAS…在芯来提供的HP060开发板上成功适配芯来科技的RISC-V处理器" (nucleisys.com/newsdetail.php?id=319) | RISC-V core port |
| 2024-05-27 | EAS-CP content reposted on en.eeworld.com.cn | third-party distribution of the same claim set |
| 2026-10-22 | "芯必达IM94 系列车规级MCU 已完成与**经纬恒润 HIRAIN OS.EAS-CP** 的AUTOSAR Classic Platform (CP) 基础软件适配" (immorta.com/news/504.html; hirain.com/news_detail/527.html) | current-year CP activity, under a different product name |

That is the entire dated public chronology of the product between 2020 and 2026 — **five technical items in six years,
all of them port announcements, none of them releases.** The site map (`/news/技术动态-35`) is where further items
would live.

**(e) The CMS timestamps are migration dates, not content-currency dates.** Both language sites run on the same
marketing platform (thefastmake/DCloud tenant `pg2025022811165511155`, instance `NEW2025022811165640771`); the
product-page objects carry createTime/updateTime **2025-03-16 (CN) / 2025-03-18 (EN)** — the month the tenant was
rebuilt (template objects 2025-02-28) — while the tenant republish stamps are **2026-07-02 (EN) and 2026-10-08 (CN)**.
The 2020 news items carry the same 2025-03-16 object stamps even though the articles print 发布时间 2020-10-10.
**Read the printed article dates, not the JSON timestamps** — and note that the footer still says © 2025.

## 3. Interfaces a developer touches

**CP configuration — EAS.Configurator.** "EAS.Configurator是EAS产品的配置工具，用户可使用该工具配置各模块参数并
一键生成配置代码。同时配置工具还支持自动解析ARXML、DBC、ODX、LDF等文件并自动生成配置…同时EAS.Configurator包含RTE生成功能，
可以通过导入用户应用层ARXML文件，实现**Data Mapping和Task Mapping**等功能，生成符合AUTOSAR接口要求的RTE层代码" (CN page).
So: one project file per ECU, parameter-driven code generation, **RTE generation inside the same tool**, and import of
ARXML/DBC/ODX/LDF. The English page adds PDX to the list and claims "seamless integration with third-party MCAL tool
chains".

**Application design — EAS.SwcDesigner.** "EAS.SwcDesigner是EAS中的图形化SWC设计工具，可以帮助用户创建SWC，搭建应用
程序框架，定义接口关系和SWC的内部行为，**生成标准Arxml文件**，可导入应用开发软件中实现应用算法逻辑" — graphical SWC
authoring producing standard ARXML that is then consumed by the application-development environment. This is the
DaVinci/ISOLAR-equivalent role; unlike those tools it has **no public documentation, no version, and no download**.

**Tool-chain shape.** "解决方案包含完整的AUTOSAR工具链，运行于PC机上，分别实现AUTOSAR分层架构中各层软件的设计、生成与
配置功能" — a complete PC-based chain covering design/generation/configuration per layer. The chain is presented as
**two images** ("软件组件" architecture diagram and "工具链" diagram); there is no textual module list, and the
English page names **no tools at all**. Wave 1's census tool names ("INTEWORK-TEST, SIM, DM") are **not corroborated
by any page fetched in this pass** (§12 Conflict D); the site's menus do carry separate 电子系统研发工具（自研）and
电子系统研发工具业务 service pages, which is where a tool-level inventory would have to come from.

**AP interfaces — AP.Assistor.** "AP.Assistor 是一套配合经纬恒润 AUTOSAR 平台产品**EAP.AP**使用的工具产品，实现AUTOSAR
AP软件的设计、配置及生成功能。通过AP.Assistor工具可对**服务接口、进程、软件集群、以太网通道**等信息进行快速设计部署，
指导从0创建工程" plus: "根据配置生成代码与核心库**交叉编译**"; "根据配置生成**manifest文件**，用于APP程序及核心程序在
运行时读取，可实现**动态部署**"; "集成C++编译环境，支持从配置到编译一站式服务，无需切换工具". (Both "AP.Assistor" and
"EAP.AP" are verbatim — the second is an internal typo for EAS.AP.) The functional content is real: manifest-driven
dynamic deployment and an integrated C++ build are the two things an AP developer actually touches.

**Extensions and standards surface on AP:** "在标准功能基础上，拓展实现了**DoIP Client和UDS Router**等功能";
"功能扩展：**DDS，IPC，Diag-Client，Diag-Router**等拓展功能"; "IP自主可控：核心技术完全自研（**SOME/IP、DDS**等）";
"应用开发框架：除标准模块外，提供 **APP Demo**". Languages: C++11/C++17. OS layer: Linux/Android/QNX (§6).

**Delivery form is the differentiator:** "提供70多个标准模块，**嵌入式源码交付**" (CN) / "more than 50 standard
modules, **embedded source code delivery**" (EN); and separately "EAS.BSW … provided to users in the form of
**source code**". No other dossier in this wave can say that: EB, Vector and ETAS all deliver licensed binaries or
source under NDAs that are not publicly described.

**What a developer cannot do without the vendor:** there is no public API reference, no header listing, no sample
repository, no simulator/vECU download, no community, no issue tracker. Wave 1 already recorded "no public developer
community" for the AP record (SW-L02-034). The vendor's own answer to that is a service: "本地化团队提供现场集成和
产品使用培训服务" plus a listed curriculum — "AUTOSAR原理培训（基础+高级）/ 产品使用培训（软件使用培训+关键技术培训）/
行业标准培训". **Documentation arrives as a person on site.**

## 4. Standards and conformance

**AUTOSAR membership — dated and self-ranked.** "经纬恒润于**2009年加入AUTOSAR组织，是国内首家AUTOSAR软件供应商会员**，
有10多年的AUTOSAR软件开发、推广和项目应用经验，可为客户提供完整的AUTOSAR软件产品和工具链" (hirain.com news, published
**2020-10-10 10:06**). Joined 2009; claims to be the **first Chinese AUTOSAR software-supplier member**. The
partnership **tier** is not stated on any page fetched here, and wave 1 records only "AUTOSAR member since 2009".
Adjacent campaign fact to reconcile: adjudications.md line 697-699 records "**Puhua as the first Chinese premium
partner** co-releasing CAPI 1.0 on 2026-10-28". Two "first-Chinese" claims coexist (member-of-2009 vs premium-partner);
they are compatible in wording but neither is verifiable from vendor pages, so §12 asks for the current AUTOSAR partner
list as the arbiter. Same stale-tier defect class as D06 conflict D and D07 conflict H.

**No AUTOSAR conformance report is published.** Nothing on either language site — no conformance class, no
"demo achievement" statement, no ASR-extract list, no report PDF. Wave 1's record is correct: "no AUTOSAR conformance
report publicly available" (SW-L05-034). Compliance rests on the phrase "符合AUTOSAR标准" plus a version claim (§2).

**Company/management-system certifications, with the dates the vendor itself prints** (en.hirain.com/blank221.html,
page timestamps 2025-03-18, fetched 2026-12-26):

- Integrated management system "based on **IATF16949, ISO14001, ISO45001, CMMI, ISO26262, ASPICE, VDA6.3 & 6.5**".
- TS16949 system built **2006**, first TS16949 certification **2008**.
- ISO14001 + OHSAS18001 first certified **2018** (EHS introduced 2016).
- CMMI: improvement programme started 2011 → **CMMI-DEV v1.3-L2 in 2012** → **v1.3-L3 in August 2015** →
  **CMMI-DEV v2.0-L3 in August 2021**.
- **ISO 26262: standard "introduced since 2016", first "ISO26262:2011 certification audit" passed in 2018,
  "ISO26262:2018 upgrade certification" passed in 2021.** These are **process/organisation** certificates.
- Laboratory: central lab established 2011, run to ISO/IEC 17025, **CNAS accreditation May 2014**, with certificate
  images labelled 2016 and 2019; "obtained the laboratory certification qualification of various vehicle customers".
- Customer-audit name-plates: **PACCAR 2018 Development Collaboration Award**, **PACCAR China 2019 Best New Supplier**,
  **Navistar 2018 Best Collaborative Development Supplier**, **FAW Jilin 2018 Strategic Cooperation Award** (§8).

**The conspicuous absences are load-bearing.** No **ISO/SAE 21434**, no **TISAX**, no **CSMS** statement, no claimed
**ASPICE capability level** appears anywhere in the fetched material — while ETAS's page lists ISO/SAE 21434, ISO 27001
and TISAX at five sites plus ASPICE "capability level 2" (D07 §4/§5) and Vector publishes comparable process evidence
(D06). For a European or Japanese Tier-1 programme this asymmetry is the difference between a supplier that can be
onboarded from public documents and one that cannot.

**Product-level safety evidence is treated separately in §5**, because there the vendor does better than the census
gives it credit for.

## 5. Certification and safety posture

**The claim on the product page** (both languages): "开发流程和产品获得功能安全**ASIL-D双证书**，提供较为完善功能安全
文档和服务，帮助客户更容易地实现功能安全相关要求" / "development process and products have obtained functional safety
**ASIL-D dual certificates**". "Dual" = **development process** + **product**.

**And here the campaign's census gap is wrong in HiRain's favour.** SW-L05-034 records only "vendor page states
certifications … but no certificate numbers published - single-source". The underlying announcements exist, are
dated, and **name the assessor**:

> "近日，经纬恒润自主研发的AUTOSAR软件产品INTEWORK-EAS，顺利通过**TÜV北德集团**总部审查，获得**ISO26262产品功能安全
> ASIL-D证书**" — *HIRAIN news, 发布时间 **2020-10-10 10:06*** (hirain.com/news/喜讯--7C-…ASIL-D证书-135.html)

> "北京经纬恒润科技股份有限公司天津工厂，顺利通过**TÜV北德集团**总部审查，获得ISO26262功能安全**生产流程ASIL-D等级证书**！
> 经纬恒润由此成为国内生产流程及生产线实体均通过TÜV北德集团认证的汽车电子产品供应商！" — *same day, **2020-10-10 10:12***
> (hirain.com/news/喜讯--7C-…天津工厂…-136.html)

The second item also enumerates the process stack: "经纬恒润陆续通过了**ISO26262开发流程认证、ISO26262生产体系认证、
ISO26262生产线认证**" — development-process, production-system and production-line certificates, on top of which the
product certificate sits. So the "dual certificate" phrase is **not** marketing fog; it decomposes into one product
certificate (TÜV NORD, ASIL D, announced 2020-10-10) and a set of process certificates (development process pre-2020,
ISO26262:2011 audit 2018 upgraded to ISO26262:2018 in 2021, production process/line 2020-10-10).

**The engineering depth of the 2020 assessment is stated in unusually checkable numbers:**

> "建立了符合功能安全开发标准的研发流程体系，形成流程体系文件数百份，并对**几十个AUTOSAR软件、数万条AUTOSAR需求**逐一进行
> 功能安全分析，形成产品需求分析、功能安全分析、测试等文档**680份**。与北德审查人员进行了长达**2年**的合作。"
> — *HIRAIN news, 2020-10-10*: "several hundred process-system documents", "dozens of AUTOSAR software modules, tens of
> thousands of requirements each analysed", "**680** product-requirement / functional-safety-analysis / test documents",
> "**2 years** of cooperation with TÜV NORD assessors". The same paragraph names the covered areas: "在**操作系统、通信、
> 内存管理、与MCAL的集成、工具链**等多个方面都具备了成熟的功能安全解决方案" — OS, communication, memory management, MCAL
> integration, tool chain. That scope list is the closest thing to a certificate scope statement in public.

**What is still missing, and it matters:** no certificate number or report ID, no ISO 26262 **edition** printed on the
certificate announcement (the organisation-level upgrade to ISO 26262:2018 only landed in 2021, so a 2020-10 product
certificate is edition-ambiguous), **no module-scope list**, no validity/expiry or surveillance-audit statement, and no
re-certification news between **2020-10-10 and 2026-12-26**. The certificates are published as **site images** (jpg),
not as downloadable PDFs, so nothing is machine-readable. The English product page repeats "ASIL-D dual certificates"
with **no date and no assessor** — the assessor name appears only in the Chinese news item.

**OS safety classes are vendor-asserted:** "AUTOSAR OS independent research and development capabilities, **Support
SC1-SC4 levels**, Support **Multi-core OS**" (en.hirain.com/product/480.html) and, in Chinese, "支持多核部署，Postbuild，
Bmc多核库等重要功能". SC4 (partitioning with spatial+temporal isolation, freedom from interference) is the class an
ASIL-D mixed-criticality ECU needs; nothing public ties the TÜV NORD certificate to a specific SC4 evidence package.

**Adaptive has no safety story at all.** The EAS-AP page contains **zero** ISO 26262 / ASIL / safety-manual wording. The
2020 announcement had explicitly framed it as future work: "未来，经纬恒润将继续与北德、**莱茵**等专业咨询公司合作，探索
以太网、**AUTOSAR Adaptive Platform的功能安全**". Six years later, in December 2026, there is **no public AP functional
safety certificate, claim, or statement of intent** on the vendor site. For the campaign's Adaptive line-count question
(adjudications.md line 786-790: "seven named Adaptive implementations, **zero published conformance certificates**"),
HiRain is a clean confirming data point *and* the only one of the four in this wave whose Adaptive line also carries no
safety wording.

**Ranking the four dossiers on citability of safety artefacts (as of 2026-12-26):**

1. **Vector** — best: independent assessor report **numbered** (exida 1410-091-C R004, certificate V1R3, surveillance
   2020-04-23; 29+19 modules) — D06 §5.
2. **ETAS** — second: product-level statement "RTA-OS and RTA-RTE are certified for ISO 26262" with a **public**
   (JS-gated) certificate folder, and an assessor-named **TÜV Süd ASIL-B** for RTA-VRTE with ASIL-D "actively pursuing"
   — D07 §5.
3. **HiRain** — third: assessor **named and dated** (TÜV NORD, 2020-10-10, ASIL-D product certificate) and a scope
   narrative with document counts, but **no identifiers, no readable PDF, no recency**.
4. **EB** — fourth in this specific respect: exida's 2017-03-09 ASIL-D statement for RTE/OS/TimE/E2E with no number
   found in this campaign — D05 §5.

So D07 §11's cell "Vendor-claimed only (see D08)" **understates HiRain** and should read: "TÜV NORD product ASIL-D
certificate announced 2020-10-10; no certificate ID, edition or module scope published". That is a genuine improvement
on the wave-1 record — and the reason the dossier exists.

## 6. Hardware and OS reach

**Classic-platform silicon, all of it dated and all of it Chinese-silicon-first:**

- **SemiDrive 芯驰 "控之芯" E3** — "经纬恒润自主研发的多核操作系统AUTOSAR OS及INTEWORK-EAS-CP基础软件成功适配芯驰科技的
  高性能MCU'控之芯'E3" (semidrive.com, **2022-11-07**).
- **FlagChip 旗芯微 FC4150FXXX** — "作为战略合作伙伴的经纬恒润，在其AUTOSAR基础软件产品INTEWORK-EAS-CP中完成了对
  FC4150FXXX系列芯片的支持，进一步完成了对旗芯微开发板的**MCAL**软件支持" and "完全支持CP AUTOSAR自下而上的完整解决方案
  (MCAL、BSW、RTE、CDD和SWC)" (flagchip.com.cn, **2023-03-07**). Census adds an FS805x-class item for the same supplier.
- **Nucleisys 芯来 RISC-V** — "INTEWORK-EAS…在芯来提供的**HP060**开发板上成功适配芯来科技的RISC-V处理器"
  (nucleisys.com, **2024-04-11**); the census records the same event as an EAS-CP/AP sibling port, and it is the
  campaign's RISC-V AUTOSAR data point.
- **Immorta 芯必达 IM94** — "芯必达IM94 系列车规级MCU 已完成与**经纬恒润 HIRAIN OS.EAS-CP** 的AUTOSAR Classic Platform
  (CP) 基础软件适配" (**2026-10-22**, immorta.com and hirain.com/news_detail/527.html). The most recent public item.
- **Geehy** — in census SW-L05-034 (`bsp` field); **no page fetched here confirms it** (§12 open question).
- Vendor summary claim, unquantified: "已适配国内外芯片厂家多款芯片及多种编译器环境" / English page: multiple domestic
  and foreign chip vendors and compiler environments. Compare ETAS's explicit "**more than 60 microcontrollers and
  compiler ports** … over 40 industry partners" (D07 §6). **HiRain publishes no port count at all.**

**The gap is the other half of the market.** In this pass **no public, dated HiRain or third-party item was found for
Infineon AURIX (TC3xx/TC4xx), NXP S32, Renesas RH850, TI, ST or Microchip** AUTOSAR CP ports — the six families that
carry most Western volume (and the families ETAS and Vector name directly). That does not prove absence — HiRain's own
wording says "国内外的芯片厂家" (domestic *and* foreign) — but it means a Tier-1 outside China cannot source an
export-relevant port list from public material. **The practical reading: choosing HiRain aligns your BSW with the
domestic-Chinese-MCU roadmap, which is an asset in a China programme and a liability in a global one.**

**Adaptive / MPU-side reach:** "EAS.AP已适配**Linux、Android、QNX**等多个主流车载 POSIX 操作系统。成功搭载入**智驾、座舱、
中央、车身、动力底盘域控及TBOX**内的SOC平台，和多家国内外主流厂商完成量产适配，助力多家OEM车型项目开发及量产" — i.e. the
three POSIX bases (with QNX named, which matters for the QNX lane in L04), and in-house claims of volume adaptation
across all five domain-controller categories plus T-BOX SoCs. The QNX/Android/Linux breadth is the strongest *technical*
breadth claim on the AP page; it is unquantified and has no customer name attached (census L02-031 classifies the same
sentence as "vendor claim").

## 7. Licensing and commercial terms

**Published commercial posture — the most open of the four dossiers, and still unpriced.** Verbatim CN bullets, with
the English page's wording in brackets:

- "提供70多个标准模块，嵌入式源码交付，**模块可灵活组合选购**" — *"[more than 50] standard modules, embedded source code
  delivery, modules can be **flexibly combined and purchased**"*. Module-level SKU granularity, publicly stated —
  something ETAS states only for suite profiles/modules (D07 §7) and Vector does not state for MICROSAR modules at all.
- "多种License类型来满足客户不同的研发和项目需求" — *"[f]lexible license authorization methods"*. Type names, duration,
  node/ECC structure: none published.
- "嵌入式源码交付" / "EAS.BSW … provided to users in the form of source code" — **source code delivery as a standard
  offer**, the only such public statement in this wave.
- "可提供主流OEM定制版本" — OEM-customised versions, i.e. variant forks per OEM are the norm rather than the exception.
- Services are priced into the conversation, not the SKU: "全项目周期的技术支持服务，贯穿项目售前、启动、开发、集成、测试、
  验收、售后", on-site integration and training, custom development ("根据客户需求，提供定制化的方案和服务"),
  "定制&联合开发" on the AP side, and on AP "提供客户指定POSIX操作系统及SOC硬件平台的集成服务".
- AP licence wording is explicitly channel-differentiated: "丰富灵活的License模式：满足**OEM、供应商**等不同客户的不同需求".

**No prices, no rate card, no licence text, no EULA, no evaluation download, no reseller or self-service channel.**
The only routes are 业务咨询电话 / market_dept@hirain.com / purchase@hirain.com (site footer, fetched 2026-12-26). This
is the same quote-gated model as Vector and ETAS, minus D07's one public transactable object (the AWS Marketplace
RTA-VRTE Starter Kit) and minus D05's free evaluation download.

**Financial anchors, and why they matter to a 20-year platform decision.** HiRain is the only one of the four whose
**whole-company current revenue is public and non-trivially large**:

- **FY2025 营业总收入 68.48亿元 (RMB 6.848 bn), 归属净利润 9954万元 (RMB 99.54 m)** — SSE STAR 688326 业绩快报
  (annual-results flash), disclosed for the 2025-12 period, surfaced via eastmoney on 2026-12-26. Net margin ≈ **1.5 %**.
- **R&D as % of revenue: 15.45 % (2025) vs 22.36 % (2024) vs 22.88 % (2023)**; 2025 H1 18.52 % vs 31.27 % (H1 2024).
  The **2025 annual report was published 2026-04-25**; the **2026 H1 report shows 23.35 % vs 18.52 %** — i.e. the R&D
  ratio fell hard in 2025 and partially recovered in 2026 H1. (Figures from the disclosed-report data stream via
  sina/10jqka/eastmoney extracts; the underlying PDFs returned **compressed object streams that this pass could not
  parse** — grade B/C, see Sources 6–8.)
- Segment datum: "2025年H1 电子产品业务收入为25.46亿元，同比+51.56%" (analyst note, **2025-09-01**) — growth is in the
  electronics/products business, not in the services line where EAS sits.
- FX conversion is mine, not the vendor's: RMB 6.848 bn ≈ **€ 0.87 bn** at ~7.9 RMB/EUR.

**Read that against the other three:** ETAS **€542 m (2025)** for a company where BSW/tools are the core business
(D07 §7); Vector ~**€770 m (2019)**, last widely cited public figure (D06 §7); Elektrobit a subsidiary with no
product-line split (D05 §7). So HiRain's **group** is roughly 1.6× ETAS — while the EAS BSW line is an unreported
fraction of its services segment. Two diligence consequences: (i) **BSW pricing is almost certainly bundled into
engineering-services contracts**, which makes it unbenchmarkable and ties it to the labour rate; (ii) at ~1.5 % net
margin and a 7 pp R&D-ratio drop in 2025, the company's **capacity to fund a two-decade platform roadmap is a live
question** even though its revenue scale looks comfortable.

## 8. Adoption evidence

**Real customer names — but attached to hardware and services, not to BSW.** From HiRain's own awards list
(en.hirain.com/blank221.html, fetched 2026-12-26): **PACCAR** "2018 Development Collaboration Award"; **PACCAR China**
"2019 Best New Supplier"; **Navistar** "2018 Best Collaborative Development Supplier award" — plus a separate news item
"经纬恒润荣获**Navistar Annual Diamond Supplier Award**！" (linked from the 2020-10-10 news pages); **FAW Jilin**
"2018 Strategic Cooperation Award"; and a Great Wall Motor (长城汽车) re-qualification of HiRain's in-vehicle-Ethernet
test laboratory (news item 137, adjacent to the 2020 certificate news). **These prove HiRain can be approved and
volume-supplied by a North American heavy-truck OEM and a Chinese OEM. They do not prove that any third party licenses
EAS as its BSW.** The census `design_wins` field makes the same distinction in the other direction, noting that "EAS
ships in its own controllers at volume" — self-supply is the one adoption claim that is structurally unimpeachable.

**Third-party ecosystem items** (§6) — SemiDrive 2022-11-07, FlagChip 2023-03-07, Nucleisys 2024-04-11, Immorta
2026-10-22 — are the strongest *independent* public corroboration that the product exists and is integrated with real
silicon; note they are mutual-marketing co-announcements, i.e. vendor-adjacent rather than neutral.

**Other lanes' cross-references:** census `SW-L06-001` (NVIDIA) lists "HiRain/ZEEKR" among DRIVE-based programmes, and
`L02-031` records the AP product appearing in 智驾/座舱/中央/车身/动力底盘 domain controllers and T-BOX SoCs, classified
as a **vendor claim**; the cechina product page for the company is dated **2024-11-06** (census).

**Quantified adoption claims: none.** The CP page's evidence sentence is "已得到众多国内外主机厂、零部件厂商的认可" —
"[has] recognition from many domestic and foreign OEMs and component makers"; the AP page's is "和多家国内外主流厂商完成
量产适配，助力多家OEM车型项目开发及量产" — "many", no count, no name, no date. Compare ETAS's "350+ customers /
4 billion ECUs in production" and Vector's module/package counts (D06/D07 §8). **HiRain publishes the weakest quantified
adoption story of the four while plausibly having one of the strongest real deployment bases (its own ECUs) — which is
exactly the profile of a black-box supplier.** Wave 1 already flagged the flip side of the dual role: "HiRain is a
competitor Tier-1 makes some OEMs treat it as a black box" (SW-L05-034 `integration_risk`).

**China-market frame for the campaign.** adjudications.md line 697-699 groups HiRain with Neusoft Reach and Puhua as the
国产AUTOSAR三巨头 and concludes "**China is not forking AUTOSAR; it is buying a seat in it while legislating around
it**." D08 is the dossier that tests that sentence hardest, because HiRain is the only one of the three with a dated
Western-assessor product certificate (TÜV NORD, 2020-10-10) **and** the only one that has published an ASR identifier
(R21-11) on its own product page.

## 9. Lock-in mechanics

**Technical lock-in: the lowest of the four — because of the source code.**
"嵌入式源码交付" changes the arithmetic that governs D05/D06/D07. A licensed BSW delivered as readable C source can be
recompiled for a new derivative, patched for an erratum, and kept building after the vendor relationship ends; a
binary/object-code stack cannot. Vector's model — "no delivery, update, or document access without contacting Vector",
BSW packages gated behind a CSP and a 3-week lead time (D06 §7/§9) — and ETAS's JS-gated download centre (D07 §2/§9)
have **no equivalent** here. The trade is explicit: **HiRain sells you the exit hatch in the form of the product.**
Caveats that stop this being a clean win: nothing public states the **rights** attached to that source (modify?
re-certify? redistribute within a group? escrow for production?), and there is no public licence text at all (§7).

**But the configuration layer is as proprietary as any.** EAS.Configurator's project files and its built-in RTE
generation (Data Mapping / Task Mapping) are the same class of dependency as Vector's `.dcf` and ETAS's ISOLAR project
data: only the documented *inputs* are portable (ARXML, DBC, LDF, ODX, PDX). With **no public documentation, no version
number, and no exported module list**, migration cost cannot be estimated from public material — the estimate requires
the vendor's own engineers, which is itself the lock-in mechanism ("本地化团队提供现场集成和产品使用培训服务").

**MCAL boundary pulls in silicon dependency.** The FlagChip item is explicit that HiRain delivered **MCAL** for the
FC4150 boards (2023-03-07) and offers "MCAL、BSW、RTE、CDD和SWC" bottom-up. Where HiRain's MCAL is on the critical path,
the classic clean cut between BSW vendor and silicon vendor disappears — and the replacement path runs through a
Chinese silicon supplier, not through a neutral boundary. On the AP side the equivalent coupling is the integrated C++
build plus proprietary manifest flow ("AP.Assistor…根据配置生成manifest文件…可实现动态部署").

**Certification scoping, the same trap as D06/D07.** The TÜV NORD ASIL-D certificate is tied to the artefacts as
assessed in 2020 — modules, versions, and compiler/derivative configuration as presented then. Modify the delivered
source and the safety argument inherited from the certificate no longer applies without your own qualification. **The
source code gives engineering freedom; the certificate does not follow it.**

**Strategic lock-in, which is the real risk category here.** HiRain competes with its own customers in domain
controllers (5 categories named on its AP page; its electronics segment is 2025 H1 RMB 2.546 bn, +51.56 %). A Tier-1
that buys its BSW from a Tier-1 hands a competitor its architecture, its ARXML, its timing/task model and its OEM
programme slate, plus on-site vendor engineers inside its repo. No census record quantifies this; it belongs in the
L05 discussion as a structural conflict, not a contractual one.

**No open-source foothold.** Unlike ETAS (S-CORE, D07 §9) there is no partial-exit path to an open stack tied to
HiRain's line; if you leave, you land on a Western vendor or on Eclipse S-CORE / open-source BSW (D13), and then you own
the qualification work yourself.

## 10. Integration risk and known failure modes

- **ASR currency is a ceiling, not a footnote.** A CP line whose published baseline is **R21-11** (CN page) or
  "**AUTOSAR 4.x**" (EN page) cannot, on public evidence, carry the features that the 2026 programmes actually specify:
  the R22-11→R25-11 CP evolution, Ethernet-heavy zonal topologies, **Classic-platform DDS** (opened in R25-11 per D10),
  SOVD-style service-oriented diagnostics, TSN breadth. This interacts with the campaign's memory-shortage finding
  (adjudications.md line 862: "the memory shortage is an architectural driver, not a procurement footnote") only
  obliquely — HiRain's page does not make memory-footprint claims at all, unlike ETAS's "up to 50 %" (D07 §1).
- **Version invisibility blocks upgrade planning.** No version, no release notes, no known-issue list, no ASR mapping
  table → an OEM cannot write an upgrade clause into a contract because there is nothing to reference.
- **Evidence staleness.** The whole safety case rests on 2020-10-10 announcements with no published surveillance,
  re-issue, or scope document; the organisation-level ISO 26262:2018 upgrade came in 2021, so the product certificate's
  edition is genuinely ambiguous (§5).
- **Bilingual-site divergence is a diligence hazard.** Module count (**70+** CN vs **50+** EN), version (**R21-11** CN vs
  "**AUTOSAR 4.x**" EN), assessor **named only in Chinese**, tool names **listed only in Chinese**. The EN site is
  machine-translated and shows it: logo alt text "**Longitudinal and Longitudinal Hengrun**" for 经纬恒润, and a stale
  pandemic-era line on the English product page ("progress support will not be affected during the epidemic"). Expect
  the authoritative engineering artefacts to be Chinese-language and to need translation in the safety case.
- **Cybersecurity evidence gap for export programmes.** No ISO/SAE 21434, TISAX or CSMS statement found (§4) — for an EU
  type-approval path this is a hard supplier-onboarding item, independent of AUTOSAR quality.
- **Competitor-as-supplier.** §9; also recorded by wave 1 in SW-L05-034 as the reason some OEMs treat HiRain as a black
  box.
- **Naming drift inside the vendor's own communications** — "INTEWORK-EAS", "INTEWORK-EAS-CP", "**HIRAIN OS**",
  "**HIRAIN OS.EAS-CP**" (2026-10-22) — means BOM/contract/Part-Number hygiene is on the customer: a purchase document
  naming one may not match a certificate naming another.
- **AP release lag** — R19-11/R22-11 against a R26-11 current Adaptive release (D09 §1), with **no safety wording** on
  the AP page at all (§5). Wave 1's `integration_risk` "AP release lag (R19-11/R22-11 vs R25-11)" is confirmed and, for
  safety-bearing AP uses, understated.
- **Method note for later passes:** what is *absent* from public sources here is itself data — no errata, no customer
  complaints, no independent technical write-ups, no conference papers were reachable in this pass, so the negative
  findings cannot be read as quality signals, only as coverage limits.

## 11. Alternatives and the actual trade

Same question as D05 §11, D06 §11, D07 §11: **what does a Tier-1 actually pay for, and what does it give up?**

| | EB tresos (D05) | Vector MICROSAR (D06) | ETAS RTA-CAR (D07) | **HiRain EAS.CP / EAS.AP (this dossier)** |
|---|---|---|---|---|
| Public version signal | Generations only; one ASR mapping published (R20-11) | No BSW train; package + sprint; tools/drivers public (26.41.0, 2026-12-10) | No public version on product pages, but dated artefacts + public JS-gated certificate folder | **No product version at all. CP baseline stated as R21-11 (CN page) / "AUTOSAR 4.x" (EN page); AP stated R19-11 + R22-11, ARXML back-compatible to R19-03. Cadence visible only via port announcements: 2022-11-07, 2023-03-07, 2024-04-11, 2026-10-22** |
| Free evaluation | Yes, public, five named targets | Gated "Request Eval Bundle" form | Classic: not public; Adaptive: AWS Marketplace Starter Kit | **Not public. Contact = phone / market_dept@ / purchase@. Delivery is on-site integration + paid training** |
| Third-party safety evidence | exida 2017-03-09 ASIL D (RTE/OS/TimE/E2E), no number found | **Best**: exida report 1410-091-C R004, certificate V1R3, surveillance 2020-04-23 | RTA-OS + RTA-RTE "certified for ISO 26262" (public JS folder, IDs unextracted); RTA-VRTE ASIL-B by TÜV Süd, ASIL-D SEooC pending | **TÜV NORD (TÜV北德) HQ review: ISO 26262 product ASIL-D certificate for INTEWORK-EAS (2020-10-10 10:06) + Tianjin production-process ASIL-D (2020-10-10 10:12); dev/production-system/production-line process certs; 680 safety documents, 2-year assessment; NO certificate number, edition, module scope, expiry or re-certification since; AP line has zero safety wording** |
| Distinct strength | Widest public evaluation surface; Rust in Classic | Largest MCU breadth/installed base; complete tool ecosystem; citable exida artefacts | Memory footprint ("up to 50 %"); 60+ MCU/compiler ports; standalone RTA-OS; Qualification-Pack as an SKU; S-CORE open base | **Source-code delivery as a standard offer; module-by-module purchase ("模块可灵活组合选购"); multiple licence types; OEM-specific variants; ports to the domestic-MCU roadmap (SemiDrive E3, FlagChip FC4150, Nucleisys RISC-V, Immorta IM94); AP on Linux/Android/QNX; local-language volume support; a Tier-1's own production floor behind the QA story (CNAS 2014, PACCAR/Navistar/FAW name-plates)** |
| Distinct give-up | Version visibility; upgrade planning | .dcf dependence, Vector-only delivery/update channel, quote-gated pricing, BSW release invisibility | No public price model; certification scope/edition/ASIL not stated; evidence unarchivable behind JS; Bosch-roadmap coupling | **ASR currency (R21-11 vs R25-11; R19-11/R22-11 vs R26-11); no docs portal, no release notes, no known-issue list, no port count; no module-scope or number for the ASIL-D certificate and nothing since 2020; no ISO/SAE 21434 / TISAX / CSMS / ASPICE-level statement; English site machine-translated and materially divergent from Chinese (50 vs 70 modules, "4.x" vs R21-11); the supplier is your competitor, with your architecture and its own controllers in the same domains; no export-side certification trail; ~1.5 % FY2025 net margin and a 6.9 pp R&D-intensity drop in 2025 behind a 20-year platform commitment** |

**Verdict.** HiRain is the mirror image of ETAS. Where ETAS sells **evidence as a product** (Qualification Packs) and
hides its code and its prices, HiRain **sells the code and hides the evidence**: the strongest public commercial terms
in this wave — readable source, per-module purchase, OEM-specific variants — attached to the weakest public
documentation and the least verifiable certification story (assessor named and dated, everything else unpublished).

A Tier-1 buying EAS is buying: (1) the ability to own and port the BSW it pays for; (2) immediate alignment with the
Chinese silicon roadmap and with a supplier that already runs its own controllers in volume through PACCAR-, Navistar-
and FAW-audited processes; (3) on-site integration in Chinese, fast. It is giving up: (1) any public statement of where
the software sits relative to ASR R25-11/R26-11; (2) the ability to *cite* the safety case — no certificate number, no
scope, no re-audit since 2020-10-10; (3) cybersecurity/process evidence that EU programmes require (21434/TISAX); (4)
arm's-length procurement, because the vendor sells competing controllers.

**Substitutes, by programme type.** For a **China-market** vehicle where domestic silicon is mandated or priced-in:
**Neusoft Reach NeuSAR** (D11) and **Puhua/iSOFT** (D09) are the direct alternates — the 国产AUTOSAR三巨头 grouping in
adjudications.md line 697-699 is the market's own categorisation, and the tie-breakers are chip relationships, not
AUTOSAR features. For a **global** programme: **Vector** if procurement needs the deepest citable assessor trail and
the broadest MCU base (D06); **EB** if a free, public evaluation and virtual-ECU trials drive the decision (D05);
**ETAS** if memory footprint and a large named port list decide it (D07); **Eclipse S-CORE / open-source BSW** (D13) if
the programme can carry its own qualification — an option HiRain's source-code offer partially duplicates, at the price
of owning everything.

**The single most valuable sentence wave 1 should take from this dossier:** *HiRain is the only BSW vendor in this study
that publicly sells source code and per-module licences, and the only one whose entire third-party attestation consists
of two six-minutes-apart news items dated 2020-10-10 — so the commercial terms are legible and the safety evidence is
not, which is the reverse of every Western vendor here.*

## 12. Open questions

1. **TÜV NORD certificate identifiers, edition and module scope** for the INTEWORK-EAS product ASIL-D certificate
   (announced 2020-10-10) — the certificates are posted only as JPG images on `/news/…-135.html` and `/news/…-136.html`.
   Needed: report number, ISO 26262 edition (2011 vs 2018), covered modules (OS? RTE? comms? memory? MCAL boundary?),
   validity and surveillance dates.
2. **Was anything re-certified between 2020-10-10 and 2026-12-26?** No item found. Decisive for §5 and for any safety
   case that inherits the certificate.
3. **Which object carries SC1–SC4?** The English page claims OS support for SC1–SC4; no evidence package, safety manual
   or OS-specific certificate is public. Does the "safety manual" even exist as a deliverable, and in which language?
4. **Is the CP baseline still R21-11 in December 2026,** and what is the uplift plan to R24-11/R25-11 (DDS-in-Classic,
   TSN, SOVD, zonal Ethernet)? The "可提供主流OEM定制版本" wording suggests variant forks per OEM rather than one train —
   each fork is a separate qualification problem.
5. **Reconcile 50 vs 70 modules** and obtain the module list (the architecture diagram is an image).
6. **Source-code rights:** modify, recompile for new derivatives, redistribute within a group, escrow, and whether the
   ASIL-D argument transfers to modified code. Nothing public; **this is the highest-value unread document in the
   dossier** (the licence agreement itself).
7. **Prices / licence types / production royalties** — none published; whether EAS is separately priced at all or is an
   attach to 研发服务 contracts.
8. **Western-MCU ports** — public evidence for Infineon AURIX, NXP S32, RH850, TI, ST, Microchip; plus a supported
   compiler list. Determines whether EAS is a global option or a China-programme option.
9. **AUTOSAR partnership tier today**, and the arbiter between HiRain's "国内首家AUTOSAR软件供应商会员 (2009)" and
   Puhua's "first Chinese premium partner" (adjudications.md line 697-699).
10. **EAS.AP functional-safety status in 2026** — the 2020 news promised exploration of AP safety with TÜV NORD and TÜV
    Rheinland; the current AP page is silent. Also: which SoCs and which OEM programmes, and what "量产适配" means
    numerically.
11. **Tool inventory reconciliation** — wave 1's "INTEWORK-TEST, SIM, DM" names and the "sold bundled with INTEWORK
    toolchain" licence statement are not corroborated on any page fetched here; the EAS-CP page names only
    EAS.Configurator and EAS.SwcDesigner.
12. **Geehy support** — census-only claim; no dated third-party item found.

### Conflicts with census records (reported, not edited)

- **Conflict A — SW-L05-034 `certification`: "vendor page states certifications … but no certificate numbers published
  - single-source".** **Narrowed and improved.** The assessor is named and dated: **TÜV NORD (TÜV北德集团) headquarters
  review; ISO 26262 product functional-safety ASIL-D certificate for INTEWORK-EAS; published 2020-10-10 10:06**, plus a
  same-day **production-process** ASIL-D certificate for the Tianjin plant (10:12) and the enumerated trio "ISO26262
  开发流程认证、生产体系认证、生产线认证". It is therefore **not single-source** in the sense of resting only on a
  product-page adjective — there are two dated news artefacts with an external assessor named. What remains true is
  that **no certificate number, edition, module scope or expiry is published**, and the certificates are images.
  Recommended field: `certification: "ISO 26262 product ASIL-D (TÜV NORD, announced 2020-10-10) + ISO 26262 process
  ASIL-D (dev + production, 2020-10-10); org-level ISO26262:2011 audit 2018 → ISO26262:2018 upgrade 2021;
  CMMI-DEV v2.0-L3 2021-08; CNAS 2014-05; no certificate IDs public"`.
- **Conflict B — adjudications.md line 444-446** ("no certificate/report numbers exist in public material for QNX OS for
  Safety 8.0, Hypervisor for Safety 8.0, INTEGRITY/Multivisor, RTA-OS, COQOS, MICROSAR Safe, VOSySmonitor or SkyOS-M").
  **HiRain is absent from the list it is supposed to enumerate.** Its gap is at least as severe as RTA-OS's (RTA-OS at
  least has a public certificate folder), so the gap list should include **INTEWORK-EAS** — with the asymmetry recorded
  the other way too: the census's "no numbers" phrasing hides that HiRain *does* disclose assessor + date + ASIL +
  document counts, which RTA-OS's page does not. Recommend both corrections together so the gap list stays comparable.
- **Conflict C — same product page, two languages, two facts.** `standards`/module-count fields must record the split:
  CP baseline **R21-11** (CN `/product/…-480.html`) vs "**AUTOSAR 4.x**" (EN `/product/480.html`); "**70多个**" modules
  (CN) vs "**more than 50**" (EN); both fetched 2026-12-26. A single-value `standards` field is not adequate. D05/D06
  precedent: record both with source-site labels.
- **Conflict H — adjudications.md line 697-699 and the L02 lane notes line 74: "HiRain shipping R19-11/R22-11".**
  **Correct but mis-scoped.** R19-11/R22-11 is the **Adaptive** pair, from the EAS.AP page. The **Classic** page names
  R21-11. Applying the AP pair to the CP record (as the shorthand invites) under-states CP currency by one release and
  mis-attributes the C++11/C++17 statement, which is also AP-only.
- **Conflict D — SW-L05-034 `license`: "proprietary … sold bundled with INTEWORK toolchain (TEST, SIM, DM) and
  engineering services".** The **tool names are not corroborated** by any page fetched 2026-12-26; the vendor's own CP
  page names only **EAS.Configurator** and **EAS.SwcDesigner** (plus **AP.Assistor** on AP). The bundled-with-services
  characterisation is *supported* — EAS is published under 研发服务 and the page's value proposition is dominated by
  integration and training services — and the newly found published terms ("模块可灵活组合选购", "多种License类型",
  "嵌入式源码交付") should be added; the **source-code delivery fact is missing from the record entirely** and is the
  most procurement-relevant sentence on the page.
- **Conflict E — entity duplication and founding date.** One company appears as `L02-031` (entity,
  `founded: null` with note "2003 commonly cited but not confirmed"), `L05-009` (`kind: tier1`, `founded: 2003`,
  "AUTOSAR member since 2009"), `SW-L05-034` (CP product) and `SW-L02-034` (AP product). Verified legal names for the
  canonical record: **北京经纬恒润科技股份有限公司 / Beijing Jingwei Hirain Technologies Co., Inc.**, SSE STAR
  **688326**, ticker suffix **-W** (weighted-vote) — the "-W" and the code are absent from `L02-031`. Also
  **SW-L02-034 `certification: []` (empty) contradicts SW-L05-034's unnumbered certification claims**: either the AP
  record is right that there is no certification (true — the AP page has **no safety wording at all**, §5), in which
  case the CP/AP distinction should be explicit in both records, or the AP record is simply under-filled. The former is
  what the sources support.
- **Conflict F (adjacent, cross-vendor) — Puhua `L02-024` vs "iSOFT Infrastructure Software Co., Ltd. (普华基础软件)"
  `L05-007`.** Confirmed during this pass as a **same-company duplicate/alias pair**, which inflates any count of
  Chinese AUTOSAR vendors used in §11 comparisons ("三巨头" arithmetic depends on it). Reported here because D08 is the
  dossier that runs the Chinese-vendor comparison; no lane edit made.
- **Conflict G (adjacent, cross-vendor) — Vector entity `L05-004`: founded 1988 and "STAR-RTE" among its programs.**
  D06 §12 already flagged **STAR-RTE as unverified**; this pass adds that the census's **1988** conflicts with D06's
  1987 founding figure, i.e. the entity lane needs its own check. Unrelated to HiRain; recorded so the same edit pass
  fixes both.
- **Cross-reference notes for the consolidation pass:** (i) **D07 §11's HiRain cell "Vendor-claimed only" should be
  upgraded** to "TÜV NORD product ASIL-D, announced 2020-10-10; no ID/edition/scope published" — D08 §5 is the source.
  (ii) **D06 §10's claim that HiRain faces no licence/export risk** (D06 line 326) is worth re-reading: the risk
  direction is inverted — HiRain is *exposed* to Western customers' cybersecurity/21434 onboarding requirements rather
  than to export controls on its own tooling, and the missing 21434/TISAX trail (§4) is a real barrier for EU programmes.
  (iii) **`HIRAIN OS` and `HIRAIN OS.EAS-CP`** should be added to the alias table (adjudications.md line 1077 already
  canonicalises `hirain`). (iv) **`INTEWORK-EAS-Boot`** (`/product/…-728.html`) is a product object no census record
  carries. (v) HiRain's FY2025 **RMB 6.848 bn / RMB 99.54 m net** belongs in the market-size lane (L02) next to
  ETAS €542 m (2025) and Vector ~€770 m (2019), and resolves no unit conflict but should carry an explicit currency tag
  to prevent the class of error recorded at adjudications.md line 1017. (vi) The **AP page's explicit Linux/Android/QNX
  POSIX support** is a useful corroboration for the L04 QNX-for-safety lane: a Chinese BSW vendor shipping on licensed
  QNX is a market fact the QNX record does not currently note.

## Sources

1. **HiRain (CN), INTEWORK-EAS-CP product page** —
   `https://www.hirain.com/product/AUTOSAR%E8%A7%A3%E5%86%B3%E6%96%B9%E6%A1%88---INTEWORK-EAS-CP-480.html` — fetched
   **2026-12-26**; page-CMS createTime/updateTime **2025-03-16**, tenant pcPublishTime **2026-10-08**. Primary for
   §1/§2/§3/§5/§6/§7/§9. Verbatim strings used: "INTEWORK-EAS-CP（ECU AUTOSAR Software）是经纬恒润自主研发的符合AUTOSAR
   标准的软件产品"; "支持AUTOSAR R21-11版本，可提供主流OEM定制版本"; "支持多核部署，Postbuild，Bmc多核库"; "提供70多个
   标准模块，嵌入式源码交付，模块可灵活组合选购"; "多种License类型来满足客户不同的研发和项目需求"; "开发流程和产品获得
   功能安全ASIL-D双证书"; "符合CMMI和ASPICE的开发流程，近十几年量产经验"; "已适配国内外芯片厂家多款芯片及多种编译器环境";
   "EAS.Configurator…一键生成配置代码…Data Mapping和Task Mapping"; "EAS.SwcDesigner…生成标准Arxml文件";
   "自2009年加入AUTOSAR组织…历经多个版本的迭代，已得到众多国内外主机厂、零部件厂商的认可". **Grade B** (vendor primary,
   undated marketing copy, dated CMS metadata).
2. **HiRain (EN), INTEWORK-EAS-CP product page** — `https://en.hirain.com/product/480.html` — fetched **2026-12-26**;
   page timestamps **2025-03-18**, tenant pcPublishTime **2026-07-02**; footer "Copyright © 2025 Beijing Jingwei Hirain
   Technologies Co., Inc.". Basis for the CN/EN divergence finding: "supports AUTOSAR 4.x version"; "more than 50
   standard modules, embedded source code delivery, modules can be flexibly combined and purchased"; "Flexible license
   authorization methods"; "functional safety ASIL-D dual certificates"; "Comply with CMMI development process, 10 years
   of mass production experience"; "AUTOSAR OS independent research and development capabilities, Support SC1-SC4 levels,
   Support Multi-core OS"; "EAS.BSW … provided to users in the form of source code"; "seamless integration with
   third-party MCAL tool chains". **Machine-translated site** (logo alt "Longitudinal and Longitudinal Hengrun";
   residual pandemic-era support line) — grade **C** for wording, **B** for the fact of divergence.
3. **HiRain (CN), INTEWORK-EAS-AP product page** —
   `https://www.hirain.com/product/AUTOSAR%E8%A7%A3%E5%86%B3%E6%96%B9%E6%A1%88---INTEWORK-EAS-AP-484.html` — fetched
   **2026-12-26**; page timestamps 2025-03-16. Primary for §2b/§3/§6: "遵循AUTOSAR Adaptive R19-11和R22-11规范，使用
   C++11、C++17语言开发"; "在标准功能基础上，拓展实现了DoIP Client和UDS Router等功能"; "AP.Assistor…服务接口、进程、软件
   集群、以太网通道…指导从0创建工程"; "向下兼容R19-03对应ARXML文件"; "根据配置生成manifest文件…可实现动态部署"; "集成
   C++编译环境"; "EAS.AP已适配Linux、Android、QNX等多个主流车载 POSIX 操作系统。成功搭载入智驾、座舱、中央、车身、动力
   底盘域控及TBOX内的SOC平台，和多家国内外主流厂商完成量产适配"; "IP自主可控：核心技术完全自研（SOME/IP、DDS等）";
   "丰富灵活的License模式：满足OEM、供应商等不同客户的不同需求". **Zero ISO 26262 / ASIL wording on this page — the
   §5 finding.** Grade B (vendor primary).
4. **HiRain (CN), "喜讯 | 经纬恒润自主AUTOSAR软件获得产品功能安全ASIL-D证书"** —
   `https://www.hirain.com/news/喜讯--7C-经纬恒润自主AUTOSAR软件获得产品功能安全ASIL-D证书-135.html` — **发布时间
   2020-10-10 10:06**, fetched 2026-12-26. The load-bearing §5 source. Verbatim: "顺利通过TÜV北德集团（以下简称北德）
   总部审查，获得ISO26262产品功能安全ASIL-D证书"; "经纬恒润于2009年加入AUTOSAR组织，是国内首家AUTOSAR软件供应商会员";
   "形成流程体系文件数百份，并对几十个AUTOSAR软件、数万条AUTOSAR需求逐一进行功能安全分析，形成产品需求分析、功能安全分析、
   测试等文档680份。与北德审查人员进行了长达2年的合作"; "在操作系统、通信、内存管理、与MCAL的集成、工具链等多个方面";
   "未来…继续与北德、莱茵等专业咨询公司合作，探索以太网、AUTOSAR Adaptive Platform的功能安全". **Note:** the live page
   reads "成为获得北德产品功能安全ASIL-D认证的AUTOSAR软件产品" where the search-engine snapshot of the same sentence
   includes "国内首个"; the superlative appears to have been removed from the page — recorded as a C-grade textual
   discrepancy rather than a claim.
5. **HiRain (CN), "喜讯 | 经纬恒润天津工厂获得功能安全生产流程ASIL-D证书"** —
   `https://www.hirain.com/news/喜讯--7C-经纬恒润天津工厂获得功能安全生产流程ASIL-D证书-136.html` — **发布时间
   2020-10-10 10:12**, fetched 2026-12-26. Verbatim: "天津工厂，顺利通过TÜV北德集团总部审查，获得ISO26262功能安全生产流程
   ASIL-D等级证书！"; "经纬恒润由此成为国内生产流程及生产线实体均通过TÜV北德集团认证的汽车电子产品供应商！";
   "经纬恒润陆续通过了ISO26262开发流程认证、ISO26262生产体系认证、ISO26262生产线认证"; images captioned "功能安全
   生产流程认证证书 / 经纬恒润天津工厂认证审核单 / 功能安全开发流程认证证书" (**images, not PDFs — no OCR performed**).
   Adjacent links used as leads: "…车载以太网测试实验室再次通过长城汽车资质认证" (item 137) and "经纬恒润荣获Navistar
   Annual Diamond Supplier Award！" (item 134). Grade B.
6. **HiRain (EN), "Company Certification" (awards/process certificates)** —
   `https://en.hirain.com/blank221.html` — fetched **2026-12-26**; page timestamps 2025-03-18. Basis for §4/§8 verbatim:
   "multi system integrated management system based on IATF16949, ISO14001, ISO45001, CMMI, ISO26262, ASPICE, VDA6.3 &
   6.5"; TS16949 system 2006 / first certification **2008**; ISO14001 + OHSAS18001 first **2018**; "CMMI-DEV v1.3-l2 …
   2012", "v1.3-l3 … August 2015", "v2.0-l3 … August 2021"; "The ISO26262 standard has been introduced since 2016, and
   passed the ISO26262:2011 certification audit for the first time in 2018, and passed the ISO26262:2018 upgrade
   certification in 2021"; central laboratory 2011, ISO/IEC 17025, **CNAS May 2014** (image alts "CNAS Certificate :
   2019", "National Laboratory CNAS：2016"); "PACCAR: 2018 Development Collaboration Award", "PACCAR China：2019 Best New
   Supplier", "Navistar: 2018 Best Collaborative Development Supplier award", "FAW Jilin : 2018 Strategic Cooperation
   Award". **No product ISO 26262 certificate and no ASIL-D certificate shown on this page.** Grade B (vendor primary);
   the *absence* of 21434/TISAX/CSMS is a negative finding, grade C.
7. **Immorta Semiconductor (芯必达), "芯必达IM94 系列完成AUTOSAR 适配，助力车身控制高效开发"** —
   `https://www.immorta.com/news/504.html` — dated **2026-10-22**, surfaced via search 2026-12-26. Verbatim: "芯必达IM94
   系列车规级MCU 已完成与经纬恒润 HIRAIN OS.EAS-CP 的AUTOSAR Classic Platform (CP) 基础软件适配". Companion vendor
   article: `https://www.hirain.com/news_detail/527.html`, "软硬协同 | 经纬恒润HIRAIN OS成功适配芯必达IM94系列车规级MCU",
   same date. **Basis for the §12 naming conflict (`HIRAIN OS.EAS-CP`) and the only 2026-dated technical item found.**
   Grade B (counterparty announcement, date printed by the publisher; full text not re-fetched in this pass).
8. **SemiDrive (芯驰) / FlagChip (旗芯微) / Nucleisys (芯来) adaptation announcements** —
   `https://www.semidrive.com/en/news/view-Mzc5MzE=.html` (**2022-11-07**, "多核操作系统AUTOSAR OS及INTEWORK-EAS-CP
   基础软件成功适配芯驰科技的高性能MCU'控之芯'E3"); `https://www.flagchip.com.cn/News/1/4.html` (**2023-03-07**,
   "完成了对FC4150FXXX系列芯片的支持…MCAL软件…完全支持CP AUTOSAR自下而上的完整解决方案(MCAL、BSW、RTE、CDD和SWC)");
   `https://nucleisys.com/newsdetail.php?id=319` (**2024-04-11**, "在芯来提供的HP060开发板上成功适配芯来科技的RISC-V
   处理器"). Grade **B/C** — counterparty marketing, dates printed; text taken from search snapshots plus the census,
   not full-page fetches.
9. **HiRain investor-relations and financial disclosure stream (SSE STAR 688326)** — cninfo stock page linked from the
   HiRain footer (`…?stockCode=688326&orgId=9900048779`); eastmoney 业绩快报 line "业绩快报：2025年1-12月快报披露，
   营业总收入68.48亿元，归属净利润9954万元" (surfaced 2026-12-26); 2025 annual-report summary PDF published
   **2026-04-25** via `file.finance.sina.com.cn/.../2026-04-25/12189514.PDF` (PDF CreationDate 2026-04-24 18:39 +08,
   WPS); 2025 H1 report **2025-08-27** (`file.finance.qq.com/finance/hs/pdf/2025-08-27/1224578807.PDF`); analyst note
   **2025-09-01** (`pdf.dfcfw.com/pdf/H3_AP202509011737579193_1.pdf`, "2025年H1 电子产品业务收入为25.46亿元，同比
   +51.56%"); 2026 H1 report (`notice.10jqka.com.cn/api/pdf/c5cce68cd6c2192c.pdf`, period 2026-06-30). Figures used:
   **FY2025 revenue RMB 6.848 bn, net profit attributable RMB 99.54 m; R&D/revenue 15.45 % (2025), 22.36 % (2024),
   22.88 % (2023), 18.52 % (2025 H1), 23.35 % (2026 H1)**. **Method limit: the PDFs returned compressed object streams
   and were not text-parsed in this pass** — all figures come from aggregator/flash-report renderings of the disclosed
   documents. Grade **B** for the flash-report headline pair, **C** for the R&D ratios; the RMB→EUR conversion
   (≈ €0.87 bn at ~7.9) is my arithmetic, not a source.
10. **Census (wave-1) records, read-only** — the L05 record **SW-L05-034** (`registers/corrections.json`) (CP; `certification` "no certificate
    numbers published - single-source"; `license` "bundled with INTEWORK toolchain (TEST, SIM, DM)"; `integration_risk`
    AP lag + "competitor Tier-1 … black box"; `bsp` FlagChip FS805x-class, Geehy, Nucleisys 2024-04-11),
    the L02 record **SW-L02-034** (`registers/corrections.json`) (AP; `certification: []`; "source/binary licence"; HP060 2024-04; "no public
    developer community"; Zhihu 2022 R19-11 + C++11 note), **L02-031** (entity; `founded: null`, "2003 commonly cited
    but not confirmed"; cechina page 2024-11-06; AP-in-five-domains as vendor claim) and **L05-009** (`kind: tier1`,
    founded 2003, "AUTOSAR member since 2009", design wins/losses); plus **L05-004** (Vector entity: founded 1988,
    "STAR-RTE"), **L02-024 / L05-007** (Puhua vs iSOFT same-company alias), **SW-L06-001** (NVIDIA: "HiRain/ZEEKR").
11. **adjudications.md (wave-1 roll-up), read-only** — lines 444-446 (certificate-number gap list, which omits HiRain),
    697-699 (国产AUTOSAR三巨头; Puhua "first Chinese premium partner"; CAPI 1.0 on 2026-10-28; "China is not forking
    AUTOSAR; it is buying a seat in it while legislating around it"), 786-790 (seven Adaptive implementations, zero
    published conformance certificates), 813-814 (dossier-wave re-check rule), 862 (memory shortage as architectural
    driver), 179 (LABCAR→Vehinfo; DESK-LABCAR v3.8.0), 1017 (ETAS `542` unit conflict), 1077 (alias canonicalisation).
12. **Sister dossiers in this wave, for cross-references** — `dossiers/D05-eb-tresos.md` (exida 2017-03-09 ASIL D, no
    number; free evaluation as the origin of the §11 table), `dossiers/D06-vector-microsar.md` (exida report
    **1410-091-C R004** / certificate **V1R3** / surveillance **2020-04-23**; 29+19 modules; Vector Driver Package
    **26.41.0**, 2026-12-10; SIP→BSW Package; line 326 export-risk claim), `dossiers/D07-etas-rta.md` (RTA-OS/RTA-RTE
    "certified for ISO 26262" with a public-but-JS certificate folder; RTA-VRTE **TÜV Süd ASIL-B**, ASIL-D "actively
    pursuing"; "**more than 60 microcontrollers and compiler ports**"; **€542 m 2025**; §11 table origin),
    `dossiers/D09-autosar-capi-rights.md` (AP **R26-11** as current per wave 1; HiRain INTEWORK-EAS listed among
    commercial AP stacks), `dossiers/D10-someip-vsomeip.md` (Classic-to-DDS opened in R25-11),
    `dossiers/D58-eb-corbos.md` line 141 (already uses "R21-11/R22-11 (NeuSAR/HiRain)" as comparison data points),
    `dossiers/D11-neusoft-reach-neusar.md` (direct Chinese alternate; cross-reference, not duplicated),
    `dossiers/D13-eclipse-s-core.md` (the open-stack exit route).
13. **AUTOSAR Consortium, "R25-11 release overview"** — **2025-11-27** — reference point for the currency gap in
    §2/§10, used identically in D07 §2 (source 14 there).
14. **Access / method notes for this dossier.** (a) `hirain.com` and `en.hirain.com` **server-render readable body
    text**, so §1–§7 rest on primary vendor prose — unlike elektrobit.com in D05. (b) The DCloud/thefastmake tenant JSON
    embedded in every page gives **createTime/updateTime/pcPublishTime stamps**, which is how the CN-vs-EN divergence and
    the 2025-02-28 site rebuild were dated; these are **migration** dates, so printed article dates (发布时间) were used
    for content claims. (c) **Certificate images (JPG) were not OCR'd** and **financial PDFs could not be text-extracted**
    (compressed object streams) — the two hard limits that keep this dossier at grade C on the evidence axis despite
    grade B on the vendor-prose axis. (d) No git commands were run and no file outside
    `C:\workspace\sdv-landscape\dossiers\` was written in preparing this dossier.

```yaml
id: D08
records: [SW-L05-034, SW-L02-034, L02-031, L05-009]
artifact: "INTEWORK-EAS-CP (AUTOSAR CP BSW/OS/RTE + EAS.Configurator/EAS.SwcDesigner) and INTEWORK-EAS-AP (R19-11/R22-11, AP.Assistor); plus INTEWORK-EAS-Boot; OS brand 'HIRAIN OS'"
owner: "北京经纬恒润科技股份有限公司 / Beijing Jingwei Hirain Technologies Co., Inc. (SSE STAR 688326, '-W' weighted-vote listing)"
buildable: "conditional - strongest published buildability terms in the study (source-code delivery, per-module purchase), weakest published documentation (no docs portal, no API reference, no version data)"
evidence_grade: C   # vendor prose is grade B; zero third-party documents readable; assessor named but certificate unreadable
company_anchor: "FY2025 revenue RMB 6.848 bn, net profit attributable RMB 99.54 m (~1.5% margin); R&D/revenue 15.45% (2025) vs 22.36% (2024) vs 22.88% (2023); H1-2025 electronics revenue RMB 2.546 bn +51.56%; ~EUR 0.87 bn at 7.9 RMB/EUR (own conversion) - vs ETAS EUR 542 m (2025), Vector ~EUR 770 m (2019)"
version_reality:
  cp_asr: "R21-11 (Chinese product page) / 'AUTOSAR 4.x' (English product page) - same product id 480, two answers; current CP baseline per campaign = R25-11 (2025-11-27)"
  ap_asr: "R19-11 and R22-11; ARXML back-compatible to R19-03; languages C++11/C++17; campaign-current AP release = R26-11"
  product_versions: "none published anywhere; no release notes, no known-issues list, no docs portal, no downloads"
  dated_proxies: [2020-10-10 certificates, 2022-11-07 SemiDrive E3, 2023-03-07 FlagChip FC4150, 2024-04-11 Nucleisys HP060, 2026-10-22 Immorta IM94]
cert_refs_found:
  - "TUEV NORD (TUVNord Group HQ review): ISO 26262 PRODUCT functional safety ASIL-D certificate for INTEWORK-EAS - HiRain news published 2020-10-10 10:06; no certificate number, no edition, no module-scope list, no expiry; certificate posted as JPG image only"
  - "TUEV NORD: ISO 26262 PRODUCTION-process ASIL-D certificate for the Tianjin plant - same day, 2020-10-10 10:12; page also lists 'ISO26262开发流程认证、ISO26262生产体系认证、ISO26262生产线认证' (dev process, production system, production line)"
  - "Product-page claim: 'develop process and products obtained functional safety ASIL-D dual certificates' (= process + product); English page repeats it undated and does not name the assessor"
  - "Organisation level, dated: TS16949 first cert 2008; ISO14001+OHSAS18001 2018; CMMI-DEV v1.3-L2 2012 / v1.3-L3 2015-08 / v2.0-L3 2021-08; ISO26262:2011 audit 2018 -> ISO26262:2018 upgrade certification 2021; CNAS lab accreditation 2014-05; management systems 'IATF16949, ISO14001, ISO45001, CMMI, ISO26262, ASPICE, VDA6.3 & 6.5'"
  - "OS: 'Support SC1-SC4 levels, Support Multi-core OS' (English product page) - vendor assertion only, no SC-specific attestation found"
  - "EAS.AP: ZERO safety certification wording on the product page; 2020-10-10 news framed AP functional safety as future work with TUEV NORD / TUEV Rheinland"
  - "NOT FOUND anywhere: ISO/SAE 21434, TISAX, CSMS statement, ASPICE capability level, exida report, AUTOSAR conformance report, certificate IDs"
licence_model: "Proprietary; published terms are the most permissive of the four dossiers: 'more than 50 (CN: 70+) standard modules, embedded SOURCE-CODE delivery, modules can be flexibly combined and purchased', 'multiple License types', OEM-specific variant versions; no prices, no licence text, no evaluation download, no reseller channel; sold under the 研发服务 (development services) segment, so pricing is plausibly an attach to engineering-services contracts"
adoption_grade: "shipping-self-declared - self-supply in its own domain controllers is the strongest claim; named customers (PACCAR 2018/2019, Navistar 2018, FAW Jilin 2018, GWM lab 2020) attach to ECUs/services, not to an EAS licence; no quantified customer or ECU count; four dated Chinese-silicon co-adaptations (2022/2023/2024/2026)"
lock_in: "medium technical / high strategic"
exit_hatch: "Genuine and unusual: delivered as readable C source, so recompilation for new derivatives and post-relationship maintenance are possible; standard ARXML/DBC/LDF/ODX/PDX import is the portable surface. Blocked by: unpublished rights (modify/re-certify/redistribute), the 2020 certificate not transferring to modified code, MCAL coupling to Chinese silicon suppliers, no open-source base (unlike ETAS/S-CORE), and knowledge concentrated in the vendor's on-site integration/training teams"
campaign_implications:
  - "The census gap list (adjudications.md L444-446) must include HiRain/INTEWORK-EAS - it currently omits the one vendor whose assessor IS named and dated but whose evidence is images"
  - "HiRain supplies the study's only public 'source code + per-module purchase' BSW offer, which is the benchmark D05/D06/D07 procurement sections were missing"
  - "It also supplies the study's cleanest negative: a CP vendor with a Western-assessor ASIL-D product story and NO public ISO/SAE 21434/TISAX/CSMS trail - the China-market trade-off is certification-visibility, not capability"
  - "Chinese-vendor comparison arithmetic needs the Puhua (L02-024) vs iSOFT (L05-007) duplicate resolved first"
open_questions:
  - "TUV NORD certificate number, ISO 26262 edition, module scope, validity and surveillance dates"
  - "Any re-certification or new certificate between 2020-10-10 and 2026-12-26"
  - "Does the TÜV NORD certificate cover the whole CP stack or OS + comms + memory + MCAL integration + tool chain only?"
  - "Evidence package behind 'SC1-SC4'; is a safety manual published, and in which language?"
  - "CP baseline today (R21-11?) and the uplift path to R24-11/R25-11; per-OEM fork proliferation versus one train"
  - "50 vs 70 module reconciliation and the actual module list (image only)"
  - "Source-code rights: modification, group redistribution, escrow, transfer of the safety argument"
  - "Prices, licence types, production royalties; is EAS priced separately from services at all?"
  - "Public evidence of Infineon/NXP/Renesas/TI/ST/Microchip ports and the supported compiler list"
  - "AUTOSAR partner tier now; arbiter for 'first Chinese software-supplier member (2009)' vs Puhua 'first Chinese premium partner'"
  - "EAS.AP functional-safety status in 2026; what '量产适配' means numerically; named SoCs and OEM programmes"
  - "Are INTEWORK-TEST / SIM / DM current product names? (not found on any page fetched 2026-12-26)"
  - "Geehy support evidence (census-only claim)"
conflicts:
  - "SW-L05-034 'vendor page states certifications ... no certificate numbers published - single-source' -> narrowed: assessor (TUEV NORD), scope narrative (680 documents, OS/comms/memory/MCAL/toolchain), date (2020-10-10) and a second production-process certificate are public; identifiers are not, and certificates are images"
  - "adjudications.md L444-446 gap list omits HiRain although its evidence gap is at least as severe as RTA-OS's -> add INTEWORK-EAS"
  - "EN vs CN product page: 'AUTOSAR 4.x' / 'more than 50 modules' vs 'R21-11' / '70多个标准模块'; assessor named only in Chinese -> single-value standards field is inadequate"
  - "Wave-1 shorthand 'HiRain shipping R19-11/R22-11' is AP-only; the CP page names R21-11 (L02 lane notes L74, adjudications.md L697-699)"
  - "SW-L05-034 license field names INTEWORK TEST/SIM/DM tools that no fetched page corroborates, and omits the source-code-delivery and module-by-module-purchase facts, which are the most procurement-relevant published terms"
  - "Entity duplication: L02-031 (founded null, '2003 not confirmed') vs L05-009 (founded 2003) vs SW-L05-034 vs SW-L02-034; legal name and SSE STAR 688326 '-W' belong in L02-031"
  - "SW-L02-034 certification: [] vs SW-L05-034 unnumbered certification claims -> the empty AP field is CORRECT (AP page has no safety wording); make the CP/AP split explicit rather than filling AP"
  - "Naming drift: census 'INTEWORK-EAS.CP' vs vendor 2026-10-22 'HIRAIN OS.EAS-CP' / 'HIRAIN OS' -> add aliases"
  - "Adjacent: Puhua L02-024 and 'iSOFT Infrastructure Software Co., Ltd. (普华基础软件)' L05-007 are the same company (duplicate); Vector L05-004 founded 1988 conflicts with D06's 1987 and still carries unverified 'STAR-RTE'"
  - "D07 s11 cell 'Vendor-claimed only (see D08)' understates HiRain -> should read 'TUEV NORD product ASIL-D announced 2020-10-10; no ID/edition/scope published'"
```
