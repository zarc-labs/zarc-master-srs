# AUTOSAR CAPI (Common Adaptive Platform Implementation) — rights, licence and access reality check — AUTOSAR e.V.

**Layer** L12 / L05 · **Census records** SW-L12-065 (primary), merged: SW-L05-002, SW-L05-032 (iSOFT/CAVO contribution), SW-L11-043 (conflicting licence characterisation); entity L12-001, L05-007 · **As of** 2026-12-26 · **Confidence** high on the rights artefacts (primary licence, NOTICE, partnership matrix, AP[Light] annex all read directly); medium on adoption (press-sourced only)

## 1. What it actually is

CAPI is the first code artefact AUTOSAR e.V. has ever published under its own name: a source-code
baseline for the AUTOSAR **Adaptive Platform** plus its ARXML code generator and an SDK packaging
tool. It is not a rewrite by AUTOSAR staff and not a multi-company donation. The repository's own
`NOTICE` file states the authorship in one line: *"The initial baseline of CAPI was developed by
iSOFT Infrastructure Software Co., Ltd. Copyright (c) 2024-2026 by iSOFT Infrastructure Software
Co., Ltd."* (github.com/AUTOSAR/capi `NOTICE`, read at `main` tip `112916a4`, 2026-12-26). The
v1.0.0 GitHub release note repeats it: *"This first release is contributed by iSOFT Infrastructure
Software Co., Ltd."* (`releases/tag/v1.0.0`, 2026-08-20).

So the accurate one-line description is: **AUTOSAR is the publisher and licensor; iSOFT (普华基础软件,
Shanghai) is the author and copyright holder.** AUTOSAR's own README calls the project
"community-source", a term it chooses deliberately — the same README says the material is provided
"for the purpose of INFORMATION ONLY".

Contents of the tree at `main` tip (4,229 files, verified locally from the `codeload` tarball,
2026-12-26): 15 Adaptive functional-cluster directories (`com core crypto diag exec fw iam idsm log
nm per phm sm tsync ucm`) plus `isoft/` (`nai`/`naicpp` OS abstraction, `npc` zero-copy IPC,
`nsomeip` SOME/IP stack, `ipc`, `sdk-utils`, `manifestreader`), `core/` (vendored `phsl`),
`demo/` (docker-compose), `samples/helloworld-cm`, `docs/` (architecture, coding standards,
`building_and_running_CAPI.rst`, one ADR, tutorials, release notes), `LICENSE`, `NOTICE`,
`LICENSES/` (8 third-party licence texts), `CONTRIBUTING.rst`, `SECURITY.md`, `.devcontainer/`.

Census SW-L12-065 classifies it `kind: framework / layer: middleware`. That undersells it: CAPI is a
platform baseline **plus a build system plus a generator**, which is precisely why the rights
question in §7 matters more than the API question.

## 2. Version and release reality

| Fact | Value | Source (dated) |
|---|---|---|
| GitHub releases | **one**: `v1.0.0` "CAPI 1.0", published 2026-08-20T07:09:19Z | `github.com/AUTOSAR/capi/releases.atom`, read 2026-12-26 |
| GitHub tags | **one** (`v1.0.0`) | `releases.atom` / `tags.atom`, 2026-12-26 |
| Commits on `main` | **one**: "Initial CAPI release 1.0.0", 2026-08-19T13:33:44Z, author `capi@autosar.org` (no personal name) | `commits/main.atom`, 2026-12-26 |
| Repo counters | 89 stars, 14 watchers, 33 forks | repo page, 2026-12-26 |
| Spec baseline | "mostly follows ... **R20-11** and has forward-looking compatibility with **some R23-11** interfaces" | `docs/release_notes/1.0_release_notes.md`; AUTOSAR `/capi` page |
| Current Adaptive release | **R26-11** (pass 1 established) | autosar.org release news |
| Release cadence claim | "quarterly releases" | `README.rst`; `/capi` page ("code-first advantages and quarterly releases") |
| Actual cadence achieved | 0 further releases in the ~18 weeks after 2026-08-20 | GitHub atom feeds, 2026-12-26 |

The baseline therefore shipped **six Adaptive releases behind** the current specification (R20-11 →
R26-11), and the "quarterly" claim had produced no second release as of this dossier. The internal
build token is a YYMM stamp: `${SDK_UTILS} build -o ... -v "2608" "apall#${CAPI_SRC_DIR}"` produces
`SDK-1.0.0.2608-x86_64-ubuntu20.04-native-Debug.run` (`docs/building_and_running_CAPI.rst`) — i.e.
the artefact self-identifies as an August-2026, x86_64/Ubuntu-20.04 build.

AUTOSAR also states the maintenance policy explicitly in the README: *"The maintenance of previous
releases is not part of the CAPI project but one of the various business opportunities facilitated
by CAPI."* Read plainly: long-term support is deliberately left to the commercial ecosystem, not
provided by the project.

## 3. Interfaces a developer touches

* **`ara::` C++ namespaces** for the 15 clusters (`ara::com`, `ara::exec`, `ara::ucm`, `ara::phm`,
  `ara::diag`, `ara::log`, `ara::per`, `ara::tsync`, `ara::iam`, `ara::idsm`, `ara::sm`,
  `ara::crypto`, `ara::fw`, `ara::nm`, `ara::core`) — these are the standard Adaptive APIs, so
  interface knowledge transfers to any other AP implementation.
* **`ara-gen` / `aragen`** — the ARXML code generator, shipped *as source* (a selling point in every
  AUTOSAR artefact: "Code generators provided as source code"), packaged with PyInstaller.
* **`ara-sysroot` SDK** — `build.sh -i <app>`, `config.sh -m Machine1 -s $ARA_SYSROOT -a <app> -p <ip>`,
  `run.sh -R | -c HelloWorldGroup.Driving | -s`, delivered as a self-extracting `.run`.
* **`sdk-utils.py`** — the meta-build tool; per `docs/building_and_running_CAPI.rst` it *"will
  automatically download, compile, and install all dependencies of CAPI"*.
* **Build toggles** — `ARA_ENABLE_*` (counts of references in-tree: `TESTS` 120, `FSH` 20,
  `NM_USING_COM` 18, `IAM` 15, `EXEC` 13, `COM_SECOC` 13, `SM_ECU_STATE` 11, `LOG` 10,
  `COM_NSOMEIP` 10, `COM_NPC` 10, `COM_FASTDDS` 8, `COM_ICC` 8, `COM_RAW` 7, `COM_E` 9 …). Several
  clusters are option-gated, so "implements all 15 clusters" describes the tree, not one default build.
* **Environment** — documented requirements are Ubuntu 20.04, Python 3.8, `build-essential/cmake/
  python3-pip` plus eight pinned Python packages; the fast path is VS Code Dev Containers + Docker
  Compose with a second `capi_demo` container as the network counterpart; DLT viewer
  (COVESA dlt-viewer 2.30.0) for log inspection.

## 4. Standards and conformance

* **Claimed:** conformance to Adaptive Platform R20-11 with partial R23-11 interface coverage; the
  `/capi` page advertises "Guarantee Standard Compliance & Interoperability" and "native AUTOSAR
  compliance".
* **Evidence:** none published. There is no conformance test report, no P4110/P4120 result, no
  certification/attestation artefact in the repository (`docs/` contains only architecture, coding
  standards, one ADR, tutorials and release notes), and AUTOSAR runs no public conformance programme
  for Adaptive implementations — consistent with pass 1's finding of **zero published conformance
  certificates across the seven named Adaptive implementations**.
* **Structural problem:** CAPI is simultaneously the claimed reference implementation and the
  object of conformance. AUTOSAR cannot certify its own baseline, and the ADR that governs feature
  admission only says *"SC decided that CAPI releases shall not contain features that are not yet
  part of a release of the AUTOSAR standard"* (`docs/adr/adr1_feature_toggles.rst`) — a process rule,
  not a test result.
* **Conformance-relevant detail:** CAPI's `ara::com` is not SOME/IP-only. The `NOTICE` documents
  **Fast-DDS 3.4.0** as an `ara::com` binding option (`ARA_ENABLE_COM_FASTDDS`, patched only to lower
  `cmake_minimum_required`), alongside `nsomeip` and `npc` (zero-copy). Cross-reference D10/D19.

## 5. Certification and safety posture

* **cert_refs_found: none.** No ISO 26262, ISO/SAE 21434, ASPICE or AUTOSAR Safety-Guideline artefact
  is published with CAPI. No safety manual, no assumptions-of-use (DoU/SoU) document, no ASIL
  declaration, no ASIL decomposition note anywhere in the tree.
* The README is unambiguous: *"While CAPI is a solid foundation, **actual certification for the use in
  automotive systems and integration with the environment is left to AUTOSAR partners**."*
* The marketing pages say *"designed for functional safety (ISO 26262) and cybersecurity
  (ISO/SAE 21434) from the ground up"* and *"certification-ready"* (autosar.org `/capi`, retrieved
  2026-12-26). **Label: press/marketing claim, single-source, no certificate reference.**
* Verdict for the study: **certification-ready ≠ certified**, and the phrase "certification-ready"
  appears only in prose, never next to a report number. Any procurement document that treats CAPI as
  a safety-qualified base is wrong on AUTOSAR's own text.

## 6. Hardware and OS reach

* **Documented and tested:** Linux x86_64, Ubuntu 20.04, native toolchain only (the SDK artefact name
  encodes `x86_64-ubuntu20.04-native-Debug`).
* **Portability hooks that exist but are not exercised publicly:** `isoft/nai/CMakeLists.txt` and the
  `nsomeip`/`npc`/`ipc`/`com` build files branch on `${CMAKE_SYSTEM_NAME} MATCHES "QNX"` (18 files
  mention QNX), and `sdk-utils` ships toolchain templates for cross-building. There are **no QNX or
  real-time-target build instructions in the docs**, and no AUTOSAR OS / Classic BSW content at all
  (zero hits for "AUTOSAR OS" in the tree).
* **Crypto backends are external:** `FindLibreSSL.cmake`, `FindWolfSSL.cmake`, `FindPCRE.cmake` search
  for libraries you must supply; separately, OpenSSL 3.5.1-derived code is vendored under
  `crypto/src/lib_isoft/` (see §10).
* No hypervisor, no heterogeneous-compute (GPU/NPU) layer, no board support content. CAPI is a
  POSIX-host stack, not a portable BSP.

## 7. Licensing and commercial terms — the core finding

### 7.1 The instrument stack (read, not summarised from press)

1. **`LICENSE` at repository root** — not an open-source licence. It is the AUTOSAR *Disclaimer*,
   verbatim (987 bytes):
   > "This work (specification and/or software implementation) and the material contained in it, as
   > released by AUTOSAR, is for the purpose of information only. AUTOSAR and the companies that have
   > contributed to it shall not be liable for any use of the work.
   > The material contained in this work is protected by copyright and other types of intellectual
   > property rights. **The commercial exploitation of the material contained in this work requires a
   > license to such intellectual property rights.**
   > This work may be utilized or reproduced without any modification, in any form or by any means,
   > for informational purposes only. **For any other purpose, no part of the work may be utilized or
   > reproduced, in any form or by any means, without permission in writing from the publisher.**
   > The work has been developed for automotive applications only. … The word AUTOSAR and the AUTOSAR
   > logo are registered trademarks."
   GitHub's licence field for the repository is `NOASSERTION` (census SW-L05-002, confirmed here:
   `LICENSES/` holds only third-party texts — Apache-2.0, curl, MIT/FindPCRE, Melon, W3C, RapidJSON,
   tinyxml2, zlib, Info-ZIP).
2. **AUTOSAR "Disclaimer Term of Use"** — `autosar.org/fileadmin/user_upload/Documents/AUTOSAR_Terms_Of_Use.pdf`
   (downloaded 2026-12-26) is the **same text, word for word**, as the one-page PDF attached to every
   AUTOSAR deliverable. The code licence is the specification licence.
3. **`README.rst` §"Terms of Use / License"** — "CAPI is an AUTOSAR project and therefore falls under
   certain conditions for its use … If you are interested in commercial exploitation of released
   AUTOSAR Work, please apply for an AUTOSAR partnership."
4. **The AUTOSAR partner agreement + partnership-class matrix** — `autosar.org/about/partners`
   (retrieved 2026-12-26). This is the actual commercial instrument; its text is **not public**
   (issued only in the "individual information package" after applying).
5. **`AUTOSAR_Agreement_AP_Light_V16.1.1_CrossReference_V1.1.1.pdf`** — the annex that defines what the
   free tier actually buys (see 7.4).

### 7.2 Who holds the copyright

**iSOFT, not AUTOSAR.** `NOTICE` §1 assigns the baseline to iSOFT with a 2024-2026 copyright. Two
further observations from the tree: `NOTICE` §2 "Community Contribution Notice" is **empty** — no
second contributor has been recorded as of `main` tip — and there are **no per-file copyright lines**
(only 1 file in the whole tree carries an iSOFT copyright string, and it is `NOTICE` itself). SPDX
identifiers appear in exactly **3 files**, all of them vendored third-party code (`isoft/ipc/src/queue.h`,
`isoft/ipc/src/tree.h`, `isoft/nai/misc/cmake/FindWolfSSL.cmake`). **4,082 of 4,229 files** carry the
information-only disclaimer header (27 file-type header templates in `docs/file_headers/`). There is
no REUSE compliance, no DCO, and **no CLA/DCO file anywhere in the repository** — meaning the
instrument by which a contributor's code would become AUTOSAR-licensable is not visible publicly.

### 7.3 What a non-member can obtain

* Clone, browse, and read the code, and reproduce it **unmodified for informational purposes only**.
* Nothing else. The licence's own words bar compiling it into a product, modifying it, or
  redistributing a derivative "without permission in writing from the publisher". The `capi-release`
  page restates this above the download button: *"All files – regardless of the type – are made
  available for download on this website as released by AUTOSAR for the purpose of INFORMATION ONLY …
  If you are interested in commercial exploitation of released AUTOSAR Work, please apply for a
  AUTOSAR partnership."*
* **There is no evaluator/evaluation tier.** The eight published classes are Core, Premium Partner
  Plus, Premium, Development, Associate, Associate [Light], Attendee, Subscriber
  (`autosar.org/about/partners`, 2026-12-26). The nearest equivalents are Attendee (free, "focus on
  universities and non-profit organisations", WG cooperation but **no** exploitation licence) and
  Subscriber (€3,000, individual attendance only, **neither** licence).
* The internal tension is worth naming: the README instructs readers to `git clone` the repository and
  run a multi-hour build to "try out CAPI", while the licence attached to the same repository permits
  use "for informational purposes only". AUTOSAR has not published a evaluation-exception clause that
  would reconcile the two.

### 7.4 What membership actually buys (rights matrix, retrieved 2026-12-26)

From `autosar.org/about/partners` (check-mark cells parsed from the page's `check_done.svg` icons):

| Class | Royalty-Free Exploitation License | Cooperation in Working Groups | WG leadership | Project-Leader collaboration | Annual admin fee | Annual contribution |
|---|---|---|---|---|---|---|
| Premium Partner Plus | ✔ | ✔ | ✔ | ✔ | €90,000 | 5 FTE + 1 FTE (Project Leader) |
| Premium Partner | ✔ | ✔ | ✔ | — | €31,000 ** | 1,5 FTE ** |
| Development Partner (< 100 in automotive business area) | ✔ | ✔ | — | — | €10,000 ** | 0,5 FTE ** |
| Associate Partner | ✔ | — | — | — | €21,000 | none |
| Associate Partner [Light] | ✔ *limited to a selected share* | — | — | — | **Free** | none |
| Attendee | — | ✔ | — | — | Free | individual agreement |
| Subscriber | — | — | — | — | €3,000 | none |

"** Instead of contributing the required FTEs, Premium Partners and Development Partners can also pay
a compensation fee."

Source-code access is stated separately in the release announcement: *"Companies can now evaluate,
use, extend and contribute to the implementation … **CAPI source code is also accessible for all
AUTOSAR partners**"* (`autosar.org/news-events/detail/capi-release-10-is-here`, 20.08.2026). Note the
asymmetry this creates with the matrix: Attendees get source access and WG cooperation but no
exploitation licence; Associates get an exploitation licence but no right to contribute.

**Contribution gate** (this is the answer to "under what instrument may one contribute"):
`CONTRIBUTING.rst` — *"contributing to CAPI requires a partnership with AUTOSAR of a type that
includes 'Cooperation in Working Groups'"*; the `capi-release` page names them: *"Development Partner,
Premium Partner, Premium Partner Plus, Attendee"* — exactly the four rows ticked in the WG column.

**The AP[Light] trap, resolved from the annex.** The free Associate Partner [Light] tier is described
on the site as "Use AUTOSAR standards, limited to a selected share*", and the binding definition of
that share is the Cross Reference PDF (v1.1.1 of 25-Feb-2025, effective 2025-01-01, owner "Legal
Support", responsibility "Steering Committee"). Its Table 1 lists **exactly ten documents**, all
specifications, for the single use case "Bus-System Compatible and Interoperable Products":
`PRS_SOMEIPProtocol` (696), `PRS_LogAndTraceProtocol` (787), `PRS_SOMEIPServiceDiscoveryProtocol`
(802), `PRS_E2EProtocol` (849), `PRS_TimeSyncProtocol` (897), `PRS_NetworkManagementProtocol` (928),
`PRS_SecOcProtocol` (969), `PRS_IntrusionDetectionSystem` (981), `FO_PRS_V2XRemoteAccessLayer` (1033),
`FO_TR_SecurityEventsSpecification` (1122). **CAPI code appears nowhere in it**, and neither does any
Adaptive Platform SWS document. The free tier buys protocol-implementation rights — and is, in fact,
a *SOME/IP* rights instrument (directly relevant to D10), not a CAPI rights instrument. Extensions to
that list are made by Core-Partner decision, "in written form or text form (e.g. e-mail)".

### 7.5 Does "a standards body shipping executable software" survive contact with the licence?

**Partly — and the surviving half is the uncomfortable one.**

* Survives: AUTOSAR now publishes executable code as a governed deliverable, with an ADR process, a
  steering-committee release rule, a security contact (`capisecurity@autosar.org`), coding standards
  and a reproducible SDK pipeline. That is a genuine change of deliverable, and it happened in one
  year from kick-off to release (AUTOSAR's own claim, 20.08.2026).
* Does not survive: the **rights model did not change at all**. The code ships under the same
  information-only disclaimer as a specification PDF, with the same "commercial exploitation requires
  a license" gate, the same annual-fee partnership instrument, and the copyright retained by the
  contributing company. AUTOSAR did not adopt an OSI licence, a CLA, a DCO, or a public contribution
  instrument; it published a vendor's code inside its existing membership business.
* Sharpened study phrasing, building on pass 1: *AUTOSAR closed the spec-to-code gap and left the
  code-to-product gap licensed — and the code is licensed to a Chinese vendor's copyright, distributed
  on a membership ticket.* The practical consequence is the inversion that matters in diligence:
  with real open source, an abandoned project can be forked; **CAPI cannot be lawfully forked or
  self-maintained without AUTOSAR partnership**, while AUTOSAR has explicitly disclaimed maintaining
  old releases.

## 8. Adoption evidence

* **No named CAPI production adopter exists as of 2026-12-26.** Nothing in the AUTOSAR release
  announcement, the `/capi` pages, the GitHub release, or the iSOFT/AUTOSAR June-2026 contribution
  notice identifies a programme using CAPI. **Label: absence of evidence across all primary artefacts.**
* The strongest stated signal is demand-side and press-only: *"Even before the official release,
  multiple OEMs, suppliers and technology companies requested access and expressed their intention to
  contribute to future releases"* (20.08.2026). No companies named.
* **Do not conflate** the Adaptive Platform production list AUTOSAR published the same day — *Audi,
  BAIC, BMW, Changan, Dongfeng, Geely, Honda, Mercedes-Benz, Nissan, SAIC, Volkswagen, Volvo, XPENG,
  Xiaomi* — with CAPI adoption. That is vendor-supplied AP deployment (and it is the useful cross-check
  for D11's Chinese-OEM question); CAPI is a new code baseline those programmes do not use.
* Observable traction: 89 stars / 33 forks / 14 watchers / 1 commit / 1 release / 0 recorded community
  contributors (`NOTICE` §2 empty).
* Ecosystem channel: AUTOSAR and iSOFT announced the contribution at the 17th AUTOSAR Open Conference,
  Shanghai, 10–11.06.2026, with a live ECU demonstration; iSOFT published the industry white paper
  *"Reengineering Automotive Software Infrastructure — AUTOSAR, CAPI, AI and the Industrial
  Transformation of the next decade"*, publicised by AUTOSAR on 18.11.2026; CAPI Release Event 1.0
  recordings are posted. China Hub Q3/Q4 2026 newsletters are CAPI-centred.
* `adoption_grade: announced` (evaluation interest + a shipped baseline; no in-production evidence).

## 9. Lock-in mechanics

* **Contractual gate, not technical gate.** The switching cost is the partner agreement, the annual
  administration fee (€10k–€90k, plus FTE or compensation fee) and the absence of any written
  permission for non-partners. Cancel membership and the right to commercially exploit the code you
  integrated is, on the licence text, gone.
* **No fork-right.** Combined with "maintenance of previous releases is not part of the CAPI project",
  the usual open-source hedge against abandonment is legally unavailable. This is the single most
  important lock-in mechanic and it is invisible in the "community-source" framing.
* **API lock-in is comparatively low.** `ara::` interfaces and ARXML models are the AUTOSAR standard,
  so code written against CAPI's public API is portable to Vector MICROSAR Adaptive, ETAS RTA,
  EB corbos, HiRain INTEWORK-EAS (D08), NeuSAR aCore (D11) or iSOFT's own commercial AUTOSEED/CAVO
  line. The lock-in is to *AUTOSAR membership*, not to a proprietary API.
* **Tooling lock-in is real but soft:** `ara-gen` + `sdk-utils` + `ara-sysroot` `.run` packaging is a
  bespoke pipeline with no published CI; adopting it means adopting iSOFT's build conventions.
* **Generator/model lock-in:** ARXML authoring workflows pull in the AUTOSAR methodology and, in
  practice, the Classic-toolchain oligopoly (D36) for model authoring.
* `lock_in: medium` — high at the rights layer, low at the interface layer.

## 10. Integration risk and known failure modes

* **Single-commit provenance.** One squashed commit by `capi@autosar.org` means no public defect
  history, no review trail, no CI signal, and no way to assess code-quality trend. Accountability for
  defects is disclaimed twice ("AUTOSAR and the companies that have contributed to it shall not be
  liable for any use of the work").
* **Silently renamed vendored code.** `NOTICE` §3.3 documents third-party code that was **modified and
  re-branded inside iSOFT's tree**: abseil-cpp 20220623.2 with the namespace renamed `absl` → `phsl`
  (and macros `ABSL_*` → `PBSL_*`) under `core/src/core-types/`; Melon's `mln_utils.h` renamed
  `MLN/mln` → `CPI/cpi` in `isoft/npc/include/npc/cpi/`; minizip ported C→C++ in `ucm/ucmlibs/`;
  FreeBSD `tree.h` extended; and **OpenSSL 3.5.1 source adapted into `crypto/src/lib_isoft/`** with
  "further functional and non-functional modifications throughout the affected source code". All are
  permissive-licensed so the acts are legal, but the consequence is operational: upstream security
  advisories, package managers and SBOM tooling will not track these copies, and CVE response becomes
  a manual diff exercise.
* **Unverifiable dependency fetch.** `sdk-utils` downloads dependencies at build time from GitHub tag
  tarballs (Fast-DDS 3.4.0, Fast-CDR 2.3.0, tinyxml2 9.0.0, RapidJSON 1.1.0, OpenSSL 3.5.1, zlib
  1.2.11, eigen3, libasio, libseccomp, googletest, concurrentqueue, foonathan-memory). The manifests
  in `isoft/sdk-utils/etc/package/*.json` carry an **`"md5sum": ""` field that is empty** (verified in
  `zlib.json`), i.e. no integrity verification, and the build also applies AUTOSAR-local patches
  (`fast-dds.patch`, `fast-cdr.patch`, `tinyxml2.patch`, `rapidjson.patch`).
* **Baseline staleness.** R20-11 code against an R26-11 world: R25-11's Classic-to-DDS exposure and
  the Vehicle Data Protocol (pass 1) are, by construction, absent from CAPI 1.0.
* **Build fragility.** Pinned to Ubuntu 20.04 (EOL standard support) and Python 3.8 in the documented
  path; `tar`-based SDK with symlink-dependent `sdk-utils/src/template/` content (extraction of the
  public tarball fails to create one symlink on Windows, observed 2026-12-26 — cosmetic but
  indicative of a Linux-only, untested-elsewhere pipeline).
* **No LTS, no support SLA, no published test strategy** — the release page lists "shaping the test
  strategy" as a future contribution opportunity.
* **Bus factor.** Authorship is one company; the public repository has one committer identity; the
  community-contributor register is empty.

## 11. Alternatives and the actual trade

| Alternative | Licence | What it buys | What it costs |
|---|---|---|---|
| **Eclipse S-CORE** (1.0, 2026-12-15) | **Apache-2.0**, 279 contributors / 63 committers | A genuinely forkable SDV base stack; no membership fee | Less Adaptive-Platform coverage; no stack certification either (pass 1) |
| **Commercial AP stacks** — Vector MICROSAR Adaptive, ETAS RTA-AMIX, EB corbos, HiRain INTEWORK-EAS (D08), NeuSAR aCore (D11), iSOFT AUTOSEED/CAVO | proprietary | LTS, safety case support, conformance argument, integration services | Per-programme licence fees; vendor lock-in at the tool layer |
| **COVESA / Eclipse comms layer** — vsomeip (D10), iceoryx, Zenoh (D17), uProtocol (D18) | permissive (BMW-authored vsomeip is MPL-2.0) | SOME/IP and IPC interop without AUTOSAR membership | Not a platform: no exec/ucm/phm/diag, no generator |
| **ROS 2 / Autoware, AGL, ZARC** | permissive | research/prototyping freedom | No automotive-grade AP semantics |

**The actual trade for CAPI:** you get a complete, generator-backed R20-11 Adaptive baseline you can
read, evaluate and (as a partner) ship, in exchange for an annual membership fee, no LTS commitment,
no safety case, no conformance evidence, and no right to fork if the project stalls. Its highest-value
use today is **not** as a product base but as a **benchmark and quote-check**: an OEM or Tier-1 can
build the reference implementation of the APIs its AP vendors sell, which changes procurement
leverage. That use is legitimate under the licence only for partners — which is itself the point.

## 12. Open questions / census conflicts

**Conflicts with census records (report only; no register edit made):**

1. **SW-L12-065 — "the announcement does not state an OSI-approved licence, which is a material
   unknown" / "Licence terms are not stated publicly".** Now determinable, and stronger than an
   unknown: the repository `LICENSE` and AUTOSAR's public `AUTOSAR_Terms_Of_Use.pdf` are the *same*
   information-only disclaimer. Recommend replacing "unknown" with a positive characterisation.
2. **SW-L12-065 — `standards: ["AUTOSAR Adaptive Platform R24-11 and later release lines", "AUTOSAR
   Classic (indirectly, through the platform abstraction)"]`.** Wrong on both counts. The baseline is
   **R20-11 with partial R23-11** interfaces (release notes, README, `/capi` page), and CAPI contains
   **no Classic content** (zero "AUTOSAR OS" references in 4,229 files).
3. **SW-L11-043 — "license: Community source under an open licence as published in the repository" /
   "distribution: Open source".** Directly contradicted by the licence text (§7.1) and by
   `NOASSERTION` in the GitHub licence field. This record is the study's main mischaracterisation
   risk; it should be corrected to "source-available, partner-gated, not OSI open source".
4. **SW-L05-002 — "repo pushed as of 2026-12".** The last commit is 2026-08-19T13:33:44Z and there is
   exactly one commit; nothing has been pushed since. Also: its cluster list, flagged in the census as
   LinkedIn-derived and "re-verify against the repo README", is now verified from the tree itself.
5. **SW-L05-032 — "CAPI 1.0 release announced 2026-10-28".** Outlier against three primary sources
   dated 20.08.2026 (GitHub release 2026-08-20T07:09:19Z; AUTOSAR news item "AUTOSAR Releases CAPI
   1.0" 20.08.2026; release notes). The pass 1 dating (June-2026 contribution announcement +
   2026-08-20 release) stands; do not restate 2026-10-28.
6. **Entity L12-001 — "non-profit consortium (AUTOSAR e.V.), Berlin" and "Ships specs and reference
   tooling, not production code".** Both need correction: every AUTOSAR page footer retrieved
   2026-12-26 gives the address as **Niederfeldstrasse 18, 85413 Hörgertshausen, Germany**; and as of
   2026-08-20 AUTOSAR ships production-oriented code (CAPI), which is the study's central governance
   change.
7. **SW-L05-032 — "CAPI licence terms are set by AUTOSAR, not iSOFT".** True for distribution terms,
   incomplete as a rights statement: **copyright is held by iSOFT** (`NOTICE` §1), so any future
   relicensing (e.g. to Apache-2.0) plausibly needs iSOFT's consent, not just a Steering Committee
   decision.

**Open questions not answerable from public material:**

* The **AUTOSAR partner agreement text is not public** — it is issued only after applying. Whether the
  "Royalty-Free Exploitation License" grant explicitly covers CAPI *code* (as opposed to specifications)
  for Associate Partners, whether it is perpetual or terminates with membership, and whether iSOFT's
  contribution carries a **patent grant** back to contributors, cannot be determined. A signed
  agreement (or an AUTOSAR legal statement) would be needed.
* **What instrument governs contributions** — no CLA, DCO or contributor-licence file exists in the
  repository, and `NOTICE` §2 is empty; the contribution/licensing mechanism is presumably inside the
  partner agreement.
* Whether any of the **33 GitHub forks** contains derivative work, and whether any Chinese Hub member
  has shipped a product from CAPI — GitHub API was rate-limited at the study cut-off (see Sources note).
* Whether CAPI will move to an OSI licence — AUTOSAR has made no public commitment either way.
* `iso.org` was unreachable for ISO 26262/21434 catalogue cross-checks (blocked for automated fetch);
  no CAPI-related ISO certificate reference was found through national-catalogue mirrors either.

## Sources

Retrieved 2026-12-26 unless noted.

Primary — repository artefacts
* github.com/AUTOSAR/capi — `LICENSE`, `NOTICE`, `README.rst`, `CONTRIBUTING.rst`, `SECURITY.md`,
  `docs/building_and_running_CAPI.rst`, `docs/release_notes/1.0_release_notes.md`,
  `docs/adr/adr1_feature_toggles.rst`, `docs/file_headers/*`, `isoft/sdk-utils/etc/package/*.json`,
  `LICENSES/` (whole tree fetched via `codeload.github.com/AUTOSAR/capi/tar.gz/refs/heads/main`,
  `main` tip `112916a45757acefad9388ebba1c811cecb9c970`; 4,229 files analysed locally)
* github.com/AUTOSAR/capi/releases/tag/v1.0.0 — release note text (2026-08-20)
* github.com/AUTOSAR/capi `releases.atom`, `tags.atom`, `commits/main.atom` — one release, one tag,
  one commit (2026-08-19T13:33:44Z)
* github.com/AUTOSAR/capi repository page — 89 stars, 14 watchers, 33 forks, 1 commit

Primary — AUTOSAR institutional artefacts
* autosar.org/about/partners — partnership-class rights matrix and fees (check-mark icons parsed from HTML)
* autosar.org/standards/associate-partner-light-cross-reference — AP[Light] scope statement
* autosar.org/fileadmin/user_upload/Documents/AUTOSAR_Agreement_AP_Light_V16.1.1_CrossReference_V1.1.1.pdf
  — v1.1.1 of 25-Feb-2025, effective 2025-01-01, Table 1 (10 documents), clauses 1–5
* autosar.org/fileadmin/user_upload/Documents/AUTOSAR_Terms_Of_Use.pdf — "Disclaimer Term of Use"
* autosar.org/capi — positioning, "quarterly releases", ISO 26262 / ISO/SAE 21434 marketing claims
* autosar.org/capi/capi-release — "Important Notice", "How to use", "How to contribute" tier list
* autosar.org/news-events/detail/capi-release-10-is-here — "AUTOSAR Releases CAPI 1.0", 20.08.2026
* autosar.org/news-events/detail/autosar-and-isoft-announce-major-capi-contribution-to-accelerate-sdv-and-aidv-deployment — 10.06.2026
* autosar.org/news-events/detail/new-capi-white-paper-by-isoft-reengineering-automotive-software-infrastructure — 18.11.2026

Secondary
* Gasgoo AutoNews, "iSOFT Infrastructure Software Becomes First Chinese Company to Contribute AUTOSAR
  CAPI Baseline", 2026-06-15 — press-only framing of the iSOFT contribution
* EET-China, "《重构汽车软件基础设施白皮书》核心解读", 2026-11-03 — Chinese-industry reading of CAPI 1.0
  (single-source, secondary)

Access notes
* `api.github.com` returned "API rate limit exceeded" for this egress IP throughout the session;
  repo metadata was taken from the repository HTML and GitHub atom feeds instead.
* Census records read: `../registers/software.csv` → SW-L12-065, SW-L05-002, SW-L05-032, SW-L11-043; `../registers/entities.csv` → L12-001.
* Pass 1 context used without re-deriving: `../LANDSCAPE.md` (AP R26-11 current; CAPI 1.0 dates;
  seven AP implementations with zero published conformance certificates).

## Machine-readable summary
```yaml
id: D09
record: SW-L12-065
artifact: AUTOSAR CAPI 1.0 (Common Adaptive Platform Implementation) — Adaptive Platform code baseline, ARXML generator and ara-sysroot SDK pipeline
owner: AUTOSAR e.V. (publisher/licensor); iSOFT Infrastructure Software Co., Ltd. (author, copyright 2024-2026)
buildable: conditional   # documented/tested only on Ubuntu 20.04 x86_64 via Dev Container; deps fetched at build time with empty md5sum fields; QNX branches present but undocumented
evidence_grade: A        # licence, NOTICE, Terms-of-Use PDF, partnership matrix and AP[Light] annex read directly; tree analysed locally
cert_refs_found: []      # no ISO 26262 / ISO/SAE 21434 / conformance certificate or report reference anywhere in repo or AUTOSAR pages
licence_model: >
  AUTOSAR information-only Disclaimer (repo LICENSE == public AUTOSAR_Terms_Of_Use.pdf); GitHub licence
  field NOASSERTION; not OSI open source. Copyright retained by iSOFT (NOTICE s1); NOTICE s2
  "Community Contribution Notice" empty; 4082/4229 files carry the disclaimer; no CLA/DCO published.
  Commercial exploitation requires a signed AUTOSAR partner agreement: Royalty-Free Exploitation
  License is granted to Premium Partner Plus / Premium / Development / Associate / Associate [Light]
  (the last limited to 10 specification documents per AP[Light] Cross Reference v1.1.1 of 25-Feb-2025,
  which does NOT include CAPI code); contribution requires a tier including "Cooperation in Working
  Groups" (Premium Plus / Premium / Development / Attendee). No evaluator tier exists. Fees
  EUR 90k/31k/10k/21k/0/0/3k plus FTE or compensation fee. No LTS: maintenance of previous releases
  declared outside project scope.
adoption_grade: announced   # no named CAPI production adopter; pre-release access requests only; 89 stars / 33 forks / 1 commit
lock_in: medium             # rights layer high (no fork right, annual fees), interface layer low (standard ara:: APIs, portable to other AP stacks)
open_questions:
  - Does the partner agreement's Royalty-Free Exploitation License explicitly cover CAPI source code (vs specifications) for Associate Partners?
  - Is there a patent grant from iSOFT to downstream CAPI users, and does it survive membership termination?
  - What instrument assigns contributor rights (no CLA/DCO in repo; NOTICE community section empty)?
  - Will CAPI 1.1/quarterly cadence appear — no second release or commit as of 2026-12-26?
  - Do any of the 33 forks contain derivative/commercial work (GitHub API rate-limited at the study cut-off)?
  - Can the R20-11 baseline be reconciled with R25-11/R26-11 features (Classic-to-DDS, Vehicle Data Protocol) without a fork?
census_conflicts:
  - SW-L12-065: "licence terms not stated publicly / material unknown" -> determinable; LICENSE equals AUTOSAR Terms of Use disclaimer
  - SW-L12-065: standards "R24-11 and later" and "Classic indirectly" -> actually R20-11 + partial R23-11; no Classic content
  - SW-L11-043: "community source under an open licence" / "distribution: Open source" -> contradicted by licence text
  - SW-L05-002: "repo pushed as of 2026-12" -> last commit 2026-08-19, single commit total
  - SW-L05-032: "CAPI 1.0 release announced 2026-10-28" -> outlier; 2026-08-20 confirmed by three primary sources
  - SW-L05-032: "licence terms set by AUTOSAR, not iSOFT" -> distribution yes, copyright held by iSOFT
  - L12-001: HQ "Berlin" -> site footer gives Niederfeldstrasse 18, 85413 Hoergertshausen, DE
  - L12-001: "Ships specs and reference tooling, not production code" -> false since CAPI 1.0 (2026-08-20)
```
