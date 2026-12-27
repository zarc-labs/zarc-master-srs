# DDS family in vehicles: eProsima Fast DDS / Safe DDS, RTI Connext Drive, Eclipse Cyclone DDS, GurumDDS (ADLINK omitted, OpenDDS context) — OMG DDS implementations

**Layer** L05 (with L09 AD-usage evidence) · **Census records** SW-L05-014 (primary), merged: SW-L05-015, SW-L05-017, SW-L05-018, SW-L05-016 (context) · **As of** 2026-12-26 · **Confidence** high on §2/§5/§7/§8 (primary vendor pages and raw files read this session), medium on GurumDDS (single vendor source, §12)

## 1. What it actually is

Four independent implementations of one OMG standard stack — the Data Distribution Service for Real-Time Systems (DCPS/Data-Life-Cycle API), its DDSI-RTPS wire protocol, XTypes for dynamic typing, and the DDS Security specification — plus a fifth (GurumDDS) that is real but thinly evidenced. They are the only non-AUTOSAR middleware family in this study that ships in production cars *and* carries ISO 26262 ASIL D product certificates from a named assessor.

What DDS **is not**, and this is the whole competitive question for layer L05:

* It is not a service-oriented COM stack. There is no service interface, no method invocation semantics with a client/server lifecycle, no network management, no function-group/instance-deployment model. DDS is topic-centric pub/sub with 22+ QoS policies. RPC over DDS exists as a separate OMG spec (eProsima ships "RPC over DDS" as a **Fast DDS Pro** capability — eprosima.com/middleware/fast-dds-pro, retrieved 2026-12-26) but it is not `ara::com`.
* It has no AUTOSAR-mandated deployment artefacts. RTI compensates by selling a converter: the "RTI Connext Integration Toolkit for AUTOSAR Classic … automatic conversion of data type definitions across standard formats (OMG® IDL, OMG DDS-XML and AUTOSAR ARXML) … Generates C code for data conversion and marshaling between the runtime environment (RTE) and DDSTM communication frameworks", and for Adaptive "a code generator for application-specific DDS Network Binding assets plus a library implementing the AUTOSAR Communications Management DDS Network Binding" (rti.com/en/products/connext-drive, retrieved 2026-12-26). That is an *adapter into* AUTOSAR, not a replacement for it.
* It is a family, not a product. Census treats SW-L05-014/015/016/017/018 as separate records; the useful unit of analysis is the licence/certification split *inside* each vendor (Fast DDS vs Fast DDS Pro vs Safe DDS; Connext Professional vs Connext Drive vs Connext Cert vs Connext Micro).

## 2. Version and release reality

GitHub release feeds read 2026-12-26; vendor pages retrieved the same day.

| Member | Latest | Cadence observed | Reality check |
|---|---|---|---|
| Eclipse Cyclone DDS | **11.1.1, 2026-12-15** (codename "Aube nouvelle"); 11.1.0 2026-11-09; 11.0.1 2026-03-20; 11.0.0 2026-02-19 | ~quarterly during 2026 | **A 21-month gap** between 0.10.5 (2024-05-17) and 11.0.0 (2026-02-19), i.e. the 11.x line is a restart, not a continuation. Repo pushed 2026-12-18; 1388 stars, 498 forks, **253 open issues**; GitHub `license.spdx_id = NOASSERTION`. |
| eProsima Fast DDS | **v3.6.3, 2026-11-25** | Four supported lines patched inside four days: v3.6.3 (2026-11-25), v3.2.6 (2026-11-27), v2.14.8 (2026-11-26), v2.6.13 (2026-11-26) | This is the strongest maintenance signal in the family — 2.x lines from years back still receiving security/bugfix cuts in Nov 2026. Repo pushed 2026-12-24; 2976 stars, 991 forks, 218 issues; Apache-2.0. eProsima's own page claims "**50K+** monthly repository clones" and "the world's most widely adopted DDS implementation" (retrieved 2026-12-26). |
| eProsima Safe DDS | **4.0, announced 2026-11-27** | 2.0 (2024) → 3.0 (2025-09-30) → 4.0 (2026-11-27) | "Three consecutive certified major releases" — self-reported, see §5. |
| RTI Connext Drive | **no version string published on the product page** | n/a | Confirms census SW-L05-015's coverage gap: the 2026 page names no Connext Drive version. Underlying Connext Professional is 7.x. RTI's page carries © 2026 and "2007-2026". |
| OpenDDS | v3.34.0, 2026-05-21 | 3.31.0 2025-01-29, 3.32.0 2025-05-06, 3.33.0 2025-08-01, 3.34.0 2026-05-21 | Steady ~2/yr. Repo pushed 2026-12-22, 1529 stars, `NOASSERTION` licence. |
| GurumDDS | vendor version unpublished; `ros2/rmw_gurumdds` publishes **no GitHub releases**, tags only | — | ROS 2 Lyrical docs downgrade it to "**Community support**" while the other three DDS RMWs are "Full support" — the clearest public signal of retreat (§8). |

## 3. Interfaces a developer touches

* **DCPS C++ core**, near-identical across vendors: `DomainParticipant`, `Publisher`, `Subscriber`, `Topic`, `DataWriter`/`DataReader`, QoS policy structs, XML profiles. This is the API ROS 2 hides behind `rmw`.
* **Type system**: OMG IDL compiled by vendor tools — `idlpp` (Cyclone), Fast-DDS-Genius / `fidlgen` (eProsima), RTI Code Generator (Connext). XTypes/`@optional`/`@external` are where the vendors diverge: Safe DDS 3.0 added "@optional & @external type support" (eprosima.com news, 2025-09-30).
* **ROS 2 RMW layer** — dated verbatim from the ROS 2 Lyrical vendor page (docs.ros.org, retrieved 2026-12-26): `rmw_fastrtps_cpp` (Fast DDS, "Full support. **Default RMW.** Packaged with binary releases"), `rmw_cyclonedds_cpp` ("Full support. Packaged with binary releases"), `rmw_connextdds` ("Full support. Support included in binaries, but Connext installed separately"), `rmw_gurumdds_cpp` ("**Community support**. Support included in binaries, but GurumDDS installed separately"), and `rmw_zenoh_cpp` ("Full support. Packaged with binary releases starting with Kilted Kaiju"). Default-selection rule, verbatim: "The default is Fast DDS, which works without any additional installation steps because we distribute it with our binary packages … If a ROS 2 workspace has multiple RMW implementations, **Fast DDS is selected as the default RMW implementation if it is available**."
* **Discovery topologies**: multicast SPDP/EDP (default, and the source of most vehicle-network pain) vs. unicast Discovery Server (Fast DDS; ROS 2 carries a community tutorial "Using Fast DDS Discovery Server as discovery protocol") vs. router-based routing (Zenoh, which is not DDS).
* **Vendor tooling as lock-in surface**: DDS Monitor / DDS Monitor Pro, DDS Router, DDS Spy, DDS Record & Replay, Shapes Demo (eProsima); RTI Connext Studio / Admin API / **Routing Service** (the SOME/IP↔DDS bridge); Cyclone Service Center.
* **Safety artefacts**: Safe DDS ships "commercial licensing, long-term maintenance, professional technical support and integration services provided directly by eProsima" (2026-11-27); Connext Drive ships "all the necessary Safety artifacts and Safety Manual" (rti.com).

## 4. Standards and conformance

* **Implementations conform to OMG specs**: DDS 1.4 / DDSI-RTPS / XTypes / DDS Security. ROS 2 states it plainly: "DDS is an industry standard which is implemented by a range of vendors, such as RTI's Connext DDS, eProsima's Fast DDS, Eclipse's Cyclone DDS, or GurumNetworks's GurumDDS."
* **Inter-vendor conformance is explicitly *not* guaranteed.** ROS 2 Lyrical, verbatim: "For many cases you will find that nodes using different DDS middleware implementations are able to communicate, however this is not true under all circumstances. While the different DDS implementations may be compatible in limited circumstances, this is not guaranteed. Thus it is suggested that users ensure that all parts of a distributed system are using the same ROS version and the same RMW implementation." This is the single most useful diligence sentence in the family: *shared RTPS wire format ≠ drop-in interoperability.*
* **AUTOSAR relationship (the census's SW-L05-001 point, restated here as adjudicated evidence)**: AUTOSAR R25-11 added DDS support on the **Classic Platform** and the **Vehicle Data Protocol (VDP)**. RTI's own framing is identical from the other side: "The DDS standard is included in the AUTOSAR Adaptive specification, enabling OEMs to meet the demanding requirements of High Performance Computing (HPC)." So the 2025-2026 movement is **AUTOSAR absorbing DDS**, not DDS displacing AUTOSAR.
* **The newer SDV protocols decline to carry DDS**: Eclipse uProtocol defines transports for SOME/IP-RR, SOME/IP-SD, Zenoh, MQTT5, gRPC and Iceoryx — **no DDS transport exists** (verified in up-spec, see D18 §12). COVESA IFEX treats DDS-IDL as a translation target, not a substrate. That is a meaningful negative signal about where the SDV community thinks the future middleware sits.

## 5. Certification and safety posture

Separating *certified* (assessor + scope + date found), *certifiable* (vendor says the pathway exists) and *compatible* (works next to something certified):

| Holder | Standard / level | Type | Assessor | Reference | Date | Status |
|---|---|---|---|---|---|---|
| **eProsima Safe DDS 4.0** | ISO 26262 **ASIL D** | Product | **TÜV SÜD** | no number published | **2026-11-27** (announcement) | **certified** — verbatim: "Safe DDS 4.0 has successfully achieved ISO 26262 ASIL D certification by TÜV SÜD, following the successful certification of **versions 2.0 in 2024 and 3.0 in 2025**. This accomplishment marks **three consecutive certified major releases**." |
| eProsima Safe DDS 3.0 | ISO 26262 ASIL D | Product | TÜV SÜD | none | 2025-09-30 | certified, "building on the certification previously obtained for version 2.0" |
| **RTI Connext Drive** | ISO 26262 **ASIL D** | Product (foundational components) | **TÜV SÜD** | asset named `TUV_SUD_2023_26262_Certificate.png` → year **2023**, no visible certificate number in the filename | 2023 cert; first claimed **2021-11-18** | **certified** — current page verbatim: "Connext Drive is **TÜV SÜD-certified to ASIL D** to meet the Safety Lifecycle requirements set forth by ISO 26262." |
| **RTI (company)** | ISO 26262 ASIL D **+ IEC 61508 SIL 3** | **Process** ("Trusted Software Development Process") | TÜV SÜD | `1435-IM-163002_24_EN_RTI_Cert_FSSDP_EN_V1_0` | 2024 | **process-certified**, distinct from product certification |
| **RTI (company)** | **ISO 21434** | Process | TÜV SÜD | `1435-IM-144428_22_EN_RTI_Cert_CSSDP_EN_V1_0` | 2022 | process-certified |
| RTI Connext **Cert** | DO-178C DAL A, ISO 26262 ASIL D, IEC 61508 SIL 3 | Product | (TÜV SÜD in the same asset folder) | — | page retrieved 2026-12-26 | **certifiable, NOT certified**: verbatim "The only off-the-shelf connectivity framework **certifiable** to the DO-178C DAL A certification standard and **supporting pathways to** ISO 26262 ASIL D and IEC 61508 SIL 3", plus "Provide reusable certification evidence" |
| **Apex.AI Apex.OS Cert** | ISO 26262 ASIL D | Product | **TÜV NORD** (a different assessor) | not published | 2022-01-05 | certified — third-party statement in Green Hills' CES release: "**Apex.OS Cert is TÜV Nord certified for ISO 26262 ASIL D.**" Apex.OS is "a fork of ROS 2, made real-time, reliable, deterministic, and certified"; "Apex.Middleware provides the discovery and communication between applications with zero-copy and a small, fixed latency and CPU budget cost regardless of data size or type." |
| Eclipse Cyclone DDS | — | — | — | — | — | **no ISO 26262 certificate**; Eclipse register shows `slsa.build_level: ""` (empty), i.e. not even a build-integrity level claimed |
| OpenDDS | — | — | — | — | — | none; defence/aerospace safety-qualified deployments only |
| GurumDDS | — | — | — | — | — | no public certificate; vendor markets safety-process capability |

Diligence notes worth money:

1. **RTI's assessor was not discoverable from the 2021 press release** — the PR that announced "the first data-centric software framework certified to ASIL D" names **no certification body**. The body (TÜV SÜD) and date (2023) only surface from the current product page text and an image filename. A buyer relying on the 2021 announcement alone cannot verify the claim.
2. **Neither product certificate publishes a certificate number.** Only RTI's two *process* certificates do, and only incidentally, via filenames. Treat the product-level ASIL D claims as assessor-attributed but reference-unverified.
3. The 2021 RTI PR used **"proven-in-use"** language, which under ISO 26262 Part 8 §28 is a *different, much harder* argument than a SEooC certification: it requires an established history of use in essentially the same application. That framing ("Connext Drive is already proven-in-use as the underlying software framework for multiple production vehicle models on the road today") is a strategic claim about pre-qualifying the product for car programs, not a certificate.
4. Safety-level marketing should be read as **reducing** integrator effort, not transferring it: "Connext Drive includes all the necessary Safety artifacts and Safety Manual, which can significantly reduce Functional Safety Lifecycle efforts for system integrators." The OEM still owns the safety case; RTI explicitly promises the *opposite* of absorbing it: "developers can add and update services … without having to modify or re-certify any other software components" (2021 PR) — a modularity claim, not a warranty.
5. **The certified variant is never the free variant.** eProsima's own split makes this unavoidable: Fast DDS is Apache-2.0 and *not* certified; Safe DDS is commercial and certified. Census SW-L05-014 already flags this; it remains the most common buyer error in this family.

## 6. Hardware and OS reach

* **Fast DDS / Safe DDS**: Linux, Windows, macOS, QNX, VxWorks, Zephyr and RTOS ports; x86 and ARM. Safe DDS 3.0 added docs for **ROS 2 integration** and **RTEMS**, plus board packages for **NXP, STMicroelectronics and Espressif** (2025-09-30) — i.e. the certified line is being pushed down toward MCU-class parts. Safe DDS 4.0 added **Shared Memory Transport (POSIX), Data Sharing, Loan-based APIs and Zero-Copy Communication** (2026-11-27) — the features historically supplied by iceoryx, now inside the certified product.
* **Connext Drive**: "direct integration into AUTOSAR Classic and Adaptive … across ECUs to zonal gateways, high-performance compute and digital cockpit"; Linux, QNX, Windows, VxWorks, INTEGRITY; x86-64 and ARM including NVIDIA DRIVE, TI, Qualcomm, Renesas. The 2021 PR adds "Connext Drive now supports **QNX® OS for Safety** to ISO 26262 ASIL D" — i.e. a certified middleware on a certified OS, which is the combination an OEM actually needs. Connext Micro is separately marketed "for resource-constrained systems" (rti.com, 2026-12-26).
* **Cyclone DDS**: POSIX/Linux/Windows/macOS, embedded ports; **no automotive QNX tier-1 support contract in-tree** and no AUTOSAR conformance.
* **GurumDDS**: Linux/Windows/QNX/VxWorks/Android/ARM advertised; documentation partly Korean-language; not independently verified.
* **OpenDDS**: Linux/Windows/VxWorks/RTEMS/Solaris/macOS via ACE; automotive relevance low.

## 7. Licensing and commercial terms

| Member | OSS licence | Commercial line | Pricing published? | Verbatim evidence |
|---|---|---|---|---|
| Fast DDS | **Apache-2.0** (LICENSE file read raw; GitHub field Apache-2.0) | — | — | "Download the **Apache 2.0** edition and join the world's most widely adopted DDS implementation" |
| Fast DDS Pro | none (proprietary build) | developer subscriptions | **No numbers** | "**No runtime fees** — predictable subscription licensing"; "**Developer subscriptions with no runtime licensing fees**"; CTA is "Discuss your project" (all eprosima.com/middleware/fast-dds-pro, 2026-12-26) |
| Safe DDS | none | commercial + certification kit | No | "commercial licensing, long-term maintenance, professional technical support and integration services provided directly by eProsima" (2026-11-27) |
| Connext Drive | none | per-program subscription | **No numbers**; model is published | "RTI provides customers building vehicles with a **simple licensing model and affordable annual subscription pricing** … **Pricing is adapted to the phase of the project**. Connext Drive licensing provides dedicated licenses for the **initial reference platform and prototype phases** as well as **final production program development**" + "free-of-charge Connext licenses for use with open source projects" + free evaluation (rti.com, 2026-12-26); 2021 PR: "For pricing and licensing, please contact info@rti.com" |
| Cyclone DDS | **EPL-2.0 OR BSD-3-Clause** dual | none (support via third parties) | n/a | NOTICE.md `SPDX-License-Identifier: EPL-2.0 OR BSD-3-Clause`; LICENSE text "Eclipse Public License v. 2.0 … or the Eclipse Distribution License v. 1.0"; register `licenses: EDL1.0 (BSD-3-Clause) + EPL-2.0` |
| OpenDDS | **custom OCI "Licensed Product" text**, GitHub `NOASSERTION` | support from OCI | n/a | "OpenDDS is an open source implementation … developed and copyrighted by **Object Computing Incorporated (OCI)** … Since OpenDDS is open source and free of licensing fees, you are free to use, modify, and distribute the source code" |
| GurumDDS | proprietary, evaluation binary | commercial SDK | No | ROS 2 Lyrical lists licence as "Commercial", status "Community support" |

The axis that matters for a vehicle program:

* **Zero-fee entry exists only at eProsima and Eclipse.** Apache-2.0 (Fast DDS) and EPL-2.0/BSD-3 (Cyclone) both permit closed-source linking; neither forces an EPL election on application code.
* **eProsima's commercial model is deliberately royalty-shaped-to-kill production fear**: "no runtime fees / developer subscriptions". RTI's model is *phase-gated per program*, which is exactly how you extract value from a 2-million-vehicle fleet and exactly what makes its unit cost unknowable from public sources. Census SW-L05-015's "per-seat/per-ECU" is an **inference not supported by the vendor page**, which describes subscription-by-project-phase instead (§12).
* **Nobody publishes numbers.** Pricing-not-published is the correct answer here, not a research failure. Budget line = negotiation.

## 8. Adoption evidence

**Production (strongest claim in the family, and it is unverified third-party):** rti.com/en/products/connext-drive, retrieved 2026-12-26, verbatim: "**Over 2 million vehicles now on the road run on Connext Drive.**" Named customer on the same page: "**XPENG is streamlining development – and modernizing its zonal architecture – with Connext Drive**", with a quote from **Yu Peng, Vice President, XPENG**: "RTI Connext Drive stood out as a flexible, highly-reliable and production-proven middleware." Also named: **Moovita** (Derrick Loh, CEO — driverless shuttles, APAC) and **BlackBerry QNX** (Grant Courville, VP Products and Strategy). Earlier dated claim, 2021-11-18 PR: "proven-in-use as the underlying software framework for **multiple production vehicle models on the road today**", "RTI software runs over **250 autonomous vehicle programs**" across "over 1,700 designs", and "more than **64% compound annual revenue growth (CAGR)** over the last three years". RTI Connext Drive won an **Embedded Award 2024** (Software category, Embedded World Nuremberg).

**AD-stack default (verified, current, and decisive for the "winning vs holding" question):** Autoware — the reference open AD stack — **still defaults to Cyclone DDS as of the Autoware 2.0.0 documentation**. `autoware-documentation` raw markdown, page last touched 2026-10-30 ("docs(installation): update the installation pages for Autoware 2.0.0", #859): "Autoware uses **CycloneDDS as its default communication middleware**, but it's also compatible with other protocols like Zenoh." `dds-settings.md`: "CycloneDDS is the **recommended and most tested** DDS implementation for Autoware."

**Robotics default:** ROS 2's own default RMW is Fast DDS (Lyrical, 2026-12-26), which is how census SW-L05-014 says Fast DDS got "enormous real-world deployment".

**Where DDS is *absent* in SDV, dated:** Eclipse uProtocol has no DDS transport (up-spec verified in D18, tags as of 2025-10-23); Eclipse SDV's "2026 Wrapped" year-in-review (2026-12-21) lists no DDS project; Eclipse's own DDS project (`iot.cyclonedds`) sits under **IoT**, not SDV, and lists **no SDV working group** (§12).

## 9. Lock-in mechanics

* **Wire-level lock-in is genuinely low.** RTPS is a standard; you can run a mixed fleet of implementations at the same domain and, per ROS 2's own hedge, "for many cases … they are able to communicate". The lock-in is *not* in the packets.
* **QoS/semantic lock-in is medium.** The same ROS 2 sentence continues "…however this is not true under all circumstances … this is not guaranteed". Feature divergence (Discovery Server, XTypes edge cases, security plugins, loaned/zero-copy APIs) means porting is a re-validation project, not a recompile.
* **Certification lock-in is the highest bar and it is asymmetric.** Once a program's safety case cites *Safe DDS 4.0* or *Connext Drive* plus that vendor's Safety Manual, moving DDS vendor means re-running the ASIL D argument, and moving *version* means consuming a new certification kit. eProsima has industrialised this ("three consecutive certified major releases"), RTI has productised it as a separate SKU ("Connext Cert"). **Switching cost is a feature they sell.**
* **Adapter lock-in, RTI-specific:** shipping the AUTOSAR Classic/Adaptive integration toolkits "Included with Connext Drive" makes RTI the cheapest path *into* AUTOSAR and the most expensive path *out of* it — the mapping layer you buy is the mapping layer you can't leave without rebuilding.
* **Tooling lock-in:** DDS Monitor Pro, Discovery Server Pro, RTI Connext Studio/Routing Service, rtistudio licences. Not the standard, but where the renewal leverage lives.
* **Cultural lock-in via ROS 2** is real and one-directional: teams standardised on `rmw_fastrtps`/`rmw_cyclonedds` keep DDS by default even when the middleware choice stops being a conscious choice — and note that ROS 2's default is the *uncertified* Apache-2.0 implementation.

Net: `lock_in: medium` for the family. Low technical, medium-high contractual, high safety-argument-wise.

## 10. Integration risk and known failure modes

1. **Multicast-based discovery does not survive real vehicle networks.** Autoware's own docs, verbatim, listing why they added Zenoh: "Unlike DDS, which is **limited to a local area network (LAN)**, Zenoh can seamlessly communicate with the cloud, eliminating the need for a separate bridge"; "Zenoh functions in **non-multicast environments like 5G, a key limitation for DDS**"; "Zenoh significantly **reduces discovery packet overhead**, a known issue with DDS in **wireless environments**"; plus the namespace-per-vehicle point. These are not marketing objections — they are from the stack that ships DDS by default.
2. **Tuning is a prerequisite, and un-tuned DDS fails on exactly the payloads AD needs.** Autoware, verbatim: "**If you don't tune these settings, Autoware will fail to receive large data like point clouds or images**", alongside `sysctl` instructions raising `net.core.rmem_max` to 2 GiB. ROS 2 maintains a dedicated how-to, "Addressing common DDS tuning issues".
3. **Cross-vendor interop is unguaranteed** (§4) — a program mixing a certified DDS ECU with an open-source DDS compute box is taking a conformance risk the standard does not cover.
4. **Product-line confusion.** The certified variant is not the OSS variant, the "certifiable" variant (Connext Cert) is not the "certified" variant (Connext Drive), and ROS 2 explicitly does **not** exercise the safety/micro SKUs: "RTI has a few variations of their Connext implementation … (**we only support their standard desktop version at this time**)".
5. **Governance/bus-factor risk on the open members.** Eclipse Cyclone has **two committers and one contributor** in the Eclipse register as of 2026-12-26 with an "Incubating" state and a register release of "0.9.0 (Papillons)" while GitHub is at 11.1.1 — see §12. A program depending on Cyclone for a production ECU depends on a very small team with a demonstrably stale governance record.
6. **RTPS discovery on a zonal E/E architecture is a broadcast-storm candidate** at 50-camera scale; the family's answer (Discovery Server / Service Center) is vendor-specific, which converts a portability feature into a lock-in surface.
7. **OpenDDS carries ACE** as a dependency — heavyweight for automotive and a static-analysis/licence-audit burden.
8. **GurumDDS cannot be diligenced**: no public certificate, thin English engineering detail, ROS 2 status downgraded to community support.

## 11. Alternatives and the actual trade

**The lens question — what would it take to displace the AUTOSAR incumbent in this role, and who has actually done it?**

The honest answer for DDS is that it is the **only** non-AUTOSAR middleware family that has *both* a dated, named-assessor ASIL D product certificate *and* a claimed mass-production vehicle footprint — and even it has not displaced the incumbent in the role AUTOSAR plays. What actually happened, in three verifiable moves:

1. **AUTOSAR absorbed DDS rather than being displaced by it.** R25-11 added DDS support on the Classic Platform plus VDP (census SW-L05-001); RTI's page states the relationship from its side: "The DDS standard is included in the AUTOSAR Adaptive specification." Displacement of a standard by a technology the standard has written into itself is not displacement.
2. **The DDS vendors sell *into* AUTOSAR, not against it.** Connext Drive's differentiators are "direct integration into AUTOSAR Classic and Adaptive", ARXML↔IDL conversion, and an ara::com DDS Network Binding library. eProsima's Safe DDS documents ROS 2 and RTEMS integration, not an AUTOSAR substitution. GurumNetworks offers "AUTOSAR Adaptive ara::com integration … as a service" (unverified vendor claim). The business model of this family in automotive is *adapter*, which caps how much of the incumbent's role it can take.
3. **Who has actually done a displacement — and it wasn't in the AUTOSAR COM role.** (a) **RTI displaced the AUTOSAR-Adaptive middleware on HPC/zonal compute at Chinese OEMs**: XPENG is named on a production-fleet page, and the 2-million-vehicle claim, if true, means DDS became the default on the high-performance compute island while AUTOSAR retained the ECU domains. That is a *coexistence win*, not a role takeover. (b) **Apex.AI displaced "you cannot certify a ROS/DDS-derived stack"**: a TÜV **NORD** ASIL D certificate on Apex.OS Cert, dated 2022-01-05 and reported by a third party (Green Hills), proved that the safety barrier is a process problem, not a standard-selection problem — and that the DDS/ROS 2 world can pick an assessor other than the one the incumbents use. (c) **Zenoh displaced DDS inside ROS 2 itself** (see D17) — the closest thing to a real displacement in this layer, and it happened one abstraction level down, from a non-DDS protocol.

**What it would take for a DDS implementation to actually take the AUTOSAR incumbent's role**, ranked by difficulty:

1. Service semantics, not topic semantics — DDS-RPC or an equivalent that maps to what AUTOSAR deployables expect. Partially solved by vendors' ARXML tooling; not solved by the standard.
2. Network management / deployment artefacts (the function-group equivalent). Absent across the family.
3. A **certified** (not certifiable) stack plus safety manual — **done twice** (Safe DDS 4.0/TÜV SÜD 2026-11-27; Connext Drive/TÜV SÜD 2023) plus a third at ROS 2 layer (Apex.OS Cert/TÜV NORD 2022). The barrier is no longer the certificate; it is the *platform* certification programme around it.
4. Solving discovery in non-multicast, cloud-reachable topologies — DDS has Discovery Server but the flagship OSS AD stack still wrote the four objections in §10 and shipped Zenoh as the answer.
5. An OEM willing to standardise on it *instead of* an Adaptive COM stack — which XPENG appears to have done on zonal/HPC.

**Winning or merely holding the AD domain?** **Holding, with one visible retreat.** Winning evidence: default RMW of ROS 2 (Fast DDS), default middleware of Autoware 2.0.0 (Cyclone), production fleets at an OEM (Connext Drive), zero-copy now inside the certified product (Safe DDS 4.0), four supported Fast DDS lines still being patched in Nov 2026. Holding-and-retreating evidence: ROS 2 reclassified its own documentation taxonomy into "**DDS implementations**" vs "**Non-DDS-Implementations → Working with Zenoh**" and packaged Zenoh into binary releases from Kilted Kaiju; the newest SDV protocol family (uProtocol) ships no DDS transport; AUTOSAR took DDS in as a bolt-on rather than being replaced; GurumDDS dropped to community support. DDS in AD is the entrenched default where *nobody chose*, and it loses every place where a team has recently chosen.

## 12. Open questions / census conflicts

Conflicts with lane L05 records are reported here; no lane file was edited.

1. **SW-L05-014 — certification history incomplete.** The record lists only "Safe DDS 4.0 … (announced 2026-11-27); Safe DDS 3.0 previously certified (2025-09-30)". eProsima's own 4.0 announcement states certification of "**versions 2.0 in 2024** and 3.0 in 2025" and "three consecutive certified major releases". Add **2.0 / 2024**.
2. **SW-L05-014 — missing certificate-number caveat.** Both 4.0 and 3.0 announcements name TÜV SÜD but publish **no certificate number and no scope statement**. The record's `confidence: high` should be qualified: assessor yes, reference no.
3. **SW-L05-015 — assessor and dates recoverable, and they were not in the record.** The record says only "ISO 26262 ASIL D certification of foundational Connext Drive components (announced 2021)". Current evidence: **assessor TÜV SÜD**; product certificate asset dated **2023** (`TUV_SUD_2023_26262_Certificate.png`); page text "Connext Drive is TÜV SÜD-certified to ASIL D"; plus two **process** certificates with numbers in the asset names — **1435-IM-163002/24/EN** (functional-safety development process, ASIL D + SIL 3, 2024) and **1435-IM-144428/22/EN** (cybersecurity development process, ISO 21434, 2022).
4. **SW-L05-015 — licence model contradicted.** The record asserts "proprietary commercial (**per-seat/per-ECU**)". The vendor page describes "**affordable annual subscription pricing** … **Pricing is adapted to the phase of the project** … dedicated licenses for the initial reference platform and prototype phases as well as final production program development", plus free evaluation and "free-of-charge Connext licenses for use with open source projects". Per-ECU is not stated publicly; the published shape is project-phase subscription.
5. **SW-L05-015 — coverage gap now has content, and it is the record's most important omission.** The record notes "Current 2026 version string for Connext Drive specifically was not published on the page I read". Confirmed still true. But the page now carries **quantified production adoption** — "Over 2 million vehicles now on the road run on Connext Drive" — and **three named references (XPENG, Moovita, BlackBerry QNX)**. A record for the leading commercial DDS vendor that omits both is materially under-selling it. Add both, flagged as vendor-self-reported.
6. **SW-L05-015 — add Connext Cert distinction.** The record conflates the safety story into "RTI Cert line for Connext Micro targets other safety standards". RTI's Connext Cert page claims DO-178C **DAL A certifiable** and "**supporting pathways to** ISO 26262 ASIL D and IEC 61508 SIL 3" — that is *certifiable*, not certified, and the vocabulary difference is the diligence point.
7. **SW-L05-017 — Eclipse governance record contradicts the lane record on four axes.** `projects.eclipse.org/projects/iot.cyclonedds` (2026-12-26): `state: **Incubating**` (census says "graduated project"); `latest_release_name: "**0.9.0 (Papillons)**"` vs GitHub **11.1.1** (2026-12-15) — a 11.1-version drift meaning the Eclipse release ledger is ~2.5 years stale; `working_groups: ["Internet of Things (IoT)"]` only — **no SDV / Automotive working group**, contradicting the record's Eclipse-SDV positioning; `committers`: 2 (Sven Trittler, Erik Boasson), `contributors`: 1 (Philip Oetinger); `slsa.build_level: ""`. The record's "adopters listed on eclipse.org adopter page" framing should also note `tags: []` and an unusable `releases` API shape.
8. **SW-L05-017 — "default ROS 2 DDS" / "tier-1" language is out of date.** The record says Cyclone is "used as the default ROS 2 DDS in many stacks" and a "ROS 2 tier-1 RMW". The current Lyrical page (2026-12-26) lists **Fast DDS as "Default RMW"** and no longer uses tier vocabulary at all; Cyclone is "Full support. Packaged with binary releases." Cyclone *is* the Autoware default (see #9) — keep that claim, drop the tier claim.
9. **SW-L05-049 (ROS 2) — the Autoware default is now verifiable and dated, and the record is missing it.** The record says ROS 2 is "the default software fabric for research AV stacks (Autoware/Tier IV …)" but not which DDS. Autoware docs, page last modified **2026-10-30**, verbatim: "Autoware uses **CycloneDDS as its default communication middleware**", "CycloneDDS is the recommended and most tested DDS implementation for Autoware", plus the four DDS objections quoted in §10 and the Zenoh alternative added 2025-08-20 / updated 2026-03-24.
10. **SW-L05-049 — "no automotive safety certification for ROS 2 itself" needs a named counter-example.** Safety-certified derivatives are now datable: **Apex.OS Cert, TÜV NORD, ISO 26262 ASIL D, 2022-01-05** (Green Hills press release; Apex.OS described as "a fork of ROS 2").
11. **SW-L05-016 — licence mischaracterised.** The record calls the OpenDDS licence "BSD-style, OSI-adjacent". The raw LICENSE is a custom OCI instrument ("OpenDDS (Licensed Product) is protected by copyright", "developed and copyrighted by Object Computing Incorporated (OCI)"), GitHub reports `NOASSERTION`, and it is not OSI-listed. Keep "open source and free of licensing fees" (its own words), drop "BSD-style".
12. **SW-L05-018 — ROS 2 status is now explicitly negative.** Lyrical lists GurumDDS as "**Community support**" while Fast DDS/Cyclone/Connext are "Full support", and the docs taxonomy has moved from `Concepts/Intermediate/` to `ROS-Framework/middleware/`. The record's "ROS 2 as the 5th officially listed DDS vendor implementation" is fine but should carry the "Community support" downgrade and the note that Zenoh is now listed alongside the DDS vendors as an equal-status RMW.
13. **Cross-record conflict with the DDS-vs-SOME/IP adjudication.** SW-L05-014's note — "an open-source-origin DDS vendor now holds ASIL D certification with a public certification story, something no Adaptive AUTOSAR stack has published at that level" — is well supported and should be echoed in the L05 synthesis; but it must be paired with the countervailing fact that **AUTOSAR R25-11 absorbed DDS** rather than losing the role, and that **Eclipse uProtocol defines no DDS transport**.
14. **Open questions.** (a) No certificate number or scope statement is published for *either* ASIL D product certificate — request copies in diligence. (b) "Over 2 million vehicles" is not attributed to a program, OEM or model year; the strongest production claim in the family is unauditable from public sources. (c) No Connext Drive version string is published anywhere on rti.com — a buyer cannot map a security advisory to a shipped build. (d) Whether Safe DDS's restricted QoS set can express everything Fast DDS does (i.e. what falls out of the certified envelope when you port) is not documented publicly. (e) GurumNetworks' certification and production claims remain single-source vendor marketing; gurum.co.kr was unreachable (404 via curl) in both wave 1 and this wave. (f) Cyclone's 2-committer governance with a stale Eclipse release ledger needs a continuity answer before it is placed in a production ECU. (g) Whether any Chinese OEM other than XPENG names a DDS vendor in a production AD stack.

## Sources

Primary (read this session, 2026-12-26 unless noted):

* https://www.eprosima.com/news/safe-dds-4-0-achieves-iso-26262-asil-d-certification-and-introduces-zero-copy-communication — dated **2026-11-27**; ASIL D by TÜV SÜD; "versions 2.0 in 2024 and 3.0 in 2025"; "three consecutive certified major releases"; zero-copy/shared-memory/data-sharing/loan APIs; commercial availability terms.
* https://www.eprosima.com/news/safe-dds-3-0-earns-iso-26262-asil-d-certification-we-did-it-again — dated **2025-09-30**; TSN compatibility for the "ISO 26262 ASIL-D certified UDPv4 transport"; IEEE 802.1Q transport; ROS 2 and RTEMS docs; NXP/ST/Espressif boards; `@optional`/`@external`.
* https://www.eprosima.com/middleware/fast-dds-pro — "No runtime fees / predictable subscription licensing"; "Developer subscriptions with no runtime licensing fees"; "50K+ monthly repository clones"; "Apache 2.0 edition"; Pro feature table (TSN, Low Bandwidth, IP Mobility, Congestion Control, DDS Monitor Pro, Discovery Server Pro, RPC over DDS); no price figures.
* https://www.rti.com/en/products/connext-drive — "Over 2 million vehicles now on the road run on Connext Drive"; "Connext Drive is TÜV SÜD-certified to ASIL D"; three TÜV SÜD certificate assets incl. `1435-IM-163002_24_EN_RTI_Cert_FSSDP_EN_V1_0` and `1435-IM-144428_22_EN_RTI_Cert_CSSDP_EN_V1_0`; AUTOSAR Classic/Adaptive integration toolkits; XPENG / Moovita / BlackBerry QNX; Embedded Award 2024; licensing & pricing section.
* https://www.rti.com/products/connext-cert — "certifiable to the DO-178C DAL A … supporting pathways to ISO 26262 ASIL D and IEC 61508 SIL 3"; links `TUV_SUD_2023_26262_Certificate.png`.
* https://www.rti.com/news/rti-announces-first-data-centric-software-framework-with-safety-certification — dated **2021-11-18**; ASIL D certification of Connext Drive foundational components; "proven-in-use … multiple production vehicle models"; "first data-centric software framework certified to ASIL D"; QNX OS for Safety; 64% CAGR; "over 1,700 designs", "250 autonomous vehicle programs"; "For pricing and licensing, please contact info@rti.com"; **no assessor named**.
* https://docs.ros.org/en/lyrical/ROS-Framework/middleware/About-Different-Middleware-Vendors.html — © 2026 Open Robotics; RMW table with licences and statuses; "The default is Fast DDS"; default-selection rule; cross-vendor interop caveat; "(we only support their standard desktop version at this time)"; docs taxonomy split DDS vs Non-DDS/Zenoh.
* https://github.com/autowarefoundation/autoware-documentation/blob/main/docs/installation/additional-settings-for-developers/network-configuration/zenoh-settings.md — raw file read via GitHub; commit history **2025-08-20** (added), **2026-03-24**, **2026-10-30** (Autoware 2.0.0); "Autoware uses CycloneDDS as its default communication middleware"; the four DDS limitations; recommends ROS 2 Jazzy + `rmw_zenoh_cpp`.
* …/network-configuration/dds-settings.md — "CycloneDDS is the recommended and most tested DDS implementation for Autoware"; "If you don't tune these settings, Autoware will fail to receive large data like point clouds or images".
* https://www.ghs.com/news/20220105_CES_Integrity_Apex_OS_ASIL_D_driving.html — dated **2022-01-05**; "Apex.OS Cert is TÜV Nord certified for ISO 26262 ASIL D"; INTEGRITY pre-certified ASIL D + ISO 21434; Apex.Middleware zero-copy fixed-latency claim.
* GitHub APIs (2026-12-26): `eclipse-cyclonedds/cyclonedds` releases + repo metadata; `eProsima/Fast-DDS` releases + metadata; `OpenDDS/OpenDDS` releases + LICENSE + metadata; `ros2/rmw_gurumdds` (no releases); `ros2/rmw_cyclonedds` (404 on the suffixed name).
* https://projects.eclipse.org/api/projects/iot.cyclonedds — 2026-12-26; `state: Incubating`, `latest_release_name: 0.9.0 (Papillons)`, `tags: []`, `licenses`, `slsa.build_level: ""`, `security_team`, `working_groups`, 2 committers, 1 contributor.
* Raw files: cyclonedds `LICENSE`, `NOTICE.md`; Fast-DDS `LICENSE`; OpenDDS `LICENSE`.
* `C:\workspace\sdv-landscape\registers\all.jsonl` — records SW-L05-014, -015, -016, -017, -018, -049 re-read verbatim 2026-12-26 for the conflict list.

Secondary: https://discourse.openrobotics.org/t/ros-2-alternative-middleware-report/33771 (cited by Autoware as the selection basis for Zenoh); https://zenoh.io/blog/2023-03-21-zenoh-vs-mqtt-kafka-dds/ (cited, not independently reproduced); https://cyclonedds.io; https://www.gurum.cc; OMG DDS portal links from the ROS 2 page.

## Machine-readable summary
```yaml
id: D19
record: SW-L05-014
artifact: "OMG DDS implementations: eProsima Fast DDS 3.6.3 / Fast DDS Pro 3.8.0.1 / Safe DDS 4.0, RTI Connext Drive (+ Connext Cert/Micro), Eclipse Cyclone DDS 11.1.1, GurumDDS; OpenDDS as context"
owner: "eProsima (Madrid) / Real-Time Innovations (Sunnyvale) / Eclipse Foundation (iot.cyclonedds) / GurumNetworks (Seoul)"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "eProsima Safe DDS 4.0 - ISO 26262 ASIL D - TUV SUD - announced 2026-11-27 - no certificate number published"
  - "eProsima Safe DDS 3.0 - ISO 26262 ASIL D - TUV SUD - 2025-09-30 - no number"
  - "eProsima Safe DDS 2.0 - ISO 26262 ASIL D - TUV SUD - 2024 (per vendor 4.0 announcement; missing from census)"
  - "RTI Connext Drive - ISO 26262 ASIL D - TUV SUD - 2023 product certificate (asset TUV_SUD_2023_26262_Certificate.png); first claimed 2021-11-18 with no assessor named"
  - "RTI - ISO 26262 ASIL D + IEC 61508 SIL 3 software development process - TUV SUD - ref 1435-IM-163002/24/EN (2024)"
  - "RTI - ISO 21434 cybersecurity development process - TUV SUD - ref 1435-IM-144428/22/EN (2022)"
  - "RTI Connext Cert - DO-178C DAL A CERTIFIABLE / 'supporting pathways to' ISO 26262 ASIL D and IEC 61508 SIL 3 - not certified"
  - "Apex.AI Apex.OS Cert - ISO 26262 ASIL D - TUV NORD - 2022-01-05 (ROS 2 fork, third-party reported)"
  - "Eclipse Cyclone DDS - none; OpenDDS - none; GurumDDS - none public"
licence_model: "Mixed: Fast DDS Apache-2.0 (no runtime fees on Pro; developer subscriptions, price unpublished); Cyclone EPL-2.0 OR BSD-3-Clause dual; OpenDDS custom OCI licence (GitHub NOASSERTION); RTI proprietary annual subscription priced by project phase (no numbers published); Gurum proprietary + evaluation binary; Safe DDS commercial + certification kit"
adoption_grade: in-production
lock_in: medium
open_questions:
  - "No certificate number or scope published for either ISO 26262 product certificate (Safe DDS 4.0, Connext Drive) - request copies"
  - "RTI 'Over 2 million vehicles' is unattributed to program/OEM/model year; unauditable from public sources"
  - "No Connext Drive version string published anywhere on rti.com - cannot map advisories to shipped builds"
  - "Safe DDS restricted QoS set vs Fast DDS full set: what falls outside the certified envelope on port is undocumented"
  - "AUTOSAR R25-11 DDS-on-Classic: does any OEM ship it, or is it a specification-level accommodation only?"
  - "Eclipse Cyclone: 2 committers + stale ledger (0.9.0 vs GitHub 11.1.1) - continuity plan for production ECU use?"
  - "GurumNetworks certification and Hyundai-Kia adoption remain single-source vendor claims (site unreachable in two waves)"
  - "Does any Chinese OEM other than XPENG name a DDS vendor in a production AD stack?"
```
