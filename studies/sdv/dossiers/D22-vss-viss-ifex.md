# VSS 6.1 + VISS v3.3 + IFEX/S2DM/VDM — COVESA vehicle-data vocabulary stack

**Layer** L12 (data model) / L05 (vehicle API) · **Census records** SW-L12-041 (primary: VSS + vss-tools),
SW-L05-022 (VISS/VISSR), SW-L05-028 (IFEX/S2DM/CDSP/VDM) · **As of** 2026-12-26 ·
**Confidence** high for §1–§4 and §7 (repositories, release pages, licence text and changelogs read
directly on 2026-12-26), medium for §8 (adoption is mostly vendor- and alliance-side self-description)

## 1. What it actually is

One record in the census covers what is really **four separable artifacts with three different
maturity curves**, all under the same alliance and the same licence. An engineer evaluating "VSS"
has to evaluate each one separately, because the commercial and technical risks differ:

**(a) The VSS catalogue** — a repository of YAML description files, nothing else. `spec/Vehicle/Vehicle.vspec`
plus `units.yaml`, `quantities.yaml` and an `overlays/` directory; the tree is a namespace of branches and
leaf signals with `datatype`, `unit`, `min`/`max`, `describe`, `deprecation` and `instances`. The stated goal
is verbatim: *"a common understanding of vehicle signals in order to reach a 'common language' independent of
the protocol or serialisation format"* ([repo README](https://github.com/COVESA/vehicle_signal_specification)).
There is **no runtime, no server, no client library, no wire format** in the catalogue. It is a schema and a
dictionary. Repo created 2016-03-01, 932 commits, default branch `master`.

**(b) vss-tools** — the Python CLI that turns (a) into everything else. Three top-level commands per the
README: `vspec export` ("Convert a vspec model to a target format (JSON, YAML, Protobuf, …)"),
`vspec compose` ("Bundle a vspec model and all its dependencies into a self-contained snapshot folder"),
`vspec diff` ("Compare two compose snapshots and report every change as structured JSON"). Installed with
`pip install vss-tools`; on `master` the package version is `7.0.0-dev0` and it requires Python ≥ 3.11
([pyproject.toml](https://raw.githubusercontent.com/COVESA/vss-tools/master/pyproject.toml)). 633 commits,
branch `master`.

**(c) VISS** — the access protocol, now a COVESA spec (v3.3) rather than a W3C one: Core, Transport and
Payload Encoding documents plus implementation guidelines, served over WebSocket/HTTPS with OAuth-2.0-style
tokens, with `COVESA/vissr` as reference implementation. This is the layer that actually moves data.

**(d) IFEX / S2DM / VDM / CDSP** — the successor generation that the census lumped into one row. Verbatim
from the IFEX README: *"IFEX is a general interface description and transformation technology to
integrate/unify/translate different IDLs, and provide tools and methods to facilitate system integration
using popular IPC/RPC protocols"*; it also defines an optional Interface Model with a YAML IDL, and —
load-bearing for any adoption decision — *"using the translation tools does not in itself require accepting
the IFEX 'IDL' as the unifying format"*. S2DM ("Simplified Semantic Data Modeling", named as such on
COVESA's own VDM project page) is a GraphQL-shaped schema/tooling stack with its own fast release cadence;
VDM is the project that *replaces* the flat-signal-tree idea — COVESA describes VDM as *"COVESA's next step
in data modeling maturity … Building on the principles of VSS — simplicity, accessibility, and community
ownership, while improving flexibility, governance, interoperability, and using open web-friendly standards"*.

What you would actually install on day one: `git clone` the VSS tag you want, `pip install vss-tools`, run
`vspec compose` + `vspec export`. Nothing requires COVESA membership, an NDA, or a paid seat.

## 2. Version and release reality

**The pass 1 sourcing problem is resolved, and the answer is: 6.1, released 2026-09-17.** Pass 1 recorded
the version and the licence from the generated docs host. Three independent hosts now confirm both, and the
README itself explains why the docs host was never authoritative: *"Generated documentation from latest commit
on master branch is available at: covesa.github.io"* — i.e. the site is a build artifact of `master`, whose
`VersionVSS.Label` is `-dev`.

| Fact | Value | Independent host it came from |
|---|---|---|
| Latest VSS release | **v6.1**, marked "Latest" | GitHub release page metadata |
| Release date | **2026-09-17** | Asset timestamps `2026-09-17T06:57:40Z` (yaml/json/etc.), `2026-09-17T06:52:48Z` (source zips); release labelled "17 Sep" by `github-actions` |
| Release commit | `2817646d1808fc7c470c0432fc7f4ed685e5c9e3` | GitHub release page |
| Catalogue licence | **MPL-2.0** | GitHub-detected `"license":{"spdxId":"MPL-2.0"}`, Resources sidebar, raw `LICENSE` file (full Mozilla Public License 2.0 text), COVESA project page |
| Tooling licence | **MPL-2.0** | vss-tools README badge + `pyproject.toml` `license = {text = "Mozilla Public License 2.0"}` |
| In development | **VSS 7.0-dev** (`master`), vss-tools `7.0.0-dev0` | repo `VersionVSS.Label: -dev`, PR #876 "Update to 7.0.0.dev", pyproject version |
| Release inventory | 16 releases / 24 tags on the catalogue repo | GitHub repo metadata |

Release sequence visible on the releases page, newest first: v6.1, v6.1rc3, v6.1rc2, v6.0, v5.1, v5.0, v4.2,
v4.1, v4.0, v3.1.1. Only v6.1 carries an unambiguous year in machine-readable form (the asset timestamps);
the day/month labels on the others are GitHub's relative rendering, so **the dates below are inferred from
ordering and marked as such**: v6.1 RCs 2026-09-08 and 2026-09-03; v6.0 ~2026-01-16; v5.1 ~2025-07-29;
v5.0 ~2025-10-09; v4.2 ~2025-06-03; v4.1 ~2024-12-22; v4.0 ~2024-05-22; v3.1.1 ~2024-03-01. That is roughly
**two major/minor catalogue releases per year, with a release-candidate cycle in front of each**, and the
6.1 RC-to-GA window was 9 days.

Cadence facts that matter commercially:

- **RCs are published as GitHub releases with the same artifact set** (v6.1rc2, v6.1rc3), so an OEM program
  can pin a pre-release with full artifact support. The README documents the scheme: PEP-inspired versioning,
  tags `vX.Y(.Z)`, RCs `vX.YrcN`.
- **"VSS-tools is tagged but not released"** — verbatim from the catalogue README. The tooling has tags, not
  GitHub Release objects. Any pipeline that depends on release assets for the tooling will fail; depend on the
  git tag or the PyPI package instead.
- **Coupling is one-directional and explicitly fragile.** The catalogue README says the VSS repo carries
  vss-tools *as a submodule* and *"The vss-tools version linked by the VSS repository is the preferred
  vss-tools version"*, adding that it *"is not guaranteed that newer or older versions of vss-tools can
  successfully handle that particular version"*. The vss-tools compatibility table only lists 6.1/6.0/5.0
  against catalogue `v5.0-`, i.e. the tooling supports the current catalogue line, not a long tail.
- **Deprecations already executed, not merely in flight** (from the catalogue `CHANGELOG.md`, which itself
  states it *"only contains changes introduced in VSS 3.0 or later"*): 6.0 **removed the whole `Vehicle.OBD`
  branch** (an overlay is offered instead), added a `pattern` keyword and struct defaults, and marked several
  changes BI (backward incompatible) — `celsius`→`Celsius`, seat structure refactored, engine-speed unit
  changed to float, `TraveledDistance`/`TripMeter` re-typed to `uint32` meters, mirrors reworked. 5.0
  **removed UUIDs from release artifacts** and deprecated OBD with the rationale *"VSS standard catalog shall
  not contain a one-to-one representation of the OBD standard"*. 3.0 renamed `Vehicle.Powertrain.Battery` →
  `TractionBattery` and replaced `enum` with `allowed`.
- **The 6.1 notes admit a breaking change on convenience grounds**: the GraphQL output format change is
  described in the release notes as *"strictly speaking a possibly backward incompatible"* change that was
  *"considered acceptable … as no known users that rely on old output structure"*. Read as a governance
  signal, the project will break a serialisation format when it believes nobody is using it.
- **The alliance's own marketing page is stale by two major versions.** `covesa.global/project/vehicle-signal-specification/`
  (the page a procurement or legal reviewer will find first) still lists **"Latest Release: v4.1"**. Anyone
  sourcing VSS version from `covesa.global` gets a 2024-era answer in 2026. Use the repo.
- **VISS**: live spec is **v3.3** at COVESA (previous 3.2, 3.1, 3.0, 2.0, and v1 at W3C); v3.1 "extended to
  support vehicle data trees defined for also other types of vehicles such as trucks, trailers".
  W3C VISS v1 is a **"W3C Discontinued Draft 29 March 2022"** with *"Work on this document has been
  discontinued"* and *"It is inappropriate to cite this document as other than abandoned work."*
- **S2DM is a different velocity class entirely.** Latest `v0.40.0`, released 2026-12-18 ("18 Dec 12:21",
  commit `5abfeba`, changelog heading `0.40.0 … - 2026-12-18`), with v0.31.0, v0.32.0, v0.33.0, v0.34.0,
  v0.36.0, v0.37.0, v0.38.0, v0.38.1 and v0.39.0 all between 2026-11-03 and 2026-12-03. Ten releases in six
  weeks on a sub-1.0 version, with a "ledger" concept that changed shape in v0.34.0 ("Adapt ledger schema").
- **IFEX has not been pushed since 2026-08-20** (`pushed_at: 2026-08-20T15:03:51Z`, though `updated_at` is
  2026-12-17, and 346 commits / 62 open issues / 27 open PRs / not archived). Four months of silence plus a
  large open-PR backlog is the profile of a project that is either mid-restart or being superseded by S2DM/VDM.

Against a 3–5 year ECU/vehicle program this stack moves faster than the program, and — unlike AUTOSAR — it
has no frozen-release-with-errata mechanism. Pinning is entirely the adopter's job.

## 3. Interfaces a developer touches

**Catalogue source format (`.vspec`, YAML).** Node keys: `type` (`branch`, `attribute`, `sensor`,
`actuator`), `description`, `datatype` (`uint8`…`uint64`, `int8`…`int64`, `float`, `boolean`, `string`,
plus user-defined **struct** types from 6.0), `unit` (resolved against `units.yaml`, which references
**QUDT** unit definitions from 6.1), `min`, `max`, `allowed` (list-based enum), `enum` (added in 6.1 as an
alternative to `allowed`, mapping symbolic names to base-type values, e.g. `datatype: uint8` with
`enum: {'AKITA': 0, 'BOXER': 1}`), `instances`, `deprecation`, and `pattern` (6.0). Overlays in
`overlays/` are the sanctioned way to add or change signals without forking.

**CLI.** `vspec export <target>`, `vspec compose`, `vspec diff`. Targets visible in the tooling and in the
6.1/6.0 changelog: JSON, YAML, CSV, **protobuf**, **FIDL**, **DDS IDL**, **JSON Schema**, GraphQL,
**S2DM**, **APIGear/SOME-IP (APICLOUD/SAMM-adjacent)**, `ddsidl`, `avro` (new in 6.1), `plantuml`, `ros2`,
`qudt`, and — the one that matters for D21 — **a VHAL exporter, added in vss-tools 6.1**. Removed along the
way: `graphql` and `vspec2ttl` (6.0), **Franca export** (unreleased list), `uuid` flags (6.0).

**Release artifacts as a machine-consumable contract.** v6.1 ships 15 assets, each with a sha256:
`vss.yaml` (397 KB), `vss.json` (362 KB), `vss.fidl` (354 KB), `vss.csv` (334 KB), `vss.idl` (300 KB),
`vss.jsonschema` (258 KB), `units.yaml` (17.8 KB), `quantities.yaml` (4.37 KB), `vss_compose.tar.gz`
(38.2 KB — the compose snapshot that `vspec diff` consumes) and `vss_apigear.tar.gz` (24.5 KB). A program
can therefore treat the *release tarball* as a versioned, checksummed input to its build, which is the
correct way to consume this: vendor the artifact, do not re-derive it from `master` at build time.

**VISS surface.** JSON request/response operations over WebSocket (and HTTP/CoAP bindings), with a
`Get`/`Set`/`Subscribe`/`Publish` style vocabulary, filter and wildcard path addressing against a VSS-shaped
tree, per-path access rights carried in tokens, and — for v3.x — separate Core, Transport and Payload
Encoding specifications. W3C-era v1 details visible in the archived spec show the lineage: mandatory TLS,
OAuth 2.0 tokens, `wwwivi`:443 IANA port registration, `wvss1.0` subprotocol, and a stated target of
*"exclusively passenger vehicles"* — a limitation the COVESA v3.x line explicitly widened (trucks, trailers).

**IFEX surface.** Its own YAML IDL plus a package structure that is the real content: `input_filters`
("Separate dirs for each supported input IDL"), `output_filters` ("Implementation of converters from ANY
(AST) to text IDL", "JSON-schema generation", "Jinja templates exist here"), `layer_types` ("Framework for
Layers"), `models` (AST definitions) and `transformers` ("Generic rule-based 'transformation engine'").
Python ≥ 3.10, `setup.py`/`Pipfile`/`tox.ini`, a Docker distribution, a hosted playground at
`covesa.github.io/ifex-viewer/playground/`, and DCO sign-off for contributions.

**S2DM surface.** GraphQL-shaped schema definitions, a JSON Schema exporter (0.40.0 added `x-unit`), a
released `ledger.db` artifact that the docs build now fetches *from the latest release*, a schema explorer,
a visualizer, and — from 0.32.0 — **schema embeddings and semantic search over the model**. That last
feature set (embeddings, Monaco editors, React shared-UI packages) tells you what S2DM actually is: a
modeling *product*, not a specification file.

## 4. Standards and conformance

There is **no conformance programme anywhere in this stack**, and no third-party register. Conformance claims
are self-declared by implementations. What does exist:

- **Upstream-standard absorption.** VISS v1 was a genuine W3C specification (CR 2018-02-13) before being
  formally discontinued; the W3C Automotive Working Group **closed in February 2024** and *"the work is
  continuing at COVESA"* (verbatim, VISS repo). The archived W3C page also cites VSS as *"GENIVI v1.0 March
  2017"*, which dates the catalogue's standards-track origin.
- **AUTOSAR has picked up the VISS idea, which is the strongest external validation in the record.** Per the
  COVESA VISS repo: *"Adaptive AUTOSAR R24-11 … Automotive API Gateway specification is developed based on the
  COVESA VISS v2-Core and COVESA VISS v2-Transport specifications"* (released end of December 2024), with the
  named documents `AUTOSAR_AP_EXP_AutomotiveAPI.pdf`, `AUTOSAR_AP_RS_AutomotiveAPIGateway.pdf`,
  `AUTOSAR_AP_SWS_AutomotiveAPIGateway.pdf` and — directly relevant to a VSS adopter —
  **`AUTOSAR_AP_TR_VSSRepresentation.pdf`**. So AUTOSAR has both a VISS-derived gateway and a document on how
  VSS is represented in an AUTOSAR context. Note the version gap you inherit: AUTOSAR standardised on
  **VISS v2**, while the live COVESA spec is **v3.3**; the two are not the same contract.
- **Cross-standard signal import.** VSS 6.1 release notes record PR #918 importing **SENSORIS v1.6**
  road-weather signals — i.e. an adjacent (mobility-data) standard's content flowing into the catalogue.
- **Adjacent API efforts** listed in the VISS repo: the **JASPAR Yoriito API**, and COVESA's own
  `eu-data-act` recommendation material (the vehicle-data slice of EU Data Act access obligations).
- **Nothing safety- or quality-certified.** No ISO 26262, ISO 21434, or UN R155/R156 conformance is claimed by
  VSS, VISS, IFEX or S2DM themselves. (The census notes VDM as "inspired by UN R155/R156 and OEM data
  dictionaries" — that is a census characterisation of a direction of travel, not a compliance claim, and no
  primary document asserting it was found.)

The honest classification for every artifact in this dossier: **"specification, self-conformed, no mark".**
That is materially different from, say, an AUTOSAR E2E profile or an AAOS CTS pass, and any RFP language that
treats "COVESA-compliant" as an assessed status should be corrected.

## 5. Certification and safety posture

**None, and structurally so.** No ASIL/SIL claim, no safety manual, no FMEDA, no dependent-failure analysis,
no assessor name anywhere in this stack. That is not a deficiency in the projects — a YAML catalogue and a
WebSocket protocol are not safety elements — but it is the load-bearing consequence for an SDV program:

- If a VSS-named signal (vehicle speed, brake status, battery SOC) is routed to a safety-related function
  (cluster, ADAS input, watchdog), **the entire safety argument is yours**: integrity, range validity,
  timeout, and diagnostic coverage are unspecified by VSS. The catalogue carries `min`/`max` and `unit` as
  *descriptive metadata only*; there is no error model, no validity/status field on a value, and no
  freshness or sequence semantics at the catalogue layer.
- Compare the neighbours: **AAOS VHAL has `VehiclePropStatus`** (value status reporting) and Google ships a
  (non-certified) reference safety monitor with its Display Safety design; **AUTOSAR has E2E profiles**.
  VSS has neither. VISS supplies transport security and access rights, not data-integrity semantics.
- The 6.1 release notes' GraphQL rationale ("no known users") tells you how to read this stack in a safety
  context: **it is a design-input, not a qualified artifact.** Qualifying a signal path that is *defined* by
  VSS is possible; inheriting a safety case from it is not.
- Practical pattern used in industry, and the one that survives audit: pin an exact VSS tag, generate your
  safety-relevant interfaces from it under your own configuration management, and write a project-specific
  signal specification (with status/timeout/failure values) that *maps onto* VSS paths rather than IS VSS.

## 6. Hardware and OS reach

Effectively unconstrained, which is the stack's main engineering virtue:

- The catalogue is data. It runs nowhere and therefore ports everywhere; the v6.1 artifact set gives you
  FIDL, DDS IDL, protobuf, JSON Schema, CSV and YAML from the same tree, so the same signal vocabulary can
  sit under an RTOS ECU, an Adaptive AUTOSAR partition, an Android head unit, an embedded Linux QNX-adjacent
  domain controller, or a cloud DSS.
- Tooling host requirement: Python ≥ 3.11 for vss-tools (≥ 3.10 for IFEX) on a build machine. Not a target
  constraint. Note the two different Python floors inside one alliance's toolchain.
- **Runtime reach comes from other projects, not from VSS.** Eclipse Kuksa databroker is built around a VSS
  tree; AGL Unified Code Base ships a VSS signal set (census claim, not independently verified at the study
  cut-off); VISSR is a Go server; the AUTOSAR Automotive API Gateway is the AUTOSAR-side realisation of the
  same idea. VSS itself ships no server.
- Ecosystem coupling worth flagging: vss-tools depends on **`ddmodl`** (Eclipse SDV's data-model library),
  pinned `>=0.8.1` in `pyproject.toml`, and the 0.7.0→0.8.0 bump is listed as an unreleased change that
  *removed the `instantiate` field from PROPERTY events* with the explicit instruction that
  *"previously-generated diff reports … must be regenerated"*. A COVESA catalogue tool therefore takes its
  diff-format contract from an Eclipse SDV library on a sub-1.0 release curve.
- Vehicle-class reach: originally passenger-only ("exclusively passenger vehicles" in the W3C lineage),
  widened from VISS v3.1 to trucks and trailers; COVESA runs a separate commercial-vehicle/fleet effort,
  and Geotab (fleet telematics) is a named VSS contributor.

## 7. Licensing and commercial terms

**Both the catalogue and the tooling are MPL-2.0; there is no catalogue-vs-tooling licence distinction.**
That is the answer to the question the census left open. Confirmed by four hosts: GitHub's detected
`spdxId: MPL-2.0` on `vehicle_signal_specification`, the raw `LICENSE` file containing the full verbatim
Mozilla Public License Version 2.0 text, the vss-tools README badge plus `pyproject.toml`
`license = {text = "Mozilla Public License 2.0"}`, and COVESA's own project pages ("**License**: MPL-2.0"
on both the VSS page and the VDM page). IFEX is MPL-2.0 too (`api.github.com` `license.spdx_id`), so the
census's "MPL-2.0 (all four repos)" holds; its caveat that the **VDM repo licence field is not set** is
refuted in one direction only — COVESA's VDM *project page* asserts MPL-2.0, which is an alliance claim
anchored on the s2dm repo LICENSE rather than a licence file read from the VDM repo itself.

Commercial structure (nothing here is NDA-gated, which is the point of comparison against GAS and AUTOSAR):

- **Zero fee to consume.** Public GitHub, checksummed release artifacts, `pip install`. No membership, no
  signature, no click-through EULA.
- **Membership is optional and buys influence, not rights.** COVESA membership costs money (fees on the
  join page; not verified at the study cut-off) and buys working-group seats and early sight of catalogue
  direction. An adopter can consume indefinitely without it — but cannot steer `Vehicle.OBD`-class decisions.
- **Contribution terms:** DCO (IFEX ships `DCO.txt` and cites *"the standard Developer Certificate of Origin
  (DCO) used in Linux Kernel development"*); COVESA commit-signing policy applies on alliance repos.
- **No trademark restriction found** in the VSS repo (no TRADEMARKS file in the top-level listing). Whether
  "VSS"/"Vehicle Signal Specification" is a protected mark is undetermined publicly.

**MPL-2.0 file copyleft, applied to a shipped signal set.** Reading the licence text actually in `LICENSE`:

- §1.4 *Covered Software* is per-**file**: the obligation attaches to the MPL-licensed files (the `.vspec`,
  `units.yaml`, `quantities.yaml` you took, and any *Modification* of them), not to everything that touches them.
- §1.7 defines a ***Larger Work*** as a work that *"combines Covered Software with other material, in a
  separate file or files, that is not Covered Software"* — which is precisely the overlay pattern VSS
  recommends. §3.3 then permits distributing the Larger Work under *"the terms of Your choice"* provided the
  Covered Software's licence is not attempted *for* that separate material.
- §3.1 keeps the **Source Code Form of your modifications under MPL**, and you must tell recipients how to
  obtain it. §3.2 lets you distribute the **Executable/compiled form under different terms** while the source
  rights survive.
- **Consequence for an OEM:** adding proprietary signals in new overlay files is clean — those files stay
  yours and unshipped-source obligations do not reach them. *Modifying* BMW/Bosch-authored catalogue files is
  not — those files remain MPL-encumbered and your edits to them must be made available under MPL. Practically
  a ~3-file obligation (`Vehicle.vspec`, `units.yaml`, `quantities.yaml`), which is administratively trivial,
  but it means **an OEM cannot fully privatise the shared portion of its public signal vocabulary.** That is
  the commercially interesting asymmetry versus Google's proprietary SDV signal catalog (D21) and versus
  AUTOSAR's membership-and-confidentiality model: MPL lets you keep your additions secret while making the
  shared spine impossible to enclose.
- §1.5 *"Incompatible With Secondary Licenses"*: the §1.12 Secondary License route (GPL-2.0 / LGPL-2.1 /
  AGPL-3.0) is unavailable for such files, so you cannot convert the catalogue to a GPL-family licence; you
  can only *combine* it as a Larger Work.
- §5.1/§5.2: rights terminate automatically on non-compliance with a 60-day cure (and 30-day reinstatement
  route if cured), and terminate on patent litigation — standard Mozilla terms, relevant because an OEM's
  patent-assertion behaviour, not its code behaviour, can void its rights.
- §10.1: the Mozilla Foundation is the licence steward; the *data* has no licensor-side enforcement
  organisation, so in practice a breach would be pursued by contributing members, not by Mozilla.

## 8. Adoption evidence

The register's open question — *has any OEM programme publicly adopted VSS 6.x?* — gets a negative answer:
**no named OEM production programme on VSS 6.x was found in public material.** What is publicly documented is
authorship, tooling-vendor adoption, and one standards-body absorption. Grades below are deliberately strict.

| Adopter | What is actually claimed | Where | Grade |
|---|---|---|---|
| BMW Group | VSS **contributor**; VSS project lead **Adnan Bekan (BMW)**; VDM co-lead **Daniel Alvarez (BMW Group)** | catalogue README contributor list; `covesa.global` VSS + VDM project pages | Contributorship/leadership, **not** a vehicle programme |
| Volvo Cars | VSS contributor; VISS lineage editors were JLR/Volvo-side; "strongest in the Nordic OEM sphere" | catalogue README; census SW-L05-022 | Contributorship |
| Jaguar Land Rover | VSS contributor | catalogue README | Contributorship |
| Robert Bosch GmbH | VSS contributor; **Erik Jaegervall (Bosch)** named VSS lead | catalogue README; `covesa.global` project page | Contributorship/leadership |
| Ford Motor Company | **Ulf Björkengren (Ford)** maintainer/lead editor of VISS; **Chaitanya Podalakuru (Ford)** VDM co-lead | VISS repo; VDM project page | Real spec ownership at the protocol layer |
| ETRI (KR research institute) | Wonsuk Lee, VISS editor across W3C and COVESA | W3C spec page; VISS repo | Standards authorship |
| Geotab Inc | VSS contributor (fleet telematics, not OEM) | catalogue README | Vendor |
| Adaptive AUTOSAR | **R24-11 Automotive API Gateway "developed based on the COVESA VISS v2-Core and v2-Transport"**; `AUTOSAR_AP_TR_VSSRepresentation.pdf` | COVESA VISS repo | **Strongest adoption event in the record** — a real standards body |
| Elektrobit | Listed by COVESA itself as a VSS-adoption case ("COVESA VSS Adoption With Elektrobit"); independently publishes ara::com↔VHAL bridging | `covesa.global/project/vehicle-signal-specification/`; EB technical article | Supplier adoption (commercial tooling), tier-2 self-published |
| aicas / NXP | COVESA blog "aicas & NXP: Intelligent VSS Data Management" | same project page | Supplier claim |
| MathWorks, AWS IoT FleetWise, ETAS, RTI, MongoDB, Sonatus, RemotiveLabs | Named tool/cloud adopters | census SW-L12-041 (from the COVESA VSS page); Sonatus corroborated by its own 2023 blog | Vendor adoption; no shipping vehicle |
| AGL Unified Code Base | Ships a VSS signal set; May-2026 "Ultimate Unagi" notes a VSS upgrade | census SW-L12-041 | **Not verified at the study cut-off** — carried as census claim |
| COVESA's own characterisation | VSS is *"a widely adopted, open data model"* | `covesa.global` project page | Alliance marketing claim, unnamed programmes |
| Renault, BMW iX, Mercedes, VW/CARIAD etc. | — | nothing found | **No evidence either way**; absence recorded |

Two further adoption-relevant facts:

- **`covesa.global` still shows "Latest Release: v4.1" for VSS** (page read 2026-12-26). Alliance-level
  adoption signalling has not kept up with the actual 6.x line, so any "who uses VSS 6" research that stops at
  the alliance site will find nothing — and will also understate the tooling reality.
- **COVESA claims an AOSP↔VSS bridge.** Its January 2026 ambassador deck states, in the Data section, that
  COVESA *"Harmonizes AOSP vehicle properties with the Vehicle Signal Specification"*, alongside an
  **"Automotive AOSP App Framework"** project whose stated purpose is to *"unify guidelines and
  interoperability for vehicle applications, primarily within the Android open source environment (AOSP) …
  enabling app developers to develop once and then easily deployed to many OEMs"* (wording per the
  `covesa.global` project listing). Caveat recorded honestly: the deck is a 34-page PDF whose text layer was
  not machine-extractable at the study cut-off, so this sentence is as returned by the search index over the PDF
  and has not been read in context. It is nonetheless alliance self-claim of exactly the mapping D21 had to
  record as bespoke, and it should be tested by asking COVESA's AOSP project for the artifact.

Overall grade: **announced** — broad, real, multi-OEM *authorship and tooling* adoption, one genuine
standards-body absorption (AUTOSAR R24-11), and zero public production-vehicle evidence for the current
catalogue line.

## 9. Lock-in mechanics

**Lock-in is low, and that is the commercial headline of this dossier** — set against AAOS/GAS (D21), where it
is high. But "low" is not "none"; the binding is semantic, not legal:

1. **Path strings become your API.** Once apps, cloud DSS, analytics and partner integrations address
   `Vehicle.Cabin.Door.Row1.LeftIsOpen`-style paths, the vocabulary is a contract across your whole estate.
   A VSS rename is therefore a *cross-boundary migration*, not a version bump. History shows exactly this:
   `Powertrain.Battery`→`TractionBattery` (3.0), `Vehicle.OBD` deleted (6.0), seats and mirrors reworked (6.0).
   There is no alias/redirect service in the catalogue; the only mechanism is the `deprecation` string
   developers must read.
2. **No stable identifier.** UUIDs were **removed from release artifacts in VSS 5.0**, so downstream lineage
   systems that keyed on UUID lost their join key and must key on paths — which are the thing that changes.
3. **Toolchain pinning.** The catalogue pins vss-tools by submodule and warns that other versions are not
   guaranteed to work; and `vspec diff` reports depend on `ddmodl`'s output format, which changed incompatibly
   at 0.7→0.8 with "previously-generated diff reports … must be regenerated". Your *change ledger* is thus
   hostage to a third-party sub-1.0 library.
4. **You own the runtime.** Nothing here serves your data. Choose Kuksa, VISSR, ara::com, VHAL or your own
   gRPC/DDS plane, and own that mapping forever. The catalogue does not bind you, but the absence of a runtime
   guarantees you will accumulate bespoke glue — which is itself the switching cost.
5. **Successor-technology risk specific to this stack.** COVESA is openly developing VDM/S2DM as "the next
   step in data modeling maturity" while VSS remains the shipped artifact. An adopter investing now in VSS-tree
   plumbing buys a *migration to VDM/S2DM as an option it will be socially pressured to exercise*, on a
   project with a 10-releases-in-six-weeks cadence and no deprecation policy comparable to the catalogue's.
6. **What would NOT lock you in:** the licence (MPL file-copyleft is compatible with proprietary overlays),
   the fee model (zero), the membership model (optional), and the formats (FIDL/protobuf/DDS/JSON Schema are
   all standard). Anyone claiming "COVESA lock-in" has confused a vocabulary with a platform.

## 10. Integration risk and known failure modes

- **Backward-incompatible churn in a "catalogue" is the dominant risk, and it is documented, not inferred**
  (§2 and §9). A vehicle program that freezes a signal set at SOP will find its cloud/fleet vocabulary two
  majors ahead, with the delta containing deletions.
- **Release housekeeping is uneven.** The catalogue CHANGELOG starts at 3.0; the docs comparison chart offers
  only V2.0–V5.0 datasets (census observation, consistent with what the study saw); tooling is "tagged but not
  released"; the alliance page names v4.1 as latest in September-2026-era reality. Expect to be the one
  maintaining an accurate version map internally.
- **Docs-generated-from-master trap.** The public documentation site is a build of `master`, i.e. 7.0-dev
  semantics with `-dev` version labels. Engineers reading the docs will use features that are not in the tag
  they pin. Mitigation: read docs from the release tag/archive, not the hosted site.
- **Contributor concentration / bus factor.** Five named organisations on the catalogue
  (BMW, Volvo Cars, JLR, Bosch, Geotab); 932 commits over ~10 years; 455 stars; 66 open issues; 15 open PRs.
  IFEX shows 25 stars / 5 watchers — a tiny maintainer base for something with 62 open issues. S2DM's release
  notes credit three or four recurring individuals (ahmdmhd, barisakcam, SoundMatt, sschleemilch) across ten
  releases. This is healthy for an open-source project of its size and *thin* for an artifact a global vehicle
  program would standardise on.
- **APIGear/SOME-IP and VHAL export paths are young.** The VHAL exporter appears only in the 6.1 changelog;
  `s2dm` export was changed incompatibly ("s2dm now require a directory as output"). Treat non-JSON exporters
  as preview-grade regardless of the catalogue's own maturity.
- **Version-skew-with-AUTOSAR hazard.** AUTOSAR standardised on **VISS v2**; COVESA is at **v3.3**. An ECU
  team assuming "we're R24-11 compliant, so our cloud VISS client is fine" is wrong; verify Core/Transport
  version parity explicitly.
- **No conformance suite (§4)** means two "VISS-compliant" implementations can be mutually incompatible on
  access-rights and filter semantics; the reference implementation is the only arbitration point, and it is a
  volunteer project.
- **Licensing edge case for generated code.** MPL's per-file concept maps cleanly onto `.vspec` inputs but is
  ambiguous for *generated* outputs (AIDL/protobuf/DDS-IDL derived from MPL data). The reading of §1.4/§1.7 applied here is
  that generated artifacts are a Larger Work and not a Modification of the covered file — but that is an
  interpretation, not a ruling, and it should be signed off by counsel before a generated file is embedded in
  a component the OEM intends to assert proprietary IP over.

## 11. Alternatives and the actual trade

| Alternative | What you gain over this stack | What you pay |
|---|---|---|
| **AUTOSAR AP (ara::com + a proprietary/OEM signal dictionary), with the R24-11 Automotive API Gateway for external access** | Membership-gated specs, real safety lineage (E2E, OS-Application, functional safety concept), long frozen releases, supplier-support depth | Membership fees + NDA; standards cycle measured in years; no free public artifact; still need your own vocabulary decisions |
| **Google AAOS VHAL + Google's SDV Standard Signal Catalog (D21)** | A single vocabulary enforced by the platform that the app ecosystem already lives in; CTS enforcement; Google-run release train tied to Android versions | High lock-in, NDA-gated GAS terms, and the catalogue is *Google's* to change; only covers Android domains |
| **Eclipse Kuksa databroker + VSS** (i.e. this stack with a runtime bolted on) | The pragmatic combination: free, Apache/EPL-side tooling, working server, no gatekeeper | Two independent upstream cadences to track; no safety argument; no conformance mark |
| **OEM-proprietary signal dictionary (the Tesla/CARIAD-style internal model)** | Total control, zero external churn, fastest iteration | You lose the interoperability story entirely: every partner, cloud product and regulator integration becomes bespoke, and you cannot answer "are you aligned with anything?" |
| **SENSORIS / UA- / fleet-side schemas for the cloud boundary** (note: VSS 6.1 imports SENSORIS v1.6 signals) | Mature in fleet/insurance/telematics semantics that VSS lacks | Different abstraction (events/records rather than live signals); not an in-vehicle API |

The honest axis: **this stack wins on being the only vehicle-data vocabulary that is simultaneously free to
consume, multi-OEM-signed, openly licensed, and mechanically transformable into every relevant IDL — and loses
on having no safety argument, no conformance assessment, no runtime, and a release policy that has repeatedly
deleted branches.** For a program whose problem is *"give our apps, cloud and third parties one coherent set
of signal names"*, it is the best available answer in 2026. For a program whose problem is *"qualify a
brake-status signal and guarantee its interface for 15 years"*, it is a naming convention, not an
architecture, and must be wrapped in OEM-owned specification and test work.

The commercial fight this dossier actually informs (Android-vs-Linux, open-vs-proprietary): **VSS is the
neutral ground both sides can live on.** Google's AAOS SDV work ships its own signal catalog, and AUTOSAR's
gateway is VISS-derived — so the same vehicle data plane can be presented as COVESA-native from an Android
cockpit or from a Linux/IVN stack. The leverage that gives an OEM is real but soft: it lowers the cost of
dual-sourcing an OS later, and it is the reason Google's catalog and COVESA's harmonisation claim are worth
watching each other.

## 12. Open questions / census conflicts

**Census conflicts and corrections (the register rows are not edited by this dossier):**

1. **SW-L12-041, `license` field — resolved, and the catalogue-vs-tooling distinction the census left open
   does not exist.** The census recorded *"MPL-2.0 for both … stated explicitly on the docs License page"*,
   i.e. one generated-docs host for both facts. Both are now independently confirmed: the catalogue's
   `spdxId: MPL-2.0` and raw `LICENSE` text (full MPL 2.0), and vss-tools' `pyproject.toml`
   `license = {text = "Mozilla Public License 2.0"}`. Same licence, two repos. The distinction that *does*
   matter is the §7 file-granularity point, not the SPDX.
2. **SW-L12-041, `version` — value confirmed, provenance upgraded, and a new sibling fact added.** 6.1 is
   correct, now sourced from three hosts, and the release date is nailed down as **2026-09-17** from the
   v6.1 asset timestamps — a date the generated docs do not carry. Also: `master` is 7.0-dev, and the census's
   remark that *"the docs release-comparison chart still only offers V2.0…V5.0"* is explained by the
   CHANGELOG's own statement that it covers 3.0+; it is a docs-generation gap, not evidence of a fragmented
   release process at the repo level (the repo shows 16 releases / 24 tags with a clean RC→GA flow).
3. **SW-L12-041, `ecosystem` — group name is wrong.** The census says the work is *"Run by a COVESA Design
   Expert Group"*; COVESA's own VSS project page names the parent as the **Data Expert Group**, and the VDM
   page says the same. Also the census's *"Bosch quoted as DEG co-chair (Erik Jaegervall)"* should be
   restated as: COVESA's VSS project page lists **Lead: Adnan Bekan (BMW), Erik Jaegervall (Bosch)**.
   The census's stated reason for gaps (star and contributor counts unavailable because the GitHub API was
   rate-limited at the time) is now filled: 932/633/386/346 commits
   (VSS/vss-tools/VISS-spec/IFEX), 455 stars, 229 forks on the catalogue; §2 cadence table.
4. **SW-L12-041, `integration_risk` rationale — the weighting needs re-doing.** The census calls *"the model itself
   … stable"*; the CHANGELOG contradicts that word for a production consumer (OBD branch deleted in 6.0,
   UUIDs dropped in 5.0, five BI items in 6.0, `Battery`→`TractionBattery` in 3.0). Medium risk is right; the
   *reason* is catalogue churn plus absent aliasing, not "signal coverage and unit semantics need mapping".
   Its `lock_in: low` is confirmed, including the docs' own position that overlay signals need not be released
   — which matches the §7 reading of MPL §1.7/§3.3.
5. **SW-L05-022 (VISS) — materially incomplete rather than wrong.** The census already tracks VISS v3.3 and
   VISSR, and correctly names Ford/Volvo custodianship; what it omits is (a) the **W3C disposition** — v1 is a
   *Discontinued Draft 2022-03-29* whose own text says *"It is inappropriate to cite this document as other
   than abandoned work"*, and the Automotive WG **closed in February 2024** — and (b) the single most
   commercially important fact in the record: **Adaptive AUTOSAR R24-11's Automotive API Gateway is explicitly
   VISS v2-derived**, plus the existence of `AUTOSAR_AP_TR_VSSRepresentation.pdf`. Any adoption or
   "who-standardised-this" answer that cites W3C VISS without these two points is out of date. Also add
   COVESA's `vehicle-information-service-specification` repo (386 commits, branch `main`, MPL-2.0,
   "Status Active") to the record's sources; the census lists only the vissr repo as primary.
6. **SW-L05-028 (IFEX/S2DM/CDSP/VDM) — confirmed and one refutation.** IFEX `pushed_at 2026-08-20T15:03:51Z`
   matches the census date exactly; MPL-2.0 confirmed via API; 346 commits, 62 open issues, not archived;
   created 2020-07-14. S2DM **v0.40.0 on 2026-12-18 confirmed from the release page** (not inferred).
   The census's *"VDM licence field not set"* is superseded for the *project* (COVESA's VDM page states
   MPL-2.0), though the VDM repo's own licence metadata remains unverified here. The census's adoption line
   *"no OEM has publicly announced shipping IFEX in a car"* stands; the study found nothing to contradict it, and IFEX
   additionally shows four months without a push.
7. **New fact, absent from every census record read:** **vss-tools 6.1 added a VHAL exporter.** This is the
   tooling bridge between the COVESA vocabulary and the AAOS vehicle abstraction, from the COVESA side.
8. **Consequent correction to D21 §12 (recorded earlier in this study).** D21 asserted that where VSS and
   VHAL meet the mapping was bespoke. That is now too strong: COVESA ships a VHAL exporter since vss-tools
   6.1 (2026-09-17) and its January-2026 ambassador deck claims it *"Harmonizes AOSP vehicle properties with
   the Vehicle Signal Specification"*. The correct claim is: **the mapping exists, is one-directional, is
   COVESA-side, is nine months old, and has no Google-side counterpart or conformance story.** D21's
   open question *"Is Google's SDV Standard Signal Catalog related to COVESA VSS at all?"* is still open from
   Google's side and should be asked of COVESA's AOSP App Framework project directly.

**Open questions:**

1. Does any OEM ship VSS 6.x in a production vehicle? Public material supports 4.x/5.x-era tooling and vendor
   adoption, and OEM *authorship*, but no dated production claim. Would take a supplier/OEM architecture deck
   or a conference talk naming a program.
2. What exactly does the vss-tools VHAL exporter emit (AIDL property constants? `VehicleProperty`-shaped
   config? VSIDL?), and does Google's SDV Standard Signal Catalog reference, subset or ignore VSS? Would take
   reading `src/vss_tools` export code in the 6.1 tag (not done at the study cut-off) plus the AAOS SDV catalog
   artifacts.
3. Is generated output from MPL-licensed `.vspec` files itself MPL-encumbered? Interpretation given in §7;
   needs counsel or a project FAQ answer.
4. Is "VSS" a registered trademark, and are there naming/display constraints on shipping a "VSS" label to
   consumers or partners? Not answered by the repo.
5. What is COVESA's deprecation/support policy for a pinned catalogue major, contractually? There is a
   `RELEASE_PROCESS.md` and a documented deprecation metadata field, but no published support-window promise
   of the kind an OEM program needs.
6. Is IFEX dormant, and does S2DM/VDM inherit its IDL-translation role? Evidence: no push since 2026-08-20,
   27 open PRs, while S2DM ships weekly. Ask the Data Expert Group.
7. AGL's VSS set and the Kuksa/VISS version matrix (census claims carried, not verified here) — a follow-up
   read of the AGL UCB release notes and Kuksa's VSS pin would close the "who actually ships which VSS
   version" question.

## Sources

All URLs read 2026-12-26.

Primary — repositories and release artifacts:

1. https://github.com/COVESA/vehicle_signal_specification — repo metadata (created 2016-03-01, `master`,
   932 commits, 455 stars, 229 forks, `spdxId MPL-2.0`, 16 releases / 24 tags), README goal statement,
   "Generated documentation from latest commit on master branch", PEP-inspired versioning, RC tagging,
   **"VSS-tools is tagged but not released"**, contributor list (BMW AG, Volvo Cars, Jaguar Land Rover,
   Robert Bosch GmbH, Geotab Inc), vss-tools submodule pinning and "preferred version" wording.
2. https://github.com/COVESA/vehicle_signal_specification/releases — v6.1 "Latest", `github-actions`
   "released this 17 Sep", tag `v6.1`, commit `2817646d1808fc7c470c0432fc7f4ed685e5c9e3`, 15 assets with
   sha256 and `2026-09-17T06:5…` timestamps; release list v6.1 → v3.1.1; 6.1 notes (QUDT refs, `enum`
   alternative to `allowed`, GraphQL backward-incompatibility rationale, SENSORIS v1.6 import #918,
   PR #876 "Update to 7.0.0.dev").
3. https://raw.githubusercontent.com/COVESA/vehicle_signal_specification/master/CHANGELOG.md — "only contains
   changes introduced in VSS 3.0 or later"; 6.0 OBD removal, `pattern`, struct defaults, BI items; 5.0 UUID
   removal and OBD deprecation rationale; 3.0 `TractionBattery` rename.
4. https://raw.githubusercontent.com/COVESA/vehicle_signal_specification/master/LICENSE — full verbatim
   Mozilla Public License Version 2.0; clauses cited in §7 (1.4, 1.5, 1.7, 3.1, 3.2, 3.3, 5.1, 5.2, 10.1,
   Exhibit A/B).
5. https://github.com/COVESA/vss-tools — repo metadata (`master`, 633 commits, MPL-2.0 badge), `vspec
   export/compose/diff` command descriptions, version-compatibility table, `pip install vss-tools`.
6. https://raw.githubusercontent.com/COVESA/vss-tools/master/pyproject.toml — `version = "7.0.0-dev0"`,
   `license = {text = "Mozilla Public License 2.0"}`, `requires-python = ">=3.11"`, `ddmodl>=0.8.1`.
7. https://raw.githubusercontent.com/COVESA/vss-tools/master/CHANGELOG.md — 6.1 "VHAL exporter added", Avro,
   qudt, compose/diff, two Breaking items, "Minimum Python version is now 3.11"; 6.0 exporter additions and
   removals; unreleased `ddmodl` 0.7.0→0.8.0 with diff-report regeneration warning, "Franca export removed".
8. https://github.com/COVESA/vehicle-information-service-specification — VISS v3.3 latest, "Status Active"
   and MPL-2.0 badges, "The W3C Automotive Working Group closed in February of 2024 and the work is continuing
   at COVESA", v3.1 truck/trailer widening, Core/Transport/Payload-Encoding + Implementation Guidelines split,
   maintainers (Ulf Björkengren, Ford; Wonsuk Lee, ETRI), `COVESA/vissr`, `viss-southbound-api`, the verbatim
   Adaptive AUTOSAR R24-11 Automotive API Gateway derivation and the `AUTOSAR_AP_*` document names, JASPAR
   Yoriito, `COVESA/eu-data-act`.
9. https://api.github.com/repos/COVESA/ifex — `created_at 2020-07-14T18:49:58Z`,
   `pushed_at 2026-08-20T15:03:51Z`, `updated_at 2026-12-17`, `license.spdx_id MPL-2.0`, `master`,
   Python, 25 stars / 25 forks / 62 open issues, `archived: false`.
10. https://github.com/COVESA/ifex — README definition of IFEX (verbatim in §1), optional-IDL statement,
    project structure (`input_filters`, `output_filters`, `layer_types`, `models`, `transformers`), Python
    ≥ 3.10, DCO contribution terms, Jinja2 codegen, container distribution, playground link.
11. https://github.com/COVESA/s2dm/releases — v0.40.0 "Latest", `18 Dec 12:21`, commit `5abfeba`, changelog
    heading `0.40.0 … - 2026-12-18`, `x-unit` jsonschema addition, `ledger.db` fetched from latest release in
    the docs build, release list v0.40.0 → v0.31.0 with Nov/Dec-2026 dates and recurring contributor set.

Primary — alliance pages:

12. https://covesa.global/project/vehicle-signal-specification/ — "Introduced in 2016", "widely adopted"
    claim, **Lead: Adnan Bekan (BMW), Erik Jaegervall (Bosch)**, **Parent: Data Expert Group**,
    **"Latest Release: v4.1"**, "License: MPL-2.0", weekly Tuesday meeting, aicas/NXP blog and
    "COVESA VSS Adoption With Elektrobit" video listings, plus the Automotive AOSP App Framework spotlight
    blurb ("develop once and then easily deploy to many OEMs").
13. https://covesa.global/project/vehicle-data-model/ — VDM as "COVESA's next step in data modeling
    maturity", VDM-vs-VSS principles sentence, Leads Daniel Alvarez (BMW Group) and Chaitanya Podalakuru
    (Ford), parent Data Expert Group, **S2DM = "Simplified Semantic Data Modeling"**, "License: MPL-2.0",
    `dateModified` 2026-03-26.
14. https://covesa.global/wp-content/uploads/2026/01/COVESA_Overview_Ambassador_202601.pdf — COVESA
    ambassador deck, January 2026. Search-index text: "Data: Harmonizes AOSP vehicle properties with the
    Vehicle Signal Specification. Driving Commercial Vehicle Interoperability Forward." **Caveat: 34-page PDF;
    its text layer could not be machine-extracted at the study cut-off, so this wording is as returned by the
    search index and has not been read in context.**

W3C (archived):

15. https://www.w3.org/TR/vehicle-information-service/ — "W3C Discontinued Draft 29 March 2022",
    `specStatus: DISC`, previous CR 2018-02-13, "Work on this document has been discontinued",
    "It is inappropriate to cite this document as other than abandoned work", VSS cited as "GENIVI v1.0
    March 2017", `wvss1.0` subprotocol, `wwwivi`:443, OAuth 2.0, mandatory TLS, "target platform …
    exclusively passenger vehicles", editors from JLR/ETRI/Vinli/W3C.

Tier-2 / self-published vendor and secondary:

16. https://www.youtube.com/watch?v=i5lQUserQGE — "COVESA VSS Adoption With Elektrobit" (listed on COVESA's
    own VSS project page; content not reviewed).
17. https://www.sonatus.com/blog/using-covesa-vehicle-signal-specification-to-accelerate-sonatuss-next-generation-vehicle-services/
    (2023-02-03) — vendor VSS adoption claim.
18. https://covesa.github.io/vehicle_signal_specification/ — the generated docs site, cited **only** as the
    artifact pass 1 relied on; established here to be a build of `master` (7.0-dev).
19. Census: SW-L12-041 as recorded in `registers/software.csv`; SW-L05-022 and SW-L05-028 as recorded in the same
    file; cross-referenced against SW-L05-035 (also `registers/software.csv`) and `dossiers/D21-aaos-vhal-aidl-vsidl.md` §12.

## Machine-readable summary
```yaml
id: D22
record: SW-L12-041
artifact: "COVESA VSS 6.1 catalogue + vss-tools 6.1, VISS v3.3, IFEX/S2DM/VDM successor family"
owner: "COVESA (Data Expert Group); BMW/Volvo Cars/JLR/Bosch/Geotab authorship core; Ford custodians VISS"
buildable: yes
evidence_grade: A
cert_refs_found:
  - "none public — no conformance programme or certificate register for VSS, VISS, IFEX or S2DM (checked repo, alliance pages, 2026-12-26)"
  - "W3C VISS v1 formally Discontinued Draft 2022-03-29; W3C Automotive WG closed Feb 2024 (w3.org/TR/vehicle-information-service)"
  - "Adaptive AUTOSAR R24-11 Automotive API Gateway derived from COVESA VISS v2 Core/Transport (AUTOSAR spec docs; VISS-side claim)"
licence_model: "MPL-2.0 for the catalogue AND the tooling (GitHub spdxId + raw LICENSE + pyproject.toml); free to consume, no membership required; contributions under DCO; file-level copyleft permits proprietary overlays and non-MPL Larger Works"
adoption_grade: announced
lock_in: low
open_questions:
  - "Any OEM with a dated public production programme on VSS 6.x?"
  - "What does the vss-tools 6.1 VHAL exporter emit, and does Google's SDV Standard Signal Catalog relate to VSS?"
  - "Are generated AIDL/protobuf/DDS outputs from MPL .vspec inputs themselves MPL-encumbered?"
  - "Is VSS a trademark with shipping-label constraints?"
  - "Published support window for a pinned VSS major?"
  - "Is IFEX dormant since 2026-08-20, and does S2DM/VDM absorb its IDL-translation role?"
  - "AGL UCB and Kuksa VSS-version pins (census claims carried, not independently verified)"
```
