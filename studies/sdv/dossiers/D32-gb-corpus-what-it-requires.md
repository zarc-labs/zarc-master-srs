# The GB corpus, reconstructed — what China's ICV rules actually require of an update pipeline

**Layer** L12 (census layer) · **Census records** SW-L12-057, SW-L12-058, SW-L12-059, SW-L12-060, SW-L12-061, SW-L12-063 + entity L12-062 · **As of** 2026-12-26 · **Confidence** high (A-grade) on the *administrative instruments* — three MIIT notices and one annexed technical guide were read in full in Chinese on 2026-12-26; low (C-grade) on the *normative text of the six standards themselves*, which was not retrievable

Language note: this dossier is built on **Chinese-language primary sources** (`装备中心〔2022〕229号`, `工信部联通装〔2025〕45号` + 附件1, `装备中心〔2026〕347号`, TC114 notices) plus English secondary descriptions of UN R156. Every quotation below is labelled with its source language.

## 1. The access problem, stated precisely (measured, not assumed)

Pass 1's premise — "GB standard full texts are closed" — is **half right**, and the half that is wrong matters for how an assessor works.

Measured on 2026-12-26 from this workstation:

| Probe | Result |
|---|---|
| `openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8BC0D8B44DD4E71F9557BADE5175565A` (GB 44496-2024) | **HTTP 200, `content-type` empty, 0 bytes** |
| `openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=…` | HTTP 301 |
| `std.samr.gov.cn/gb/search/gbDetailed?id=…` | HTTP 404 |
| `hbba.sacinfo.org.cn/stdDetail/…` (SAC 备案公告) | HTTP 302 (login/redirect) |
| `unece.org` regulation pages | blocked (measured on 2026-12-26) |
| `eur-lex.europa.eu` CELEX:42021X0388 (UN R156 in OJ) | **HTTP 202, 0 bytes** to a non-browser client |
| `miit-eidc.org.cn/art/2022/4/15/art_1657_733.html` | **full text retrieved** |
| `miit-eidc.org.cn/art/2026/6/22/art_1657_12509.html` | **full text retrieved** |
| `ncsti.gov.cn` copy of 工信部联通装〔2025〕45号 | **full text retrieved** |
| `…/zcfg/zcwj/202503/P020250303549457347435.pdf` (附件1 技术指南) | **PDF retrieved, 7 pages, text extracted** |

The correct statement is therefore: **mandatory GB standards are published for free viewing in a browser-based full-text viewer, but the text is not exposed to a machine, so the corpus is unreadable at the rate and in the form an engineering diligence pass needs.** Nothing in this dossier quotes a GB clause. The reconstruction instead uses the four documents above, which are the *operative* layer — and, crucially, the layer that actually tells an OEM what to do and by when. The standards set the technical acceptance criteria; the notices create the obligations, the filings, the deadlines and the enforcement. **For market intelligence the notices are the more informative artefact, and they are open.** Where a claim below rests on a standard's own structure rather than on a notice, it is marked `[registry/secondary]`.

## 2. The corpus, with dates that actually bind

| Standard | Chinese title | Issued / published | Standard's own implementation date | **Date the duty attaches** | Instrument that says so |
|---|---|---|---|---|---|
| **GB 44495-2024** | 汽车整车信息安全技术要求 | 2024-08-23 `[registry]` | 2026-01-01 `[registry]` | **新申请型式批准的车型 from 2026-07-01** | 装备中心〔2026〕347号, 2026-06-22 (read in full) |
| **GB 44496-2024** | 汽车软件升级通用技术要求 | 2023→2024-08-23 `[registry]` | 2026-01-01 `[registry]` | **新申请型式批准的车型 from 2026-07-01** | same notice, item 9 |
| **GB 44497-2024** | 智能网联汽车自动驾驶数据记录系统 (DSSAD) | 2024-08-23 `[registry]` | 2026-01-01 `[registry]` | not listed in 347号's new-product list; separate enforcement instrument **not found** | census SW-L12-059 (openstd record) |
| **GB 44721-2026** | 智能网联汽车自动驾驶系统安全要求 (L3/L4 ADS) | 2026-07-30 `[CATARC timeline: 征求意见稿 2026-02, 报批稿 2026-06]` | **2027-07-01** | 2027-07-01 | openstd entry + CATARC `[registry/secondary]` |
| **GB 47955-2026** | 智能网联汽车 组合驾驶辅助系统安全要求 (L2) | 2026-06-27 | **2027-01-01** | 2027-01-01 for newly submitted type approvals | openstd entry + 应用指南 issued **2026-12-02** (TC114, reproduced by MIIT-EIDC 2026-12-07) |
| **GB/T 40429-2021** | 汽车驾驶自动化分级 | 2021-08-20 (公告 2021年第11号) | 2022-03-01 | recommended standard — normative only by reference | `[registry]`, and see §4: it *is* referenced by name in 附件1 |

Three observations a market-intelligence reader should take from this table:

1. **The state registry is not where the timetable lives.** 装备中心〔2026〕347号 moved the practical date for the two most SDV-relevant standards (44495 cybersecurity, 44496 software update) by six months, and it did so in a notice addressed to "各车辆生产企业及检验机构" — the same notice covers GB 11564, GB 20072, GB 20071, GB 17675-2025 (转向系), GB 21668, GB 38031-2025 (电池), GB 18384-2025 (电动汽车安全). Chinese ICV compliance is driven by the **《公告》 (vehicle catalogue) implementation notice**, not by the standard's cover page.
2. **Enforcement is by named model list.** 347号 does not just announce dates; it attaches 未整改车型清单 (unremediated-model lists, "截至**407批**《公告》数据统计") per standard, tells enterprises that at the deadline "不符合标准要求的产品应**停止生产**", and that overdue products go into the **《公告》整改车型库**. The catalogue is the sanction, and it operates at VIN-model granularity. (The PDF attachments were linked but the model lists themselves were not downloaded.)
3. **The L2 standard arrived after the administrative rules, not before.** GB 47955-2026 implements 2027-01-01, yet the *substantive* L2 design duties (driver-attention detection, misuse prohibition, risk-minimisation stop, naming/marketing ban, sandbox deep test) were imposed in February 2025 by 工信部联通装〔2025〕45号 + 附件1. China regulated by notice for 22 months and then standardised it.

## 3. What the standards are for (functional map, labelled)

- **GB 44495-2024** — whole-vehicle cybersecurity: CSMS-type obligations on the manufacturer plus vehicle-level requirements covering external-connection security, in-vehicle communication security, **software-update security**, and data security, with annexed test methods (port/vulnerability testing) executed at designated inspection bodies. `[census + test-house secondary; standard text unread]` Functional analogue: UN R155, **not** a transposition.
- **GB 44496-2024** — 汽车软件升级通用技术要求: manufacturer software-update management system + vehicle-level update requirements + "同一性" (same-type/conformity) determination rules + instructions-for-use requirements; covers **both OTA and offline/wired update**. `[census + 官方解读 secondary]` Functional analogue: UN R156, with a different evidence model (§5).
- **GB 44497-2024** — DSSAD: what an automated-driving system must record, in what format, with read-out interface, tamper/security of the recorded data, and crash/environmental survivability of the recording unit; Xinhua/People's Online frame its purpose as supporting **事故责任认定与原因分析** (accident liability determination). `[registry + state-media]` Analogue: R157's DSSAD annex, but nationally prescribed format.
- **GB 47955-2026** — L2 组合驾驶辅助 baseline: functional requirements, on-board data recording for the assist system, and **whole-lifecycle manufacturer safety-assurance** duties; People's Daily (2026-07-13) summarises it as 功能要求 + 数据记录 + 企业安全保障 baseline. The **应用指南 (application guide) sent 2026-12-02** by TC114 is the interpretation channel, written with the technical institutions, inspection bodies and domestic OEMs that drafted the standard.
- **GB 44721-2026** — L3/L4 ADS safety: outcome-based ("the ADS must not be below the safety level of a competent, attentive human driver performing the DDT"; no unreasonable safety risk), covering automated parking too. Widely described in Chinese official and legal commentary as the **world's first mandatory national ADS standard**. Note the evidence-model consequence: an outcome benchmark cannot be satisfied by a checklist, so it must be satisfied by *argument + data*, which is what makes the DSSAD (44497) and the update trail (44496) load-bearing.
- **GB/T 40429-2021** — the vocabulary layer: L0–L5 by who performs the DDT and the fallback. Recommended status, but it is cited **by name in the operative guide**: 附件1 opens with "本指南中智能网联汽车产品搭载的组合驾驶辅助系统是指国家标准《汽车驾驶自动化分级》（GB/T 40429-2021）定义的**2级**驾驶自动化系统". This is the mechanism by which a GB/T becomes binding: a mandatory rule points at it, and the naming of features must then match it — 45号's 附件1 (三) prohibits any marketing language that implies an assist system is an automation system.

## 4. THE DELIVERABLE — interfaces a developer/regulator touches: what an update pipeline must produce for MIIT (and SAMR)

This question can be answered from documents read in full. China's OTA regime has **three sequential filings** plus **post-activity reports**, run through a web system, with a **permission gate** for autonomy.

### 4.1 装备中心〔2022〕229号《关于开展汽车软件在线升级备案的通知》 — 2022-04-15, 工业和信息化部装备工业发展中心, "受工业和信息化部委托"

Verbatim operative requirements (Chinese primary):

- **Scope**: "获得道路机动车辆生产准入许可的汽车整车生产企业…及其生产的具备OTA升级功能的汽车整车产品…和**实施的OTA升级活动**，应进行备案。申请主体应是汽车整车生产企业." — the *OEM* is the filer; a Tier-1 or a cloud vendor cannot file.
- **Sequence**: "企业应按要求**依次**完成①**企业管理能力备案**、②**车型及功能备案**和③**具体升级活动备案**后，才能实施OTA升级活动."
- **Tiering by impact** (③ splits three ways):
  1. 不涉及产品安全、环保、节能、防盗等技术性能变化 → "企业在备案后可**直接开展**升级".
  2. 涉及上述技术性能变化 → "应提交**验证材料**"; and if 《公告》技术参数 change → must first apply to MIIT for **产品变更或扩展**, complete 《公告》准入, "后才能开展升级，保障汽车产品生产一致性".
  3. "涉及汽车自动驾驶功能（驾驶自动化分级的**3级及以上**）的相关升级活动，应**经工业和信息化部批准**." — per-event approval, not per-type.
- **Validity/timings**: enterprise capability filing **valid 3 years** (re-file if lapsed or capability degrades); model/function filing **within 15 个工作日 of 《公告》发布** for new products, **60 个工作日** retro-filing for already-listed products; upgrade-activity filing **before** the activity; **实施情况报告 within 5 个工作日 of completion**; if the campaign runs **longer than 6 months, a 阶段性报告 every 6 months**.
- **Traceability duty**: "企业应**识别升级活动所影响的电子控制系统**，并**保存软件初始和升级版本（集）**，支持实施升级追溯管理。相关备案信息应真实、准确和完整."
- **User communication duty**: "升级执行前向车辆用户告知OTA升级的**目的、内容、所需时长、升级影响、注意事项**等信息，升级执行后告知车辆用户**升级结果**."
- **Channel**: 汽车软件在线升级备案系统, `https://ota.miit-eidc.org.cn/` (enterprise registration required).
- **Sanction**: unfiled/false filings "报工业和信息化部依据《公告》管理有关规定处理."

### 4.2 工信部联通装〔2025〕45号 (2025-02-25, published 2025-03-03; MIIT + SAMR jointly; "自印发之日起施行")

Adds the second ministry and the second system, and turns the update trail into *type-approval data*:

- The **车辆产品主要技术参数表** gains new fields for **组合驾驶辅助系统 and OTA升级信息** (附件2); these fields are "纳入工业和信息化部产品准入和生产一致性管理，并向市场监管总局备案". Already-approved ICV products had to backfill **before 2025-06-01**.
- **No standard, no test — self-declaration with a promise**: "尚无国家标准对应的检验检测项目，允许依据企业产品技术规范提供**自我检验报告**，并承诺检验结果真实有效."
- **SAMR-side OTA review**: "市场监管总局及时开展**备案评估与监督检查**，规范OTA升级应用方式，**避免企业通过OTA升级隐瞒车辆缺陷或规避责任**." — OTA used to conceal a defect is named as the mischief.
- **OTA-as-recall**: if the upgrade removes a defect, it must be run under 《缺陷汽车产品召回管理条例实施办法》, with "立即停止生产、销售缺陷汽车产品", and production resumes only after 产品变更许可 if the fix changes 主要技术参数.
- **Shared/joint filing**: MIIT and SAMR "建立汽车OTA升级活动备案信息共享机制…探索开展汽车OTA升级活动**联合备案**".
- **CCC is coming**: "根据智能网联汽车标准制修订情况，**及时将相关强制性国家标准纳入汽车强制性产品认证**" — i.e. GB 44495/44496/44497 are expected to migrate from catalogue-riding type approval into **CCC** certification; 自愿性认证 is pushed for 数据安全/网络安全/功能安全/预期功能安全 in the meantime.
- Referenced upstream instruments (citeable from this notice's own text): 《关于加强智能网联汽车生产企业及产品准入管理的意见》, 《关于试行汽车安全沙盒监管制度的通告》, 《关于进一步加强汽车远程升级（OTA）技术召回监管的通知》.

### 4.3 附件1《智能网联汽车产品准入、召回及软件在线升级管理与技术指南》 — 7 pages, read in full (PDF retrieved 2026-12-26)

Section 四 "强化汽车软件在线升级管理" is the closest thing to a written **update-pipeline specification** anywhere in the corpus:

> "企业应当健全完善与产品及升级活动相适应的管理制度和保障能力，强化**安全保障和防护、影响评估、测试验证、执行过程保障、日志记录、历次升级信息保存、OTA召回实施**等技术能力，建立OTA升级活动的**唯一标识**（如能够唯一标识具体OTA升级活动的软件版本），完善**电子控制器（ECU）软件版本编制规则**、**OTA升级服务平台IP地址和域名信息**等备案信息。企业应对升级软件的功能和代码进行验证，**保护升级包的真实性和完整性**，…确保车辆进行OTA升级时处于**安全状态**。企业应建立OTA升级用户告知机制，在执行OTA升级前，明确告知**升级目的、升级前后变化、升级预估时间、升级期间无法使用的功能**等信息，**并应得到车辆用户确认**；在执行OTA升级后，应告知车辆用户车辆升级的结果。企业应当**识别升级活动所影响的系统及电子控制器**，并保存软件初始和升级版本（集），**保护车辆上的软件版本免受篡改**，并能通过**标准化的电子通信接口读取软件版本**，确保**升级目的、影响评估、升级涉及的系统与变更参数、升级的功能与变更参数、升级任务信息**等升级活动备案信息真实、准确和完整，支持实施升级追溯管理."

And (十四) confirms the **dual-channel** filing: MIIT via 汽车软件在线升级备案系统 **and** SAMR via **智能网联汽车安全大数据云平台**, under the OTA-recall notice plus 《关于汽车远程升级（OTA）技术召回备案的补充通知》.

The same annex imposes the non-OTA pipeline duties an SDV programme normally handles in its cloud backend: 事件监测/分析评估机制 and 事件事故报告 (with 附件3 defining report content); 系统边界 definition and verification of the ability to detect/respond to boundary exit; 驾驶员脱离检测 + 防误用阈值; risk-minimisation to safe stop when the driver ignores warnings, plus a policy to **prohibit re-activation** after misuse; user notification mechanism covering 驾驶员责任/系统能力/边界/状态转换/HMI/应急处置; **实际道路测试符合国家有关保密、测绘等法律法规** (the surveying/secrecy constraint on data collection); marketing-language prohibition; sandbox **深度测试 in 量产销售初期** with a shared 危险场景库; 产品召回追溯体系; and 售后服务/质保 obligations.

### 4.4 Consolidated pipeline artefact list (what to build)

| # | Artefact the pipeline must emit | Regulator / channel | Timing | Basis |
|---|---|---|---|---|
| 1 | OTA management-capability assessment + evidence pack | MIIT-EIDC, ota.miit-eidc.org.cn | before any model filing; **renew every 3 years** | 229号 三(一) |
| 2 | Model + function record (which ECUs are updatable, which functions) | same | **≤15 工作日** after 《公告》 publication | 229号 三(二) |
| 3 | Per-activity record with **unique activity identifier** (e.g. the version that uniquely identifies that campaign) | same | **before** the campaign | 229号 三(三); 附件1 (十三) |
| 4 | ECU software **version-numbering rules**; OTA platform **IP addresses and domain names** | same | filed as part of capability/model data | 附件1 (十三) |
| 5 | **Impact assessment**: affected systems/ECUs, changed parameters (系统与变更参数 / 功能与变更参数), 升级任务信息 | same | per activity | 附件1 (十三) |
| 6 | **验证材料** whenever 安全/环保/节能/防盗 performance changes | same | per activity | 229号 二(三)2 |
| 7 | **《公告》 change/extension approval** where 主要技术参数 change | MIIT 装备司 via catalogue | **before** the campaign may run | 229号; 45号 七 |
| 8 | **MIIT approval** for any upgrade touching ADS (L3+) | MIIT | per event | 229号 二(三)3 |
| 9 | User notification pack (purpose, before/after delta, ETA, functions unavailable) + **recorded user confirmation**; post-upgrade result notice | owner-facing, evidenced to regulator | before + after each campaign | 229号 二(四); 附件1 (十三) |
| 10 | Immutable initial-and-upgrade **version set** per VIN, tamper-protected, **readable over a standardised electronic interface** | on-board + backend | continuous | 229号 二(五); 附件1 (十三) |
| 11 | **实施情况报告** | MIIT | **≤5 工作日** after completion; 阶段性 every 6 months for long campaigns | 229号 三(三) |
| 12 | Recall-grade filing when the update fixes a defect + stop production/sale | SAMR 缺陷产品管理中心 / 智能网联汽车安全大数据云平台 | at decision | 45号 七; 附件1 (十四) |
| 13 | Incident/event reports per 附件3; deep-test plan for sandbox | MIIT + SAMR | on event; early in SOP production | 45号 四(三)(四); 附件1 (十二) |

## 5. Where this differs from UN R156 — and the verdict on pass 1's framing

Pass 1's test proposition: **"the EU regulates access, China regulates the update event."**

**Verdict: the second half is right and the first half is wrong. Both regimes regulate access; the real axis is process-vs-event, and China is the one that has kept the event gate.**

UN R156 (English secondary, retrieved 2026-12-26; UNECE and EUR-Lex originals blocked to automated fetch) works like this: the manufacturer is **audited once, periodically**, and gets a **SUMS certificate valid for three years** ("Like the CSMS, the SUMS must be audited and certified by a neutral body for the vehicle to be granted type approval… which is valid for three years" — UL Solutions, page dated 2024-07-11/updated 2025-09-04); per vehicle type, the approval-relevant software configuration is identified with an **RXSWIN** which "should be unique for each software version in each vehicle type… can be read out from the vehicle and enables the determination of the homologation status of individual functions" (UL); for each update the manufacturer must **assess and evidence whether it changes an approved state** and, if so, seek an extension (itemis, reviewed 2026-08-12); it applies to *all* updates including workshop wired ones, with extra OTA duties (safe state, failure must not strand the vehicle, user informed); R155/R156 became mandatory for new types in **July 2022** and for all new production/sold vehicles in **July 2024**, under GSR (EU) 2019/2144; ISO 24089:2023 is the recognised implementation framework; UL notes a structural difference — for R156 type approval the manufacturer needs a CSMS certificate, a SUMS certificate **and a certificate for each critical component**.

| Dimension | **UN R156 (EU/UNECE)** | **China (GB 44496-2024 + the notice layer)** |
|---|---|---|
| Unit of regulation | the manufacturer's **system** + the vehicle **type** | the system, the type **and each upgrade activity** |
| Who checks | independent audit body → certificate (3 y) + TA authority at approval | designated Chinese inspection bodies (witnessed type test) + MIIT-EIDC catalogue review + SAMR 备案评估 |
| Post-approval freedom | OEM ships updates without asking, provided no approved state changes; extension only then | Tier 1: file, then go. Tier 2: file + validation material. **Tier 3 (L3+ ADS): MIIT must approve the activity.** |
| Identifier | RXSWIN per type/version, readable from vehicle | **per-campaign unique identifier** + ECU version-numbering rules **filed in advance** + initial/upgrade version set, tamper-protected, readable "通过标准化的电子通信接口" |
| Backend | described in SUMS scope (R156 covers the update infra as part of the system) | **OTA server IP addresses and domain names are declared to the regulator** |
| User | information about purpose/consequences; consent model left to market/GDPR | information **and 车辆用户确认 (confirmation)** before execution; a fixed content list (目的/前后变化/预估时间/期间不可用功能) |
| Update as recall remedy | not R156's subject (market surveillance/GSR) | explicitly policed: 备案 + SAMR may treat it as a recall; production/sale stop; no use of OTA "隐瞒车辆缺陷或规避责任" |
| Reporting cadence | no per-campaign report; incident reporting duty from July 2024 (R155) | **5 个工作日 post-campaign report**, 6-month interim reports, 附件3 event reports |
| Consequence of missing standard | no type approval possible → cannot sell in EU | 公告 non-conformity → named model list, **停止生产**, 整改车型库 |

So the sharpest formulation is: **the EU licenses the pipeline and lets the events pass; China licenses the pipeline *and* registers the events.** And the EU does regulate access too (R155/R156 are type-approval preconditions since 2022/2024) — what the EU does *not* do is require a ministry to bless an individual OTA campaign. Conversely, China's catalogue machinery is at least as much an "access" regime as the EU's (45号 pushes OTA and assist-system data *into the technical-parameter sheet that defines the approval*), so the framing needs replacing, not confirming.

**Corollary the framing misses entirely:** the biggest divergence is not OTA at all, it is **GB 44721-2026's outcome benchmark + GB 44497's nationally prescribed DSSAD format**. R157 gives a checklist plus DSSAD for B1 vehicles; China requires a safety argument benchmarked against a competent human driver and an accident-liability-grade data record, and then re-approves autonomy changes per campaign. That combination — outcome standard + evidentiary recorder + per-event approval — is the actual Chinese engineering burden, and it has no single UN analogue.

## 6. Standards and conformance / certification posture — conformant, certified, compatible applied

- **Conformant to GB 44496-2024**: a manufacturer-claimed state; there is no public conformity register. Verification happens inside the 公告 submission at a designated inspection body. **Assessor + certificate/report reference + date: not obtainable from public material** — the `公告` batch documents (the mechanism, e.g. "407批") are not published item-by-item as certificates, and `ota.miit-eidc.org.cn` is a filing portal, not a public register. What *would* be needed: the 检验检测报告 reference in a specific 公告 batch entry for a specific vehicle model, or the enterprise's OTA 备案受理凭证.
- **Certified**: GB 44495/44496/44497 are mandatory national standards enforced through type approval; 45号 signals future inclusion in **CCC**, which would create a certificate number per model. As of 2026-12-26 no CCC scheme for these has been published in the material read. Do not describe a China-sold car as "GB 44496 certified"; the correct statement is "listed in the 《公告》 with 新申请型式批准 dated on/after 2026-07-01".
- **Compatible (R155/R156 evidence ↔ GB evidence)**: partial. A CSMS/SUMS is a genuine head start — 附件1's capability list is essentially ISO 24089/21434 territory (影响评估、测试验证、日志、追溯、告知). It is not sufficient: China adds (i) witnessed **product-level** tests on the exact submitted configuration, which R155/156 deliberately do not do; (ii) **per-event filings, 5-day reports and per-event MIIT approval for L3+**; (iii) declared OTA server IPs/domains; (iv) 国密/cryptographic and data-security plus 测绘/secrecy constraints on the data the pipeline carries; (v) pre/post user-confirmation capture. Chinese CSMS evidence is **not** accepted as a substitute for the R155 audit either (census SW-L12-057: "a UNECE R155 CSMS alone is not accepted as-is"), so global programmes run two parallel evidence sets.
- Note the deliberate asymmetry in 45号: **where a test item has no national standard yet, self-declaration is allowed.** China tightens where standards exist and speeds itself up where they do not. That is a regulator behaving like a product owner, and it is the reason GB 47955/44721 dates (2027-01-01, 2027-07-01) are more commercially significant than anything in the 2024 set.

## 7. Adoption evidence — the reality

There is **no public list** of who has filed, who passed, or which models were refused — the census noted the same for GB 44496 and it holds for the whole set. Publicly observable proxies, with dates:

- 装备中心〔2026〕347号 (2026-06-22) publishes **未整改车型清单 for five other standards** at 407批 — proof the筛查 machinery works model-by-model, and proof MIIT expects OEMs to miss standard deadlines (it deferred 44495/44496 by six months, per the census's own reading).
- The 45号 backfill deadline (2025-06-01) forced every already-approved ICV model on the Chinese market to produce assist-system and OTA parameter data within ~3 months.
- MIIT's 2025-02-25 notice was aimed at a live problem: 附件1's marketing clause (三) and the naming duty are the administrative origin of the 2025 L2 renaming to 组合驾驶辅助 that pass 1 recorded under Huawei/ADS.
- 沙盒监管深度测试 in 量产销售初期 means the first months of any L2 SOP in China are now a supervised test phase, not a launch — an operational fact for programme plans that no UN-regime equivalent implies.
- GB 44721-2026 was published 2026-07-30; Huawei issued a same-week product statement (auto.huawei.com news page 2026-07-30) — supplier positioning ahead of a 2027-07-01 duty. Adoption of the L3 standard is by definition **zero today**; the Chinese L3 programmes running now are designing to it.
- Recommended-standard uptake (GB/T 40429-2021) is universal since 2022-03-01: it is the only one of the six where "adoption" is unambiguous, and it is enforced through *language*, not testing.

## 8. Lock-in mechanics and engineering consequences

`lock_in: high`, for four specific reasons, none of them rhetorical:

1. **Configuration-specific witnessed testing.** The type test runs against the exact submitted software/configuration (census SW-L12-057: "converts cybersecurity from a paper process into a witnessed type test on the exact configuration submitted"). OTA then changes that configuration — which is precisely why the event gate exists. The pipeline must therefore be able to **freeze, name, and re-justify** a configuration, and to answer "did this campaign change an approved state?" with an artefact rather than an opinion.
2. **Declared backend infrastructure.** Publishing OTA platform IP/domain data to a ministry is a real constraint on using a global cloud update service; expect domestic, registrable endpoints and (per D30) 国密-based transport.
3. **Nationally prescribed record formats.** GB 44497's DSSAD format is Chinese-specified; a R157 DSSAD implementation does not port (census wording), and it is the evidence base for the 44721 outcome argument *and* for accident liability.
4. **Interpretation channel.** The GB 47955 应用指南 (2026-12-02) is written by the Chinese technical institutions/inspection bodies/domestic OEMs. Non-Chinese OEMs consume it second-hand and in translation.

The reusable part of a Western programme: ISO 24089 + ISO/SAE 21434 artefacts map well onto 附件1's capability list, and RXSWIN discipline is the right internal spine — extend it with a **per-campaign ID that is filed before execution**, and with a **confirmation-of-notice log per VIN**. Those two additions are the delta that a Europe-first pipeline will lack.

## 9. Integration risk and known-unknowns for an assessor

- **Reading the standards is the blocking risk.** Any claim in this dossier about standard *content* is second-hand; §3 is explicitly labelled. Do not let §3 be quoted as if the corpus had been read.
- **Timetable risk runs the other way from Europe.** China has *deferred* a mandatory date once (347号) and attached remediation lists with a stop-production consequence; a programme plan that assumes the standard's own printed date is already wrong twice (44495/44496).
- **Per-event approval for L3+ is a schedule risk of a different class than anything in R157**, because the unit is the campaign, not the vehicle; a mid-cycle feature change may need MIIT in the loop.
- **The self-declaration clause is a soft spot** ("尚无国家标准对应的检验检测项目，允许…自我检验报告") and probably why 47955/44721 exist; expect those gaps to close with witnessed tests after 2027-01-01 / 2027-07-01.
- **CCC migration is the unresolved variable.** If GB 44495/44496/44497 enter 强制性产品认证, the compliance artefact changes from a catalogue entry to a certificate with a number and a factory-inspection cycle — and the census's "certificates are not published" statement would then become testable.
- No evidence was found that any OEM has been sanctioned under 229号 or 45号; absence of public enforcement is not absence of enforcement, since the 整改车型库 and 备案 refusals are not published.

## 10. Cross-check against the other dossiers in this study

- **D29 (Huawei ADS)**: ADS 版本 evolution shipped to customers sits under tier 2/tier 3 filings; 车位到车位/VPD feature unlocks are exactly the kind of "涉及自动驾驶功能" upgrade that 229号 sends to MIIT for approval if L3+ is claimed — but as long as the product is marketed as 组合驾驶辅助 (L2, per GB/T 40429), the change lands in tier 1/2. **The naming rule is therefore a compliance lever, not just marketing hygiene**: calling it assistance keeps the pipeline fast; calling it automation triggers per-event approval. That is a finding the marketing-naming story should have had attached to it.
- **D30 (C-V2X)**: 45号's 测绘/保密 clause and D30's map-approval lock-in are the same constraint seen from the regulation side; also 45号 shows why the 车路云 pilots' platform data has to stay in-country.
- **D31 (AUTBUS)**: GB/T 42019-2022 shows the mirror-image pattern — an *industrial* GB/T issued by a different committee (SAC/TC124) with no catalogue hook, hence no enforcement teeth at all. The GB corpus's power comes from the 公告/CCC machinery, not from being a GB.

## 11. Alternatives and the actual trade — strategy read

For a non-Chinese OEM the practical conclusion is **two evidence sets, one spine**. Build configuration/version traceability to R156 (RXSWIN) and add: pre-execution per-campaign filing, 5-day closure reporting, user-confirmation capture, backend IP/domain registration, ECU version-numbering rules published to the regulator, and a DSSAD data path that satisfies 44497 rather than 157. Do not assume the UN audit buys anything in Beijing beyond reducing the amount of process documentation you must invent.

For market intelligence, the signal in this corpus is **pace and instrument choice**: 2024-08-23 three mandatory standards; 2025-02-25 a joint MIIT/SAMR notice with an annexed technical guide filling the L2 gap before the standard existed; 2026-06-22 deferral plus named-model remediation lists; 2026-06-27 and 2026-07-30 the L2 and L3/L4 standards; 2026-12-02 the interpretation guide for the L2 one. That is a regulator shipping on a two-week cadence with notices, annexes and guides — six to eight binding artefacts in thirty months. Compare the EU, where the same subject matter moves through WP.29 amendment series and OJ publications measured in years. Pass 1's "most complete national SDV regulatory stack of any single jurisdiction" (entity L12-062) is, on this evidence, **defensible and if anything understated**; what is missing from that record is *how* it is enforced — through the catalogue and the event filing, not through the standards.

## 12. Open questions

1. **Actual text of GB 44496-2024** — clause list, test methods, and whether its SUMS section is a transposition of R156's annex structure or an independent Chinese one. Requires a licensed/print copy or a browser session on openstd; would need someone with account access to the 全文公开 viewer.
2. Whether the 44495/44496 date shift is an **amendment (修改单) to the standard** or purely the administrative 347号 notice (see conflict #2).
3. Whether GB 44497-2024 has its own implementation notice (new-application vs already-approved dates); the census infers "keeps its own timetable" from absence in 347号, which is weak evidence.
4. Whether any CCC implementation rule for the ICV mandatory set exists yet (45号 only promises it).
5. **Filing volumes/outcomes** from the OTA 备案 system — no public statistics were found; MIIT-EIDC annual reports would be the place to look. Without them, "how long does an OTA campaign actually take to clear in China?" is not determinable.
6. Whether any OEM has been sanctioned for unfiled OTA (searches surfaced 2021-era Tesla recall framing but no 229号-based penalty).
7. GB 44721-2026's §11 transitional rule and whether L3 pilots approved under the 2023 pilot notice must re-apply on 2027-07-01.
8. How the L2 数据记录 duty in 47955 interacts with 44497's DSSAD format for the same ECU.

**Conflicts with census records (reported, not edited):**
1. **All six records carry `license: "closed (full text is publicly viewable on openstd.samr.gov.cn)"`** — internally contradictory, and inaccurate as measured: the `newGbInfo?hcno=…` URL returns **HTTP 200 with 0 bytes and no content-type** to a non-browser client (measured 2026-12-26). Recommend `closed (browser-viewable full text; not machine-retrievable; not read for this dossier)`.
2. **SW-L12-057/058 `version` says "plus amendment No.1 of 2026 shifting the new-type-approval date".** The instrument the study read is an *administrative notice* — 装备中心〔2026〕347号《关于做好〈公告〉标准实施及整改工作的通知》, 2026-06-22 — which lists GB 44495/44496 among nine standards applying to 新申请型式批准的车型 from 2026-07-01. It says nothing about an amendment to either standard. Either an amendment exists and was conflated, or the version field mis-describes a notice as a standards change; recommend restating as "GB 44495-2024; enforcement date for new type approvals set to 2026-07-01 by 装备中心〔2026〕347号".
3. **SW-L12-059's inference is too confident.** "Not listed in the 1 Jul 2026 deferral notice" does not establish "keeps its own timetable" — 347号 is a *new-product conformance* list for nine specific standards, so absence is expected. Also add that the same notice's remediation mechanism (未整改车型清单, 停止生产, 整改车型库) is now the best-documented Chinese enforcement route, and it is absent from all six records.
4. **SW-L12-060 cites clause-level content ("section 11 sets the transitional rule")** that cannot be verified because the text is unreadable (§1). Mark such claims `[secondary]` or drop them. Also soften "first-in-world national mandatory ADS standard" to "so described in Chinese official and legal commentary".
5. **SW-L12-061's "terminates the 2024-2025 L2 marketing-crash cycle" is interpretation** (the record flags it as medium) — the *substantive* L2 design/naming duties were already in force via 工信部联通装〔2025〕45号 (附件1 items 三 and 七–十一), 22 months earlier. The standard's role is to convert an administrative rule into a type-approval test. Recommend adding 45号 to the record's `standards`/sources.
6. **SW-L12-063 misses its own binding hook.** GB/T 40429-2021 is cited *by name* in 附件1 of 45号 to define 组合驾驶辅助 as Level 2 — that is the mechanism making a recommended standard operative, and it is now citable with a document number and date.
7. **Entity L12-062 is incomplete on enforcement.** It names TC114/CATARC as writer, interpreter and gate, but the actual gate is MIIT's **《公告》 catalogue operated by 工信部装备工业发展中心 (MIIT-EIDC)**, plus **SAMR** for recall/sandbox/OTA-defect-concealment, plus the future **CCC** hook. Recommend a separate entity record for MIIT-EIDC (owner of ota.miit-eidc.org.cn and issuer of 229号/347号) and one for SAMR's 缺陷产品召回 centre / 智能网联汽车安全大数据云平台; the OTA filing regime itself has no L12 software record at all, which is the corpus's largest single omission.
8. **Pass 1's framing proposition ("the EU regulates access, China regulates the update event") should be retired in favour of §5's formulation** — both regulate access; China additionally registers events, and China's distinctive features are the outcome-based ADS benchmark (44721) and the nationally prescribed accident-record format (44497).

## Sources

Chinese primary instruments, read in full 2026-12-26:
- 工业和信息化部装备工业发展中心 **装备中心〔2022〕229号**《关于开展汽车软件在线升级备案的通知》, 2022-04-15 — [miit-eidc.org.cn/art/2022/4/15/art_1657_733.html](https://www.miit-eidc.org.cn/art/2022/4/15/art_1657_733.html); with 官方解读 [art_1657_734.html](https://www.miit-eidc.org.cn/art/2022/4/15/art_1657_734.html).
- **工信部联通装〔2025〕45号**《工业和信息化部 市场监管总局关于进一步加强智能网联汽车产品准入、召回及软件在线升级管理的通知》, signed 2025-02-25, published 2025-03-03 — full text + 附件1 PDF [ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html](https://www.ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html); attachment text from [P020250303549457347435.pdf](https://www.ncsti.gov.cn/zcfg/zcwj/202503/P020250303549457347435.pdf) (《智能网联汽车产品准入、召回及软件在线升级管理与技术指南》, 7 pp.); 解读 [t20250303_197225.html](https://www.ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197225.html).
- 工业和信息化部装备工业发展中心 **装备中心〔2026〕347号**《关于做好〈公告〉标准实施及整改工作的通知》, 2026-06-22 — [miit-eidc.org.cn/art/2026/6/22/art_1657_12509.html](https://www.miit-eidc.org.cn/art/2026/6/22/art_1657_12509.html) (GB 44495-2024 item 8, GB 44496-2024 item 9, both "新申请型式批准的车型，自2026年7月1日起执行该标准"; remediation lists "截至407批《公告》").
- GB 47955-2026 应用指南 notice, TC114 2026-12-02, reproduced by MIIT-EIDC 2026-12-07 — [miit-eidc.org.cn/art/2026/12/7/art_1730_13018.html](https://www.miit-eidc.org.cn/art/2026/12/7/art_1730_13018.html).
- State registry entries (bibliographic only; **0-byte response to automated fetch** — dates carried over from the census): [GB 44495](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2DB552CAA58F589705C3DC7AD47AC2AB) · [GB 44496](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8BC0D8B44DD4E71F9557BADE5175565A) · [GB 44497](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=96DC64D0633EEFBAFCA545EF906757C2) · [GB 44721-2026](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=B86592BE40CD4694294CC5B254ACF651) · [GB 47955-2026](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=A606486C4B8AFC2BE009FE3705E31B2E) · [GB/T 40429-2021](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4754CB1B7AD798F288C52D916BFECA34).
- [CATARC 中汽研 news on GB 44721-2026](https://www.catarc.org.cn/xwdt/hyxw/822619276312645.html) and [CATARC.tech](https://www.catarc.tech/xwzxDetail/5d5e2952bb93433f9faa7510a94e2d10) — Feb 2026 consultation / Jun 2026 报批稿 / 2027-07-01 timeline.
- [人民日报 2026-07-13 on GB 47955-2026](https://paper.people.com.cn/rmrb/pc/content/202607/13/content_30168328.html); [新华社 2024-09-04 on the GB 44495/6/7 set](https://www.news.cn/auto/20240904/578203b6bfa64fb9bfa22e8799f53b6d/c.html); [人民网财经 2024-09-04](http://finance.people.com.cn/n1/2024/0904/c1004-40312828.html); [华为 2026-07-30 ADS 安全要求 statement](https://auto.huawei.com/cn/news/2026/2026-7-30-safety-requirements-ads).
- [东方财富 2022-04-19 report on the OTA filing notice](https://wap.eastmoney.com/a/202204192348293355.html) (app-gated shell; headline/snippet used only), [汽车之家车家号 summary of the three-tier filing](https://chejiahao.m.autohome.com.cn/info/10472414).

English, for UN R156 / EU baseline (UNECE and EUR-Lex originals blocked to automated fetch):
- itemis glossary, [UNECE R156](https://www.itemis.com/en/glossary/unece-r156/) (reviewed by Dirk Leopold, 2026-08-12) — SUMS audit + per-type RXSWIN, OTA-specific duties, July 2022 / July 2024 dates under GSR (EU) 2019/2144, ISO 24089 relation.
- UL Solutions SIS, [Software Update Management System](https://www.ul.com/sis/resources/software-update-management-system-sums) (page created 2024-07-11, updated 2025-09-04) — SUMS scope bullets, RXSWIN read-out, 3-year certificate validity, critical-component certification as the R156-vs-R155 difference, attack reporting from July 2024.
- EUR-Lex [CELEX:42021X0388](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:42021X0388) — **returned 0 bytes (HTTP 202)**, recorded as a measured access failure, not as a source.
- Secondary pointers consulted for the same subject: [UNECE R156 document page](https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update) (not fetched — blocked), [crisam UN R155/R156](https://crisam.net/en/standards/un-r155-r156/), [regulations.ai R156](https://regulations.ai/regulations/RAI-IO-UNECE-R156-2021).

Internal cross-references: the L12 records SW-L12-057…063, SW-L12-066, entity L12-062/L12-065 (SW-L12-066 carried in `registers/corrections.json`); `studies/sdv/dossiers/D29-huawei-qiankun-ads.md`; `studies/sdv/dossiers/D30-c-v2x-stack.md`; `studies/sdv/dossiers/D31-autbus.md`.

## Machine-readable summary
```yaml
id: D32
record: SW-L12-057, SW-L12-058, SW-L12-059, SW-L12-060, SW-L12-061, SW-L12-063 (+ entity L12-062)
artifact: China ICV mandatory standard set (GB 44495/44496/44497-2024, GB 47955-2026, GB 44721-2026) + GB/T 40429-2021, as operated through the MIIT 《公告》 catalogue and the OTA filing regime
owner: SAC/TC114 (secretariat CATARC) writes; MIIT 装备工业发展中心 enforces via 《公告》; SAMR enforces via recall/sandbox; issued by SAMR+SAC
layer: L12
buildable: conditional
buildable_note: the pipeline itself is fully specified by the administrative instruments read in full (229号, 45号+附件1, 347号), so an update pipeline can be built to it; it cannot be verified against the GB normative text, which is not machine-retrievable and requires a designated inspection body engagement
evidence_grade: A
cert_refs_found:
  - "装备中心〔2022〕229号, 2022-04-15 (OTA filing regime; 汽车软件在线升级备案系统 ota.miit-eidc.org.cn) — full text read"
  - "工信部联通装〔2025〕45号, 2025-02-25 / published 2025-03-03 (MIIT + SAMR; annex 1 technical guide read, 7 pp.)"
  - "装备中心〔2026〕347号, 2026-06-22 (GB 44495-2024 and GB 44496-2024 apply to new type approvals from 2026-07-01; remediation lists at 407批《公告》) — full text read"
  - "GB 47955-2026 应用指南, TC114 2026-12-02 (reproduced MIIT-EIDC 2026-12-07)"
  - "no certificate numbers, no filing statistics and no per-OEM compliance list exist in public material"
conformant: verified-at-designated-inspection-body
certified: false
certified_note: "type approval via 《公告》 catalogue entry, not a published certificate; CCC inclusion of these standards promised in 45号 but not yet published as of 2026-12-26"
compatible: partial-with-un-r155-r156
standards: ["GB 44495-2024", "GB 44496-2024", "GB 44497-2024", "GB 44721-2026", "GB 47955-2026", "GB/T 40429-2021"]
deployment_gate: new type approval from 2026-07-01 (44495/44496), 2026-01-01 (44497), 2027-01-01 (47955), 2027-07-01 (44721); plus per-campaign OTA filing and MIIT approval for L3+ upgrade activities
adoption: in-production
adoption_grade: in-production
adoption_note: "obligations attach now to every new type approval in the catalogue; no public adopter list exists, and 44721/47955 are pre-effective by design"
lock_in: high
licence_model: "not a software licence — a mandatory-standards corpus. Access terms as measured on 2026-12-26: `openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8BC0D8B44DD4E71F9557BADE5175565A` (GB 44496-2024) returns **HTTP 200, empty `content-type`, 0 bytes** to automated clients, and §13 records that the clause list and test methods 'requir[e] a licensed/print copy or a browser session on openstd … someone with account access to the 全文公开 viewer'. The 应用指南 interpretations were read from a MIIT-EIDC reproduction (2026-12-07), not the issuing body's page, and the filing channel `ota.miit-eidc.org.cn` needs enterprise registration. Consequence for a reader: **the normative text was not read for this dossier**, so every clause-level statement here is reconstructed from notices, annexes, official interpretations and secondary commentary, each labelled."
lock_in_note: configuration-specific witnessed type tests, declared OTA server IPs/domains, nationally prescribed DSSAD record format, and an interpretation channel (应用指南) owned by Chinese test houses and domestic OEMs
languages_read: [zh-CN, en]
key_gap: the six GB texts themselves were not read; openstd returns an empty 200 to automated clients, so all clause-level content here is reconstructed from notices, annexes, official interpretations and secondary commentary, each labelled
open_questions:
  - normative clause list and test methods of GB 44496-2024
  - whether the enforcement-date shift is a standards amendment or only notice 347号
  - separate implementation notice for GB 44497-2024
  - CCC implementation rules for the ICV mandatory set
  - OTA filing volumes, turnaround times and outcomes
  - any published sanction under 229号 or 45号
  - GB 44721-2026 transitional rule and its effect on existing L3 pilot approvals
  - interaction between GB 47955 assist-system recording and GB 44497 DSSAD format
```
