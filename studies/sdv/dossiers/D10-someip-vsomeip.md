# SOME/IP specification family + vsomeip reference stack — AUTOSAR Partnership (specs) / BMW AG via COVESA (code)

**Layer** L05 · **Census records** SW-L05-041 (primary, spec family), merged: SW-L05-007 (vsomeip), SW-L05-008 (CommonAPI C++) · **As of** 2026-12-26 · **Confidence** high on the vsomeip tree (source read directly) and on the rights artefacts; medium on the adoption statistics (press-only)

**Core questions this dossier answers:** the spec-vs-implementation rights split; vsomeip's actual copyright holder; which
serialisation/service-discovery behaviours are proprietary extension versus standard; and a sourced test of the
pass 1 claim that SOME/IP won service-oriented ECUs but lost AD to DDS and the cloud plane to gRPC/MQTT.

---

## 1. What it actually is

Two different artefacts are being sold as one story, and the study's value is in separating them:

**(a) The specification family — AUTOSAR Partnership.** `AUTOSAR_PRS_SOMEIPProtocol.pdf`
states on its title page: **Document ID 696**, "Part of AUTOSAR Standard: **Foundation**",
status *published*, 71 pages (read 2026-12-26). "Foundation" is the load-bearing word: the
SOME/IP wire protocol is not an Adaptive-Platform-only document — it is shared by Classic and
Adaptive, which is why the PDF lives under `…/standards/R22-11/FO/` and not under `/AP/` or
`/CP/`. Companions in the same family: `PRS_SOMEIPServiceDiscoveryProtocol` (Doc ID 802) and
`PRS_E2EProtocol` (Doc ID 849), both also FO.

**(b) The implementation — vsomeip, a BMW-authored C++ library hosted by COVESA.** The
project is a single shared library plus a control tool:

> "The vSomeIP stack implements the http://some-ip.com/ (Scalable service-Oriented MiddlewarE
> over IP (SOME/IP)) Protocol. The stack consists out of: a shared library for SOME/IP
> (`libvsomeip3.so`) which also contains the configuration, service discovery and E2E protection
> modules" — `README.md`, master tip, read 2026-12-26

Note what the README does **not** say. It points at `some-ip.com`, not at `autosar.org`, and it
never claims to be an `ara::com` implementation or an AUTOSAR Adaptive stack. A full-tree search
of the master tarball (commit `ac38f6836bc942a011ff8fa0205a15d2b269b5fe`, dated 2026-12-10)
returns **zero** occurrences of "AUTOSAR" in `README.md`, `documentation/vsomeipUserGuide.md`,
`documentation/vsomeipConfiguration.md` or `documentation/vsomeipProtocol.md`. The only AUTOSAR
citations anywhere in the tree are in the E2E network tests, and they cite old revisions:
`test/network_tests/e2e_tests/e2e_tests.md:13-14` "The E2E protection mechanisms follow the
AUTOSAR specification: [AUTOSAR E2E Protocol](…/R20-11/FO/AUTOSAR_PRS_E2EProtocol.pdf)" and
line 148 pointing at `R22-11/CP/AUTOSAR_SWS_CRCLibrary.pdf`.

**What it is not:** not a certified product, not an AUTOSAR-conformant `ara::com`, not a Classic
BSW module, and not a serialization framework. vsomeip moves and discovers messages; it does not
generate typed code from an interface description (that is CommonAPI/FCDL or an AP toolchain).

## 2. Version and release reality

**vsomeip (verified from `releases.atom` / `commits/master.atom` / the master tarball, 2026-12-26):**

| Release | Date |
|---|---|
| 3.6.3 | 2026-03-18 |
| 3.6.4 | 2026-03-31 |
| 3.7.0 | 2026-04-07 |
| 3.7.1 | 2026-04-09 |
| 3.7.2 | 2026-04-20 |
| 3.7.3 | 2026-05-12 |
| 3.7.4 | 2026-07-06 |
| 3.7.5 | 2026-08-14 |
| 3.7.6 | 2026-09-17 |
| **3.8.0 (latest release)** | **2026-11-03** |

`CHANGES` opens with a **v3.8.1 section that has no matching tag** — the master branch is
versioned ahead of the last published release (the 2026-12-10 commit is literally "Update version
to 3.8.1"). The unreleased list includes "Adjusted sanitizer compile options", "Turned the logger
configuration into a singleton", "Enabled the debug build preset". Release 3.8.0's own notes
include "Dropped the Wireshark vsomeip dissector plugin" — the in-tree dissector is gone; Wireshark
core dissection remains (`some-ip.com`, fetched 2026-12-26: "Since Wireshark 3.2 SOME/IP support is
public! … Wireshark supports SOME/IP, SOME/IP-SD, SOME/IP-TP, and configurable SOME/IP payload
dissection").

Repo counters at master (GitHub page, 2026-12-26): **1.5k stars, 81 watchers, 830 forks, 1,619
commits, 37 open issues, 23 open pull requests**, default branch `master`. This is a healthy,
actively-released project — roughly a release every three weeks through 2026.

**Spec side (the asymmetry that matters):** the newest publicly fetchable revision of
`PRS_SOMEIPProtocol` is **R22-11 (change-history date 2022-11-24)**. Copies for R23-11, R24-11,
R25-11 and R26-11 return **404** from the public `fileadmin/standards/…/FO/` path (probed
2026-12-26); they sit behind the AUTOSAR partner area. The published change history runs
1.0.0 (2016-11-30) → 1.1.0 (2017-03-31) → 1.2.0 → 1.3.0 → 1.5.0 (2018-10-31) → 1.5.1 (2019-03-29)
→ R19-11 (2019-11-28, uint64/sint64, E2E error codes, Data Accumulation,
`implementsLegacyStringSerialization`) → R20-11 (2020-11-30, variable-length array alignment at
8/16/32/64/128/256 bits) → R21-11 (2021-11-25, "SOME/IP Header shall be encoded in network byte
order") → R22-11 (2022-11-24, SOME/IP-TP segmentation clarification, removal of
`implementsSOMEIPStringHandling`, BOM serialisation fix `PRS_SOMEIP_00374`). So the **openly
readable wire spec is four AUTOSAR releases behind the current platform release (R26-11)** — and
vsomeip's own test documentation is pinned two further back, to R20-11/R22-11.

**CommonAPI C++** (the Franca/FCDL serialization layer that historically sat on top of vsomeip):
last tag `capicxx-core-runtime 3.2.4`, tag date **2024-10-08/09**, previous `3.2.3-r7` 2023-10-23
(`tags.atom`, read 2026-12-26). **26 months with no release.** Census SW-L05-008's dormancy finding
is confirmed independently.

## 3. Interfaces a developer touches

- **C++ API:** `vsomeip::application` (created via `vsomeip::app()`), `init/start/stop`,
  `offer_service`, `stop_offer_service`, `request_service`, `register_message_handler`,
  `register_service_handler`, `register_availability_handler`, `notify`, `request` (with
  `request_type::REQUEST / _ONE_WAY`), events and fields, `vsomeip::message` /
  `vsomeip::payload` built by hand from a `vsomeip::byte_t` buffer.
- **Configuration:** JSON documents (per-application, per-service, policies) plus environment
  variables `VSOMEIP_CONFIGURATION`, `VSOMEIP_APPLICATION_NAME`; unicast/multicast addresses,
  ports, service/major/minor version, TTL, protocol selection (UDP or TCP), E2E profile per event.
- **Tooling:** `tools/vsomeip_ctrl` (single `.cpp` control utility); Doxygen via
  `documentation/doxygen.in`; network test harness under `test/network_tests` and `zuul/`.
- **No code generator in-tree.** Payload layout is the developer's job (or CommonAPI FCDL, or an
  AUTOSAR AP toolchain). This is the practical reason "SOME/IP won" only where a deployment
  specification already fixes the serialization: hand-written buffers do not scale across a
  1,000-signal programme.
- **Debug surface:** Wireshark ≥ 3.2 core dissectors (SOME/IP, SOME/IP-SD, SOME/IP-TP); the
  project's own dissector plugin was removed in 3.8.0.

## 4. Standards and conformance

Separating the three words the market conflates:

- **Conformant (to the spec):** vsomeip implements the standard wire behaviours — SOME/IP header
  and serialization, SOME/IP-SD offer/find/subscribe with TTL, **SOME/IP-TP** segmentation
  (`implementation/endpoints/include/tp.hpp`: `VSOMEIP_TP_HEADER_SIZE 4`, `TP_FLAG = 0x20`),
  SOME/IP Reliable over TCP, and **AUTOSAR E2E profiles 01/04/05/07**
  (`implementation/e2e_protection/include/e2eprofile/`). Whether it satisfies every shall of
  R26-11 is **not determinable from public material** — the current normative text is behind the
  partner login and no conformance report exists.
- **Certified:** **nothing.** No conformance certificate scheme is published for SOME/IP
  implementations (census SW-L05-041 concurs), and the repo ships no test result, no certificate,
  no safety manual. AUTOSAR publishes test specifications (e.g. a SOME/IP-SD test spec) but
  publishes no results against open implementations.
- **Compatible (with AUTOSAR's own APIs):** **no.** vsomeip does not provide `ara::com`. Using it
  means your application codes against a BMW-designed C++ API, not the AUTOSAR one. The
  standards body's own code, CAPI, reaches the same protocol through its own `nsomeip` stack behind
  `ARA_ENABLE_COM_NSOMEIP` (see D09 §3-§4) — i.e. AUTOSAR ships its own SOME/IP implementation and
  does not adopt vsomeip.
- **Third-party conformance claim found:** Critical Software — which "joined the BMW Group in
  maintaining and advancing the project" (COVESA, 2025-03-11) — states in its SOME/IP whitepaper
  (Dec 2024) that its development effort includes "a compliance suite tailored to the requirements
  of AUTOSAR". **No suite name, version, result set or date is published.** Label: vendor claim,
  unverified.

## 5. Certification and safety posture

`cert_refs_found: none`. Nothing in the tree references ISO 26262, ISO 21434, ASIL, a safety
manual, a qualification kit or an assessment report. The E2E module implements *fault detection*
(CRC, alive counter, Data ID) per `PRS_E2EProtocol`, which is a safety-relevant building block but
not a safety argument.

The most useful public statement is an admission, and it comes from the maintenance side:

> "Although vsomeip is not used in safety-critical domains, its reliability is paramount in
> maintaining user satisfaction and vehicle performance." — Critical Software, *The SOME/IP
> Protocol*, Dec 2024 (hosted by COVESA, published 2025-03-11)

> "We address challenges such as multi-threading and concurrent data access … This contribution is
> often challenging, as the vastness of the use cases that vsomeip covers makes it impossible to
> thoroughly vet them all." — same document

Verification reality (from the tree): CI is `.github/workflows/c-cpp.yml` — ubuntu-22.04 with
Boost 1.83.0/gcc x86 running `ctest -R ^unit_` plus benchmark tests, and a windows-latest MSVC job;
`zuul/network-tests` runs dockerised network tests with a valgrind `memcheck.supp`. There is no
coverage gate, no MC/DC, no MISRA configuration, no toolchain qualification.

**Architectural SPOF:** every local client talks to a **routing manager** process (its client ID
must not be `0x6300`; `implementation/security/…` and the routing protocol in
`documentation/vsomeipProtocol.md`). On-SoC and cross-SoC traffic is mediated by that single
process. This is precisely the topology the DDS world markets itself against — Eclipse Cyclone DDS
states in its README (read 2026-12-26): "Today DDS is also popular in robotics and autonomous
vehicles because those really depend on high-throughput, low-latency control systems **without
introducing a single point of failure by having a message broker in the middle**."

**Encryption claim vs. code:** the same whitepaper lists "end-to-end encryption mechanisms" among
vsomeip's "key features". A case-insensitive search of `implementation/` and `interface/` at
master returns **zero** hits for `openssl`, `tls`, `aes`, `sha256`, `x509`, `certificate` or
`encrypt`. vsomeip's confidentiality story on the wire is **not implemented**; its security module
is a **policy manager over UNIX-domain sockets** (`is_audit()`, "…but will be allowed due to audit
mode is active!") with an optional external library (`libvsomeip-sec.so.1`). Treat "E2E" in
SOME/IP marketing as CRC-based protection, not encryption. This is a material correction to
secondary literature, not to the census.

## 6. Hardware and OS reach

Verified from the master tree (2026-12-26):

- **Linux (glibc)** — primary; CMake build, documented in README, CI-covered.
- **Android** — `Android.bp` at repo root; README requires Boost to be present in the AOSP tree.
- **Windows** — README gives Visual Studio 2022 / MSVC instructions; `windows-latest` CI job exists.
- **QNX** — `build_qnx/` (Makefile, `common.mk`, `nto`, `qnx.nto.toolchain.cmake`) is present, but
  there are **no build instructions in the README and no QNX CI job**. Port is plausible,
  support is undocumented.
- **macOS — not found.** Zero hits for `DARWIN`, `__APPLE__` or `macos` in `CMakeLists.txt` or
  `implementation/`. The census claim of macOS support is **unsupported by the master tree**.
- Dependencies: C++20 compiler (`set(CMAKE_CXX_STANDARD 20)`), Boost ≥ 1.75.0, gtest ≥ 1.11 for
  tests, doxygen/graphviz for docs. ARM and x86 both used in practice; no hard-coded architecture
  assumptions found in the build, but the CI only exercises x86.

## 7. Licensing and commercial terms — the rights split (core finding)

**The implementation is free; the specification is readable; the conformance claim is the paid
part.** Each of those three is a different instrument:

1. **vsomeip code — MPL-2.0, BMW AG copyright.** Verified in the repo itself, not in a press
   release:
   - `AUTHORS` contains exactly one entry: "Bayerische Motoren Werke Aktiengesellschaft (BMW AG)".
   - `README.md` header: "Copyright (C) 2014-2026 Bayerische Motoren Werke Aktiengesellschaft
     (BMW AG)" followed by the MPL-2.0 notice.
   - **886 files** in the master tree carry a "Copyright (C) …" header; **703** read verbatim
     "Copyright (C) 2014-2026 Bayerische Motoren Werke Aktiengesellschaft (BMW AG)" and **698 of
     the .cpp/.hpp files name BMW AG as holder**.
   - **Exactly one non-BMW copyright exists in the whole tree:**
     `test/common/include/common/external/process.hpp`, "// The MIT License (MIT) / Copyright (c)
     2015-2020 Ole Christian Eidheim" — a vendored single file inside the test harness.
   - Pass 1's correction of the Bosch attribution is therefore **confirmed twice over**: in the
     code, and independently by COVESA ("the BMW Group initially contributed the vSomeIP code",
     2025-03-11) and by Critical Software ("developed within the BMW Group", Dec 2024).
   - **There is no `NOTICE` file** in vsomeip — unlike CAPI, which uses a NOTICE to carry its
     third-party and contribution sections. Attribution lives only in per-file headers.
   - **Zero SPDX identifiers** in `implementation/` or `interface/` (licence is declared in
     README/GitHub metadata, not machine-readably per file — a supply-chain-tooling gap, not a
     rights gap).
   - `CONTRIBUTING.md` is a style guide (bug reports, clang-format, naming). There is **no CLA and
     no DCO**, so inbound contributions arrive under MPL-2.0's own §2.1 patent grant limited to
     each contributor's own contribution, with BMW's copyright headers unchanged. For a component
     this widely deployed, the absence of a contribution instrument is a real (if low-probability)
     provenance risk.
2. **The specification — AUTOSAR copyright, membership-gated exploitation.** Per D09 §7 (same
   instrument, not re-derived here): AUTOSAR documents are supplied under a terms-of-use/disclaimer
   regime where the free tier (**AP[Light]**) grants **information-only** access, and the entitlement
   to *exploit* the specifications commercially requires a paid partner class. The interesting
   detail for this dossier is **which documents the free tier covers**: the AP[Light] cross-reference
   annex Table 1 is dominated by exactly this protocol set — `PRS_SOMEIPProtocol` (696),
   `PRS_SOMEIPServiceDiscoveryProtocol` (802), `PRS_E2EProtocol` (849) and the other
   communication-protocol PRS documents. AUTOSAR gives away the wire format and charges for the
   platform, the code, and the conformance story.
3. **The gap in the middle.** Nothing in the public estate lets a non-member *prove* conformance:
   no certificate scheme, no public conformance test results, no evaluator tier (D09 §7 found none
   for CAPI either). A supplier that ships vsomeip into an OEM programme is shipping MPL-licensed
   code against a spec it may not even have the current revision of.

**Verdict on the framing.** "Open protocol, open implementation" survives — barely. The honest
version is: **the wire format is public and the reference code is genuinely free to use and modify
(file-level copyleft only), while the normative text you must satisfy, the tooling that generates
the payloads, and the conformance story that gets you onto an OEM's approved list are all
membership-and-vendor products.** Where CAPI's finding was "AUTOSAR closed the spec-to-code gap and
left the code-to-product gap licensed", SOME/IP is the mirror image: **the code-to-product gap is
open source, and the spec-to-current-version gap is paywalled.**

## 8. Adoption evidence — sourced test of the pass 1 claim

The claim has three parts. Each is tested separately.

**(a) "SOME/IP won service-oriented ECUs" — SUPPORTED INSIDE THE AUTOSAR PERIMETER, PRESS-ONLY
BEYOND IT.**
- Strongest public adoption statement: "vSomeIP and related projects have been broadly adopted by
  the BMW Group and other OEMs and **deployed in millions of cars worldwide**" (COVESA,
  2025-03-11; repeated almost verbatim in Critical Software's Dec 2024 whitepaper: "Deployed in
  millions of cars to date, it supports infotainment systems, managing data transport for audio
  control, navigation, entertainment, and driving metrics"). **No OEM is named beyond BMW, no
  vehicle line, SOP date or part number is given.** `single-source:` in substance — two documents,
  one ecosystem, no primary production evidence.
- Structural evidence that the protocol is still the default inside AUTOSAR: AUTOSAR's own CAPI
  code implements the stack itself (`nsomeip`, `ARA_ENABLE_COM_NSOMEIP`) and the free AP[Light]
  tier is built around these protocol documents (D09 §3, §7).
- Census SW-L05-041's "default in-vehicle service protocol across European OEM programs since
  ~2017" is consistent with the spec's 2016-11-30 v1.0.0 date but is itself an inference.

**(b) "…but lost AD to DDS" — SUPPORTED.**
- Eclipse Cyclone DDS README (read 2026-12-26): "Eclipse Cyclone DDS is a very performant and
  robust open-source implementation of the OMG DDS specification. **It is a tier-1 middleware for
  the Robot Operating System ROS 2**" and "**it is by far the most used and the default middleware
  choice in ROS 2**. It is used to transfer commands, sensor data and even video and point clouds
  between components." Autoware and the wider ROS 2 ADAS/robotics field therefore run DDS, not
  SOME/IP, by construction.
- AUTOSAR hedging against itself: pass 1 established that R25-11 opened Classic Platform to DDS,
  and D09 §4 verified that CAPI vendors **Fast-DDS 3.4.0** as an `ara::com` binding behind
  `ARA_ENABLE_COM_FASTDDS`. The standards body shipping a DDS path in its own reference code is the
  strongest available evidence that SOME/IP does not carry the high-throughput data plane.
- SOME/IP's residual role in the AD/robotics-adjacent world is as a **gateway transport**, not the
  substrate: Eclipse uProtocol lists "Eclipse Zenoh™, MQTT and SOME/IP" transports
  (uprotocol.org, read 2026-12-26); `eclipse-uprotocol/up-transport-vsomeip-cpp` is "a
  vsomeip-based uProtocol transport for C++ uEntities. IMPORTANT NOTE: This project is under active
  development"; the Rust crate `up-transport-vsomeip` (crates.io, 2026-08-12) implements "the
  SOME/IP transport as specified in **uProtocol v1.6.0-alpha.7** based on the COVESA vsomeip
  library". SOME/IP has been demoted to one pluggable transport behind an abstraction that is still
  alpha.

**(c) "…and lost the cloud plane to gRPC/MQTT" — SUPPORTED, AND THE EVIDENCE IS SELF-INCULPATORY.**
- Eclipse KUKSA databroker README (read 2026-12-26): "Kuksa Databroker is a **gRPC service** acting
  as a broker of vehicle data" (Apache-2.0, Rust) and — the decisive sentence — "**Data is usually
  exchanged with ECUs by means of a CAN bus or Ethernet based protocols like SOME/IP. Providers
  translate between the low level messages used by these protocols and the Databroker's high level
  gRPC API calls.**" SOME/IP is explicitly positioned as the legacy edge below the abstraction that
  applications actually use. KUKSA additionally exposes a subset of COVESA **VISS v2**
  (WebSocket/HTTP) — i.e. two non-SOME/IP northbound surfaces.
- Census SW-L05-044 corroborates the cloud-plane momentum with dates: gRPC v1.86.1 plus parallel
  v1.85.5/v1.84.5 all cut 2026-12-15, protobuf v37.1 on 2026-12-09 — a multi-branch LTS cadence
  that vsomeip's single-branch monthly point releases do not resemble.
- MQTT is the telematics/backhaul default in the same period; the census carries it under the cloud
  protocols rather than here, so no independent sourcing is claimed in this dossier.

**Refined verdict.** The claim survives, but the honest boundary is not "ECU vs AD vs cloud" — it is
**"inside the AUTOSAR-defined perimeter vs every perimeter AUTOSAR did not define."** SOME/IP is
still winning, and being extended, exactly where AUTOSAR sets the interface (CAPI's nsomeip, the
free spec tier, OEM deployment specs) and is losing everywhere a non-AUTOSAR ecosystem picks the
interface: ROS 2/AD (DDS), vehicle-data abstraction (KUKSA/gRPC, VISS/WebSocket), cross-domain
middleware (uProtocol/Zenoh/MQTT), and intra-SoC zero-copy (iceoryx / AUTOSAR's own `npc`,
Eclipse S-CORE — pass 1).

## 9. Lock-in mechanics

- **Rights lock-in: low.** MPL-2.0 permits commercial use, modification and relicensing of larger
  works; obligations are file-level (modified vsomeip files stay MPL and must be made available).
  There is no membership gate, no field-of-use clause and no "commercial exploitation requires a
  licence" term — the direct contrast with CAPI (D09 §7).
- **Interface lock-in: low-medium.** The wire format is standard and dissectable in Wireshark, so
  a replacement stack is always possible. But the routing-manager internal protocol and the nPDU
  mechanism (§10) are vsomeip-specific, so a mixed fleet of vsomeip and non-vsomeip clients on the
  same SoC is an integration project, not a swap.
- **Deployment lock-in: medium-high.** The real dependency is not code but **convention**: ARXML /
  Fibex deployment artefacts, OEM-allocated service and instance IDs, agreed E2E profiles, TTL and
  initial-repetition behaviour. Census SW-L05-041 says the same thing ("the practical lock-in is
  ARXML tooling and the OEM-specific deployment conventions"), and this dossier's §10 findings
  support it independently.
- **API lock-in: high if you skip AUTOSAR.** Coding against `vsomeip::application` rather than
  `ara::com` means a later move to a commercial AP stack is a rewrite of the communication layer,
  not a relink.

`lock_in: medium`.

## 10. Integration risk and known failure modes

**Standard behaviour (interoperable by design):** SOME/IP header and payload serialization (network
byte order mandated from R21-11), SOME/IP-SD offer/find/subscribe and event groups with TTL,
SOME/IP-TP segmentation, SOME/IP Reliable/TCP, E2E profiles 01/04/05/07, SD defaults
`VSOMEIP_SD_DEFAULT_MULTICAST "224.224.224.0"` and `VSOMEIP_SD_DEFAULT_PORT 30490`
(`implementation/service_discovery/include/defines.hpp:28-29`).

**vsomeip-proprietary extensions, as enumerated from the master tree:**
1. **The routing-manager internal protocol** (`documentation/vsomeipProtocol.md`): a full local
   message set from `VSOMEIP_ASSIGN_CLIENT (0x00)` through `VSOMEIP_CONFIG (0x31)`, including
   security-policy update messages `0x23`–`0x28`, and already-deprecated operations —
   `VSOMEIP_REGISTER_APPLICATION` "Deprecated since 3.7.1", `VSOMEIP_SUSPEND` "Deprecated since
   3.7.6". None of this is in any AUTOSAR document; it is a de-facto protocol that only other
   vsomeip builds speak.
2. **nPDU / "Zugverfahren"**: vsomeip's point-to-point notification path, explicitly documented as
   "**not transmitted through the service discovery**" — so both ends must be configured bilaterally
   and out of band. Silent interop failure mode for anyone assuming SD handles it.
3. **SD timing extensions with no AUTOSAR equivalent:** `ttl_factor_offers`,
   `ttl_factor_subscriptions`, `offer_debounce_time`, `find_debounce_time`,
   `find_initial_debounce_*`, `max_remote_subscribers` (default **3**), `offer_watchdog_time`
   (default **4000 ms**) and `stop_offer_watchdog_time` (default **2000 ms**, with documentation
   wording that "vsomeip aborts" if exceeded). Watchdog-driven aborts are a production-class
   behaviour that a vendor stack will not reproduce.
4. **A vsomeip-only security model:** UNIX-credential passing over UNIX domain sockets,
   `policy_manager_impl` with an **Audit Mode** ("…but will be allowed due to audit mode is active!"),
   an optional external security library (`libvsomeip-sec.so.1`), and a policy-extensions JSON
   (`vsomeip_policy_extensions.json`: `container_policy_extensions`, and a
   `security-update-whitelist` whose documentation entry is literally `<TBD>`). Reserved client ID
   `0x6300` for the routing manager.
5. **Config blocks with no spec counterpart:** Tracing, Debounce, Acceptances, Partitions, Internal
   Services.
6. **No transport security at all** (§5) — any confidentiality requirement pushes you to SecOC,
   IPsec or a vendor stack.

**Other risks:** Boost ≥ 1.75 and C++20 floors complicate older automotive toolchains (census
SW-L05-007 says the same); QNX support is build-file-only and undocumented; CI covers x86 Linux and
Windows only, so ARM/QNX/Android regressions are caught by users; 23 open PRs and 37 open issues at
master; the CommonAPI serialization layer that most vsomeip deployments historically needed is
dormant since 2024-10-09, so new programmes must either hand-roll payloads or buy an AP toolchain.

## 11. Alternatives and the actual trade

| Need | Choose | Why, with the evidence above |
|---|---|---|
| AUTOSAR-defined ECU↔ECU service boundary, OEM deployment spec exists | SOME/IP — vsomeip if unqualified, vendor stack if qualified | The protocol is the default in that perimeter; vsomeip is free and actively released (3.8.0, 2026-11-03) |
| `ara::com` APIs + conformance story for an AP programme | Commercial AP BSW (ETAS, EB, Vector MICROSAR) or AUTOSAR CAPI (D09) / NeuSAR (D11) | vsomeip buys you no `ara::` API and no certificate; CAPI buys code but not rights (D09 §7) |
| Sensor/perception data plane, ADAS/robotics peers | DDS (Fast DDS, Cyclone DDS) | "by far the most used and the default middleware choice in ROS 2"; brokerless; AUTOSAR itself opened Classic to DDS in R25-11 and binds Fast-DDS in CAPI |
| Vehicle-data abstraction / in-vehicle northbound API | Eclipse KUKSA (gRPC), VISS v2 | KUKSA explicitly treats SOME/IP as the ECU-side protocol hidden behind its gRPC API |
| Vehicle-to-cloud / telematics | MQTT (plus gRPC for tooling) | census SW-L05-044: gRPC/protobuf release cadence and CNCF backing |
| Cross-domain abstraction that must survive OEM middleware choices | Eclipse uProtocol | SOME/IP is one transport among Zenoh/MQTT; still alpha-pinned (v1.6.0-alpha.7) |
| Intra-SoC zero-copy | AUTOSAR `npc` (CAPI), Eclipse iceoryx / S-CORE | pass 1: S-CORE 1.0 on 2026-12-15, Apache-2.0, no stack certification |

**One-line trade:** take SOME/IP when the interface is AUTOSAR's problem and an OEM deployment
spec already fixes the payload; take DDS when the peer is a perception stack; take gRPC/MQTT when
the peer is off-vehicle — and in all three cases budget separately for the conformance argument,
because no open artefact in this family supplies it.

## 12. Open questions / census conflicts

**Open questions**
1. Which revision of `PRS_SOMEIPProtocol` does vsomeip 3.8.x actually track? The tree cites R20-11
   (E2E) and R22-11 (CRC) and nothing else; R23-11→R26-11 text is not publicly readable. A partner
   login or a diff against the current revision would settle it.
2. Is there any production vehicle line that ships vsomeip (as opposed to a vendor SOME/IP stack)?
   "Millions of cars" is uncorroborated; BMW service documentation or a teardown would be needed.
3. Who operates `some-ip.com`? Its `/imprint` returned 404 on 2026-12-26; the site brands the
   material "Open SOME/IP specification" while linking to AUTOSAR-copyrighted PDFs.
4. Does Critical Software's "compliance suite tailored to the requirements of AUTOSAR" produce any
   published result, and is it offered to third parties?
5. What is the contributor split between BMW and Critical Software today? GitHub's contributor
   graph is JS-rendered and the API was rate-limited during this pass; a `commits.atom` sweep across
   branches would quantify bus factor.
6. Is `up-transport-vsomeip`'s pin to uProtocol v1.6.0-alpha.7 (2026-08-12) still current, and does
   a uProtocol 1.0 release keep SOME/IP as a first-class transport?

**Conflicts with census records (no register edit made)**
1. **SW-L05-007, `bsp` field — "macOS" is unsupported.** Zero hits for `DARWIN`/`__APPLE__`/`macos`
   in `CMakeLists.txt` or `implementation/` at master (2026-12-26). QNX is present but only as
   undocumented `build_qnx/` scaffolding. Recommend: "Linux (glibc), Android (AOSP tree with
   in-tree Boost), Windows (MSVC 2022); QNX build scaffolding present but undocumented; macOS not
   evidenced."
2. **SW-L05-007, `standards` field — over-claims the AUTOSAR linkage.** The repo never cites
   `PRS_SOMEIPProtocol` or `PRS_SOMEIPServiceDiscoveryProtocol`; its README points at
   `some-ip.com`, and its only AUTOSAR citations are R20-11 `PRS_E2EProtocol` and R22-11 CP
   `SWS_CRCLibrary`. Recommend restating as "SOME/IP wire protocol per some-ip.com/AUTOSAR PRS
   (revision unverified); E2E per R20-11; CRC per R22-11 CP".
3. **SW-L05-007, `adoption` field — "interoperability baseline for ara::com deployments" is an
   inference, not a repo or vendor statement.** vsomeip contains no `ara::com` code or claim; CAPI
   ships its own `nsomeip` instead (D09 §3-§4). Recommend downgrading to `single-source:` /
   analyst inference.
4. **SW-L05-007, `ecosystem` field — "1,476 stars" is stale.** GitHub shows **1.5k stars, 830
   forks, 81 watchers, 1,619 commits, 37 open issues, 23 open PRs** on 2026-12-26. "Pushed
   2026-12-10" is confirmed (HEAD commit "Update version to 3.8.1").
5. **SW-L05-007, `version` field — incomplete.** 3.8.0 (2026-11-03) is the latest *release*, but
   `CHANGES` carries an unreleased v3.8.1 section; the 2026 cadence is 3.6.3 → 3.7.6 → 3.8.0, i.e.
   ten releases in nine months.
6. **SW-L05-041, `license` field — "free download from autosar.org after accepting the AUTOSAR
   licence terms" is only true of the older/public set.** R22-11 and earlier FO copies fetch
   successfully; R23-11, R24-11, R25-11 and R26-11 copies of the same PRS return 404 without a
   partner login (probed 2026-12-26). The AP[Light] free tier additionally grants **information-only**
   use (D09 §7), so "free download" must not be read as "free to exploit".
7. **SW-L05-041, `distribution` field — wrong path.** "PDFs on autosar.org/fileadmin/standards/
   <release>/AP or /CP" — the SOME/IP and E2E protocol specs are **FO** (Foundation) documents:
   `…/R22-11/FO/AUTOSAR_PRS_SOMEIPProtocol.pdf`. This also matters analytically: it is why the
   spec is shared by Classic and Adaptive.
8. **SW-L05-041, `version` field — now determinable.** The record explicitly declines to name
   revisions ("the exact current revision number per document was not individually re-checked").
   Supplied here: Doc ID 696, Foundation, published, last publicly readable revision R22-11
   (2022-11-24), full change history 1.0.0 (2016-11-30) → R22-11; Doc IDs 802 (SOME/IP-SD) and 849
   (E2E) in the same family.
9. **SW-L05-008 — corroborated, no conflict.** Tags feed confirms `capicxx-core-runtime 3.2.4`
   (2024-10-08/09) after 3.2.3-r7 (2023-10-23): 26 months dormant as of 2026-12-26.
10. **Secondary literature correction (not a census field):** Critical Software's whitepaper claim
    of "end-to-end encryption mechanisms" is contradicted by the tree (zero crypto/TLS references).
    Any study text inheriting that phrase should be amended.

## Sources

Primary (code, read directly from the master tarball `ac38f6836bc942a011ff8fa0205a15d2b269b5fe`,
2026-12-26):
- `https://github.com/COVESA/vsomeip` — `README.md`, `AUTHORS`, `LICENSE`, `CHANGES`,
  `CONTRIBUTING.md`, `CMakeLists.txt`, `Android.bp`, `build_qnx/`, `.github/workflows/c-cpp.yml`,
  `documentation/vsomeipProtocol.md`, `documentation/vsomeipConfiguration.md`,
  `documentation/vsomeipUserGuide.md`, `implementation/service_discovery/include/defines.hpp`,
  `implementation/endpoints/include/tp.hpp`, `implementation/e2e_protection/include/e2eprofile/`,
  `implementation/security/{include,src}/`, `test/network_tests/e2e_tests/e2e_tests.md`,
  `test/common/include/common/external/process.hpp`, `tools/vsomeip_ctrl/`.
- `https://github.com/COVESA/vsomeip/releases.atom`, `…/commits/master.atom` (release and commit
  dates).
- `https://github.com/COVESA/capicxx-core-runtime/tags.atom` (3.2.4, 2024-10-08/09).
- `https://www.autosar.org/fileadmin/standards/R22-11/FO/AUTOSAR_PRS_SOMEIPProtocol.pdf` (Doc ID
  696, Foundation, change history; title and pages 1-3 read 2026-12-26).
- `https://www.autosar.org/fileadmin/standards/R20-11/FO/AUTOSAR_PRS_E2EProtocol.pdf` (cited by
  vsomeip's own tests).
- R23-11 / R24-11 / R25-11 / R26-11 copies of the same PRS: HTTP 404 without partner login, probed
  2026-12-26 (access limitation, recorded as evidence).
- `https://github.com/AUTOSAR/capi` — `nsomeip`, `ARA_ENABLE_COM_NSOMEIP`, vendored Fast-DDS 3.4.0
  (full analysis in D09).
- `https://github.com/eclipse-cyclonedds/cyclonedds` `README.md` (EPL-2.0/EDL-1.0; ROS 2 tier-1
  default middleware), read 2026-12-26.
- `https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/README.md` (gRPC service;
  SOME/IP as ECU-side protocol; VISS v2 subset; Apache-2.0), read 2026-12-26.
- `http://some-ip.com/` — "Open SOME/IP specification", Wireshark ≥ 3.2 dissection of SOME/IP,
  SOME/IP-SD, SOME/IP-TP; `/imprint` 404 (2026-12-26).

Secondary (labelled):
- COVESA, "COVESA's Hidden Gem: The vSomeIP Project", 2025-03-11 — BMW origin, GENIVI/COVESA
  hosting since pre-2021, Critical Software co-maintenance, "millions of cars" claim.
- Critical Software, *The SOME/IP Protocol — Optimising Advanced Automotive Electronic Systems*,
  Dec 2024 (PDF distributed via covesa.global, fetched 2026-12-26) — "developed within the BMW
  Group", "not used in safety-critical domains", "compliance suite tailored to the requirements of
  AUTOSAR", "impossible to thoroughly vet them all", CMMI L5.
- `https://github.com/eclipse-uprotocol/up-transport-vsomeip-cpp`; `https://crates.io/crates/up-transport-vsomeip`
  (2026-08-12, pinned to uProtocol v1.6.0-alpha.7); `https://uprotocol.org/`.
- Census records SW-L05-041, SW-L05-007, SW-L05-008, SW-L05-044 (`../registers/software.csv`, as of
  2026-12-26).

Cross-references: **D09** (CAPI rights instrument, AP[Light] table, nsomeip/Fast-DDS toggles, the
"code-to-product gap" line), **D11** (NeuSAR implements an AP stack whose COM layer is the paid
alternative to vsomeip), **D12** (DDS-adjacent Apex.Ida connectors; the safety-certainty contrast),
the pass 1 register records on Eclipse S-CORE and uProtocol.

## Machine-readable summary
```yaml
id: D10
record: SW-L05-041
merged_records: [SW-L05-007, SW-L05-008]
artifact: "AUTOSAR SOME/IP specification family (PRS_SOMEIPProtocol Doc ID 696, PRS_SOMEIPServiceDiscoveryProtocol 802, PRS_E2EProtocol 849 - all Foundation) + vsomeip reference stack (COVESA, BMW AG copyright)"
owner: "AUTOSAR Partnership (specifications) / Bayerische Motoren Werke Aktiengesellschaft (BMW AG) as copyright holder of vsomeip, hosted by COVESA, co-maintained with Critical Software"
latest_version: "vsomeip 3.8.0 (2026-11-03); master at unreleased 3.8.1 (2026-12-10); spec last public revision R22-11 (2022-11-24)"
buildable: yes
buildable_note: "Linux/Windows/Android documented and CI-covered; QNX scaffolding present but undocumented; macOS not evidenced"
evidence_grade: A
evidence_note: "Source tree, feeds, AUTOSAR PDF and both rights instruments read directly; adoption numbers remain press-only"
cert_refs_found: []
certification_note: "No conformance certificate scheme exists for SOME/IP implementations; no ISO 26262/21434 artefacts in the repo; maintainer-side whitepaper states vsomeip is not used in safety-critical domains; no crypto/TLS code present despite secondary claims of end-to-end encryption"
licence_model: |
  Split across three instruments:
  - vsomeip code: MPL-2.0, file-level copyleft, BMW AG copyright in 886 files, one vendored MIT
    test file, no NOTICE file, no SPDX headers, no CLA/DCO. Commercial use permitted; no
    membership gate.
  - AUTOSAR specifications: AUTOSAR copyright; AP[Light] free tier covers the SOME/IP-family PRS
    documents (696/802/849) for information only; commercial exploitation requires a paid partner
    class (see D09 s7 fee matrix); current revisions R23-11..R26-11 are behind the partner login.
  - Conformance: no public certificate scheme; vendor compliance suites are unverified claims.
adoption_grade: in-production
adoption_note: "in-production for the protocol inside AUTOSAR programmes and BMW vehicles (press-only 'millions of cars', no named line); in-production for vsomeip as the default open SOME/IP stack; the ara::com layer it does not provide remains vendor-supplied"
lock_in: medium
lock_in_note: "Rights lock-in low (MPL); interface lock-in low-medium (standard wire format, proprietary routing-manager protocol and nPDU); deployment-convention lock-in medium-high (ARXML/Fibex, OEM service-ID and E2E-profile allocation); API lock-in high if ara::com is skipped"
key_findings:
  - "Copyright holder verified as BMW AG from the repo itself (AUTHORS, README, 698 BMW-named .cpp/.hpp files); Bosch attribution is wrong; no NOTICE file exists"
  - "vsomeip never claims ara::com or AUTOSAR conformance; its only AUTOSAR citations are R20-11 E2E and R22-11 CP CRC - the tested baseline is 4-6 AUTOSAR releases behind R26-11"
  - "macOS support and the end-to-end-encryption claim are both unsupported by the tree (zero Darwin references, zero crypto references)"
  - "Proprietary-extension surface: routing-manager internal protocol, nPDU/Zugverfahren, TTL factors, debounce and offer watchdogs, max_remote_subscribers=3, UNIX-credential policy manager with audit mode, tracing/debounce/acceptances/partitions"
  - "Pass 1 adoption claim survives with a sharper boundary: SOME/IP wins every AUTOSAR-defined interface and loses every interface AUTOSAR did not define (ROS2/AD -> DDS, vehicle data -> KUKSA gRPC, cloud -> gRPC/MQTT, cross-domain -> uProtocol alpha)"
census_conflicts:
  - "SW-L05-007 bsp: macOS unsupported; QNX undocumented"
  - "SW-L05-007 standards: repo cites only R20-11 E2E and R22-11 CRC, never PRS_SOMEIPProtocol/SD"
  - "SW-L05-007 adoption: 'interoperability baseline for ara::com deployments' is inference, not evidence"
  - "SW-L05-007 ecosystem: stars 1,476 -> 1.5k; add 830 forks, 1,619 commits, 37 issues, 23 PRs"
  - "SW-L05-007 version: unreleased 3.8.1 section in CHANGES at master"
  - "SW-L05-041 license: 'free download' true only for public R22-11-and-earlier FO copies; R23-11..R26-11 404 without partner login; AP[Light] is information-only"
  - "SW-L05-041 distribution: path is /FO/, not /AP/ or /CP/"
  - "SW-L05-041 version: revisions now supplied (Doc IDs 696/802/849; last public 696 revision R22-11, 2022-11-24)"
open_questions:
  - "Which PRS_SOMEIPProtocol revision does vsomeip 3.8.x track (R23-11..R26-11 text not public)?"
  - "Any named production vehicle line shipping vsomeip (vs a vendor SOME/IP stack)?"
  - "Who operates some-ip.com and under what rights does it republish AUTOSAR material?"
  - "Is Critical Software's AUTOSAR compliance suite published or offered to third parties?"
  - "Current BMW vs Critical Software contributor split / bus factor (GitHub contributor graph not machine-readable here)"
  - "Does uProtocol 1.0 keep SOME/IP as a first-class transport beyond v1.6.0-alpha.7?"
sources_n: 14
as_of: 2026-12-26
confidence: high
```
