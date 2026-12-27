# Eclipse OpenSOVD and the SOVD specification — Eclipse SDV WG / ASAM e.V.

**Layer** L05 / L12 · **Census records** SW-L05-025 (primary implementation), SW-L12-035 (project record), SW-L12-050 (ASAM SOVD standard row) · **As of** 2026-12-26 · **Confidence** B+ for the codebase and the standards timeline (primary repos, registrar, ASAM datasheet, ISO catalogue, Vector workshop deck); C for adoption (no programme evidence).

> Headline: pass 1's "stagnant / aspirational" reading is an artefact of looking at the wrong register. The **standard** was frozen at 1.0.0 from 2022-06-30 until ASAM SOVD **1.1.0** shipped (December 2025) and was then balloted into **ISO 17978-1/-2/-3:2026**, with **ISO/AWI 17978-4** opened 2026-08-18 and ASAM project **P_2025_05 SOVD 1.2.0** in definition. The **Eclipse implementation** had *zero* numbered releases until **opensovd-core v0.1.0 on 2026-11-30**, and six of its repositories were pushed within the last week (two on 2026-12-24). Verdict: **quietly shipping, pre-1.0, single-digit bus factor** — not dead, not yet niche-adopted, and not conformant-tested.

## 1. What it actually is

The census treats "OpenSOVD" as one artifact. It is three things that must be separated in any diligence:

1. **The specification.** ASAM SOVD — **"Service-Oriented Vehicle Diagnostics"** (ASAM datasheet, exact wording) — "defines an API for diagnosing and communicating with software-based vehicles … a uniform access to the diagnostic content of HPCs and their related applications, as well as of classic ECUs." It is "based on HTTP/REST, JSON and OAuth", self-describing, and explicitly *not* a UDS replacement: "Another aim was not to replace widely used technologies like the UDS protocol but to coexists with UDS while enhancing the functionality for diagnostic communication." Three deployment scenarios are named: proximity, remote, in-vehicle (ASAM datasheet, release date 2022-06-30, retrieved 2026-12-26). Since 2026 the same content is an **ISO** deliverable, ISO 17978.
2. **The Eclipse reference implementation.** `eclipse-opensovd`, a top-level Eclipse SDV Working Group project (registrar id `automotive.opensovd`, state **Incubating**, licence **Apache-2.0**, 11 committers, 6 contributors, **`latest_release_name` empty**, project leads Alexander Mohr, Florian Roks, Thilo Schmitt, Ulrich Renner; snapshot `esw.json`, retrieved 2026-12-26). The registrar description cites ISO 17978 and integration with Eclipse S-CORE.
3. **A component set, not a product.** The project's own design document (repo `opensovd-core`, `docs/design.md`, retrieved 2026-12-26) states the architecture is three parts: "(1) A framework agnostic library to aggregate faults and diagnostic data and integrate the diagnostic system into a target platform software stack such as S-CORE (2) A SOVD based diagnostic system (3) Components to interface the diagnostic system with the outside – e.g. Tester or UDS based ECUs", and warns "the components listed throughout this document require a detailed design in the future".

Concrete artifacts in the GitHub org (19 repositories, org snapshot via `gh api`, 2026-12-26):

| Repo | Language | Role | Last push |
|---|---|---|---|
| `opensovd-core` | Rust | SOVD gateway/server — the released artifact (v0.1.0) | 2026-12-24 |
| `classic-diagnostic-adapter` | Rust | Bridges classic ECUs (UDS over DoIP) into SOVD | 2026-12-24 |
| `fault-lib` | Rust | ISO 14229 fault lifecycle, DFM, KVS-backed storage | 2026-12-21 |
| `mdd-ui` | Rust (Tauri) + Vue | Desktop MDD authoring/diff tool, ships an MCP server | 2026-12-09 |
| `odx-converter` | Kotlin | ODX (.pdx/.odx) → MDD conversion | 2026-10-10 |
| `uds2sovd-proxy` | Rust | UDS↔SOVD proxy | 2026-06-24 |
| `cpp-bindings` | (no language reported) | C++ bindings for embedding | 2026-02-10 |
| `website` | — | opensovd project site | 2025-07-09 |

**What it is not:** it is not an app framework (that is Velocitas, D15), not a signal middleware (KUKSA/VSS), not an OTA update system (SOVD carries a software-update *use case*, the transport is out of scope), and not a safety product (§5). It is the **diagnostics and fault-management access plane** for zonal/HPC architectures, positioned as the diagnostics answer inside S-CORE.

## 2. Version and release reality

**Standard side (dated):**

- Kickoff ASAM SOVD 1.0.0 — **September 2019**; release — **July 2022** (datasheet "Release Date 30 Jun 2022"; Vector deck timeline shows "Jul 2022 Release of ASAM SOVD 1.0.0").
- **ASAM SOVD 1.1.0** — "With the ASAM SOVD 1.1.0 release asynchronous data access has been realized using trigger and cyclic data access methods" (ASAM text, retrieved 2026-12-26). Vector's "ASAM SOVD v1.2 Proposal Workshop" deck (cover date **2025-08-05**, footer **V0.8 | 2025-07-31**, marked "For Internal Use Only") places "**ASAM SOVD v1.1 release available**" at **December 2025**.
- ISO path, per the same deck: Mar 2025 DIS ballot started → Jun 2025 DIS voting/commenting end → **Oct 2025 ISO 17978-3 FDIS** → **Jan 2026 "Release of ISO17978-3"** → "Publication of ISO 17978-3" at Dec 2025–Jan 2026. The ISO catalogue now lists **ISO 17978-1:2026**, **ISO 17978-2:2026** (Part 2: Use cases definition) and **ISO 17978-3:2026** (Part 3: API; iso.org/standard/86587.html, publication shown as **2026-03** in the search result retrieved 2026-12-26), plus **ISO/AWI 17978-4** opened **2026-08-18**. The Jan-2026 vs 2026-03 gap is a forecast-vs-catalogue difference; treat "published in 2026" as the safe claim.
- **ASAM P_2025_05 SOVD 1.2.0** is an active project. Its "Topics proposed for development" document (asam.net dumpFile f=9550, retrieved 2026-12-26) lists SDV Diagnostics, Logging, Data Access, Bulk-Data, SOVD Functions, SOVD Scripts and Traditional Diagnostic Use Cases, and states the topics were to be introduced at the "**ASAM SOVD 1.2.0 – Content definition workshop on Oct 13 – 14, 2025**" with proposals due to bernd.wenzel@asam.net by 2025-10-10.

**Implementation side (dated):**

- Eclipse registrar: **no registered release at all** for `automotive.opensovd` (`latest_release_name` empty). Pass 1 correctly reported "no numbered SOVD release since 1.0.0 2022-06-30", but that 2022 item is the **ASAM specification**, not an Eclipse artifact — see §12.
- First numbered artifact of the implementation: **`opensovd-core` v0.1.0, tagged 2026-11-30** — i.e. the project is 4+ years old (SDV WG top-level) and its core is **one month old** at the time of writing.
- Distribution is **rolling containers**, not versioned SDKs: GitHub releases `latest` and `nightly` publishing `ghcr.io/eclipse-opensovd/opensovd-gateway`, observed 2026-12-10 and 2026-12-12.
- Activity is real and recent: 6 of 19 repos pushed in December 2026, 2 pushed on 2026-12-24 (day before the study snapshot). Stale tail: `uds2sovd-proxy` 2026-06-24, `cpp-bindings` 2026-02-10, `website` 2025-07-09.

**So: dead, niche, or quietly shipping?** Quietly shipping pre-1.0. The evidence pattern is a project that spent 2022–2025 writing design documents against a frozen spec, then converted spec→code in roughly Q4 2025–Q4 2026 once the ISO text landed. Nothing in the public record shows a production vehicle programme using it (§8).

## 3. Interfaces a developer touches

- **REST surface.** `opensovd-core` README describes itself as the "Open-source implementation of the ISO 17978-3:2026" and shows `GET /sovd/version-info` returning `"version": "1.1.0"` — i.e. the wire API targets the **SOVD 1.1.0 feature level**, above the 1.0.0 spec that ASAM published in 2022. Other resources named in the design document: `/sovd/v1/components`, `/components/{id}/faults`.
- **Discovery.** mDNS/DNS-SD per ISO 17978-3 §5.11 (and §5.11.4 in the sequence diagram): the server announces service type **`_sovd._tcp`**; the client then reads supported SOVD versions from `/version-info` (§7.4) "of the SOVD Gateway and of each server behind it, such as the Classic Diagnostic Adapter" (design.md lines 191–212, retrieved 2026-12-26).
- **Fault handling.** `fault-lib` implements the **ISO 14229 (UDS) fault lifecycle** with a Diagnostic Fault Memory model and a KVS (key-value store) persistence backend — this is the piece that plugs into a platform stack.
- **Classic-ECU bridge.** `classic-diagnostic-adapter` speaks UDS over DoIP to legacy ECUs and is "Configured via **MDD files (based on ODX)** describing ECU-specific UDS expectations"; `uds2sovd-proxy` is "Configured via **ODX files** to define what is exposed" (design.md lines 128–135).
- **MDD toolchain.** `odx-converter` (Kotlin) turns ASAM ODX `.pdx`/`.odx` into **MDD** ("Marvelous Diagnostic Description"), with reported size reductions 5.7 MB → 1.4 MB → 111 kB. `mdd-ui` is a Tauri/Vue desktop editor with a diff mode and an MCP server for agent access.
- **Embedded integration.** `cpp-bindings` for C++ consumers; core is Rust, so on an RTOS or AUTOSAR stack you consume it via bindings or as a side-car container.
- **MVP scope boundary (important for scoping work).** `docs/mvp.md` targets an end-to-end stack "by end of 2026" with **3 supported use cases** and **5 descoped**: DTC read/clear from DFM, fault reporting via the Fault API, diagnostic service trigger, component configuration read/write. The design document says the first release covers the ISO 17978-2 use cases "Discover SOVD server(s)" and "Read fault(s) from an entity".

## 4. Standards and conformance

**Conformant vs certified vs compatible — this project is none of the three, provably:**

- **Conformance claim is self-declared.** "Open-source implementation of the ISO 17978-3:2026" appears in the project's own README. There is **no published conformance test suite, test report, or ASAM/ISO statement** that OpenSOVD passes ISO 17978-3. ASAM has not listed OpenSOVD as a conformant implementation in the material retrieved (2026-12-26).
- **No TCK.** No OpenSOVD conformance/TCK artifact is registered or linked from the Eclipse project record. Contrast with the S-CORE case (D13), where the TCK is at least announced as "Coming soon".
- **Not certified.** Nothing in the record suggests any product certification; ISO 17978 is an interface standard, so "certified to ISO 17978" would be a marketing phrase, not a scheme.
- **Version-level mismatch to watch.** The implementation reports SOVD **1.1.0**, while the ISO text is the balloted 1.x content and ASAM is already defining **1.2.0** (P_2025_05) and **ISO/AWI 17978-4**. A buyer integrating now inherits a moving target: `odx-converter` itself warns the **MDD output format** "may change in incompatible ways, until the first release (1.0.0)".
- **The ODX coupling is real; the UDX coupling is not.** OpenSOVD consumes **ASAM MCD-2 D (ODX)**, whose latest release is **2.2.0 dated 2008-05-18** (ASAM datasheet, retrieved 2026-12-26) — a diagnostic data format frozen for 18 years, converted through a project-proprietary intermediate (MDD). **UDX (ISO 24014 / ASAM MCD-2 DX) does not appear anywhere in the OpenSOVD code**: a GitHub code search across the org returns `total_count: 1`, and the single hit is a hash string inside `mdd-ui/frontend/bun.lock`. Any census statement that OpenSOVD couples to UDX is unsupported (see §12).
- **The standard's own scope statement** (Vector deck slide 3, sourced to "ISO17978-3, Introduction"): "This document **defines an API** which standardizes the methods for diagnosing HPCs and legacy ECUs, the retrieval of the diagnostic capabilities, and the discovery of the SOVD methods in an extended vehicle. The SOVD API provides a **unified access** to classic ECUs and HPCs." Scope is an API, not behaviour, not a stack — implementers own the semantics.
- **Feature level of 1.1.0** (Vector deck slide 5): basic services (capability discovery + capability description, access to legal diagnostics, security, authentication, authorization, trigger-based access, cyclic data access); classic features (fault handling incl. environment data, read/write data, configuration, control of operations); HPC-related (software update, execution of scripts, bulk-data handling, enhanced locking, access to logging information, in-vehicle communication logging, start/stop/restart of entities). OpenSOVD's MVP covers a small subset of this list.

## 5. Certification and safety posture

- **No safety documentation exists in the project.** No safety manual, no ASIL claim, no SEooC statement, no FMEA/DFA, no tool-qualification material was found in the 19 repositories or the Eclipse project record (searched 2026-12-26).
- **No assessor or certificate reference found.** Searches of the OpenSOVD repositories and website for `exida`, `TÜV`, `TUV`, `certif`, `ASIL` returned no assessor engagement or report reference. `cert_refs_found: [none public]`. This is a genuine absence, not a gap in this dossier: unlike Eclipse S-CORE (which has an exida process-audit report, project 19/02-152_2025, report R087 — see D13 §5), OpenSOVD has no third-party safety footprint at all.
- **Why that matters despite Apache-2.0 simplicity.** SOVD's own domain — fault handling, DTCs, diagnostic monitors, control of operations, software-update entry points — is exactly where ISO 26262 monitoring and degraded-mode logic live, and ISO 17978-3's 1.1.0 feature list includes **security, authentication, authorization and "access to legal diagnostics"**. A pre-1.0 Rust gateway with no published threat model, no access-control evidence, and 4 of the relevant use cases descoped in the MVP cannot be presented as a safety- or security-relevant element today.
- **Relationship to S-CORE is architectural, not evidentiary.** The design document is explicitly written against the *S-CORE Diagnostic and Fault Management Feature Request*: "It defines the ISO 17978-2 use cases S-CORE needs and links to this document for the components that realize them." S-CORE's exida process audit (D13) covers the S-CORE platform; nothing in it certifies OpenSOVD. If a programme adopts S-CORE 1.0 *and* uses OpenSOVD for diagnostics, the OpenSOVD component enters the safety case as externally developed software with **zero** supplied evidence, and the AoU chain is broken at that node.
- **Indirect safety exposure via the vehicle network.** The Classic Diagnostic Adapter terminates UDS/DoIP on ECUs that may include safety-related actuators. Exposing that behind an HTTP/REST API with authorization "in the standard but not evidenced in the code" is an attack-surface statement a security assessor will ask about; no penetration-test or CVE-handling process is documented (Eclipse's general CVD policy applies by default, but no OpenSOVD-specific security process was found).

## 6. Hardware and OS reach

- **Vehicle-side compute.** Designed for HPC/zonal ECUs running Linux-class OSes; distribution is container images on `ghcr.io` (`opensovd-gateway`), so practically **Linux x86_64 / aarch64** as the primary targets. Rust core means a native binary is feasible on smaller systems, and `cpp-bindings` (last pushed 2026-02-10) is the embedding path.
- **Classic ECUs are reached, not hosted.** `classic-diagnostic-adapter` and `uds2sovd-proxy` sit on the HPC side and talk UDS over DoIP to legacy ECUs, so the OS of those ECUs is irrelevant — that is the commercial point of the product category ("unified access to classic ECUs and HPCs", ISO 17978-3 Introduction).
- **QNX / AUTOSAR / EB corbos:** not determinable from public material. No port, build recipe, or CI job for a non-Linux target was found. For context, ASAM's own 2022 text says "as for the implementation, discussions started with AUTOSAR" — an intention, not a shipping AUTOSAR binding.
- **Off-board scenarios.** The standard explicitly covers remote and proximity access, which implies gateway/back-office deployments; the Eclipse implementation's MVP is in-vehicle (discovery + fault read), so remote diagnostics is a spec capability, not a shipped one.

## 7. Licensing and commercial terms

| Item | Terms | Evidence |
|---|---|---|
| OpenSOVD code | **Apache-2.0**, free, public sources, 19 public repos | registrar `licenses`; design.md SPDX header |
| ASAM SOVD 1.0.0 document | **"Free of charge for members"** (non-member price gated behind ASAM member login) | ASAM datasheet, retrieved 2026-12-26 |
| ASAM SOVD 1.1.0 / "1.0.0, outlook V1.1.0" | ASAM member portal; no public copy located | ASAM datasheet document list |
| **ISO 17978-1/-2/-3:2026** | Paid ISO standards (purchase per part); ISO/AWI 17978-4 in enquiry | iso.org catalogue, retrieved 2026-12-26 |
| **ODX schema** | **Legal blocker.** `odx-converter` README: "Due to copyright, we can't provide the required odx-schema at the moment. You'll have to provide it yourself." | repo README, retrieved 2026-12-26 |
| MDD format | Project-proprietary intermediate format; output "may change in incompatible ways, until the first release (1.0.0)"; no published spec | `odx-converter` README |
| Trademark / TCK | No OpenSOVD trademark policy page or TCK found | Eclipse project record |

Practical consequence: **the software is free, the right to build against the standard is not.** A team needs (a) ISO 17978-3 to implement/verify the API, (b) ASAM MCD-2 D plus the ODX schema to produce diagnostic descriptions, and (c) an OEM-supplied `.pdx` to have anything to convert. The copyright note on the ODX schema is the single most under-appreciated cost line in this stack.

## 8. Adoption evidence

**Strong, dated signals:**

- **S-CORE dependency.** The design document is written against the S-CORE Diagnostics and Fault Management Feature Request and names the ISO 17978-2 use cases "S-CORE needs". This is the primary adoption channel: Eclipse S-CORE 1.0.0 (registered 2026-12-14, see D13) lists diagnostics as a platform feature, and OpenSOVD is the project's chosen SOVD realization.
- **Automotive-supplier engineering.** `opensovd-core` contributor list (GitHub, 2026-12-26) is led by **`lh-sag` with 85 contributions**, then `dependabot[bot]` 79, `IoanAndrasi` 4, **`LHThomasWitte` 3**, `lambinoo` 2, `kssim` 2, `akshaim` 2, **`alexmohr` 2** (an Eclipse project lead), plus 4 single-commit accounts and a bot. The `lh-`/`LH` prefix pattern indicates the automotive company **LH** (the successor to LG Electronics' vehicle-solutions business); employer attribution is inferred from handles only and is **not independently verified from public material**. Human contribution is concentrated in one to three people.
- **Standardization-side adoption.** Vector authored the "ASAM SOVD v1.2 Proposal Workshop" deck (2025-08-05, V0.8/2025-07-31, "For Internal Use Only") — evidence that tier-1 tool vendors are invested in the spec's next version; it is **not** evidence of Vector shipping OpenSOVD.
- **China market interest.** ASAM published a Chinese translation of SOVD 1.0.0 "to facilitate understanding of the standard and support its adoption within the Chinese automotive industry" (ASAM datasheet).
- **Press-only:** Berylls Strategy Advisors published an OpenSOVD whitepaper news item dated **2026-11-11** — consultancy/press material, **no engineering or programme evidence attached**; treat as market-interest signal only.

**Absent:** no named OEM programme, no production-vehicle claim, no supplier product announcement embedding OpenSOVD, no case study, no downloads/usage telemetry. **`adoption_grade: announced`** — announced through the S-CORE relationship, with no design-win or production evidence in public material.

## 9. Lock-in mechanics

- **Protocol lock-in: LOW.** ISO 17978-3 is a published, purchasable standard; the API is not proprietary to Eclipse, and the same spec can be implemented by competitors. This is the least lock-in-prone artifact family in the study.
- **Format lock-in: MEDIUM-HIGH and underestimated.** **MDD is an OpenSOVD-invented intermediate format with no published specification.** Diagnostic data converted from OEM `.pdx` into MDD is only usable by this toolchain (`odx-converter`, `classic-diagnostic-adapter`, `mdd-ui`), and the project reserves the right to break it before 1.0.0. Migration cost is not "recompile", it is "re-author the description pipeline".
- **Supply lock-in: MEDIUM.** One maintainer accounts for the majority of `opensovd-core` commits; the bus factor is effectively 1–3 (§8). A pre-1.0 project with a single-company core is a continuity risk regardless of licence.
- **Document lock-in: MEDIUM.** Full conformance work requires purchased ISO parts and ASAM membership documents; the ODX schema must come from the OEM or an ASAM licence.
- **Escape route: good.** Because the interface is standardised, replacing the gateway with another SOVD 1.1 implementation preserves the tester/back-office side. The escape route is *blocked by MDD*, not by the API.

## 10. Integration risk and known failure modes

1. **Pre-1.0 churn on the only released artifact.** `opensovd-core` v0.1.0 is 4 weeks old (2026-11-30) and has no compatibility promise; distribution is `latest`/`nightly` containers, which is a CI pattern, not a support pattern. Pinning to `latest` in a vehicle build is a reproducibility failure waiting to happen.
2. **Scope illusion.** "We use SOVD" ≠ the features a diagnostics team expects. MVP = discovery + read faults. Descoped in the first release: DTC read/clear from DFM, fault reporting via the Fault API, diagnostic service trigger, component configuration read/write. Anyone scoping against the ISO feature list will over-promise.
3. **No conformance suite.** Without a TCK, two "SOVD" implementations (this one and a vendor's) can both claim ISO 17978-3 and interoperate badly; the project's own version-info reports 1.1.0 while the ISO part is a 1.x snapshot. Budget for an interop test harness you must write yourself.
4. **Security/authz gap.** ISO 17978's basic services include security, authentication, authorization and "access to legal diagnostics"; the OpenSOVD MVP documents do not evidence an authorization model, and there is no published threat model. Exposing UDS-over-DoIP behind an unauthenticated REST gateway is a fieldable attack surface on production vehicles.
5. **ODX schema copyright blocker** (§7): the converter is unusable out-of-the-box; teams discover this in week one.
6. **Moving upstream standard.** SOVD 1.2.0 (P_2025_05) topics include SOVD Functions and Scripts enhancements, plus ISO/AWI 17978-4 (opened 2026-08-18). An integration started now will chase at least one API revision.
7. **Bus factor / single-employer core** (§8, §9): 85 of ~180 human+bot commits on `opensovd-core` from one handle; several satellite repos are already semi-dormant (`cpp-bindings` 2026-02-10, `website` 2025-07-09).
8. **Evidence vacuum for safety cases** (§5): if OpenSOVD is used inside an S-CORE-based ASIL-B programme, it enters as unassessed externally developed software with no AoU document, no safety manual, and no tool evidence — the certification burden lands entirely on the adopter.
9. **Governance register misread.** Because the Eclipse registrar shows *no* release, automated censuses (including pass 1) score this project as dormant while its repositories are among the most recently pushed in the SDV WG. Any tooling that reads only `latest_release_name` will keep producing this error.

## 11. Alternatives and the actual trade

| Alternative | What you get | What you give up | Diligence note |
|---|---|---|---|
| **OpenSOVD (Eclipse)** | Apache-2.0 Rust SOVD gateway + classic-ECU adapter + fault lib + MDD toolchain; ISO-aligned API; S-CORE alignment | 1.0 stability, conformance tests, safety/security evidence, broad maintainer base | Cheapest way to an ISO 17978-shaped API; highest schedule risk |
| **Vendor SOVD/diagnostic stacks** (Vector, ETAS, Softing-class tooling) | Support contracts, mature UDS/ODX handling, tester ecosystems | Licence cost, opaque internals, weaker open-source leverage | Vendor participation in ASAM SOVD 1.2 is evidenced (Vector deck); product-level SOVD claims need separate verification |
| **Raw UDS/DoIP (ISO 14229 / 13400) direct** | Full control, no new dependency, decades of field practice | No HPC-friendly self-describing API; no unified classic+HPC view; you rebuild SOVD | ASAM's own rationale: "UDS is a static approach … extending the UDS protocol for HPC diagnostic requirements would not be flexible enough" |
| **AUTOSAR diagnostic stack (Dcm/Dem)** | AUTOSAR-native, safety-literate, production-proven on ECUs | Heavy, licensing, not designed for HPC/REST/remote patterns | ASAM notes implementation "discussions started with AUTOSAR" — alignment is aspirational, not shipped |
| **COVESA VSS + Eclipse KUKSA databroker** | Signal access for vehicle data, mature in SDV WG | Not a diagnostics/fault-memory model; no DFM, no UDS bridge, no tester semantics | Complementary, not substitutive — signals ≠ diagnostics |
| **Eclipse uProtocol (COVESA)** | Transport-agnostic in-vehicle messaging | Does not define a diagnostics resource model | Different layer; combining is plausible |
| **In-house REST wrapper over the fault store** | Exactly your semantics, no dependency | You own conformance to a standard you may then be accused of diverging from | The realistic fallback if OpenSOVD stalls; cost is the ODX/MDD pipeline you must re-create |

**The actual trade:** OpenSOVD buys a credible, open starting point on the *interface* problem that ISO has now standardised, at the price of taking on a 0.1-grade implementation, a proprietary description format (MDD), and the entire conformance/security/safety evidence burden. For an S-CORE-based programme it is the lowest-friction path to the diagnostics feature; for a standalone diagnostics product, the bus factor and pre-1.0 churn argue for a vendor stack or an internal implementation behind the same ISO interface.

## 12. Open questions / census conflicts

**Census corrections (all evidence-backed):**

1. **SW-L12-035 expansion is wrong.** SOVD = **"Service-Oriented Vehicle Diagnostics"** (ASAM datasheet, verbatim). "Software Over Vehicle Distribution" must be corrected.
2. **SW-L05-025 date is wrong.** "ISO 17978:2023" does not exist; the parts are **ISO 17978-1:2026, -2:2026, -3:2026**, with **ISO/AWI 17978-4** in development since 2026-08-18.
3. **SW-L12-050 "latest release 1.0.0 (2022-06-30)" is stale.** ASAM SOVD **1.1.0** is available (Vector timeline: December 2025; ASAM text confirms 1.1.0 async trigger/cyclic data access), and **P_2025_05 SOVD 1.2.0** is an active project.
4. **Pass 1's stagnation verdict conflates two objects.** "No numbered SOVD release since 2022-06-30" describes the ASAM specification register; the Eclipse project has never had a registered release (`latest_release_name` empty) and its first code release is `opensovd-core` v0.1.0 on 2026-11-30. Neither fact supports "dead" given December 2026 push activity on 6 repos.
5. **"OpenODD 1.0.0 (2025-04-03)" is a different project** (Eclipse OpenODD, operational design domain) and must not be used as an OpenSOVD release datum.
6. **"ODX/UDX coupling" — half false.** ODX coupling is confirmed (odx-converter, MDD "based on ODX", adapter configured via ODX). **UDX is absent from the codebase** (single code-search hit, a lockfile hash).

**Open questions (not determinable from public material):**

- Which ISO 17978 part revision does `opensovd-core` v0.1.0 actually implement clause-by-clause? No conformance matrix is published.
- Is there an OEM programme consuming OpenSOVD (BMW/Mercedes/VW diagnostics pipelines)? Nothing public.
- Who employs the dominant `opensovd-core` contributors? Handles suggest LH; no public confirmation in the project record (the registrar lists committer names without employer).
- Will MDD be published as a specification, or contributed to ASAM/AUTOSAR? Only the 1.0.0 promise exists.
- Are there plans for a conformance test suite or an Eclipse TCK? No public statement found.
- What is the authorization/authentication design for the gateway (OAuth per ASAM's "HTTP/REST, JSON and OAuth" statement)? Not documented in the repositories reviewed.

## Sources

1. Eclipse project registrar, `automotive.opensovd` (state Incubating, Apache-2.0, 11 committers, 6 contributors, `latest_release_name` empty, leads Alexander Mohr / Florian Roks / Thilo Schmitt / Ulrich Renner) — `https://projects.eclipse.org/api/projects/automotive.opensovd`, retrieved 2026-12-26.
2. GitHub org `eclipse-opensovd` — repository list, languages, push dates, contributors: `https://api.github.com/orgs/eclipse-opensovd/repos`, `https://api.github.com/repos/eclipse-opensovd/opensovd-core/contributors` (via authenticated `gh api`, read-only), retrieved 2026-12-26.
3. `opensovd-core` README — "Open-source implementation of the ISO 17978-3:2026", `/sovd/version-info` → `"version": "1.1.0"`, v0.1.0 tag 2026-11-30, `latest`/`nightly` container releases 2026-12-10/12, `ghcr.io/eclipse-opensovd/opensovd-gateway` — `https://github.com/eclipse-opensovd/opensovd-core`, retrieved 2026-12-26.
4. `opensovd-core` `docs/design.md` — three-part architecture, S-CORE feature-request linkage, MDD/ODX configuration statements, mDNS `_sovd._tcp` (§5.11), `/version-info` (§7.4), faults (§7.8.2), ISO 17978-2 use cases in scope — `https://raw.githubusercontent.com/eclipse-opensovd/opensovd-core/main/docs/design.md`, retrieved 2026-12-26.
5. `opensovd-core` `docs/mvp.md` — end-to-end stack "by end of 2026", 3 supported use cases, 5 descoped items — same repo, retrieved 2026-12-26.
6. `odx-converter` README — ODX→MDD conversion, 5.7 MB→1.4 MB→111 kB, "early development … may change in incompatible ways, until the first release (1.0.0)", "Due to copyright, we can't provide the required odx-schema at the moment. You'll have to provide it yourself." — `https://github.com/eclipse-opensovd/odx-converter`, retrieved 2026-12-26.
7. `fault-lib` README — ISO 14229 fault lifecycle, DFM, KVS storage; `mdd-ui` README — Tauri/Vue, diff mode, MCP server — retrieved 2026-12-26.
8. ASAM e.V., "ASAM SOVD" standard datasheet — official expansion "Service-Oriented Vehicle Diagnostics", Release Date 30 Jun 2022, scope text, HTTP/REST+JSON+OAuth, UDS coexistence statement, three scenarios, AUTOSAR implementation note, document list incl. "ASAM SOVD 1.0.0 [CN]", "ASAM SOVD 1.0.0, outlook V1.1.0", "P_2025_05 SOVD 1.2.0", "(Free of charge for members)" — `https://www.asam.net/standards/detail/sovd/`, retrieved 2026-12-26.
9. ASAM, "P_2025_05_ASAM SOVD 1.2.0 — Topics proposed for development" (PDF) — SOVD 1.1.0 async trigger/cyclic data access; ISO17978-3 release defined SOVD scripts; content definition workshop 2025-10-13/14 — `https://www.asam.net/standards/detail/sovd/` — ASAM serves this PDF from its file store as document 9550, and the file-store path is not a stable citation; retrieved 2026-12-26.
10. Vector Informatik, "ASAM SOVD v1.2 Proposal Workshop", cover 2025-08-05, footer "V0.8 | 2025-07-31", marked "For Internal Use Only" — timeline Sep 2019 kickoff, Jul 2022 SOVD 1.0.0, Oct 2025 ISO 17978-3 FDIS, Jan 2026 release of ISO 17978-3, Dec 2025 "ASAM SOVD v1.1 release available", publication of ISO 17978-3; ISO 17978-3 Introduction scope quotation; SOVD 1.1.0 feature map — `https://www.asam.net/standards/detail/sovd/` — ASAM serves this deck from the same file store as document 9587; the file-store path is not a stable citation. Retrieved 2026-12-26.
11. ISO catalogue — ISO 17978-1:2026, ISO 17978-2:2026 (Part 2: Use cases definition), ISO 17978-3:2026 (`https://www.iso.org/standard/86587.html`), ISO/AWI 17978-4 (opened 2026-08-18) — retrieved 2026-12-26.
12. ASAM "MCD-2 D (ODX)" datasheet — ODX 2.2.0, release date 18 May 2008, `.odx`/`.pdx` formats — `https://www.asam.net/standards/detail/mcd-2-d/`, retrieved 2026-12-26.
13. GitHub code search across `org:eclipse-opensovd` for `UDX` — `total_count: 1`, hit is a hash in `mdd-ui/frontend/bun.lock` — retrieved 2026-12-26.
14. Berylls Strategy Advisors news item referencing an OpenSOVD whitepaper, 2026-11-11 — **press/consultancy material, labelled as such** — retrieved 2026-12-26.
15. Pass 1 layer records and consolidation: the SOVD/OpenODD correction items (SW-L05-025, SW-L12-050) are carried in `registers/corrections.json`; the stagnation finding, the OpenODD-date and SOVD-expansion mis-reads are resolved against primary sources in §2, §4 and §12 — read 2026-12-26.

## Machine-readable summary
```yaml
id: D14
record: SW-L05-025
artifact: Eclipse OpenSOVD (automotive.opensovd) + ASAM SOVD / ISO 17978
owner: Eclipse SDV Working Group / ASAM e.V. + ISO TC22/SC3
buildable: conditional
evidence_grade: B
cert_refs_found: [none public]
licence_model: Apache-2.0 code; ISO 17978 parts and ASAM/ODX documents paid or member-gated; ODX schema must be self-supplied
adoption_grade: announced
lock_in: medium
open_questions:
  - clause-level ISO 17978-3 conformance matrix for opensovd-core v0.1.0
  - named OEM or tier-1 programme using OpenSOVD in production
  - employer of dominant opensovd-core contributors (handles suggest LH, unverified)
  - whether MDD will be published as a specification or contributed to a standards body
  - existence of a conformance test suite or Eclipse TCK
  - authentication/authorization design for the SOVD gateway
```
