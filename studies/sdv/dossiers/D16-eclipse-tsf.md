# Eclipse TSF — Eclipse Trustable Software Framework (Eclipse SDV WG / Codethink)

**Layer** L12 · **Census record** SW-L12-031 ("Eclipse Technical Safety Framework, v0.5.0, registered under technology.tsf with 11 committers") · **As of** 2026-12-26 · **Confidence** A for the artifact itself (registrar, GitLab API, full documentation corpus, tags, contributor emails all read directly); C for commercial intent and funding.

> **Name correction first, because everything else follows from it.** The project's registered name is **Eclipse Trustable Software Framework** — not "Technical Safety Framework" (registrar `name` field, retrieved 2026-12-26). It is **not a safety framework, not a library, and not a set of safety elements**: it is a *methodology plus a Python CLI* for turning trust claims into a git-resident evidence graph. Pass 1's "exida-initiated … ASIL D … TSF kernel elements" claim is **contradicted by the project's own documentation and repository contents** (§5).

## 1. What it actually is

**Registrar record** (`technology.tsf`, retrieved 2026-12-26): name "Eclipse Trustable Software Framework", state **Incubating**, working group **Eclipse Software Defined Vehicle** (note: filed under the `technology.` namespace but chartered in SDV), licences **EPL-2.0 + CC-BY-4.0 + GPL-2.0 with Classpath Exception (secondary)**, **11 committers** (roanjr, theshortsmonkey, lbiaggi, amarlakshya, nathanwarren, johnellis, kasparmatas, reiterative, devcurmudgeon, frankmillward, danielsilverstonect), **4 project leads** (kasparmatas, johnellis, reiterative, devcurmudgeon), **`contributors` empty**, `latest_release_name` **v0.5.0**.

**Registrar summary (verbatim):** "The focus of Eclipse Trustable Software Framework project is practical approaches to understanding risks in software engineering. Describing and quantifying these risks requires a scalable framework that can be applicable for systems of varying degrees of complexity… TSF specifies how metadata about a software project is stored and managed in a git repository, alongside the software's source code and documentation. This involves systematically tracking a set of statements that specify the software project, which form a directed acyclic graph (DAG) and provide metrics for continuous analysis and iteration."

Concretely, three things:

1. **A specification/methodology.** Six **Trustable Tenets** (TT) — TT-Provenance, TT-Construction, TT-Changes, TT-Expectations, TT-Results, TT-Confidence — decomposed into **Trustable Assertions** (TA-Inputs, TA-Supply_Chain, TA-Releases, TA-Tests, TA-Iterations, TA-Fixes, TA-Updates, TA-Behaviours, TA-Misbehaviours, TA-Indicators, TA-Constraints, TA-Validation, TA-Data, TA-Analysis, TA-Methodologies, TA-Confidence, …), supported by **Statements** (normative or informative) that link **References** and **Evidence**, or are discharged by **Assumptions of Use**. "The Assertions must be either proven or linked to AoUs" (d-fine case study slide 11, 2026-02-24).
2. **A scoring model.** `T(s) = (1/|supporting statements|) · Σ T(s′)` — the score of a statement is the average of the scores of its supporting statements, where leaf scores are **subject-matter-expert confidence values between 0 and 1** (d-fine slides 10, 15, 16). Output is a "Trustable Score" for a release, e.g. the illustrative claim *"The software is trustable by 96 %."*
3. **A Python tool, `trudag`.** Repo `gitlab.eclipse.org/eclipse/tsf/tsf` (project id 12202): directories `trudag/`, `trustable/`, `docs/`, `frontends/`, `tests/`, `docker/`, `.flox/`, `poetry.lock`, `pyproject.toml`. **Languages: Python 98.23 %, Shell 0.74 %, HTML 0.72 %, Dockerfile 0.31 %** (GitLab languages API, 2026-12-26). `trudag` executes reviews, links items by hashing, invalidates statements when references or code change, renders the graph, and publishes the Trustable Report / TSF Compliance report / Dashboard.

**Extension: RAFIA + STPA.** The docs contain a whole extension section — "RAFIA: Introduction, Process, Risk Analysis, Fault Induction, Automation, Misbehaviours, Validation" and "STPA: Using STPA for RAFIA" — citing Codethink's own lineage: "New approach to software safety" (2021), "Refining the RAFIA approach" (2022), "**RAFIA: A roadmap for certifying open source for use in safety-relevant systems**" (2023), "Building on STPA: How TSF and RAFIA can uncover misbehaviours in complex software integration" (2026).

**Origin (documented, not inferred):** the Eclipse repository was created **2026-01-30**; its predecessor is `gitlab.com/CodethinkLabs/trustable/trustable`, created **2025-01-28**, now marked "**[ARCHIVED]** — new repository in https://gitlab.eclipse.org/eclipse/tsf/tsf" (last commit there 2026-02-23 by Kaspar Matas). S-CORE's own copy says the same: "This document is based on work by Codethink available at https://gitlab.com/CodethinkLabs/trustable/trustable." **TSF is a Codethink Ltd. methodology donated to Eclipse**, not an assessor's product.

## 2. Version and release reality

Registered releases (registrar `/releases` endpoint, retrieved 2026-12-26) — every one with **`downloads.tracked = false` and zero associated files**:

| Release | Date | Git tag |
|---|---|---|
| v0.1.0 | 2026-02-25 | `0.1.0` 2026-03-04 (`0.1.0-rc1` 2026-02-12, `0.1.0-rc2` 2026-03-02) |
| v0.2.0 | 2026-03-26 | `0.2.0` 2026-03-31 (`-rc1` 2026-03-27) |
| v0.3.0 | 2026-05-26 | `0.3.0` 2026-05-29 (`-rc1` 2026-05-26) |
| v0.4.0 | 2026-06-30 | `0.4.0` 2026-06-30 (`-rc1` 2026-06-26) |
| v0.4.1 | 2026-08-28 | `0.4.1` 2026-08-28 |
| **v0.5.0** | **2026-09-23** | `0.5.0` 2026-09-23 |

Additional tag evidence: earlier **date-based** tags (`v2025.12.18`, `v2026.01.28`, `v2026.02.05-rc1`) and stray **`TEST_*`** tags (`TEST_69a3da31`, `TEST_ac4032e8`, `TEST_92670b13`) — the versioning scheme changed twice inside nine months, and CI test tags were left in the public tag namespace.

**Is 0.5.0 honest or a maturity signal? Both, and it is honest.** Honest: the project makes no stability promise, calls itself Incubating, and its own release notes are feature/fix lists ("v0.5.0 Features: 649 Enable rendering options for all reference types; Documentation: 659 Add detailed documentation for RAFIA process model"). Maturity signal: monthly-ish spec releases with **no downloadable artifact, no package index entry (`https://pypi.org/pypi/trudag/json` → 404, checked 2026-12-26), 2 stars and 14 forks** describe a **living specification being iterated by its authors**, not a product being shipped. Note also the register lag: v0.5.0 was registered 2026-09-23 but tagged 2026-09-23 — consistent here, unlike the S-CORE (D13) and OpenSOVD (D14) cases.

**Cadence has stopped.** Last activity on the GitLab project: **2026-10-09** (`last_activity_at`), i.e. ~11 weeks of silence after seven months of monthly releases. The last substantive commits are 2026-09-23 (release), 2026-09-14 (John Horsley, reference rendering), 2026-09-08 (Paul Albertella, "docs: Add detailed RAFIA process model").

## 3. Interfaces a developer touches

- **Authoring format:** YAML-fronted statements in your git tree. Real example from the case study (slide 15): `level: 1.1`, `normative: true`, `references: - type: project_website / url: https://github.com/nlohmann/json/blob/develop/.github/workflows/ubuntu.yml#L9`, `evidence: type: https_response_time / configuration: target_seconds: 2`, then `score: Jonas-Kirchhoff: 1.0 / Erikhul: 1.0`, followed by the prose statement. **Any `normative: false` statement is informative and excluded from the score** — a footgun, since a graph can look dense and still score on a thin subset.
- **CLI:** `trudag init`, `trudag config`, `trudag dotstop`, `trudag publish --sensitivity …`, report generation. Machine-checkable **validators** (e.g. response-time thresholds, reference existence) plus **plugins**, **data store**, **remote graph / remote subgraph** references into other repositories (GitLab-hosted sources), and a **Rust tooling** section (7 mentions in the docs — early, secondary).
- **Outputs:** rendered graph (pydot/SVG), Trustable Report, **TSF Compliance report** (a table of assertions with red/green scores), dashboard.
- **Where it lives:** alongside your code, in CI. No runtime linkage, no target-OS dependency, no ABI.
- **Getting it:** clone `gitlab.eclipse.org/eclipse/tsf/tsf`; Python 3 + poetry (`poetry.lock`), Dockerfile and `.devcontainer`/`.flox` environments provided. **No PyPI package, no signed release artifact.**

## 4. Standards and conformance

Measured against the **full single-page documentation corpus** (1,381,377 bytes of HTML → 416,498 characters of text, retrieved 2026-12-26):

| Term | Occurrences in TSF docs |
|---|---|
| `ISO` | **0** |
| `26262` | **0** |
| `SOTIF` / `21448` | **0** |
| `ASPICE` / `SPICE` | **0** |
| `exida` | **0** |
| `ASIL` | 7 (all in the sense of "we do not assign these") |
| `Trustable Score` | 50 |
| `RAFIA` | 52 |
| `trudag` | 213 |

TSF's own position on integrity levels is explicit and quotable: "Trustable does **not require SILs to be assigned** during design, architecture, or requirements stages. Instead, the project defines which levels have been achieved at the system level based on project-specific claims and evidence, continuously presented through the TSF graph (including for certification). **TSF guidance is thus agnostic to traditional integrity requirements expressed in domain-specific classification schemes (e.g., SIL, ASIL, DAL, Class, EAL)**, leaving assignment of such levels to systems (and subsystems) applying TSF."

Therefore:
- **Conformant to nothing.** There is no external standard that TSF implements, no conformance suite, no Eclipse TCK. The only "compliance" artefact is TSF's *own* Compliance report against its *own* tenets — self-referential by construction.
- **The ISO 26262 framing comes from third parties.** d-fine's case study is titled for "certification according to ISO 26262" (2026-02-24), and Codethink published "Understanding Codethink's **IEC 61508** Mapping for the Eclipse Trustable Software Framework" on **2026-05-29** by **Paul Albertella and Kaspar Matas** — "Codethink released an early preview for the mapping of the Trustable Software Framework to this safety standard covering a standard-to-framework layer" (codethink.co.uk/updates.html, retrieved 2026-12-26). The mapping is to **IEC 61508**, is an **early preview**, and is authored by the framework's own maintainers — not by an accredited assessor.
- **Separating the three words that matter for diligence:** TSF is *not certified*, *not conformant* to any published standard, and only *compatible* with a safety process in the sense that its graph can be cited inside one.

## 5. Certification and safety posture — what "reusable pre-assessed safety elements" actually means

**Short answer: the phrase does not describe this project, and no element is pre-assessed.**

- **No elements are shipped.** The repository contains a Python CLI, documentation, tests and containers — no kernel code, no C, no library, no "safety element" directory (§1, language breakdown). There is nothing to reuse except the method and the tool.
- **Pass 1's claim, tested.** The L12 record SW-L12-031 (carried in `registers/corrections.json`) states: "exida-initiated", "Independent assessment work by exida at ASIL D level has been reported for TSF kernel elements; the assessment document itself was not re-read the study cut-off", "Goal is reusable pre-assessed safety elements". Against primary evidence: `exida` appears **0 times** in the docs; **all** top contributors carry **`@codethink.co.uk`** commit emails (Frank Millward 251, Nathan Warren 161, Amar Lakshya 133, Paul Albertella 123, Kaspar Matas 74, Lucas Biaggi 35, Harry Bridgen 34, Joe Melling 22, Paul Sherwood 21, … — 13 contributors on the first pages, all Codethink/Odethink); the origin repository is **CodethinkLabs**; and TSF explicitly declines to assign ASIL. **The claim is unsupported and should be removed.**
- **Most likely provenance of the confusion (documented, dated):** (a) Codethink's own marketing item "**Codethink achieves ISO 26262 ASIL D Tool Certification**" (undated entry in the older-posts list on codethink.co.uk/updates.html) — a **tool/process certification of the consultancy**, not of TSF artifacts; (b) the RAFIA paper title "A roadmap for **certifying** open source for use in safety-relevant systems" (2023); (c) d-fine's slide line "**The Trustable Software Framework enables existing and open-source projects to be certified easily and transparently**" (2026-02-24) — consultancy slide material, no assessor named.
- **What *is* assessed in public material — exactly one pilot, and not by an accredited body.** The **nlohmann/json** case study: **d-fine** (Dr Thorsten Sickenberger, Felix Mölders), "Application of the Trustable Software Framework — Case Study NLohmann/Json in Eclipse S-CORE", dated **24.02.2026**, presented at Eclipse SDV Community Days Bonn. Facts from it: the library is "widely used, even by OEMs during development but **not safety certified**"; it was chosen by the **S-CORE Baselibs Feature Team** as "a pilot third-party open source component for applying the TSF to an existing library not originally developed under a safety-oriented V-model"; the method was statements + references + evidence + **two SME scores per statement**; the resulting compliance table shows both green (1.00) and **red (0.00)** assertion rows; d-fine reports "we usually use **two reviewers/SMES**" and that "diverging scores are a great indication that the argumentation has flakes".
- **Assessor-acceptance risk is the whole question, and it is unproven.** A score computed as the mean of 1–2 self-declared expert confidences is a *calibration instrument*, not evidence of compliance. No accredited body (exida, TÜV, DEKRA, SGS) has publicly stated that it would accept a TSF graph in place of an ISO 26262-8 Clause 13 qualification or an SEooC argument; none is referenced anywhere in the project or in the SDV WG material reviewed. For contrast, the study's only genuine third-party assessor artefact found anywhere in the Eclipse SDV space is the **exida process-audit report for S-CORE** (project 19/02-152_2025, report R087, V4 R0, 2026-11-23 — see D13 §5), and **that report does not reference TSF**.
- **Where TSF genuinely helps safety work:** it replaces Word/Excel traceability with versioned, hash-linked, CI-invalidated evidence ("Invalidate Statements on code changes", "Invalidate statements on changes of references"). That is a real improvement over document-based safety cases and is why S-CORE imported it (§8) — but it is *evidence management*, not *evidence*.

## 6. Hardware and OS reach

- **None required.** TSF is a Python CLI plus markdown/YAML; it runs wherever Python 3 runs, in CI containers (Dockerfile, devcontainer, `.flox` environments provided). It has no target-OS, no BSP, no cross-compilation story, and no runtime footprint on an ECU.
- **Its subject can be anything.** The method is explicitly domain-agnostic ("systems of varying degrees of complexity", agnostic to SIL/ASIL/DAL/Class/EAL). Codethink applies it to its own **CTRL OS** ("Codethink Trustable and Reproducible Linux (CTRL) is an automotive and industrial operating system", codethink.co.uk 2026-06-02 RISC-V port post; STPA/TSF case study 2026-01-23) and to reproducibility work (freedesktop-sdk assessment, 2026-06-16).
- **Pass 1's "portability: C, targeting embedded Linux and RTOS-class platforms" is false** — there is no C in the repository (Python 98.23 %).

## 7. Licensing and commercial terms

- **Code: EPL-2.0; specification text: CC-BY-4.0** (registrar licence list; the docs site footer reads "Copyright © 2025, Eclipse Foundation, Inc. Licensed: CC BY-SA 4.0"). A third listed licence — GPL-2.0 with Classpath Exception (secondary) — appears in the registrar record.
- **Free to use, no fee, no runtime licence, no TCK, no trademark restriction beyond Eclipse policy.** The graph files are plain text in your own repo, so there is no distribution obligation trap.
- **The business model is consulting, not licence.** Codethink sells the expertise (RAFIA/STPA/calibrated scoring), plus **CTRL OS** as the productised offering; d-fine's report of the pilot says adoption was helped by "the documentation, tooling, and **Codethink's support**" (eclipsesdv.org blog, 2026-02-11). Codethink's own public framing: "Eclipse TSF, developed by [Codethink] and open sourced under the Eclipse Foundation".
- **IP hygiene finding worth flagging to any adopter.** S-CORE's imported copy of the tenets/assertions is **CC-BY-SA-4.0 inside an otherwise Apache-2.0 codebase**, and the repo carries an explicit scanner exception: "The copyright check ignores all files in `trustable` and its subdirectories. Modified BUILD file in process repository to be reverted after reuse implementation is implemented in tooling." (`eclipse-score/process_description/process/trustable/index.rst`, retrieved 2026-12-26.) That is a known, documented licence-scan blind spot plus a temporary build-file hack sitting in the audited process repository.

## 8. Adoption evidence

**Real, dated, and traceable:**

1. **Eclipse S-CORE has imported TSF into its process documentation.** `eclipse-score/process_description` contains `process/trustable/index.rst`, `process/trustable/tenets/tenets.rst`, `process/trustable/assertions/assertions.rst` (GitHub code search `trustable org:eclipse-score` → `total_count: 10`, retrieved 2026-12-26). The tenets/assertions are encoded as `sphinx-needs` items (`tsf:: TRUSTABLE SOFTWARE … :status: valid :version: 1` linking six tenets), i.e. TSF concepts are **requirements in the S-CORE process spec**. Commit history on that path: 2025-06-13 (Philipp Ahmann), 2025-11-20 and 2026-01-15 ("Improvement: Fix audit findings", author address in the `bosch.com` domain, local part withheld as contact data), 2026-06-16 ("add versioning of requirements (#708)", Alexander Lanin). **This is TSF's strongest adoption fact** — and note it is adoption of the *vocabulary*, not of `trudag`.
2. **A named consultancy ran a real pilot against a real S-CORE dependency:** d-fine, nlohmann/json for the S-CORE Baselibs FT, case study 2026-02-24, SDV Community Days Bonn talk (eclipsesdv.org blog 2026-02-11).
3. **Codethink uses TSF on its own products** — CTRL OS safety engineering (STPA/TSF article 2026-01-23, Theodore Tucker & Paul Albertella), plus a LinkedIn claim (vendor material) that TSF "is being used in multiple projects … the safety monitor application at Codethink".
4. **Small third-party tooling exists:** `AnotherDaniel/tsflink` (2026-06-24, "Collect tsffer-generated evidence snippets, link evidence into TSF graph, run TSF scoring and report publication"), `score-json/trudag-demo` (2025-07-21, a `trustable/` graph for the score-json library), `brennhill/delivery-assurance-tool` (2026-12-07, "Gate delivery decisions on scoped Eclipse TSF evidence"). Individual-scale, but they show the graph format is machine-usable by outsiders.

**Absent:** no OEM named as a user, no production programme, no supplier product embedding TSF, no assessor endorsement, no downloads (registrar tracks none, and the tool is not on PyPI). GitLab metrics: **2 stars, 14 forks** (2026-12-26). **`adoption_grade: announced`** — genuinely in use inside the Eclipse SDV ecosystem's *process* layer, with zero evidence of a vehicle programme.

## 9. Lock-in mechanics

- **Low by construction.** EPL-2.0 + CC-BY-4.0, plain-text YAML/markdown in your own repository, no cloud service, no binary format, no runtime linkage. If the project died tomorrow you would keep readable evidence files.
- **The chains that do exist:** (a) the **TSF graph schema** is proprietary to this project, so your evidence is only renderable/scoreable by `trudag` (and the schema has churned twice in nine months, §2); (b) **methodological lock-in is the real one** — RAFIA/STPA/calibrated SME scoring is Codethink know-how, so effective adoption usually means buying Codethink (or d-fine) services; (c) **validator coupling** — evidence types that fetch live URLs (e.g. `https_response_time` against a GitHub workflow file) make your evidence dependent on external services and non-reproducible in air-gapped builds.
- **No certification lock-in** — precisely because no assessor has tied itself to TSF output, adopting it does not foreclose other evidence routes.

## 10. Integration risk and known failure modes

1. **Bus factor 4, single employer.** Millward 251 / Warren 161 / Lakshya 133 / Albertella 123 commits, all `@codethink.co.uk`; the registrar's 11 committers are the same company. Activity has been silent since **2026-10-09**.
2. **Schema churn without a stability promise.** 0.1.0 → 0.5.0 in seven months, two tag-scheme changes, `TEST_*` tags in the public namespace, and rc-tagged releases. Any graph you author today is a migration candidate.
3. **No published package.** `trudag` is absent from PyPI; you build from git with poetry/Docker/flox. That is a supply-chain and SBOM problem for a regulated programme (an untagged source build becomes part of your *safety* toolchain).
4. **Subjective scoring is gameable and unvalidated.** Two SMEs per statement, author sets the initial score, `normative: false` items are excluded from the score, and the aggregate is an unweighted mean. A team under delivery pressure can produce a high Trustable Score with weak evidence; conversely a rigorous project can score badly because of missing AoU links. No inter-rater-reliability mechanism is specified beyond "calibration is needed".
5. **Assessor non-recognition.** Nothing shows an accredited body accepting TSF output; the "certified easily" phrasing in the d-fine deck risks creating false expectations in a programme plan. Budget ISO 26262-8 Clause 13 / SEooC work regardless.
6. **Evidence fragility.** Hash-based linking means an upstream reformat (or a moved GitHub workflow line anchor like `ubuntu.yml#L9`) invalidates statements en masse — good for integrity, painful for maintenance on a fast-moving dependency.
7. **Licence-scan exception in the audited repo** (§7) — a CC-BY-SA island with the copyright check disabled inside S-CORE's process description is exactly the kind of finding an external audit flags.
8. **Scope creep risk in the other direction:** TSF's own docs claim no standard alignment, so a supplier may deliver "TSF evidence" that maps to neither ISO 26262 nor IEC 61508 unless the mapping (currently an "early preview") is finished and accepted.
9. **Not a substitute for a safety manual.** TSF produces a graph and a score; it does not produce an ISO 26262-conformant safety manual, assumptions-of-use document, or dependent-failure analysis by itself.

## 11. Alternatives and the actual trade

| Alternative | What you get | What you give up | Note |
|---|---|---|---|
| **Eclipse TSF + `trudag`** | Free, versioned, CI-invalidated evidence graph; tenet/assertion vocabulary already used in S-CORE process docs | Assessor recognition, stability, second-source support | Cheapest way to stop doing safety traceability in spreadsheets |
| **Commercial ALM/traceability (Jama, Codebeamer, PTC, IBM DOORS)** | Assessor familiarity, workflows, audit trails | Licence cost, docs-in-a-silo, no CI invalidation | The incumbent pattern ISO 26262 assessors expect to see |
| **ELISA / OSEP (Open Source Experience Safety Process)** | Safety process guidance specifically for OSS components, AGL/ELISA community backing | Less tooling, similar recognition gap | Same problem space; compare before committing |
| **Assessor-run OSS qualification (exida, TÜV, DEKRA services)** | Actual certificates/assessment reports, contractual accountability | High cost, slow, per-component | The only route that currently produces recognised evidence; cf. exida's S-CORE audit (D13) |
| **S-CORE's own process description + safety manual** | Platform-level ASIL-B argument already audited | Does not qualify third-party libraries you add | TSF and S-CORE are complementary, not competing (D13) |
| **SBOM / VEX / provenance (SPDX, SLSA, in-toto)** | Machine-checkable supply-chain facts, standards-backed | Says nothing about behaviour or safety claims | Different axis; TSF's TT-Provenance overlaps conceptually |
| **Do nothing (Word/Excel safety case)** | Zero integration cost | Stale evidence, no CI linkage, painful audits | The status quo TSF is explicitly attacking |

**The actual trade:** TSF costs almost nothing to try (git + Python + a weekend of authoring) and gives you evidence that *fails loudly* when the code changes — a genuine engineering improvement. What it does not give you, and cannot today, is third-party recognition. Adopt it as an internal evidence discipline; do not present a Trustable Score to a customer or assessor as a certification substitute.

## 12. Open questions / census conflicts

**Corrections to SW-L12-031 (all evidence-backed):**

1. **Name:** "Eclipse Technical Safety Framework" → **Eclipse Trustable Software Framework**.
2. **"exida-initiated" → Codethink-initiated.** Predecessor repo `gitlab.com/CodethinkLabs/trustable/trustable` (created 2025-01-28, archived with redirect); every top committer email is `@codethink.co.uk`; `exida` occurs 0 times in the documentation.
3. **"Independent assessment work by exida at ASIL D level … for TSF kernel elements" → unsupported; remove.** No kernel elements exist, no ASIL claim exists, and TSF states it is "agnostic to … (e.g., SIL, ASIL, DAL, Class, EAL)". Probable source of the confusion is Codethink's own **ISO 26262 ASIL D tool certification** announcement.
4. **"Portability: C, targeting embedded Linux and RTOS-class platforms" → false.** Repository is 98.23 % Python; no C, no embedded code.
5. **"Aimed at ISO 26262 and ISO 21448 evidence generation" → not in the project's own material** (0 occurrences of `ISO`, `26262`, `SOTIF`, `21448`). The published mapping is **IEC 61508 (early preview, 2026-05-29)**; the ISO 26262 framing is d-fine's.
6. **`kind: "tool"` → refine:** specification/methodology + a Python CLI (`trudag`); no runtime library, no service.
7. **`repo: null` →** `https://gitlab.eclipse.org/eclipse/tsf/tsf` (project id 12202), docs at `https://pages.eclipse.dev/eclipse/tsf/tsf/`.
8. **Add the adoption fact pass 1 missed:** TSF tenets/assertions are imported into `eclipse-score/process_description` (`process/trustable/…`, CC-BY-SA-4.0, with the copyright check disabled for that path) and the nlohmann/json pilot by d-fine for the S-CORE Baselibs FT (2026-02-24).
9. **Add release dates and the cadence break:** v0.1.0 2026-02-25 … **v0.5.0 2026-09-23**; last repo activity **2026-10-09**.
10. **Register note:** `technology.tsf` was **absent from pass 1's 600-record registrar snapshot** (the L12 record SW-L12-067, snapshot 2026-12-26) yet exists in the per-project API — the census's own completeness claim needs that caveat.

**Open questions (not determinable from public material):**

- What are the criteria for TSF 1.0, and is there a roadmap? The docs have a Roadmap page but no dated 1.0 plan; nothing explains the post-2026-10-09 pause.
- Who funds the Eclipse incubation, and is Codethink contractually bound to maintain `trudag`?
- Has any accredited assessor informally commented on accepting TSF evidence? No public statement found.
- Does the S-CORE **Verified** programme (D13) intend to require TSF graphs from participants? Not stated in the material reviewed.
- Is the **IEC 61508 mapping** ever going to be published inside the Eclipse project rather than on Codethink's blog?
- What is the status of the "Rust tooling" section, and of `frontends/` (the dashboard)?
- Are there non-Codethink, non-d-fine users? Only individual-scale third-party repos found.

## Sources

1. Eclipse project registrar — `technology.tsf`: name "Eclipse Trustable Software Framework", state Incubating, `latest_release_name` v0.5.0, licences EPL-2.0 / CC-BY-4.0 / GPL-2.0_CP, 11 committers, leads kasparmatas/johnellis/reiterative/devcurmudgeon, empty contributors, SDV WG, verbatim summary/description — `https://projects.eclipse.org/api/projects/technology.tsf`, retrieved 2026-12-26.
2. Eclipse project registrar releases — v0.1.0 2026-02-25, v0.2.0 2026-03-26, v0.3.0 2026-05-26, v0.4.0 2026-06-30, v0.4.1 2026-08-28, v0.5.0 2026-09-23, all `downloads.tracked=false`, 0 associated files — `https://projects.eclipse.org/api/projects/technology.tsf/releases`, retrieved 2026-12-26.
3. GitLab Eclipse API, project `eclipse/tsf/tsf` (id 12202) — created 2026-01-30, last activity 2026-10-09, stars 2, forks 14, languages {Python 98.23, Shell 0.74, HTML 0.72, Dockerfile 0.31}, tags (0.5.0 … 0.1.0-rc1, `TEST_*`, `v2025.12.18`, `v2026.01.28`), commits, contributor list with `@codethink.co.uk` emails, repository tree — `https://gitlab.eclipse.org/api/v4/…`, retrieved 2026-12-26.
4. TSF documentation site, full single-page corpus — tenets/assertions model, scoring, RAFIA extension, STPA, `trudag` API reference, Compliance/Releases/Release Process/Roadmap pages, the "agnostic to SIL, ASIL, DAL, Class, EAL" and "does not require SILs" quotations, RAFIA paper list, term counts (ISO 0, 26262 0, exida 0, ASIL 7) — `https://pages.eclipse.dev/eclipse/tsf/tsf/print_page.html` (1,381,377 bytes), retrieved 2026-12-26.
5. d-fine, "Application of the Trustable Software Framework — Case Study NLohmann/Json in Eclipse S-CORE", **24.02.2026**, Dr Thorsten Sickenberger / Felix Mölders — TSF-as-quantitative-risk-assessment slide, Trustable Graph (6 tenets, assertions, AoU), statement YAML example with SME scores, "for certification according to ISO 26262" and "enables existing and open-source projects to be certified easily and transparently", nlohmann/json "not safety certified", Baselibs FT as requester, "we usually use two reviewers/SMES", trudag capabilities and compliance table — `https://eclipsesdv.org/wp-content/uploads/2025/12/2026-02-24_Case_Study_TSF.pdf`, retrieved 2026-12-26. **Consultancy material; labelled as such.**
6. Eclipse SDV blog, "Applying Eclipse TSF to Eclipse S-CORE", **2026-02-11** — Felix Mölders interview: TSF "developed by [Codethink] and open sourced under the Eclipse Foundation", pilot motivation, trudag/RAFIA/STPA description, "Codethink's support facilitated adoption" — `https://eclipsesdv.org/blogs/applying-eclipse-tsf-to-eclipse-s-core/`, retrieved 2026-12-26.
7. Codethink updates page — "Understanding Codethink's **IEC 61508** Mapping for the Eclipse Trustable Software Framework", **Fri 29 May 2026**, Paul Albertella and Kaspar Matas; "Building on STPA: How TSF and RAFIA can uncover misbehaviours in complex software integration", **Fri 23 January 2026**, Theodore Tucker / Paul Albertella; "Porting an Automotive Operating System to RISC-V" (CTRL OS), **Tue 02 June 2026**; older-post titles "Codethink achieves ISO 26262 ASIL D Tool Certification", "Towards Trustable Software White Paper", "A new approach to software safety" — `https://www.codethink.co.uk/updates.html`, retrieved 2026-12-26. **Vendor material; labelled as such.**
8. Predecessor repository — `https://gitlab.com/CodethinkLabs/trustable/trustable`, created 2025-01-28, description "[ARCHIVED] - new repository in https://gitlab.eclipse.org/eclipse/tsf/tsf …", last commit 2026-02-23 (Kaspar Matas), 9 stars — GitLab.com API, retrieved 2026-12-26.
9. `eclipse-score/process_description` — `process/trustable/index.rst` ("based on work by Codethink available at https://gitlab.com/CodethinkLabs/trustable/trustable", "The copyright check ignores all files in trustable and its subdirectories", sphinx-needs `tsf::` items), plus commit history on that path (2025-06-13 Philipp Ahmann; 2025-11-20, 2026-01-15 an author address in the `bosch.com` domain with the local part withheld; 2026-06-16 Alexander Lanin) and GitHub code search `trustable org:eclipse-score` (total_count 10) — retrieved 2026-12-26.
10. Third-party TSF tooling — `AnotherDaniel/tsflink` (2026-06-24), `score-json/trudag-demo` (2025-07-21, contains a `trustable/` graph), `brennhill/delivery-assurance-tool` (2026-12-07) — GitHub API, retrieved 2026-12-26.
11. PyPI — `https://pypi.org/pypi/trudag/json` returns **404** (no published package), retrieved 2026-12-26.
12. Pass 1 record — the L12 record SW-L12-031 (`registers/corrections.json`); the SW-L12-067 registrar-snapshot claim is carried in `registers/software.csv` — read 2026-12-26.

## Machine-readable summary
```yaml
id: D16
record: SW-L12-031
artifact: Eclipse Trustable Software Framework (technology.tsf) - methodology + trudag Python CLI
owner: Eclipse SDV Working Group; authored and maintained by Codethink Ltd. (UK)
buildable: conditional
evidence_grade: A
cert_refs_found: [none public - no assessor reference for TSF; Codethink's own ISO 26262 ASIL D tool certification is unrelated to TSF artifacts]
licence_model: EPL-2.0 code + CC-BY-4.0 specification text; free, no TCK, no paid tier; commercial support sold by Codethink
adoption_grade: announced
lock_in: low
open_questions:
  - criteria and date for TSF 1.0, and cause of the post-2026-10-09 activity gap
  - whether any accredited assessor would accept a TSF graph as ISO 26262 evidence
  - funding and maintenance commitment behind the Eclipse incubation
  - whether the IEC 61508 mapping will be published inside the Eclipse project
  - whether S-CORE Verified requires TSF graphs from participants
  - status of the Rust tooling and dashboard frontends
```
