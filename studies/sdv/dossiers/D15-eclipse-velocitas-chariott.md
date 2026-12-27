# Eclipse Velocitas and Eclipse Chariott — two artifacts, two verdicts (Eclipse SDV WG)

**Layer** L05 / L12 · **Census records** SW-L05-046, SW-L12-039 · **As of** 2026-12-26 · **Confidence** A− for the code/release facts (registrar + GitHub API + PyPI index, all primary); C for adoption.

> **This file deliberately splits what wave 1 merged.** SW-L05-046 and SW-L12-039 each carry *two* projects in one record ("Grouped in one record because both are early-stage WG projects with thin public evidence", the L12 record. They are unrelated in purpose, sponsor, licence and — critically — in vitality. **Verdict Velocitas: low-cadence but alive, Bosch-owned toolchain, demonstrator adoption, `adoption_grade: announced`. Verdict Chariott: abandoned in practice since mid-2024, `adoption_grade: discontinued`.** Averaging them produced wave 1's "both are prototype-grade" line, which understates Velocitas and overstates Chariott.

## 1. What it actually is

### 1a. Eclipse Velocitas (`automotive.velocitas`)

Registrar summary (verbatim, retrieved 2026-12-26): "Eclipse Velocitas™ provides an end-to-end, scalable, modular and open source development toolchain for creating containerized and non-containerized in-vehicle applications." State **Incubating**, licence **Apache-2.0**, working group **Eclipse Software Defined Vehicle**, **13 committers** (kse3hi, dennismeister93, matejrojko, dosu, elpaso, mml5bg, pea4hi, erikbosch, gkreyssing, emsameen, bhornburg, ariexinger, sebastianm), **project leads ariexinger and gkreyssing**, **`contributors` list empty**.

It is not one library but a **toolchain** spread over 29 repositories in `github.com/eclipse-velocitas`:

| Component | Repo (language) | Function | Last push |
|---|---|---|---|
| Python SDK | `vehicle-app-python-sdk` (Python) | the actual app SDK, package name **`velocitas_sdk`** | 2026-12-14 |
| Java SDK | `vehicle-app-java-sdk` (Kotlin build) | JVM app SDK, still 0.1.x | 2026-09-21 |
| C++ SDK | `vehicle-app-cpp-sdk` (C++) | native app SDK, 0.7.x | 2025-12-15 |
| Rust SDK | `vehicle-app-rust-sdk` | **no tags, never released** | 2025-03-06 |
| Model tooling | `vehicle-model-generator` (Python) | VSS catalogue → typed signal bindings | 2026-10-16 |
| CLI | `cli` (TypeScript) | project scaffolding / workflow driver | 2026-11-24 |
| Dev environment | `devcontainer-base-images` (Dockerfile), `devenv-runtimes` (Python) | reproducible containerised dev | 2026-11-25 / 2026-12-09 |
| Templates | `vehicle-app-python-template` (20 stars), `-cpp-template`, `-kotlin-template` | starter apps | 2025-07-07 / 2026-01-05 / 2025-02-05 |
| Governance tooling | `license-check` (2026-11-30), `release-documentation-action`, `.eclipsefdn` | IP/logistics | 2025-12-15 |
| Archived | `devenv-runtime-k3d`, `devenv-runtime-local`, `devenv-github-integration` | Kubernetes/local runtimes, **archived 2023** | 2023 |

Signal access is **COVESA VSS paths against an Eclipse KUKSA databroker over gRPC**; the SDK adds a job/trigger framework, pre/post hooks, CloudEvents, OpenTelemetry instrumentation and test fixtures on top.

### 1b. Eclipse Chariott (`automotive.chariott`)

Registrar summary (verbatim): "The Eclipse Chariott project aims to simplify and enhance in-vehicle software developer productivity by providing a metadata-driven middleware/abstraction layer that allows modern application programming models to target in-vehicle functions through a digital representation of vehicle state and capabilities and provides an extensible and dynamic architecture to access the vehicle hardware and sensors." State **Incubating**, licence **MIT**, **7 committers** (ladatz, dekelle, seanse, atifaziz, paschule, roelfauconnier, fprezado), **leads seanse, fprezado, roelfauconnier**, **`latest_release_name` empty**, `contributors` empty.

The repository README (retrieved 2026-12-26): "Chariott is a **gRPC** service that provides a common interface for interacting with [vehicle functions] … Each has its own gRPC service … fulfill these intents are known as *providers* … client application can be written in any language that supports gRPC." So the model is **intent brokering**: an app expresses an intent, Chariott brokers it to registered data/capability providers. Written in **Rust** (`rust-ci.yml`).

The org contains only **5 repositories**: `chariott` (26 stars), `chariott-example-applications`, `Agemo`, `.github`, `.eclipsefdn`. **There is no `nexo` repository in the org** — the "Nexo federation UI/portal" carried in wave 1's record (`registers/corrections.json`, SW-L05-046) has no public code home in the Eclipse org (a GitHub-wide repository search for `nexo in:name` returns only unrelated third-party projects; retrieved 2026-12-26).

### 1c. What neither is

Neither is a safety runtime, an OS, a middleware for AUTOSAR ECUs, or a competitor to S-CORE's platform layer. Velocitas is an **application development plane**; Chariott was an **abstraction bus** competing (conceptually) with COVESA/KUKSA and uProtocol. They do not interoperate, do not share committers, and were not developed jointly.

## 2. Version and release reality

### 2a. Velocitas — the release/activity gap, explained with data

Three version tracks disagree:

1. **Eclipse registrar:** `latest_release_name = "0.1.0"` — a single registered release, i.e. project-launch numbering, *not* the SDK's version.
2. **GitHub Releases/tags on `vehicle-app-python-sdk`:** v0.15.7 (2025-07-03), v0.15.5 (2025-03-11), v0.15.4 (2024-09-17), v0.15.3 (2024-08-14), v0.14.1 (2024-05-07), v0.14.0 (2024-03-22), v0.13.1 (2024-02-22), v0.13.0 (2023-10-17), v0.11.0 (2023-08-31), v0.10.0 (2023-08-21) — cadence collapsed after 2024-09.
3. **PyPI (`velocitas-sdk`):** 11 published versions, latest **0.16.0, wheel + sdist uploaded 2026-11-12T15:21:54Z** — **with no matching git tag** (tag list stops at v0.15.7).

**Why "repo pushed 2026-12-14" but "last release 2025-07-03" is not a contradiction:**

- `pushed_at` is an **org-wide, all-branch** timestamp; it moves when a PR branch or a dependabot branch is pushed. The **default branch** of `vehicle-app-python-sdk` has received exactly **two commits since v0.15.7**: `5e078d2` 2025-07-03 "Update sdk version (#159)" (BjoernAtBosch) and `02eebb6` **2026-12-01 "Migrate to kuksa val v2 (#161)"** (Björn Hornburg).
- Releases moved **off GitHub** onto PyPI: 0.16.0 exists on PyPI (2026-11-12) but not as a GitHub release, so any census that reads only `releases` reports "nothing since 2025-07" and is wrong.
- 0.16.0's pinned dependencies (`grpcio==1.64.1`, `protobuf==5.29.5`, `cloudevents==1.11.0`, `aiohttp==3.10.11`, `paho-mqtt==2.1.0`, OpenTelemetry 0.46b0/1.25.0) match the state of `main` in **July 2025** (protobuf was bumped to 5.29.5 in #158 on 2025-07-02) — i.e. 0.16.0 is a long-queued bump published in November 2026, not a snapshot of current `main`. The **kuksa val v2 migration shipped after it and is unreleased**.
- The surrounding toolchain, however, is genuinely active in H2 2026: `devenv-runtimes` 2026-12-09, `license-check` 2026-11-30, `devcontainer-base-images` 2026-11-25, `cli` 2026-11-24, `vehicle-model-generator` 2026-10-16, `vehicle-app-java-sdk` 2026-09-21 with a real release (`release/v0.1.3`, 2026-09-17).

**Bus factor (Velocitas):** `vehicle-app-python-sdk` contributors — MP91 24, BjoernAtBosch 15, kse3hi 14, emsameen 12, mml5bg 8, erikbosch 8, doosuu 5, gkreyssing 5, dependabot 2, then five single-commit accounts. Commit-author emails (retrieved 2026-12-26) resolve the concentration: **Björn Hornburg `<Bjoern.Hornburg@de.bosch.com>`**, **Dennis Meister `<dennis.meister@bosch.com>`**, **Erik Jaegervall `<erik.jaegervall@se.bosch.com>`** (GitHub handle `erikbosch`), **Martin Wiedmann `<wda2fe@bosch.com>`** (commit 2026-10-15), **Serhii Korchynskyi `<serhii.korchynskyi@etas.com>`**, **Lukas Mittag `<lukas.mittag@etas.com>`**, plus `Markus Petke <MP91@users.noreply.github.com>` and `Dominic Sudy <99014187+doosuu@…>` whose employers are not stated in the metadata. **Effective bus factor: 2–3 people at Robert Bosch GmbH, with ETAS adjacent.** The wave-1 note "Velocitas initial contributor Bosch" is **confirmed** by commit-email evidence, not just by reputation.

### 2b. Chariott — dormant, with a false "maintained" badge

- Tags/releases: **0.1.1 published 2023-09-21, 0.2.0 published 2024-02-14, 0.2.1 published 2024-03-13** (plus tag 0.1.0). No release since — **33 months** as of 2026-12-26.
- Default branch last commit: **2024-07-15** ("Bump the dev-dependencies group … (#303)", dependabot) — **29 months** of no mainline change.
- Org last activity: `chariott` and `chariott-example-applications` `pushed_at` **2025-04-13**; `Agemo` 2024-10-14; `.eclipsefdn` 2024-12-20.
- Eclipse registrar: **no release ever registered** (`latest_release_name` empty).
- The README still carries a self-declared badge **`status: maintained`** (retrieved 2026-12-26) — contradicted by the commit record. Treat Chariott documentation as stale.
- Wave 1's "effectively dormant as of 2026 — important negative finding" is **correct and should be hardened to "no release since 2024-03-13, no mainline commit since 2024-07-15"**.

## 3. Interfaces a developer touches

**Velocitas (Python, the only path with real maturity):**
- Install `velocitas-sdk` from PyPI (0.16.0, 2026-11-12). **The import package is `velocitas_sdk`** — a rename from the older `vehicle_application` namespace that wave 1's record still uses, i.e. the public API surface has already broken once.
- Signal access: typed getters/setters/subscriptions over **VSS paths**, transported gRPC to a **KUKSA databroker**. The 2026-12-01 commit "Migrate to kuksa val v2 (#161)" means the in-tree code targets the **KUKSA `val` v2 API**, while the newest PyPI artifact (0.16.0) predates that migration — so SDK↔databroker compatibility depends on which KUKSA version you run.
- App model: job/trigger framework, pre/post hooks, CloudEvents-based eventing (`cloudevents==1.11.0`), MQTT (`paho-mqtt==2.1.0`), OpenTelemetry tracing/metrics, test fixtures for running without a vehicle.
- Tooling: `cli` (TypeScript) scaffolds from `vehicle-app-*-template`; `vehicle-model-generator` turns a VSS catalogue into typed bindings; `devcontainer-base-images` + `devenv-runtimes` give the reproducible dev loop; `license-check` enforces IP scanning in CI.
- Docs: `eclipse.dev/velocitas/` and the `velocitas-docs` repo (last pushed 2025-02-13 — **the documentation site itself is two years stale while the toolchain repos moved in 2026**).

**Chariott:**
- gRPC service definitions (protobuf) for data providers and capability providers; apps express intents and Chariott brokers them. Any gRPC language can be a client.
- `Agemo` (Rust, MIT, in the same org) is an example service that "can register with Chariott, making it easily discoverable by other applications", and vendors a git submodule of `chariott` for its proto files.
- No published OpenAPI/IDL conformance artefacts, no hosted registry, no binary distribution — you build from source at tag 0.2.1.

## 4. Standards and conformance

- **No conformance claims for either project, and no conformance target exists.** Velocitas conforms to nothing testable; its "standard" dependencies are **COVESA VSS** (a de-facto catalogue, versioned by COVESA, not ISO) and **KUKSA's val API** (which just broke under the v2 migration). Neither has an Eclipse TCK.
- **No ISO/AUTOSAR alignment.** No AUTOSAR Adaptive, no ISO 17978 (contrast OpenSOVD, D14), no AOSP/AAOS compatibility statement. Velocitas apps are *not* Android Automotive apps and do not run on AAOS.
- **Chariott invented its own metadata/intent model** — there is no external standard it implements, which is also why nothing external pulled it forward when its sponsor stopped.
- **Dependency-level conformance risk (Velocitas):** exact pins (`grpcio==1.64.1`, `protobuf==5.29.5`) mean the SDK's protobuf/gRPC ABI is frozen at mid-2025 versions; combining it with a 2026-era platform stack (e.g. S-CORE components, newer KUKSA) requires resolving protobuf conflicts by hand.
- **Security hygiene signal:** the Python SDK's `aiohttp` vulnerability fix landed 2025-03-11 (#152, Erik Jaegervall) and 0.16.0 still pins `aiohttp==3.10.11`. Response happened, but slowly and manually; there is no published security process or CVE policy in the repos reviewed.

## 5. Certification and safety posture

- **Neither project makes any safety claim.** No safety manual, no ASIL statement, no SEooC, no FMEDA/DFA, no ISO 26262 or SOTIF reference in either repository or in either Eclipse project record (searched 2026-12-26). Wave 1's "none / no safety or AUTOSAR claims" is confirmed.
- **No assessor or certificate reference found for either.** `cert_refs_found: [none public]`. There is no exida/TÜV/dekra/SGS engagement in the public record for Velocitas or Chariott — unlike Eclipse S-CORE (D13), which has an exida process-audit report (project 19/02-152_2025, report R087, V4 R0, 2026-11-23).
- **Practical consequence for a safety case.** Velocitas apps are QM application software. If a programme places a Velocitas-built app on an S-CORE-based platform, the SDK, the KUKSA databroker and the VSS model all enter the argument as unassessed third-party software with **no Assumptions-of-Use documentation**; the adopter owns the entire qualification. The toolchain (devcontainers, CLI, CI templates) is likewise unqualified for ISO 26262-8 Table 13 tool-confidence purposes.
- **Chariott has no safety story at all** and, being unmaintained, would additionally require a fork-maintenance argument.

## 6. Hardware and OS reach

- **Velocitas:** Linux container targets (x86_64 and arm64 dev via devcontainers/QEMU), plus "non-containerized in-vehicle applications" per the registrar summary. C++ SDK for tighter targets; Java SDK for JVM-resident apps; **Rust SDK unreleased**. QNX, AUTOSAR, or RTOS support: **not determinable from public material** — no port, recipe or CI job found. Realistically it is a Linux/HPC-side app plane, not an ECU runtime (consistent with wave 1's "neither is an ECU runtime").
- **Chariott:** Rust gRPC service for Linux-class systems; example apps are Rust/TypeScript. No embedded port evidence.
- **Neither ships BSPs, toolchains, or cross-compilation recipes**; both assume a Linux userland with gRPC and (for Velocitas) a reachable KUKSA databroker.

## 7. Licensing and commercial terms

| Item | Terms | Notes |
|---|---|---|
| Velocitas code | **Apache-2.0** (registrar + repo headers), public sources, PyPI artifacts, free | Trademark "Eclipse Velocitas™" — Eclipse Foundation trademark policy applies; no project TCK |
| Chariott code | **MIT** (registrar + README badge `license: MIT`) | Different licence family from Velocitas — another reason the merged record is wrong |
| Agemo (Chariott org) | MIT | Rust, submodules `chariott` proto files |
| KUKSA databroker (Velocitas runtime dependency) | Apache-2.0 (COVESA project, outside this dossier) | Version coupling risk, §3 |
| VSS catalogue | COVESA open data, versioned catalogue | Model regeneration required per catalogue version |
| Commercial support | No Velocitas/Chariott paid product from the Eclipse Foundation | Adjacent commercialisation exists in the same blueprint ecosystem: `eclipse-sdv-blueprints/commercial-sdv-stack` (last pushed 2026-11-05) is a vendor-built stack on the blueprints |

No dual-licensing, no runtime fee, no field-of-use restriction on either project. The commercial exposure is not licence cost but **maintenance risk** (Chariott) and **upgrade cost** (Velocitas KUKSA v2 migration).

## 8. Adoption evidence

**Velocitas — demonstrator adoption is real and current:**
- The **Eclipse SDV Blueprints** org is the strongest public usage evidence, and it is active: `fleet-management` (2026-12-22), `scenario-orchestration` (2026-12-16), `blueprints-website` (2026-12-15), `blueprints` (2026-11-25), `e2e-vehicle-signals` (2026-11-11), `commercial-sdv-stack` (2026-11-05), `carmate` (2026-08-28), `companion-application` (2026-05-26), `insurance` (2026-04-02), `ros-racer` (2026-03-11) — org listing via GitHub API, 2026-12-26.
- A GitHub code search for `velocitas` inside `org:eclipse-sdv-blueprints` returns **10 hits**, concentrated in `companion-application` documentation (`develop-seat-adjuster.md`, `deploy-seat-adjuster.md`, `interact-seat-adjuster.md`, `troubleshooting.md`, `Readme.md`), plus `blueprints/README.md`, `blueprints-website/src/components/HomepageFeatures/index.tsx` and the org profile README. So Velocitas is the documented way to build the seat-adjuster companion app — a tutorial-grade but *working* integration.
- **Employer concentration of maintainership:** Bosch (Hornburg, Meister, Jaegervall, Wiedmann, and Bosch-style handles kse3hi/mml5bg/pea4hi/emsameen) plus ETAS (Korchynskyi, Mittag). Project leads `ariexinger`, `gkreyssing` — employers not stated in the registrar (not determinable from public material).
- **Volvo link is weaker than it looks:** the recurring contributor Erik Jaegervall commits under `erik.jaegervall@se.bosch.com` (2024-10-02, 2024-11-25), i.e. Bosch, so the often-cited "Volvo uses Velocitas" signal cannot be substantiated from current commit metadata.
- **No OEM production claim exists in public material.** Wave 1's "used in Eclipse SDV tutorials, hackathons and blueprints rather than in shipping cars" remains the accurate summary; the blueprint evidence dates it to 2026 rather than to the project's 2022–2023 peak.

**Chariott — no adoption evidence:**
- 26 stars on the main repo, no downstream forks of note in the org, no named user, no case study, no product announcement, no registered Eclipse release, no repository activity since 2025-04-13 (mainline 2024-07-15). Its committer set (ladatz, dekelle, seanse, atifaziz, paschule, roelfauconnier, fprezado) is a small, stable group whose public activity has moved elsewhere; the `Agemo` repo in the same org (a vehicle-service platform, MIT, Rust) is likewise frozen at 2024-10-14.
- Whether GM (the widely reported originator) formally withdrew is **not determinable from public material**; the observable fact is abandonment.

## 9. Lock-in mechanics

- **Velocitas — LOW licence lock-in, MEDIUM technical lock-in.** Apache-2.0 and a public PyPI artifact make exit cheap in legal terms. The real chains are: (a) the **`velocitas_sdk` API surface** you write apps against, which has already broken once (`vehicle_application` → `velocitas_sdk`) and is about to break again with KUKSA val v2; (b) **VSS + KUKSA** as the data plane, so adopting Velocitas means adopting that databroker; (c) the **devcontainer/CLI/CI templates**, which quietly standardise your build pipeline on Bosch-shaped assumptions. There is no abstraction that lets you lift a Velocitas app onto AAOS or AUTOSAR Adaptive unchanged.
- **Chariott — HIGH practical lock-in at zero price.** MIT licence, dead project: any adoption requires a fork plus indefinite self-maintenance. The lock-in risk here is orphaned-dependency risk, not vendor leverage.
- **Both:** no trademark/royalty trap, no telemetry, no required cloud service.

## 10. Integration risk and known failure modes

1. **Untraceable artifact (Velocitas).** PyPI `velocitas-sdk` 0.16.0 (2026-11-12) has **no git tag and no GitHub release**. You cannot map the wheel you install to a commit — fatal for SBOM/reproducibility work and for any security response.
2. **Version-number chaos across registers.** Registrar says 0.1.0, GitHub says v0.15.7, PyPI says 0.16.0. Automated censuses (including wave 1's) pick whichever field they read, so the same project is reported as "0.1.0 Incubating" and "v0.15.7" in two rows of the same study.
3. **`pushed_at` is not activity.** The 2026-12-14 repo timestamp reflects branch pushes; mainline had 2 commits in 17 months. Any diligence that uses `pushed_at` as a vitality proxy will mis-score incubating projects.
4. **KUKSA val v2 migration is unreleased and breaking.** Apps built against 0.16.0 target the old val API; `main` targets v2. Upgrading the databroker and the SDK is coupled, and the coupling is undocumented (docs repo stale since 2025-02-13).
5. **Multi-language promise is uneven.** Python is real; C++ is at 0.7.x (last release 2025-12-15); Java is at 0.1.x (2026-09-17); **Rust has never been tagged**. A team that plans "one app model, four languages" will find three viable ones at best.
6. **Bus factor 2–3, single employer.** Bosch-side maintenance with ETAS support; no visible second company carrying the SDK. If Bosch reprioritises, the project follows Chariott's path.
7. **Dependency pin conflicts.** `grpcio==1.64.1` / `protobuf==5.29.5` pins will fight a 2026 platform stack; expect a forked or patched SDK.
8. **Documentation drift.** `velocitas-docs` last pushed 2025-02-13; wave 1's record still names the pre-rename `vehicle_application` API. Anyone following the published docs will hit import errors.
9. **Chariott's false freshness signal.** A `status: maintained` badge on a repo with no mainline commit since 2024-07-15 is the kind of signal that survives into procurement decks. Do not adopt; if you must, fork at 0.2.1 and budget full ownership.
10. **Archived deployment paths.** `devenv-runtime-k3d` and `devenv-runtime-local` are archived (2023) — the Kubernetes-style fleet dev story that Velocitas once advertised no longer exists in code.

## 11. Alternatives and the actual trade

| Alternative | What you get | What you give up | Note |
|---|---|---|---|
| **Velocitas** | Apache-2.0 end-to-end app toolchain (SDK + model generator + CLI + devcontainers), VSS/KUKSA native, live in SDV Blueprints | Release discipline, multi-language parity, safety evidence, second-source maintenance | Best open option if you accept being an early adopter with Bosch |
| **KUKSA databroker + VSS directly** | The data plane without the SDK layer; you own the API contract | Job/trigger framework, scaffolding, test fixtures — you rebuild them | The realistic de-risking path; also the exit ramp from Velocitas |
| **Eclipse uProtocol (COVESA)** | Transport-agnostic in-vehicle messaging standardisation, broader industry pull | No app model, no signal catalogue semantics | Complementary; Velocitas once had a `pkg-velocitas-uprotocol` repo (stale since 2024-09-20) |
| **Android Automotive OS (AAOS)** | A genuine third-party app ecosystem, Play-delivered, huge developer base | Google platform dependence, different vehicle-data model (CarProperty vs VSS), IVI-centric | The real market competitor to "open in-vehicle app toolchain" |
| **AUTOSAR Adaptive / vendor app frameworks (ETAS, Bosch, Vector)** | Production support, safety-literate tooling, supplier accountability | Cost, opacity, slower iteration | Same engineers appear in both worlds (ETAS contributors to Velocitas) |
| **OEM in-house app frameworks** | Full control, IP protection | Duplicated effort, no community | Wave 1's "adoption tends to remain with the initiating company" is the mechanism |
| **Eclipse Chariott** | — | — | **Not a viable alternative**; dormant since 2024. Its abstraction-bus role is filled by KUKSA/uProtocol or by the OEM's own layer |
| **Eclipse OpenSOVD (D14)** | Diagnostics/fault plane, ISO-aligned | Not an app runtime | Different problem; often confused with app frameworks in censuses |

**The actual trade:** Velocitas buys a working, open, container-first way to build and scaffold VSS-based in-vehicle apps with a real (if small) demonstrator ecosystem, at the price of near-single-vendor maintenance and release engineering that cannot yet be trusted for traceability. Chariott buys nothing today.

## 12. Open questions / census conflicts

**Corrections to wave 1:**

1. **Split the record.** SW-L05-046 and SW-L12-039 each merge two unrelated projects (different purpose, sponsor, licence, vitality). Two artifacts, two verdicts, as above.
2. **SW-L12-039 "Chariott is a device management and connectivity framework" is wrong** — it contradicts its own L05 sibling and the registrar/README (metadata-driven abstraction layer / intent brokering over gRPC).
3. **SW-L05-046 "Chariott: … GraphQL-ish query layer" is wrong** — the README states **gRPC services** with provider registration; no GraphQL was found.
4. **SW-L05-046 "Velocitas … has not cut a release since 2025-07" is wrong** — PyPI `velocitas-sdk` **0.16.0 published 2026-11-12**. The correct criticism is that the release is **untagged** (§10.1).
5. **SW-L05-046 "repo still pushed 2026-12-14" needs the `pushed_at` caveat** — default branch last commit 2026-12-01, 2 commits in 17 months.
6. **SW-L05-046 "Chariott last tagged 0.2.1-pre-release (2024-02-22)" is wrong** — 0.2.0 was published 2024-02-14 and **0.2.1 on 2024-03-13**; no pre-release flag was found.
7. **The "Nexo federation UI/portal" has no repository in the `eclipse-chariott` org** (5 repos listed, 2026-12-26). Either it was never open-sourced there or it lives outside the project org; **not determinable from public material**.
8. **SW-L05-046 "Velocitas: … Python/Rust/C++ SDKs"** — Rust SDK has **no tags/releases**; Java SDK (0.1.3, 2026-09-17) is omitted from the list.
9. **SW-L05-046 API description uses the old `vehicle_application` namespace**; the shipped package is `velocitas_sdk`.
10. **Registrar `contributors` = 0 for both** is a governance-roster artefact (same finding as D13 §8), not evidence of zero users.

**Open questions (not determinable from public material):**

- Is Velocitas used in any shipping programme (Bosch internal or customer)? Nothing public.
- What exactly is in PyPI 0.16.0 versus `main`? No changelog/release note for 0.16.0 was located.
- Will the KUKSA val v2 migration ship as 0.17.0 with a compatibility note, or silently?
- Are the Velocitas project leads (ariexinger, gkreyssing) employed by Bosch/ETAS? Handles suggest corporate IDs; unverified.
- Has Eclipse/SDV WG formally considered archiving Chariott, or moving it to a dormant state? No minutes located in public material.
- Was Chariott's origin GM? Widely reported but **not evidenced** in the registrar record or the repositories reviewed here.

## Sources

1. Eclipse project registrar — `automotive.velocitas` (Incubating, Apache-2.0, `latest_release_name` "0.1.0", 13 committers, leads ariexinger/gkreyssing, empty contributors, SDV WG) and `automotive.chariott` (Incubating, MIT, `latest_release_name` empty, 7 committers, leads seanse/fprezado/roelfauconnier) — `https://projects.eclipse.org/api/projects/automotive.velocitas`, `.../automotive.chariott`, retrieved 2026-12-26.
2. GitHub API (authenticated, read-only) — org repo listings and `pushed_at`/language/star data for `eclipse-velocitas` (29 repos) and `eclipse-chariott` (5 repos), retrieved 2026-12-26.
3. `eclipse-velocitas/vehicle-app-python-sdk` — releases list (v0.10.0 2023-08-21 … v0.15.7 2025-07-03), tags (stop at v0.15.7), contributors (MP91 24 …), default-branch commits (`5e078d2` 2025-07-03; `02eebb6` 2026-12-01 "Migrate to kuksa val v2 (#161)"), `setup.py` (`name="velocitas_sdk"`), `setup.cfg` — retrieved 2026-12-26.
4. PyPI JSON API — `https://pypi.org/pypi/velocitas-sdk/json`: 11 releases, latest **0.16.0**, files `velocitas_sdk-0.16.0-py3-none-any.whl` / `.tar.gz` uploaded 2026-11-12T15:21:54Z, pinned dependencies (grpcio 1.64.1, protobuf 5.29.5, cloudevents 1.11.0, aiohttp 3.10.11, paho-mqtt 2.1.0, OpenTelemetry), `requires_python` empty — retrieved 2026-12-26.
5. Commit author emails establishing employer concentration — `Bjoern.Hornburg@de.bosch.com`, `dennis.meister@bosch.com`, `erik.jaegervall@se.bosch.com`, `wda2fe@bosch.com`, `serhii.korchynskyi@etas.com`, `lukas.mittag@etas.com` — GitHub commits API, retrieved 2026-12-26.
6. `eclipse-velocitas` secondary repos — `vehicle-app-java-sdk` releases (release/v0.1.3 2026-09-17, v0.1.2 2025-03-05, v0.1.1 2025-01-29), `vehicle-app-cpp-sdk` releases (v0.7.1 2025-12-15, v0.7.0 2025-05-15, v0.6.4 2025-04-10), `vehicle-app-rust-sdk` (no tags), `cli` and `vehicle-model-generator` contributor lists — retrieved 2026-12-26.
7. `eclipse-chariott/chariott` — tags 0.1.0/0.1.1/0.2.0/0.2.1, releases (0.1.1 2023-09-21, 0.2.0 2024-02-14, **0.2.1 2024-03-13**), last default-branch commits 2024-07-15, contributors (ladatz 34, devkelley 27, atifaziz 12, fprezado 8, bastbu 7, …), README ("Chariott is a gRPC service…providers…any language that supports gRPC", badge `status: maintained`, MIT) — retrieved 2026-12-26.
8. `eclipse-chariott/Agemo` — README (registers with Chariott, submodules `chariott` proto files, MIT, rust-ci), last push 2024-10-14 — retrieved 2026-12-26.
9. `eclipse-sdv-blueprints` org — repo push dates (fleet-management 2026-12-22 … ros-racer 2026-03-11) and GitHub code search `velocitas org:eclipse-sdv-blueprints` (total_count 10; companion-application seat-adjuster docs, blueprints README, website homepage features, org profile) — retrieved 2026-12-26.
10. Wave-1 records under review: SW-L05-046 (L05) and SW-L12-039 (L12), both carried in `../registers/corrections.json`, plus `../adjudications.md` — reviewed 2026-12-26.

## Machine-readable summary
```yaml
id: D15
record: SW-L05-046
artifact: "Eclipse Velocitas (automotive.velocitas) and Eclipse Chariott (automotive.chariott) — assessed separately"
owner: Eclipse SDV Working Group; Velocitas maintainership Bosch (+ETAS), Chariott committers incl. GM-associated handles (unverified)
buildable: conditional
evidence_grade: B
cert_refs_found: [none public]
licence_model: "Apache-2.0 (Velocitas), MIT (Chariott); no paid tier, no TCK, Eclipse trademark policy applies"
adoption_grade: announced
lock_in: low
open_questions:
  - production programme use of Velocitas (none public)
  - contents of PyPI velocitas-sdk 0.16.0 vs main (untagged artifact)
  - release plan and compatibility note for the KUKSA val v2 migration
  - employers of Velocitas project leads ariexinger and gkreyssing
  - whether Eclipse/SDV WG will formally archive Chariott
  - whereabouts of the Chariott "Nexo" portal (no repo in org)
split_verdicts:
  eclipse-velocitas:
    buildable: yes
    adoption_grade: announced
    lock_in: low
    last_release: "PyPI velocitas-sdk 0.16.0 (2026-11-12, untagged); GitHub v0.15.7 (2025-07-03)"
    bus_factor: "2-3 (Bosch)"
  eclipse-chariott:
    buildable: conditional
    adoption_grade: discontinued
    lock_in: high
    last_release: "0.2.1 (2024-03-13); no mainline commit since 2024-07-15"
    bus_factor: "2 (ladatz, devkelley)"
```
