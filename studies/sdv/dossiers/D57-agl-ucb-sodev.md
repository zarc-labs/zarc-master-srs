# Automotive Grade Linux — Unified Code Base (Vibrant Vimba 22.0.0 / Ultimate Unagi 21.0.x) and the SoDeV reference platform — Automotive Grade Linux / Linux Foundation

**Layer** L05 / L12 · **Census records** SW-L12-043 (primary), SW-L12-044 (SoDeV), SW-L05-042 (AGL platform software / GENIVI lineage); entities L12-042, L05-021 (GENIVI), L03-002/L11-011 adjacency via Elektrobit · **As of** 2026-12-26 · **Confidence** high on the release facts, medium on the adoption chain

## 1. What it actually is

Two distinct artifacts live under one project name, and conflating them is the most common category error in AGL write-ups.

**(a) The Unified Code Base (UCB)** is a Yocto Project-based Linux *distribution*, not a product or a runtime. What a developer actually obtains is either a repo manifest plus layer tree —
`repo init -b master -m vimba_22.0.0.xml -u https://gerrit.automotivelinux.org/gerrit/AGL/AGL-repo && repo sync` — or a pre-built demo image from `download.automotivelinux.org/AGL/release/<codename>/<version>/` ([AGL blog, 2026-10-20](https://www.automotivelinux.org/blog/automotive-grade-linux-announces-vibrant-vimba-v22-0-0/)). The layers are `meta-agl` (platform) plus `meta-agl-demo` / `meta-agl-demo-shared` (reference HMI), with `meta-agl-xen` added as a new base layer in the 2026 cycle. Scope per AGL's own documentation: infotainment, instrument cluster, HUD, telematics/connected car, and aspiration toward ADAS/functional safety ([docs.automotivelinux.org](https://docs.automotivelinux.org/en/master/)).

**(b) SoDeV** is a *reference platform assembly*, not a separate code base: the UCB plus Linux containers, the Xen Type-1 hypervisor, VirtIO device virtualization, the Zephyr RTOS, a "Unified HMI" multi-display virtualization framework contributed by Panasonic Automotive Systems, and an alignment statement with the Linux Foundation ELISA project — "a single pre-integrated downloadable package that can run on real hardware SOCs or cloud-based processors" ([AGL SoDeV announcement, 2025-12-05](https://www.automotivelinux.org/announcements/sodev/)). Its stated purpose is to remove ECU-consolidation integration work from member programmes, i.e. it is a prototyping baseline for virtualization-first SDV architectures.

AGL states its own ambition in the first person, and it is a useful calibration: the project aims to "**Develop 70-80% of the starting point for a production project**" ([about page](https://www.automotivelinux.org/about/)). By design it is the starting point, not the production artifact. The GENIVI lineage (CommonAPI/C++ SOME/IP, DLT, LayerManager) was the earlier attempt at the same neutral-service-API problem; GENIVI renamed to COVESA in 2021 and that API work has largely migrated to COVESA VSS/VISS and then Eclipse SDV (KUKSA, uProtocol), leaving AGL as the *distribution* home rather than the API home (census SW-L05-042, L05-021, as recorded in L05).

## 2. Version and release reality

**Two supported lines on two different Yocto bases, right now.** This is the headline fact and it is verifiable from the download server directory listing on 2026-12-26 plus the two dated announcements:

| Line | Numeric versions present on the download server | Yocto base | Status | Source |
|---|---|---|---|---|
| **Ultimate Unagi** | 20.91.0, 20.92.0, 20.93.0 (pre-release snapshots), **21.0.0 – 21.0.4** | Yocto Project **Scarthgap LTS 5.0.16** | supported ~2 years; updates ≈3 weeks after each Scarthgap release | [LF press release, 2026-05-14](https://www.linuxfoundation.org/press/automotive-grade-linux-releases-open-source-sodev-reference-platform-for-software-defined-vehicles-and-welcomes-five-new-members) |
| **Vibrant Vimba** | 21.91.0, 21.92.0, 21.93.0 (snapshots), **22.0.0, 22.0.1** | Yocto Project **Wrynose 6.0.2** | "latest stable release", announced 2026-10-20 | [AGL blog, 2026-10-20](https://www.automotivelinux.org/blog/automotive-grade-linux-announces-vibrant-vimba-v22-0-0/) |
| **Walleye** (next) | 22.91.0 | not stated | in development (snapshot series open) | download server listing |

Basis for the version table: directory listing of `https://download.automotivelinux.org/AGL/release/` and the per-codename sub-directories, read 2026-12-26. The numbering convention is now clear from the data: snapshots during year *N* are published as `(N−1).9x.0`, then the release is `N.0.0` — so Unagi = 21.0.x and Vimba = 22.0.x, with the fish names continuing the annual alphabetical sequence (the server carries blowfish, chinook, dab, eel, flounder, guppy, halibut, icefish, jellyfish, koi, lamprey, marlin, needlefish, octopus, pike, quilback, ricefish, salmon, trout, unagi, vimba, walleye — 22 codenames).

**What the two-base situation forces on an adopter.** Concretely, five decisions:

1. **You cannot have both.** The line that carries the SDV reference platform (SoDeV) is Unagi/21.0.x on Scarthgap; the line with the newest toolchain, Qt 6.12.0-beta3, Flutter 3.38.3, new `meta-agl-xen` base layer and R-Car H3/V4H container work is Vimba/22.0.x on Wrynose. A programme that needs the two-year support promise buys a toolchain, kernel and userspace one Yocto generation behind; a programme that wants the current HMI stack buys a rolling base with no published end-of-support date.
2. **Two CVE and supply-chain ledgers.** AGL publishes SPDX SBOMs per pre-built image (linked from the 2026-10-20 release post), so the audit trail is per-codename-per-version — a fleet running an Unagi derivative must track Scarthgap LTS advisories while its next programme tracks Wrynose, in parallel, for the overlap period.
3. **BSP re-validation at migration.** Scarthgap → Wrynose is not a patch bump; the 2026-10-20 notes already record **R-Car Gen3 builds unavailable at Vimba release** ("estimated upstream availability around October. Use Sparrow-Hawk in the meantime") — i.e. the newer base was *behind* the older one for a mainstream target at handover.
4. **The codename is the contract and it changes every year.** An eight-year vehicle programme carries a fish name that has been superseded three or four times by its mid-life refresh; nothing in the AGL material offers an ABI/API stability promise across codenames.
5. **"Quarterly UCB releases" is wrong.** The census record SW-L05-042 says AGL ships quarterly UCB releases; the observable cadence is one named umbrella release per year with maintenance point releases in between (21.0.1–21.0.4, 22.0.1). See §12.

Speed versus the automotive cycle: AGL's yearly rename is *slower* than upstream Yocto (which ships twice a year) and *faster* than a 7–8 year programme — the mismatch is not the cadence, it is that AGL's version is a marketing fish rather than a stable branch identity.

## 3. Interfaces a developer touches

- **Yocto build layer surface** — `meta-agl`, `meta-agl-demo`, `meta-agl-demo-shared`, `meta-agl-xen` (new base layer in the 2026 cycle), `meta-agl-ic-container` (which carries **Renesas R-Car V4H** container support per the Vimba notes). This is the primary interface; porting to a new SoC means adding a BSP layer.
- **AFB — Application Framework Binder**: AGL's own binding model. C callbacks (`afb_bind`, `afb_req`, `afb_event`, `afb_verb_v2`) plus a JSON-over-WebSocket remote API so HTML5/Flutter apps call vehicle services. This is an AGL-invented surface with no AUTOSAR (`ara::com`) or AAOS (`VHAL`) equivalence — the single biggest proprietary-in-an-open-project detail for portability (census SW-L05-042, as recorded in L05).
- **`agl-service-*` service set + `databroker`** for CAN/signal I/O, exposed over HTTP and WebSocket in some builds; demo services in the Audio / Cluster / Homescreen / Settings / Telltales lineage.
- **Vehicle Signal Specification (VSS)** — upgraded in Ultimate Unagi for broader signal coverage ([LF press release, 2026-05-14](https://www.linuxfoundation.org/press/automotive-grade-linux-releases-open-source-sodev-reference-platform-for-software-defined-vehicles-and-welcomes-five-new-members)); VSS itself is a COVESA artifact (wave 1: `SW-L12-041`, VSS 6.1 under MPL-2.0).
- **Distributed Display Framework over gRPC** (updated in Unagi) for multi-screen.
- **UI frameworks in the demo images**: Flutter (3.38.3 in Vimba; updated embedder and Workspace Automation tooling in Unagi), Qt **6.12.0-beta3** in Vimba, initial **Slint** support in `meta-agl-demo-shared`.
- **SoDeV-specific**: container orchestration of in-vehicle workloads on Xen guests, **VirtIO** as the hardware-abstraction contract ("standardized by OASIS and in the Linux Kernel"), **Zephyr** for real-time/island workloads, and Unified HMI (Panasonic's contribution).
- **Jira (`lf-automotivelinux.atlassian.net`) + Gerrit + LAVA** — SPEC-nnnn tickets are the change record; the Vimba release lists SPEC-5576, SPEC-5607, SPEC-5679, SPEC-5703, SPEC-5704 as open known issues.

## 4. Standards and conformance

Claimed/implemented surfaces: Yocto Project release lineage (Scarthgap 5.0.16 / Wrynose 6.0.2), OASIS-standardised **VirtIO** for device virtualization, COVESA **VSS** for signals, gRPC for distributed display, POSIX userspace, Xen and LXC as the virtualization/container substrate, Zephyr as the RTOS guest.

Conformance status: **AGL runs no conformance programme and publishes no certificate register**, and the project states this in effect by declining to claim certification for the umbrella build — "No ISO 26262 qualification claimed for the umbrella release itself" (census SW-L12-043, as recorded in L12, which matches the release pages). There is no AUTOSAR conformance claim of any kind (AGL is not an AUTOSAR partner in the Platform sense; JASPAR is the Japanese body that holds the AUTOSAR MoU — see §8). The published SPDX SBOMs are a supply-chain artifact, explicitly *not* a safety or security certificate.

Worth separating: **compatible** (AFB bindings and `agl-service-*` are compatible across UCB releases within a codename family), **conformant** (nothing here), **certified** (nothing here). The only third-party endorsement-like artifact found is Panasonic's claim (2026-02-24) of "industry-wide endorsement for its initiative to standardize VirtIO device virtualization technology" ([Panasonic news release](https://news.panasonic.com/global/press/en260224-2)) — a standards-body endorsement of a *technology*, not of AGL.

## 5. Certification and safety posture

There is none, and AGL says so in the right words. The SoDeV announcement's only safety sentence is forward-looking: "**AGL is collaborating with the Linux Foundation's ELISA Project to support future ASIL Functional Safety applications within SoDeV**" ([2025-12-05](https://www.automotivelinux.org/announcements/sodev/)) — collaboration toward, not a claim of, qualification. ELISA's own status is relevant context this campaign already holds: for Xen, wave 1's L04 review found the project's own wording is "the journey of Xen achieving formal certification", i.e. **no certificate** (`adjudications.md`, L04 section, citing `SW-L04-*`/Xen material).

What a customer therefore inherits: the entire safety case, the entire ISO 26262 argument for the kernel and the distro userspace, and no vendor safety manual. The components inside SoDeV that carry qualification *histories* — Xen (unqualified in the automotive sense per above), Zephyr, Yocto — are each somebody else's argument to make. No FMEDA, no assessor name, no certificate or report reference was found for AGL, and none is claimed; that is the correct reading, not a gap in this dossier. **No public certificate reference found.**

The one adjacent compliance fact that does exist is process-side, not product-side: Panasonic Automotive Systems (the Tier-1 shipping the AGL-derived cockpit) announced **ISO/IEC 5230 (OpenChain)** conformance for open-source licence compliance on 2025-12-22 and AGL-member OIN membership on 2025-11-20 ([Panasonic newsroom](https://news.panasonic.com/global/press/en251222-2)) — relevant to an adopter because it is the licence-obligation discipline a Yocto distribution forces on you, and this Tier-1 has formally evidenced it.

## 6. Hardware and OS reach

Pre-built images for **Vibrant Vimba 22.0.0**: Renesas **R-Car H3** dev board (Flutter demo image, explicitly the build *without* the binary graphics driver), **QEMU x86_64** (Qt and Flutter demos, plus VirtualBox/VMware notes), **Raspberry Pi 4** and **Pi 5**, with more targets in the 22.0.0 download directory. Known gap at release: **R-Car Gen3 unavailable**, use Sparrow Hawk. RISC-V: **StarFive VisionFive 2** builds exist but "can sometimes fail to fetch artifacts because of the upstream Git LFS quota" — an open-source-toolchain-on-RISC-V fragility, not a silicon one.

SoDeV's initial hardware envelope is narrower and stated as such: **Renesas Sparrow Hawk reference boards, cloud-based processor environments and virtual machines**, with "broader automotive system-on-chip support planned through 2026" ([LF press release, 2026-05-14](https://www.linuxfoundation.org/press/automotive-grade-linux-releases-open-source-sodev-reference-platform-for-software-defined-vehicles-and-welcomes-five-new-members)); V4H container support appears in the same release cycle via `meta-agl-ic-container`.

Porting to a new SoC generation is the ordinary Yocto exercise — vendor BSP layer plus machine config — and that is AGL's genuine advantage over vendor-locked stacks. It is also why the **Renesas axis is the hardware spine of the whole Japanese AGL story**: the reference boards are R-Car (H3, Sparrow Hawk, V4H), which means an AGL-derived programme arrives pre-committed to a silicon supplier.

## 7. Licensing and commercial terms

No licence gate at all, which is the point. Everything is open source and freely downloadable: Gerrit/`repo` manifests, pre-built images, SPDX SBOMs, docs, Jira. AGL-written components are Apache-2.0; the rest inherits upstream Linux/Yocto licences; **no single aggregate SPDX identifier is declared for a UCB release** (census SW-L12-043 and SW-L05-042, as recorded in L12 and L05) — an adopter must generate the aggregate from the published SBOM, which AGL does make trivially available. No evaluation licence, no NDA for the platform, no per-unit fee, no runtime redistribution restriction.

Cost lives in **membership** (Linux Foundation collaborative-project fees, not published) and in **engineering ownership**: nobody sells an AGL warranty. Where a customer wants a *supported* automotive Linux distribution with published safety qualification, the market alternatives (PTX distro, Red Hat In-Vehicle OS, EB corbos Linux — see D58) are where the certificates are; wave 1's own evidence is that Red Hat's safety story was being built in 2026 via the Ferrous Systems safety-qualified Rust collaboration announced 2026-10-13 ([Red Hat](https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system)).

## 8. Adoption evidence

This is where the dossier changes the census record. Wave 1 had AGL as *contributors, no production*. There is now a named, dated production program.

**In production (strongest evidence found):**
- **Mazda — all-new CX-5 Cockpit Domain Controller, built by Panasonic Automotive Systems.** Panasonic's own press release (Yokohama, **2026-07-07**) states its CDC "has been adopted in Mazda Motor Corporation's all-new MAZDA CX-5", describes an "updatable SDV platform" with **OTA orchestrator** across IVI/HUD/cluster, three synchronised displays, "first Japanese manufacturer to integrate the Unity 3D engine" in-vehicle, and that it "has also integrated **VirtIO**, an open-standard virtualization technology". European debut Dec 2025, Japan launch May 2026, worldwide rollout scheduled ([Panasonic](https://news.panasonic.com/global/press/en260707-2)). AGL's write-up of the AGL AMM Europe 2026 keynote by **Masashige Mizuyama (Panasonic Automotive Systems)** and **A. Nakadachi** goes further and says the CX-5 CDC "is **built on AGL SoDeV**" and was presented as "a direct account from two major automotive OEMs of how open-source virtualization frameworks are being used in shipping products" ([AGL blog, 2026-11-25](https://www.automotivelinux.org/blog/community-leadership-and-standards-keynotes-and-strategic-sessions-from-agl-amm-europe-2026/)). **Grading:** the product-in-CX-5 and VirtIO claims are **Grade A (Tier-1 primary PR)**; the "built on AGL SoDeV" attribution is **Grade B** — it is AGL's paraphrase of a joint session, and note that Panasonic's own customer-facing release names VirtIO but *not* AGL. The keynote PDF (hosted at sched.co) was fetched but is not machine-readable text, so slide-level detail is unverified here.
- **Toyota RAV4 (new) using Panasonic Automotive Systems IVI** — announced **2026-03-19** ([Panasonic](https://news.panasonic.com/global/press/en260319-4)). No AGL attribution in the release; recorded so the Japanese Tier-1's production base is visible, and as a likely AGL-derivative candidate to verify.

**Contribute-rather-than-ship (the census's original picture, still largely correct):**
- SoDeV is **led by Panasonic Automotive Systems and Honda** with "contributions from Toyota, Mazda, AISIN and Renesas" ([2025-12-05](https://www.automotivelinux.org/announcements/sodev/)); the May 2026 LF release uses the flatter "key contributions from" the same six. The led/contributed split matters and is missing from `SW-L12-044` — see §12. Honda's voice is on the record directly: **Kazuo Tsubouchi, Executive Chief Engineer, Honda Motor Co.**
- **Toyota** is credited by AGL with having "invested heavily in developing a generic, open-source Flutter embedder for AGL that any automaker or supplier can adopt" ([AGL blog, 2026-10-20](https://www.automotivelinux.org/blog/automotive-grade-linux-at-automotive-world-tokyo-2026/)) — that is contribution of an HMI toolchain layer, not a shipping car.
- New members as of **2026-05-14**: EMQ, **Lineo Solutions**, MediaTek, **VA Linux Systems Japan**, Very Good Ventures. Two of the five are Japanese embedded-Linux service houses; **EMQ contributes VeloRT and VeloFlux** to the UCB claiming they "have been verified across millions of mass-produced vehicles" (EMQ VP Jaylin Yu, in the LF release) — the only member in that batch bringing an asserted production-scale footprint with it.
- Event gravity is Japanese: SoDeV developer availability was announced at the **AGL All Member Meeting in Tokyo on 2026-05-14**; AGL showed SoDeV at **Automotive World Japan 2026** in Tokyo; the launch architecture discussion was at the **Automotive Linux Summit, Tokyo, 2025-12-08/10**. AGL AMM **Europe** 2026 ran Berlin, 2026-09-30/10-01 — with the headline production keynote being the Japanese pair.

**On wave 1's "Japanese axis still invests in a Linux Foundation home rather than a European one" thesis: supported, with two required amendments.**

- *Supported* — the only named production AGL-derived cockpit programme found anywhere in this dossier is Japanese-driven (Mazda via Panasonic), SoDeV is led by Panasonic and Honda, the reference silicon is Renesas, two of five 2026 joiners are Japanese, and the flagship events were in Tokyo. Nothing comparable ties a Japanese OEM to a European software home.
- *Amendment 1 — the API layer has a **domestic** home, not a European one either.* **JASPAR** (Japan Automotive Software Platform and Architecture) launched its API Working Group in **February 2025** and published its outputs as the open-source **"Yoriito"** project in **April 2026**; Yoriito Vehicle API **v0.1.0 → v0.2.0 released 2026-10-26** ([yoriito.dev](https://yoriito.dev/), [JASPAR news](https://www.jaspar.jp/news/english)). Yoriito is deliberately COVESA-referenced (its communication layer "takes COVESA VISS v3 as a reference" and "Yoriito Kura" is a Rust VISS server built on the COVESA VISS 3.0 spec), it was presented at the **AGL All Member Meeting** (JASPAR news 2026-06-02), and COVESA and JASPAR signed an **MoU on vehicle-API standardization announced 2026-06-19**. A **Honda** engineer (Tsubouchi) is simultaneously the Honda face at AGL, the JASPAR API WG presenter at AGL AMM Europe, and the person who quoted on SoDeV. So the Japanese axis is **multi-homing**: AGL for the distribution, JASPAR/Yoriito for the API, COVESA for the signal vocabulary — and JASPAR still holds its **2022-05-10 MoU with AUTOSAR** and attends AUTOSAR as a guest. "Linux Foundation *rather than* European" overstates it; "Linux Foundation for the platform, Japan for the API, with MoUs into both COVESA and AUTOSAR" is what the artefacts show.
- *Amendment 2 — the home is not exclusively Japanese any more.* EMQ (China) joining in May 2026 and donating two of its own components, plus MediaTek (Taiwan) joining on the same release, means AGL in 2026 is an **Asia-anchored** LF home rather than a Japan-only one. That strengthens the "not European" half of the thesis and weakens the "Japanese axis" framing.

## 9. Lock-in mechanics

Lock-in is **low in the ordinary commercial sense and high in a subtler one**.

Low: no licence, no runtime fee, no proprietary binary required to build, standard Yocto BSP model, open Gerrit, standard protocols (WebSocket/JSON, gRPC, VISS-adjacent VSS). A customer can fork the tree and never talk to AGL again. Nothing found forces a paid entitlement.

The binding factors that do exist:
1. **AFB is a private API surface inside an open project.** Apps written against `afb_bind`/`afb_verb_v2` and `agl-service-*` verbs are portable only to other AGL derivatives — not to AAOS (VHAL AIDL), not to Adaptive AUTOSAR (`ara::com`), not to KUKSA. The distribution is free; the *application interface* is a fork of its own.
2. **Fork-and-own is the documented adoption model.** Member programmes typically fork the demo stack and their own application interfaces (census SW-L12-043, as recorded in L12). Once forked, rejoining upstream UCB releases is a manual merge for the life of the programme — which is exactly why the two-line Yocto split in §2 hurts.
3. **Silicon coupling by construction.** The reference targets are Renesas (H3, Sparrow Hawk, V4H). Adopting AGL pre-biases the SoC decision; moving to a non-Renesas part is a BSP program, not a config change.
4. **You own the safety case entirely.** There is no SEooC, no safety manual, no FMEDA, no qualified toolchain bundle. For any ASIL-relevant use the migration cost is not "re-port", it is "build the argument from scratch". This is cheaper than a vendor's certified stack only if you have the staff to write it — which is precisely the Panasonic/Honda/Toyota/AISIN cost model, and precisely why a single-programme OEM gets less from AGL than the census's "technically low" lock-in label implies.
5. **No migration-cost estimate exists** in public material for leaving or entering AGL; none found from a credible third party.

## 10. Integration risk and known failure modes

- **A beta Qt ships in the "latest stable release".** Vimba 22.0.0's Qt is **6.12.0-beta3** ([AGL blog](https://www.automotivelinux.org/blog/automotive-grade-linux-announces-vibrant-vimba-v22-0-0/)). Combined with multiple UI frameworks in one image (Flutter 3.38.3, Qt beta, initial Slint), a "stable" umbrella release is really a compatibility matrix a programme must prune.
- **Release-day BSP holes.** R-Car Gen3 unavailable at Vimba release, with users directed back to Sparrow Hawk; VisionFive 2 builds intermittently fail on an upstream Git LFS quota. Both are recorded in the release notes themselves.
- **Demo-level defects still open** at release: SPEC-5576 (navigation progress bar rotated), SPEC-5607 (Flutter app labels misaligned), SPEC-5679 (Flutter settings Profiles button disappears after five minutes), SPEC-5703 (radio non-functional on VisionFive 2), SPEC-5704 (Qt media player Bluetooth switcher). These are HMI-demo bugs, not kernel bugs — but they are what a cluster/IVI team must clear.
- **Community health is real but contributor-concentrated.** Weekly developer meetings, expert groups, groups.io lists, Gerrit + Jira + LAVA hardware testing ([docs](https://docs.automotivelinux.org/en/master/)). Wave 1 could not capture commit counts (APIs unreachable from the host) and this dossier does not either, so the bus-factor claim cannot be quantified here. Qualitatively, the recurring named public faces are AGL staff (Walt Miner, Director of Community; Dan Cauchy, Executive Director) rather than distributed OEM maintainers.
- **The community itself has named its principal risk.** Two keynote titles at AGL AMM Europe 2026 were "Code Is Everyone's, But Is The Why?" and "From BSP Integration To Upstream Integration: Rethinking AGL's Role", both by Harunobu Kurokawa — an explicit statement that architectural rationale is not being preserved alongside the code, and that the BSP-integration model is the wrong long-term pattern ([AGL blog, 2026-11-25](https://www.automotivelinux.org/blog/community-leadership-and-standards-keynotes-and-strategic-sessions-from-agl-amm-europe-2026/)).
- **Directional risk from the census:** cockpit mindshare is contested by AAOS, and vehicle-API innovation moved to Eclipse SDV / uProtocol / KUKSA. AGL's counter-move is SoDeV — a *product-shaped* answer (pre-integrated image) to Eclipse's *spec-shaped* answer.

## 11. Alternatives and the actual trade

- **Eclipse SDV family (S-CORE, KUKSA, uProtocol, VSS/VISS consumers)** — European home, spec-and-component rather than distro, Apache-2.0, S-CORE at 1.0 (2026-12-15) with 279 contributors/63 committers but **no stack certification and no named production programme disclosed** (wave 1 `adjudications.md`, and dossier D13). Honest axis: Eclipse gives you more standards oxygen and less finished software; AGL gives you a bootable image and zero safety argument. If the requirement is "shipping cockpit in JP supply chain", AGL now wins on evidence; if it is "secure-by-construction platform components", S-CORE/TSF win on architecture and lose on production proof.
- **AAOS (Google)** — wins the cockpit/HMI slot by app-ecosystem gravity, loses on cluster/safety and on non-Google licence exposure; census notes AGL's cockpit footprint is "increasingly superseded by AAOS on the cockpit side".
- **A commercial safety-qualified automotive Linux** (Elektrobit **corbos Linux for Safety applications** — see D58; PTX; Red Hat In-Vehicle OS). These sell exactly what AGL does not: a documented ASIL path, safety manuals, and a vendor whose roadmap survives a spin-off. Trade: money, NDA BSPs, and lock-in to a configurator.
- **Yocto + your own distro** — the honest fallback. AGL's marginal value over that is the demo application set, AFB service bindings, the pre-integrated Xen/containers/Zephyr assembly in SoDeV, and the fact that Panasonic/Honda/Toyota/Mazda/AISIN/Renesas are converging on the same baseline. If you do not want that particular supply-chain alignment, plain Yocto is cheaper in freedom and more expensive in person-years.

## 12. Open questions and conflicts with census records

**Conflicts with wave 1 records (reported, not edited):**
1. **SW-L05-042 states "AGL ships quarterly 'UCB' (Upstream Code Base) releases".** Two problems: the expansion is **Unified Code Base**, not "Upstream Code Base"; and the observable cadence is annual umbrella releases with point maintenance releases (21.0.1–21.0.4, 22.0.1), not quarterly. Basis: download-server directory listing 2026-12-26 plus the two dated release announcements.
2. **SW-L05-042 leaves `version` unasserted.** It can now be asserted: current umbrella is **Vibrant Vimba 22.0.0 (announced 2026-10-20, Yocto Wrynose 6.0.2)** with 22.0.1 published; supported LTS-ish line is **Ultimate Unagi 21.0.4** (Yocto Scarthgap 5.0.16).
3. **SW-L12-044's adoption wording flattens the roles.** It says "Developed jointly by AGL member companies, with Panasonic Automotive Systems, Honda, Toyota, Mazda, AISIN and Renesas named as key contributors". The 2025-12-05 primary announcement is more specific: **led by Panasonic Automotive Systems, Honda and the AGL SDV Expert Group**, with **Toyota, Mazda, AISIN and Renesas as additional contributors**. The led/contributed distinction is the difference between an owner and a participant.
4. **SW-L12-043 / SW-L12-044 record no production adoption.** Found: **Mazda CX-5 (all-new) cockpit domain controller from Panasonic Automotive Systems (2026-07-07), described by AGL as built on SoDeV/VirtIO.** This moves AGL's `adoption_grade` from *announced/reference* to **in-production (Tier-1-confirmed product; LF-project attribution secondhand)**.
5. **Entity hygiene for other lanes:** **Panasonic Automotive Systems Co., Ltd. is renaming to "Mobitera Inc." effective 2027-04-01** — stated inside its own 2026-07-07 release. Wave 1's L03 record already carries "Panasonic/Mobitera"; L18 and L12 should carry the dated rename. Also note the brief's framing of Panasonic Automotive as "Apollo-majority since 2024-12-02" is wave-1-correct and does not appear in the Japanese AGL material.
6. **AGL's own website `about` page still carries a 2019 "last updated" stamp** while the project's live home has moved to `automotive.linuxfoundation.org` (linked from the Dec 2025 release) — pages on `automotivelinux.org` are therefore partly stale; flag re-check-needed for anything sourced only there.

**Questions not determinable from public material:**
- **How deep the Mazda/Panasonic AGL derivation actually is** — the keynote slides are a PDF that did not yield text here; needed: the slide deck as text, or a Panasonic engineering blog naming UCB version and layers. Until then "built on AGL SoDeV" stays Grade B.
- **Whether Toyota, Honda, AISIN or Denso have any *shipping* AGL-derived ECU** — all four appear as contributors only; no OEM release names AGL. Finding it would require a Japanese trade-publication teardown (NEC/Mazda-style) or an AGL AMM Japan talk.
- **Commit/ Contributor counts and bus factor.** Wave 1 could not reach the relevant APIs; this dossier did not re-attempt. Needed: LFX Insights or Gerrit export.
- **Whether SoDeV hardware breadth beyond Sparrow Hawk actually shipped in 2026** as promised ("planned through 2026"). Needed: the 2026-12 Automotive Linux Summit / Q1-2027 UCB release notes.
- **Membership numbers and fee tiers** — not published; would require the LFX membership page or LF financial statements.

**Engagement with wave 1's two promoted findings:**
- **"RISC-V is qualified in the toolchain before it is qualified in the car" — strengthened.** AGL builds and *demos* on open RISC-V silicon (StarFive VisionFive 2 at Automotive World Japan 2026, with the Flutter HMI and HVAC/media/settings apps), and its own notes concede the build is flaky for a non-automotive reason (an upstream Git LFS quota). So the Yocto/toolchain path to RISC-V works today on non-AEC hardware, while nothing in the AGL material touches a qualified RISC-V automotive part. This is the finding's shape exactly: the software stack runs ahead of qualified silicon.
- **"Memory shortage as an architectural driver" — not directly evidenced here, and it should not be forced.** AGL/SoDeV *is* a consolidation instrument (ECU consolidation, containers and hypervisor on one SoC, VirtIO hardware abstraction), which is the software response to the same cost pressure; but no AGL document quantifies DDR, BOM or memory. The quantified version of this claim lives in the China silicon records — Horizon's ~30 % DDR reduction / ≈$500 system-cost saving for cockpit-driving fusion (wave 1 `SW-L06-068`/`L06-052`) and SemiDrive X10's 128-bit LPDDR5X 9600 MT/s marketing — see D59 and D60. For AGL the correct sentence is: *constraint is stated qualitatively, never in memory units.*

## Sources

1. AGL — "Automotive Grade Linux Announces Vibrant Vimba v22.0.0", 2026-10-20 — https://www.automotivelinux.org/blog/automotive-grade-linux-announces-vibrant-vimba-v22-0-0/
2. The Linux Foundation — "Automotive Grade Linux Releases Open Source SoDeV Reference Platform … and Welcomes Five New Members", 2026-05-14 — https://www.linuxfoundation.org/press/automotive-grade-linux-releases-open-source-sodev-reference-platform-for-software-defined-vehicles-and-welcomes-five-new-members
3. AGL — "Automotive Grade Linux Launches Open Source SoDeV Reference Platform to Accelerate Software Defined Vehicles", 2025-12-05 — https://www.automotivelinux.org/announcements/sodev/
4. AGL — "Community, Leadership, and Standards: Keynotes and Strategic Sessions from AGL AMM Europe 2026", 2026-11-25 — https://www.automotivelinux.org/blog/community-leadership-and-standards-keynotes-and-strategic-sessions-from-agl-amm-europe-2026/
5. AGL — "Automotive Grade Linux at Automotive World Tokyo 2026", 2026-10-20 — https://www.automotivelinux.org/blog/automotive-grade-linux-at-automotive-world-tokyo-2026/
6. Panasonic — "Mazda Selects Panasonic Automotive Systems' Cockpit Domain Controller for All-New CX-5", 2026-07-07 — https://news.panasonic.com/global/press/en260707-2
7. Panasonic — "Panasonic Automotive Systems secures industry-wide endorsement for its initiative to standardize VirtIO device virtualization technology", 2026-02-24 — https://news.panasonic.com/global/press/en260224-2
8. Panasonic — "Toyota Motor Corporation adopts Panasonic Automotive Systems' in-vehicle infotainment system in its new RAV4", 2026-03-19 — https://news.panasonic.com/global/press/en260319-4
9. Panasonic — "Panasonic Automotive Systems achieves conformance with the international standard ISO/IEC 5230 (OpenChain)", 2025-12-22 — https://news.panasonic.com/global/press/en251222-2
10. JASPAR — What's New (English), items 2026-11-11 / 2026-06-19 / 2026-06-02 / 2026-04-21 / 2022-05-10 — https://www.jaspar.jp/news/english
11. Yoriito (JASPAR) project home — https://yoriito.dev/ ; repository https://github.com/yoriito/vehicle-api
12. AGL documentation — https://docs.automotivelinux.org/en/master/ ; about page — https://www.automotivelinux.org/about/
13. AGL download server release index and per-codename version directories — https://download.automotivelinux.org/AGL/release/ (directory listing read 2026-12-26)
14. AGL AMM Europe 2026 keynote PDF (fetched, not text-extractable) — https://hosted-files.sched.co/aglammeu2026/23/202609_AGL_AMM_Keynote_Mizuyama-Nakadachi_r02.pdf
15. Wave 1 records: SW-L12-043/044 as recorded in L12; SW-L05-042 and L05-021 as recorded in L05; `adjudications.md` L04/L06/L12 sections — https://ferrous-systems.com/blog/ferrous-systems-brings-safety-qualified-rust-toolchain-to-qnx-sdp-8-0/ ; https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system

## Machine-readable summary
```yaml
id: D57
record: SW-L12-043
artifact: AGL Unified Code Base (Vibrant Vimba 22.0.0 / Ultimate Unagi 21.0.4) + SoDeV reference platform
owner: Automotive Grade Linux (Linux Foundation collaborative project)
buildable: conditional
evidence_grade: A
cert_refs_found: [none public — AGL claims no ISO 26262 qualification for the umbrella build; SoDeV states only "future ASIL" collaboration with LF ELISA; Panasonic Automotive Systems separately holds ISO/IEC 5230 OpenChain conformance (2025-12-22)]
licence_model: open source, per-component (Apache-2.0 for AGL-authored components), no aggregate SPDX id; free download and build, no eval licence or NDA; cost = LF membership plus self-owned safety case
adoption_grade: in-production
lock_in: low
open_questions:
  - How deep is the Mazda CX-5 CDC AGL/SoDeV derivation (UCB version, layers used)? Slides not machine-readable
  - Do Toyota, Honda, AISIN or Denso ship any AGL-derived ECU, or only contribute?
  - Contributor counts, commit velocity and bus factor (LFX/Gerrit not reachable in wave 1 or here)
  - Did SoDeV meet its "broader SoC support through 2026" plan beyond Renesas Sparrow Hawk?
  - Why does AGL maintain two umbrella lines on different Yocto bases and is there a stated migration policy?
  - AGL membership count and fee tiers
```
