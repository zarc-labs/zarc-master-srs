# Ferrocene — Ferrous Systems GmbH (Safety-qualified Rust toolchain)

**Layer** L11 · **Census records** SW-L11-002 (primary), SW-L06-008 (silicon-lane duplicate, merged); entity L11-002 · **As of** 2026-12-26 · **Confidence** high on §1–§7 (primary docs read), medium on §8

## 1. What it actually is

Not a new compiler. Ferrocene is a **downstream fork of `rustc` and `cargo`** — the repository README states it plainly: "It is a proper downstream of the main Rust compiler - rustc, maintained by the Rust project on `rust-lang/rust`" ([repo README](https://github.com/ferrocene/ferrocene), main branch, read 2026-12-26). What the customer buys is not different code generation but **a quality-managed build of upstream Rust plus a qualification dossier**: procedures, test suites, traceability matrices, a Safety Manual, a Ferrocene Language Specification (FLS) that pins the language subset in scope, and re-qualification on every release.

The concrete artefacts a developer installs: `criticalup` (Ferrocene's rustup-equivalent installer, open-sourced with the toolchain) which lets you run `cargo +ferrocene build`, drop-in `rustc`/`cargo` binaries, target-specific documentation packages, and the two lint hooks that make the safety case enforceable in CI — `#![warn(ferrocene::unvalidated)]` and `#[ferrocene::prevalidated]` ([Ferrocene 26.11.0 release notes](https://ferrocene.dev/blogs/ferrocene-26110/), 2026-12-17).

The marketing claim "100% drop-in compatible with the main Rust compiler" is significant and is a *deliberate engineering constraint*, not just positioning: Ferrocene's own qualification plan documents the merge strategy, upstream integration, patch reversion and backporting process, and the stated policy is that quality fixes go upstream ([Qualification Plan, public](https://public-docs.ferrocene.dev/main/qualification/plan/index.html), Doc ID `QP-b914a708b2b173a972273a9c6ac27cc7fddf3764`).

## 2. Version and release reality

- **Current release: Ferrocene 26.11.0, published 2026-12-17** ([release notes](https://ferrocene.dev/blogs/ferrocene-26110/); [Ferrous Systems blog](https://ferrous-systems.com/blog/ferrocene-26-11-0/), December 2026). It updates the compiler and libraries to match **Rust 1.99.1**.
- **Stated cadence: quarterly** ("Ferrocene's 3-month release cycle" vs rustc's 6-week cycle, [ferrocene.dev](https://ferrocene.dev/)). Version scheme is `YY.MM.patch`, so the naming itself encodes the cadence.
- Observed 2026 train from primary/secondary sources: **26.02.0** (certified core subset for automotive, released Feb 2026; trade coverage [eeNews 2026-03-19](https://www.eenewseurope.com/en/ferrocene-26-02-0-automotive-core-certification/)) → **26.05** (RHIVOS target support; [Ferrous Systems blog 2026-07-28](https://ferrous-systems.com/blog/ferrocene-26-05-0/)) → **26.08** (announced 2026-11-17, first release with qualified **Armv8-A and x86-64 targets for QNX SDP 8.0**, including `std` support on those targets; [Ferrous Systems](https://ferrous-systems.com/blog/ferrous-systems-brings-safety-qualified-rust-toolchain-to-qnx-sdp-8-0/)) → **26.11.0** (2026-12-17: EN 50716 railway qualification, certified `alloc` subset, two new Armv8-M Mainline bare-metal targets).
- **Support policy:** the Individual tier includes "2 years of patch releases for select versions"; Enterprise includes "Patch releases for any version you request" ([pricing page](https://ferrocene.dev/pricing/)). So LTS is a *paid tier differentiator*, not a branch policy.
- **The qualification is "rolling", not per-release.** The Document List describes "the Ferrocene rolling qualification dossier" ([DL](https://public-docs.ferrocene.dev/main/qualification/document-list/index.html), Doc ID `DL-72acdc6881ebed3c551af45c8a2ac2d354a0ef62`), and the Safety Manual says "This qualification applies to **Ferrocene rolling**, limited to: rustc **1.102.0**". Two consequences a buyer must understand: (a) the qualified language baseline in the *public preview* docs (rustc 1.102.0) is *ahead of* the language baseline in the 26.11.0 release notes (Rust 1.99.1) — the docs on `main` track the development branch, not the shipped product; (b) a rolling dossier is cheaper to maintain than per-version re-qualification but means the customer's evidence snapshot must be pinned by version and document hash, not by release name.
- Pace vs the automotive cycle: Ferrocene moves roughly **4× per year** against a 3–5-year ECU programme. This is the opposite problem to AUTOSAR tooling, and the mitigation is explicitly *commercial* (freeze on a version and pay Enterprise for backports) rather than structural.

## 3. Interfaces a developer touches

- `rustc` / `cargo` — unmodified CLI surface (drop-in). `criticalup link` to register the toolchain, `cargo +ferrocene build`.
- **Ferrocene-specific attributes/lints (proprietary extension, not upstream Rust):** `#![warn(ferrocene::unvalidated)]`, `#[ferrocene::prevalidated]` (on functions, and — as of 26.11.0 — modules, traits and `impl` blocks), `#[ferrocene::requires_validation]` on trait methods, and `#[allow(ferrocene::unvalidated)]` after a user proof. This is the mechanism by which certified-subset compliance is machine-checked ([26.11.0 notes](https://ferrocene.dev/blogs/ferrocene-26110/); [Safety Manual §12.1](https://public-docs.ferrocene.dev/main/safety-manual/core/subset.html)).
- `#[global_allocator]` — the hook you must wire to a **user-supplied, suitably certified allocator** before `alloc::alloc::{alloc, dealloc, realloc}` are usable in a certified context ([26.11.0 notes](https://ferrocene.dev/blogs/ferrocene-26110/)).
- Mandatory compiler options imposed by the Safety Manual: `-C panic=abort` and `-C prefer-dynamic=no` (see §5).
- **Ferrocene Language Specification (FLS)** — a written specification of the language subset in scope, with a traceability matrix tying FLS requirements to the test suite ([Qualification Report](https://public-docs.ferrocene.dev/main/qualification/report/index.html), Doc ID `QR-09ebb9e3e0a971049f399b5899ef554d58f3bbe6`; Traceability Matrix at `qualification/traceability-matrix.html`). This is unusual and material: almost no C/C++ automotive compiler in this study publishes a written language spec tied to tests.
- FFI to C/C++ (and Python via bindings) per the census; the Safety Manual has explicit sections on "Building Mixed-language Programs" and "Performing System Calls", meaning mixed-language builds are *inside* the qualified use cases rather than outside them.
- **No IDE plugin is a qualification artefact.** Census record SW-L11-002 lists "IDE plugin and test framework APIs"; the public Safety Manual and Qualification Report have no IDE component in scope. JetBrains appears on the partner wall, not in the qualified scope. Treat IDE integration as unqualified tooling.

## 4. Standards and conformance

Separating the three verbs, per the Safety Manual and 26.11.0 release notes (both primary):

| Standard | Claim | Correct verb | Evidence |
|---|---|---|---|
| **ISO 26262:2018** | ASIL D / **TCL 3** for the compiler toolchain | **qualified** (a software tool, not a product) | TÜV SÜD; Safety Manual scope statement |
| **IEC 61508:2010** | **class T3** for the toolchain | **qualified** | Safety Manual: "industrial [IEC 61508:2010] (class T3)" |
| **EN 50716:2023** (railway) | **class T3** toolchain; SIL 2 library subset | **qualified** — new in 26.11.0, all qualified targets | 26.11.0 release notes |
| **IEC 62304:2006 + AMD1:2015** | **Class C** | **qualified** (first Rust toolchain to achieve it, announced 2025-01-14) | Safety Manual; [BusinessWire 2025-01-14](https://www.businesswire.com/news/home/20250114192138/en/Ferrocene-Becomes-First-Rust-Toolchain-to-Achieve-IEC-62304-Qualification) |
| **ISO 26262:2018 / IEC 61508:2010 / EN 50716:2023 — library** | ASIL B / SIL 2 / SIL 2 for a **subset of `core` and `alloc`** | **certified** (third-party, TÜV SÜD) | Safety Manual; [BusinessWire 2025-12-03](https://www.businesswire.com/news/home/20251203818102/en/Ferrous-Systems-Achieves-IEC-61508-SIL-2-Certification-for-Rust-Core-Library-Subset) |
| **IEC 61508 SIL 4 / EN 50716 SIL 4 / DO-178C DAL C** | *customer* certification targets | **supported, not held** — "supports customer certification efforts toward" | [ferrocene.dev](https://ferrocene.dev/); [industries page](https://ferrocene.dev/industries/) |
| **ISO 9001** (Ferrous Systems QMS) | certified | **certified** — TÜV SÜD ISO 9001 certificate badge on ferrous-systems.com | [ferrous-systems.com footer](https://ferrous-systems.com/) |

**Claim drift worth flagging.** The 2023 announcement said "we've also gone for the highest level of risk reduction and qualified it at **SIL4**" ([Officially Qualified blog, 2023-11-08](https://ferrous-systems.com/blog/officially-qualified-ferrocene/)). Today's primary documents say IEC 61508 **class T3 / SIL 3 for the toolchain**, supporting customers toward SIL 4; the repo `README.md` on `main` still says "IEC 61508 (SIL 4)". Three public artefacts, three phrasings. The Safety Manual is the authoritative one and it says **T3**. Note also that IEC 61508 tool *classes* (T1/T2/T3) and SIL levels are different axes; conflating them is exactly the "conformant vs certified vs compatible" failure SHARED-2 §4 targets.

**Conformance to a language standard:** there is no ISO/IEC 36106-style conformance claim for Rust — Rust has no such standard — so the FLS *is* the normative surface, and it is Ferrocene's own document. That is a genuine (if unavoidable) gap in the conformance story.

## 5. Certification and safety posture — the tool-qualification story

**Assessor:** TÜV SÜD (Product Certification / PS branch).
**Certificate reference:** **`Z10 123030 0001 Rev. 00`**, verbatim as the query string Ferrous Systems links into the TÜV SÜD certificate database ([blog, 2023-11-08](https://ferrous-systems.com/blog/officially-qualified-ferrocene/) → `tuvsud.com/en/services/product-certification/ps-cert?q=Z10+123030+0001+Rev.+00`). Certification was issued in late October 2023 ("TÜV SÜD officially sent over the certification on Monday October 29", i.e. 2023-10-30 as reported); it qualified **Ferrocene 23.06.0, based on Rust 1.68**. *Access note:* the TÜV SÜD certificate database returned **HTTP 403** to automated fetch on 2026-12-26, so the certificate number is confirmed from Ferrous Systems' own dated link, not independently from the database — mark as `single-source-by-access`.
**Library certification:** a separate, later achievement — TÜV SÜD certified the Rust **core library subset** to IEC 61508 **SIL 2** (announced **2025-12-03**), and the 26.11.0 notes add a certified subset of **`alloc`**. ISO 26262 **ASIL B** for the core subset dates to the 26.02 line (Feb 2026).
**Assessor reports are public as documents.** The qualification dossier in the public preview consists of: Safety Manual (`SM-33ba69702ce7d141d857d45524302072de90c75e`), Qualification Plan (`QP-…`), Evaluation Report (`ER-d8a1c0f78fd463abac040036ef1c752cb3a45d01`), Qualification Report (`QR-09ebb9e3…`), Document List (`DL-72acdc68…`), a Traceability Matrix, and two assessor **Technical Reports** published as PDFs (`qualification/technical-report.pdf` for the toolchain, `certification/library-technical-report.pdf` for the library). The public index describes the technical report as "Technical report of the qualification, written by the assessor". At the time of checking (2026-12-26) the `technical-report.pdf` path returned **404 on the public preview** while its HTML siblings resolved — i.e. the assessor's own report is the one artefact not in the free set. *That is the boundary of the openness story and belongs in §7.*

**What the Safety Manual forbids / imposes (§8 rustc constraints, verbatim identifiers).** These are the assumptions a customer inherits, and they are unusually specific:

- `RUSTC_CSTR_0010_INSTALL` — install verification procedure must be run before use.
- `RUSTC_CSTR_0020_CLEAN_ENV` — disallowed environment variables must be unset (see "Degraded Environment").
- `RUSTC_CSTR_0030_BUILD_MONITORING` — **the user shall inspect the build logs** to verify all actions completed, in order, with the proper tool versions and options. This is a manual CI step and the single most operationally annoying constraint in the list.
- `RUSTC_CSTR_0040_CLEAN` — the build environment must be clean of prior artefacts before the final safety build.
- `RUSTC_CSTR_0050_WARNING_ERROR` — **`-D warnings` (treat all warnings as errors) is mandatory for the final build.** On a legacy codebase this is not a switch, it is a project.
- `RUSTC_CSTR_0060_PARALLEL` — **no source modification while the safety build is in progress.**
- `RUSTC_CSTR_0070_TEST` — ISO 26262-8:2018 clause 11.4.9 integrated-test objectives must be run on the final artefacts with build protocols "as close as possible" to the final build.
- `RUSTC_CSTR_0080_KP` / `RUSTC_CSTR_0090_NEW_KP` — the user must implement mitigations for **Known Problems** and *regularly re-inspect* newly reported ones. Open-ended, permanent obligation.
- `RUSTC_CSTR_0100_UNSAFETY` — the user must identify and evaluate the risk of **every `unsafe` block**. (Rust's memory-safety selling point does not remove this; it relocates it to declared seams.)
- `RUSTC_CSTR_0110_INTERRUPTS` — user must structure code so **hardware interrupts cannot create data races**.
- `RUSTC_CSTR_0120_LINKER_SCRIPTS` — user must verify linker scripts are interpreted correctly by `rust-lld`.
- `RUSTC_CSTR_0130_PROC_MACRO_NO_ATTRIBUTE` — no attributes on a proc-macro implementation function except `proc_macro`, `proc_macro_derive`, `proc_macro_attribute` (documented as "a precautionary measure and will be lifted or widened in the future").
- `RUSTC_CSTR_0150_PROC_MACRO_NO_LINKER_SCRIPT` — no linker scripts when compiling a proc-macro crate (same "precautionary" note).

**Library constraints (§13), which bite hardest on architecture:**

- `LIBS_CSTR_0010_SUBSET` — only the certified subset of the certified libraries.
- `LIBS_CSTR_0030_SUBSET_ONLY_STABLE` — no experimental functions in the subset.
- `LIBS_CSTR_0060_VERIFY_MACROS` — the user must verify macro-generated code is correct.
- `LIBS_CSTR_0050_VERIFY_ARCH` — architecture-specific code is the user's obligation, naming `core::arch::*` and `core::hint::spin_loop`: "We only guarantee that the compiler emits the correct instructions that you asked for, not that the instructions make sense in context."
- `LIBS_CSTR_0070_GLOBAL_ALLOCATOR` — user must verify their `GlobalAlloc` implementation matches the trait contract.
- `LIBS_CSTR_0020_PANIC_ABORT` — **always `-C panic=abort`.**
- `LIBS_CSTR_0040_MATCHING_VERSION` — certified-library and `rustc` versions must match.
- `LIBS_CSTR_0080_LINK_STATIC` — **static linking only** (`-C prefer-dynamic=no`).

`panic=abort` plus static-only linking is the most consequential pair here. It rules out unwinding-based panic recovery across FFI, rules out `catch_unwind` as a safety mechanism, and constrains how Rust components can be embedded in a dynamically-loaded AUTOSAR Adaptive application. A design that assumes panic-recover semantics has to be re-architected, not re-flagged.

**Standard clauses the customer explicitly inherits** (Safety Manual §1.1, verbatim references): ISO 26262:2018 **Part 8 clause 11.4.2** — the user must verify the validity of the *predetermined TCL* before use; and **clause 11.4.3** — the user must ensure that usage, environment and functional constraints comply with the tool's evaluation criteria or qualification. For medical, IEC 62304 clauses **5.1.4**, **5.1.10**, **5.1.11** (tool must appear in the software development plan and under configuration-item control), with Annex C.7 pointing back to IEC 61508 techniques.

**Certified scope boundary — read this before planning an ECU.** The Safety Manual's qualification-scope table lists exactly one qualified host, **x86-64 Linux (glibc)**, and these targets:

| Target | Certified libraries | Other |
|---|---|---|
| Armv8-A bare-metal (hard-float) | `core`, `alloc` | — |
| Armv7-R bare-metal (hard-float) | `core`, `alloc` | — |
| Armv7E-M bare-metal (soft-float and hard-float) | `core`, `alloc` | — |
| Armv8-M Mainline bare-metal (soft-float and hard-float) | `core`, `alloc` | added 26.11.0 |
| x86-64 Linux (glibc) | `core`, `alloc`, **`std`, `test`** | `proc_macro` = "qualified libraries", **host platform only** |

Plus target-specific manuals adding their own scope sections: **QNX 7**, **QNX SDP 8.0+** (Armv8-A and x86-64; Doc ID `QNXEM-6ca40cdc0b23da3d8e5d06f06d2963da5859e4af`), and **Red Hat In-Vehicle OS** (Armv8-A RHIVOS 2, target triple `aarch64-rhivos2-linux-gnu`; Doc ID `RM-acf0b107c64addca78148ce8659ae9e31e8c2e41`). The Safety Manual warns that installation packages may contain additional target documentation with their own "Qualification Scope" section which must be read *in addition*.

Two hard reads from that table: **`std` is certified only on x86-64 Linux** — on bare-metal Arm you are a `no_std` shop — and **there is no Windows host in the qualified scope**, which collides with the fact that most Classic-AUTOSAR ECU build farms run Windows. Ferrous Systems promised Windows host support back in October 2023 ([open-sourcing blog](https://ferrous-systems.com/blog/ferrocene-open-source/)); as of the 26.11 scope table it is still not a qualified host.

## 6. Hardware and OS reach

Qualified/announced targets: Armv8-A (bare-metal + Linux + QNX + RHIVOS), Armv7-R (the lockstep-class real-time Arm profile — this *is* relevant to safety ECUs), Armv7E-M and Armv8-M Mainline bare-metal (Cortex-M3/M4/M33/M55 class, soft and hard float), x86-64 (bare-metal, Linux, QNX). OS/RTOS reach: Linux, **QNX SDP 7 and 8**, **Red Hat In-Vehicle OS**, "RTOS of choice upon request".

**What is absent, and it is the point:** no **Infineon TriCore/AURIX**, no **Renesas RH850**, no **NXP S32/PowerPC** in any published qualification-scope table. The census record SW-L11-002 lists "Infineon AURIX TC3xx via partner integrations" and "RISC-V" under `bsp`; neither appears in the Safety Manual or 26.11.0 scope. The strongest Rust-on-safety-MCU route in the market today is **HighTec's** qualified Rust compiler for AURIX TC3x/TC4x (see D36), not Ferrocene. So the §2 finding *"RISC-V is qualified in the toolchain before it is qualified in the car"* needs a Ferrocene-specific corollary: **Ferrocene is qualified on Arm and x86 before it is qualified on the automotive safety MCU core.** Its realistic 2026 automotive home is the high-performance compute node (Armv8-A + QNX/RHIVOS), not the body/chassis MCU.

Portability is the product's strongest axis: it is upstream Rust, so a port to a new SoC is a `rustc` target question plus a **target-specific re-qualification document**, not a vendor dialect migration. Ferrous Systems says "Regular requalification enables customers to benefit from the latest Rust features" and offers "Target enablement" as an Enterprise line item.

## 7. Licensing and commercial terms — the licence is genuinely open; the *evidence* is the product

**Read the licence artefact, not the characterisation of it.** The repository root carries `LICENSE-APACHE` (Apache-2.0, verbatim text confirmed) and `LICENSE-MIT` (MIT, "Copyright (c) The Rust Project Contributors"), and every source file carries `SPDX-License-Identifier: MIT OR Apache-2.0` (confirmed by reading `README.md` header lines directly from `raw.githubusercontent.com`, 2026-12-26). There is no `LICENSE.md` and **no "Ferrocene Commercial License" file in the repository.** So:

- **Census record SW-L11-002 is wrong on the licence**, and its note that "the claim that Ferrocene went open source is wrong in the OSI sense" is itself the error. MIT OR Apache-2.0 is an OSI-approved dual licence; production and commercial use require **no licence fee and grant redistribution rights** in the Apache-2.0 sense (including the patent grant). SW-L06-008 has it right.
- The commercial-licence model did exist: Ferrocene launched in 2023 under closed/commercial terms and was **open-sourced on 2023-10-04** under "the classic Rust license: Apache-2.0 OR MIT". One honest caveat survives from that era and is in the primary source: Ferrocene **23.06.0** "contains proprietary information of a previous partner of ours, and its source code cannot be open sourced as-is"; Ferrous Systems committed to open 23.06.1 and all future qualified versions ([open-sourcing blog](https://ferrous-systems.com/blog/ferrocene-open-source/)). So *one historical release* was not open — a nuance the census inverted into a present-tense licence claim.
- Even the open-sourcing blog's own framing matters for diligence: "**we won't be able to accept contributions from the general public**" because contributions must meet qualification standards. Apache/MIT source with a closed contribution door is closer to *cathedral-with-open-source-licence* than to a community project — relevant to §10 bus-factor.

**What is actually sold (this is the real story).** Two public tiers ([pricing](https://ferrocene.dev/pricing/), read 2026-12-26 — one of very few *published* prices in this entire study):

| Tier | Price | Includes |
|---|---|---|
| **Individual** | **€25 / month / seat**, or **€240 / year / seat** | "Full access to all Rust high-assurance compilers", basic e-mail support, **2 years of patch releases for select versions** |
| **Enterprise** | Custom | **"Qualification signatures and assessor reports"**, premium support, "Patch releases for any version you request", integration assistance, **target enablement**, training, **certification assistance** |

The 2023 launch terms are also on the record: initial availability was "a minimum order of 10 license seats for 12 months, starting at €2,400", with the self-serve individual option at €25/month arriving "in early 2024" ([Officially Qualified blog](https://ferrous-systems.com/blog/officially-qualified-ferrocene/)).

**The commercial boundary is the signature, not the source.** Every public document page carries a "Digitally signed: **Unsigned**" marker and the banner "This is a preview from our development branch. It might be incomplete or inaccurate", and links out to `docs.ferrocene.dev` ("Documentation access for customers") and `customers.ferrocene.dev`. The original blog is explicit that what you buy is "**Ferrous Systems' digital signatures of the qualification documents (to present to the assessors when certifying your projects)**", plus pre-built validated binaries and rendered qualification documents for all versions. On 2026-12-26 the customer-only `safety-manual/signature/index.html` path returned 404 on the public site and `qualification/technical-report.pdf` returned 404 — consistent with signed/assessor artefacts being gated.

**Evaluation access:** no licence server, usable fully offline and in air-gapped environments ([26.11.0 notes](https://ferrocene.dev/blogs/ferrocene-26110/)) — a materially better DevOps story than every proprietary competitor in this lane, and a direct contrast to D34/D35. Since the source is MIT/Apache and the docs public, a prospective customer can audit the entire qualification method **before** paying, which the vendor markets deliberately ("know before you buy").

**Funding/company:** Ferrous Systems GmbH, founded 2018 in Berlin per the Red Hat boilerplate (Ferrocene initiative started 2019); HQ Berlin, "engineers worldwide". No headcount, revenue or funding figure is public; a company-profile source reports no outside funding raised (secondary, low confidence). "Ferrocene is a registered trademark of **Critical Section GmbH**" — the company's former legal name, still stamped on every qualification document.

## 8. Adoption evidence

Named production users from the vendor's own [industries page](https://ferrocene.dev/industries/) and homepage testimonials — **none of them an automotive OEM or Tier-1 in series production**:

| User | What they build | Domain | Sourcing quality |
|---|---|---|---|
| **Sonair** (Norway) | ADAR software-defined 3D ultrasonic sensor; cites accelerated certification | aviation/maritime sensing | vendor case study PDF (`Sonair_Case_Study_10_2026.pdf`); vendor-supplied |
| **Boliden** (Sweden) | Kiteshield mine-autonomy mixed-traffic safety | mining/off-highway | vendor case study PDF (`Kiteshield_Case_Study_09_26.pdf`) |
| **OxyPrem** (Germany) | neonatal brain-oxygen monitoring | medical (IEC 62304) | vendor case study PDF (`OxyPrem_Case_Study_11_26.pdf`) |
| **Red Hat** | Ferrocene enabled on Red Hat In-Vehicle OS | automotive platform | [Red Hat press release, 2026-10-13](https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system) — **a collaboration, not a programme** |

**The Red Hat item is the automotive-relevant one and its own text sets the maturity correctly:** "Ferrocene 26.05 currently supports Red Hat In-Vehicle Operating System with a qualified `aarch64-rhivos2-linux-gnu` target, allowing software engineering teams to begin developing and testing applications immediately. **Full general availability of the joint solution is planned for the second half of 2027, aligned with safety-certified Red Hat In-Vehicle Operating System releases.**" That last clause is an admission that the *OS* is not yet safety-certified — which the PR's own bullet points blur by describing the outcome as certifiable "as platform certification completes". Also note the PR's boilerplate says Ferrocene is "certified under ISO 26262 up to ASIL D" where Ferrocene's own Safety Manual says *qualified* — a live example of the qualified/certified conflation this study is meant to catch, coming from a partner's press release rather than from the vendor.

**Automotive production use: not established from public material.** As of 2026-12-26 there is no named OEM or Tier-1 series-production ECU running Ferrocene-qualified Rust. Ferrous Systems' own claim for the 2023 qualification was capability, not deployment: "Rust can now be used to develop software for electronic systems in series production road vehicles." Ecosystem partners shown on the About page (QNX, Green Hills, Red Hat, DDC-I, emlix, SYSGO, LYNX, **AbsInt**, T-Software, SEGGER, **Lauterbach**, Slint, JetBrains, Arm, ST, NXP, Rust Foundation, Eclipse Foundation, SOAFEE) indicate the channel strategy — OS and tooling vendors, not car makers. `adoption_grade: announced`, not `in-production`.

## 9. Lock-in mechanics

Deliberately minimal by design, but four real bindings survive the open licence:

1. **The qualification dossier.** The §12/§13 constraints and the TCL 3 / ASIL D evidence are Ferrocene-specific. Leaving means re-running ISO 26262-8 clause 11 tool qualification against a different compiler with no assessor report. This is the same mechanism the census identifies for every toolchain in this lane and it is the dominant one.
2. **Signed evidence is subscription-scoped.** You can build from MIT/Apache source, but the assessor-facing, *signed* document set, per-version patch availability, and "certification assistance" sit behind Enterprise. A programme that switches to self-built binaries loses the artefact its customer's safety manager reviewed.
3. **`ferrocene::unvalidated` / `prevalidated` / `requires_validation` annotations.** These are Ferrocene-namespace attributes; upstream `rustc` will not recognise them, so an annotated codebase does not build unmodified with stock Rust without cfg/licence-aware tooling or lint-allow scaffolding. Small in volume, permanent in effect — every certified-subset claim in the safety case is expressed in this dialect.
4. **Certified-subset membership as a negotiating asset.** §12.1: if a needed function is outside the subset, the documented remedy is "contact Ferrous Systems to discuss the option of adding your desired function to the certified subset". Subset breadth is therefore a vendor relationship, not a standard.

Counter-weight: **no licence server, offline/air-gap operation, drop-in `rustc` compatibility, and a public language specification** mean the exit path is unusually concrete here compared with D34/D35. Migration cost concentrates in *re-qualifying the new tool*, not in rewriting the code. The retention mechanism is support and re-qualification on upgrade, exactly as SW-L06-008 characterises it.

## 10. Integration risk and known failure modes

- **Rust-in-MCU tooling immaturity, not compiler immaturity.** SW-L11-002's `integration_risk` note is correct on this point even where its licence note is wrong: "surrounding AUTOSAR BSW, debug and static-analysis support for Rust is less mature" than the compiler. There is no AUTOSAR C++/Rust interop story, and MISRA has no Rust ruleset — the coding-standard layer for Rust in automotive is still being written (SCR consortium work; Ferrous Systems joined the Safety-Critical Rust Consortium 2024-06-12 per [BusinessWire](https://www.businesswire.com/news/home/20240612011285/en/Ferrous-Systems-Announces-Membership-in-Safety-Critical-Rust-Consortium)).
- **Known-Problems obligation is permanent.** Constraints `0080_KP` and `0090_NEW_KP` mean a programme must keep reading the Known Problems manual and re-mitigate. Because Ferrocene tracks a fast-moving upstream, the Known Problems list is a live document — a background cost that appears in no procurement slide.
- **`-D warnings` + `panic=abort` + static-only** will break existing Rust codebases that rely on dynamic linking or panic unwinding, and `-D warnings` on a mature crate tree typically means an allow-list cleanup project.
- **Build-log inspection (`0030_BUILD_MONITORING`)** resists automation: it is a human verification step inside an otherwise CI-native flow.
- **Community health / bus factor:** Ferrocene is a single-vendor downstream with an explicit no-public-contributions policy at open-sourcing. Contributor concentration is total by design; mitigations are the public source (forkability) and the presence of **KDAB as a second named lead service provider** ([About page](https://ferrocene.dev/about/)), which gives a support path independent of Ferrous Systems for consulting at least.
- **Doc-vs-product skew.** The public preview docs describe `main` (rustc 1.102.0) while the shipping release tracks Rust 1.99.1. Anyone reading the public Safety Manual as the spec for the binary they bought is reading a different document. The *signed customer* documents are the ones that bind.
- **Trademark/legal-entity hygiene:** documents still carry "registered trademark of Critical Section GmbH" while the operating entity is Ferrous Systems GmbH — trivial, but worth knowing when a legal review reads the evidence pack.

## 11. Alternatives and the actual trade

| Alternative | Qualified Rust on automotive silicon | Cert-verified library coverage | Open source | Published price |
|---|---|---|---|---|
| **Ferrocene** | Armv8-A/v7-R/v7E-M/v8-M bare-metal, x86-64, QNX 7/8, RHIVOS. **No TriCore/RH850.** | `core` + `alloc` subset at ASIL B / SIL 2 (TÜV SÜD) | **Yes — MIT OR Apache-2.0, incl. qualification docs** | **€25/mo or €240/yr per seat** |
| **HighTec Rust Development Platform** | **Infineon AURIX TC3x/TC4x** — the one Ferrocene lacks; Infineon itself publicised it as the first ASIL D qualified Rust compiler for AURIX (April 2024) | compiler qualification kit; no certified Rust standard-library subset of comparable public scope | No | NDA-gated |
| **Upstream Rust + self-qualification** | whatever `rustc` targets exist | none — you certify it yourself | Yes, and free | your engineering cost |
| **C/C++ with a qualified compiler (TASKING, Green Hills, Wind River Diab, IAR)** | broadest automotive MCU coverage, decades of accepted evidence | mature runtime libraries | No | NDA-gated |

The honest axis: Ferrocene wins on **price transparency, source access, auditability-before-purchase and Arm/x86 + QNX/Linux breadth**, and loses on **automotive safety MCU targets** — which is precisely the question an ECU programme asks. If the target is an AURIX or RH850 real-time core in 2026, HighTec is the purchasable answer and Ferrocene is not. If the target is an Armv8-A safety partition on QNX or an RHIVOS-based central computer, Ferrocene is the only public, priced, third-party-qualified Rust option in this study, and its `core`/`alloc` subset at ASIL B is a real reduction in the user's library-verification burden. Self-qualifying upstream Rust is always available and always cheaper in licence and dearer in evidence.

## 12. Open questions / census conflicts

**Census conflicts (recorded here, not edited into lane files):**

1. **`SW-L11-002.license` is wrong.** It reads "Source-available under the Ferrocene Commercial License for production use … NOT OSI open source". Verified against `raw.githubusercontent.com/ferrocene/ferrocene/main/LICENSE-APACHE` and `LICENSE-MIT` plus per-file SPDX headers: the licence is **MIT OR Apache-2.0**, production use included, no commercial licence file in the repo. `SW-L06-008` is correct. The record's `notes` field ("CORRECTION CANDIDATE: the claim that Ferrocene went open source is wrong in the OSI sense") should be inverted.
2. **`SW-L11-002.bsp` lists "Infineon AURIX TC3xx via partner integrations" and "RISC-V"** as targets. Neither appears in the Safety Manual qualification-scope table or the 26.11.0 release notes. `SW-L06-008` correctly lists no TriCore/RISC-V and flags the missing MCU-class real-time target as the practical blocker. Recommend the L11 record's `bsp` be corrected to Arm (v8-A/v7-R/v7E-M/v8-M Mainline), x86-64, Linux, QNX 7/8, RHIVOS, plus RTOS-on-request.
3. **`SW-L11-002.version` "26.02.0 released 2026-02-15"** is stale; current is **26.11.0, 2026-12-17**. `SW-L06-008.version` ("26.11.0 current") is right. The 2026-02-15 date for 26.02.0 was not confirmable from the sources read (eeNews dates the coverage to 2026-03-19) — treat as unverified.
4. **"IEC 61508 SIL 4" (`SW-L11-002.standards`/`certification`) is not the claim in the primary documents.** Safety Manual: IEC 61508:2010 **class T3** for the toolchain; marketing: "SIL 3 with support for customer certification toward SIL 4". The repo README does say SIL 4. Recommend the record state "IEC 61508:2010 class T3 (toolchain); supports customers certifying toward SIL 4" and note the README/marketing drift.
5. **`SW-L11-002` misses EN 50716** (railway, tool class T3 / library SIL 2, added in 26.11.0 on 2026-12-17) — a fourth qualified standard, and evidence the qualification is extending faster than the census snapshot.
6. **`SW-L06-008.certification` says the qualification kit/documents "are public rather than NDA-gated, which is unusual"** — substantially true, but incomplete: the assessor **Technical Report** PDF and the **digital signatures** are not in the public preview (404 on 2026-12-26). Correct characterisation: *the qualification method and all core documents are public and unsigned; the signed evidence set and assessor PDF are subscription-gated.*
7. **`adjudications.md` L06-section headline correction** ("Ferrocene open-sourced? → yes") should be footnoted with the date **2023-10-04**, because wave-1 readers may otherwise infer a 2025/2026 change; the L11 record's stale commercial-licence claim is most likely an artefact of that ambiguity plus the 23.06.0 proprietary-partner exception.

**Open questions:**

- **The live TÜV SÜD certificate record** (current revision, validity dates, exact scope statement) — `tuvsud.com` certificate database returned 403 to automated fetch. Needed: a browser session against certificate ref `Z10 123030 0001 Rev. 00`, plus whatever Rev. > 00 now exists after five standards and three years of rolling re-qualification.
- **Does any automotive OEM or Tier-1 ship production code built with Ferrocene?** No public evidence either way; would need a supplier disclosure or a programme-level safety-case reference. This is the single question that moves `adoption_grade` from *announced* to *in-production*.
- **Which library items are actually inside the certified subset?** The Safety Manual defers to a separate "Certified Standard Library API docs" artefact (customer-gated), so the count of ASIL B functions in `core`/`alloc` is not determinable from public material.
- **Windows host qualification** — promised October 2023, absent from the 26.11 scope table; roadmap question for the vendor.
- **Whether the 2023 "SIL 4" phrasing was ever the certified claim** or an early marketing overstatement corrected in later documents; would need the original assessor report.
- Ferrous Systems headcount, revenue and financing are not published (no funding found; secondary profile only) — relevant to assessing whether a single-vendor downstream with a closed contribution door has the capacity for multi-standard re-qualification at 4 releases/year.

## Sources

Primary (vendor documentation, read 2026-12-26):
1. Ferrocene homepage — https://ferrocene.dev/ (TÜV SÜD-qualified; ISO 26262 ASIL D, IEC 61508 SIL 3 w/ support toward SIL 4, IEC 62304 Class C; certified core subset ASIL B/SIL 2; MIT OR Apache-2.0 incl. full qualification documents; 6-week vs 3-month cadence; Sonair/Boliden/OxyPrem testimonials)
2. Ferrocene Safety Manual — https://public-docs.ferrocene.dev/main/safety-manual/index.html (Doc ID `SM-33ba69702ce7d141d857d45524302072de90c75e`; "Unsigned draft"; ISO 26262:2018 ASIL D/TCL 3, IEC 61508:2010 class T3, EN 50716:2023 class T3, IEC 62304:2006+AMD1:2015; library ASIL B / SIL 2)
3. Safety Manual §1 Qualification scope — https://public-docs.ferrocene.dev/main/safety-manual/scope.html (rustc 1.102.0; host/target/library table; ISO 26262-8 clauses 11.4.2/11.4.3; IEC 62304 5.1.4, 5.1.10, 5.1.11, Annex C.7)
4. Safety Manual §8 rustc Constraints — https://public-docs.ferrocene.dev/main/safety-manual/rustc/constraints.html (`RUSTC_CSTR_0010…0150`)
5. Safety Manual §12–13 core libraries — https://public-docs.ferrocene.dev/main/safety-manual/core/subset.html and …/core/constraints.html (`LIBS_CSTR_0010…0080`; `-C panic=abort`; `-C prefer-dynamic=no`)
6. Ferrocene Qualification Report — https://public-docs.ferrocene.dev/main/qualification/report/index.html (Doc ID `QR-09ebb9e3e0a971049f399b5899ef554d58f3bbe6`; per-target test results incl. Armv8-A Linux)
7. Ferrocene Evaluation Report — https://public-docs.ferrocene.dev/main/qualification/evaluation-report/index.html (Doc ID `ER-d8a1c0f78fd463abac040036ef1c752cb3a45d01`; HazOp; ISO 26262 / IEC 61508 / IEC 62304 / EN 50716 tool classification sections; test suites)
8. Ferrocene Qualification Plan — https://public-docs.ferrocene.dev/main/qualification/plan/index.html (Doc ID `QP-b914a708b2b173a972273a9c6ac27cc7fddf3764`; release channels/trains, backporting, GitHub Actions + CircleCI + Bors infrastructure)
9. Ferrocene Document List — https://public-docs.ferrocene.dev/main/qualification/document-list/index.html (Doc ID `DL-72acdc6881ebed3c551af45c8a2ac2d354a0ef62`; "rolling qualification dossier")
10. QNX 8 target manual — https://public-docs.ferrocene.dev/main/targets/qnx8-manual/index.html (Doc ID `QNXEM-6ca40cdc0b23da3d8e5d06f06d2963da5859e4af`)
11. Red Hat In-Vehicle OS target manual — https://public-docs.ferrocene.dev/main/targets/rhivos-manual/index.html (Doc ID `RM-acf0b107c64addca78148ce8659ae9e31e8c2e41`)
12. Ferrocene public docs index — https://public-docs.ferrocene.dev/main/index.html ("Technical report of the qualification, written by the assessor"; library technical report)
13. Ferrocene 26.11.0 release notes — https://ferrocene.dev/blogs/ferrocene-26110/ (2026-12-17; Rust 1.99.1; EN 50716; certified `alloc`; Armv8-M Mainline targets; €25/€240; no licence server; air-gapped use)
14. Ferrocene pricing — https://ferrocene.dev/pricing/ (Individual €25/month/seat or €240/year/seat; Enterprise includes "Qualification signatures and assessor reports")
15. Ferrocene industries — https://ferrocene.dev/industries/ (automotive/industrial/medical/aerospace claims; case-study PDFs for OxyPrem 11/26, Sonair 10/2026, Kiteshield 09/26)
16. Ferrocene about — https://ferrocene.dev/about/ (Berlin HQ, began 2019 at Ferrous Systems, KDAB lead service provider, partner set incl. QNX, GHS, Red Hat, DDC-I, emlix, SYSGO, LYNX, AbsInt, T-Software, SEGGER, Lauterbach, Arm, ST, NXP, Eclipse, SOAFEE)
17. Repository README — https://github.com/ferrocene/ferrocene (downstream-of-rustc statement; "qualified … ISO 26262 (ASIL D), IEC 61508 (SIL 4), IEC 62304"; prebuilt binaries behind a Ferrocene account; `docs.ferrocene.dev` vs `public-docs.ferrocene.dev`)
18. `LICENSE-APACHE` / `LICENSE-MIT` / `README.md` SPDX headers — https://raw.githubusercontent.com/ferrocene/ferrocene/main/LICENSE-APACHE , .../LICENSE-MIT (read 2026-12-26; dual MIT OR Apache-2.0; no commercial licence file)
19. "Open Sourcing Ferrocene", Ferrous Systems blog, **2023-10-04** — https://ferrous-systems.com/blog/ferrocene-open-source/ (Apache-2.0 OR MIT; no public contributions; 23.06.0 partner-proprietary exception; €25/€240; signatures sold separately; Windows host promised)
20. "Officially Qualified — Ferrocene", Ferrous Systems blog, **2023-11-08** — https://ferrous-systems.com/blog/officially-qualified-ferrocene/ (TÜV SÜD cert database ref `Z10 123030 0001 Rev. 00`; certification sent Mon 2023-10-30; Ferrocene 23.06.0 on Rust 1.68; original "SIL4" phrasing; 10-seat minimum at €2,400)
21. "Ferrocene 26.11.0 Now Live!", Ferrous Systems blog, December 2026 — https://ferrous-systems.com/blog/ferrocene-26-11-0/ (EN 50716 SIL 3, DO-178C DAL C and SIL 4 as *customer* support levels; MIT/Apache; ISO 9001 TÜV SÜD badge)
22. Red Hat press release, **2026-10-13** — https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system (Ferrocene 26.05, `aarch64-rhivos2-linux-gnu`, GA planned H2 2027 aligned to safety-certified RHIVOS; Gilcher quote; "Founded in 2018 in Berlin")

Secondary / trade press:
23. Ferrous Systems QNX SDP 8.0 announcement, **2026-11-17** — https://ferrous-systems.com/blog/ferrous-systems-brings-safety-qualified-rust-toolchain-to-qnx-sdp-8-0/
24. eeNews Europe, **2026-03-19** — https://www.eenewseurope.com/en/ferrocene-26-02-0-automotive-core-certification/ (26.02.0 ISO 26262 ASIL B core subset)
25. BusinessWire, **2025-01-14** — https://www.businesswire.com/news/home/20250114192138/en/Ferrocene-Becomes-First-Rust-Toolchain-to-Achieve-IEC-62304-Qualification (403 to automated fetch; title and date from search index)
26. BusinessWire, **2025-12-03** — https://www.businesswire.com/news/home/20251203818102/en/Ferrous-Systems-Achieves-IEC-61508-SIL-2-Certification-for-Rust-Core-Library-Subset (403 to automated fetch; TÜV SÜD core-library SIL 2 from search index)
27. BusinessWire, **2024-06-12** — https://www.businesswire.com/news/home/20240612011285/en/Ferrous-Systems-Announces-Membership-in-Safety-Critical-Rust-Consortium
28. LWN, **2023-10-05** — https://lwn.net/Articles/946732/ (independent contemporaneous confirmation of the Apache-2.0/MIT open-sourcing)
29. Phoronix, **2023-10-05** — https://www.phoronix.com/news/Ferrocene-Rust-Compiler-Code
30. STMicroelectronics partner listing — https://www.st.com/en/partner-products-and-services/ferrocene.html ("Fully open source: licensed under MIT and Apache-2.0")
31. Tracxn company profile (secondary, low confidence) — https://tracxn.com/d/companies/ferrous-systems/

## Machine-readable summary
```yaml
id: D33
record: SW-L11-002
merged_records: [SW-L06-008]
artifact: Ferrocene (safety-qualified Rust toolchain, 26.11.0)
owner: Ferrous Systems GmbH (trademark held by Critical Section GmbH)
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "TUV SUD - ISO 26262 ASIL D / IEC 61508 T3 toolchain qualification, certificate Z10 123030 0001 Rev. 00, issued 2023-10-30 (database not fetchable, ref from vendor link)"
  - "TUV SUD - IEC 62304 Class C, first Rust toolchain, announced 2025-01-14"
  - "TUV SUD - IEC 61508 SIL 2 / ISO 26262 ASIL B certified core (and alloc) library subset, announced 2025-12-03 / release 26.02 line Feb 2026"
  - "EN 50716:2023 class T3 toolchain + SIL 2 library, release 26.11.0 2026-12-17"
  - "Safety Manual SM-33ba69702ce7d141d857d45524302072de90c75e; Qualification Report QR-09ebb9e3e0a971049f399b5899ef554d58f3bbe6; Evaluation Report ER-d8a1c0f78fd463abac040036ef1c752cb3a45d01; Qualification Plan QP-b914a708b2b173a972273a9c6ac27cc7fddf3764"
licence_model: "MIT OR Apache-2.0 for source and qualification documents; subscription for prebuilt binaries, signed documents, assessor reports, LTS and target enablement (Individual EUR 25/mo or EUR 240/yr per seat)"
adoption_grade: announced
lock_in: medium
open_questions:
  - "No named automotive OEM/Tier-1 in series production"
  - "TUV SUD certificate database 403 - current revision and validity dates unverified"
  - "Which functions are inside the certified core/alloc subset (customer-gated API docs)"
  - "Windows host still not a qualified target despite 2023 promise"
  - "TriCore / RH850 / RISC-V qualified targets absent"
```
