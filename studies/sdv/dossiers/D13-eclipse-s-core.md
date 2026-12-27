# Eclipse S-CORE 1.0 (Eclipse Safe Open Vehicle Core) — Eclipse Foundation / Eclipse SDV Working Group

**Layer** L12 · **Census records** SW-L12-005 (primary), merged: SW-L12-037 (Eclipse S-CORE Verified); context L05-003, SW-L05-006 · **As of** 2026-12-26 · **Confidence** high (primary docs, release note, registrar API and the exida audit PDF all read the study cut-off)

---

## 1. What it actually is

The registrar's legal project name is **Eclipse Safe Open Vehicle Core** (project key `automotive.score`, top-level group *automotive*, working group *Eclipse Software Defined Vehicle*, state **Incubating**, licence **Apache-2.0**, website eclipse.dev/score, GitHub org `eclipse-score` with **81 public repositories**) — measured from `projects.eclipse.org/api/projects/automotive.score` on 2026-12-26. "S-CORE" is the short name used in all technical artefacts.

What a developer actually installs is **not one codebase but a pinned set of them**. Three layers, all in the same org:

| Layer | Repo | Role |
|---|---|---|
| Requirements/architecture/process | `eclipse-score/score` | stakeholder requirements, features, design decisions, safety and platform-management documentation. Its own Platform Safety Manual states plainly: *"The platform repository does not add implementation"* [S4] |
| Implementation modules | `baselibs`, `communication`, `kyron`, `persistency`, `lifecycle`, `logging`, `time`, `crypto`, `config_management`, `diagnostics` | the C++/Rust middleware |
| The thing that is released | `eclipse-score/reference_integration` | builds all modules against a pin file `known_good.json`, produces the OS images, showcases, integration tests, verification reports and SBOMs, and carries the platform release tag |

So "S-CORE 1.0" is a **reference-integration release**: a Bazel (bzlmod) build of ten functional modules plus ~16 infrastructure modules, with documentation-derived safety evidence. The v1.0 baseline pins (from `known_good.json` at `main`, cross-checked against the v1.0 release note table) [S3][S6]:

`score_baselibs 0.3.0` · `score_communication 0.8.0` · `score_persistency 1.0.0` · `score_kyron 1.0.1` · `score_lifecycle 0.12.1` · `score_logging 0.2.11` · `score_time 0.5.1` · `score_crypto 0.1.0` · `score_config_management 0.3.8` · `score_diagnostics 0.6.1` · platform docs repo `score 0.8.0` · `itf 1.0.0` · `docs-as-code 10.0.0` · `process_description 2.3.1` · `tooling 3.3.0` · `bazel_cpp_toolchains 1.1.0` · `devcontainer 1.15.0` · `sbom-tool 0.1.2`.

Functional content of the middleware: IPC (`mw::com` "LoLa", Message Passing, Shared Memory — the three "dependable elements" Communication publishes) [S6], a Rust communications stack (Kyron), key-value persistence (`score::kvs`), application lifecycle (Launch Manager + Health Monitor + watchdog), logging/tracing over DLT with a datarouter, time, a crypto daemon exposing **PKCS#11 (`cryptoki`) plus a post-quantum-crypto provider**, a configuration-management daemon, and vehicle diagnostics built on **Eclipse OpenSOVD** (SOVD gateway + classic diagnostic adapter → UDS over DoIP).

## 2. Version and release reality

- **The 1.0 artefact.** `reference_integration` tag **v1.0.0, 2026-12-14**; the release note is explicit: *"Release Tag v1.0.0 … Origin Release Tag v0.10.0 … Release Date 2026-12-14"* [S6]. The Eclipse registrar registers project release `1.0.0` dated **2026-12-14** (`api/projects/automotive.score/releases`) [S1]; the press release is dated **2026-12-15** [S7]. Pass 1 recorded "released 2026-12-15"; the technical artefact date is 2026-12-14.
- **No `v1.0.0` tag exists in the `score` repo** — its newest tag is `v0.8.0` (2026-12-11, 29 releases total) [S2]. Anyone who goes looking for "S-CORE 1.0" in the repo named `score` will not find it; the platform version lives only in `reference_integration`.
- **Platform versioning deliberately rejects SemVer.** `releases.rst` (rules agreed in the Technical Lead Circle, minutes of **2026-11-23**): modules use SemVer, but *"The platform … does **not** use SemVer. It uses two-part versions: 1.0, 1.1, 1.2 … For now there are no compatibility guarantees between platform versions; breaking API changes are allowed with every release. Further ideas, such as a stable release every six months, will be discussed later, once a stable platform exists."* [S5] There is **no LTS branch policy**.
- **Cadence over three years.** Project founded 2024; platform releases 0.5 alpha/beta → 0.6 → 0.7 → 0.8 → 0.9 → 0.10 (Nov 2026) → 1.0 (Dec 2026). Module repos move much faster: `communication` shipped v0.4.0→v0.8.0, `lifecycle` v0.10.0→v0.12.1, `baselibs` v0.2.20→v0.4.0 within roughly Q3–Q4 2026, and the `score` repo cut v0.7.5→v0.8.0 in the four weeks to 2026-12-11 [S2]. This is a weekly-cadence project sold into a 3–5 year E/E cycle; the release note itself lists **six breaking-change classes at 1.0** (see §10).
- **Maturity labelling is itself young.** DR-003-Strat "Module Maturity Classification (Release / Preview / Experimental)", dated **2026-07-27**, carries `:status: proposed` in its own header [S8]. And the v1.0 release note admits: *"In earlier releases and drafts, the two lower DR-003 maturity levels were named the wrong way round … With v1.0.0 (score#3577) the names have been corrected so the progression is now Experimental → Preview → Release"* [S6]. **Any maturity claim read out of a pre-1.0 S-CORE document is inverted for the two lower levels.**
- **Registrar lag (confirms pass 1).** `automotive.score` is still `Incubating` with a registered `1.0.0`, and `automotive.score-verified` has an **empty `latest_release_name`** — i.e. no registered release at all [S1].

## 3. Interfaces a developer touches

Concrete, from the v1.0 release note and module docs [S6]:

- **Build system is the primary interface.** Bazel with bzlmod against the project's own registry (`eclipse-score/bazel_registry`, `bazel_registry_ui`); named target configs `--config=score-linux-x86_64`, `score-qnx-aarch64`, plus sanitizer configs `asan`/`ubsan`/`lsan`/`tsan`; coding and warning policy enforced centrally through `score_cpp_policies` and `score_rust_policies`; static analysis is CodeQL (MISRA C++), clang-tidy, Clippy, Ruff, with SARIF findings embedded in each module's verification report. C++ coverage moved to `llvm-cov`.
- **C++ APIs**: `score::json` (parser hardened to strict RFC 8259 at 1.0 — duplicate keys, malformed numbers, raw control chars, trailing commas, nesting > 64 rejected; `FromFile` capped at 64 MiB; the `""_json` literal deprecated), `score::kvs` (Persistency 1.0 removed the old `score::mw::per::kvs` alias, snake_case forwarders and `.hpp` headers; `KvsBuilder::Build()` now returns `Result<std::shared_ptr<Kvs>>`), `score::health_monitor` (was `score::mw::health`), `score::platform::unix_domain` (datarouter socket helpers), `ILmControl::activate_run_target()` now takes an `ActivationType` (Queued/Forced), SHA-1 removed from `score/hash`.
- **Configuration formats**: Launch Manager deployment JSON at **`schema_version` 3** (breaking at 1.0: `activation_attempts` replaces `activation_retry_attempts`, `ready_recovery_action` removed, `"restart": {}` takes no options, component names restricted to `[A-Za-z0-9_-]`); the legacy `/dev/watchdog` implementation was deleted in favour of a build-time `watchdog_impl` flag.
- **Documentation/traceability surface is an API too.** Requirements are code-embedded `need` directives (`stkh_req__…`, `feat_req__…`, `doc__…`, `wp__…`) rendered by `docs-as-code`. At 1.0 *"84 stakeholder requirement IDs were removed or renamed and 80 added"* and *"Links to an old ID fail the documentation build"*; `docs-as-code v10.0.0` makes `:maturity:` mandatory on module needs [S6]. An adopter who traces to S-CORE requirement IDs inherits a renaming surface.
- **Diagnostics interface**: SOVD REST/HTTP through the OpenSOVD gateway; classic ECUs reached by the CDA translating to UDS over DoIP; crypto via PKCS#11.
- **Proprietary vs standard**: essentially all runtime APIs here are **project-proprietary `score::` namespaces** — deliberately not AUTOSAR `ara::` naming, and no AUTOSAR Adaptive conformance is claimed anywhere in the 1.0 artefacts. The only standards-shaped surfaces are PKCS#11, DLT, UDS/DoIP, SOVD and RFC 8259.

## 4. Standards and conformance

- **Claimed**: ISO 26262 functional safety, ISO/SAE 21434 and UNECE WP.29 cybersecurity, in the project's own description (`api/projects/automotive.score`) [S1]; the press release says "safety-certifiable" and lists ISO 26262 support [S7].
- **Actually audited**: an **ISO 26262:2018 process audit** by exida covering Part 2 (cl. 6, 7), Part 4 (cl. 6), Part 6 (cl. 5–11) and Part 8 (cl. 5–12) [S9]. Parts 3, 5 and 7 are marked *tailored*; item-level impact analysis, reuse of an existing element, functional safety assessment, HSI and production/operation sections are marked **n/a** — i.e. out of scope, not passed.
- **Conformance to an external specification**: none claimed. There is **no AUTOSAR Adaptive, no SOME/IP standard-conformance and no POSIX-conformance statement** in the 1.0 artefacts. Diagnostics conformance is to **ISO 17978 / ASAM SOVD** via OpenSOVD (see D14) and the release note says the v1.0 diagnostics scope *"follows the OpenSOVD MVP"*.
- **Its own conformance programme is not open yet.** Eclipse S-CORE Verified (SW-L12-037, `automotive.score-verified`, 10 committers, no registered release) is described in the registrar as *"the verification project for Eclipse S-CORE … exercises a candidate distribution against an open, versioned suite of tests … API behaviour, runtime characteristics, integration contracts … rather than relying on marketing claims alone"* [S1]. The programme page (published/modified **2026-12-15**) is **everywhere "Coming soon"**: no published TCK, no results format, no eligibility policy, no logo guidelines, no programme contact, and **zero verified products** [S10]. The GitHub org has only 4 repos; the `TCK` repo was last pushed 2026-12-08 [S11].
- **Separate the three words.** S-CORE is **conformant** with nothing externally certified; it is **not certified**; and "compatible" is not claimed either — the project says explicitly it offers no compatibility guarantees between platform releases [S5]. The only defensible present-tense statement is: *S-CORE 1.0 is an Apache-2.0 middleware baseline developed under an ISO 26262 process that an assessor has interim-audited.*

## 5. Certification and safety posture — what "adopter owns the certification" means in practice

**No certificate exists, and the project says so in writing.** The v1.0 release note's own Disclaimer [S6]:

> *"This release note does not 'release for production', as it does not come with a safety argumentation and a performed safety assessment. The work products compiled in the safety package are created with care according to a process satisfying standards, but the project, being a non-profit and open source organization, can not take over any liability for its content."*

And under Known Issues: *"**Safety Package(s) not completed for modules and platform. To qualify the S-CORE platform these gaps must be filled.**"* Plus the quality statement: *"This platform release is approved with known quality deviations. Quality spot checks identified inconsistencies and gaps; the release is therefore **not fully conformant with the defined quality process**."*

**Certificate/report reference found (rare in this study).** The assessor and report number are public because the project ships them: **exida, "ISO 26262 Safety Audit Report — Intermediate Summary", Project S-CORE Open Source, Customer Eclipse Foundation (Munich), Project 19/02-152_2025, Report R087, Version 4 Revision 0, 23 November 2026**, authors Alexander Eggerer and Peter Müller, hosted in `process_description` tag v2.3.1 [S9]. Note two things about it: (a) it is stamped **"CONFIDENTIAL INFORMATION"** on every page yet is published by the project in a public repo — an unusual posture worth flagging to a diligence committee; (b) the *full* audit report (R086, V0R11, on exida's internal SVN path) is **not public**, so the clause-level evidence behind the summary cannot be inspected.

**What the audit actually says.** Interim result: *"the audited processes revealed findings that require attention. No direct conflict with the objectives of ISO 26262 has been identified … The processes, as far as they are known to the assessors, enable the development of safety-related software in the planned software development environment."* Seven audit meetings held; the audit *"has not yet addressed all the necessary sections of ISO 26262 and with limited coverage of examples"*. Contracting history matters: *"exida is contracted by Eclipse Foundation (former by the BMW group)"*, and audits ran *"before and during the transition of the environment to Eclipse foundation"*. Named project members in the audit: **BMW Group, Accenture, ETAS, Mercedes-Benz Tech Innovation, Bosch** — note Bosch appears although it is not one of the five founding companies, and Qorix does not appear although it is [S9].

**ASIL claim, precisely.** The target is **ASIL B, not ASIL D**: the Platform Safety Manual and the Tool Management Plan both carry the document attribute `:safety: ASIL_B`, and the safety manual is `:status: draft`, version 2 [S4]. Classification is per component, not per module: *"A platform module may contain both ASIL-relevant and QM components … determined individually for each component"*, with freedom-from-interference justification deferred to a feature DFA.

**The assumptions a customer inherits** (verbatim logic from the Platform Safety Manual) [S4]:
1. The stack is treated as an SEooC whose environment must be safe: *"the POSIX OS it runs on is qualified and … HW related failures are taken into account by the system integrator."*
2. *"The platform repository does not add implementation, so the user has to check each of the module's safety manuals of the modules he incorporates … to collect the full list of the OS functions required to be at least ASIL B qualified."* → the OS qualification burden is **per-module and additive**; adopting six modules means reading six safety manuals.
3. *"the integration testing of the stakeholder and feature requirements is expected to be performed by the user of the platform SEooC"* on the user's own reference platform.
4. AoUs split into "platform" (every user owes them) and "module" (owed only if you take the module standalone) — so **cherry-picking modules increases the assumption load**, which is an argument against the "modular, take what you need" pitch.
5. The assessor goes further than the project: *"**The software is not seen as SEooC** as there is no one overtaking the product liability for the delivery at Eclipse Foundation or any participating party. All safety responsibility lies with the user of the software products."* [S9] The project's own safety manual nevertheless calls the platform *"the project platform SEooC"* [S4]. **This is an open tension, not a settled position**: exida has declined to treat the deliverable as a classical SEooC precisely because there is no liable supplier. A programme that assumes "SEooC with supplier safety manual" gets a different answer from the assessor than the documentation implies.
6. Tool qualification is unfinished: **8 of the ~15 "Confidence in the use of software tools" clauses are Action/Recommendation and "Validation of the software tool" is marked "audit not started"**; "Qualification of software components — Specification" is an Action. So neither the toolchain nor the reused components are qualified as of the November 2026 audit [S9]. The presence of `ferrocene_toolchain_builder` in the org (last pushed 2026-12-22) shows intent to use a qualified Rust toolchain, but no qualification status is published [S2].
7. Verification evidence is uneven: module verification reports exist for **Baselibs, Crypto, Kyron, Lifecycle, Logging, Persistency, Time** — **not** for Communication, Config Management or Diagnostics (Communication publishes "dependable element" docs instead) [S6].

**In practice, "adopter owns the certification" therefore means the adopter must, at minimum:** complete or re-perform the missing safety package content; run integration tests on its own target; supply the qualified OS/HW evidence and the FMEDA/hardware analysis (explicitly out of scope: Part 5 tailored, HSI n/a); close the audit's open Actions for tool qualification and component qualification; run the confirmation-review and assessment activities itself (Part 2 "Functional safety assessment: n/a"); and carry the product liability that no foundation will take. **No FMEDA is published for the stack.**

## 6. Hardware and OS reach

Published v1.0.0 release artefacts (all downloadable, no registration) [S6]:

| Target | Status at 1.0 | Artefacts |
|---|---|---|
| Linux x86_64 | supported | `score-platform-linux-x86_64.tar.gz` + `score-showcases-linux-x86_64.tar.gz`; CI on stock Ubuntu 24.04 and Debian 12 |
| Linux aarch64 | supported | same two archives; explicitly also Raspberry Pi OS 64-bit |
| QNX 8.0 x86_64 / aarch64 | **not published** | build how-to only; *"the image is built with the licensed QNX SDP 8.0"*; runs in QEMU or on Raspberry Pi 4/5 |
| Red Hat AutoSD x86_64 / aarch64 | **Experimental** | qcow2 QEMU image + platform/showcases archives |
| EB corbos Linux for Safety Applications (ebclfsa) aarch64 | **Experimental** | platform + showcases archives (Elektrobit corbos Linux) |

So the OS reach at 1.0 is **four OS families: generic Linux, QNX 8, Red Hat AutoSD, EB corbos Linux** — which is broader than pass 1's "QNX and a Qualcomm mCU" framing and includes two vendor safety-OS distributions (Red Hat AutoSD, Elektrobit EB corbos) as *Experimental*.

**Correction to carry:** the **Qualcomm mCU reference integration is not present in any v1.0 artefact** — no Qualcomm board, SoC or BSP appears in the release note, the images table, `known_good.json` or the repo list. The published hardware path is QEMU and Raspberry Pi. Pass 1's Qualcomm claim traces to pre-1.0 community material (`SW-L12-005` cites eclipsesdv.org news/blog, i.e. press), and could not corroborate it in the 1.0 release evidence. Treat "Qualcomm mCU" as an announced/earlier-phase claim, not a shipped 1.0 target.

What must be re-ported for a new SoC: the Bazel platform definitions (`bazel_platforms`, `bazel_cpp_toolchains`, `toolchains_gcc_packages`, `toolchains_rust`, `os_images`, `rules_imagefs`) and the `patches/*` that align modules to a specific QNX SDP version (v1.0 aligns several modules to QNX SDP **8.0.5** via patch). The stack is C++/Rust with no AUTOSAR dependency, so porting is a toolchain/BSP problem, not a runtime swap — but the pinning is version-specific and done by patch, which is maintenance you own.

## 7. Licensing and commercial terms

- **Code**: Apache-2.0 throughout (registrar licence field, per-repo `LICENSE` + `NOTICE`, SPDX headers `Apache-2.0`) [S1][S4]. No dual-licence, no CLA-based relicensing trap, no copyleft contamination found in the v1.0 module set. The project also ships an **SPDX SBOM attached to the GitHub release** (`sbom.spdx.json`) and runs a license-scan repo (`dash-license-scan`) [S6].
- **Cost**: zero per-unit, zero seat, zero subscription for the code. There is **no published pricing because there is no priced product** — the commercial model stated in the press release is that *"suppliers can develop solutions with the potential to serve multiple automakers … while technology companies can offer tailored software distributions, integration services, and technical support"* [S7]. Read that as: the money sits with integrators/distributors (Accenture, ETAS, Qorix and similar), not with the project.
- **Evaluation access: genuinely open** — public tarballs, devcontainer, no registration, no eval licence, CI reproducible on Ubuntu/Debian. This is the strongest point in the whole dossier for a diligence lens.
- **The one gated dependency**: QNX builds require (a) your own licensed **QNX SDP 8.0.5** and (b) read access to `eclipse-score/qnx_sdp_pkg`, which the registrar explicitly lists under `github.ignored_repos` and which returns **404 to an authenticated GitHub API request on 2026-12-26 — i.e. it is private**. The release note requires `GH_TOKEN` for the download [S6]. So the flagship safety-OS path is not reproducible without a BlackBerry/QNX licence plus whatever access that private repo grants. Not determinable from public material: who is granted access to `qnx_sdp_pkg`.
- **Trademark layer (new at 1.0)**: S-CORE Verified is a **logo/trademark programme**, not a licence: an *Eclipse S-CORE Technology Compatibility Kit License* and an *Eclipse S-CORE Trademark License Agreement*, both listed as **"Coming soon"** and therefore unreadable as of 2026-12-26 [S10]. Eligibility is tied to *"applicable Eclipse Foundation and Eclipse SDV Working Group membership requirements"* — i.e. paying WG membership becomes a precondition for using the "Verified" mark. The text of those membership fee tiers is not in the artefacts reviewed.

## 8. Adoption evidence

**Design win / in production: none found.** No named production vehicle programme appears in the press release, the release note, the docs or the registrar (pass 1's conclusion holds, and an active search for a counter-example found none). Maturity: **announced/ramping**, not shipping.

**Community scale (press-only material, labelled as such).** "More than 30 companies and hundreds of developers", founded 2024 by **Accenture, BMW, ETAS, Mercedes-Benz, Qorix**; VDA cooperation with the **January 2026 MoU signed by 32 global companies**; VDA's Dr Rudolf Bencker quoting "up to 40 percent" efficiency potential; **Berylls by AlixPartners** projecting **20–40 %** lifecycle engineering-effort reduction and **3–10 months** faster time-to-market — the release itself states these *"represent projected industry benefits rather than measured results of Eclipse S-CORE 1.0"* [S7]. Community Days were held in Munich and Seoul to mark 1.0 [S7-adjacent, pass 1]. All of this is Eclipse/SDV-owned communications, not independent measurement.

**Measured contributor concentration (study measurement, 2026-12-26).** the study took the last 100 commits on the default branch of each of the ten most active `eclipse-score` repos (`score`, `communication`, `baselibs`, `lifecycle`, `persistency`, `logging`, `reference_integration`, `process_description`, `kyron`, `diagnostics` — ~1,000 commits) and grouped author e-mail domains [S2]:

| Employer domain | Commits | Note |
|---|---|---|
| qorix.ai / qorix.com | **222** | largest single contributor pool |
| bmw.de / bti.bmwgroup.com / partner.bmwgroup.com | **198** | |
| *(hidden)* users.noreply.github.com | 234 | GitHub privacy e-mail; employer not determinable |
| eclipse.org | 104 | Foundation staff + automation/bots |
| etas.com | 67 | |
| gmail.com / posteo.de / arcor.de / huberulrich.de | 66 | individuals, incl. a known ex-CARIAD consultant |
| mercedes-benz.com | 20 | |
| rt-rk.com (Rimac Technology) | 13 | not a founder |
| ejad.com (EAJAD, Renault Group) | 10 | not a founder |
| accenture.com | 15 | |
| valeo.com | 9 | not a founder |
| de.bosch.com / in.bosch.com | 5 | not a founder, but an audit project member |
| avl.com | 5 · mobis.com 3 · redhat.com 2 · expleogroup.com 1 | |

Reading: **the founding five still account for ~522 of ~700 employer-attributable commits (~75 %)**, and **Qorix + BMW alone are ~60 %**. The genuinely new industrial names in the commit stream are Valeo, EAJAD (Renault), AVL, Hyundai Mobis, Rimac Technology, Red Hat, Bosch and Expleo — small volumes, but they show the "30+ companies" claim is not confined to press slides. Caveat: 234 commits are unattributable and the window is only the last 100 commits/repo, so this measures *current* momentum, not lifetime contribution.

**Is 279 "contributors" participation or usage? — Participation, and the registrar proves it.** The Eclipse project DB `contributors` field is a governance roster maintained by committers, not a git-derived author count. Evidence from the same API snapshot: `automotive.chariott` (7 committers), `automotive.velocitas` (13) and `automotive.score-verified` (10) all report **0 contributors** despite having public GitHub commit history with many authors, while `automotive.opensovd` reports 6. So the field is populated only where a project chooses to register people. **279 therefore measures registered governance participation, not deployments, not users, and not GitHub authors.** Do not convert it into an adoption number.

## 9. Lock-in mechanics

- **Low exit cost, high churn cost.** Apache-2.0 + public source means you can fork and walk. But the project promises **no compatibility between platform releases** [S5], so the binding force is not the licence — it is *re-integration every release*. At 1.0 alone the release note lists mandatory migration actions for Persistency (API removals), Lifecycle (config schema 3), Logging (target and namespace renames), Communication (module-level mandatory migration steps), the platform requirement-ID graph (84 renames), and the EB corbos image build path [S6].
- **Build-system coupling is the real moat.** Consuming a release as released means adopting Bazel + the project's own module registry, toolchain repos and policy modules. An OEM with a CMake/EB tresos/Qt build world pays an integration tax before it pays a code tax.
- **Traceability coupling.** Tests, verification reports and safety evidence are generated from the `needs` documentation graph; if you link your own safety case to S-CORE requirement IDs, their renames break your build.
- **NDA/licence-gated path**: QNX SDP access plus the private `qnx_sdp_pkg` repo (§7).
- **Trademark coupling**: a fork cannot market itself as S-CORE or use the Verified logo without the Foundation's trademark agreement; the conformance story is only purchasable by staying upstream-aligned [S10].
- **Evidence liability**: your safety case will cite *their* work products (process_description, safety manuals, verification reports). If the project's safety package stays incomplete (§5), the cost of leaving is low but the cost of *staying and certifying* is higher than the marketing implies. No credible third-party migration-cost estimate exists in public material.

## 10. Integration risk and known failure modes

1. **Frozen-baseline mismatch (highest).** A 1.0 published 2026-12-14 with no compatibility guarantee, no LTS, and a weekly module cadence cannot be frozen for an SOP without forking. Pass 1's judgement stands and is now documented by the project's own versioning rule [S5].
2. **Self-declared quality deviations.** *"approved with known quality deviations … not fully conformant with the defined quality process"*, plus *"Safety Package(s) not completed"* [S6]. A buyer must assume the evidence pack is a starting point, not a deliverable.
3. **Inverted maturity labels before 1.0** (§2) — any 2025/early-2026 assessment of "which S-CORE modules are Preview" is wrong for the two lower tiers.
4. **Diagnostics is prototype, and narrower than the slide.** The release note: gateway and CDA *"components are prototypes; the showcase uses development credentials, not production authentication"*; the showcase *"checks gateway-to-CDA discovery without a real ECU; it does not verify vehicle communication or diagnostic operations"*; and *"S-CORE v1.0 does not provide a supported facility for an S-CORE application to publish its own faults and data through SOVD"* — fault library/manager deferred to **at least v2.0.0**, with **15 feature requirements moved out** (8 previously planned for 1.0.0, 7 for 1.5.0) [S6]. If your programme needs app-level fault exposure, 1.0 does not have it.
5. **Known failing tests in the baseline.** `known_good.json` records excluded test targets with notes such as *"TODO fix: fails under clang (unified llvm coverage toolchain): -Werror,-Wdeprecated-declarations"* and *"floating point exceptions not raised (WillCatchError, WillNotLeakError)"* for Baselibs [S3].
6. **Concentration / bus factor.** ~75 % of employer-attributable recent commits come from the five founders, ~60 % from two of them (Qorix, BMW). The 63-committer roster is dominated by the same organisations (registrar committer list, 2026-12-26) [S1]. This is an OEM/Tier-1 cartel project in the good sense (funding, automotive expertise) and the bad (a strategic shift at BMW or a Qorix funding event moves the stack).
7. **Project-state ambiguity**: still `Incubating` in the Foundation lifecycle while advertising 1.0 — affects IP policy, election rules and the maturity signal a procurement committee reads.
8. **Not determinable from public material**: open critical CVE count for the 1.0 SBOM (the SBOM is published but no advisory register was found), CI pass-rate per release, and whether the exida Actions were closed before or after the 1.0 tag.

## 11. Alternatives and the actual trade

| Alternative | Honest axis |
|---|---|
| **AUTOSAR Adaptive Platform implementation** (ETAS RTA-VRTE, Elektrobit corbos AdaptiveCore, Neusoft Reach NeuSAR aCore, HiRain INTEPAN/EAS.AP) | You get **standardised `ara::` APIs, certified supplier artefacts and a per-unit business model** with real safety manuals and assessment history. You pay licence fees, and (per pass 1) AUTOSAR's own CAPI 1.0.0 is *"code without rights"* — its branch-tip LICENSE is information-only. S-CORE wins on **rights and openness of evidence**; AUTOSAR wins on **API stability and certificates that exist**. |
| **QNX OS for Safety + in-house middleware** (or Blackberry/QNX + a proprietary BSW) | You buy a **certified** OS with certificate references and a supplier that accepts product liability — the exact thing exida says S-CORE cannot do [S9]. Cost: licence per unit, closed source, and you still write the middleware. |
| **Build the same layer yourself** (what BMW/Mercedes/CARIAD historically did) | Full control and no re-integration churn, at the cost the Berylls study is trying to quantify (20–40 % projection, unmeasured) [S7]. S-CORE's pitch is precisely to stop paying that twice; its risk is that you pay a third time in re-integration and evidence completion. |
| **AOSP/AAOS + COVESA vehicle APIs** | For cockpit-centric, consumer-electronics-paced domains; no ASIL story. |

The single axis on which S-CORE genuinely wins today: **it is the only SDV-tagged open project with a triple-digit registered contributor base, an Apache-2.0 licence, a published SBOM, downloadable release artefacts, and a named third-party ISO 26262 process-audit reference** [S1][S6][S9]. The axis on which it loses: **none of that is a product certificate, and the assessor explicitly refuses to treat the software as a liability-bearing SEooC.**

## 12. Open questions / census conflicts

**Open questions**
1. When will the exida Actions (tool qualification, component qualification, safety culture, competence management, verification execution) be closed, and is there a **final** (non-interim) audit before an adopter's own assessment? Would need the full R086 report or an exida statement — not public.
2. What exactly does the S-CORE Verified TCK test, and what are its licence terms? Not determinable — TCK, results format and both legal agreements are "Coming soon" [S10].
3. Who is granted access to the private `eclipse-score/qnx_sdp_pkg` repo, and under what QNX redistribution terms? Not determinable from public material.
4. Is there any production programme? Not disclosed; would require an OEM/Tier-1 statement or a type-approval file.
5. What is the Qualcomm mCU integration status? Pass 1 asserted it; **not present in 1.0 evidence** — needs the original source (likely a 2025 S-CORE blog or Qualcomm/ETAS announcement) to date it.
6. Which of the 63 committers belong to which employer? Partially inferable from GitHub (name collision risk); a definitive mapping needs the Eclipse member/employer data or project meeting minutes.
7. Does `DR-003` remain "proposed" while governing release maturity labels? Needs a Technical Committee minute.

**Census conflicts / corrections**
- **SW-L12-005 "released 2026-12-15"** → the tag and the registrar both say **2026-12-14**; 12-15 is the press-release date. Both should be carried.
- **SW-L12-005 "reference integration on QNX and a Qualcomm mCU"** → QNX confirmed (QNX 8.0 x86_64/aarch64, SDP 8.0.5); **Qualcomm not corroborated in any 1.0 artefact**; and the record **omits Red Hat AutoSD and EB corbos Linux**, which are actual 1.0 image targets.
- **SW-L12-005 "no certification for the stack"** → correct, but understated: there *is* a public **interim ISO 26262 process audit by exida with a report reference (19/02-152_2025 R087, 2026-11-23)**, which is the study's first real certificate-style reference in the open-source SDV space and should be recorded as such.
- **SW-L12-037 "S-CORE Verified … conformance test suite"** → as of 2026-12-26 the suite is **not published and no product is verified**; the record's "supports an S-CORE Verified conformance claim" overstates current capability.
- **Pass 1's "279 contributors" as governance participation** → **confirmed and strengthened** (§8): the same API shows 0 registered contributors for three projects with active GitHub history, which proves the field is a roster, not usage.
- **S-CORE Verified ↔ VDA relationship**: **not documented.** The VDA's role in the 1.0 material is the January 2026 MoU (32 signatories) and a quoted endorsement [S7]; the Verified programme is run by the **Eclipse Foundation** (trademark + membership) with technical review by the project team [S10]. No VDA co-ownership of the TCK is claimed in any public artefact read.
- **The pass 1 caveat** ("S-CORE figures come from the Eclipse registrar alone, src count 1") is now superseded for this dossier: primary release note, safety manual, known_good manifest, registrar API, GitHub commit data and the exida PDF were all read directly on 2026-12-26.

## Sources

1. Eclipse Foundation project registrar API — `https://projects.eclipse.org/api/projects/automotive.score` and `.../automotive.score-verified` (state, licences, 63 committers / 279 contributors, 10 committers, `latest_release_name`, `github.ignored_repos` incl. `eclipse-score/qnx_sdp_pkg`); releases endpoint `.../automotive.score/releases` → `1.0.0` dated **2026-12-14**. Read 2026-12-26.
2. GitHub, org `eclipse-score` — repo list (81 public, pushed dates), `score` tags/releases (latest `v0.8.0`, 2026-12-11), module tags (`persistency v1.0.0`, `kyron v1.0.1`, `itf v1.0.1`, `communication v0.8.0`, `baselibs v0.4.0`, `lifecycle v0.12.1`, `logging v0.2.11`, `time v0.7.0`, `crypto v0.1.0`, `diagnostics v0.6.1`), commit-author e-mail aggregation over 10 repos. Queried 2026-12-26.
3. `eclipse-score/reference_integration` `known_good.json` (main, 2026-12-26) — pinned module versions, patches, excluded tests.
4. `eclipse-score/score` `docs/safety/platform_safety_manual.rst` (`:status: draft`, `:version: 2`, `:safety: ASIL_B`) and `docs/safety/index.rst` — read 2026-12-26.
5. `eclipse-score/reference_integration` `docs/releases/releases.rst` — platform versioning rules, TLC minutes 2026-11-23.
6. **S-CORE v1.0 release note**: `eclipse-score/reference_integration/docs/releases/release_note_score_v1_0.rst` (tag v1.0.0, 2026-12-14) — module tables, images, breaking changes, quality statement, disclaimer, known issues, exida link.
7. Eclipse SDV press release, *Automotive industry delivers landmark open source software platform with Eclipse S-CORE 1.0*, **2026-12-15** — `https://eclipsesdv.org/news/automotive-industry-delivers-landmark-open-source-software-platform-with-eclipse-s-core-1-0/` (press-only material: 30+ companies, VDA MoU Jan 2026 / 32 signatories, Berylls 20–40 %, 3–10 months).
8. `eclipse-score/score` `docs/design_decisions/strategy/DR-003-strat.md` — Module Maturity Classification, dated 2026-07-27, `:status: proposed`.
9. **exida**, *ISO 26262 Safety Audit Report — Intermediate Summary*, Project S-CORE Open Source, Project **19/02-152_2025**, Report **R087**, V4 R0, **23 November 2026**, Eggerer/Müller — PDF at `process_description` v2.3.1 `process/release_notes/_assets/ECLIPSE-1902-152_2025-R087-Safety-Audit-Summary-SCORE-V4R0.pdf` (10 pp., read in full 2026-12-26).
10. Eclipse SDV, *Eclipse S-CORE Verified Program*, `https://eclipsesdv.org/eclipse-s-core-verified-program/` (published/modified 2026-12-15) — TCK "Coming soon", "Not a safety certification", zero verified products.
11. GitHub org `eclipse-score-verified` — 4 repos, `TCK` last pushed 2026-12-08.
12. `eclipse-score/score` `docs/platform_management_plan/tool_management.rst` (Tool Management Plan, `:status: valid`, `:safety: ASIL_B`).

## Machine-readable summary
```yaml
id: D13
record: SW-L12-005
artifact: Eclipse S-CORE 1.0 (Eclipse Safe Open Vehicle Core) + S-CORE Verified programme
owner: Eclipse Foundation / Eclipse SDV Working Group (BMW, Qorix, ETAS, Mercedes-Benz, Accenture)
buildable: conditional
evidence_grade: A
cert_refs_found:
  - "exida ISO 26262 Safety Audit (process, interim) — Project 19/02-152_2025, Report R087 V4R0, 2026-11-23"
  - "no product certificate: none public"
licence_model: "Apache-2.0 code, no fees; TCK licence + S-CORE trademark licence unpublished (Coming soon); QNX path needs own SDP + private repo access"
adoption_grade: announced
lock_in: medium
open_questions:
  - "When are the exida audit Actions closed and is there a final audit?"
  - "What does the S-CORE Verified TCK actually test and on what licence terms?"
  - "Any production programme at all - none disclosed as of 2026-12-26"
  - "Status of the claimed Qualcomm mCU reference integration (absent from 1.0 artefacts)"
  - "Who can access the private eclipse-score/qnx_sdp_pkg repo"
```
