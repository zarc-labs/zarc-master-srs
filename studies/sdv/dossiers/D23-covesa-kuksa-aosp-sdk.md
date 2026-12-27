# COVESA AOSP SDK + Eclipse Kuksa databroker — the "open" middle tier under the cockpit surface

**Layer** L05 (vehicle API / app framework) + L12 (data plane OSS) · **Census records** SW-L05-043 (primary),
SW-L12-028 (Kuksa) · **As of** 2026-12-26 · **Confidence** high for §1–§4, §7, §10 and §12 (both repositories,
the GitHub release/tag/organisation APIs, the Eclipse project registry and the COVESA governance pages read
directly on 2026-12-26); medium for §8 (adoption is alliance- and vendor-side self-description, no dated
production program found).

**Headline for the orchestrator:** these are *two unrelated artifacts in two different foundations* that the
census bundles into one "open vehicle-data middle tier" row. Kuksa is real, active, Apache-2.0 and shippable
today (v0.7.2, 2026-11-17). The COVESA AOSP SDK is a ~1,000-line reference pattern, unversioned, last touched
2025-03-03, maintained by two consultancies, with **no OEM-implemented vehicle-data interface in the tree at
all** — the census's "mileage/vehicle data outside CarPropertyManager" is a stated *goal*, not code. Neither is
Linux-Foundation anything; COVESA is its own not-for-profit (verified, see §12).

---

## 1. What it actually is

**(a) COVESA AOSP SDK** (`github.com/COVESA/covesa-aosp-sdk`, default branch `main`, repo size **184 kB**,
created 2024-05-24) — an Android library set, not a runtime, not a service, not a spec. Verbatim objective:
*"The main goal of this SDK is to provide a set of libraries which allow third-party applications to access
some automotive features in a way that is agnostic of manufacturer and model"*, with the examples being
*"Car features such as control over interior ambient lights or car data such as mileage which are not exposed
by OEMs via CarPropertyManager"* and *"Common APIs for functions which are not supported by AOSP, such as the
push notification API"* ([README](https://github.com/COVESA/covesa-aosp-sdk)). What a developer installs is
**two `.aar` files you build yourself and copy into your project** — there is no Maven coordinate; the README's
integration snippet is `implementation(files("../libs/aidl-debug.aar"))` /
`implementation(files("../libs/client-debug.aar"))`.

The architecture is a three-party contract, stated as *"Client app"*, *"Server app: the service that each
manufacturer needs to implement on their cars"*, *"AIDL: it's the interface used for remote communication
between the client and server apps"*. This is the structurally important fact for the AAOS-vs-Linux thesis:
**the COVESA SDK does not add a system service and does not touch VHAL.** It defines an ordinary bound-service
AIDL between two *apps*, so the OEM has to ship a server APK to make the "standard" mean anything. On the
alliance's own framing, the group exists to *"enable a 'White Label App Store' for Android by identifying and
closing gaps between AAOS with/without GAS"*
([COVESA expert-group page](https://covesa.global/automotive-aosp-app-framework-standardization-expert-group/),
page `dateModified` 2025-12-22).

**(b) Eclipse Kuksa databroker** (`github.com/eclipse-kuksa/kuksa-databroker`, Rust, created 2023-06-23,
description *"A modern in-vehicle VSS (Vehicle Signal Specification) server written in RUST"*) — the actual
runnable component: a signal-tree server that reads VSS (or a derived) tree, accepts gRPC and WebSocket
clients, fans values out from providers (CAN/SOME-IP/CSV/mock), and enforces JWT-scoped read/write/actuate
authorization. *"Kuksa Databroker is a resource efficient implementation of the VSS signal tree"*, *"Lightweight
(<4 MB statically compiled)"* ([README](https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/README.md)).
It is an Eclipse Foundation project in the **Eclipse SDV working group**, i.e. governed by Eclipse IP process,
not by COVESA — the connection to COVESA is the *data model* (VSS), not the project.

**(c) The original `kuksa.val`** is a third, separate thing and it is dead: `github.com/eclipse/kuksa.val` now
redirects to **`eclipse-archived/kuksa.val`** — `"archived": true`, language **C++**, created 2020-01-22, last
push **2024-11-05**, Apache-2.0, 98 stars / 48 forks
([api.github.com/repos/eclipse/kuksa.val](https://api.github.com/repos/eclipse/kuksa.val)). Release 0.4.4
(2024-04-10) says so in its own body: *"This is the first release of KUKSA Databroker from the new repository.
Previous releases can be found in the kuksa.val repository."* Anyone citing "Kuksa" must therefore say which
lineage: the archived C++/Go-era `eclipse/kuksa.val`, or the Rust `kuksa-databroker` that replaced it.

**(d) What the record is really about commercially.** The pair is the open-source answer to two questions that
Google otherwise decides unilaterally: *who may read vehicle data from a third-party Android app* (VHAL →
`CarPropertyManager` → nothing else, unless an OEM ships a COVESA-style server app) and *whether vehicle data
leaves the E/E architecture through a vendor-neutral broker or through Google's cloud plane*. The expert group
says the gap explicitly: *"By adopting common standards for the vehicle Android Open Source Project and
reducing the gaps between automotive systems not using Google Automotive Services (GAS) and those using GAS,
the COVESA AOSP App Framework Standardization group counteracts fragmentation."*

## 2. Version and release reality

**AOSP SDK — no releases, ever.** The GitHub tags endpoint returns an empty array
([/tags](https://api.github.com/repos/COVESA/covesa-aosp-sdk/tags) → `[]`); repo metadata gives
`pushed_at: 2025-03-03T14:55:31Z` against `updated_at: 2026-12-10` (stars/watch activity, not code) — i.e.
**≈22 months without a commit** as of 2026-12-26. The README does not hide the versioning state: *"The
versioning strategy and stability promises are yet to be established."* The only version signal in the code is
`const int API_VERSION = 1` in `ICovesaCatalogRemoteService.aidl`. Toolchain pins date the tree as well:
AGP 8.3.0, Kotlin 1.9.22, Compose BOM 2024.02.02, `compileSdk = 34`, `buildToolsVersion = "34.0.0"`, JDK 17
([libs.versions.toml](https://raw.githubusercontent.com/COVESA/covesa-aosp-sdk/main/gradle/libs.versions.toml),
[AndroidPlugin.kt](https://raw.githubusercontent.com/COVESA/covesa-aosp-sdk/main/gradle-plugins/src/main/kotlin/global/covesa/gradle/AndroidPlugin.kt))
— a 2024-vintage build, roughly two AAOS releases behind the 26Q4/API 37.2 baseline D21 documents.

**Kuksa — a real, if slow, train.** All dates from
[api.github.com/repos/eclipse-kuksa/kuksa-databroker/releases](https://api.github.com/repos/eclipse-kuksa/kuksa-databroker/releases):

| tag | published (UTC) | substantive content, from the release body |
|---|---|---|
| 0.7.2 | 2026-11-17 17:41 UTC | *"mainly fixes errors in JWT scope handling"* — scope regexp *"did not accept numerals from 2-9"*; actuation scope wrongly allowed provider registration; adds `provide:data` / `provide:actuation` sub-actions |
| 0.7.1 | 2026-08-26 | maintenance; *"Updated opentelemetry to 0.32 due to security issues in earlier versions"*; hardening against badly-behaved providers (external reporter credited) |
| 0.7.0 | 2026-07-03 | *"This release removes support for the deprecated sdv.v1 API"*; VISS stream-deserialiser fix; *"Support for Elliptic Curve JWT tokens (and example tokens now switched to ES256)"*; "Adding VSS 6.0 version" (PR #201) |
| 0.6.1 | 2026-04-01 | **security release** — *"A client holding only a read JWT scope could register itself as a signal provider through the kuksa.val.v2 OpenProviderStream API … cause other clients to receive attacker-controlled values for signals they read"* (reporter credited by name) |
| 0.6.0 | 2025-09-24 | Kuksa Rust SDK; *"Tests for COVESA VISS v2 server"*; "Add VSS 5.1" (PR #172) |
| 0.5.0 | 2024-11-26 | *"New API kuksa.val.v2"*; unix sockets; ghcr.io images |
| 0.4.6 / 0.4.5 | 2024-06-20 / 2024-06-07 | perf work on `kuksa.val.v1.Get` (≈8× via `glob-match`); 0.4.5 *"sdv.databroker.v1 API is disabled by default"*; quay.io mirroring *"e.g. China mainland users"* |
| 0.4.4 | 2024-04-10 | first release from `kuksa-databroker`; migration off `kuksa.val` |

Cadence: 9 releases in 32 months (~3.4/yr), i.e. **quarterly at best, and never LTS** — there is no branch
policy, no support-window statement, and the deprecation cycle burned real API surface twice (`sdv.databroker.v1`
disabled-by-default in 0.4.5, deleted in 0.7.0; `kuksa.val.v1` still marked *"Deprecated!"* in
[doc/protocol.md](https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/doc/protocol.md)). Against
a 4–6 year vehicle program that gap is the whole problem: an OEM pins 0.6.x, then must absorb a breaking API
removal plus a JWT-scope semantics change to get to 0.7.x.

**The registrar lag the brief asked about is real and it is the census's source problem.** The Eclipse project
page lists *"Latest Releases From 2026-04-09 to 2019-02-12"*, top row **0.6.1 / 2026-04-09**, next **0.5.0 /
2024-12-20** (with a public release-review link), then 0.4.1 / 2023-10-31
([projects.eclipse.org/projects/automotive.kuksa](https://projects.eclipse.org/projects/automotive.kuksa)).
So the registry is **three releases / ~7.5 months behind the artifact repo** (0.6.1 was *published* to GitHub on
2026-04-01; the registry records 2026-04-09 and nothing since), because only some releases get a registration.
SW-L12-028's "latest release 0.6.1" is not wrong about the registry; it is wrong about the software, and its
sole source was that registry page.

**Project state:** the same page says `State Incubating`, affiliated with the *Eclipse Software Defined Vehicle*
and *Internet of Things (IoT)* working groups. Six years of Eclipse incubation for the data broker is itself a
market signal (§8, §10).

## 3. Interfaces a developer touches

**AOSP SDK — the entire vehicle-API surface is five AIDL files** (complete inventory of `main`, checked via the
git tree; `truncated: false`):

```
api/aidl/.../global/covesa/sdk/api/ICovesaCatalogRemoteService.aidl   (519 B)
api/aidl/.../global/covesa/sdk/api/lights/ICovesaLightsRemoteService.aidl
api/aidl/.../global/covesa/sdk/api/lights/ILightsStateListener.aidl
api/aidl/.../global/covesa/sdk/api/lights/LightColor.aidl            (parcelable only)
api/aidl/.../global/covesa/sdk/api/lights/LightState.aidl
```

verbatim, the catalog service is discovery only:

```aidl
package global.covesa.sdk.api;
interface ICovesaCatalogRemoteService {
    const int API_VERSION = 1;
    const String CATALOG_SERVICE_ACTION = "global.covesa.sdk.server.CovesaCatalogService.BIND";
    const String LIGHT_SERVICE_ACTION  = "global.covesa.sdk.server.CovesaLightService.BIND";
    int getApiVersion();
    List<String> getInstalledServices();
}
```

Note the design consequence: services are found by **hardcoded intent action strings** that the OEM
must reproduce exactly, not by a system-service or VHAL property registry.

Client-side Kotlin lives in `api/client` (`CovesaServiceClient.kt`, `LightsServiceClient.kt`,
`ServiceIntentBuilder.kt`, `ServicesCatalogClient.kt`), plus the push layer (`push/PushManager.kt` 10,583 B,
`PushService.kt`, `PushReceiver.kt`, `internal/InternalPushServiceClient.kt`,
`push/data/{PushEndpoint, PublicKeySet, PushMessage, FailedReason}.kt`) and reference apps under
`samples/server` (`CovesaCatalogService.kt`, `CovesaLightService.kt`).

**The push "standardized API" is a wrapper around UnifiedPush, not a vehicle interface.** README: *"Push
notifications is the first standardized API within this group"* and — decisively — *"There is no AIDL layer for
push notifications. Instead of an AIDL-based system service, OEMs implement their own distributor which is
reacting to a specific broadcast."* The dependency list confirms it is the community connector library:
`org.unifiedpush.android:connector:3.0.5`, `com.google.crypto.tink:apps-webpush:1.11.0`,
`com.android.volley:volley:1.2.1`. Testing is described as *"we are using Sunup … Mozilla push services are set
by default"* — i.e. the demonstrated end-to-end path uses **Mozilla's consumer push endpoints**, not an OEM
backend. The alliance page is equally plain: the UnifiedPush workstream *"delivered an open source push
notification service specification and implementation that may be run by OEMs, Tier 1, etc … done by updating
the Unified Push specification and implementation."* Minimum platform is `minSdk = 29` (Android 10).

**Kuksa — three gRPC namespaces and one WebSocket protocol**, per
[doc/protocol.md](https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/doc/protocol.md):

- `kuksa.val.v2` — default, *"the only protocol which may be further developed"*; Current-Value get/set/subscribe,
  Actuation set/subscribe. Target-Value channel not supported in v2.
- `kuksa.val.v1` — *"Deprecated!"*, still enabled by default (`kuksa.val.v1.VAL`), has Target Value get/set/subscribe.
- `sdv.databroker.v1` — legacy, **removed in 0.7.0**.
- **VISS v2 over WebSocket** — opt-in: built only with the `viss` feature flag, started with `--enable-viss`,
  default `127.0.0.1:8090`, reachable as `kuksa-client ws://127.0.0.1:8090`. Read-only for current values plus
  target-value writes; *"TLS is currently not supported."*
- Python (`kuksa-python-sdk`, PyPI), Rust (`kuksa-rust-sdk`), Java/Kotlin (`kuksa-java-sdk`,
  `kuksa-android-sdk`), CLI (`databroker-cli` — with the documented gap *"databroker-cli still does not support
  `kuksa.val.v2`"*), VSS `.vspec`/JSON input, JWT (ES256 since 0.7.0) with scopes `read`/`write`/`provide:data`/
  `provide:actuation`, provider registration via `OpenProviderStream`, plus feeder/provider repos.

## 4. Standards and conformance

- **Kuksa ↔ VSS:** version support is documented *in release notes*, not by a conformance certificate:
  VSS 5.1 added in 0.6.0, **VSS 6.0 added in 0.7.0**; VSS 6.1 (released 2026-09-17, see D22) is not claimed in
  any release body read here. That is a concrete, dated version skew inside the "open stack" story: COVESA's
  catalogue moves on its own cadence and the reference broker follows ~3 months later, or does not.
- **Kuksa ↔ VISS:** the claim is aspirational wording, not a conformance statement: *"KUKSA databroker **aims to
  provide** a standards compliant implementation of VISS v2 (using the websocket transport)"*, and the
  supported-method table is a strict subset (no Current-Value `set`, no actuation, no secure channel). There is
  **no VISS v3 implementation** in the broker — VISS v3.3 is the current COVESA spec (D22), so the de-facto
  reference server speaks the *previous* generation of its own alliance's protocol. No conformance suite,
  test-house report, or certificate register exists for VSS or VISS (checked in D22 §4; nothing new found here).
- **AOSP SDK:** claims no standard conformance at all. Its "standard" is *its own* AIDL; `API_VERSION = 1` is the
  whole compatibility contract, and the README disclaims stability. Everything vehicle-side in the SDK is
  **proprietary-adjacent by construction** — a vendor-namespaced (`global.covesa.sdk.api`) app-level interface
  that runs alongside, and is not reconciled with, VHAL `IVehicle` (D21) or Google's VSIDL surface.
- **Eclipse-side process**: the project has release reviews recorded in the registry (e.g. the 0.5.0 release
  review) and an Eclipse Foundation IP/working-group process — that is *governance*, not safety conformance.

## 5. Certification and safety posture

Neither artifact has any safety claim, and neither pretends to.

- **Kuksa**: no ASIL/QM certification statement found in README, docs, release notes or the Eclipse project page.
  It is a Linux-userspace Rust daemon; a safety case would have to be built around it (partitioning, WCET,
  freedom-from-interference to the broker's inputs) by whoever deploys it. What *does* exist is a
  **security** posture: an external audit reported on 2024-05-21 — *"There were 19 findings, of which two had a
  high severity"* ([kuksa-website / audit post](https://eclipse-kuksa.github.io/kuksa-website/)), run in the
  Alpha-Omega-funded programme, plus a 2026-11-06 post describing integration with **Eclipse S-CORE** (a Rust
  safety-certified-ambition SDV stack, see D13) carried out *"by members of the recently founded Bharat
  Samanvaya SIG"*. S-CORE's own dossier is the place to check whether that integration is inside a certified
  artifact set or adjacent to it; on the evidence here it is an integration project, not a certification.
  Then 0.6.1 (2026-04-01) and 0.7.2 (2026-11-17) are both authorization-bypass/semantics fixes, i.e. the security
  story post-audit included live defects in the access-control model.
- **AOSP SDK**: nothing. No safety, no security documentation, no threat model, no signed artifacts, no release
  provenance (no tags → no release assets → no checksums; consumers build from HEAD and ship their own `.aar`).
  For ASIL-adjacent or homologation-relevant functions this disqualifies it as-is, though that is arguably not
  its intent — it targets infotainment app features.

## 6. Hardware and OS reach

- **AOSP SDK**: any Android 10+ (minSdk 29) target; the README's own test path is *"installing the server sample
  in any Android emulator (even a non-automotive one)"* — which is also the sharpest evidence that the SDK is
  not actually exercising automotive frameworks (no VHAL, no CarPropertyManager dependency in the interface
  layer). Requires the OEM **server app** to be present on the head unit; requires a **UnifiedPush distributor**
  to be installed/registered for push, with Sunup used for testing. compileSdk 34 means re-validation against
  the AAOS 26Q4 / API 37.2 line. No AAOS emulator image, no BSP, no SoC support matrix exists.
- **Kuksa**: Rust, x86_64 + aarch64 container images on ghcr.io and (since 0.4.4) quay.io for regions where
  ghcr is awkward; static binary <4 MB, so it is credible on an automotive-class SoC Linux guest or a
  zonal/central computer. Architecture reach beyond "runs on Linux" is *provider-dependent*: `kuksa-can-provider`
  (last push 2026-10-27), `kuksa-csv-provider` (2026-09-01), `kuksa-someip-provider` (stale, 2024-06-12),
  `kuksa-dds-provider` (stale, 2024-02-02), `kuksa-gps-provider` (2024-06-11), `kuksa-mock-provider` (2026-11-20).
  Moving to a new SoC generation means re-porting the signal feeders, not the broker — and the SOME/IP feeder is
  where most real OEM projects will land, which is exactly the unmaintained one.

## 7. Licensing and commercial terms

- **AOSP SDK: Apache-2.0**, per the GitHub license object (`"spdx_id":"Apache-2.0"`) and the 11,357-byte
  `LICENSE` blob in the tree. **The census's "repo license MPL-2.0 family (COVESA convention)" is wrong for this
  repo** (§12, item a). No membership, no fee, no registration required to consume or fork; the alliance page
  says the code *"is available in Open Source Repo and is open for contributions"*. Third-party deps:
  UnifiedPush connector, Tink webpush, Volley, AndroidX — all Apache-2.0-compatible families, no GPL/AGPL creep
  found in the manifest.
- **Kuksa: Apache-2.0 for everything that ships** — databroker README: *"Kuksa Databroker is provided under the
  terms of the Apache Software License 2.0"*; and every **active** repo in the org is Apache-2.0. **EPL-2.0
  appears only on the archived Kuksa 1.x generation**: `kuksa.cloud` (EPL-2.0, archived, last push 2023-11-11),
  `kuksa.apps`, `kuksa.ide`, `kuksa.invehicle` (EPL-2.0, all archived 2022-11-09)
  ([api.github.com/orgs/eclipse-kuksa/repos](https://api.github.com/orgs/eclipse-kuksa/repos)). SW-L12-028's
  "Apache-2.0 (record also lists EPL-2.0)" therefore conflates the dead 1.x code with the shipping broker (§12,
  item f). Practically: Apache-2.0 + no copyleft → no obligation to open proprietary providers or an OEM fork,
  which is the strongest commercial argument Kuksa has versus any AUTOSAR-licensed middleware.
- **Commercial terms**: both are zero-unit-cost; costs are (i) Eclipse Foundation working-group membership if
  you want influence rather than code, (ii) COVESA membership if you want to steer the AOSP expert group (the
  chairs are BMW/Forvia/GM), and (iii) your own engineering, because there is **no support entity, no LTS, no
  security-advisory SLA** in either project. Kuksa is *not* sold under an OEM-facing commercial contract; if a
  supplier offers a supported Kuksa derivative, that is third-party repositioning and must be diligenced
  separately. Pricing is not NDA-gated here because there is nothing to price — which is precisely why §10 risk
  and §8 adoption matter more than cost.

## 8. Adoption evidence

**AOSP SDK — no shipping product found; adoption is chair-level only.**
- Dated repo signals: 15 stars, 6 forks, 5 watchers, 4 open issues, zero tags, zero code commits since
  2025-03-03. That is not an adoption profile; that is a deliverable of an expert group.
- Named organizations in the governance layer: expert-group **chairs BMW (Sabine Hofschen), Forvia (Gabriel
  Gautron), General Motors (Richard Fernandes)** — the last confirmed on the same alliance site as *"Strategic
  Connectivity Technologies / General Motors"* (also listed as a COVESA Data Expert Group figure), and the member
  contributor graphic is dated **Feb 2025** (`AOSP-Companies-Feb-025.png`).
- The maintenance layer is **contractors**: *José Freitas – Appning, Nuno Palma – Appning, Rodrigo Fernandes –
  Appning, Viktor Mukha – Paradox Cat*. No OEM-employed maintainer is named. Appning and Paradox Cat are the
  entity of the "Appning/Paradox Cat" automotive OSS community (they also publish automotive OSS tooling).
- COVESA's own framing of adoption readiness: *"Android Automotive still represents a niche market for Android
  App developers, and the ecosystem still shows some fragmentation between GAS and non-GAS ecosystems."*
- Conclusion for the census's question *"which OEM uses it"*: **none demonstrable in public.** The honest answer
  is BMW/Forvia/GM sponsor the *specification work*, and the only implementable artifact is a reference server
  app an OEM would have to ship. SW-L05-043's "pre-production … no shipping OEM product found using it" is
  **confirmed**, and the reality is weaker than the record implies (no vehicle-data interface exists — §12, item c).

**Kuksa — credible ecosystem pull, still no dated production vehicle.**
- Maintainer/contributor employers, from GitHub authorship in release bodies and the alliance bio:
  **Robert Bosch** (Sebastian Schildt, most active committer; mikehaller), **BMW** (Lukas Mittag), **Geotab**
  (Erik Josefsson — COVESA Data EG co-lead and VSS maintainer, and, in COVESA's own bio text, *"committer in the
  Eclipse Kuksa and Eclipse Velocitas projects"*), plus named external contributors on fixes. The Eclipse project
  page records **13 committers** (census figure; not independently re-counted here).
- Project partners listed by Eclipse: **Robert Bosch GmbH** and **digital.auto** (the Mercedes-Benz/Audi/VW-group
  backed app-ecosystem initiative) among others, and affiliation with the Eclipse SDV working group — supplier
  and OEM-adjacent interest, but an initiative-level signal, not a program win.
- Download skew is the most useful quantitative signal and it argues *dev/desktop*, not *in-production*: release
  assets show **3,905** downloads for the 0.6.1 amd64 artifact versus **128** for the 0.7.2 amd64 artifact —
  people are pulling the older line, on x86_64.
- Nothing found: no OEM press release naming Kuksa in a produced vehicle, no production version pin published
  by any OEM, no AGL/Yocto recipe proven in a shipping image. Adoption grade therefore **announced** at project
  level; the census's treatment of Kuksa as "the" open databroker is directionally right but must not be read as
  production-proven (§12, item j).

## 9. Lock-in mechanics

Low by construction, which is the point of the row — but the *exit costs* are asymmetric and the census's
`lock_in: low` deserves nuance:

- **AOSP SDK**: lock-in is *not* the licence, it is the **absence of guarantees** plus the OEM-server dependency.
  If BMW ships `global.covesa.sdk.server.CovesaLightService` and Volvo ships a different one, the "standard"
  fragments at the action-string level, and your app carries an OEM matrix. The API has no negotiation
  (`getApiVersion()` is a constant), no capability query beyond `getInstalledServices()`, and no stability
  promise. Mitigation is trivial and should be the default advice: **vendor the 5 AIDL files (Apache-2.0 permits
  it), define your own compatibility rules, and treat COVESA's tree as a strawman.** The one genuine lock is the
  push path: UnifiedPush requires a distributor app on the device and gives you Mozilla-defaulted endpoints in
  the reference setup, which is a data-path decision (EU cloud/data-residency) you should make deliberately, not
  by inheriting a sample.
- **Kuksa**: lock-in is *protocol churn and VSS pinning*, not licence. Two API generations were already removed
  (`sdv.databroker.v1` deleted in 0.7.0; `kuksa.val.v1` deprecated) and the JWT scope semantics changed twice
  after 0.6.1. Because clients are generated from `.proto` in-repo (`kuksa-proto`), a fleet that integrates v1
  APIs must re-cut every northbound app. Conversely, since VSS is MPL-2.0 and the broker Apache-2.0, **replacing
  Kuksa with another VSS-speaking broker is a re-implementation of the API surface only** — that's the actual
  hedge, and it is why an OEM that fears lock-in still buys the VSS vocabulary while declining to depend on any
  one broker.
- Compared to the alternatives in this study (VHAL vendor-property extensions, D21; ZARC-adjacent AUTOSAR AP
  data services, licensed; commercial cloud data planes), this pair is the cheapest to leave and the most
  expensive to *rely* on.

## 10. Integration risk and known failure modes

1. **Bus factor (AOSP SDK) is 1 company, not 1 person**: 3 of 4 named maintainers are Appning. Combined with zero
   tags and 22 months of no commits, the realistic engineering posture is "fork it on day one."
2. **No supply-chain provenance (AOSP SDK)**: no releases ⇒ no signatures, no SBOM, no checksums, no CVE
   bookkeeping. A procurement/security review will stall on exactly this.
3. **Kuksa's access-control model has had two rounds of live corrections** (0.6.1 read-token→provider
   escalation, explicitly described as an attacker being able to make other clients *"receive attacker-controlled
   values for signals they read"*; 0.7.2 scope-regexp and actuation/provide-scope errors). Treat the
   authorization layer as recently-insecure and pin a version with the fix.
4. **VISS path is not production transport**: feature-flagged, loopback-default, no TLS, and — with the v3.3
   spec current while the broker implements a v2 subset — the VISS route is a compatibility shim for tooling, not
   an in-vehicle northbound API (§12, item h).
5. **Tooling gap**: the CLI cannot drive `kuksa.val.v2`, so teams end up developing against a deprecated API
   surface by accident — a documented foot-gun with integration-schedule consequences.
6. **Provider/feeders are the weak link**: SOME/IP, DDS and GPS providers unmaintained since 2024 while
   CAN/CSV/mock stay current. The interesting integrations are the stale ones.
7. **Registry/reality divergence in governance data**: anyone using `projects.eclipse.org` as the source of truth
   for "current Kuksa" is ~7.5 months stale, and anyone citing COVESA's AOSP framework page will find the linked
   SDK repo has not moved since 2025-03-03. Both are census-quality problems as much as engineering ones.
8. **Ecosystem health (Kuksa) is good but small**: 18 active repos pushed in 2026 (java/android SDKs pushed
   2026-12-23/24), databroker 86 stars / 55 forks / 22 open issues, an active dependabot stream, and an audit
   programme — a living project, not a ghost town, and not a broad community either.

## 11. Alternatives and the actual trade

- **Vehicle-data broker**: (i) **Eclipse S-CORE + LEDA/KUKSA pattern** (D13) — if you want Rust-safety-adjacent;
  the Kuksa↔S-CORE integration (2026-11-06) is the credible pairing to evaluate. (ii) **Zenoh / iceoryx + a thin
  VSS-mapped service layer** (D17) — better transport story (TLS, discovery, no broker SPOF) but you write and
  own the signal semantics that Kuksa gives you for free. (iii) **In-house VSS→gRPC server** generated with
  `vss-tools` (D22: 6.1 now exports VHAL AIDL directly) — removes the broker from the critical path and keeps the
  vocabulary; costs you the provider model and the JWT scope machinery. Honest axis: **Kuksa wins on
  ready-made VSS semantics and Apache licensing; it loses on single-language community size, no LTS, and no
  third-party support entity.**
- **Third-party Android app surface**: (i) **GAS / AAOS-with-Play** (`CarPropertyManager` + Play-delivered apps,
  D21/D24) — the app ecosystem exists, but the OEM's data governance and revenue split are Google's terms; this
  is the fight D24 covers. (ii) **OEM-proprietary app SDK** (BMW/MB-style) — best UX control, zero portability,
  no app-supplier gravity. (iii) **COVESA AOSP SDK** — the only *vendor-neutral* option in public code, currently
  ≈ambient lights + a UnifiedPush wrapper, so its value in a bid is "we can offer app developers a neutral
  interface pattern" rather than "we ship a standard app framework". Say that in the pitch and you are safe;
  oversell it and diligence will catch it in one repo read.

## 12. Open questions / census conflicts

**Conflicts with census records (report only; lane files untouched).**

a. **SW-L05-043 licence is wrong.** The record says *"repo license MPL-2.0 family (COVESA convention); verify per
   file before shipping"*. The repo is **Apache-2.0** (GitHub license object `spdx_id: Apache-2.0`; 11,357-byte
   `LICENSE` file in `main`). The "COVESA convention = MPL" inference (true for VSS, D22) was applied to a repo
   that does not follow it. Recommend the record be corrected; the practical effect is that the SDK is *more*
   permissive than recorded, so the risk direction changes (no file-copyleft question to answer, but no
   copyleft leverage either).
b. **SW-L05-043 "adjacent COVESA work … code generator and GraphQL components (BMW)"** — unchanged here; D22 §12
   already recorded that vss-tools 6.1 supplies a VHAL exporter (i.e. that "adjacent work" has landed), and the
   GraphQL claim was not re-verified.
c. **The record overstates the interface.** "Targets: ambient light control, mileage/vehicle data outside
   CarPropertyManager, and a standardized push notification API" — the tree contains ambient lights + a service
   catalog + a push wrapper. **There is no vehicle-data/mileage interface, and no VHAL/CarPropertyManager
   interaction, in the repository.** The mileage example exists only in the README's objective paragraph. Grade
   the record's technical content as "intent", not "surface".
d. **Ownership attribution should be sharpened.** Record owner = "COVESA Automotive AOSP App Framework
   Standardization Expert Group" is right for sponsorship, but *code ownership* is Appning (3 of 4 maintainers) +
   Paradox Cat; OEM involvement in the expert group is chair-level (BMW, Forvia, GM). Any adoption inference from
   "OEM expert group" to "OEM implementation" is unsupported.
e. **SW-L12-028 version figure.** Record's "0.6.1, Incubating" is the *Eclipse registry* value (registry top row
   0.6.1 / 2026-04-09); the shipping artifact is **0.7.2, 2026-11-17**, with 0.7.0 having **removed
   `sdv.v1`** and switched example tokens to ES256, and 0.6.1 having been a **security fix** release. The record
   should carry both numbers and say which is which.
f. **SW-L12-028 licence nuance.** "Apache-2.0 (record also lists EPL-2.0)" — EPL-2.0 belongs exclusively to the
   **archived** Kuksa 1.x repos (`kuksa.cloud`, `kuksa.apps`, `kuksa.ide`, `kuksa.invehicle`); no active repo is
   EPL-2.0. Delete the EPL note from the shipping-artifact row.
g. **"kuksa.val archived" is correct but the record does not say where.** `eclipse/kuksa.val` →
   `eclipse-archived/kuksa.val`, `archived: true`, **C++**, last push 2024-11-05; migration to
   `eclipse-kuksa/kuksa-databroker` announced in release 0.4.4 (2024-04-10). Also archived: `kuksa-viss`
   (2026-04-14), `kuksa.val.feeders` (2024-03-22), `kuksa.val.services` (2024-03-11). `kuksa.val.v1/v2` are **API
   namespaces, not repos** — searching for a `kuksa.val` repo under `eclipse-kuksa` 404s, which is how stale
   records get re-created.
h. **SW-L12-028 "exact conformance claim not verified" — now resolved, and it is worse than unstated.** Kuksa
   implements a **VISS v2 subset** ("aims to provide a standards compliant implementation"), feature-flagged,
   **no TLS**, not VISS v3. The census should say: VSS-speaking server; VISS v2 partial; no conformance
   certificate anywhere in the family (consistent with D22 §4/§12).
i. **Record's language claim.** "Rust core + C and Python SDKs" — public SDK repos are **Python, Rust,
   Java/Kotlin (`kuksa-java-sdk`), Android (`kuksa-android-sdk`)**; there is **no active C/C++ SDK repo** in the
   org (the C/C++ client lived in `kuksa.val.services`, archived 2024-03-11). Correct to "…+ Java/Android SDKs".
j. **Single-source weakness.** SW-L12-028 cited only `projects.eclipse.org/projects/automotive.kuksa`. This
   dossier supersedes that with ≥4 independent hosts (GitHub API, GitHub raw docs, Eclipse registry, Eclipse
   Kuksa site/website repo) and with COVESA's own governance pages for the AOSP side — so the wave-1 pattern of
   "one generated page ⇒ one source" is closed for D23's records.
k. **Governance fact re-verified and NOT contradicted — no loud flag needed, and here is the loud statement
   instead.** COVESA is its own not-for-profit alliance, not a Linux Foundation umbrella: *"COVESA is a
   not-for-profit organization, and the only alliance focused solely on developing common approaches and
   technologies for connected vehicles"*; governance is *"Board of Directors — The Executive governing body /
   Technical Steering Team — A Board-appointed team / Expert Group … / Project … / Birds-of-a-Feather"*
   ([about-covesa](https://covesa.global/about-covesa/), read 2026-12-26, including a member roster with join
   years — BMW 2009, Hyundai 2010, W3C 2011, Honda 2011, Ford 2021, GM 2023, Karma 2024, Nissan 2024, AB Volvo
   2025, Traton 2026, iD. Autonomy 2026). GENIVI→COVESA rebrand confirmed from the wire copy of the alliance's
   own release, dated **2021-10-05**: *"The GENIVI Alliance … today announced its organizational rebrand to the
   Connected Vehicle Systems Alliance (COVESA)"*, *"Throughout its 12 years as a global, open standards
   organization"*, quoted to *"Matt Jones, Chairman and President of COVESA"*
   ([PR Newswire APAC](https://en.prnasia.com/releases/apac/genivi-alliance-rebrands-as-connected-vehicle-systems-alliance-335286.shtml)).
   **The word "Linux Foundation" does not appear anywhere in that release, nor on the about page**; the external
   relationships listed are *collaborations between alliances* — AUTOSAR, W3C, Open Insurance, eSync Alliance and
   the "SDV Alliance" (COVESA's own wording: *"a collaboration with AUTOSAR, Eclipse SDV, and SOAFEE with more
   than 500 automotive and software ecosystem partners represented"*), plus continuity of leadership (Graham
   Smethurst: *"previously held the position of Chairman and President at GENIVI Alliance and has now returned as
   Chairman of the Board for COVESA"*). Note for the record that the 2021 release already lists an *"Android™
   Automotive Special Interest Group (SIG)"* as an active GENIVI/COVESA project — the AOSP workstream in §1(a) is
   the 2024 evolution of that, and the release carries Google's trademark notice *"Android™ is a trademark of
   Google LLC."* So: the census governance claim is **true**, and the LF conflation most likely originates from
   AGL (a genuinely LF-hosted automotive project) being mentioned in the same breath as COVESA elsewhere.

**Open questions (public material insufficient).**

1. Does any OEM ship a `global.covesa.sdk`-action server app in a production head unit, and can it be proven
   from a shipping manifest/OTA image rather than a conference slide? (Would need an AAOS OEM system-image dump
   or an OEM developer-portal APK listing.)
2. Did the UnifiedPush automotive profile land *upstream* (spec version + which distributor implements it), or
   is COVESA's work a fork awaiting merge? (unifiedpush.org spec history + connector changelog needed; the SoW
   PDF linked from the COVESA page is dated 15 JUL 2024 and was not retrieved.)
3. Which COVESA AOSP workstream item, if any, will ever touch VHAL properties, given the *Data* workstream's own
   description is harmonization of *"AOSP vehicle properties with the Vehicle Signal Specification"* — i.e.
   alignment with Google's property list, not an app-level data API? This is the crux question for the
   Android-vs-Linux thesis and no public document answers it.
4. Is there a supported Kuksa derivative from Bosch (or any Tier 1) with an SLA, and does any OEM pin a version
   publicly? (No production version pin found in any OEM-facing material; would need supplier datasheet or an
   open-source-compliance listing in a vehicle DPPA/SBOM.)
5. CVE identifiers for the 0.6.1 provider-registration issue and the 0.7.2 scope-handling issues: GitHub advisory
   records not retrieved here; check `kuksa-databroker` security advisories / OSV before treating the audit as
   closed.
6. Which VSS release does each Kuksa version's bundled tree correspond to (0.7.2 ↔ 6.0 vs 6.1), and is there a
   stated window to add 6.1+ (would need the repo's `vss_rel_*.json` inventory or a `doc/` statement).
7. Does the AOSP SDK's `API_VERSION = 1` have any OEM-side compatibility testing agreement in the expert group
   minutes (Confluence/Wiki4 access needed; pages are login-restricted).
8. Kuksa's real committer count and employer mix today (the census's "13 committers per the Eclipse project API"
   was carried, not recounted; the registry `who` page and `?committer=true` listing would settle it).

## Sources

All URLs read 2026-12-26.

Tier-1 primary — COVESA AOSP SDK repository:

1. https://github.com/COVESA/covesa-aosp-sdk (README) — objective and example list (ambient lights, "car data
   such as mileage … not exposed by OEMs via CarPropertyManager"), "Push notifications is the first standardized
   API within this group", "The versioning strategy and stability promises are yet to be established",
   client/server/AIDL three-component model, "There is no AIDL layer for push notifications. Instead of an
   AIDL-based system service, OEMs implement their own distributor which is reacting to a specific broadcast",
   Sunup/Mozilla-default testing, `unifiedpush://link`, self-built `.aar` + `implementation(files(...))`
   workflow, server-sample-in-any-emulator testing note, maintainers (José Freitas / Nuno Palma / Rodrigo
   Fernandes — Appning; Viktor Mukha — Paradox Cat).
2. https://api.github.com/repos/COVESA/covesa-aosp-sdk — `created_at 2024-05-24T13:56:16Z`,
   `pushed_at 2025-03-03T14:55:31Z`, `updated_at 2026-12-10T15:02:30Z`, `license.spdx_id Apache-2.0`,
   15 stars, 6 forks, 5 subscribers, 4 open issues, `size 184`, `archived false`, `default_branch main`.
3. https://api.github.com/repos/COVESA/covesa-aosp-sdk/tags — `[]` (zero release tags).
4. https://api.github.com/repos/COVESA/covesa-aosp-sdk/git/trees/main?recursive=1 — full file inventory
   (`truncated: false`): 5 AIDL files, `api/client` Kotlin (incl. `push/PushManager.kt` 10,583 B),
   `samples/client` + `samples/server` (`CovesaCatalogService.kt`, `CovesaLightService.kt`), `LICENSE` 11,357 B.
5. https://raw.githubusercontent.com/COVESA/covesa-aosp-sdk/main/api/aidl/src/main/aidl/global/covesa/sdk/api/ICovesaCatalogRemoteService.aidl
   — verbatim interface, `API_VERSION = 1`, `CATALOG_SERVICE_ACTION` / `LIGHT_SERVICE_ACTION` strings,
   `getApiVersion()`, `getInstalledServices()`.
6. https://raw.githubusercontent.com/COVESA/covesa-aosp-sdk/main/gradle/libs.versions.toml — `unifiedpush =
   "3.0.5"` (`org.unifiedpush.android:connector`), `tinkWebpush = "1.11.0"` (`com.google.crypto.tink:apps-webpush`),
   `volley = "1.2.1"`, AGP 8.3.0, Kotlin 1.9.22, Compose BOM 2024.02.02.
7. https://raw.githubusercontent.com/COVESA/covesa-aosp-sdk/main/gradle-plugins/src/main/kotlin/global/covesa/gradle/AndroidPlugin.kt
   — `MIN_SDK = 29`, `COMPILE_SDK = 34`, `BUILD_TOOLS = "34.0.0"`, JDK/Java 17.

Tier-1 primary — Eclipse Kuksa:

8. https://api.github.com/repos/eclipse-kuksa/kuksa-databroker/releases — 9 releases with exact
   `tag_name`/`published_at` (0.4.4 2024-04-10, 0.4.5 2024-06-07, 0.4.6 2024-06-20, 0.5.0 2024-11-26,
   0.6.0 2025-09-24, 0.6.1 2026-04-01, 0.7.0 2026-07-03, 0.7.1 2026-08-26, 0.7.2 2026-11-17T17:41:56Z = Latest);
   verbatim bodies for the 0.6.1 security issue, 0.7.0 `sdv.v1` removal + ES256 JWT + "Adding VSS 6.0 version",
   0.7.1 opentelemetry-to-0.32-for-security, 0.7.2 JWT scope fixes and `provide:data`/`provide:actuation`;
   0.4.4 note that previous releases are in `kuksa.val`; per-asset download counts (0.6.1 amd64 3,905 vs
   0.7.2 amd64 128); ghcr.io + quay.io image locations.
9. https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/README.md — VSS signal-tree
   implementation, "<4 MB statically compiled", `kuksa.val.v2.VAL` default / `kuksa.val.v1.VAL` "(Deprecated!)",
   VISS v2 subset over WebSocket, "databroker-cli still does not support `kuksa.val.v2`", Apache-2.0 terms.
10. https://raw.githubusercontent.com/eclipse-kuksa/kuksa-databroker/main/doc/protocol.md — protocol/perspective
    matrix; "KUKSA databroker aims to provide a standards compliant implementation of VISS v2 (using the
    websocket transport)"; `viss` build flag; `--enable-viss`; port 8090; "TLS is currently not supported.";
    "Use of the Target Value perspective is deprecated!"; mixing-protocols caveat for Target vs Actuation.
11. https://api.github.com/orgs/eclipse-kuksa/repos — 28 repos: active-2026 set (kuksa-java-sdk pushed
    2026-12-24, kuksa-android-sdk 2026-12-23, kuksa-databroker 2026-12-22, kuksa-website, kuksa-incubation,
    kuksa-android-companion, kuksa-perf, kuksa-proto, kuksa-mock-provider, kuksa-common, kuksa-python-sdk,
    kuksa-rust-sdk, kuksa-can-provider 2026-10-27, kuksa-csv-provider), stale providers (someip/gps 2024-06, dds
    2024-02), archived (kuksa-viss 2026-04-14, kuksa.val.feeders 2024-03-22, kuksa.val.services 2024-03-11,
    kuksa.cloud 2023-11-11, kuksa.apps/ide/invehicle 2022-11-09) with licenses **Apache-2.0 everywhere active,
    EPL-2.0 only on the four archived 1.x repos**; databroker created 2023-06-23, 86 stars, 55 forks, 22 open
    issues, description quoted in §1.
12. https://api.github.com/repos/eclipse/kuksa.val — redirect to `eclipse-archived/kuksa.val`: `archived: true`,
    language C++, created 2020-01-22, `pushed_at 2024-11-05T12:03:51Z`, Apache-2.0, 98 stars / 48 forks,
    default branch `master`.
13. https://projects.eclipse.org/projects/automotive.kuksa — `State Incubating`; working-group affiliations
    Eclipse SDV + IoT; "Latest Releases From 2026-04-09 to 2019-02-12" with rows 0.6.1 / 2026-04-09, 0.5.0 /
    2024-12-20 (public release review), 0.4.1 / 2023-10-31; committer count (13) as recorded by the census.
14. https://eclipse-kuksa.github.io/kuksa-website/ — security-audit post (2024-05-21): "There were 19 findings,
    of which two had a high severity"; Eclipse S-CORE integration post (2026-11-06): "the integration of the
    Eclipse Kuksa Databroker with Eclipse S-CORE … done by members of the recently founded Bharat Samanvaya
    SIG"; partners list incl. Robert Bosch GmbH and digital.auto; redirect from `eclipse.org/kuksa` recorded.

Tier-1 primary — COVESA governance / expert group:

15. https://covesa.global/automotive-aosp-app-framework-standardization-expert-group/ (`dateModified`
    2025-12-22) — five workstreams (UnifiedPush Notifications, Emulator, Data, COVESA SDK, Entertainment) with
    verbatim descriptions: Data *"harmonizes AOSP vehicle properties with the Vehicle Signal Specification to
    reduce the number of custom/extended vehicle properties"*; COVESA SDK *"combined as a collection of all
    'COVESA libraries' … available in Open Source Repo and is open for contributions"*; UnifiedPush *"delivered an
    open source push notification service specification and implementation that may be run by OEMs, Tier 1, etc …
    done by updating the Unified Push specification and implementation"*; *"enables a 'White Label App Store' for
    Android by identifying and closing gaps between AAOS with/without GAS"*; GAS-gap mission statement; chairs
    **BMW – Sabine Hofschen, Forvia – Gabriel Gautron, General Motors – Richard Fernandes**; member-contributors
    graphic `AOSP-Companies-Feb-025.png`; UnifiedPush SoW PDF (15 JUL 2024) link.
16. https://covesa.global/about-covesa/ — "COVESA is a not-for-profit organization, and the only alliance focused
    solely on developing common approaches and technologies for connected vehicles"; organization structure
    (Board of Directors / Technical Steering Team / Expert Group / Project / BoF); collaborations sentence naming
    AUTOSAR, W3C, Open Insurance, eSync Alliance and the SDV Alliance ("a collaboration with AUTOSAR, Eclipse SDV,
    and SOAFEE with more than 500 automotive and software ecosystem partners represented"); member join years
    (BMW 2009, Hyundai 2010, W3C 2011, Honda 2011, Ford 2021, GM 2023, Karma 2024, Nissan 2024, AB Volvo 2025,
    Traton 2026, iD. Autonomy 2026); Graham Smethurst GENIVI→COVESA chairmanship; Erik Josefsson bio (Data EG
    co-lead, VSS maintainer, "committer in the Eclipse Kuksa and Eclipse Velocitas projects"); Richard Fernandes
    (GM, Strategic Connectivity Technologies). No "Linux Foundation" occurrence on the page.
17. https://en.prnasia.com/releases/apac/genivi-alliance-rebrands-as-connected-vehicle-systems-alliance-335286.shtml
    (PR Newswire, `datePublished 2021-10-05T17:00:00+08:00`) — verbatim rebrand sentence, "12 years as a global,
    open standards organization", active-project list including the "Android™ Automotive Special Interest Group
    (SIG)", Matt Jones (Chairman and President) quote, "Android™ is a trademark of Google LLC.", and **no**
    mention of any parent foundation. Same release also published by the alliance as
    `covesa.global/wp-content/uploads/2026/05/GENIVI-Alliance-Rebrands-as-COVESA-20211005.pdf` (PDF has no
    extractable text layer here; cited only for filename/URL-level date evidence).

Tier-2 / upstream:

18. https://unifiedpush.org/ — the upstream distributor model the SDK's push layer wraps (linked from both the
    COVESA README and the expert-group page; not independently audited in this dossier).

Census:

19. SW-L05-043 as recorded in L05; SW-L12-028 as recorded in L12; cross-referenced against
    `dossiers/D21-aaos-vhal-aidl-vsidl.md` (VHAL/AAOS baseline) and `dossiers/D22-vss-viss-ifex.md` (VSS 6.1,
    VISS v3.3, vss-tools VHAL exporter, MPL-2.0 vs Apache-2.0 distinction).

## Machine-readable summary
```yaml
id: D23
record: SW-L05-043
artifact: "COVESA AOSP SDK (unversioned, Apache-2.0, 5 AIDL files + UnifiedPush wrapper) + Eclipse Kuksa databroker 0.7.2 (Rust VSS server, kuksa.val.v2/v1 + VISS v2 subset)"
owner: "COVESA Automotive AOSP App Framework Standardization EG (chairs BMW/Forvia/GM; code maintained by Appning + Paradox Cat) / Eclipse Foundation SDV working group (Kuksa, Bosch/BMW/Geotab committers)"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "none public — no conformance test, certificate or safety claim for either artifact (repos + Eclipse project page checked 2026-12-26)"
  - "Kuksa external security audit reported 2024-05-21: 'There were 19 findings, of which two had a high severity' (Alpha-Omega-funded programme); 0.6.1 (2026-04-01) and 0.7.2 (2026-11-17) both fixed authorization-scope defects"
  - "Eclipse project state 'Incubating'; registry release list lags artifacts (0.6.1/2026-04-09 vs GitHub Latest 0.7.2/2026-11-17)"
  - "AOSP SDK: zero git tags, no release assets, no signed artifacts; API_VERSION = 1 constant is the only compatibility signal"
licence_model: "AOSP SDK: Apache-2.0 (census MPL-2.0 claim is wrong). Kuksa: Apache-2.0 on all active repos; EPL-2.0 only on archived Kuksa 1.x (kuksa.cloud/apps/ide/invehicle). No fees, no membership requirement to consume or fork; no support entity, no LTS, no SLA"
adoption_grade: announced
lock_in: low
open_questions:
  - "Any OEM shipping a global.covesa.sdk server app in a production head unit (provable from system image or APK listing)?"
  - "Did the automotive UnifiedPush profile land upstream, and which distributor ships in-vehicle (vs Sunup/Mozilla defaults in the sample)?"
  - "Will the COVESA 'Data' workstream ever produce an app-level vehicle-data AIDL, given its own charter says VSS<->AOSP property harmonization?"
  - "Supported/commercial Kuksa derivative with SLA, and any OEM-pinned production version?"
  - "CVE/advisory IDs for the 0.6.1 provider-registration and 0.7.2 JWT-scope issues?"
  - "Which VSS tree versions does 0.7.2 bundle, and is VSS 6.1 support scheduled?"
  - "Current Kuksa committer count and employer mix (census 13 carried, not recounted)"
```
