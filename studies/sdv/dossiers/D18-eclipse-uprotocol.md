# Eclipse uProtocol (transport-agnostic vehicle service protocol) — Eclipse Foundation SDV / General Motors

**Layer** L05 · **Census records** SW-L05-013 (primary), merged: SW-L07-045, SW-L12-029 · **As of** 2026-12-26 · **Confidence** *high — every load-bearing claim here is first-party: the Eclipse proposal and register, the up-spec repository tree and its normative README files, GitHub release/tag feeds, and the SDV working group's own dated year-in-review posts. The only low-confidence area is what OEMs do privately, and that is reported as absent evidence rather than as inferred presence*

## 1. What it actually is
**uProtocol is a specification and a set of SDKs, not a middleware — and it says so itself.** From the project's own explainer (`uprotocol.org/explainer/`, footer "Copyright (c) 2025 Contributors to Eclipse uProtocol", retrieved 2026-12-26):

> "It is **not another middleware implementation**; rather, it offers concepts and abstractions that can facilitate collaboration in existing, complex organizations … uProtocol™ is **the glue that can bind together communication domains from mechatronics to cloud**, by providing a common approach for bridging between a range of middleware options typically used within those domains."

The same page draws the line the census should have recorded: *"Communication has two important dimensions … the message and the medium … the existing open community effort for standardizing on **content**: the **COVESA Vehicle Signal Specification (VSS)** and vehicle service definition (**uService**) projects."* So the division of labour the project asserts is: **VSS/uService own semantics; uProtocol owns the medium-neutral envelope, addressing and dispatch; the actual transport is somebody else's (Zenoh, MQTT5, SOME/IP, iceoryx2, Android Binder).** It does not implement VISS — there is no VISS mapping anywhere in `up-spec` (verified against the repository tree, 2026-12-26).

The architecture, from the Eclipse project proposal of **2023-03-09** (authored by Steven Hartley), is three layers:
- **uP-L3 Application** — "business/application logic through definition of methods, topics, messages" plus the core platform uEs.
- **uP-L2 Communication** — "Describing data & metadata in a common way **using CloudEvents**: publication/notifications, request/response, file transfer … Routing & Dispatching of events through Dispatchers (uBus, uStreamer, Device Proxy Router, Cloud Proxy)".
- **uP-L1 Transport** — "Sending & receiving of events point-2-point between Software Entities (uEs)".

What ships today, enumerated from `eclipse-uprotocol/up-spec` on 2026-12-26: a protobuf model (`up-core-api/uprotocol/v1/`: `umessage.proto`, `uattributes.proto`, `uri.proto`, `ucode.proto`, `ustatus.proto`, `uuid.proto`, `file.proto`, plus `uoptions.proto` for custom service-definition options) and **exactly four core uEntities** — `udiscovery`, `ustreamer`, `usubscription`, `utwin`. **No vehicle-function service catalogues live in up-spec any more**; those are the COVESA uService/VSS-derived catalogues. Origin is unambiguous and primary-sourced: the proposal states *"This project is **backed by General Motors** and is part of the SDV initiative"*, and the explainer says it "has gained substantial contribution activity since it was **initially published by GM in the second half of 2023**".

The scope limit is also self-declared, and it is the sentence that decides this dossier's §11: *"certain things (e.g. **realtime critical communication within one subdomain of a vehicle**) are better solved with existing, specialized and localized approaches."*

## 2. Version and release reality
**Wave-1's "still v1.6.0-alpha.7" is correct but understated the problem: the tag is fourteen months old.**

| Component | Latest GitHub release/tag | Date | Last push (2026-12-26) |
|---|---|---|---|
| `up-spec` (the product) | **v1.6.0-alpha.7** | **2025-10-23** | 2026-12-21 |
| `up-java` | v3.0.0 | 2025-10-24 | 2026-10-29 |
| `up-rust` (was `up-client-rust`) | v0.9.0 | 2025-11-12 | 2026-12-23 |
| `up-cpp` (was `up-client-cpp`) | v1.0.1 | **2024-08-16** | 2026-10-29 |
| `up-python` | v0.2.0-dev, *"pinned to up-spec v1.6.0-alpha.2"* | 2024-07-24 | 2026-09-09 |
| `up-kotlin` | **no releases** | — | 2026-09-09 |
| `up-tck` (conformance kit) | **no releases ever** | — | 2026-09-09 (last commit on main 2024-08-17) |
| `up-transport-zenoh-cpp` | **v1.0.0-rc3** | 2024-08-16 | 2026-10-29 |
| `up-transport-zenoh-rust` | v0.9.1 | 2026-08-13 | 2026-10-06 |
| `up-transport-mqtt5-rust` | v0.4.0 | 2025-11-13 | 2026-11-16 |
| `up-transport-vsomeip-rust` | **v0.6.0** | **2026-08-12** (v0.5.0 2026-07-23) | **2026-12-25** |
| `up-transport-iceoryx2-rust` | no releases | — | 2026-07-24 |
| `up-simulator` | v0.1.0-dev, *"up-spec 1.5.7"* | 2024-07-29 | 2024-08-13 |

The Eclipse registrar for `automotive.uprotocol` (retrieved 2026-12-26) reports `state = "Incubating"`, `latest_release_name` **empty**, `releases: []`, licences `["Apache Software License 2.0"]`, working group **SDV only**, tag "automotive". So **the Foundation has never registered a uProtocol release**, which is at least consistent with the repository reality.

Three things follow that wave-1's single-version framing hides. **(a) "Active" needs decomposing:** the org is genuinely alive — 42 repositories, the most recently pushed being `up-transport-vsomeip-rust` on **2026-12-25** — but nothing consumable has come out of the specification layer since 2025-10-23. Development is happening *ahead of* an unreleased 1.6.0 final. **(b) The component that is actually shipping on a cadence is the SOME/IP bridge**, not the flagship Zenoh one: v0.5.0 2026-07-23 and v0.6.0 2026-08-12. For a market-intelligence read, that tells you where the paying demand is. **(c) Naming churn is a real integration hazard:** the proposal's promised repositories (`uprotocol`, `uprotocol-sdk-java`, `uprotocol-sdk-cpp`, `uprotocol-android`) no longer exist under those names, `up-client-*` became `up-*`, and `up-core-api` was **archived 2024-04-04** and folded into `up-spec` as a directory. Any build manifest written against wave-1's names will fail.

## 3. Interfaces a developer touches
- **L1 abstract API**, normative in the spec (`up-l1/README.adoc`): `UTransport { send(UMessage); receive(sourceFilter: UUri, sinkFilter: UUri[0..1]) UMessage; registerListener(...); unregisterListener(...) }`, `UListener { onReceive(UMessage) }`, `LocalUriProvider { getAuthority(); getSource(); getResource(id: UInt16) }`. The README states the API "is defined using **UML2 notation**" and that it "is _implemented_ for particular transport protocols and programming languages by _uProtocol Transport Libraries_" — i.e. the interface you code against is stable-ish; the transport behind it is a plugin.
- **Addressing:** `UUri` (protobuf + string forms, with dedicated Gherkin conformance files `uuri_uri_serialization.feature`, `uuri_protobuf_serialization.feature`, `uuri_pattern_matching.feature`), an authority/resource namespace model (`basics/namespace.adoc`), UUID handling with two serialisations (`uuid_string_serialization.feature`, `uuid_protobuf_serialization.feature`), priority, error model, permissions, payload-encoding registry — all in `up-spec/basics/`.
- **Message model:** `UMessage`/`UAttributes` with a CloudEvents mapping (`up-l1/cloudevents.adoc`), `ucode.proto` status codes, `ustatus.proto`, and `file.proto` for chunked file transfer.
- **Exchange patterns** (`up-l3/README.adoc`): **RPC** (delivery policy *at-least-once*), **Publication** (*at-most-once*, "fire & forget"), **Notification** (*at-most-once*, "a publication with a destination").
- **Language SDKs:** `up-rust`, `up-cpp`, `up-java`, `up-kotlin`, `up-python` (+ `up-rust-py` Python bindings over the Rust core), plus the Android family (`up-android-core`, `up-android-discovery`, `up-android-example`, `up-android-helloworld`, `up-transport-android-java`) and `up-conan-recipes` for C++ dependency plumbing.
- **Transports actually defined by the spec** (`ls up-spec/up-l1/`): **`zenoh.adoc`, `mqtt_5.adoc`, `someip.adoc`, `iceoryx2.adoc`, `cloudevents.adoc`** — plus Android Binder in the SDK layer.
- **Proprietary vs standard surface:** the UURI scheme, `uoptions.proto` custom protobuf options and the four core uEs are uProtocol's own; the envelope semantics are delegated to CloudEvents and the payload semantics to VSS/uService.

## 4. Standards and conformance
uProtocol's whole thesis is conformance-by-reuse, so the list of things it *consumes* is the interesting one, and it is verifiable from the tree:
- **CloudEvents** — normative at L2 (`up-l1/cloudevents.adoc`; proposal: "Describing data & metadata in a common way using CloudEvents"). uProtocol is effectively a **CloudEvents profile for vehicles**, which inherits CNCF's own versioning.
- **IETF BCP14 (RFC 2119/8174)** — every spec file opens with the RFC2119 keyword clause; **RFC 3986** for URI syntax (`basics/uri.adoc` and its `rfc3986.png`).
- **COVESA VSS and uService** for signal/service semantics (explainer, verbatim in §1).
- **AUTOSAR SOME/IP** as a first-class L1 transport (`someip.adoc`, `up-transport-vsomeip-*`) — i.e. uProtocol treats the incumbent as one of its back ends rather than as a rival.
- **Protobuf** for the model, with `up-spec`'s primary GitHub language reported as **Gherkin** — the `.feature` files are the closest thing to an executable conformance artefact the project has.

**What does not exist:** no OMG, AUTOSAR, ISO or IETF conformance certificate; no third-party conformance result; and critically, **`up-tck` — the "Compatibility Test Kit (CTK)" promised in the 2023 proposal as part of the initial contribution — has never published a release** (no tags, no GitHub releases; last commit on `main` 2024-08-17, repo pushed again 2026-09-09). For a specification, an unreleased conformance kit is the single most damaging gap in this dossier: **there is no way for a buyer to test whether two vendors' uProtocol stacks interoperate other than by pointing them at each other.**

## 5. Certification and safety posture
No ISO 26262 or IEC 61508 certificate, no safety manual, no assessment report, no assessor name, no date — nothing to reference as of 2026-12-26. The census's "the project states it strives to provide certification-relevant documentation for safety-critical use" is a statement of intent, not evidence.

The measurable thing is the **delivery semantics**, and they are disqualifying for the safety lane on their own terms. From `up-l3/README.adoc`: RPC is *at-least-once* and the burden is pushed to the application — *"If the client-side business logic requires retry policy, it **MUST** implement the retry policy"*, *"Server-side business logic **MUST** implement Idempotency for service operations"*; Publication and Notification are **at-most-once**, with the only reliability requirement being that *"Dispatcher **MUST** provide access to CEs that have failed to be delivered (DLT defined in a later section)"* — i.e. **lost messages must be inspectable, not prevented**. Combined with the explainer's explicit carve-out for "realtime critical communication within one subdomain of a vehicle", the project's own documents place uProtocol **outside** the ASIL-relevant path. Treat it as an application/cloud-plane abstraction, not as a safety transport.

Process-wise: `automotive.uprotocol` has **no named security team** in the register (and SLSA build level is empty, as for every Eclipse SDV project checked in D17 §5), so vulnerability intake routes through committers.

## 6. Hardware and OS reach
- **In-vehicle:** Linux (C++/Rust/Java/Python), **Android** — the Android family is the most distinctive part of the org (`up-android-core` implements the Core uBus and uSubscription on Android; `up-transport-android-java` binds over Binder; `up-simulator-proxy` is a uDiscovery implementation for Android). This is the only open SDV protocol effort with a real AAOS-side story, which makes it the natural cross-reference for D21.
- **MCU / mechatronics side:** reached **indirectly**, via the SOME/IP transport (`up-transport-vsomeip-rust` / `-cpp` / `-python`) — the uProtocol explainer names "microcontrollers deeply embedded in vehicles" as one end of its span, but there is no `no_std` uProtocol core.
- **QNX: not supported.** The 2023 proposal lists "Other deployment solutions (cloud providers, IV OS like Linux, **QNX**, etc…)" under **Future Work**; no QNX artifact, recipe or CI configuration exists in the org as of 2026-12-26. Census `SW-L05-013` records QNX in `bsp` — see §12.
- **Cloud/mobile:** the Device Proxy Router and Cloud Proxy are specified; the ZettaScale deck's topology slide (2026 read of the Dec-2025 deck) shows an "MQTT5 Broker (Cloud Gateway)" and an Azure leg in the same diagram, i.e. the cloud reach is delegated to MQTT and to transport-specific gateways.
- **Language maturity is uneven to the point of being the constraint**: five SDKs at five different maturity levels (§2), one of them (`up-kotlin`) never released.

## 7. Licensing and commercial terms
**Apache-2.0, deliberately, inside a foundation known for EPL — and that is a feature for automotive.** The proposal declares "Apache Software License 2.0"; the register agrees; every spec file carries `SPDX-FileType: DOCUMENTATION` / `SPDX-License-Identifier: Apache-2.0` with the Apache URL. Practical consequence: a Tier-1 can ship uProtocol SDKs and generated protobuf in a closed ECU image with no source-return obligation, and the Apache §3 patent grant applies. There is no dual EPL option to reason about (unlike Zenoh, D17 §7) and no copyleft anywhere in the chain.

**But the licence is not applied consistently across the org.** Enumerating the 42 repositories via the GitHub API on 2026-12-26, the following **carry no declared licence at all** (no `LICENSE` file recognised by GitHub): `up-transport-iceoryx2-rust`, `up-transport-mqtt5-java`, `up-zenoh-example-cpp`, `up-android-discovery`, `up-conan-recipes`, `up-simulator-proxy`-adjacent Android example repos, `up-tools`, `up-recorder-cpp`, `up-player-cpp`, `up-discovery-cpp`, `up-experiments`. Two of those are functional code someone would actually link: **the iceoryx2 transport and the Java MQTT5 transport**. For an OSS-ingest checklist this is a hard stop — "no licence file" means "no grant", and the Eclipse IP process cannot be inferred from sibling repos.

**Commercial terms: there is no commercial layer, and that is the structural problem.** No vendor sells uProtocol support, no certification offering exists, no pricing is published because nothing is for sale. The proposal's own "Value we hope to give" list is community-facing ("Collect valuable feedback … Avoid fragmentation … Rally around a common vision"). For market intelligence: **a specification with no party whose revenue depends on its success has no one to escalate to when a release is fourteen months late.** Compare D19, where the same role is played by vendors with certificates and price lists.

## 8. Adoption evidence
**Grade A (first-party, dated) — GM.** Project proposal **2023-03-09**: "This project is backed by General Motors and is part of the SDV initiative"; project lead and original committer Steven Hartley ("Director, Product Engineering" per his Eclipse account, retrieved 2026-12-26). GM's only public Eclipse statement found is the Foundation-membership press release of **2023-04-27** ("General Motors announced today that it is joining the Eclipse Foundation"). **No GM statement since then ties uProtocol to a vehicle program.**

**Grade A (governance) — the roster moved away from its originator.** Register on 2026-12-26: **7 committers** (Benedikt Illich, Pete LeVasseur, Daniel Krippner, ChenYing Kuo, Neelam Kushwah, Kai Hudalla, Steven Hartley) and **18 contributors**. Of the seven committers named in the 2023 proposal, **only Hartley still holds a commit seat**; Ghenassia ("Executive Chief Architect"), Fischer ("Software Architect"), Petrov and Meirov appear now as *contributors*, and Enzel and Ragab appear in neither list. Note the limit of this evidence: the Eclipse account API exposes job titles but **not employers**, so the roster cannot be read as an employer list — an assessor must not convert "Kai Hudalla, Chief Expert Open Source" into a named company commitment.

**Grade B — community reach claims.** Explainer (2025): "attracted one of the fastest-growing developer communities in the Eclipse SDV working group"; "In 2024 we saw the uProtocol™ service fabric introduced to **one or more of the Eclipse SDV Blueprint projects** as a publicly visible proof point and showcase"; "at the 2025 Q1 Eclipse SDV Community Event, **more than half the presentations** involved some form of integration or connection with uProtocol™". Blueprints and presentation counts are demonstration metrics, not deployment metrics.

**Grade A — the negative that wave-1 did not have.** Eclipse SDV's own **"2026 Wrapped"** year-in-review (published **2026-12-21**, i.e. five days before this dossier) lists the year's major releases as *Eclipse S-CORE 1.0, Eclipse Ankaios 1.0, Eclipse Zenoh 1.9.0 (Longwang), Eclipse Trustable Software Framework 0.5.0, Eclipse ThreadX 6.5.2, Eclipse Kuksa 0.6.1* — **uProtocol is not mentioned once.** In the 2025 review (2025-12-18) it still appeared, but only as one of eleven projects available for the hackathon. Meanwhile the same WG's flagship, S-CORE, describes its own 0.5 release as delivering "four core modules that lay the groundwork for future **series-grade** software-defined vehicles: **Base Libraries, Inter-Process Communication (IPC), Orchestration, Persistency**", with processes "undergoing external audits … ASPICE, functional safety (ISO 26262), cybersecurity (ISO/SAE 21434)" and a reference platform "first showcased on **QNX and Qualcomm** hardware". **The "common vehicle software layer" slot inside Eclipse SDV was taken in 2026 by S-CORE, not by uProtocol** — and S-CORE has the process story uProtocol lacks. (Note also that the WG's own list cites Zenoh **1.9.0**, the register value, not GitHub's 1.10.2 — direct corroboration of D17 §2.)

**Grade B — individuals.** Pete LeVasseur (Woven by Toyota) is simultaneously a uProtocol committer, a Zenoh speaker, and — per the 2026 Wrapped — one of four new **Eclipse SDV Ambassadors** ("DK Jung, Carlton Bale, Yoshiyuki Kawashima and Peter LeVasseur"). One person holding three roles is a small-community signal, not three independent endorsements.

**Attempted falsification of wave-1's central verdict.** Searched for any OEM or Tier-1 series-production confirmation (GM/Honda/Renault/Visteon/LG/Bosch/ETAS/Desay plus "uProtocol production ECU 2026"), for the SDV WG's own 2025 and 2026 reviews, and for a "USTMA" body the census references. **Result: wave-1's verdict stands and is now harder.** No dated first-party statement of a uProtocol-based series-production ECU exists as of 2026-12-26; ETAS's Bosch Connected World 2026 material is about **S-CORE**, and Visteon's CES 2026 release covers displays/AI/connectivity with no uProtocol mention. The strongest true statement is narrower than "no adoption": uProtocol has **engineering adoption inside its originating OEM and demonstrator adoption in its working group, and no product adoption anywhere public.**

## 9. Lock-in mechanics
- **Licence lock-in: none.** Apache-2.0, no assignment, no fees, no vendor consent required.
- **The commitment is the addressing plan and the service catalogue.** Once features are declared as uServices with `UUri` authorities and resource IDs (`basics/namespace.adoc`, `uri.adoc`), the whole fleet's naming scheme is uProtocol-shaped; migrating that to SOME/IP service IDs or DDS topic names is a semantic rewrite, not a recompile. This is the same class of commitment as Zenoh key expressions (D17 §9) — and a platform can only pick one addressing philosophy.
- **Architectural lock-in via the dispatcher topology.** uProtocol wants to sit at every translation point: uBus inside a device, **uStreamer** between domains, **DPR/Cloud Proxy** to the cloud, **uCDS/uLDS** for discovery. The ZettaScale deck shows exactly this ("Some-IP to Zenoh mapping through plugin mechanism of Zenoh Router in uStreamer"). The failure mode is asymmetric: if the abstraction is abandoned, **the gateways you built stay** and you are left owning them without the spec.
- **Protobuf lock-in:** the model is `.proto` files with custom options (`uoptions.proto`), so the schema toolchain, the generated-code style and the wire format are protobuf's. See D20 §10 for the ECU-side cost of that choice.
- **No exit penalty from the Foundation side:** incubating state plus zero registered releases means nothing is contractually owed and nothing is being held hostage.

## 10. Integration risk and known failure modes
1. **The spec is the product and the spec is fourteen months past its last tag.** v1.6.0 is still `-alpha.7`; a program cannot freeze an interface it knows will change, and 1.6.0 → final has already slipped through five alphas (alpha.3 → alpha.7 between 2025-06-13 and 2025-10-23).
2. **SDK versions are mutually incompatible in practice.** Java at v3.0.0, C++ at v1.0.1 (2024-08-16), Rust at v0.9.0 (pre-1.0), Python at v0.2.0-dev *explicitly pinned to up-spec v1.6.0-alpha.2*, Kotlin unreleased, and the Zenoh C++ transport frozen at **v1.0.0-rc3 since 2024-08-16**. A five-language vehicle program is really five projects with five release disciplines.
3. **No conformance kit.** `up-tck` has never shipped. Two independent implementations of "the same" spec can both pass locally and fail together; there is no arbiter. This is the risk that a *specification* project is supposed to eliminate, and it is the one it has not delivered on.
4. **Demo tooling is stale by ~28 months.** `up-simulator` last tagged 2024-07-29 against **up-spec 1.5.7** and last committed 2024-08-13; `up-tools` (code generators) last pushed 2024-08-15. Teams evaluating uProtocol from the public material are evaluating against a two-generations-old simulator.
5. **Unlicensed repositories block ingest** — `up-transport-iceoryx2-rust` (which also carries 51 open issues against 4 stars) and `up-transport-mqtt5-java` have no licence file (§7).
6. **Delivery semantics rule out the safety path** (at-most-once publication, application-owned retry and idempotency — §5), so a uProtocol platform still needs ara::com, DDS or a certified IPC underneath it for anything ASIL-relevant. uProtocol therefore *adds* a layer rather than replacing one.
7. **Repository and naming churn** (up-client-* → up-*, up-core-api archived and folded into up-spec, the four proposal repos gone) breaks manifests and, more subtly, makes historical CVE/advisory tracking unreliable because the artifact identity kept changing.
8. **Governance dependency risk:** the project's own roadmap to interoperate with AUTOSAR is gated on a third party — the explainer's "little light at the end of this tunnel, with the AUTOSAR® consortium working on Rust bindings for the AUTOSAR Adaptive stack". If AUTOSAR does not publish open bindings, uProtocol's embedded-side story stays a hand-written SOME/IP bridge maintained by volunteers.
9. **Working-group cannibalisation:** S-CORE 1.0 (2026) now owns the "open automotive core platform with IPC" narrative and the process audits. A program choosing uProtocol in 2027 is choosing against the WG's own headline project.

## 11. Alternatives and the actual trade
**Theme question — what would it take for uProtocol to displace the AUTOSAR incumbent in this role, and who has done it?**

uProtocol is the clearest case in this whole lane family, because it answers the question itself and the answer is **"we are not trying to"**. Three documented reasons:
1. **Scope disclaimer:** "certain things (e.g. realtime critical communication within one subdomain of a vehicle) are better solved with existing, specialized and localized approaches" — the AUTOSAR strongholds are explicitly ceded.
2. **Legal/structural dependency:** "the uProtocol™ vision would massively benefit from a close integration with AUTOSAR® communication infrastructure like SOME/IP, which represents a relevant part of the service-oriented communication community in the embedded automotive world. **The IP policies attached to these specifications make publication of open-source implementations a challenging and time-consuming endeavour.**" You cannot displace an incumbent whose interface you are not permitted to reimplement in the open; uProtocol's own plan is to wait for AUTOSAR to open up.
3. **Design intent:** it is a *profile and glue layer*. SOME/IP is one of its L1 transports, which is the definition of coexistence.

**Who has actually displaced an AUTOSAR communication role with uProtocol: nobody, on the evidence available 2026-12-26.** What exists instead, in descending order of strength: (a) GM-internal use behind an Apache-2.0 public spec (grade A for existence, grade unknown for production); (b) Eclipse SDV Blueprint / hackathon integration (grade B, demonstrator); (c) SOME/IP and Zenoh transport bridges that *carry AUTOSAR-shaped traffic through uProtocol* — the practical outcome being that **uProtocol absorbs the incumbent's protocol rather than the incumbent's role**.

**The real competitor is not ara::com; it is Eclipse S-CORE.** S-CORE arrived later, targets the same "one platform layer for vehicle software" ambition, has an actual 1.0 (2026), a Verified Program, a Functional Safety Committee, ASPICE/ISO 26262/ISO 21434 process audits in progress, and a reference integration running on QNX and Qualcomm hardware — and it took the WG's 2026 headline while uProtocol took no mention. For a buyer asking "which open, non-AUTOSAR vehicle communication layer can I put in a procurement document in 2027?", **S-CORE's IPC is now the answer and uProtocol is a service-modelling layer that may end up riding on top of it.** (Cross-reference D17 §11 for the iceoryx/Zenoh side of the same contest.)

**The trade, stated plainly.** Choose uProtocol and you get: one programming model from MCU-adjacent SOME/IP through HPC, Android and the cloud; Apache-2.0 with no assignment and no fees; a CloudEvents-based envelope that makes vehicle↔cloud messages legible to your existing cloud stack; VSS-compatible semantics rather than a rival data model; and no vendor to negotiate with. You give up: a released specification (14 months in alpha), a conformance kit (never released), any safety argument (explicitly out of scope), QNX/RTOS support (future work since 2023), and any production reference. **Reasonable use today: an interface contract for cross-domain services in a cloud/IVI/app plane, where at-most-once publication is acceptable and the OEM is willing to own an alpha spec. Unreasonable use: as the in-vehicle deterministic or safety-relevant fabric, which is exactly the role the census asked it to be judged against.**

## 12. Open questions / census conflicts
**Conflicts with census records (reported here, not written to lane files):**
1. **`SW-L07-045` states the project "originated at ETAS and BMW".** Wrong, and the record itself flags the claim as single-source. Primary sources say GM: proposal 2023-03-09 ("This project is backed by General Motors"), explainer ("initially published by GM in the second half of 2023"), and `SW-L05-013`/`SW-L12-029` agree. ETAS is a *collaborating* SDV member (its BCW 2026 material is about S-CORE), not the originator. **Recommend correcting the L07 record's `owner_org` field.**
2. **`SW-L07-045` attributes "Release 0.5 … four core modules including Base Libraries" to uProtocol.** Those four modules — Base Libraries, IPC, Orchestration, Persistency — are **Eclipse S-CORE 0.5**, per the same 2025-12-18 blog the record cites. The misattribution makes uProtocol look a release ahead of reality; the true state is an alpha spec with no registered release.
3. **`SW-L07-045` licence "open source (Eclipse licence)".** It is **Apache-2.0**, which is specifically *not* the Eclipse licence. Material for downstream compliance routing.
4. **`SW-L12-029` lists a Go SDK ("C++, Java, Rust, Go, Python; completeness not verified").** **There is no Go repository in the `eclipse-uprotocol` org** (42 repos enumerated 2026-12-26). The actual set is Java, Kotlin, C++, Rust, Python, plus `up-rust-py`.
5. **`SW-L12-029`/`SW-L05-013` list transport bindings "discussed: SOME/IP, MQTT, DDS, zenoh, iceoryx, gRPC — which are actually implemented was not verified".** Now verified: **defined in `up-spec/up-l1` are Zenoh, MQTT5, SOME/IP, iceoryx2 and CloudEvents** (plus Android Binder at SDK level). **No DDS binding and no gRPC binding exist anywhere in the org.** The DDS/gRPC entries should be removed; CloudEvents and iceoryx2 added.
6. **`SW-L05-013` version string "spec v1.6.0-alpha.7 (latest tag, 2026-12)".** The tag date is **2025-10-23**; 2026-12 is when it was observed. The 14-month gap is the finding and is lost by the current wording.
7. **`SW-L05-013` API list includes "uTranslator".** No such repository or spec artefact exists in the org; the dispatcher family is uBus, **uStreamer** (`up-streamer-rust`, v0.1.0 2024-08-26), DPR/Cloud Proxy, uCDS/uLDS.
8. **`SW-L05-013` `bsp` includes QNX.** QNX appears only as *Future Work* in the 2023 proposal; no QNX artifact in the org as of 2026-12-26. Reclassify as aspiration. (Contrast: S-CORE 0.5 was "first showcased on QNX and Qualcomm hardware" — 2025-12-18.)
9. **Wave-1's verdict "no OEM or Tier-1 confirming a series-production ECU": upheld, and strengthened.** Add the harder 2026 datapoint: uProtocol is **absent from the Eclipse SDV "2026 Wrapped" review (2026-12-21)** while Zenoh 1.9.0 is listed.
10. **`SW-L12-029` ecosystem field cites "USTMA-adjacent work".** No body, project or document by that name could be located in this pass. Flag as unverifiable rather than repeating it.

**Open questions:**
- Does 1.6.0 final ship, and when? The absence of a tag since 2025-10-23 despite `up-spec` commits on 2026-12-21 means the release process — not the engineering — is the bottleneck. Ask the project leads directly.
- Will `up-tck` ever be released? Without it, "transport-agnostic" is untestable and multi-vendor interop is an article of faith.
- What is GM's current internal posture? The committer roster suggests the original GM commit group has thinned to one person; no public statement explains why.
- Is uProtocol intended to sit on top of S-CORE's IPC, beside it, or in competition? The WG's 2026 materials do not say, and the answer determines whether a 2027 platform decision can include both.
- Does the new Eclipse SDV **Functional Safety Committee** (established 2026) have a uProtocol work item? If not, the certification statement in `SW-L05-013` has no owner.

## Sources
- Eclipse project proposal, "Eclipse uProtocol", **2023-03-09**, Steven Hartley — `https://projects.eclipse.org/proposals/eclipse-uprotocol` (GM backing, three-layer model, CloudEvents at L2, initial contribution incl. CTK, Apache-2.0, QNX as future work, original committer list): retrieved **2026-12-26**.
- Eclipse project register API — `https://projects.eclipse.org/api/projects/automotive.uprotocol` (state Incubating, empty `latest_release_name`, `releases: []`, Apache-2.0, SDV WG, 7 committers / 18 contributors, no security team, empty SLSA): retrieved **2026-12-26**.
- `uprotocol.org/explainer/` — "not another middleware implementation"; VSS/uService quote; "initially published by GM in the second half of 2023"; realtime-critical carve-out (footnote 6); SOME/IP IP-policy passage and the AUTOSAR Rust-bindings hope; "fastest-growing developer communities"; Blueprint and 2025 Q1 event claims; footer dated 2025: retrieved **2026-12-26**.
- `github.com/eclipse-uprotocol` — org repository listing via GitHub API (42 repos, `pushed_at`, `license.spdx_id`, stars, open issues, `up-core-api` ARCHIVED 2024-04-04): retrieved **2026-12-26**.
- `eclipse-uprotocol/up-spec` — repository tree (`basics/`, `up-l1/`, `up-l2/`, `up-l3/`, `up-core-api/uprotocol/{core,v1}`), `up-l1/README.adoc` (UTransport/UListener/LocalUriProvider, UML2, Apache-2.0 SPDX header), `up-l3/README.adoc` (RPC at-least-once, Publication/Notification at-most-once, DLT requirement), release/tag atom feeds (v1.6.0-alpha.7 2025-10-23 … alpha.5 2025-06-13): retrieved **2026-12-26**.
- Release/tag/commit atom feeds for `up-rust`, `up-cpp`, `up-java`, `up-kotlin`, `up-python`, `up-tck`, `up-simulator`, `up-streamer-rust`, `up-transport-zenoh-rust`, `up-transport-zenoh-cpp`, `up-transport-mqtt5-rust`, `up-transport-iceoryx2-rust`, `up-transport-vsomeip-rust`: retrieved **2026-12-26**.
- Eclipse SDV, "A year in review and a bold look ahead to 2026", **2025-12-18** (S-CORE 0.5 four core modules; ASPICE/ISO 26262/ISO 21434 audits; QNX + Qualcomm reference platform; VDA MoU June 2025; exida ASIL D assessment of Eclipse TSF; uProtocol listed only among hackathon projects): retrieved **2026-12-26**.
- Eclipse SDV, "**Eclipse SDV: 2026 Wrapped**", **2026-12-21** (major releases: S-CORE 1.0, Ankaios 1.0, Zenoh 1.9.0 Longwang, TSF 0.5.0, ThreadX 6.5.2, Kuksa 0.6.1; MoU extended to 32 companies; new projects SSAM and Hephaestus; Functional Safety Committee established; ambassadors incl. Peter LeVasseur; SHIFT2SDV middleware aligned with S-CORE; HAL4SDV targeting series production from 2030): retrieved **2026-12-26**.
- Eclipse account API — `https://api.eclipse.org/account/profile/<username>` for the seven committers and two original GM committers (job titles returned, employer field empty): retrieved **2026-12-26**.
- General Motors investor release, **2023-04-27**, "GM Ramps Up Effort to Bring Customers Seamless Software Experiences" (GM joining the Eclipse Foundation): retrieved **2026-12-26**.
- ETAS press, Bosch Connected World 2026 (Vehicle Software Platform Suite **enabled by Eclipse S-CORE** — no uProtocol production claim): retrieved **2026-12-26**.
- ZettaScale Technology, "Zenoh: Unifying Communication in Automotive" (Eclipse SDV deck, path dated 2025/12; slide 24 uProtocol transport repos, slide 25 uProtocol topology with MQTT5 cloud gateway, SOME/IP-over-UDP+SECoC and Zenoh Shared Memory legs, uStreamer doing SOME/IP→Zenoh mapping): retrieved **2026-12-26**.

## Machine-readable summary
```yaml
id: D18
record: SW-L05-013
artifact: "eclipse-uprotocol/up-spec (v1.6.0-alpha.7) + up-rust / up-cpp / up-java / up-kotlin / up-python SDKs + zenoh, mqtt5, someip, iceoryx2, android-binder transports"
owner: "Eclipse Foundation (automotive.uprotocol, state Incubating, SDV WG) — originated and backed by General Motors, 2023-03-09"
buildable: conditional
evidence_grade: A
cert_refs_found: []
licence_model: "Apache-2.0 (single licence, no EPL election); several functional repos carry no licence file at all"
adoption_grade: announced
lock_in: low
open_questions:
  - "up-spec has had no tag since v1.6.0-alpha.7 on 2025-10-23 despite commits on 2026-12-21 — is 1.6.0 final coming?"
  - "up-tck (conformance kit promised in the 2023 proposal) has never released; multi-vendor interop is untestable"
  - "no OEM or Tier-1 series-production ECU confirmed as of 2026-12-26; project absent from the WG's own 2026 Wrapped"
  - "relationship to Eclipse S-CORE IPC (1.0, 2026) is undefined — competitor, layer, or successor?"
  - "QNX/RTOS support remains 2023 'Future Work'; no artifact"
  - "'USTMA' referenced by census record SW-L12-029 could not be identified"
```
