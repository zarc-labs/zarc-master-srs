# NVIDIA DRIVE AGX platform software — Halos Core (formerly DRIVE OS) — NVIDIA Corporation

**Layer** L05/L06 · **Census records** SW-L05-036 (primary), merged: SW-L06-001; corroborated by SW-L01-020 (GM centralised computing) · **As of** 2026-12-26 · **Confidence** medium-high for access/version facts (primary pages read), low for certification references

## 1. What it actually is

Not a marketing bundle — the thing a developer installs is a **gated SDK tarball + NGC container set that is flashed onto a DRIVE AGX Orin or DRIVE AGX Thor board**, and the software that lands on the board is:

- A **BoT/secure-boot chain with version control and anti-rollback**, plus an authenticated image-update client ("DRIVE Update V3", whose authentication enforcement the docs explicitly describe being *disabled*) — NVIDIA DRIVE OS 7.2.5 docs TOC, "Core Concepts: DRIVE AGX Boot Flow / Version Control and Anti-Rollback", "Embedded Software Components: DRIVE AGX SoC / DRIVE Update V3" [S1].
- A **hypervisor layer (NV Hypervisor)** partitioning the SoC into guest VMs — "Halos Core Linux" and "Halos Core Linux plus QNX", where the QNX variant "adds an NV Hypervisor layer that partitions IGX into isolated virtual machines: a Linux VM for AI and application workloads, and a QNX VM for safety-critical functions" [S3].
- A **safety plane**: the Functional Safety Island (FSI) and a separate Safety MCU (SMCU) running their own RTOS firmware, and the **Safety Extension Package (SEP)** service "a collection and dispatch mechanism for hardware errors to the FSI and Safety MCU (SMCU), including FSI and SMCU reference firmware, an Error Propagation Layer (EPL), and the Edge Safety Link safety protocol" [S3].
- A **sensor/CV plane**: NvMedia (camera sensor model, video imaging stack, ISP/PVA) and the **NvSci family (NvSciCore/NvSciBuf/NvSciSync/NvSciIpc/NvSciStream)** which *is* the in-vehicle middleware in this stack — NVIDIA's own words: the SDK "combines libraries for sensor integration, image processing, AI acceleration, and low-overhead interprocess communication" [S2].
- An **AI plane**: CUDA, cuDNN, TensorRT; and an optional algorithm plane, **DriveWorks** (`dw*` APIs), which the 2026 pages still list as a current resource, not a deprecated one [S2].
- **Board/platform configuration**: PCT (Platform Configuration Tables), device tree, "Custom Board Cloner Tool – Adding Support for a New Hardware Platform in DriveOS", GPU memory carveout tuning, IVC queue configuration [S1].

Naming, precisely: **"NVIDIA DriveOS has been renamed to NVIDIA Halos Core"** (stated on the DRIVE documentation index [S4]); Halos Core "is the next generation of NVIDIA DriveOS and certified to automotive safety standards" [S3]; Halos Core for AGX "is the automotive operating system for NVIDIA DRIVE AGX and the foundation of NVIDIA Halos OS" [S2]. Halos is therefore an **umbrella** (platform / Halos OS / Halos Core / Halos Applications / ecosystem inspection), and NVIDIA is extending the same AV safety stack to robotics via IGX Thor, where "Robotics middleware and Halos Infra tools are available but not yet for safety applications" [S3] — the honest read of what is and is not safety-relevant in the family.

## 2. Version and release reality

| Evidence | What it shows |
|---|---|
| DRIVE OS 6.0.4 / 6.0.5 / 6.0.6 Linux SDK docs, plus a 6.0.7 early-access thread (forum, 2026-08) | Orin train is alive and still getting point releases in 2026 |
| DRIVE OS 7.2.5.1 "Linux SDK Early Access Developer Guide", page footer "Last updated on **Nov 23, 2026**", "Copyright © 2024-2026", stamped **"For test and development only."** | Thor train is at *early access*, not GA, on the public doc path [S1] |
| Forum thread "Drive AGX Thor Product Compability Notice refers to DriveOS 7.0.5.1 required for latest kit HW" (2026-08-25) | SDK version is bound to board/HW revision via Product Compatibility Notices — a *hard* constraint on programme timing |
| Docs index still lists both DriveOS and Halos Core titles; the rename is announced in a "Note:" line, not in the version tree | Branding moved faster than the artefacts; the SDK you download is still versioned as DriveOS |

Cadence is roughly 2-4 SDK releases per year per SoC train, i.e. **faster than an automotive V-cycle but gated behind early access**, so programmes sit on one version for 18-36 months and then take a 6.0 → 7.2 migration as a programme milestone (wave 1 said the same; nothing found that contradicts it). The deprecation actually in flight is not DriveWorks but the **older NvStreams transport** (NvSciStream is its successor) — see §12 for the conflict with wave 1's wording.

## 3. Interfaces a developer touches

Standard-conformant surface (portable in principle): POSIX/Linux userspace, Vulkan SC (the docs carry a "Vulkan SC Performance Optimization" page), device tree, EFI-less standard Arm boot concepts, Docker/NGC containers host-side, GDB/Nsight for debug.

Proprietary surface (this is where the code goes):
`NvSciCore / NvSciBuf / NvSciSync / NvSciIpc / NvSciStream` (zero-copy buffer + sync + IPC semantics), `NvMedia` (NvMediaIEP/2D/3D, sensor driver model, host/camera processor split), `PVA` runtime, `CUDA` / `cuDNN` / `TensorRT` engine build against the specific GPU generation, `dw*` DriveWorks functions (`dwCameraModel`, `dwVehicleModel`, `dwSFA`, `dwPathPlanner`, `dwCortex` …), the SEP / Error Propagation Layer / **Edge Safety Link** safety-IPC protocol, FSI + SMCU reference firmware hooks, hypervisor and PCT configuration files, IVC queue config, DRIVE Update V3 client. [S1][S2][S3]

There is **no `ara::com`, no SOME/IP, no DDS-native service layer** in this enumeration — wave 1's finding that NVIDIA supplies the middleware as a silicon accessory is confirmed by the interface list itself: the only in-vehicle data plane NVIDIA documents is NvSci plus its own safety protocol.

## 4. Standards and conformance

- Claimed on the product page: "Complies with **ASPICE, ISO 26262, and ISO/SAE 21434**" [S2] — an unqualified self-declaration; no ASPICE class, assessment body, or date is published anywhere on the public pages examined.
- Certification wording, verbatim: "Halos Core builds on DriveOS QNX safety configurations that **TÜV SÜD certified as ASIL-D conformant under ISO 26262**" [S2]. Note the sentence structure: the certified artefact is the **DriveOS QNX safety configuration** (the pre-Halos artefact), and the claim is *conformance to ISO 26262*, not a product certificate.
- The Halos AV page shifts the claim to process: "**TÜV SÜD certified the core NVIDIA hardware and software process to Automotive Safety Integrity Level (ASIL) D**" [S5] — a process certification, not a software-element certification.
- The robotics blog generalises further: "Third-party assessments by **TÜV SÜD and TÜV Rheinland** confirm compliance across both domains", and cites "**30+ certificates and assessment reports issued**" without listing any of them [S3].
- Hardware-side claim for the Thor/IGX generation: "IEC 61508 **SIL 3 capable** Safety Island (FSI)", "IEC 61508 **SC 3** systematics", ">22,000 safety mechanisms", "over 21 billion safety transistors assessed", "over 7 million lines of safety-assessed code" — all vendor-reported aggregates with no external register [S3].

**Verdict on the campaign's #1 gap:** assessor names are public (TÜV SÜD, TÜV Rheinland); **certificate/report numbers and issue dates are not public, and none was found.** NVIDIA claims *certified process* + *ASIL-D conformant QNX safety configuration*; it does not publish, and this pass could not locate, a certificate reference for the artefact a buyer would inherit. Treat "Halos Core is ASIL-D certified" as **unsupported**; "the DriveOS QNX safety configuration was certified ASIL-D conformant by TÜV SÜD per NVIDIA" is what the evidence supports.

## 5. Certification and safety posture

What is plausibly in the safety case vs what the customer owns:

| Element | Status per public material | What the customer inherits |
|---|---|---|
| DRIVE OS / Halos Core **QNX safety configuration** | TÜV SÜD "ASIL-D conformant" claim [S2]; no cert ref | Safety-manual assumptions for the QNX guest; the *configuration*, not an off-the-shelf certified OS — the OS itself is QNX OS for Safety, licensed separately (see below) |
| **Linux with Safety Extensions** | "provides hardware diagnostics, error detection, and reporting to support system-level safety monitoring" [S2] — explicitly a *support* mechanism, not a certified OS | Full responsibility for qualifying the Linux partition, or decomposing it against the QNX/FSI island |
| **FSI / SMCU firmware, SEP, EPL, Edge Safety Link** | Delivered as reference firmware/services [S3]; no public certificate | Integration + timing/DFA evidence; Freedom-from-Interference arguments ("SMMU in CCPLEX and GPU, GFX execution watchdog, hardware context switch in GPU, NOC firewalls, clock/voltage/thermal monitors" [S3]) |
| **SoC hardware** | FMEDA-type claims quoted as aggregates (22,000 safety mechanisms, DC figures) [S3] | FMEDA report itself is not public — request under NDA |
| **Development process** | TÜV SÜD ASIL-D process certification [S5] | Process cert does not transfer to the OEM's function safety case |

Two structural points a buyer must plan around: (1) the safety documentation is deliberately gated — "An application note describing the use of IGX and Halos OS in the context of safety is **available under NDA**" [S3], and detailed architecture documentation is "available for registered developers through the NVIDIA developer portal" [S3]; you cannot pre-qualify the safety argument before signing. (2) A second vendor sits inside the certified artefact: the DRIVE OS QNX SDK "includes a Blackberry® QNX® patch set file generated by using the Export feature of the Blackberry® QNX® Software Center", and install instructions say to fetch SDP packages from the QNX Software Center [S6] — i.e. **a QNX/BlackBerry licence relationship is required on top of the NVIDIA programme**. Cross-reference D01 (QNX OS for Safety 8.0 was announced as integrated into DRIVE AGX Thor in 2025-08/10 and into IGX Thor on 2026-04-20) — this dossier does not duplicate the QNX certification record.

## 6. Hardware and OS reach

- **Silicon**: DRIVE AGX Orin (production train, 6.0.x), DRIVE AGX Thor / Thor-X / Developer Kits (7.x train), and the same Halos Core on **IGX Thor** for robotics/edge [S1][S3]. aarch64 only; the *safety* configuration has no x86 target, host-side work runs in x86 containers.
- **Guests**: Linux (Ubuntu-based rootfs built with the SDK's filesystem tools), QNX, FreeRTOS on the FSI/SMCU; NVIDIA lists the safety-OS ecosystem partners as **BlackBerry/QNX, Acontis (EtherCAT/FOE) and AWS FreeRTOS (safety certification bundle as part of Halos OS)** [S3].
- **Board bring-up is a real cost item**: PCT files, device tree, "Custom Board Cloner Tool", validated memory (UFS/DDR) lists, GPIO/I2C indexing pages and "Asymmetric Boot Chain for Linux" appear in the public TOC, but the production detail sits behind the developer-programme login [S1].
- **Moving off NVIDIA silicon** means re-porting: sensor pipeline (NvMedia→vendor ISP), IPC (NvSci→ara::com/iceoryx/DDS+SHM), inference deployment (TensorRT→other runtime), and the entire safety argument (FSI/SEP → a different lockstep island). Nothing in the SDK is hardware-portable by design: "portability: zero outside NVIDIA silicon" (wave 1, SW-L06-001) is confirmed by the interface list rather than by vendor statement.

## 7. Licensing and commercial terms

Access, in NVIDIA's own words:
- "Access to the NVIDIA DRIVE AGX Developer Program is available to companies and research institutions who have the appropriate **agreements on file with NVIDIA and have been invited to participate in the Program**. Please contact your NVIDIA Representative … to ensure necessary agreements have been signed before requesting to join." [S7]
- Acceptance requires: a **corporate or university email** login, "the necessary agreements on file with NVIDIA", and that you "**be developing autonomous vehicle applications**" [S7].
- Downloads: "By downloading or using the software and materials, you agree to the **NVIDIA Automotive Software License Agreement for Development on NVIDIA SoC**" [S8] — a *development* licence, and the public Thor docs are stamped "For test and development only" [S1]. Production rights are a separate commercial construct (a DRIVE AGX supply/partner agreement), not a published SKU.
- The robotics-generation equivalent is an explicit **waitlist**: "Register for NVIDIA Halos Core early access" [S3].

Source availability: **no source is published for the safety stack, NvSci, NvMedia, DriveWorks or the FSI/SMCU firmware.** Linux kernel/BSP sources and rootfs build inputs are shipped *inside* the gated SDK (so GPL obligations are met by delivery, not by a public repo). Public GitHub exists only for the periphery — e.g. `NVIDIA/halos-outside-in-safety` (blueprint), `NVIDIA/DL4AGX` (deep-learning-for-AV samples) — which is a useful signal: **the community surface is samples, the platform is behind agreements.**

Redistribution: not permitted outside the licence; the SDK is delivered as prebuilt images plus signed filesystems. Pricing: entirely NDA-gated (expected per SHARED-2 §"measured access facts"); dev-kit availability is itself partner/sales-gated rather than cart-checkout.

**What the Halos rebrand actually changes for a developer: as far as public material shows, nothing.** The programme is still "DRIVE AGX SDK Developer Program", the licence is still the Automotive Software Licence Agreement for Development, the docs still version as DriveOS 6.0.x/7.2.5, and the only functional deltas announced are (a) a Halos OS umbrella that adds the inspection/ecosystem layer (Halos AI Systems Inspection Lab, "ANAB-accredited inspection pathway with 43 ecosystem members: 16 AV, 23 robotics, 4 spanning both" [S3]) and (b) extension of the same stack to IGX Thor robotics. The rebrand is a **safety-brand and cross-domain move, not a licensing liberalisation** — that is the finding wave 2 should record against the "Halos changes access" hypothesis.

## 8. Adoption evidence (each claim graded)

| Programme | Claim | Grade (announced / shipping / programme-confirmed by named OEM) |
|---|---|---|
| **Mercedes-Benz CLA** | "NVIDIA DRIVE AV Software Debuts in All-New Mercedes-Benz CLA. Production launch of enhanced level 2 driver-assistance system in the US this year" (NVIDIA blog, 2026-01-05) | **Programme-confirmed by a named OEM; in production ramp 2026.** Strongest Halos/DRIVE-stack adoption datapoint found — and it is the full AV software stack, not just silicon |
| Mercedes-Benz (robotaxi/Hyperion extension) | "Mercedes-Benz and Nvidia extend strategic technology partnership … will utilize Nvidia's Hyperion compute and sensor architecture" (2026-10-20) | **Announced** (both principals, no SOP given) |
| **Bosch** | "Bosch To Integrate NVIDIA DRIVE AGX Thor Into Next …" (Bosch press portal, 2025-09-30) | **Announced Tier-1 design win** — no named vehicle/SOP |
| **General Motors** | GM release "GM unveils centralized vehicle computing platform for electric and gas-powered vehicles" (2025-10-22); the NVIDIA basis is carried in wave 1 via press (SW-L01-020, source = InsideEVs) | **Announced, ~2028 vehicles; NVIDIA attribution is press-sourced, not verified in GM's own release text** — see §12 |
| **Jaguar Land Rover** | "Starting in 2025, all new Jaguar and Land Rover vehicles will be built on the NVIDIA DRIVE software-defined platform" (NVIDIA + JLR joint release, 2022-02-16) | **Announced — and now a 4-year-old forward-looking claim with no public production confirmation found; treat the 2025 target as missed/undefined** |
| **Valeo** | "Together with NVIDIA we have just announced at NVIDIA GTC Berlin a strategic initiative to integrate the NVIDIA DRIVE AGX Thor SoC" (Valeo post; NVIDIA GTC Berlin = Nov 2025) | **Announced** |
| **BYD / Geely / XPeng / GAC Aion Hyper** | BYD "will use Nvidia's Drive Thor chips" + expanded collabs (SCMP 2024-03-19; ChinaDaily 2026-03-18) | **Announced by OEM/vendor; wave 1's L06 records carry ZEEKR 7X with Thor-U and Geely Galaxy dual Thor-U as the nearer-to-production subset** |
| Robotaxi (Uber, WeRide, Nuro, Bolt, Lycra; Halos inspection lab members) | NVIDIA CES/GTC releases; "43 ecosystem members" in the Halos AI Systems Inspection Lab [S3] | **Announced / ecosystem-level, not vehicle design wins** |
| Wave 1's list (JLR, Xpeng, Nio, Li Auto, BYD, Lucid, Mercedes) on the product page | SW-L05-036 `adoption` | **Vendor-announcement grade only** — the census did not attach dates/SOPs; none of them is a *Halos Core SDK* adoption signal specifically |

Rule of thumb that survived research: **NVIDIA names "programmes" at three different depths** — chip (Thor on a vehicle), platform (DRIVE AGX + Hyperion), and stack (DRIVE AV software). Only the Mercedes CLA entry evidences the stack, and only ZEEKR/Geely entries evidence a production vehicle with a named trim. Nothing found implies OEM-published SDK adoption.

## 9. Lock-in mechanics

Ranked by what actually binds, with the mechanism named:

1. **CUDA/TensorRT deployment** — engine files are built for a GPU generation; an AD software graph written against CUDA + NvSci zero-copy has to be re-expressed, not recompiled. NVIDIA's own pitch is the lock-in: "Camera frames are directly loaded into GPU memory … Supports NvStreams for efficient data transport, with zero-copy data transfer between hardware accelerators" [S2].
2. **The IPC/buffer contract** — NvSciBuf/NvSciSync/NvSciStream has no AUTOSAR-standard equivalent in the stack, so switching means replacing the transport under every perception node.
3. **Inherited safety evidence** — the certified QNX safety configuration, the FSI/SMCU firmware and the SEP/EPL error paths are the cheapest part of a customer safety case; leaving NVIDIA means re-qualifying them elsewhere. This is the subtle one: **lock-in via the safety argument, not via the API.**
4. **Config formats and generation tooling** — PCT, IVC queues, device tree, "Custom Board Cloner", carveout profiles; every production board is described in NVIDIA-only artefacts [S1].
5. **Update/security chain** — anti-rollback + DRIVE Update V3 authentication are tied to NVIDIA signing, and key/OTP policy is NVIDIA-side, so an OEM cannot easily take its own update path on the same silicon (cross-reference D28 for the boot-chain generalisation).
6. **NDA-gated documentation and FAE-dependent bring-up** — the safety application note is under NDA [S3]; this prevents third-party integrators from quoting a port realistically, which entrenches the incumbent integrator.
7. **Licence/programme gating of the *evaluation* path** — you cannot legally try the platform without agreements on file, so competitive evaluations get skipped rather than run [S7].

No credible public migration-cost estimate was found (single-source consulting blogs only); stating one would be invention.

## 10. Integration risk and known failure modes

- **Early-access economics**: the current Thor docs are Early Access and stamped "For test and development only"; programmes that design-win a Thor generation inherit SDK churn. Compatibility notices pin SDK ↔ board HW revisions (forum, 2026-08-25).
- **Version migration is the programme critical path** (6.0 → 7.2): API renames, NvStreams→NvSciStream, TensorRT engine rebuilds, rootfs/PCT rework, and re-running the safety argument on the new configuration.
- **Double-vendor dependency** on NVIDIA + BlackBerry/QNX (and Acontis/AWS in the robotics variant), each with its own account, patch set and licence.
- **No public defect visibility**: no public bug tracker, no release-notes PDF for the safety configuration, and the "30+ certificates" are not enumerable — diligence has to be done in the room, not from documents.
- **Naming collisions** that mislead procurement: Halos OS / Halos Core / Halos Applications / Halos Infra / Halos CS / Halos Ultra / DRIVE AGX / DRIVE Hyperion / DRIVE AV, plus "NVIDIA Halos for Robotics" on IGX Thor. Documents that say "Halos" may mean the OS, the safety umbrella, or the inspection programme.
- Practitioner-reported failure modes concentrated on board bring-up, memory validation and camera pipeline (CIS/serializer) issues rather than on the OS core — consistent with the docs' emphasis on validated memory lists and the Custom Board Cloner tool.

## 11. Alternatives and the actual trade

- **Qualcomm Snapdragon Ride** (D26): the same bundling strategy (SDK + Safe OS + hypervisor + QNN runtime) with better cockpit/ADAS integration cost and China volume, weaker AI-toolchain pull. Axis of choice: CUDA ecosystem + Thor density vs mixed-criticality Flex parts + price/volume.
- **TI TDA4 / Mobileye EyeQ / Horizon J6 (China) with your own middleware** (Vector MICROSAR Adaptive, ETAS RTA-VRTE, EB corbos AdaptiveCore, Eclipse S-CORE): keeps middleware sourcing freedom and an AUTOSAR-portable service layer, but you own the OS qualification and the IPC safety argument that NVIDIA hands you.
- **In-house Linux + safety island + QNX/INTEGRITY guest** (D01/D02): maximum control, and the realistic path for OEMs that refuse the SDK gate, at the cost of building SEP-equivalent error handling themselves.
- Honest assessment: NVIDIA wins where the workload is GPU-dense AI on a *programme that accepts a single vendor for OS+middleware+runtime*, and where inheriting the certified QNX configuration shortens the safety case. It loses where export/price/China-supply or multi-source middleware strategy dominates, and where an OEM's governance model forbids NDA-gated safety evidence.

## 12. Open questions / census conflicts

Open questions (not determinable from public material):
1. Certificate/report references and dates for the TÜV SÜD ASIL-D-conformant QNX configuration and the ASIL-D process certification — would require the NVIDIA safety-relation deck under NDA or a TÜV SÜD press entry.
2. Whether **production** (non-"test and development") Halos Core images exist for AV in Dec 2026, or whether AV production still runs DRIVE OS 6.0.x-style binaries — only the developer portal / a production agreement answers this.
3. Whether the Halos rebrand changes any *contractual* scope (new agreement vs same DRIVE AGX agreements) — no delta published; nothing found to support "Halos opened the SDK".
4. Which named OEM has adopted **Halos OS** as such (vs DRIVE AGX silicon) — none found.
5. FMEDA / diagnostic-coverage reports for Thor FSI — asserted by aggregate; report not public.

Census conflicts to record against wave 1 (no lane file was edited):
- **SW-L05-036 `apis`**: lists "NvStreams (deprecated predecessor)". The 2026 Halos architecture figure lists **NVStreams as a component of Halos Core** [S3], and the DRIVE OS page still promotes "Supports NvStreams for efficient data transport" [S2]. "Deprecated" is not supported by current NVIDIA pages; Wave 1's own L06 note ("DriveWorks was not the successor and is not deprecated in the 2026 pages") generalises to NvStreams too.
- **SW-L05-036 `owner_id` is null** while **SW-L06-001 points at L06-001** for the same artefact — the two records should canonicalise to one entity id, and the *product* record should live in L06 (silicon-bound stack) with L05 keeping the middleware aspect.
- **SW-L01-020 (GM)**: source is a secondary article; the **primary GM release is dated 2025-10-22** and its headline does not name NVIDIA. "GM centralised computing on NVIDIA" should be carried as *announced, NVIDIA attribution press-sourced*.
- **SW-L05-036 `certification`** phrase "TUV SUD certified DriveOS QNX safety configuration as ASIL-D conformant to ISO 26262 (per NVIDIA's own product page)" is accurate *as a claim*, but the record's `confidence: high` overstates it — recommend medium pending a certificate reference, per SHARED-2 §4.
- Wave 1's L05 note "contributes to ROS 2 (ros2_drive) but not to AUTOSAR Adaptive": the ROS 2 contribution was not re-verified in this pass; **no AUTOSAR conformance publication for Halos Core was found**, so the census's `standards[]` entries should be labelled *vendor process claims* rather than conformance items.

## Sources

Primary (NVIDIA, dated):
- [S1] NVIDIA DriveOS 7.2.5.1 Linux SDK Early Access Developer Guide — index/TOC (boot flow, FSI/MCU, anti-rollback, PCT, DRIVE Update V3, Vulkan SC; footer "Last updated on Nov 23, 2026", "For test and development only") https://developer.nvidia.com/docs/drive/drive-os/7.2.5/public/drive-os-linux-sdk-ea/index.html
- [S2] NVIDIA Halos Core (formerly DriveOS) product page https://developer.nvidia.com/drive/os
- [S3] "Inside NVIDIA Halos for Robotics: A Full-Stack Functional Safety System for Physical AI", NVIDIA Developer Blog, **2026-06-22** (Halos Core = next gen DriveOS; Linux / Linux+QNX configs; SEP, EPL, Edge Safety Link; SIL 3 capable FSI; NDA application note; early-access registration; QNX/Acontis/FreeRTOS partners; 30+ certificates claim) https://developer.nvidia.com/blog/inside-nvidia-halos-for-robotics-a-full-stack-functional-safety-system-for-physical-ai/
- [S4] NVIDIA DRIVE Documentation index — "Note: NVIDIA DriveOS has been renamed to NVIDIA Halos Core"; DRIVE OS 6.0.6 release notes listed https://developer.nvidia.com/drive/documentation
- [S5] NVIDIA Halos — Full-Stack Safety for Robotaxis and Autonomous Vehicles — "TÜV SÜD certified the core NVIDIA hardware and software process to ASIL D" https://www.nvidia.com/en-us/ai-trust-center/halos/autonomous-vehicles/
- [S6] DRIVE OS 6.0.6 QNX configuration docs — "The DRIVE OS QNX SDK includes a Blackberry® QNX® patch set file generated by using the Export feature of the Blackberry® QNX® Software Center" https://developer.nvidia.com/docs/drive/drive-os/6.0.6/public/drive-os-qnx-installation/common/topics/installation/drive-os-qnx-setup/setup-drive-os-qnx.html
- [S7] NVIDIA DRIVE AGX SDK Developer Program — eligibility/agreements/invitation terms https://developer.nvidia.com/drive/agx-sdk-program
- [S8] NVIDIA DRIVE Downloads — "you agree to the NVIDIA Automotive Software License Agreement for Development on NVIDIA SoC" https://developer.nvidia.com/drive/downloads
- DRIVE OS 6.0.4 Getting Started archive https://developer.nvidia.com/docs/drive/drive-os/archives/6.0.4/linux/sdk/common/topics/intro_sdk/GettingStarted1.html
- "For Robotaxis, Safety Must Be Built In, Not Bolted On", NVIDIA blog, 2026-06-10 https://blogs.nvidia.com/blog/halos-os-robotaxi-safety/
- Public peripheral repos: https://github.com/NVIDIA/halos-outside-in-safety ; https://github.com/NVIDIA/DL4AGX

Programme sources (dated):
- Mercedes CLA / DRIVE AV debut, NVIDIA blog 2026-01-05 https://blogs.nvidia.com/blog/drive-av-software-mercedes-benz-cla/
- Mercedes-Benz–NVIDIA extended partnership, 2026-10-20 https://www.wardsauto.com/news/mercedes-benz-and-nvidia-extend-strategic-technology-partnership/833391/
- Bosch to integrate DRIVE AGX Thor, 2025-09-30 https://us.bosch-press.com/pressportal/us/en/press-release-28736.html
- JLR–NVIDIA partnership, NVIDIA 2022-02-16 https://nvidianews.nvidia.com/news/jaguar-land-rover-announces-partnership-with-nvidia ; JLR https://media.jlr.com/corporate/en-us/news/2022/02/jaguar-land-rover-announces-partnership-nvidia
- GM centralized vehicle computing platform, 2025-10-22 https://news.gm.com/home.detail.html/Pages/news/us/en/2025/oct/1022-SDV-GM-centralized-vehicle-computer-platform-electric-gas-vehicles.html
- NVIDIA DRIVE safety milestones (TÜV SÜD ISO 26262 statements), 2023-04-20 https://blogs.nvidia.com/blog/nvidia-drive-safety-milestones/
- China OEM Thor adoption, SCMP 2024-03-19 https://www.scmp.com/business/china-business/article/3255916/ ; ChinaDaily HK 2026-03-18 https://www.chinadailyhk.com/hk/article/630702
- QNX OS for Safety integrated in DRIVE AGX Thor (2025-08-26) https://www.moomoo.com/news/post/57622760/qnx-os-for-safety-integrated-in-nvidia-drive-agx-thor ; QNX–NVIDIA IGX Thor collaboration 2026-04-20 https://qnx.software/en/press-release/2026/qnx-and-nvidia-deepen-collaboration-to-advance-safety-critical-edge-ai-across-robotics-medical-and-industrial-systems
- Forum: DRIVE AGX Thor Product Compatibility Notice / DriveOS 7.0.5.1, 2026-08-25 https://forums.developer.nvidia.com/t/drive-agx-thor-product-compability-notice-refers-to-driveros-7-0-5-1-required-for-latesst-kit-hw/381246
- Forum: DRIVE developer-programme agreement friction, 2019-10-25 https://forums.developer.nvidia.com/t/how-to-sign-agreements-with-nvidia-to-get-access-to-drive-agx-program/83857

## Machine-readable summary
```yaml
id: D25
record: SW-L05-036
artifact: NVIDIA Halos Core (formerly DRIVE OS) for DRIVE AGX
owner: NVIDIA Corporation
buildable: conditional
evidence_grade: A
cert_refs_found: ["TUV SUD - DRIVE OS QNX safety configuration 'ASIL-D conformant' ISO 26262 (assessor named, no certificate number or date published)", "TUV SUD - NVIDIA hardware/software process certified to ASIL D (no public reference)", "TUV Rheinland - process/robotics assessments claimed by NVIDIA, no reference", "none public for Linux with Safety Extensions"]
licence_model: "proprietary gated SDK; NVIDIA Automotive Software License Agreement for Development on NVIDIA SoC; DRIVE AGX SDK Developer Program by invitation with agreements on file; safety application note under NDA; no source for safety stack"
adoption_grade: in-production
lock_in: high
open_questions:
  - "Certificate/report numbers and dates for the TUV SUD ASIL-D claims"
  - "Does a production (non-EA) Halos Core image exist for AV as of 2026-12?"
  - "Did the Halos rebrand change any licence or access terms? No public delta found"
  - "Which named OEM has adopted Halos OS (not DRIVE AGX silicon) as such?"
  - "Thor/IGX FSI FMEDA and diagnostic-coverage report availability"
```
