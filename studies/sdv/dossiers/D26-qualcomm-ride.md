# Snapdragon Ride platform software (Ride Safe OS / Ride SDK / ASDK) — Qualcomm Technologies

**Layer** L05/L06 · **Census records** SW-L05-037 (primary), merged: SW-L06-003 + SA8775P-class silicon record · **As of** 2026-12-26 · **Confidence** medium-high on access/interfaces (vendor primary docs read in full), low on certification (no public assessor or certificate reference exists to read)

> Read this dossier next to `D25-nvidia-drive-halos.md`. The two records encode the same pass 1 thesis — "the middleware layer is being swallowed into the SoC" — but Qualcomm is the *more* closed of the two on the safety claim and the *less* closed on documentation. Getting that asymmetry right is the point of the file.

## 1. What it actually is

There is no single product called "Snapdragon Ride software". Qualcomm's naming runs on four independent axes, and the census records mix them:

| Name | What it denotes | First public use / evidence |
|---|---|---|
| **Snapdragon Digital Chassis** | Portfolio umbrella (cockpit + ADAS + connectivity + V2X) | Qualcomm Auto Investor Day, Sep 2022 deck: "Snapdragon Digital Chassis is a product of …" — the same slide lists "Snapdragon Ride Safe hypervisor / Snapdragon Ride Safe OS / Snapdragon Ride middleware, tools, SDK, libraries" |
| **Snapdragon Ride** | The ADAS/AD *brand* covering SoC + software | Press release 2020-01-05: "The Snapdragon Ride SoCs and accelerator are designed for functional safety ASIL-D systems" |
| **Snapdragon Ride SDK** | The developer kit; documentation bundle **80-63195-3**, "a key pillar of the Snapdragon® Digital Chassis™ solution" | docs.qualcomm.com, *Last Published: Jun 10, 2024* |
| **Ride Flex / Ride Pilot / Ride Elite / "Supreme Edition"** | Ride Flex = merged cockpit+ADAS SoC generation (SA8650P/SA8775P-class and later); Ride Pilot = the turnkey AD software *system* Qualcomm sells to an OEM (BMW co-development); Elite/Supreme Edition = 2026 China-facing commercial naming | SDK doc (2024-06-10) names the "Snapdragon Ride 3.0 Automotive Reference Platform"; BMW release 2025-09-05 names Ride Pilot; Qualcomm CES press note 2026-01-05 names "dual Snapdragon Elite (SA8797P)"; Gasgoo 2026-06-10 names "Snapdragon Automotive Platform Supreme Edition" |

The software layer itself, per Qualcomm's own public documentation, is:

- **Boot / system safety manager.** "A system safety manager to ensure ISO 26262 compliance for applications" is listed as a *hardware block* of the Ride SoC in `snapdragon_ride_platform.md` (2024-06-10). This is the SEooC anchor: the safety argument is presented as silicon-plus-manager, not as a certified OS.
- **Hypervisor + "Safe OS".** Named only in the Sep 2022 investor deck ("Snapdragon Ride Safe hypervisor", "Snapdragon Ride Safe OS"). The 2024 public SDK documentation never uses either phrase; instead it tells you that you need **"Appropriate QNX and Qualcomm Technologies, Inc. licenses/agreements"** (`sr_getting_started.md`, 2024-06-10) and that the ADAS sample libraries live **"in the QNX repository"** (`platform_core_sdks.md`, 2024-06-10). Read together: the safety guest in the shipping SDK is **QNX**, and the "Ride Safe OS" phrase is roadmap/deck vocabulary whose current product identity is **not determinable from public material**.
- **Core SDKs** (`platform_core_sdks.md`, 2024-06-10): **EVA 3.0** ("Engine for Visual Analytics (EVA) for Automotive QNX v3.x Programming Guide" — optical flow, depth-from-stereo), **QCarCam Functional Safety (FuSa) API Reference**, **Qualcomm Camera Driver (QCD) User Guide**, **ADAS library samples**, and **FastADAS**, described verbatim as *"a safety-certified library designed to allow your platform and ADAS systems to operate at peak efficiency and minimum latency."*
- **AI runtime:** Qualcomm AI Engine Direct / QNN (+ legacy SNPE) — the only public path to the Hexagon NPU.
- **Middleware / pub-sub and inter-VM transport:** exists (SW-L06-003 description) but **no public API names**; the vendor's own naming of the service layer is behind the portal.
- **Tools:** **Snapdragon Ride SDK Console**, included in the SDK download; cloud retraining loop ("The DNN used in the device can be uploaded to the cloud for faster training. After that, the newly retrained networks can be redeployed to the device from the cloud", `snapdragon_ride_platform.md`).

**Census correction that matters:** the record-level framing "Ride Safe OS" as a shipping, certifiable artefact overstates what is public. What is public is a QNX-centric SDK with a "safety-certified library" claim attached to one of its components.

## 2. Version and release reality

No public version train. What can be pinned:

| Artefact | Version evidence | Date | Note |
|---|---|---|---|
| Snapdragon Ride SDK guide, bundle **80-63195-3** | "Last Published: Jun 10, 2024" on every topic page | 2024-06-10 | The public doc set is **~18 months stale** relative to the SA8397P/SA8797P silicon it nominally supports. Real release notes are inside createpoint. |
| EVA | "EVA … for Automotive QNX **v3.x**" | 2024-06-10 | Major-version reference only; no per-release notes public. |
| Reference platform | "Snapdragon Ride 3.0 Automotive Reference Platform Hardware/User Guide" | 2024-06-10 | Pointers go to `developer.qualcomm.com/software/digital-chassis/snapdragon-ride/tools`, not to a versioned changelog. |
| Silicon generations | SA8650P, SA8775P, SA8255P (Ride Flex class); SA8397P, SA8797P (2025–2026 "Elite" class) | 2026-12-26 | SW-L06-003 `bsp` list. The 8397/8797 generation has **no public Ride SDK documentation at all** as of this date — only press material. |
| Naming of the chassis product | "QAM9000P" appears as the 200-TOPS thermal design point in the reference-platform table | 2024-06-10 | A board/module part name that does not appear in the SoC naming scheme — evidence the BOM-level identity is opaque. |

Structural facts worth stating plainly:

- **No public PCN/product-change-notice page for the Ride SDK** (NVIDIA at least publishes a DRIVE SDK PCN index). **No public security-advisory feed mapped to Ride SDK builds.** For an OEM's ISO 21434 / GB 44495 obligation this is a concrete gap, not a stylistic one.
- **No public semver, no public download index, no public EOL policy.** A developer cannot determine, without a portal agreement, which SDK build corresponds to which SoC revision — so an "is this build the one that was assessed?" question cannot be answered from public material at all.

## 3. Interfaces a developer touches

Ranked by how much of the porting surface they own:

1. **QNN / Qualcomm AI Engine Direct (+ SNPE).** Model conversion, quantisation and operator mapping to **Hexagon**. This is the only supported NPU path; there is no documented open execution-provider route to the automotive Hexagon blocks. Whatever network you bring, it becomes a QNN graph. (Interface: Qualcomm, dated: `snapdragon_ride_sdk.md` / SW-L06-003 `apis`, 2024-06-10.)
2. **EVA 3.0 programming API (QNX).** Custom pre-/post-processing for optical flow and depth-from-stereo. Not an AUTOSAR, OpenCV-standard or VI framework; a vendor block with a vendor API.
3. **QCD camera driver + QCarCam FuSa API.** Sensor bring-up and the *functional-safety view of the camera pipeline* are both Qualcomm artefacts. Moving a validated camera set to another SoC means re-doing sensor alignment and ISP tuning.
4. **Hypervisor / inter-VM transport and the Ride pub-sub layer.** Functionally the same role as NvSciStream on NVIDIA, but with **no public specification**, so a Tier-1 cannot even write a compliance test against it.
5. **Classic-AUTOSAR side:** MCAL via partners; **no AUTOSAR conformance publication found** (SW-L05-037 `certification`, unchanged at the study cut-off).
6. **Ride SDK Console** — the local build/visualise/replay tool that ships with the download.

Standard interfaces the vendor does *not* document as present: ara::com / SOME/IP / DDS as the primary data plane, OpenVX, or a published SAF-TLL class interface. Compare D25 §3: NVIDIA at least names NvSciCore/NvSciBuf/NvSciSync publicly. Qualcomm's equivalent layer is unnamed in public. **The absence of a public interface name is itself a lock-in mechanism** — you cannot spec a competitor against an API that has no documented name.

## 4. Standards and conformance

Exact vendor wording, strongest first:

- qualcomm.com/automotive/solutions/snapdragon-ride (read 2026-12-26): *"Snapdragon Ride SoCs are **developed in alignment with** ISO 26262 standards and are **evaluated by third parties** to allow high levels of functional safety."* → "in alignment with" is a development-methodology hedge; "evaluated by third parties" is a **passive construction with no named party**, which is precisely the wording to refuse in a diligence review.
- Snapdragon Ride whitepaper (qualcomm.com PDF): *"These features are **designed for compliance** with global safety standard ISO 26262. The **ASIL D MCU in the SoC** reduces costs while maintaining high safety…"* → the only concrete safety element ever named publicly: an integrated ASIL-D MCU / "system safety manager".
- docs 80-63195-3 `platform_core_sdks.md` (2024-06-10): FastADAS is *"a **safety-certified library**"*. **No assessor, no certificate number, no standard reference, no scope, no date.** Same page names a "**QCarCam Functional Safety (FuSa) API**", i.e. a safety API whose safety mechanism is undocumented publicly.
- docs `snapdragon_ride_sdk.md` (2024-06-10): *"rapid creation of customizable and **ASIL-compliant** ADAS solutions across the entire product line from entry level (L1) to premium (L3)"* → "ASIL-compliant" applied to a *solution the customer builds*, not to a delivered artefact. This is a category error that recurs in vendor copy and should never be transcribed into an adoption record as a product claim.
- Press release 2020-01-05: *"The Snapdragon Ride SoCs and accelerator are **designed for** functional safety ASIL-D systems."* — the wording has not materially tightened in six years.
- **Structural claim found only in third-party Chinese trade commentary** (Zhihu column, 2025-02-20): Qualcomm develops both hardware and software as **SEooCs**, with the main software development requirement at **ASIL B** and the **functional-safety island at ASIL D** ("高通的软件和硬件部分的开发都是按照SEOOC的方式，主要的开发要求是按照ASIL B，当然针对功能安全岛应按照ASIL D的要求去实施"). **Evidence grade C** — single secondary source, possibly vendor-briefed, and it contradicts the flat "ASIL-D" marketing. Flagged rather than adopted, but it is the most coherent explanation of the wording above: silicon-level ASIL-D island + ASIL-B-developed software elements + the customer's own decomposition argument.
- **Eclipse S-CORE participation:** SW-L05-037 records Qualcomm's claim to open-automotive participation and flags "verify against the S-CORE member list before repeating". **Verification failed at the study cut-off**: `projects.eclipse.org/api/projects/automotive.score` (fetched 2026-12-26) exposes only individual contributor/committer identities with no employer field, and the Eclipse membership directory was unreachable. **Treat as unknown; do not repeat.**
- **ISO/SAE 21434 / UNECE R155:** referenced in SW-L06-003 without a dated source. Nothing in the public Ride SDK documentation set establishes a cybersecurity-management claim. **Not determinable.**

## 5. Certification and safety posture

**There is no public certificate, assessor name, report number or assessment date for any element of the Snapdragon Ride software stack.** That is the finding. Contrast with D25, where NVIDIA at least names TÜV SÜD and TÜV Rheinland against specific DRIVE OS configurations. Qualcomm names nobody.

What the safety case plausibly consists of, and how much of it is visible:

| Element | Who provides it | Public visibility | Cross-reference |
|---|---|---|---|
| ASIL-D safety island / "system safety manager" in the SoC | Qualcomm silicon | Named in marketing + platform doc; no certificate | — |
| RTOS for the safety guest | **BlackBerry QNX** — the SDK prerequisites say "Appropriate QNX and Qualcomm Technologies, Inc. licenses/agreements" | QNX OS for Safety is separately certificated (see **D01**); **Qualcomm's own "Safe OS" is not** | `D01-qnx-os-for-safety.md` |
| Hypervisor | Qualcomm ("Ride Safe hypervisor", Sep 2022 deck) and/or a QNX hypervisor configuration | Neither is publicly certificated for the Ride product | **D01**, D02 |
| FastADAS CV library | Qualcomm, "safety-certified" | **No certificate reference** — cannot be cited in an OEM safety case as written | — |
| Linux (if used as the HMI/cockpit guest) | Qualcomm BSP on mainline + AGL/AAOS | No "Linux with Safety Extensions"-class qualification claimed by Qualcomm for Ride | **D03/D04** |
| Boot firmware (ABL/QSEE, LK/UEFI-derived first stage) | Qualcomm proprietary | Not safety-qualified as public knowledge | **D28** |

Practical consequence for an assessor: **the customer certifies the system; the vendor supplies claims.** "Evaluated by third parties" gives an OEM nothing to reference. Any programme that needs traceable tool/product qualification must either (a) obtain the safety manual + SEooC assumptions package under NDA and re-derive the argument, or (b) buy the certified OS/hypervisor separately — which is exactly what the QNX prerequisite line implies. **So the honest statement of the certification position is: the strongest safety artefact a Ride customer can actually cite is QNX's, and it is not Qualcomm's.** (Cross-reference D01 rather than duplicating the QNX certificate detail here.)

## 6. Hardware and OS reach

- **Silicon only, aarch64 only, Qualcomm only.** `portability`: "none outside Qualcomm silicon" (SW-L05-037) — confirmed, no counter-evidence.
- Guest OS set on the Ride SDK hypervisor BSPs: **QNX (primary in the public docs), AGL, Android Automotive OS** (SW-L06-003 `apis`; the ASDK framing there is integrator-sourced, and the QNX-first reality is confirmed directly by the 2024 SDK docs, which is the better evidence).
- **Ride Flex merges cockpit and ADAS into one SoC** — the whole commercial point. That makes the OS reach statement simultaneously broader (one chip, two domains) and riskier (the ASIL domain's change discipline is now coupled to Android's).
- Reference-platform thermal/mechanical reality, verbatim from `snapdragon_ride_platform.md` (2024-06-10), full-thermal in-vehicle chassis: *"Designed to support 200 TOPS Qualcomm® QAM9000P use case at high ambient temp (65 °C +)"* and — the line an engineering reviewer should actually care about — *"**Complicated assembly. No physical access to devices and PCB for probing or field modifications**."* Qualcomm's own documentation tells you the evaluation chassis defeats conventional probing. **Read that together with D28**: the debug/trace story on Ride is therefore JTAG/ETM-via-connector and vendor tooling, not scope-and-pin, which raises the effective toolchain cost of choosing this platform.
- China-market variants are the same silicon family with different commercial packaging (8397/8797 "Elite"/"Supreme Edition"), i.e. reach is global on the part numbers but **the programme access route differs by region** (§7).

## 7. Licensing and commercial terms — open docs, gated binaries, delivered source

Three separate gates, which pass 1 collapsed into one:

1. **Documentation — genuinely public, and machine-readable.** Unlike NVIDIA (whose DRIVE/Halos doc pages are JS shells), `docs.qualcomm.com` publishes bundle **80-63195-3** topics and each has a Markdown source at
   `https://docs.qualcomm.com/bundle/publicresource/80-63195-3/topics/<topic>.md`
   (the HTML root only returns *"This site is JavaScript rendered; use the corresponding Markdown source."*). **This closes a pass 1 coverage gap**: SW-L06-003 `notes` says "docs.qualcomm.com is JS-rendered so the doc body could not be extracted; built from search summaries plus vendor pages" — the body *is* extractable, at the `.md` path, and every topic carries a "Last Published" date. Recorded in §12.
2. **SDK binaries — portal-gated.** Download link resolves to `createpoint.qti.qualcomm.com/tools/#suite/11586/69184`; the public page says the SDK *"and platform are available for evaluating, prototyping, developing, and **productizing** your ADAS products"*, but the prerequisites are *"Snapdragon Ride™ Platform; Appropriate **QNX and Qualcomm Technologies, Inc. licenses/agreements**. Please **contact your local Qualcomm Technologies sales team** for further information."* → **not self-serve**; you cannot even get to a licence text without a sales interaction. The actual licence terms are therefore **not determinable from public material** — this is a legitimate finding, not a failure to find.
3. **Source — delivered.** Verbatim, `sr_getting_started.md` (2024-06-10): *"Downloading the SDK will deliver the **source and libraries** needed to build and visualize end-to-end AD/ADAS applications."* **This directly contradicts SW-L05-037 (`license`: "no source redistribution")** and agrees with SW-L06-003 (`distribution`: "some source delivered under evaluation licence"). Qualcomm ships more source than the census credits; what it does *not* ship is source for the safety stack, the hypervisor, the NPU compiler or the boot firmware.

**Chinese-OEM vs Western-OEM access — what is documented vs what is not.**

- Documented, structural: **Western flagship programmes are OEM-direct and co-developed.** *"Snapdragon Ride AD software stack **co-developed with BMW**"* (OnQualcomm, 2025-09-05), then *"Qualcomm Named BMW Group's **Lead Compute Silicon Provider** for Digital Cockpit and Automated Driving Through the Next Decade"* (press release, **2026-07-29**). Co-development implies access to internal SDK layers and roadmap that a normal licensee does not get.
- Documented, structural: **China programmes are Tier-1-mediated.** The named integrators are Desay SV, Neusoft Reach/Neusoft Mobility, ThunderSoft, Zhuoyu and Momenta, with the 8397/8797 generation announced at China-facing events (Gasgoo / Counterpoint / news18a, all 2026-06-10), and the marketing vocabulary itself is China-specific ("Snapdragon Automotive Platform **Supreme Edition**"). Qualcomm also publishes Chinese-language mirrors of its releases same-day (`qualcomm.cn`). Practical effect: a Chinese OEM typically buys the software *through* an integrator's domain controller and sees a different SDK surface than BMW does.
- Documented, commercial: `snapdragon_ride_sdk.md` (2024-06-10) says the SDK is available for *"evaluating, prototyping, developing, and productizing"* — no geographic restriction is stated **anywhere in public material**. The regional difference in *licence text* is therefore **not determinable from public material**, and the dossier declines to assert one.
- Not documented, must stay flagged: any effect of US export control on access to the highest-TOPS Ride parts (SA8797P class, dual-chip controllers) for mainland-China customers. Qualcomm's CES-2026 material announces a dual-SAP8797P Chinese programme (Leapmotor), so nothing public shows a block on that class; treat any "Chinese OEMs are locked out of Ride Elite" claim as **unsupported**.

## 8. Adoption evidence, graded

Grading rules used: **announced** = vendor and/or partner press statement, no vehicle; **programme-confirmed** = a named OEM or Tier 1 states it about a named programme; **shipping / in-production** = a production vehicle exists that the OEM itself describes as using the system; **design-win count** = vendor-only number, never promoted to evidence.

| Programme | Date | Source quality | Grade |
|---|---|---|---|
| **BMW iX3 / Neue Klasse — Snapdragon Ride Pilot** | 2025-09-05 | Qualcomm release + Chinese mirror; *"Snapdragon Ride Pilot made its global debut today in the all-new BMW iX3, the first production vehicle in BMW's Neue Klasse"*, validated in **60 countries and regions** | **in-production / programme-confirmed.** Independently corroborated by SAE (2025-11-19): *"The long-awaited Snapdragon Ride Pilot will debut in the 2026 BMW iX3."* This is the only Qualcomm ADAS/AD claim that clears the bar. |
| **BMW — next decade, cockpit + AD lead silicon supplier** | 2026-07-29 | Qualcomm press release (headline + article schema description), co-development agreement | **programme-confirmed**, forward slot (not production today). Strategically the most important line in this table: it converts a single-vehicle win into a platform-supplier relationship. |
| **Bosch — central computing / ADAS on Snapdragon Ride** | Jan 2024 | Two-party press (Bosch + Qualcomm), no OEM vehicle named at announcement | **announced** (Tier-1-confirmed). |
| **Cadillac** | 2024-06-10 | Named inside Qualcomm's own SDK doc: *"Collaborations include OEMs like BMW and Cadillac"* | **announced** — and note that a marketing sentence embedded in a technical document is a pass 1 pattern worth recording, not a programme. |
| **Leapmotor — first OEM with dual SA8797P ("Snapdragon Ride Elite" + Cockpit Elite) domain controller** | 2026-01-05 / 2026-01-07 | Qualcomm CES press note ("the world's first controller built on dual Snapdragon Elite (SA8797P) platforms"); trade press coverage | **announced**; Leapmotor is a named OEM, but no independently published SOP/vehicle evidence was located at the study cut-off. |
| **BAIC / Arcfox (SA8775P), GAC Aion (SA8650)** | 2025 | Pass 1 silicon record, vehicle-level sources | **programme-confirmed** at the SoC level; the *software* stack identity (whose middleware) is not publicly established, so these confirm silicon, not Ride SDK. |
| **Neusoft Reach / Neusoft Mobility cockpit controller on 8397; Desay SV; ThunderSoft; Zhuoyu; Momenta** | 2026-06-10 and earlier | Integrator announcements + Qualcomm China event coverage | **announced** at Tier-1 level; OEM names mostly absent. |
| **ZF ADAS on Snapdragon Ride** (SW-L06-003) | — | Census record, no dated primary source found at the study cut-off | **unknown** — see §12. |
| **"Ride Flex secured 9 model design wins"; "8797: 18 design wins, 10 in mass production"; "20 design-wins" (Qualcomm, 2026-01-05)** | 2026-01 / 2026-06 | Vendor-stated counts, no programme names behind the numbers | **announced (unverifiable aggregate).** Never cite as production evidence. |
| Li Auto / Nio / Xpeng "sphere" (SW-L05-037) | — | Census self-declares "unverified here" | **unknown** — see §12 conflict 5. |

## 9. Lock-in mechanics, ranked by how hard they are to unwind

1. **Hexagon NPU compiler coupling (hardest).** Every network becomes a QNN/AI Engine Direct graph; quantisation behaviour, operator coverage and perf are properties of a closed compiler you cannot replace or audit. This is the Qualcomm analogue of CUDA, and it is *less* escapable than CUDA because CUDA at least runs on desktops, in the cloud and on Jetson/IGX, so the skill set transfers. There is no equivalent "your NPU toolchain works outside the car" story for QNN automotive.
2. **Sensor + ISP coupling (QCD / IQ tuning / EVA / QCarCam).** A validated camera suite is a *per-SoC* asset. Re-tuning is months of work and requires the vendor's tooling and FAE support. EVA as a distinct programmable block means algorithm code is not portable even to a Qualcomm part that lacks it.
3. **Un-named middleware.** You cannot write a requirement, a test, or an exit plan against an interface that has no public name. This is a stronger lock than NVIDIA's, which documents NvSci* in full.
4. **Double-vendor dependency on QNX.** Access requires a BlackBerry/QNX agreement *in addition* to Qualcomm's. Two commercial gates, two safety cases, two supply chains — and it hands the actual certification story to a third party (see D01).
5. **Portal + sales gating with no published licence.** You cannot do a legal review before engaging sales, which slows procurement and, in a China/EU context, means terms are negotiated one programme at a time.
6. **Proprietary boot chain and sealed evaluation hardware.** ABL/QSEE-style first stages plus the vendor's own admission of "no physical access to devices and PCB for probing" mean the deepest debugging goes through a small set of vendor tools and support channels. See **D28**.
7. **Roadmap coupling via a single-supplier agreement.** The 2026-07-29 BMW "lead compute silicon provider … through the next decade" language is, from an industrial-policy view, the cleanest description of lock-in in this study: it is a *sourcing decision that removes the option*, taken years before the silicon exists.

Lock-in is **high**, and the census's "very high" is an out-of-enum value for a claim that cannot be shown to exceed NVIDIA's materially: NVIDIA gives you named assessors and named APIs; Qualcomm gives you delivered source. Net assessment: **comparable, differently distributed** — Qualcomm is looser at the application/source layer and tighter at the interface-naming and certification layer.

## 10. Integration risk and known failure modes

- **Certification-traceability failure (highest likelihood).** A programme that writes "Snapdragon Ride — ISO 26262 ASIL-D" into a system safety plan will be asked for a certificate reference and there is none. The failure mode is late-stage re-derivation of the safety argument, or discovering that the cited artefact was actually QNX's.
- **Naming instability bleeding into contracts.** Ride / Ride Flex / Ride Pilot / Ride Elite / Supreme Edition / Digital Chassis / QAM9000P are not version identifiers. Contracts written against brand names are unenforceable against a silicon revision; contracts must be written against part numbers (SA8xxxP) plus an agreed SDK build.
- **Stale public documentation vs live silicon.** The public guide describes "Ride 3.0 / EVA v3.x / QNX repository" as of 2024-06-10; the 8397/8797 generation has no public doc. Teams plan bring-up effort against the wrong assumptions; the real answer arrives only after portal onboarding.
- **Mixed-criticality scheduling on Ride Flex.** One die running AAOS/AGL (fast, container churn) and an AD function (freeze discipline, ASIL decomposition). The predictable failure modes are shared-resource interference (DDR QoS, camera/ISP contention, thermal capping) discovered late, and change-control coupling where an infotainment patch forces re-validation of an AD safety claim.
- **No second source and no compliance-testable interface.** Multi-sourcing at the software layer is not achievable; the only realistic hedge is at the *system* level (Qualcomm box vs NVIDIA box on different vehicle lines).
- **FAE dependence.** Because middleware APIs and safety manuals are non-public, integration timelines are gated on Qualcomm support response, which is a known programme constraint and cannot be mitigated by hiring.
- **Debug/trace cost underestimated at bid time.** Sealed reference chassis + per-core trace licensing (D28) means the tooling line item on a Ride programme resembles an AURIX programme more than a Jetson prototype.

## 11. Alternatives, and the actual trade

| Alternative | What you gain | What you pay |
|---|---|---|
| **NVIDIA DRIVE AGX / Halos Core** (D25) | Named assessors (TÜV SÜD), fully documented data plane (NvSci), a broader external footprint of the same toolchain (CUDA on desktop/cloud/robotics), Mercedes-class production precedent | Invitation-gated SDK with **no source** for the safety stack; explicit NDA-only safety application note; equally hard NPU coupling (TensorRT) |
| **TI Jacinto** (SW-L06-004) + independent middleware | More auditable C7x/MMA path, longer-life embedded parts, established ASIL MCU adjacency | You must own system software, middleware and tooling integration; materially more engineering headcount |
| **Mobileye EyeWire/Thor-class or Horizon / Black Sesame / SemiDrive (China)** | Domestic-supply-chain option with the same cockpit+ADAS convergence story and, for Chinese OEMs, faster local support | Lower general-purpose headroom; weaker software ecosystem; certification references are no more public than Qualcomm's |
| **NXP S32 + external OS/middleware** (see D27) | Keeps OS choice (QNX/INTEGRITY/Linux) and middleware at arm's length from the silicon vendor; genuinely open debug path (TASKING/Lauterbach ecosystem) | Much lower integrated NPU TOPS; a zonal architecture needs more ECUs or a different partitioning |
| **Renesas R-Car + QNX/INTEGRITY** | Long automotive pedigree, qualified components with citable references | Smaller AI toolchain gravity; you write more of the stack |

**The actual trade, stated once:** Qualcomm sells **performance-per-watt plus the cockpit/ADAS consolidation** and, unusually for this layer, it **delivers source** for the application-visible SDK. What it does not sell — and what a diligence reviewer will find missing — is **a citable safety certificate and a publicly named middleware interface**. A programme whose differentiator is its perception stack and whose schedule is tight will accept that; a programme that must show an assessor a certificate reference, or that wants a genuine second source, cannot.

## 12. Open questions / census conflicts

**Open questions (each is answerable only behind the portal, which is the point of asking):**

1. What is "Snapdragon Ride Safe OS" *today* — a Qualcomm safety Linux configuration, a rebranded QNX build, or a deck-only artefact? The 2024 SDK docs never use the name; the Sep 2022 deck is the only public source.
2. Who is the third party that "evaluates" Snapdragon Ride SoCs, and against which part of ISO 26262 (Part 5 hardware, Part 6 software, or a process assessment)?
3. What standard, scope and date sit behind "FastADAS is a **safety-certified library**"?
4. Is Qualcomm an Eclipse S-CORE member, and if so at what tier? (Census flagged this; unresolved — the project API exposes no employer mapping and the member directory was unreachable on 2026-12-26.)
5. Which SDK build corresponds to which SA8397P/SA8797P silicon revision, and where is the change notice?
6. What does the inter-VM/middleware API surface look like — is any of it AUTOSAR Adaptive-derived, and has conformance been assessed?
7. Are licence terms materially different for mainland-China licensees? (Unknown, and deliberately not asserted.)

**Conflicts with pass 1 census records — reported here, register files not edited:**

1. **SW-L05-037 `adoption`: "BMW … announced 2025-09-26".** The primary Qualcomm release is dated **2025-09-05** (IAA Mobility Munich opening; the English release URL slug and the `qualcomm.cn` mirror both carry 2025-09-05). The record's supporting source is an aggregator (ertico.com), not the vendor release. **Date is wrong; the claim should also be upgraded from "announced" to in-production/programme-confirmed**, because the same release says the iX3 is "the first production vehicle in BMW's Neue Klasse". The record also misses the **2026-07-29** "lead compute silicon provider … through the next decade" release, which is the stronger fact.
2. **SW-L05-037 `license`: "SDK licence with NDA/developer programme, no source redistribution" and `distribution`: "documentation largely non-public".** Both are contradicted by vendor primary sources dated 2024-06-10: `sr_getting_started.md` states *"Downloading the SDK will deliver the **source and libraries** needed to build and visualize end-to-end AD/ADAS applications"*, and bundle **80-63195-3** is public on docs.qualcomm.com. The record also contradicts **SW-L06-003**, which correctly says "reference docs public … some source delivered under evaluation licence". **Merge to the SW-L06-003 wording.**
3. **SW-L05-037 `lock_in`: "very high – …".** Enum violation: `lock_in` is `low|medium|high`. The prose is also unsupported relative to D25 — Qualcomm publishes a doc set and ships source; NVIDIA does neither. Set **high**.
4. **SW-L05-037 `owner_id`: null**, while **SW-L06-003 `owner_id`: "L06-004"** resolves (verified in `registers/entities.csv`) to entity **L06-004 — Qualcomm (automotive / Snapdragon Digital Chassis)**. Same company, two states. Set SW-L05-037 → `L06-004`.
5. **SW-L05-037 `adoption`: "large design-win base in China ADAS (Li Auto, Nio, Xpeng sphere — unverified here)".** No primary evidence for any of the three on a Snapdragon *Ride ADAS* programme was found at the study cut-off; the documented China names are BAIC/Arcfox, GAC Aion, Leapmotor plus integrators (Desay SV, Neusoft Reach, ThunderSoft, Zhuoyu, Momenta). Li Auto's flagship AD platforms in this period are publicly associated with NVIDIA Orin. **Recommend deleting the three OEM names** rather than carrying an "unverified" hedge.
6. **SW-L05-037 `standards`: "claims participation in open automotive efforts (Eclipse S-CORE) — verify".** Verification failed (see §4, §12.4). A `standards` field should not contain an unresolved claim; move to open questions.
7. **SW-L06-003 `adoption`: "Bosch and ZF ADAS systems on Snapdragon Ride".** Bosch is supportable from Jan-2024 two-party press; **ZF was not confirmed by any dated primary source at the study cut-off.** Downgrade ZF to unknown.
8. **SW-L06-003 `notes`: "docs.qualcomm.com is JS-rendered so the doc body could not be extracted; built from search summaries plus vendor pages."** Method finding, not a fact conflict: the body **is** extractable at `…/80-63195-3/topics/<topic>.md`. The generalisable point: Qualcomm docs are reachable and should not be treated as unreachable by any part of this study.
9. **SW-L05-037 `version`: "no public version numbers".** Slightly too strong — the public doc set does carry component version anchors ("EVA … v3.x", "Snapdragon Ride 3.0 Automotive Reference Platform", bundle 80-63195-3, last published 2024-06-10). The accurate statement is: *no public SDK release train or changelog*.
10. **Naming**: "Ride Safe OS" is treated by both records as a shipping product. Public evidence for it is **one Sep-2022 investor deck**. Either label it *vendor-declared, product identity not publicly established* or drop the phrase from `name`.
11. **SW-L06-003 `bsp`**: identifiers `qcom-sa8650p … qcom-sa8797p` are not Qualcomm's own part naming (SA8650P etc.) and do not correspond to a documented board ID. Cosmetic, but it makes automated cross-layer joins against the silicon records fail.

## Sources

Qualcomm primary documentation (read directly, dates from the pages):

- Snapdragon Ride SDK — getting started, bundle 80-63195-3, *Last Published Jun 10, 2024*: `https://docs.qualcomm.com/bundle/publicresource/80-63195-3/topics/sr_getting_started.md` (QNX + Qualcomm agreements prerequisite; createpoint download; "deliver the source and libraries"; Ride SDK Console)
- Snapdragon Ride SDK — overview, 80-63195-3, 2024-06-10: `https://docs.qualcomm.com/bundle/publicresource/80-63195-3/topics/snapdragon_ride_sdk.md` ("ASIL-compliant ADAS solutions L1→L3"; "BMW and Cadillac"; createpoint link)
- Platform core SDKs, 80-63195-3, 2024-06-10: `https://docs.qualcomm.com/bundle/publicresource/80-63195-3/topics/platform_core_sdks.md` (EVA 3.0 for Automotive QNX v3.x; QCarCam FuSa API; QCD; FastADAS "safety-certified library"; ADAS samples "in the QNX repository")
- Snapdragon Ride Platform, 80-63195-3, 2024-06-10: `https://docs.qualcomm.com/bundle/publicresource/80-63195-3/topics/snapdragon_ride_platform.md` ("system safety manager to ensure ISO 26262 compliance"; 200 TOPS QAM9000P; "No physical access to devices and PCB for probing or field modifications")
- Qualcomm Automotive Solutions — Snapdragon Ride page, read 2026-12-26: `https://www.qualcomm.com/automotive/solutions/snapdragon-ride` ("developed in alignment with ISO 26262 … evaluated by third parties")
- Snapdragon Ride whitepaper (PDF): `https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-Ride-GLOBAL-whitepaper.pdf` ("designed for compliance with … ISO 26262"; "ASIL D MCU in the SoC")
- Auto Investor Day deck, Sep 2022: `https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Auto-Investor-Day_Sep2022_NAKUL_SHOW_V02.pdf` ("Snapdragon Ride Safe hypervisor / Safe OS / middleware, tools, SDK, libraries")
- Press release, 2020-01-05: `https://www.qualcomm.com/news/releases/2020/01/qualcomm-accelerates-autonomous-driving-new-platform-qualcomm-snapdragon` ("designed for functional safety ASIL-D systems")
- Press release, 2025-09-05: `https://www.qualcomm.com/news/releases/2025/09/qualcomm-and-bmw-group-unveil-groundbreaking-automated-driving-s` and Chinese mirror `https://www.qualcomm.cn/news/releases/2025/09/releases-2025-09-05` (Ride Pilot global debut in BMW iX3; 60 countries/regions validated) — note `qualcomm.com` release bodies are JS-rendered shells; quotes are from the search index snippet of the same page, corroborated by the Chinese mirror
- OnQualcomm blog, 2025-09-05: `https://www.qualcomm.com/news/onq/2025/09/automated-driving-for-all-snapdragon-ride-pilot` ("Snapdragon Ride AD software stack co-developed with BMW")
- Press release, 2026-07-29: `https://www.qualcomm.com/news/releases/2026/07/qualcomm-named-bmw-group-s-lead-compute-silicon-provider-for-dig` (metadata read directly 2026-12-26: `datePublished` 2026-07-29, "agreement for compute silicon for BMW Group's next-generation digital cockpit and ADAS/AD systems through the next decade")
- Press note, CES 2026, 2026-01-05: `https://www.qualcomm.com/news/releases/2026/01/qualcomm-drives-the-future-of-mobility-with-strong-snapdragon-di` (dual Snapdragon Elite SA8797P controller; design-win count) — schema metadata read directly, body via search snippet
- Ride SDK developer page: `https://www.qualcomm.com/developer/software/snapdragon-ride-sdk`

Third-party / trade:

- SAE, 2025-11-19: `https://www.sae.org/articles/2025/11/qualcomms-superbrains-help-automated-driving` ("Ride Pilot will debut in the 2026 BMW iX3")
- Vision Mobility, 2026-01-07: `https://vision-mobility.de/en/news/ces-2026-leapmotor-becomes-the-first-oem-to-use-qualcomms-dual-chipset-sa8797p-389375.html`
- Gasgoo, 2026-06-10: `https://autonews.gasgoo.com/articles/news/cockpit-driving-fusion-qualcomm-unveils-another-major-move-2064710943249113089` (Ride Flex "9 model design wins"; "Supreme Edition")
- Counterpoint Research, 2026-06-10: `https://counterpointresearch.com/en/insights/beyond-perception-the-three-trends-shaping-automotive-intelligence-qualcomm-2026-blog` (8397 design wins with Chinese automakers)
- News18A, 2026-06-10: `https://english.news18a.com/news/english_264309.html` (Neusoft cockpit domain controller on Snapdragon 8397)
- Zhihu technical column, 2025-02-20: `https://zhuanlan.zhihu.com/p/25200992439` (SEooC, ASIL-B main / ASIL-D safety island) — **grade C, page returned 403; only the index snippet was readable**
- Einfochips blog (integrator): `https://www.einfochips.com/blog/qualcomm-ride-platform-8775p-automotive-compute-with-multizone-intelligence-and-advanced-audio/` — the origin of the census "ASDK" framing; single-source, not adopted

Infrastructure / method:

- `https://projects.eclipse.org/api/projects/automotive.score` (fetched 2026-12-26) — contributor/committer lists carry no employer field; S-CORE membership of a specific company not determinable here
- Infineon press release cited by SW-L05-037 (`https://www.infineon.com/press-release/2026/infpr202611-023`) — not read at the study cut-off; retained as an open item

## Machine-readable summary
```yaml
id: D26
record: SW-L05-037
artifact: Qualcomm Snapdragon Ride platform software (Ride SDK 80-63195-3, Ride Safe OS / Safe hypervisor, FastADAS, EVA 3.0, QNN AI Engine Direct)
owner: Qualcomm Technologies, Inc. (entity L06-004)
buildable: conditional   # docs public; SDK download needs createpoint account + Qualcomm agreement + separate QNX agreement; source delivered for the app-visible SDK
evidence_grade: B        # vendor primary docs read in full and dated; release bodies are JS shells; certification claims unverifiable
cert_refs_found:
  - "none public for Snapdragon Ride Safe OS / Ride Safe hypervisor"
  - "none public for FastADAS 'safety-certified library' claim"
  - "none public for EVA 3.0 / QCarCam FuSa API"
  - "vendor wording only: 'developed in alignment with ISO 26262', 'evaluated by third parties' (assessor unnamed)"
  - "citable certificates exist for the QNX guest, not for Qualcomm artefacts - see D01"
licence_model: "proprietary; public reference documentation (docs.qualcomm.com 80-63195-3, .md paths); SDK binaries and full docs gated behind createpoint.qti.qualcomm.com + Qualcomm agreement obtained via sales; source and libraries delivered in the SDK download; separate QNX licence/agreement required; licence text not public"
adoption_grade: in-production   # BMW iX3 / Neue Klasse Ride Pilot (2025-09-05, OEM-confirmed); forward programme-confirmed to 2036 via 2026-07-29 BMW agreement; all China items vendor-announced
lock_in: high
cross_refs: [D01-qnx-os-for-safety, D25-nvidia-drive-halos, D28-debug-trace-boot-oligopoly, D27-tttech-motionwise-ttp]
open_questions:
  - "Current product identity of 'Snapdragon Ride Safe OS' (Qualcomm safety Linux vs QNX rebrand vs deck-only)"
  - "Identity of the third party evaluating Snapdragon Ride, and the ISO 26262 part assessed"
  - "Standard/scope/date behind the 'safety-certified' FastADAS claim"
  - "Eclipse S-CORE membership of Qualcomm (verification failed; census claim unresolved)"
  - "SDK build-to-silicon mapping for SA8397P/SA8797P; absence of public PCN and security advisories"
  - "Public name and AUTOSAR/Adaptive lineage of the Ride middleware and inter-VM API"
  - "Whether licence terms differ materially for mainland-China licensees (not determinable; not asserted)"
census_conflicts:
  - "SW-L05-037: BMW date 2025-09-26 -> 2025-09-05; grade announced -> in-production; add 2026-07-29 BMW agreement"
  - "SW-L05-037: 'no source redistribution' and 'documentation largely non-public' contradicted by 80-63195-3 (2024-06-10)"
  - "SW-L05-037: lock_in 'very high' violates enum low|medium|high"
  - "SW-L05-037: owner_id null vs SW-L06-003 owner_id L06-004 (resolves to entity L06-004)"
  - "SW-L05-037: Li Auto/Nio/Xpeng China ADAS attribution unsupported; replace with BAIC/Arcfox, GAC Aion, Leapmotor + integrators"
  - "SW-L05-037: Eclipse S-CORE claim unverified - move out of standards"
  - "SW-L06-003: ZF adoption unconfirmed; ASDK framing is single-source integrator blog"
  - "SW-L06-003: 'docs.qualcomm.com JS-rendered' - method finding, .md paths work"
```
