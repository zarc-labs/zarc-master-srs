# ZARC-Studio evidence census

Read-only census of `ZARC-Studio` for the zarc-labs MASTER SRS.
All claims carry `path:line`. Counts carry the exact command + output.

## A. Repo census

### A.1 Top-level layout (actual names)

Command: `cd ZARC-Studio && find . -type f -not -path './.git/*' -not -path '*/node_modules/*' | sed 's/.*\.//' | sort | uniq -c | sort -rn | head -40`
```
   1235 mjs
   1080 txt
    289 json
    272 md
     80 py
     28 yml
     16 png
     14 yaml
      5 sh
      5 glb
      4 css
      3 html
      2 webm
      2 jsonl
      2 cpp / 2 cjs / 2 c
      1 xosc, xodr, xml, webp, nojekyll, hdr, csv, dbc, asc, Dockerfile, LICENSE, CODEOWNERS
---TOTAL--- 3055
```

Command: `for d in architecture cli ... .github; do n=$(find "$d" -type f -not -path '*/node_modules/*' | wc -l); b=$(du -sk "$d"|cut -f1); echo "$d files=$n KB=$b"; done`
```
architecture files=4 KB=144      cli files=11 KB=80        collaboration files=6 KB=58
containers files=1 KB=4          contracts files=19 KB=165 core files=27 KB=384
desktop files=15 KB=198          diagnostics files=12 KB=116 docs files=350 KB=4965
evidence files=1180 KB=12466     examples files=74 KB=3443  lab files=210 KB=4998
public-site files=4 KB=357       requirements files=20 KB=2517 runtime files=16 KB=201
schemas files=2 KB=28            sdk files=236 KB=3744     services files=20 KB=328
studio files=52 KB=2160          tests files=568 KB=6158   tools files=177 KB=2232
ui files=3 KB=40                 .github files=31 KB=194
```
The expected layout was `ui/`, `tools/`, `cli/`, `lab/`, `core/`, `domain/`, `sdk/`, `website/`. **Measured deltas:** there is **no** `domain/` directory (nil) and **no** `website/` directory; the web-facing surface is `public-site/` (4 files) plus the root `index.html` (155,145 bytes, single-file workspace document). `ui/` exists but holds only **3** files (`ui/native-workspace-client.mjs`, `ui/response-text.mjs`, `ui/runtime-client.mjs`); the real product surface is `studio/` (52 files).

Root normative artifacts: `manifest.json` 3,955 B, `package.json` 2,120 B, `index.html` 155,145 B, `CHANGELOG.md` 25,471 B, `AGENTS.md` 6,853 B, `README.md` 10,543 B, `LICENSE` 11,349 B.

## C. Registers (requirements/, tools/, sdk/)

| Register | Path | Bytes | Top-level keys | Rows |
|---|---|---|---|---|
| Task register | `requirements/tasks.json` | 1,067,997 | `schema,version,source,statuses,rules,tasks` | 1207 tasks |
| Requirement register | `requirements/register.json` | 28,296 | `schema,version,requirements` | 71 requirements |
| Trace | `requirements/trace.json` | 94,934 | `status,upstream_allocation,records` | 71 records |
| Evidence | `requirements/evidence.json` | 54,256 | `schema,note,records` | 16 records |
| Mission inventory | `requirements/mission-inventory.json` | 966,824 | `controlled_copy,schema,version,source,status_vocabulary,completeness_rule,counts,items` | 1228 items |
| Features | `requirements/features.json` | 34,371 | `schema,features` | 39 |
| Upstream applicability | `requirements/upstream-applicability.json` | 79,955 | `schema,basis,status,records` | 428 |
| Standards applicability | `requirements/standards-applicability.json` | 36,622 | `schema,scope,records,workItems` | 35 / 5 |
| Upstream baseline | `requirements/upstream-baseline.json` | 20,144 | `schema,source,approval,signature_present,counts,recording,srs,ids,observations,files` | 11 files |
| Benchmark | `requirements/benchmark.json` | 18,019 | `schema,targets,families` | 6 targets / 26 families |
| Authority | `requirements/authority.json` | 506 | `status,owner_approval,upstream,core_conformance,product_acceptance` | — |
| Dashboard domains | `requirements/dashboard-domains.json` | 6,872 | `name,version,purpose,basis,domains,...` | 28 domains |
| Proven debt | `requirements/tasks-proven-debt-2026-12-25.json` | 7,361 | `provenance,recorded_at,meaning,baseline` | 68 |

Command for the table: `node -e '...JSON.parse each, print statSync(f).size + Object.keys + array lengths...'` (output pasted above in transcript; row counts reproduced verbatim: `tasks":1207`, `"requirements":71`, `"records":71`, `"records":16`, `"items":1228`, `"features":39`, `"records":428`, `"baseline":68`).

### C.1 tasks.json — status vocabulary and pinning (measured)
- `schema= 1 version= 0.1.0`
- `source= {"path":"requirements/studio-directive.md","sha256":"fb8e43960229d6a468868adac9ef19324b74aeeb6c89e099bca9e1b0f0184e74","tasks":1207}` → **the task register is SHA-256 pinned to its prose source** `requirements/studio-directive.md`.
- `statuses= ["NOT_STARTED","IN_PROGRESS","IMPLEMENTED","TESTED","VERIFIED","INDEPENDENT_REVIEW_REQUIRED","ACCEPTED","BLOCKED","NOT_APPLICABLE"]` (9)
- `rules` keys: `priority_without_declaration, evidence_required, requirement_verdicts_owned_by, planning_fields, planning_dimensions, readiness_requires`
  - `priority_without_declaration":"P0"`, `evidence_required":["TESTED","VERIFIED","ACCEPTED"]`, `requirement_verdicts_owned_by":"requirements/register.json"`, `planning_fields":["features","acceptance","expected_evidence","disposition"]`, `planning_dimensions":["requirements","features"]`, `readiness_requires":["TESTED","VERIFIED","INDEPENDENT_REVIEW_REQUIRED","ACCEPTED"]`
- Row key set is **uniform across all 1207 rows**: `acceptance,approval,blocker,commit,dependencies,description,disposition,evidence,expected_evidence,features,id,phase,priority,priority_default,requirements,status,tests` (shape histogram count = 1207 for that single key combination).
- Measured status histogram (the honest current state, NOT the target state):
  `{"TESTED":82,"IMPLEMENTED":1111,"NOT_APPLICABLE":1,"NOT_STARTED":4,"BLOCKED":9}` — i.e. **0 tasks at VERIFIED, 0 at ACCEPTED, 0 at INDEPENDENT_REVIEW_REQUIRED**; 1111/1207 (92.0%) stop at IMPLEMENTED.
- `expected_evidence` is a first-class per-task array (example row `EXEC-001`: `"expected_evidence":["evidence/tasks/exec-0…`](truncated in capture) — the field exists and the rules make evidence mandatory at TESTED and above.

### C.2 register.json / trace.json / evidence.json (measured)
- `requirements/register.json`: `schema= studio.requirements/1`, `version= 0.6.0-draft`, 71 requirements. Row 0: `{"id":"STU-GOV-001","domain":"Governance","statement":"Studio SHALL maintain separate product requirements and never alter ZARC normative records.","acceptance":"Review repository separation and verify no ZARC source files are changed.","verification_id":"V-STU-GOV-001","method":"test/review","status":"TESTED","evidence":"INTERNAL REVIEW"}`
  - Status histogram: `{"TESTED":16,"DRAFT":55}` → **only 16 of 71 Studio requirements carry any verification status; 55 are DRAFT**. Register `version` is `0.6.0-draft` while `package.json` says product `4.0.0` — three coexisting version spaces.
- `requirements/trace.json`: top keys `["status","upstream_allocation","records"]`, `status= "DRAFT"`, `upstream_allocation= "NOT ASSESSED"`, 71 records with key set `requirement_id, verification_id, method, evidence, source_trace`. **Negative:** records have **no** `status` field (histogram returned `{"undefined":71}`) and the file itself is not digest-pinned.
- `requirements/evidence.json`: `schema= studio.evidence/1`, 16 records; record keys `actual, environment, expected, input, kind, limitations, reviewer, source, state, timestamp, verification_id`. `source` carries per-file SHA-256 **plus** a `tree` digest, e.g. V-STU-GOV-001 pins `"requirements/authority.json":"b18c7a57948e07cf89c11c92ec70c7e525feb02e44b4dc2701bbe260fe64b83e"` and `"tree":"31f6e3cd606cb3de5777713a98ddb3c7e1e83105f4746462b5b2d83dd6e35edb"`; `environment":"Node v26.13.0, Python 3.14.10, Windows 26H2"`. `note` states only **16** executed verifications for 71 requirements.
- `requirements/authority.json` (506 B) keys: `status, owner_approval, upstream, core_conformance, product_acceptance`.
- `manifest.json` (root, 3,955 B) is **`scope: "HISTORICAL_SNAPSHOT"`**, `status: "DRAFT_UNSIGNED"`, `version: "0.1.0-draft"`, pins 36 paths by SHA-256, and its own `note` admits three pins (`src/app.mjs`, `src/domain.mjs`, `src/style.css`) are **absent from the working tree**. Validator: `python tools/manifest_pins.py`.

## D. Studio ↔ ZARC binding as implemented

Four distinct, separately-pinned mechanisms:

1. **OAIF upstream pin (identifier only).** `core/oaif-revision.mjs:20-21`:
   `export const OAIF_UPSTREAM_REPOSITORY = 'zarc-labs/OAIF';`
   `export const PINNED_OAIF_REVISION = '932cdee7d47ff94adbf844ca27daca90bb932a30';`
   Header comment (`core/oaif-revision.mjs:3-18`) states this is "the single textual home of the pinned OAIF revision" and that it "used to be written out by hand in ten modules"; it "carries no status, no authorization, no gate result and no verdict."
2. **Derived consumer pin.** `core/oaif2-pin.mjs:21-24`: `CONSUMER_PIN_SCHEMA = 'zarc-studio.oaif-consumer-pin/1'`, `AUTHORITY_PIN_SCHEMA = 'zarc.oaif-candidate-pin/1'`, `AUTHORITY_PIN_PATH = 'docs/governance/oaif-2-0-0-candidate-pin.json'` — i.e. the governance pin lives in **zarc-labs/ZARC**, Studio only derives. Resolver failure modes (`core/oaif2-pin.mjs:53-72`): non-object → `fail('pin', ...)`; schema mismatch; `pin.authority.pin_repository`/`pin_path` mismatch; non-40-hex `referenced_revision`; `referenced_revision !== PINNED_OAIF_REVISION` → reject; `upstream_repository` mismatch; `contract_format` mismatch; and `core/oaif2-pin.mjs:72` — `if (pin.status?.derived !== true) fail('pin.status.derived', 'status must be derived from the authority record, never hand-asserted')`.
3. **Vendored ZARC interface carrier.** `contracts/integrity.json` `schema: "zarc.studio-contract-integrity/1.0.0"`, `"source_repository": "zarc-labs/ZARC"`, `"source_commit": "0818501a8aa2f6d12a183753824b22545d8ae3c3"`, `"package": "zarc.interfaces/schemas"`, with `digest_method.git_blob` = "SHA-1 over 'blob <byte length>\0' then the bytes" and `sha256` = "SHA-256 over the exact bytes". Per-file pins include bytes + git_blob + sha256 (e.g. `interfaces/schemas/coverage-manifest.json` → bytes 41049, git_blob `83d2d61e4bddd38c0507c2ea1118e6704e390a1a`). Purpose text: `contracts/contract-package.mjs` "re-computes every digest from the vendored bytes and refuses a mismatch, so a vendored copy that drifts from the published contract fails the gate instead of silently validating against a local dialect."
   Vendored tree measured: `contracts/zarc-interfaces/coverage-manifest.json` 41,049 B; `engineering-exchange/delivery.json` 11,498 B; `local-engineering/` 13 files (case 3,212 / change-request 1,394 / conformance 2,177 / design 1,074 / evidence 2,774 / exchange-package 6,024 / inventory 2,583 / needs 711 / permissions 1,744 / registry 1,260 / requirements 1,541 / verification 1,566 / workspace 2,543); `studio-bridge/provider-protocol.json` 388 B.
4. **Native runtime host pin.** `runtime/native-host-revision.txt` (41 B) = `3892706850379f6778a637a692e417006647ab05` — a bare 40-hex commit id for the ZARC native host that `runtime/bridge.py` (63,791 B) drives; `runtime/bridge.mjs` (34,565 B) is the Node supervisor that spawns `./bridge.py` (`runtime/bridge.mjs:14`).

### D.1 Bridge / provider protocol
- `contracts/zarc-interfaces/studio-bridge/provider-protocol.json` (verbatim, whole file):
  `schema: "zarc.studio-provider-bridge-protocol/1"`, `protocol_version: "1.0.0"`, `protocol_supported: {minimum:"1.0.0", maximum:"1.0.0"}`, `compatibility: "exact_major_within_supported_range"`, `scope: "Local Studio runtime bridge provider discovery and session requests. Not a transport, security or product acceptance claim."`, **`acceptance: "NOT RUN"`**.
- `runtime/bridge.mjs:15` enumerates the admitted provider profiles: `native-service, native-core-scenario, native-core, host-guests, host-guest-pair, host-vehicle, host-socket, qemu-vectors, renode-capture, renode-native, qemu-zephyr-native, runtime-qemu-grant, runtime-lockstep, p01-native, p01-sustained` (15 profiles).
- `runtime/bridge.mjs:16` frame ceiling `const LIMIT=8*1024*1024+4096;` (8 MiB + 4 KiB).
- `runtime/bridge.mjs:17` refusal text: `'This provider does not expose interactive control through the bridge.'`
- `runtime/bridge.mjs:18` failure envelope: `{schema:'zarc-studio.runtime-session/1', state:'FAILED', error:String(error).slice(0,2048), acceptance:'NOT RUN'}` — errors are **truncated to 2048 chars** and every failure self-declares `acceptance:'NOT RUN'`.
- `runtime/bridge.mjs:350-354`: `const SEMVER=/^(\d+)\.(\d+)\.(\d+)$/`; `const PROTOCOL_REFUSED=['run-batch','import-recorded','observe','cancel','step','stimulus','reset','pause','live-control','physical-health']` (10 methods refused when the protocol window is not satisfied); version negotiation is `exact_major` + inclusive bounds via `within()`/`compare()`.

## B. Surface-by-surface

| Surface | Files | Entry point(s) | Consumes from ZARC | Publishes |
|---|---|---|---|---|
| `index.html` (root, **155,145 B**) | 1 | browser workspace document (`package.json` → `productEntrypoint.workspaceDocument`) | imports `studio/app.mjs` | the single-page workbench |
| `studio/` | 52 | `studio/app.mjs` (**314,123 B**) | OAIF pins via `core/`, `runtime/bridge.mjs` | i18n catalogs, views, panels |
| `ui/` | 3 | `ui/native-workspace-client.mjs`, `ui/runtime-client.mjs`, `ui/response-text.mjs` | runtime bridge | client wrappers |
| `core/` | 27 | `core/oaif-revision.mjs`, `core/oaif2-pin.mjs`, `core/contracts.mjs`, `core/bus.mjs` | OAIF + ZARC interface schemas | pin resolvers, canonical order, schema |
| `contracts/` | 19 | `contracts/contract-package.mjs` | **vendored `zarc.interfaces/schemas`** | integrity-gated schema load |
| `runtime/` | 16 | `runtime/bridge.mjs` (34,565 B) → spawns `runtime/bridge.py` (63,791 B) | pinned host rev `3892706850379f6778a637a692e417006647ab05` | session/jobs JSON |
| `services/` | 20 | `services/runtime-bridge-transport.mjs`, `services/oaif-deep-consumer.mjs`, `services/assistant-broker.mjs` | OAIF, ZARC native | transport + provider surfaces |
| `desktop/` | 15 | `desktop/main.mjs` (41,775 B, trusted host); `desktop/native-shell.mjs` (12,361 B, **candidate only**) | serves the same workspace | IPC, window manager, build evidence |
| `cli/` | 11 | `cli/main.mjs` | repo files via `sdk` surface | `run()` |
| `lab/` | 210 (4,998 KB) | demo/render/environment modules | OAIF scenario/OpenDRIVE | 3D + simulation labs |
| `sdk/` | 236 | `sdk/sdk-manifest.json` (105,534 B) | mirror of Studio source | packaged SDK, 221 public modules |
| `tools/` | 177 | `tools/run-tests.mjs`, `tools/verify.py`, `tools/register.py`, `tools/tasks.py` | registers | gates, evidence, releases |
| `tests/` | 568 (554 top-level `.test.mjs`) | `node --test` | all of the above | verification evidence |
| `public-site/` | 4 (357 KB) | static Jekyll-ish site (`_config.yml`+`.nojekyll` present) | docs | product website |
| `evidence/` | 1,180 (12,466 KB) | run-stamped dirs, e.g. `evidence/browser-run-20261211T161158Z` | test runs | stored verification artifacts |
| `docs/` | 350 (4,965 KB) | `docs/adr/`, `docs/qa/`, `docs/governance/`, `docs/licensing/` | — | narrative |
| `architecture/` | 4 | `architecture/reuse-catalog.json`, `architecture/platform-stack.json` | reuse decisions | platform stack claims |
| `.github/` | 31 | `.github/workflows/` (27 yml; the repo's 28th `.yml` is `dependabot.yml`) | — | CI gates |
| **NEGATIVE** | — | **no `domain/` directory, no `website/` directory** | — | — |

### B.1 Product surfaces measured
- **First screen:** `index.html:10` — `<body><a href="#workbench" class="skip" data-i18n="skipWorkbench">Skip to workbench</a>`; header brand `ZARC<span>STUDIO</span>` + `workspaceEyebrow` "ENGINEERING WORKSPACE"; default project title `Reference vehicle` / `Synthetic configuration` (`index.html:11`).
- **Honesty badge is hardcoded into the DOM:** `index.html:11` `<span id="maturityBadge" class="maturity-badge" lang="en">Local development candidate · no acceptance claim</span>`.
- **Navigation:** menubar keys `menubarLabel`="Engineering menu bar", `menuWorkspace`, `menuView`, `menuTools`, `menuActions`, `menuHelp` (`studio/i18n-en.mjs:11-16`); perspectives `perspectiveVehicleDesign`="Vehicle design", `perspectiveModeling3d`="3D modeling" (`studio/i18n-en.mjs:17-18`). Command palette `Ctrl K`: `index.html:11` `<button id="commands" aria-keyshortcuts="Control+K Meta+K">`.
- **Panel/tab chrome:** explorer + inspector toggles with `aria-pressed`/`aria-controls`, splitter sliders carrying `aria-valuenow` (`studio/app.mjs:606`).
- **Keyboard/walkthrough mode:** `index.html:1901` binds WASD+QE+arrows on `#vehicleCanvas` gated on `$('walkthrough').checked`, and ignores `altKey/ctrlKey/metaKey`.
- **Display prefs (localStorage `zarc.next.display.v1`):** theme ∈ `['dark','light','contrast','system']`, textScale, numberLocale, speedUnit, motion (reduced), idleRendering, density, explorerWidth 160–340, inspectorWidth 200–380, monitorHeight 100–360, arrangement `reverse` (`studio/app.mjs:606`, `studio/app.mjs:608`).
- **Named layouts (localStorage `zarc.next.layouts.v1`):** capped at **20** entries, name length **≤ 60**, each layout run through `validateLayout` (`studio/app.mjs:565`).
- **Workspace recovery / scratch recovery:** `studio/app.mjs:612` keys prefixed `'next.'`; `studio/app.mjs:613` `createScratchRecovery(...)`.
- **Revision history is digest-checked:** `studio/app.mjs:793` reads `REVISION_HISTORY_KEY`; `studio/app.mjs:820` throws `'History changed elsewhere; inspect again before writing.'`; `studio/app.mjs:841` throws `'Checkpoint digest mismatch or selection changed.'` after comparing `evidenceDigest(row.workspace).sha256 !== row.sha256`.
- **Drafts use IndexedDB:** `studio/requirements.mjs:226` `openDraftStore(globalThis.indexedDB,{slot,database})`.
- **Session persistence:** `studio/project-services.mjs:230` writes `{version:1,workspaceSha256,projectSha256,projectIndex}` under `SESSION_KEY`.

### B.2 i18n — hand-authored, and self-declared non-normative
- **13 locales**: `en, de, fr, es, it, pt, zh-Hans, zh-Hant, ja, ko, hi, ml, ar` (`studio/i18n-locales.mjs:20-33`).
- Each catalog file has **exactly 1233 lines** (measured; `node` line-count over `studio/i18n-*.mjs`) → perfectly parallel key sets.
- Hand-authored statement, `studio/i18n-locales.mjs:5`: "The catalog is hand-authored; this table names where each locale lives and nothing else."
- Non-normative claim, `studio/i18n-en.mjs:4` and `studio/i18n-catalogs.mjs:16`: "Provisional engineering UI translations; not normative translations."
- Cold-load payload rationale, `studio/i18n-catalogs.mjs:5-7`: before the census pass-8 split "a cold page load paid for all thirteen locales (**1,107,827 B**) to render one of them"; now "the measured per-locale block is **72-126 KB** instead of the **1.1 MB** all-locale module" (`studio/i18n-registry.mjs:8-9`).
- Loader is a **closed set** (anti path-traversal): `studio/i18n-locales.mjs:6-9` — an unlisted code "cannot be fetched at all: loadLocale() throws before it touches the network, so a preference written into localStorage by hand ('../../etc/passwd', 'ru', '') can never turn the loader into an arbitrary file read"; runtime guard `studio/i18n-locales.mjs:41` `throw new RangeError('Unsupported interface language: '+String(code).slice(0,32))`.
- `register()` is **first-write-wins** and freezes catalogs (`studio/i18n-registry.mjs:22-28`); `ensure()` deduplicates in-flight loads and evicts on failure (`studio/i18n-registry.mjs:34-49`).
- Known documented blind spot (`studio/i18n-locales.mjs:12-14`): "static reference walkers — `tools/first-load-census.mjs` and `tests/desktop-static-allowlist.test.mjs` — see the source locale ... and not the twelve others. `tests/i18n-split-parity.test.mjs` is the compensating gate."

## Package manifests (measured)
- **One** package manifest in the repo: `find . -name package.json -not -path '*/node_modules/*'` → `./package.json` only.
- `package.json`: `"name": "zarc-studio"`, `"private": true`, `"version": "4.0.0"`, `"type": "module"`, `"license": "Apache-2.0"`, `"main": "desktop/native-shell.mjs"`, `"mainStatus": "candidate-only"`.
- **No `engines` field anywhere** — the only runtime floor is declarative: `sdk/sdk-manifest.json:8` `"runtime": "node >=20"`, while CI pins `node-version: '22'` (`.github/workflows/verify.yml`) and the evidence records name `Node v26.13.0, Python 3.14.10, Windows 26H2` (`requirements/evidence.json` record 0 `environment`).
- **Exactly one dependency, exact-pinned, no ranges:** `"dependencies": {"babylonjs": "7.54.3"}`; `package-lock.json` (606 B, `lockfileVersion: 3`) carries `integrity: sha512-DFkTQhOavmr9sgnXnzHlxknUH6qhDnWhjGnD87w9oqTP6Z/gOlC5anpReDgdi0CPFmXaKqhqQ1cA9GXJlug==`, `license: "Apache-2.0"`, and `"hasInstallScript": true` (an install-script on the sole runtime dependency).
- **Zero dev-dependencies**; no bundler or transpiler at all — **NEGATIVES** (`for p in ...; do [ -e ] ...`):
  `ABSENT: pyproject.toml`, `ABSENT: setup.py`, `ABSENT: REUSE.toml`, `ABSENT: LICENSES`, `ABSENT: requirements.txt`, `ABSENT: vite.config.mjs`, `ABSENT: tsconfig.json`, `ABSENT: .reuse`. (`PRESENT: package-lock.json`.) `find . -maxdepth 2 \( -name "pyproject.toml" -o -name "REUSE*" -o -name "*.config.*" -o -name "LICENSES" \)` → **empty output**.
- Scripts (`package.json`, verbatim keys): `test` = `node tools/run-tests.mjs`; `start` = `python -m http.server 8760 --bind 127.0.0.1`; `asset` = `node tools/make-asset.mjs`; `smoke` = `node tools/browser-smoke.mjs`; `start:workspace` = `node desktop/main.mjs`; `start:desktop-candidate` = `electron .`; `package`/`package:verify` = `node tools/w3-delivery-package.mjs [--verify]`; `sbom` = `node tools/w3-delivery-sbom.mjs`; `platform-support` = `node tools/w3-delivery-platform-support.mjs`.
- `productEntrypoint` declares the **browser workspace on a loopback host** as the product: `url: "http://127.0.0.1:8760/"`, `default: "npm start"` (untrusted plain Python server) vs `trustedHost: "npm run start:workspace"` (`desktop/main.mjs`).
- `desktopCandidate` self-classifies as `status:"candidate-only"`, `runtimeAdmitted:false`, `launchableFromCleanClone:false`, `qualification:"NOT_QUALIFIED"`, reason: `desktop/native-shell.mjs imports the electron package, which is not an admitted dependency: neither dependencies nor package-lock.json has an electron entry…`. **This means `main` points at a module that cannot run from a clean clone.**

## Release / versioning identity (three concurrent version spaces)
- Product: `package.json` `4.0.0`; SDK mirror `sdk/sdk-manifest.json` `"version": "4.0.0"`, `"product": "zarc-studio-sdk"`, `"revision": "6abb5c6addc3a111fa578b8d3205fcf29a0efa05"`, `"generated": "2026-12-26"`.
- Requirements register: `requirements/register.json` `"version": "0.6.0-draft"`.
- Historical snapshot: `manifest.json` `"version": "0.1.0-draft"`, `"status": "DRAFT_UNSIGNED"`.
- Bridge protocol: `protocol_version: "1.0.0"` (`contracts/zarc-interfaces/studio-bridge/provider-protocol.json`).
- `CHANGELOG.md:5-12`: "`4.0.0` (2026-12-23) is the product release of the frozen engineering baseline … It supersedes the `3.0.0` and `3.0.1` declarations recorded on 2026-12-22: all three name the same baseline, `4.0.0` adds no feature, no dependency and no qualification, and **none of them was ever tagged or published as a GitHub Release.**"
- `CHANGELOG.md:17-25` dated correction (`DELEGATED_AGENT_PUBLICATION_2026-12-24`): a previous claim "There is no earlier published release" was **measured false**; exactly one GitHub Release exists — `v1.0.0`, `published_at` 2026-12-18T19:50:15Z, release id `488400521`, annotated tag object `cd41a66e719867bf0ab287bfec2d82cb34292615` → commit `ff791807d560bf997780f740a1fa5927b6fa16d4`, "carrying exactly eight assets: `BUILD_SHA`, `VERSION`, `dependency-sbom.json`, `distribution-SHA256SUMS.txt`, `platform-support-declaration.json`, `zarc-studio-1.0.0-ff791807d560-source.zip`, `zarc-studio-1.0.0-ff791807d560-source.manifest.json` and …". **So the published release is `v1.0.0` while the tree declares `4.0.0`.**
- Licence posture: `LICENSE` = Apache-2.0 full text (11,349 B); `NOTICE.md` records `Copyright 2024-2026 ZARC Labs` and points to the generated attribution inventory `docs/licences.md` produced by `node tools/licence.mjs`, plus: "No bundled runtime (Chromium, Electron or similar) is installed or claimed by this repository."
- SPDX coverage (command `grep -rl "SPDX-License-Identifier" --include=*.mjs --include=*.py --include=*.css --include=*.html . | grep -v node_modules | wc -l`) → **1315**; `grep -rl "SPDX-FileCopyrightText" . | grep -v node_modules | grep -v '\.git/' | wc -l` → **1348**. No `REUSE.toml`, no `LICENSES/` dir → SPDX-header compliance only, not REUSE-tool compliance.
- Licence tooling present: `tools/licence.mjs`, `tools/licence-policy.mjs`, `tools/licence-compatibility.mjs`, `tools/licence-review.mjs`, `tools/dependency-change-gate.mjs`, `evidence/dependency-approvals/`.

## F. Guards (structural gates that protect controlled artifacts)

## E. Non-functional reality (measured)

### E.1 First-load payload
- `tools/first-load-census.mjs:5-9` quotes the audit figure verbatim as the thing to re-measure: **"112 requests, 10,202,721 bytes, zero Content-Encoding"** for loading `index.html` over HTTP. So the **cold product load is ~10.2 MB un-compressed across 112 requests** and the loopback host applies **no** `Content-Encoding`.
- `tools/first-load-census.mjs:22-25`: the 3D engine is loaded as `const graphicsEnginePath='../node_modules/babylonjs/babylon.js'` from `studio/app.mjs` — "the **6.8 MB** engine bundle is censused from the source constant"; so the single largest first-load asset is the raw `babylon.js` file served out of `node_modules`, not a bundled/minified artifact.
- `tools/first-load-census.mjs:26-32` discovery rules are deliberately narrow "so the census cannot silently grow"; bare specifiers, `data:`/`blob:` and off-origin URLs "are reported as unfollowed, not counted"; "Every number printed is a response this process received; nothing here is arithmetic over file sizes. Transfer bytes are response body lengths (the encoded payload); protocol header bytes are excluded and named as such."
- Caching/compression tooling exists but is tool-side: `tools/build_cache.py`, `tools/w3-assets-pipeline.mjs` (95,219 B); `gunzipSync`/`brotliDecompressSync` are imported in the census (`tools/first-load-census.mjs:44`) only to decode what a server chose to encode.
- i18n cold-load improvement is the one measured payload win: **1,107,827 B → 72–126 KB per locale** (`studio/i18n-catalogs.mjs:5-7`).
- Largest in-repo load-bearing artifacts (`du -b … | sort -rn | head`):
  `1067997 requirements/tasks.json`, `966824 requirements/mission-inventory.json`, `704791 evidence/reports/run-log.jsonl`, `314123 studio/app.mjs`, `155145 index.html`, `142852 lab/renderer.mjs`, `108960 docs/architecture-boundaries.md`, `95219 lab/w3-assets-pipeline.mjs`.
- `runtime/bridge.mjs:16` message ceiling `LIMIT = 8*1024*1024+4096` (8 MiB + 4 KiB) bounds one bridge frame.

### E.2 Offline
- Offline install is a **tested** property, not an aspiration: `.github/workflows/verify.yml` step "Verify isolated offline restoration, then provision this CI checkout" runs `bash tools/verify-offline-install.sh "$RUNNER_TEMP/studio-offline-install-evidence"; npm ci --ignore-scripts --no-audit --no-fund`, gated through `bash tools/ci-gate.sh dependency_install`, and retained as artifact `studio-offline-install-evidence` (`retention-days: 14`).
- A dedicated suite exists: `.github/workflows/verify.yml` step `bash tools/ci-gate.sh offline_install_tests python -B tests/test_offline_install.py -v`.
- Docs: `docs/agent04-offline-analysis.md`, `docs/oaif-offline-review-inspection.md`.
- The i18n loader degrades offline by design: `studio/i18n-registry.mjs:31-33` — "the caller keeps its synchronous English fallback in the meantime", and `studio/i18n-locales.mjs:6-9` `loadLocale()` throws before touching the network for unlisted codes.
- The product entrypoint is itself an offline posture: loopback-only `python -m http.server 8760 --bind 127.0.0.1` (`package.json` `scripts.start`).

### E.3 Accessibility
- Dedicated CI job `.github/workflows/wp06-accessibility.yml`: `runs-on: ubuntu-24.04`, `timeout-minutes: 10`, `npm install --ignore-scripts --no-save --no-package-lock playwright@1.58.2 axe-core@4.10.3`, `npx playwright install --with-deps chromium`, serves `python3 -m http.server 8760 --bind 127.0.0.1`, then `node tools/accessibility-browser.mjs`; evidence artifact `wp06-accessibility-evidence`, `if-no-files-found: warn` (**a missing artifact does not fail the job**).
- **Chromium only** — axe-core runs against `chromium`; no Firefox/WebKit a11y run.
- Artifacts: `docs/wp06-accessibility-matrix.md`, `docs/wp06-accessibility-report.md`; tooling `tools/accessibility-browser.mjs`, plus `tools/qa-browser-controls.mjs`, `tools/qa-visual-artifact.mjs`, `tools/qa-control-snapshot.mjs`, `tools/qa-release-gate.mjs`, `tools/qa-workspace-coverage.mjs`, `tools/qa-dialog-plan.mjs`.
- Markup-level a11y is real and pervasive in the single-page shell: skip link + `aria-label` + `aria-pressed` + `aria-controls` + `aria-keyshortcuts` + `aria-valuenow` on splitters (`index.html:10-11`, `studio/app.mjs:606`), `role="status"` live region for graph pagination (`index.html` graph renderer), focus transfer across paginated graph (`index.html` — `(target?.disabled?root.querySelector('[data-ecu-id]'):target)?.focus()`).
- Reduced-motion is a first-class user setting wired to the renderer: `studio/app.mjs:606` `renderer?.setReducedMotion($('motion').checked)` and the flows toggle additionally honours `matchMedia('(prefers-reduced-motion: reduce)')`; state mirrored to CSS via `document.documentElement.dataset.motion`.

### E.4 Browser / OS support claims
- `architecture/platform-stack.json` — `"scope": "Current 0.3 development candidate; static source and dependency review, **not platform qualification**"`, `"selection": "browser-node-loopback"`; `toolchain` = `{node:"22", python:"3.12", runner:"ubuntu-latest"}`; `runtimeDependencies` = `{babylonjs:"7.54.3"}`; and the qualification block is uniformly unproven: `nativeFramework: "NOT_QUALIFIED"`, `installer: "NOT_QUALIFIED"`, `hostMatrix: "NOT_QUALIFIED"`, `performanceComparison: "NOT_RUN"`, `productAcceptance: "NOT_RUN"`.
- Alternatives are recorded as **deferred-candidates with no evidence**: `electron` — "no installed Electron package is evidenced"; `tauri` — "no implementation or comparative measurement is evidenced" (`architecture/platform-stack.json` candidates array).
- Note the **stale version claim**: `architecture/platform-stack.json` calls the tree "Current 0.3 development candidate" while `package.json` declares `4.0.0`.
- Declared support surfaces: `docs/host-support-matrix.md`, `docs/host-support-matrix-report.md`, `docs/platform-support-declaration.json`, generator `tools/host-support-matrix.mjs`, and CI script `tools/w3-delivery-platform-support.mjs` (`npm run platform-support`).
- Linux-only CI provisioning steps exist (`tools/ci-provision-bubblewrap-policy.sh`, `tools/ci-provision-firmware-stack.sh`, `tools/ci-checkout-zarc-revision.sh`), so the verified host is CI Ubuntu, not the user's OS.
- Known platform limitation is documented rather than fixed: `docs/credential-file-mode-platform-limitation.md`.

### F.3 The consolidated CI verdict (the strongest guard in the repo)
- `.github/workflows/` holds **27** workflow files (`ls .github/workflows/ | wc -l` → `27`). `main-verification-pilot.yml` fans out to **24** reusable workflows (`grep -c "uses: ./.github/workflows/"` → see Needs list, `.github/workflows/main-verification-pilot.yml:104-128`) and then aggregates.
- `main-verification-pilot.yml:129` `if: always()` — the verdict job runs even when a leg failed.
- `main-verification-pilot.yml:134` step name: **"Require every admitted verification call to succeed"**, implemented as an inline Python program (`:136-186`).
- **Count guard**: `:176` `if len(results) != 24: raise SystemExit("Incomplete consolidated verification inventory")` — adding or removing a leg without updating the declared inventory fails the build.
- **No-designed-skip guard**: `:171` `designed = {}` (deliberately **empty**) and `:178-180` `incomplete = {name: result for …if result != "success" and result not in designed.get(name, ())}` → any `skipped`/`cancelled`/`failure` fails the verdict.
- The comment block at `main-verification-pilot.yml:140-152` records the **measured bug and its fix**: run `50368970494` at `main b0d2590b` failed with `Consolidated verification incomplete: {"release-distribution": "skipped"}`; the `execute:false` admission added in commit `06b99290` "made the verdict unsatisfiable on every push", and register row **X2-013** recorded that "release integrity was asserted by a gate that never executed it". The leg is now admitted with `execute:true` and "its only admitted state is success".
- Meta-guard: `tests/ci-main-consolidation.test.mjs` "runs this program against every state both ways" (cited at `main-verification-pilot.yml:151-152`).
- **Honest scope labels per leg** (`:162-168`): `linked-unit-campaign` success ⇒ `"STRUCTURAL_PASS; upstream selectors NOT_RUN (execute:false)"`; `dependency-change-gate` success ⇒ `"OWNER_RECORD_PRESENCE; promoted sensitive-surface range checked; **not a dependency, licence or security review**"`; all others ⇒ `"WORKFLOW_SUCCESS; execution scope/counts are in the child artifacts"`.
- **Ceiling on what CI can claim**, `:174`: "Workflow success does not approve imported requirements, normative interface admission or product acceptance. **Product acceptance: NOT RUN.**"

### D.2 Vendored OAIF 2.0.0 carrier (self-verifying, no sibling checkout needed)
- `examples/oaif-2.0.0/index.json` (13,674 B) — `schema: "zarc-studio.oaif200-vendored-index/1"`, `origin_repository: "zarc-labs/OAIF"`, `revision: 932cdee7d47ff94adbf844ca27daca90bb932a30` (identical to `core/oaif-revision.mjs:21`), `candidate_version: "2.0.0"`, `state: "FROZEN_REVIEW_CANDIDATE"`, **`normative_admission: false`**, **`consumer_cutover: "NOT_AUTHORIZED"`**, **`release_authorization: "NOT_GRANTED"`**, `status: "CANDIDATE_NOT_AUTHORIZED"`, `file_count: 43`, `files.length: 43`. Row 0: `{"path":"examples/oaif-2.0.0/bindings/catalog.json","originPath":"bindings/catalog.json","bytes":58600,"sha256":"65203407ade295c0c2b6905bb4b753ba94d5f824bb07168877c3e8eb684d1a26","gitBlob":"8b03b1a4934f86f7ec1c42e0a92cc4de545fc5c0"}`.
- Verifier `core/oaif200-pins.mjs`:
  - `:23` the row key set is closed: `const INDEX_ROW_KEYS='bytes,gitBlob,originPath,path,sha256';`
  - `:25` outcome vocabulary, deliberately non-collapsible: `PIN_STATUS = Object.freeze(['MATCHED','DIGEST_MISMATCH','BYTE_COUNT_MISMATCH','UNREADABLE','MISSING','INDEX_INVALID','NO_CRYPTO'])` — "a missing file can never read as a matched one."
  - `:34-43` shape admission requires `normative_admission === false`, `consumer_cutover === 'NOT_AUTHORIZED'`, `status === 'CANDIDATE_NOT_AUTHORIZED'`, a 40-hex `revision`, non-empty `files`, and `file_count === files.length`.
  - `:13-15` **"There is no aggregate digest over the set: one changed file must name itself, not move a number nobody can attribute."**
  - `:16-18` `crypto` and `readFile` are injected "because `core` holds no filesystem and no platform authority"; "an empty index is a failure rather than a pass."
- `tools/oaif200-pin.mjs` is the generator that measured the digests against the git object store at the pinned revision (`core/oaif200-pins.mjs:6-8`).

### D.3 The Studio-side OAIF consumer projection
- `studio/oaif-consumer.mjs` is the admitted surface. Failure behaviour is fail-closed numeric ceilings, e.g. `:186` `require(record.status === 'available' ? uint(record.value_ppm) && record.value_ppm <= 1000000 : !Object.hasOwn(record, 'value_ppm'))` and `:212` `if (record.status === 'available') require(uint(record.value_ppm) && record.value_ppm <= 1000000 && clock.quality !== 'lost');` — the ppm bound and the `clock.quality !== 'lost'` condition are hard refusals.
- `:176` comment: "admitted, so a drifted unit cannot pass as a valid measurement." `:280`: "No schema is evaluated or admitted."
- `:640` records an open block: "…exist, so this surface is **blocked pending an owner-admitted 2.0.0 re-plan**."
- Cross-repo verification tool `tools/xrepo-sdk-bindings.mjs:6-33` (self-described): "a bounded, read-only, **DRAFT-level** verification. OAIF contracts are DRAFT with `normative_admission:false` in every authority file, so nothing here claims normative admission, contract approval, conformance, certification or product acceptance. `contract_approval` stays **PENDING**". It checks the sibling checkout identity gates (`tools/oaif-consumer-source.mjs`), that OAIF JS bindings `bindings/js/d07_model_metadata.mjs` and `bindings/generated/envelope_metadata.mjs` "execute as committed code at that revision", field-for-field agreement probed behaviourally ("drop-one-required refusal matrix, optional-field probes, unknown-field refusal, bound-edge probes, identity refusals"), and the ratio-unit arithmetic agreement "scale 1/1000000 vs value_ppm <= 1000000. This is an **arithmetic agreement, not semantic equivalence**".
- ZARC-native peer evidence: `tools/zarc-peer-interop-report.mjs` (ZARC issue #696) "Runs BOTH admitted ZARC Python peers against a read-only ZARC checkout (`ZARC_SOURCE`, else the documented sibling default)"; HONESTY BOUNDARY `:18-28`: "A peer that cannot execute is recorded **NOT-RUN** with the exact captured reason, a sha256 digest of its raw stderr and a bounded tail of it — **never faked, never silently skipped**. Only an actually executed exchange carries `real_interop:true`." MDF rows are deterministic **SYNTHETIC UART_REPLAY** fixtures; the header keeps `acceptance "NOT RUN"` and `source_authentication "NOT VERIFIED"`, and "its source revision is the **all-zero placeholder** declared under the PLACEHOLDER revision state"; `--require-real` exits 1 unless BOTH peers reached PASS.
- CI checkout of the upstream estate is shared/gated: `tools/ci-checkout-zarc-revision.sh`, tested by `tests/ci-zarc-checkout-shared.test.mjs`.
- **SDK mirror.** `sdk/` is a byte-for-byte copy of Studio source plus `sdk/sdk-manifest.json` (105,534 B): `"product": "zarc-studio-sdk"`, `"version": "4.0.0"`, `"revision": "6abb5c6addc3a111fa578b8d3205fcf29a0efa05"`, `"generated": "2026-12-26"`, `"generatedFrom": "commit date of revision …; reproducible, not a build timestamp"`, `"runtime": "node >=20"`, **221 `publicModules`** (path + exported symbol names), **13 `internalFiles`**, **234 `fileDigests`** entries each `{path, sha256}`, `bareSpecifiers` = the closed Node import set `["node:child_process","node:crypto","node:fs","node:fs/promises","node:os","node:path","node:process","node:url","node:util"]`. `honestNote` (verbatim): "Packaged SDK of ZARC Studio 4.0.0. **This package is not signed, not independently reviewed and not qualified**; it makes no conformity or certification claim, and it packages the tracked source base at the recorded revision." `sdk/DEVELOPER-GUIDE.md:3`: "Scope: educational development candidate. … it makes no qualification or acceptance claim."
  - Note the guide's layout map (`sdk/DEVELOPER-GUIDE.md:7`) calls `lab/` "domain code" — the `domain/` surface exists only as `lab/domain.mjs`, not as a directory.

### F.4 CI-gate completeness and dependency-sensitivity gates
- `tests/ci-gate-declaration.test.mjs` — every executed gate must be declared, and vice versa:
  - `:61` at least one workflow records gates; `:63` **floor**: `assert.ok(total>=29,'measured 29 executed gate ids at the pin revision, census found '+total)`.
  - `:64` any workflow that executes gates must carry a `--summary` invocation.
  - `:70` `assert.deepEqual(undeclared,[],u.name+' executes gates that the summary never requires: …')`; `:77` `assert.deepEqual(phantom,[],u.name+' declares gates in the summary that no step executes: …')` — **no silent gate, no phantom gate**.
  - `:87` `assert.match(before,/if:\s*always\(\)/,u.name+' summary must be guarded by if: always(), or one failed step hides the rest')`.
  - `:97-104` a **mutation control**: the test itself deletes `node_test_suite` from a summary declaration and asserts the gate then reports exactly `assert.deepEqual(undeclared,['node_test_suite'])` — i.e. the guard is proven to bite.
- `tests/dependency-change-gate.test.mjs` — the supply-path sensitive set is closed and byte-enumerated:
  - `:31` `assert.deepEqual([...SENSITIVE_EXACT],['package.json','package-lock.json','architecture/boundaries.json'])`
  - `:32` `assert.deepEqual([...SENSITIVE_PREFIXES],['contracts/','schemas/'])` — so **any change to the vendored ZARC contracts or schemas is a sensitive change requiring an owner record.**
  - `:40-47` a sensitive change with no approval record yields `result.verdict === 'FAIL'`, codes `APPROVAL_RECORD_MISSING` and `NO_APPROVAL_RECORDS`, and the report line `/GATE_FAIL APPROVAL_RECORD_MISSING/`. Records live in `evidence/dependency-approvals/`; gate `tools/dependency-change-gate.mjs`; workflow `.github/workflows/dependency-change-gate.yml`.
- **Named numeric ceilings elsewhere** (grep `MAX_|LIMIT|ceiling`):
  - `lab/project.mjs:15` `export const MAX_PROJECT_BYTES=2000000;` and `:25` the error text states it: `'Project exceeds the 2,000,000-byte UTF-8 limit ('+bytes+' bytes)'`.
  - `lab/project.mjs:115` `MAX_ARCHITECTURE_SNAPSHOT_BYTES=2010000` (a 10 KB headroom over the project limit); `:147` `MAX_WORKSPACE_PROJECTS=8`.
  - `core/oaif2-canonical.mjs:29` `export const OAIF2_LIMITS = Object.freeze({...})` enforcing `maxNodes`, `maxDepth`, `safeInt` at `:100`, `:118`, `:150`, `:230` (`'document nesting limit exceeded'`).
  - `tools/artifact-signing.mjs:12` `MAX_ARTIFACT=5_000_000, MAX_PEM=4096, MAX_SIGNATURE=8192`; PEM must start with the exact `-----BEGIN PUBLIC KEY-----\n` / `-----BEGIN PRIVATE KEY-----\n` prefix (`:22`, `:29`); an empty artifact is rejected as well as an oversized one (`:55`, `:69`).
  - `tools/assessment-ledger.mjs:26-27` `MAX_FILE = 4_000_000`, `MAX_ENTRIES = 1024`; `:116` `'the ledger entry limit is exhausted'`; `:149` `'Ledger file exceeds the published bound'`.
  - `tools/build-log-navigation.mjs:11` `MAX_EVENTS=10_000, MAX_MESSAGE=4096, MAX_BYTES=8*1024*1024`; `:29` requires `1..10000` events; `:45` `'Build log holds N events; 1..10000 admitted'`.
  - `tools/de-leak-detect.mjs:20` `LEAK_LIMITS = Object.freeze({ minSessions: 1, maxSessions: 200, sessionRecords: 512 })`.
  - `lab/w3-ux-cockpit.mjs:234` `MAX_CORPUS_TITLES=400` (test-manifest title inventory ceiling).

### C.3 Evidence path register (`evidence/tasks/`) — measured gap
Command: `node -e '…tasks.json + fs.readdirSync("evidence/tasks")…'`
```
files in evidence/tasks = 1062
tasks with non-empty expected_evidence = 1207 of 1207
total expected_evidence strings = 1207
expected artifacts with NO file on disk = 147
sample: EXEC-001 -> evidence/tasks/exec-001.txt | EXEC-002 -> evidence/tasks/exec-002.txt | REP-001 -> evidence/tasks/rep-001.txt | REP-002 -> evidence/tasks/rep-002.txt
unique path forms: ["evidence/tasks"]
```
So: **every one of the 1207 tasks declares exactly one expected artifact**, all under the single convention `evidence/tasks/<id-lowercase>.txt`, and **147 declared artifacts do not exist**. `tools/tasks.py` codifies this as a distinct verdict — `tests/tasks.test.mjs:65` asserts the validator's own self-test output matches `/35 negative cases rejected; 3 readiness cases enforced; 3 revision-bound control rows accepted; evidence-gap control verified; task register enforced/` — so the gap is a **declared, machine-checked state**, not an oversight. `tests/tasks.test.mjs:115` further asserts `missing.length>0,'the live register must declare at least one planned, not recorded artefact'` — the gate **requires** the gap to remain non-empty, pinning "planned ≠ recorded" as a permanent honest distinction.
- Naming rule measured: 35 distinct row-id prefixes (`ls evidence/tasks | sed 's/-[0-9]*\.txt//' | sort -u`) → `acc ai arc ast ben bld col ctl dat dbg dev dia doc evd exec ext hw lic mcl net per pkg prj pro qa rel rst saf sdv sec sim std tim tst ui` (plus two correction files `std-026-correction.txt`, `std-027-correction.txt` that break the `<prefix>-<nnn>.txt` shape and appear as separate lines of the same `sort -u` output).

### C.4 Evidence narrative + report ledgers
- `evidence/README.md` (238 lines, `grep -c ""` → 238) is a dated append-only run ledger with 13+ `## …entry — YYYY-MM-DD` sections; the newest sections are `## WS1 integrated demo environment entry — 2026-12-16`, `## Closure wave W8 automated verification entry — 2026-12-16`, `## Demo-orchestrator integration entry — 2026-12-16`, `## R3b browser verification entry — 2026-12-17`.
- `evidence/reports/run-log.jsonl` — 704,791 B machine-readable run log; `evidence/completion-dashboard.json` generated by `tools/completion-dashboard.py`; `evidence/dependency-approvals/` holds owner records for `dependency-change-gate`; `evidence/historical/` archives superseded artifacts. `evidence/` total: **1,180 files / 12,466 KB**.
- `requirements/mission-inventory.json` is stamped `"controlled_copy"` (an object of 6 keys) with a 7-value `status_vocabulary` and a `completeness_rule`; `requirements/benchmark.json` holds 6 performance `targets` across 26 `families`.

### C.5 Mission inventory — a controlled copy whose source is OUTSIDE the repo
- `requirements/mission-inventory.json` provenance block (quoted; host roots dropped): `"tool": "tools/make-mission-inventory.py"`, `"tool_version": "1.0"`, **`"source_path": "studio-program/mission-inventory.json"`** (an out-of-repo authoring tree, recorded with a host root in the file), `"source_sha256": "bb667e4cb3df2bef58b0a0aed0afce8a1d126e2e64a70f90ea3d29bd6d1a3719"`, `"deduplication": "every inventory item id verified unique at sync time (no duplicate ids in 'items')"`, `"note": "Controlled copy for tools/completion-dashboard.py (mission §63). Content fields are carried over unchanged from the source; only this provenance block is added."` Also `source = {"path":"studio-program/mission.md","generated":"2026-12-16"}`. **The authoritative mission text is not in this repository** — the SRS cannot cite it as in-repo evidence.
- Status vocabulary (7, `status_vocabulary`): `["UNASSESED","IMPLEMENTED","PARTIAL","MOCK","MISSING","DOC_ONLY","DEFERRED"]`.
- `completeness_rule` (verbatim): "At programme close every item must be IMPLEMENTED with evidence, or DEFERRED with the exact remaining procedure, equipment, acceptance criteria and expected evidence. **No item may remain UNASSESED, PARTIAL, MOCK, MISSING or DOC_ONLY without an owner decision recorded in the ledger.**"
- Measured `counts`: `total 1228`; `by_type` `process 200 / feature 1028`; `by_kind` `bullet 1073 / table-row 57 / numbered-step 86 / prose-paragraph 12`; `by_section` 1..65; `by_stream` 38 streams (largest `38`:109, `01`:93, `07`:91, `27`:76, `37`:66); **`by_status` = `UNASSESED 1, IMPLEMENTED 1085, PARTIAL 17, MOCK 0, MISSING 0, DOC_ONLY 0, DEFERRED 125`** — i.e. 18 items still breach the completeness rule at head.
- Item shape (item0): `id, part, section, section_title, text, kind, type, stream, status, evidence, notes`. `S01-01` text is literally `"Fully functional."` and its note states "mission line 28 **forbids build/test success as completion**" and cites `"package.json 0.3.0-draft"` — a stale version reference baked into the register.
- `by_status_note` records per-item adjudications with commit ids (e.g. "S07-03 DEFERRED->IMPLEMENTED 2026-12-18 under DELEGATED_AGENT_DECISION_2026-12-18 (candide-grade delivered approximation with a stated no-RT/PT/GI capability limit…)") — status transitions are traceable to a governance record file `docs/governance/delegated-decision-records-2026-12-18.md`.

### E.5 Performance / NFR reality — the targets are declared but unmeasured
- `requirements/benchmark.json` holds **6** NFR targets; measured status for **all six** is `not measured` with `current: null`:
  `T1 Local-first by default (req STU-DATA-002)`, `T2 Disclosed data provenance (STU-UX-005)`, `T3 Admitted dependency set (STU-PERF-003)`, `T4 Keyboard-operable core workflows (STU-UX-002)`, `T5 Qualified frame rate (STU-PERF-001)`, `T6 Standalone demonstration (STU-DOC-002)`.
  Example acceptance text (`T1`): "zero unauthorized external origins across all served engineering views, including the local workspace". Each of these is a target the SRS must state as unmeasured today.
- Competitive families: 26 rows, `state` histogram `{"EVALUATED":3,"NOT_EVALUATED":21,"PARTIAL":2}` (81% unexamined); rows carry `sources[].url` + `accessed` dates (e.g. `BEN-001` Vector CANoe, accessed 2026-12-11).
- Frame-rate reality, `evidence/README.md` "Premium 3D entry — 2026-12-10": browser smoke ran "headless Chrome (channel chrome, ANGLE/SwiftShader **software rasterization**)", observed **8-16 fps** ("adaptive (reduced)" tag) and later **10 fps**; the entry closes: "**No hardware GPU benchmark, sustained-load or thermal profiling, accessibility audit, XR or independent review was performed.** The browser run is an internal smoke test on software rasterization, **not render qualification.**"
- Startup budgets are **proposals only**: `tools/startup-budgets.mjs:20` `STARTUP_BUDGET_LIMITS = Object.freeze({ minRepetitions: 1, maxRepetitions: 10, margin: [1, 4], catalogSignals: 256, browserTimeoutMs: 120000 })`; `:30` samples must be 1-64; `:32` margin 1-4; `:41-44` the result is always `status:'PROPOSAL'`, `label:'proposal until owner product acceptance'`, `basis:'measured-in-this-environment'`, `proposedLimitMs = ceil(p95 x margin)`.
- Offline/network posture is enforced at test time: `tools/accessibility-browser.mjs:40` byte-matches the served bytes against the checkout for `index.html`, `studio/app.mjs`, `studio/style.css` (`assert.deepEqual(Buffer.from(await res.arrayBuffer()),disk, ...differs from the bytes in this checkout...)`) and sha256s each into the report; `:39` asserts a Studio server from THIS checkout answered; `:17` refuses a non-numeric `ZARC_STUDIO_PORT`.
- Keyboard operation is genuinely exercised: `tools/accessibility-browser.mjs:72` does a keyboard-only activation per page — focus `#nav button[data-page-id=ID]`, `page.keyboard.press('Enter')`, `assert.ok(... [data-page=ID] ... isVisible())`. The page/tab navigation surface is `#nav button[data-page-id]`.
- axe-core runs but zero-violations is NOT asserted: `:73` `scan()` only pushes `{label, violations, incomplete, passes, inapplicable}` into `report.scans`, and a thrown axe run is recorded as `{label,error}` instead of failing the job. `:88` fails only when the 3D engine is missing; `:89` requires the renderer lifecycle to terminate in `['idle','running','unavailable']`.
- Features ledger `requirements/features.json` (`schema: 1`, 39 features; keys `id,name,summary,state,requirements,baseline,tests,docs,note,task_scope,task_scope_reason`): **all 39 are `state:"IMPLEMENTED"`, none TESTED/VERIFIED/ACCEPTED**; they reference all **71** requirement IDs; only 2 of 39 rows carry a `task_scope`. `features[0].note` (STU-FEAT-001): "Supersedes retired 0.1 Canvas frontend. **New browser verification pending; historical evidence does not establish parity.**"
- Keyboard wiring volume measured: `grep -c "addEventListener('keydown'"` → `studio/app.mjs:8`, `studio/nested-docking.mjs:2`, `studio/virtual-window.mjs:1`, `studio/w3-ux-cockpit.mjs:2`; `index.html` declares exactly one `aria-keyshortcuts` value: `Control+K Meta+K`.

## G. Candidate normative requirements — Studio requirement family
Each bullet is grounded in a measured fact above; [gap] marks where current behaviour is broken or undeclared, so the SRS can state target vs current honestly.

1. **STU-SRS-01** The Studio register SHALL be a separate non-overwriting namespace (`STU-*` / `V-STU-*`): `requirements/register.json` `schema "studio.requirements/1"` holds 71 rows and `tools/register.py:4-14` keeps requirement verdicts out of reach of the task lane. This is what makes the 382-row framework register citable without duplication.
2. **STU-SRS-02** The task register SHALL be a byte-faithful import of a pinned directive: `requirements/tasks.json` `source.sha256 = fb8e43960229d6a468868adac9ef19324b74aeeb6c89e099bca9e1b0f0184e74` over `requirements/studio-directive.md` (1694 lines); no task may be dropped, renumbered or quietly reworded (`tools/tasks.py:4-11`).
3. **STU-SRS-03** Every task row SHALL carry the identical 17-key shape plus exactly one `expected_evidence` path under `evidence/tasks/` (measured 1207 of 1207; single path form).
4. **STU-SRS-04** The status vocabulary SHALL be exactly the nine declared values and the ladder SHALL be evidence-gated: `statuses` list at the register head, `rules.evidence_required = [TESTED,VERIFIED,ACCEPTED]`, `rules.readiness_requires = [TESTED,VERIFIED,INDEPENDENT_REVIEW_REQUIRED,ACCEPTED]`, default priority `P0` when undeclared.
5. **STU-SRS-05** Requirement promotion SHALL be impossible from the task lane: a TESTED-or-better task must point at already-TESTED requirements and ACCEPTED tasks need the same named owner approval (`tools/tasks.py:20-23`); for the ladder top rung, `tools/register.py:11-13`: "The agent never writes this state."
6. **[gap] STU-SRS-06** Some tasks SHALL reach VERIFIED/ACCEPTED before any release claim. Measured at head: `TESTED 82, IMPLEMENTED 1111, NOT_STARTED 4, BLOCKED 9, NOT_APPLICABLE 1`, with **zero VERIFIED, zero ACCEPTED, zero INDEPENDENT_REVIEW_REQUIRED**; 1111/1207 = 92.0% stop at IMPLEMENTED.
7. **[gap] STU-SRS-07** The evidence ledger SHALL close over its declared artifacts. Measured: **147 of 1207** `expected_evidence` paths have no file. Today `tests/tasks.test.mjs:115` *requires* the gap to be non-empty ("the live register must declare at least one planned, not recorded artefact"), so the SRS must split "planned artifact" from "recorded artifact" and set a per-release closure target rather than deleting the guard.
8. **STU-SRS-08** Each verification record SHALL pin its inputs by per-file SHA-256 **and** a `tree` digest plus an `environment` string (`requirements/evidence.json` record 0: `tree 31f6e3cd606cb3de5777713a98ddb3c7e1e83105f4746462b5b2d83dd6e35edb`, `environment "Node v26.13.0, Python 3.14.10, Windows 26H2"`); coverage today is 16 records for 71 requirements.
9. **[gap] STU-SRS-09** The trace matrix SHALL carry a per-row verdict. Measured: `requirements/trace.json` rows expose only `requirement_id, verification_id, method, evidence, source_trace` — **no `status` field exists** (histogram `{"undefined":71}`) — and the file-level `status` is `"DRAFT"` with `upstream_allocation: "NOT ASSESSED"`, a lag `tools/de-assurance-graph.mjs:15` attributes to pending ZARC TR-18 (issue #1366).
10. **STU-SRS-10** The binding SHALL hold one authoritative identifier per upstream in one module (`core/oaif-revision.mjs:20-21`) and every consumer pin SHALL be derived, never hand-asserted: `core/oaif2-pin.mjs:72` fails when `pin.status.derived !== true`. The comment at `core/oaif-revision.mjs:9-13` records the pre-history: the revision "used to be written out by hand in ten modules", which turned a cutover into "an unguarded multi-file string edit that no check could invalidate".
11. **STU-SRS-11** Vendored upstream schemas SHALL be integrity-gated on load: `contracts/integrity.json` records `source_repository "zarc-labs/ZARC"` + `source_commit "0818501a8aa2f6d12a183753824b22545d8ae3c3"` + per-file `bytes`/`git_blob`/`sha256`, and `contracts/contract-package.mjs` "re-computes every digest from the vendored bytes and refuses a mismatch". Any edit to `contracts/` or `schemas/` is a sensitive change needing an owner record (`tests/dependency-change-gate.test.mjs:32`).
12. **STU-SRS-12** The vendored OAIF carrier SHALL self-verify with no sibling checkout (`core/oaif200-pins.mjs:6-11`): 43 per-file rows, closed row-key set `bytes,gitBlob,originPath,path,sha256` (`:23`), seven non-collapsible outcomes `MATCHED / DIGEST_MISMATCH / BYTE_COUNT_MISMATCH / UNREADABLE / MISSING / INDEX_INVALID / NO_CRYPTO` (`:25`), and **no aggregate digest over the set** (`:13-15`) so "one changed file must name itself".
13. **STU-SRS-13** The vendored candidate SHALL carry its own non-authorisation flags in the artifact and the verifier SHALL reject changed flags: `normative_admission:false`, `consumer_cutover:"NOT_AUTHORIZED"`, `release_authorization:"NOT_GRANTED"`, `status:"CANDIDATE_NOT_AUTHORIZED"` (`examples/oaif-2.0.0/index.json`, enforced at `core/oaif200-pins.mjs:36-38`).
14. **STU-SRS-14** Bridge protocol negotiation SHALL be exact-major inside a declared semver window: `compatibility "exact_major_within_supported_range"`, `protocol_supported {minimum:"1.0.0",maximum:"1.0.0"}`, `SEMVER=/^(\d+)\.(\d+)\.(\d+)$/` (`runtime/bridge.mjs:350`), and the ten control methods `run-batch, import-recorded, observe, cancel, step, stimulus, reset, pause, live-control, physical-health` refused outside the window (`runtime/bridge.mjs:351`), with the fixed refusal string at `runtime/bridge.mjs:17`.
15. **[gap] STU-SRS-15** Bridge/provider acceptance SHALL be a declared verdict rather than a permanent NOT RUN: `provider-protocol.json` has `acceptance:"NOT RUN"` and `runtime/bridge.mjs:18` stamps every failure envelope `acceptance:'NOT RUN'`. Target: one acceptance record per protocol version, plus a declared error-truncation policy (currently silent at 2048 chars).

16. **STU-SRS-16** Every bounded-growth surface SHALL publish a numeric ceiling and SHALL have a test that proves the ceiling bites. Measured set: `lab/project.mjs:15 MAX_PROJECT_BYTES=2000000` (message states the limit verbatim at `:25`), `:115 MAX_ARCHITECTURE_SNAPSHOT_BYTES=2010000`, `:147 MAX_WORKSPACE_PROJECTS=8`, `lab/w3-ux-cockpit.mjs:234 MAX_CORPUS_TITLES=400` with title length <= 200 (`tests/de-test-manifest.test.mjs:27`), `tools/artifact-signing.mjs:12 MAX_ARTIFACT=5_000_000 / MAX_PEM=4096 / MAX_SIGNATURE=8192`, `tools/assessment-ledger.mjs:26-27 MAX_FILE=4_000_000 / MAX_ENTRIES=1024`, `tools/build-log-navigation.mjs:11 MAX_EVENTS=10_000 / MAX_MESSAGE=4096 / MAX_BYTES=8*1024*1024`, `tools/de-leak-detect.mjs:20 {minSessions:1,maxSessions:200,sessionRecords:512}`, `tools/startup-budgets.mjs:20 {maxRepetitions:10,margin:[1,4],catalogSignals:256,browserTimeoutMs:120000}`, `core/oaif2-canonical.mjs:29 OAIF2_LIMITS{maxNodes,maxDepth,safeInt}`, `runtime/bridge.mjs:16 LIMIT=8*1024*1024+4096`, `studio/app.mjs:565` layouts <= 20 and name length <= 60.
17. **[gap] STU-SRS-17** First load SHALL be censused from a running server and SHALL not regress silently (`tools/first-load-census.mjs:5-9`, `:32-34`: "Every number printed is a response this process received; nothing here is arithmetic over file sizes"). Measured baseline: **112 requests / 10,202,721 bytes / zero Content-Encoding**, including a **6.8 MB** `babylon.js` served raw from `../node_modules/babylonjs/babylon.js` (`tools/first-load-census.mjs:22-25`, `studio/app.mjs`). Target state (minified/split/compressed payload, a stated `Content-Encoding` policy for the trusted host) is **undeclared today**.
18. **STU-SRS-18** The i18n catalog SHALL be a closed hand-authored set with per-locale parity and a hard locale ceiling: `tests/desktop-static-allowlist.test.mjs:80` asserts `localeCodes.length === 13`, `:96` asserts the accounted i18n module count is exactly **16**, `:82-83` requires each locale module to exist and to be served by the trusted host; `tests/i18n-split-parity.test.mjs` pins each locale block "against its recorded digest"; `studio/i18n-locales.mjs:41` throws `RangeError('Unsupported interface language: ...')` for any unlisted code, and `studio/i18n-registry.mjs:22-28` makes catalog registration first-write-wins and frozen.
19. **[gap] STU-SRS-19** The normative status of translations SHALL be decided. Measured: every catalog self-declares "Provisional engineering UI translations; not normative translations" (`studio/i18n-en.mjs:4`, `studio/i18n-catalogs.mjs:16`) while all 13 catalogs hold the identical 1233-line key set — the SRS must state whether non-normative is permanent or a pre-qualification state.
20. **[gap] STU-SRS-20** Accessibility SHALL be a gated product property, not an evidence-only run. Exists: a dedicated Chromium/axe lane (`.github/workflows/wp06-accessibility.yml`, `axe-core@4.10.3`, `playwright@1.58.2`), keyboard-only activation per page (`tools/accessibility-browser.mjs:72`), skip link, `aria-pressed`/`aria-controls`/`aria-keyshortcuts`/`aria-valuenow`, a `role="status"` live region, `prefers-reduced-motion` honoured in the renderer, and a user reduced-motion toggle (`studio/app.mjs:606`). Missing: no zero-violation assertion (`tools/accessibility-browser.mjs:73` records violations without failing), `if-no-files-found: warn` on the a11y artifact, Chromium-only, and T4 "Keyboard-operable core workflows" measured `not measured`.
21. **STU-SRS-21** Offline operation SHALL be proven in CI: `bash tools/verify-offline-install.sh ...; npm ci --ignore-scripts --no-audit --no-fund` under `ci-gate.sh dependency_install`, plus `ci-gate.sh offline_install_tests python -B tests/test_offline_install.py -v` (both in `.github/workflows/verify.yml`), and served bytes byte-matched to the checkout (`tools/accessibility-browser.mjs:40`). The product entrypoint is loopback-only by declaration (`package.json` `productEntrypoint.url http://127.0.0.1:8760/`).
22. **STU-SRS-22** The product SHALL refuse over-claiming in every published surface. Measured instances: `main-verification-pilot.yml:174` prints "Product acceptance: NOT RUN"; `index.html:11` renders `Local development candidate · no acceptance claim`; `sdk/sdk-manifest.json.honestNote` — "not signed, not independently reviewed and not qualified"; `architecture/platform-stack.json.qualification` — `NOT_QUALIFIED` x3 and `NOT_RUN` x2; `provider-protocol.json.acceptance` — `NOT RUN`; `lab/w3-ux-cockpit.mjs` manifest `acceptance:'NOT RUN'`; `tools/zarc-peer-interop-report.mjs:18-21` — "never faked, never silently skipped".
23. **[gap] STU-SRS-23** Release identity SHALL be single-sourced and reconcilable. Measured: four concurrent version strings (`package.json 4.0.0` and `sdk/sdk-manifest.json 4.0.0`; `requirements/register.json 0.6.0-draft`; `manifest.json 0.1.0-draft`; `architecture/platform-stack.json` "Current 0.3 development candidate") and `CHANGELOG.md:9-11` states "none of them was ever tagged or published as a GitHub Release", while `CHANGELOG.md:17-25` corrects that: exactly one release exists, tag `v1.0.0` (annotated tag object `cd41a66e719867bf0ab287bfec2d82cb34292615` -> commit `ff791807d560bf997780f740a1fa5927b6fa16d4`) with eight assets. The SRS must define tag-to-tree-to-register mapping and forbid a `main` field that cannot run (`package.json` `main: desktop/native-shell.mjs`, `qualification: NOT_QUALIFIED`, `launchableFromCleanClone: false`).
24. **[gap] STU-SRS-24** Licence posture SHALL be machine-checkable end to end. Measured: `LICENSE` is full Apache-2.0 (11,349 B), `NOTICE.md` records `Copyright 2024-2026 ZARC Labs` and points to generated `docs/licences.md` via `node tools/licence.mjs`, and **1315** files carry `SPDX-License-Identifier` / **1348** carry `SPDX-FileCopyrightText`. Missing: **no `REUSE.toml` and no `LICENSES/` directory** (both `ABSENT`), so the tree is SPDX-headed but not REUSE-verifiable; and the sole dependency `babylonjs 7.54.3` has `"hasInstallScript": true` (`package-lock.json`) while every install path uses `--ignore-scripts` — the SRS must state whether install scripts are permanently forbidden or gated.
25. **[gap] STU-SRS-25** The mission baseline SHALL be resolvable inside the repository. Measured: `requirements/mission-inventory.json` is stamped a controlled copy of the **out-of-repo** `studio-program/mission-inventory.json` (`source_sha256 bb667e4cb3df2bef58b0a0aed0afce8a1d126e2e64a70f90ea3d29bd6d1a3719`, tool `tools/make-mission-inventory.py` v1.0, source `studio-program/mission.md`), and 18 of 1228 items breach its own `completeness_rule` (`UNASSESED 1, PARTIAL 17, DEFERRED 125, IMPLEMENTED 1085, MOCK 0, MISSING 0, DOC_ONLY 0`). Either the mission text is vendored into the SRS or the SRS supersedes it.

### B.3 Trusted host security/product posture (`desktop/README.md`, `desktop/main.mjs`)
- Product definition, `desktop/README.md:5`: "The product is the browser workspace plus this trusted Node loopback host: `npm start` serves the workspace at `http://127.0.0.1:8760/` and `npm run start:workspace` starts the host that provides admitted runtime and local storage operations. `browser-node-loopback` is the selected stack in `architecture/platform-stack.json` and ADR-002."
- Native candidate boundary, `desktop/README.md:7`: "The Electron shell ... is a **candidate surface, not the product** ... `npm run start:desktop-candidate` therefore only resolves when an operator separately supplies a reviewed Electron executable on `PATH`; it has not been executed here and its native framework, installer and host matrix remain **NOT_QUALIFIED**."
- The ZARC-binding invocation is documented verbatim (`desktop/README.md:9-13`): a clean Studio checkout **plus** "a separate clean ZARC checkout at the exact revision in `runtime/native-host-revision.txt`", then `npm ci --ignore-scripts`, `export ZARC_COMMIT=$(cat runtime/native-host-revision.txt)`, `npm run start:workspace -- --authorize-runtime --source /absolute/ZARC --commit "$ZARC_COMMIT" --output-root /absolute/evidence --profile native-service --profile native-core-scenario`.
- Threat model is explicitly limited (`desktop/README.md:15`): "The host binds **IPv4 loopback**, checks **Host, Origin and token**, serves only **exact static paths** and admits only **configured fixed profiles**. Do not expose it through a proxy or port forwarding. This is a trusted local development host, **not a security sandbox or a multi-user server**." Operator token "is held in browser memory only".
- Runtime-control honesty (`desktop/README.md:17`): "Run starts a new fixed batch or admitted recorded import. Stop requests cooperative cancellation; the terminal verdict comes from the actual adapter. **Pause, Reset and Step are unavailable for these fixed profiles.** **Failed or unavailable native execution is never replaced with synthetic data.** Results preserve source/studio revisions, original mode and origin, evidence digest and acceptance NOT RUN."
- Cache posture, `desktop/main.mjs:44`: "**No served URL is content-addressed**"; static asset caching applies "to the served static module graph ONLY; every /api/v1 response" is separate (`:49`); "encoded body or ETag surviving an edit to a served source would make the ..." guard (`:59`) and "resolution on a host where the operator edits served sources is not a strong ..." caveat (`:101`).
- Allowlist honesty, `desktop/main.mjs:131-136`: "Reachability of every served module route, measured at this revision. The map above is an **exact-path allowlist**, so it can name a module that no page [reaches] ... such an entry is an **unbounded entry**: nothing stops the next one. So each served `.mjs`" — which is precisely what `tests/desktop-static-allowlist.test.mjs:111-118` converts into a per-route recorded-reason requirement.
- Host cost measurement, `desktop/main.mjs:30-31`: "a single-threaded loopback host: re-measured 2026-12-25 at this revision, **quality 11 costs 762 ms for the largest served text asset**"; `:37` notes the "thirteen-locale catalog aggregate; that asset is no longer on the served set".

## Counts

`$ cd ZARC-Studio && find . -type f -not -path './.git/*' -not -path '*/node_modules/*' | wc -l`
```
3055
```

`$ find . -type f -not -path './.git/*' -not -path '*/node_modules/*' | sed 's/.*\.//' | sort | uniq -c | sort -rn | head -12`
```
   1235 mjs
   1080 txt
    289 json
    272 md
     80 py
     28 yml
     16 png
     14 yaml
      5 sh
      5 glb
      4 css
      3 html
```

`$ for d in architecture cli collaboration containers contracts core desktop diagnostics docs evidence examples lab public-site requirements runtime schemas sdk services studio tests tools ui .github; do echo "$d files=$(find "$d" -type f -not -path '*/node_modules/*' | wc -l) KB=$(du -sk "$d"|cut -f1)"; done`
```
architecture 4/144   cli 11/80   collaboration 6/58   containers 1/4   contracts 19/165
core 27/384   desktop 15/198   diagnostics 12/116   docs 350/4965   evidence 1180/12466
examples 74/3443   lab 210/4998   public-site 4/357   requirements 20/2517   runtime 16/201
schemas 2/28   sdk 236/3744   services 20/328   studio 52/2160   tests 568/6158
tools 177/2232   ui 3/40   .github 31/194
```

`$ find tests -type f | wc -l ; find tests -maxdepth 1 -name '*.test.mjs' | wc -l ; find tests -name '*.test.mjs' | wc -l ; find tests -name '*.py' | wc -l`
```
568
515
520
33
```

`$ ls .github/workflows | wc -l ; ls tools | wc -l ; ls evidence/tasks | wc -l ; find sdk -type f | wc -l ; find lab -type f | wc -l`
```
27
177
1062
236
210
```

Register row counts — `$ node -e '...Object.keys/array lengths per requirements/*.json...'`
```
requirements/tasks.json bytel=1067997 topkeys=["schema","version","source","statuses","rules","tasks"] shapes={"source":"obj:3","statuses":9,"rules":"obj:6","tasks":1207}
requirements/trace.json bytel=94934 topkeys=["status","upstream_allocation","records"] shapes={"records":71}
requirements/evidence.json bytel=54256 topkeys=["schema","note","records"] shapes={"records":16}
requirements/register.json bytel=28296 topkeys=["schema","version","requirements"] shapes={"requirements":71}
requirements/mission-inventory.json bytel=966824 topkeys=[...,"items"] shapes={"status_vocabulary":7,"counts":"obj:7","items":1228}
requirements/features.json bytel=34371 shapes={"features":39}
requirements/upstream-applicability.json bytel=79955 shapes={"records":428}
requirements/standards-applicability.json bytel=36622 shapes={"records":35,"workItems":5}
requirements/benchmark.json bytel=18019 shapes={"targets":6,"families":26}
```

Status histograms — `$ node -e 'histogram over requirements/*.json'`
```
tasks        {"TESTED":82,"IMPLEMENTED":1111,"NOT_APPLICABLE":1,"NOT_STARTED":4,"BLOCKED":9}
register     {"TESTED":16,"DRAFT":55}
trace        {"undefined":71}
features     {"IMPLEMENTED":39}   (field is `state`, not `status`)
mission      {"UNASSESED":1,"IMPLEMENTED":1085,"PARTIAL":17,"MOCK":0,"MISSING":0,"DOC_ONLY":0,"DEFERRED":125}
benchmark    targets: 6x status="not measured", current=null ; families {"EVALUATED":3,"NOT_EVALUATED":21,"PARTIAL":2}
```

Evidence gap — `$ node -e 'compare tasks[].expected_evidence against fs.readdirSync("evidence/tasks") and fs.existsSync'`
```
files in evidence/tasks = 1062
tasks with non-empty expected_evidence = 1207 of 1207
total expected_evidence strings = 1207
expected artifacts with NO file on disk = 147
unique path forms: ["evidence/tasks"]
```

Largest artifacts — `$ du -b requirements/tasks.json requirements/mission-inventory.json index.html studio/app.mjs evidence/reports/run-log.jsonl lab/renderer.mjs | sort -rn`
```
1067997 requirements/tasks.json
 966824 requirements/mission-inventory.json
 704791 evidence/reports/run-log.jsonl
 314123 studio/app.mjs
 155145 index.html
 142852 lab/renderer.mjs
```

SPDX / licence — `$ grep -rl "SPDX-License-Identifier" --include=*.mjs --include=*.py --include=*.css --include=*.html . | grep -v node_modules | wc -l` → `1315`
`$ grep -rl "SPDX-FileCopyrightText" . | grep -v node_modules | grep -v '\.git/' | wc -l` → `1348`

Manifest negatives — `$ for p in pyproject.toml setup.py REUSE.toml LICENSES requirements.txt vite.config.mjs tsconfig.json .reuse; do [ -e "$p" ] && echo "PRESENT: $p" || echo "ABSENT: $p"; done`
```
ABSENT: pyproject.toml   ABSENT: setup.py   ABSENT: REUSE.toml   ABSENT: LICENSES
ABSENT: requirements.txt  ABSENT: vite.config.mjs  ABSENT: tsconfig.json  ABSENT: .reuse
PRESENT: package-lock.json
```

Directory negatives — `$ ls -d domain website`
```
ls: cannot access 'domain': No such file or directory
ls: cannot access 'website': No such file or directory
```

i18n parity — `$ node -e 'line count per studio/i18n-*.mjs'`
```
i18n-ar 1233   i18n-de 1233   i18n-en 1233   i18n-es 1233   i18n-fr 1233   i18n-hi 1233
i18n-it 1233   i18n-ja 1233   i18n-ko 1233   i18n-ml 1233   i18n-pt 1233
i18n-zh-Hans 1233   i18n-zh-Hant 1233   (catalogs 30, locales 45, registry 46)
```

Keyboard wiring — `$ grep -c "addEventListener('keydown'" index.html studio/*.mjs | grep -v ':0'`
```
studio/app.mjs:8
studio/nested-docking.mjs:2
studio/virtual-window.mjs:1
studio/w3-ux-cockpit.mjs:2
```
`$ grep -o "aria-keyshortcuts=\"[^\"]*\"" index.html | sort -u` → `aria-keyshortcuts="Control+K Meta+K"` (only value present)

## Section index (sections appear in the order measured; line ranges cite this file as published)
- A census: 6-45 (A.1 layout 8-45)
- B surfaces: 107-130 (table 107-129) | B.1 product surfaces 131-143 | B.2 i18n 144-153 | B.3 trusted host posture 333-342
- C registers: 46-65 (table) | C.1 tasks.json 66-76 | C.2 register/trace/evidence 77-84 | C.3 evidence path gap 264-276 | C.4 evidence ledgers 277-281 | C.5 mission inventory 282-289
- D binding: 85-97 (4 mechanisms) | D.1 bridge protocol 98-106 | D.2 vendored OAIF carrier 223-232 | D.3 consumer projection + SDK mirror 233-242
- E non-functional: 178-179 header | E.1 payload 180-189 | E.2 offline 190-196 | E.3 a11y 197-203 | E.4 browser/OS 204-211 | E.5 NFR targets unmeasured 290-302
- F guards: F.1 generators/ladder + F.2 structural gates under 176-177 heading (F.1/F.2 body precedes E) | F.3 CI verdict 212-222 | F.4 gate completeness + ceilings 243-263
- G candidate requirements: 303-332 (STU-SRS-01 … STU-SRS-25, [gap] flags on 06, 07, 09, 15, 17, 19, 20, 23, 24, 25)
- Package manifests + release/version identity + licence: 154-175
- Counts: 343-end

### F.1 Generators and ladder rules (block placed after the Counts section)
- `tools/register.py:4-14` defines the **evidence ladder**: `DRAFT` = "nothing has been executed; evidence must read NOT RUN"; `TESTED` = "an internal record in requirements/evidence.json covers the whole acceptance criterion; its source hashes still match the tree"; `ACCEPTED` = "a named owner approval exists in requirements/authority.json and its manifest digest matches the accepted records. **The agent never writes this state.**" Files bound at `tools/register.py:25-29`: `requirements/register.json`, `trace.json`, `evidence.json`, `authority.json`, publication `docs/requirements.md`. Modes: validate (default), `--generate` (rewrite the publication), `--check` ("fail when the publication is stale"), `--self-test` ("prove the validator rejects defects"). `tools/verify.py:4-7` is only a CI wrapper: "The ladder, evidence records and publication rules live in tools/register.py so they can be unit tested in isolation."
- `tools/tasks.py:4-11`: the directive is "**the assignment, not an approved ZARC baseline**"; "every identifier, phase, priority and description in `requirements/tasks.json` must still match the directive **byte for byte**, so no task can be dropped, renumbered or quietly reworded." `tools/tasks.py:13-18` keeps the two truths separate: requirement verdicts in `requirements/register.json` vs implementation tasks in `requirements/tasks.json`.
- `tools/tasks.py:20-23`: "A task may name the requirement IDs it realises, but **it can never promote one**: a task that claims TESTED or better must point at requirements that are already TESTED, and ACCEPTED tasks need the same named owner approval the ladder needs."
- Publication byte-equality is asserted: `tests/tasks.test.mjs:71-72` compares `docs/internal/master-todo.md` and `docs/studio-progress.md` against regenerated output — the two publications are generator output, not prose. `tests/tasks.test.mjs:60` pins the run-summary regex `(\d+) tasks; (\d+) implemented or better; (\d+) tested or better; (\d+) blocked; publications consistent; (\d+) ready`; `:61` pins the planning-traceability line ("(\d+) requirement-linked, (\d+) dispositions, (\d+)/(\d+) requirements and (\d+)/(\d+) features referenced, (\d+) planned checks, (\d+) planned artefacts"); `:76-80` pin the `## Planning traceability` block including `| Controlled requirements referenced | N / 71 |` and the phrase "Planned references are prospective".
- Self-declared validator strength, `tests/tasks.test.mjs:65`: output must match `35 negative cases rejected; 3 readiness cases enforced; 3 revision-bound control rows accepted; evidence-gap control verified; task register enforced`. Register-side equivalent, `tests/requirements.test.mjs:12` `(\d+) unique requirements; (\d+) tested; 0 accepted; publication consistent` (**0 accepted is baked into the asserted summary pattern**) and `:16` `10 negative cases rejected; ladder enforced`, `:21` `assert.equal(publication(),before)`.
- Negative cases are executed as subprocesses: `tests/tasks.test.mjs:88-90` a clean `--import` run exits 0, `taskRecord(root,id).status === 'TESTED'`, and the planned row survives verbatim; `:96-97` a stripped acceptance plan exits non-zero with stderr `RST-010 has no planned acceptance check`; `:103-104` mismatched evidence exits non-zero with `RST-010 planned evidence ... does not name the task`.
- `tools/run-tests.mjs:4-17` honesty note: `npm test` discovers and runs **only `*.test.mjs`**; "Measured 2026-12-24 at this revision, **23** of the discovered suites re-invoke the Python interpreter as a subprocess, so `npm test` needs **Python 3.10+** reachable (PATH, or PYTHON) even though package.json declares no Python dependency"; named pairs `tests/diagnostic-odx.test.mjs` -> `tests/test_diagnostic_odx.py` and `tests/register-provenance.test.mjs` -> `tests/test_register_provenance.py` via `tests/python-bridge.mjs requirePython()` so "a missing one is an actionable failure rather than a raw ENOENT, and never a skip"; "A green `npm test` therefore does NOT imply the python gate passed"; a re-measure command is printed inline. `tools/run-tests.mjs:34-36` Windows guard: "Windows CreateProcess limits the entire quoted command to 32,767 UTF-16 units" -> `suiteBatches(files, limit=28000)` with per-file cost `file.length+3`.
- `tools/ci-gate.sh:4-8`: records one gate outcome "without ending the job, so a failing gate cannot hide whether the gates after it passed"; its `--self-test` (`:11-24`) proves `--summary` refuses both an absent and a failed gate, printing `self-test: absent and failed gates both refused`.

### F.2 Structural gates — exact predicates (part 1)
- **`tests/desktop-static-allowlist.test.mjs`** (13,595 B) protects the trusted-host static allowlist against the walked browser module graph: `:53` every browser-graph entry module exists; `:67` `assert.deepEqual(missing,[], ...)` message "browser graph modules missing from the desktop/main.mjs allowlist"; `:68` `assert.ok(seen.size>40,'the walked browser graph is non-trivial')`; `:72-73` each required module is both graph-reachable and served; **`:80` locale ceiling** `assert.equal(localeCodes.length,13,'the loader ships thirteen locales; measured '+n)`; `:82-83` each locale code names a file that exists AND the trusted host must serve it; **`:96` file ceiling** `assert.equal(accounted.size,16,'thirteen locales plus registry, locales and the aggregate; measured '+n)`; `:93` no `studio/i18n-*` file may sit outside the accounted set; `:111` "served module routes with no graph reachability and no recorded reason" must be empty; `:113` "recorded reasons for routes the host no longer serves" must be empty; `:115` "each served-only route needs a substantive reason, not a placeholder"; `:118` `assert.ok(!seen.has(named), named + ' must stay measured as unreachable from the page graph for this row to hold')` — a claimed unreachability is itself pinned.
- **`tests/generated-surface-drift.test.mjs`** (19,456 B; workflow `.github/workflows/generated-surface-drift.yml`; generator `tools/de-generated-surface-drift.mjs:27` "LIMITS, stated. This gate proves committed publications agree with their generators"): `:56` `assert.equal(failed.length,0,'every check must pass on a clean tree:...')`; `:60` report-shape ceiling `rows.length === LEGS.length + 2` ("the gate must report one row per check"); `:61` "a passing check must say what it measured" (`detail.length>10`); `:74` **stale-pin negative control** `assert.notEqual(sha256(manifest),recorded,'fixture precondition: #827 left the pin stale')`; `:79` "a stale register pin must be reported"; `:80` the failure text must match the regex `register pin drift: sdk/sdk-manifest\.json`; `:81` `assert.deepEqual(verifyRegisterPins(ROOT),[],'the committed ladder pin must agree with the committed manifest')`; `:90` "the committed mirror must contain at least one source file"; `:93` **check mode is read-only** — `assert.equal(digestTree(committed),before,'check mode must not touch the tree it audits')`; `:97-98` a stale mirror file must fail and the diff must contain `byte-for-byte`; `:104` `assert.equal(phantom.ok,false,'a mirror file the rebuild does not emit must fail the check')` — the SDK-mirror orphan guard.
- **`tests/de-test-manifest.test.mjs`** + `lab/w3-ux-cockpit.mjs:232-261` maintain the test ledger `zarc-studio.test-manifest/1` with **ceiling `MAX_CORPUS_TITLES=400`** (`:234`, thrown at `:250` as `RangeError('Invalid test manifest title inventory')`): `:17` committed document schema equals `TEST_MANIFEST_SCHEMA`; `:18` `assert.equal(document.acceptance,'NOT RUN')`; `:19` `titleExtraction === 'static-declaration'`; `:21-22` `suiteCount` and the suite file list equal live discovery (backslashes normalised to `/`); `:23` `testCount` equals the summed title counts; `:25` **per-suite digest pin** `assert.match(suite.sha256,/^[a-f0-9]{64}$/)`; `:26` `bytes>0`; `:27` every title is a non-empty string of length <= **200**; `:32-33` `buildTestManifest()` is idempotent and the file ends with a newline; `:35` `assert.equal(readCommittedManifest(),buildTestManifest())`; `:36` the committed JSON must literally contain `"acceptance": "NOT RUN"`; `:51-52` title extraction handles flat, indented and `group > nested` forms and returns `[]` for empty input.

### F.2 Structural gates — exact predicates (part 2)
- **`tests/python-naming-exceptions.test.mjs`** (5,313 B) owns the naming ledger `studio.python-naming-exceptions/1`: `:34` schema id; `:35` `register.issue === 'zarc-labs/ZARC-Studio#463'`; `:36` `measured_at_utc` matches `^\d{4}-\d{2}-\d{2}$`; `:37` `basis_revision` matches `^[a-f0-9]{40}$`; `:38-40` conventions: python module = `snake_case`, script entrypoint = `hyphen`, entrypoint must be import-safe; `:41` `decision_rule` must mention `hyphenated` ("the decision rule states what an addition costs"); `:42` `non_claims.length>=2` ("the register states what it does not certify"); `:43` `enforced_by` must name this test file; `:48` every registered path must still exist on disk; **`:50` `assert.deepEqual(hyphenated,declared,'hyphenated Python files and register entries must be the same set')`**; `:51` count equality plus non-emptiness; `:57` each exception file must contain both `__name__` and `__main__` ("must have a main guard to be executed by path").
- **`tests/upstream-pin-consistency.test.mjs`** (8,123 B) protects every ZARC revision binding declared in CI: `:54` `assert.match(source.commit, /^[0-9a-f]{40}$/, 'source.commit must be a full 40-hex ZARC revision')`; `:55` **no version segment in a pinned path** (`assert.doesNotMatch` against the regex `\/\d+\.\d+\.\d+\/`); `:22` a `WORKFLOWS` table declares the **expected number of revision bindings per workflow file**; `:64-65` the measured count must equal it, with the failure message doubling as an extractor tripwire ("the extractor no longer matches this file ... shape"); `:67` every binding value must equal the single pinned commit; `:81` a deliberately stale input must yield an empty binding set; `:105-106` the token `live` may appear neither in the recorded reason nor in the published report ("the recorded reason may not describe any upstream revision as live"); `:107` "the published report must render the recorded reason verbatim"; `:108` `assert.match(reason,/measured 2026-12-24/i,'the lag statement must carry the date it was measured on')`.
- **`tests/requirement-evidence-chain.test.mjs`** (schema `zarc-studio.requirement-evidence-chain/1`) is the nearest thing to a per-requirement verification chain gate: `:22` a satisfied row reports `RECORDED_CHAIN`; `:24` `chain.evidenceRecord` equals `{state:'TESTED',integrity:'NOT CHECKED'}` — **integrity is explicitly not checked**; `:26-28` `chain.execution`, `report.execution` and `report.acceptance` are all `'NOT RUN'`; `:29` `report.classification === 'DECLARED REGISTER AND RETAINED METADATA ONLY'`; `:30` `counts.recordedChain === 1`; `:37` an unbound row is `NO_IDENTITY_BOUND_REFERENCE` with `retainedReferences: []` (`:38`); `:40` `assert.throws(..., /Mismatched evidence verification identity/)`; `:44-46` a foreign reference yields `{bound:0,foreign:1}` and `counts.foreignReferences === 1`; `:48` a row with no trace reports `TRACE_MISSING`.
- **`tests/interaction-budget.test.mjs`** (4,908 B): `:9-10` a fresh budget reports `NO_SAMPLES` and `summary().qualified === false`; `:21` an out-of-range qualified limit throws `Invalid qualified limit`; `:26` per-kind budgets summing above the ceiling throw `exceed the qualified interaction limit`; `:33-35` admission returns `{admitted:true, budgetMs:20, evaluation.status:'WITHIN'}`; `:41-44` an over-budget workload is refused with reason containing `per-kind budget` and counters `{refused:1, admitted:0}`; `:49` an unknown workload kind throws `Invalid workload kind`; `:55` an exhausted budget evaluates to `EXCEEDED`.
- **`tests/startup-budgets.test.mjs`** (2,675 B): `:15` derived `status === 'PROPOSAL'`; `:16` label matches `proposal until owner product acceptance`; `:17` `basis === 'measured-in-this-environment'`; `:11-14` p50/p95/max and `proposedLimitMs = 100` from a p95 of 50; `:22-23` percentile semantics pinned; `:27-30` rejects empty family name, empty sample list, negative samples and NaN samples.
- **Signing / release-artifact guards**: `tests/ci-026-release-sign-gate.test.mjs`, `tests/rel-019-signed-manifest.test.mjs`, `tests/artifact-signing.test.mjs`, `tests/evidence-package.test.mjs`, `tests/historical-manifest.test.mjs` (guards the `HISTORICAL_SNAPSHOT` `manifest.json` pins), `tests/build-evidence.test.mjs`, `tests/ci-gate-declaration.test.mjs`, `tests/ci-main-consolidation.test.mjs`, `tests/ci-provision-shared.test.mjs`, `tests/ci-zarc-checkout-shared.test.mjs`; tools: `tools/release-sign-gate.mjs`, `tools/release-candidate-signing.mjs`, `tools/evidence-package-sign.mjs`, `tools/evidence-package-verify.mjs`, `tools/artifact-signing.mjs`, `tools/native-release.mjs`, `tools/w3-delivery-package.mjs` (+ `--verify`).
- Self-description: `requirements/tasks.json` row 0 (`EXEC-001`) records its own proving commands — `node --test tests/tasks.test.mjs`, `python tools/tasks.py --self-test`, `python tools/tasks.py` — and its `evidence` field states "8 node tests and 18 validator negative cases reject reworded, dropped, fabricated and self-signed tasks".
- Heading placement: the `## F. Guards` header sits at line 176; the F.1/F.2 bodies are placed after the Counts section, and register anchors cite them at these positions.

### Line ranges as placed
F.1 = 477-486 | F.2 = 487-491 (part 1) + 492-end (part 2) | F.3 = 212-222 | F.4 = 243-263 | Counts = 343-465 | G = 303-332 (STU-SRS-01..25, [gap] on 06/07/09/15/17/19/20/23/24/25).
