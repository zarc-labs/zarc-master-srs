# AAOS VHAL (AIDL `IVehicle`) + VSIDL — Google / AOSP, with OEM-side vehicle-signal plumbing

**Layer** L05 (vehicle API) / L10 (cockpit OS) · **Census records** SW-L05-035 (primary), SW-L10-001 (AAOS platform), merged context: L10-001 (Google entity), SW-L05-007 (vsomeip), SW-L12-041 (VSS) · **As of** 2026-12-26 · **Confidence** high for §1–§5 (AOSP docs read directly), medium for §8 (adoption partly trade press)

## 1. What it actually is

Two distinct things sit under this record and the census collapsed them; the dossier splits them.

**(a) VHAL — the Vehicle Hardware Abstraction Layer.** A Binder service, defined in AIDL in namespace
`android.hardware.automotive.vehicle`, interface `IVehicle.aidl`, single default instance
`android.hardware.automotive.vehicle.IVehicle/default`. It is a **property** abstraction, not a service
abstraction: everything is a `VehiclePropConfig` (property ID + access + change mode + area IDs + sample
rates) and a `VehiclePropValue` (timestamp, prop, areaId, union-ish value struct, status). Methods actually in
the interface today: `getAllPropConfigs`, `getPropConfigs`, `getValues`, `setValues`, `subscribe`,
`unsubscribe`, plus VHAL V4 additions `getSupportedValuesLists`, `getMinMaxSupportedValue`,
`registerSupportedValueChangeCallback`, `unregisterSupportedValueChangeCallback`; callbacks
`onGetValues/onSetValues/onPropertyEvent/onPropertySetError/onSupportedValueChange`
([vhal-interface](https://source.android.com/docs/automotive/vhal/vhal-interface)). Note the documented gap:
*"There is currently no way for a client to monitor the write status for a read/write or write property"* —
the OEM learns write availability only by attempting a write. Large payloads cross Binder through
`LargeParcelable`/`StableLargeParcelable` with a shared-memory FD because the 4 KB Binder limit is exceeded by
real property-config lists.

**(b) AAOS SDV — the 2026 platform expansion.** Google's answer to "Android outside the head unit": a
headless, JVM-less Android guest (`SDV Core`), a graphics guest (`SDV Media`, running the Rust **HAR**
high-availability renderer + Safety Monitor), and `SDV IVI`, all as VirtIO guests on one SoC, with vehicle
functions packaged as **APEX service bundles** orchestrated by `Orchestrator`, `Service Discovery`,
`Health Monitor`, `Update Manager`, `VPM`. Interfaces are declared in **VSIDL** (`.vsidl`, a DSL layered on
protobuf) and compiled by **`vsidlc`** into Rust middleware/client bindings; external ECUs are reached over
SOME/IP through the `ISomeIpStack` Stable AIDL interface and the in-tree **SOME/IP broker**
([sdv-system-architecture](https://source.android.com/docs/automotive/sdv/sdv-system-architecture),
[vsidl](https://source.android.com/docs/automotive/sdv/core-areas/vsidl)). VHAL is not replaced: on IVI, a
**VHAL proxy** reference implementation maps VSIDL services into VHAL properties
([sdv-gateway-on-ivi](https://source.android.com/docs/automotive/sdv/sdv-gateway-on-ivi)).

What a developer installs is therefore: an AOSP workspace (or the Automotive SDK emulator image / Cuttlefish
`aosp_cf_arm64_sdv_core` target), `hardware/interfaces/automotive/vehicle/aidl`, `packages/services/Car`, and
`vsidlc`.

## 2. Version and release reality

- **VHAL AIDL versions are pegged to Android versions**, and the mapping is explicit in AOSP: Android 13 =
  VHAL V1 (property interface not yet split), Android 14 = V2, Android 15 = V3, Android 16 = V4; minimum
  compatible VHAL version is V1 in every case, and Google "RECOMMENDS implementing the latest VHAL version".
  VHAL V4 (Android 16) is what added the dynamic supported-value/min-max APIs.
  Source: [vhal-interface](https://source.android.com/docs/automotive/vhal/vhal-interface), read 2026-12-26.
- **HIDL state: deprecated, not deleted.** "In Android 13 and higher, VHAL migrated to AIDL at `IVehicle.aidl`;
  in Android 12 and lower, VHAL is defined with HIDL in `IVehicle.hal`"; "**All new features, including new
  property definitions, will be added to the AIDL interface only**"; guidance is MUST (AIDL) for new
  implementations and only "STRONGLY RECOMMEND" for migrating existing HIDL ones. CarService still supports
  both backends and prefers AIDL
  ([source.android.com/docs/automotive/vhal](https://source.android.com/docs/automotive/vhal), read
  2026-12-26). Platform-wide, HIDL has been deprecated since Android 10
  ([HIDL](https://source.android.com/docs/core/architecture/hidl)). **So the migration is a one-way ratchet on
  content but has no published cut-off date** — AOSP publishes no HIDL-VHAL removal release. The migration
  guide is a type-substitution table (`hidl_vec`→`std::vector`, `RawValue`→`RawPropValue`, `bytes`→
  `byteValues`, `SubscribeFlags` removed, `UserFlags` moved to `UserInfo.aidl`), i.e. mechanical but not
  automatic; no converter tool is offered.
- **AAOS release policy changed in 2026 and this is the single most useful sentence for a programme plan:**
  *"In Android 17 and higher, annual Q2 releases serve as the production baseline for AAOS. Q4 AOSP updates,
  such as Android 17 QPR2, deliver new public features and developer workflow improvements for evaluation and
  testing."* Release roles today: `26Q4` = Android 17 QPR2, API 37.2 (eval/test), `26Q2` = Android 17, API 37
  (**production baseline**), then 25Q4, 15 QPR1, 14 QPR1, 13 QPR3, 12L, 11
  ([releases](https://source.android.com/docs/automotive/start/releases)). Note this replaced the old
  `android-automotiveos-XX` naming; the census's "26Q4 (3 Dec 2026)" is a Q4 *eval* drop, not a production
  baseline — a real trap for a 7-year vehicle programme.
- **Interface churn inside the SDV stack is measurable in one quarter:** the standalone `sdv_gateway` daemon
  and its `ISdvGateway` AIDL service, introduced with Android 17, are **removed in Android 17 QPR2**, with
  `libsdvgatewayclient` connecting directly to the IVI comms agents (C ABI and Java wrapper preserved)
  ([sdv-gateway-on-ivi](https://source.android.com/docs/automotive/sdv/sdv-gateway-on-ivi)); the Health
  Monitor global boot property `ro.boot.sdv.health_monitor.agent_startup_timeout_sec` was **deleted** in
  26Q4 in favour of a per-agent `binder_timeout_ms` (default 3000 ms). VSIDL's system graph is new in QPR2 and
  "existing manual Android 17 service bundles remain supported", i.e. two co-generation styles in production
  simultaneously.

## 3. Interfaces a developer touches

App side (portable, Apache-2.0, frozen by the platform): `android.car.Car` → `CarPropertyManager`
(`getValues`/`setProperty`/`subscribeCarPropertyEvents` on `VehiclePropertyIds`), `CarAudioManager`,
`CarPowerManager`, `CarUserManager`, `CarOccupantZoneManager`, `CarProjectionManager`, `CarStateManager`,
plus `VmsStorageManager` / Vehicle Map Service for map data. Cluster: **two** APIs coexist — Instrument
Cluster ("Cluster 1") is explicitly *"in maintenance mode"*, OEMs "encouraged to migrate to the
`ClusterHomeManager` API (Cluster 2)" ([display-safety](https://source.android.com/docs/automotive/sdv/display-safety)).

Vendor side (the part you actually build): `IVehicle.aidl` + `VehiclePropConfig`, an AIDL `impl` reference
framework (`IVehicleHardware`, `DefaultVehicleHal`), the `fake_vhal` for Cuttlefish/emulator, and the VTS
binary `VtsHalAutomotiveVehicle_TargetTest.cpp`, which "runs against all VHAL instances on the device, however,
AAOS uses only the default instance". Native clients use `ParcelableUtils.h`/`LargeParcelable` to cross Binder.

VSIDL side (new): `.proto` data structures + `.vsidl` service bundles, compiled by `vsidlc`
(`--services` splits handwritten Rust under `<output>/hwc/services/` from generated middleware under
`<output>/generated/services/`; system-graph structural errors are coded `E40F`–`E421` and inspectable with
`vsidlc --explain <CODE>`); generated artifacts include `someip-config.binpb` and `vsidl-config.binpb` packed
into the APEX, plus auto-generated least-privilege `permissions.textproto`. Business logic is **Rust**.
Telemetry adds a protobuf DSL and the Metrics Configuration Generator, whose "Vehicle Signal Catalog" is
literally the VSIDL protos bundled by `protoc --descriptor_set_out` and uploaded by API
([vehicle-signals](https://source.android.com/docs/automotive/sdv/workstreams/telemetry/metrics-configuration-generator/vehicle-signals)).

**Proprietary vs standard surface:** the VHAL AIDL *types* are AOSP-standard and identical across OEMs; the
*property IDs* are the escape hatch. A property ID is bit-packed from `VehiclePropertyGroup`, where a vendor
may choose `SYSTEM` (0x10000000) **or `VENDOR` (0x20000000)** with an arbitrary 16-bit ID, and the
`MIXED` type requires the vendor to document its own `configArray[0..8]` layout by hand
([property-configuration](https://source.android.com/docs/automotive/vhal/property-configuration)). VSIDL,
`ISdvGateway`, VMS, Display Safety and the SDV agents are Google-defined, not industry standards. SOME/IP and
the AIDL mechanism themselves are AUTOSAR/Android-standard.

## 4. Standards and conformance

- Claims to implement: **Android HAL AIDL / Stable AIDL** (Google's own), **SOME/IP** (AUTOSAR spec; Google's
  SDV explicitly interoperates with the COVESA `vsomeip` stack — the VSIDL page names it), AOSP **CTS /
  CTS-V / VTS** for compatibility. AAOS is **not** an AUTOSAR Adaptive implementation and implements no
  `ara::com`; it interoperates with one.
- Conformance mechanism: VTS for the VHAL implementation, CTS-V for the automotive platform, CDD/CTS for the
  Android compatibility program. **There is no third-party register of AAOS/VHAL conformance certificates and
  no public list of certified devices** — conformance is a private gate between Google and the OEM (and, for
  GAS, a precondition of the licence). Conformant ≠ certified here: passing VTS is *conformance to Google's
  interface definition*, and it carries no safety meaning whatsoever.
- No ISO/AUTOSAR/SAE standardisation of VHAL exists; it is a de-facto standard by install base only. Pass 1's
  related finding that AUTOSAR publishes no public Platform Test register still holds and is not filled here.

## 5. Certification and safety posture — what replaces "AAOS is ASIL"

**Nothing does, at the platform level.** AAOS/AOSP carries **no ISO 26262 certification and no ASIL claim**;
there is no public certificate, assessor, or safety manual for `IVehicle.aidl`, CarService, or the SDV agents,
and Google publishes no FMEDA. What Google actually ships instead is a **decomposition pattern**, stated
plainly in the Display Safety documentation:

- The **HAR** (high availability renderer) is a "**quality management process**" — i.e. QM, written in Rust,
  using Impeller, with a Google-defined **Platform Abstraction Layer (PAL)** whose implementation the OEM
  owns.
- The **safety design toolchain** generates safety-monitor configuration from the OEM's Figma design "to
  achieve the relevant **ASIL-B safety goals**" — a *goal*, not a claim.
- Google's exact wording: *"Google provides a reference implementation of the safety monitor that **isn't ASIL
  certified**. OEMs should customize the safety monitor to meet their requirements and **get their own
  implementation certified**"*; the separation of design-compilation from code generation "lets the used code
  generator achieve an **ISO-26262 TCL-3** rating". TCL is a *tool confidence level*, not a safety integrity
  level for the product — a distinction routinely blurred in vendor decks ([display-safety](https://source.android.com/docs/automotive/sdv/display-safety)).

So the real ASIL answer for an AAOS cockpit is architectural, and the industry pattern is the **"Q + A"
split** — a certified guest (QNX for the cluster/safety island) plus Android for IVI under an ASIL-D-rated
hypervisor, or an external ASIL MCU performing the telltale/chime path and monitoring Android liveness; the
AAOS heartbeat mechanism (HAR renders placeholders when DriverUI heartbeats stop) is the Android-native
version of the same idea. QNX's certified hypervisor/OS evidence belongs to dossier D01; cross-reference only.
Assumption inheritance for the customer: the OEM owns the PAL implementation, the HAR app customisation, the
safety monitor, the safety case, the VHAL's timing behaviour, and every assumption in Google's (absent) safety
manual — because there is none.

## 6. Hardware and OS reach

AAOS runs on the cockpit SoCs Qualcomm SA8155P/SA8295P/SA8775P (and the newer Ride Flex / 8797 class),
MediaTek NV-series, Samsung Exynos Auto, Renesas R-Car (census SW-L10-001; per SoC vendor BSP, not a public AOSP
matrix). The SDV stack's portability claim is architectural rather than certified: *"The architecture is
designed to operate as an operating system running within a virtual machine on a **VirtIO-capable
hypervisor**"*, and the same image is meant to run on Cuttlefish in the cloud or on target silicon — plus, per
the March 2026 blog, it *"can be deployed on bare metal for optimal low-latency performance"*. Qualcomm is the
announced "lead scaling partner", offering a "turnkey, pre-integrated AAOS SDV stack on Snapdragon Digital
Chassis" and a Snapdragon vSoC on Google Cloud (CES 2026) — so the practical BSP path for SDV today is
Qualcomm-shaped. Porting cost to a non-VirtIO hypervisor or a different GPU is undocumented publicly.
Development without silicon is real and dated: the prebuilt Android 17 dual-VM Display Safety digital twin
deploys on Google Cloud Workstations "in about 30 minutes".

## 7. Licensing and commercial terms

- AOSP platform, HAL/AIDL definitions, CarService, VSIDL tooling, HAR reference, samples: **Apache-2.0**, free,
  no per-unit fee; `android-latest-release` currently tracks `android17-qpr2-release`. Google's own framing:
  AAOS is "the same codebase… completely free, and open source"
  ([what_automotive](https://source.android.com/docs/automotive/start/what_automotive)).
- **GAS is a separate binary licence** and the AOSP page says the quiet part: "For details and access to latest
  version of GAS applications, **reach out to your Google point of contact**" — i.e. terms are NDA-gated.
  Covered in D24.
- Compatibility artifacts (CDD/CTS/CTS-V) are distributed by Google under their own terms rather than Apache,
  and the emulator/system images under the Automotive SDK / Android SDK terms. The study found no public
  AAOS-specific certification fee schedule; treat any figure quoted in press as unverified.
- **What an OEM must build with no Google participation at all** (bare-AOSP AAOS, the BMW/Audi/Rivian/Hyundai-
  Kia pattern): the whole `IVehicle` implementation and its SOME/IP or vendor-IPC gateway to the vehicle
  network; the CarService overlay/config and `carlauncher`/system UI; the cluster (Cluster 2/DriverUI plus HAR
  PAL); BSP, hypervisor and VM topology; input, audio, power policy; an app store and Maps/voice substitute
  (BMW → Aptoide + Here, per census L10); CTS/VTS self-validation without Google's certification service; and
  OTA. Nothing in AOSP ships an OEM a working vehicle-signal path — the reference VHAL is a fake.

## 8. Adoption evidence

| Claim | Grade | Source + date |
|---|---|---|
| AAOS IVI shipping across GM, Volvo/Polestar, Renault, Honda, Hyundai/Kia, Mercedes, BMW OS9, Audi PPE, Lucid, Rivian, Lotus, Ineos, Togg, Subaru | in-production | census SW-L10-001 + Wikipedia; VHAL/CarService is therefore the widest-deployed vehicle-property API in production cars |
| **Renault Trafic E-Tech electric is the named AAOS SDV production vehicle, "production set to begin in late 2026"** | announced-with-production-date (Google's own claim) | Google Android Developers Blog, 2026-03-24 ("Production Ready: Partnering with Renault"); corroborated by WardsAuto 2026-03-30 and SAE/Mobility Engineering 2026-01-30 |
| Qualcomm = "lead scaling partner" for AAOS, pre-integrated SDV stack, "starting with Android 17" | announced / design-win | SAE Media interview, 2026-01-30 (Contreras, Granger, Duggal quoted) |
| AAOS SDV open-sourced in AOSP | **shipping in AOSP as of Android 17 / 17 QPR2** — the docs now publish VSIDL, SDV Core/Media/IVI targets, samples | source.android.com, read 2026-12-26 |
| uProtocol in a production ECU | **no evidence** | unchanged from pass 1 |

## 9. Lock-in mechanics

1. **Property-ID and area-ID semantics.** `VENDOR` group IDs (0x20000000) are private; a second carline or a
   successor programme inherits an undocumented enum, not a specification. This is where OEM knowledge actually
   accumulates and where it is lost with staff.
2. **Binder + `LargeParcelable` + async request queues** shape the vendor implementation's threading model; a
   real-time-grade signal path (E2E protection, checksums, timeout supervision) has to be built *outside* VHAL
   because VHAL carries no deadline, no error-class and no protection semantics.
3. **CTS/CTS-V + VTS + (optionally) GAS certification** make the platform a gate: leaving means re-doing
   compatibility for every other OS and losing the Play catalogue and the OEM app ecosystem.
4. **The APEX/service-bundle + Orchestrator/Update Manager/VPM model** binds updates to Google's agents and to
   `vsidlc` codegen output layout; migrating off means rebuilding orchestration, comms authorization
   (`permissions.textproto`), telemetry (`StatsPublisher`) and identity/attestation agents.
5. **Tool coupling:** `vsidlc`, Soong build rules, ASfP, Cuttlefish targets. Rust business logic is portable;
   generated middleware is not.
6. Honest counterweight: **the VHAL AIDL file itself is public Apache-2.0**, so the API is not a secret; the
   lock-in is operational (test suites, BSP, GAS), not contractual on the interface.

## 10. Integration risk and known failure modes

- **VHAL is where AAOS projects fail**, and the mechanism is visible in the spec: a flat 32-bit property ID
  space with a type packed into the ID, `MIXED` payloads whose layout lives in a `configArray` comment, and no
  write-status feedback. Every real signal still needs SOME/IP or vendor-IPC plumbing outside Android; the OEM
  ends up writing a gateway per ECU family.
- **Tier-1 evidence that VHAL is an adaptation point rather than an abstraction:** Elektrobit's EB corbos Link
  technical paper (published 2025-04-24, page last modified 2026-11-09) exists to "integrate a production
  quality AUTOSAR SOME/IP protocol stack into the Android framework", and its architecture section is titled,
  tellingly, "**ara::com events and fields as VHAL properties**", with an explicit section on
  "**Constraints imposed by Android**" — i.e. a vendor's answer is to *convert service semantics into property
  IDs* ([elektrobit.com](https://www.elektrobit.com/connect-android-and-autosar-with-elektrobits-eb-corbos-link-technical-insights/)).
  The same document distinguishes itself from AOSP's own message broker/`VmsStorageManager` approaches.
- **Silicon-partner evidence on the fragmentation cost:** Qualcomm VP Mark Granger, 2026-01-30: "When you take
  a look at bringing this OS to, you know, **20, 30, 40 different OEMs** that all utilize, perhaps, Snapdragon
  cockpit solutions, but then go into **different vehicle architectures**, it's quite a challenge."
- **Interface churn risk is now documented, not speculative** (§2): `ISdvGateway` removed within one quarter;
  cluster API 1 → API 2 migration still open; HIDL→AIDL unfinished industry-wide; `vsidlc` system graph
  optional alongside the manual path.
- Bus factor / control: the roadmap, the release baseline, the VHAL property set and the VSIDL grammar are
  single-company decisions inside Google; AOSP gives visibility, not voting rights. Renault being the only
  named SDV vehicle 9 months after the AOSP announcement is a signal about how early this is.

## 11. Alternatives and the actual trade

- **AUTOSAR Adaptive (`ara::com`, AUnit, someip)** — real ISO 26262 lineage, OEM-owned safety case, and per
  pass 1, only low-single-digit vehicle lines and zero published conformance certificates. Trade: you get
  engineering-grade signal semantics and lose the 100k+ Android developer ecosystem and the app catalogue.
- **QNX + Hypervisor ("Q + A")** — the incumbent answer to the exact safety problem §5 exposes; D01 covers the
  certificate evidence. Trade: certified artifacts and small, licensed, vendor-controlled binaries.
- **Kuksa/VSS-based Linux stack (AGL, COVESA; cross-ref D22/D23)** — service- and signal-tree oriented,
  Apache/MPL, genuinely open, but no production cockpit of comparable size and no app ecosystem.
- **The honest axis:** AAOS wins on application ecosystem, developer supply, update granularity (APEX), and now
  a cloud digital-twin workflow; it loses on functional safety (nothing certified ships from Google), on
  determinism/deadlines, and on the fact that the vehicle-signal model is a company roadmap rather than a
  standards body's.

## 12. Open questions / census conflicts

**Against census SW-L05-035 (all are upgrades, not attacks):**
1. The record's version field says "VHAL moved to AIDL in Android 13 and higher" but stops there. It should
   carry the **V1→V4 ladder** (Android 13/14/15/16) and the fact that Android 16's V4 added the dynamic
   supported-value APIs. Suggested replacement string: "VHAL AIDL V4 (Android 16); HIDL 2.0 deprecated and
   still supported; `android-latest-release` = `android17-qpr2-release`, read 2026-12-26".
2. `certification: ["no ISO 26262 certification for AAOS itself; Google's safety story is the split with a
   certified guest/QNX or with a safety monitor"]` — the second half is now documented and more specific: the
   **safety monitor reference implementation is explicitly *not* ASIL certified** and the OEM must certify its
   own; the only ISO 26262 claim in Google's own docs is **TCL-3 for the code generator**. Recommend the record
   be reworded so it cannot be read as "Google supplies a safety monitor".
3. `adoption` lists GM/Volvo/Honda/etc. as "AAOS … shipping" — correct for IVI, but the record's `notes`
   ("VSIDL is the most important AAOS-side SDV signal of 2026") understates it: **VSIDL + SDV Core are shipped
   in AOSP with a named production vehicle (Renault Trafic E-Tech, late-2026 SOP)**, which is a design win, not
   a signal.
4. `bsp` names MediaTek/Samsung/Renesas as AAOS SoCs. The study found **no AOSP document listing supported automotive
   SoCs**; those names trace to vendor pages, not to Google. Mark re-check-needed.

**Against the pass 1 L05 finding, re-tested here against public material** (reported in the first census pass, not independently re-verified; the claim quoted: "what actually ships
is AAOS VHAL AIDL plus the VSS/VISS vocabulary that uProtocol itself consumes", i.e. not uProtocol):
- **Half confirmed, half corrected.** uProtocol: still **no** OEM/Tier-1 series-production evidence; confirmed.
  VHAL AIDL shipping: confirmed and it is the widest-deployed vehicle property API. **But the vocabulary that
  rides with the shipped VHAL is *Google's own* `VehicleProperty.aidl` enum plus OEM vendor IDs — not VSS
  names.** VSS/VISS vocabulary ships in a different plane (Kuksa databroker, AGL/SoDeV, vehicle-to-cloud,
  COVESA IFEX tooling — see D22/D23), and where the two meet the mapping was, until September 2026, bespoke.
  **Correction from D22:** vss-tools 6.1 (released 2026-09-17) added a **VHAL exporter**, and COVESA's own
  January 2026 ambassador deck claims the Data area "Harmonizes AOSP vehicle properties with the Vehicle
  Signal Specification". So a COVESA-side, one-directional VSS→VHAL bridge now exists; it is nine months old,
  has no Google-side counterpart, no conformance story, and no evidence of use on a production programme.
- Worse for the "VSS everywhere" framing: Google's **new** signal catalogue (AAOS SDV "Standard Signal
  Catalog", and the telemetry Vehicle Signal Catalog) is **protobuf/VSIDL-based and contains no VSS dependency
  in the documentation the study read**. So the 2026 fight is not open-VSS vs proprietary-XML; it is **VSS tree vs
  Google VSIDL catalogue vs OEM dictionaries**, with uProtocol a distant fourth. Pass 1's sentence should be
  amended to "VHAL AIDL + Google's property/VSIDL vocabulary in the car; VSS/VISS in the data and cloud plane".

**Could not determine from public material:**
- Any HIDL-VHAL removal date; any VHAL property count; any production programme that has completed HIDL→AIDL.
- AOSP/VHAL or GAS **certification fees** and the CTS-V contract terms (NDA).
- Whether Renault's Trafic E-Tech SDV scope includes the cluster/SDV Core or only IVI+services.
- Non-Qualcomm SDV BSP availability (MediaTek/Samsung/Renesas SDV support statements).
- Public VTS/CTS pass statistics or any device register (none exists).

## Sources

Primary (Google/AOSP), all read 2026-12-26:
1. https://source.android.com/docs/automotive/vhal — AIDL/HIDL migration state, "all new features AIDL only".
2. https://source.android.com/docs/automotive/vhal/vhal-interface — VHAL V1–V4 version table, `IVehicle`/
   `IVehicleCallback` methods, VTS test file, LargeParcelable semantics.
3. https://source.android.com/docs/automotive/vhal/property-configuration — property ID bit-packing, `VENDOR`
   group 0x20000000, area types, `MIXED` configArray convention.
4. https://source.android.com/docs/automotive/vhal/hidl-vhal-migration — migration mechanics/type diffs.
5. https://source.android.com/docs/automotive/sdv — SDV capability set, release-baseline policy, Cuttlefish
   targets, Display Safety/telemetry agents.
6. https://source.android.com/docs/automotive/start/releases — AAOS release roles table.
7. https://source.android.com/docs/automotive/start/releases/aaos-26q4 — Android 17 QPR2 / API 37.2, VSIDL
   system graph (`E40F`–`E421`), Health Monitor timeout change, gateway change.
8. https://source.android.com/docs/automotive/sdv/core-areas/vsidl — VSIDL = DSL over protobuf, `vsidlc`,
   APEX packaging, SOME/IP + COVESA `vsomeip` naming.
9. https://source.android.com/docs/automotive/sdv/sdv-system-architecture — VirtIO multi-VM, SDV Core/Media/IVI,
   telemetry DSL, Google-developed components.
10. https://source.android.com/docs/automotive/sdv/display-safety — HAR is a QM process; safety monitor "isn't
    ASIL certified"; ASIL-B *goals*; ISO 26262 TCL-3 code generator; Cluster 1 maintenance mode.
11. https://source.android.com/docs/automotive/sdv/sdv-gateway-on-ivi — VHAL proxy reference implementation;
    `ISdvGateway` removed in 17 QPR2.
12. https://source.android.com/docs/automotive/sdv/workstreams/telemetry/metrics-configuration-generator/vehicle-signals
    — Vehicle Signal Catalog = VSIDL protobuf `FileDescriptorSet`.
13. https://source.android.com/docs/automotive/start/what_automotive — AAOS is AOSP (free/open source); GAS by
    Google point-of contact.
14. https://source.android.com/docs/core/architecture/hidl — HIDL deprecated since Android 10.
15. https://android.googlesource.com/platform/hardware/interfaces/+/refs/heads/android17-qpr2-release/automotive/vehicle/
    — repository branch referenced by the docs (not separately re-fetched here).
16. https://android-developers.googleblog.com/2026/03/Beyond-Infotainment-Extending-Android-Automotive-OS-for-Software-defined-Vehicles.html
    (2026-03-24, Eser Erdem) — AOSP open-sourcing, Standard Signal Catalog, Renault Trafic E-Tech late-2026
    production, Qualcomm CES 2026 collaboration.

Tier-1 / trade press:
17. https://www.elektrobit.com/connect-android-and-autosar-with-elektrobits-eb-corbos-link-technical-insights/
    (pub. 2025-04-24, mod. 2026-11-09) — "ara::com events and fields as VHAL properties".
18. https://www.mobilityengineeringtech.com/component/content/article/54579-ces-2026-qualcomm-expands-partnerships-for-more-snapdragons
    (2026-01-30, Sebastian Blanco; SAE Media, Qualcomm- invited coverage) — Qualcomm lead scaling partner;
    "20, 30, 40 different OEMs" quote; 400 M vehicles with ≥1 Snapdragon Digital Chassis feature.
19. https://www.wardsauto.com/news/google-announces-android-automotive-os-for-software-defined-vehicles-aaossdv/815672/
    (2026-03-30) — trade-press corroboration of the AOSP SDV release and Renault adoption.
20. Census: SW-L05-035 and SW-L10-001 as recorded in `registers/software.csv`; L10-001 as recorded in `registers/entities.csv`.

## Machine-readable summary
```yaml
id: D21
record: SW-L05-035
artifact: "AAOS VHAL AIDL (IVehicle) + VSIDL/AAOS SDV vehicle-data surface"
owner: "Google / AOSP (interfaces); OEM (implementation)"
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "none public — no ISO 26262 certificate for VHAL/AAOS; Google states the safety monitor reference implementation is not ASIL certified (source.android.com Display Safety, read 2026-12-26)"
  - "ISO 26262 TCL-3 claimed for the safety-design-toolchain code generator (vendor claim, no assessor named)"
  - "CTS / CTS-V / VTS conformance only, no public register"
licence_model: "AOSP Apache-2.0 (platform, AIDL, tooling); GAS separately licensed behind NDA; CDD/CTS under Google's compatibility terms"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Any published HIDL-VHAL removal release date?"
  - "Does Renault Trafic E-Tech SDV include cluster/SDV Core or IVI-only?"
  - "Non-Qualcomm SDV BSP availability (MediaTek, Samsung, Renesas)?"
  - "CTS-V / GAS certification fees and contract terms (NDA-gated)?"
  - "Is Google's SDV Standard Signal Catalog related to COVESA VSS at all?"
```
