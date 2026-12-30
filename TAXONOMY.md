# Taxonomy

The domain model behind [`SRS.md`](SRS.md): what each of the 57 domains holds, where the boundaries are,
and what to do when a row could belong to two of them. Identifier law itself is in
[GOVERNANCE.md §4](GOVERNANCE.md); this document is about *meaning*.

Measured today: **1,183 rows across 57 domains and 12 parts; every domain has at least one row**
(`domains_covered = 57 of 57`). Re-measure with `node tools/check.js`, whose final line prints the row
count, and from `registers/defect-metrics.csv`.

## 1. Assignment rules

Six rules decide almost every case. They are applied in order.

1. **One obligation, one row, one domain.** If a sentence contains two obligations that could be verified
   separately, it is two rows and may be in two domains. Where an author kept them together, the row is
   flagged (`rows_split_candidate = 24`) rather than left to confuse a later reader.
2. **The domain is decided by the artifact the row changes, not by the team that complains about it.** A
   row about a schema another repository consumes belongs to the interface domain even if the pain is
   felt in CI.
3. **A row about *proving* something goes to the proof domain, not the thing proven.** Evidence, digests
   and publication are `EVI`; the measurement they package stays in its own domain. This is why Part 10
   exists and why 47 rows sit in `EVI`.
4. **A row about *our* artifact is Parts 1–10; a row about * somebody else's artifact we depend on* is
   Part 11; a row about what the market or a regulator permits is Part 12.** The same technology appears
   in both — an RTOS is Part 11, our kernel abstraction is Part 3 or 4 — so the test is whose bytes
   change.
5. **The owning role is a domain default, not a per-row opinion.** Each domain declares an
   `Owning_Role` in `registers/domains.csv`, and a row's `Owner` must be a role from the owner vocabulary
   (11 values). Matching the domain default is the convention; deliberately not matching it is legitimate
   when one obligation in a domain is discharged by another role — and it is *counted*, not hidden:
   194 of 1,183 rows name a role other than their domain default (`rows_owner_differs_from_domain_role`).
   A row may not invent a role.
6. **If no domain fits, the taxonomy is wrong.** That is a `domains.csv` amendment with an intent
   statement and at least one row, not a stretch of a neighbouring boundary. `check.js` requires a 2–4
   character code, a declared part, a vocabulary role and a usable intent for every domain.

## 2. The parts

| Part | Question it answers | Rows |
| --- | --- | --- |
| 1 | What is the record that everything else is written into, and who controls it? | 103 |
| 2 | What is exchanged between parties, in what form, under whose schema? | 129 |
| 3 | How is the specification turned into running code that can be built, tested and shipped repeatably? | 151 |
| 4 | What has to be true on the silicon and the vehicle network, and how is that seen from outside? | 152 |
| 5 | How does a party that is not the platform team consume the estate? | 83 |
| 6 | Which external obligations bind the estate, and how is coexistence handled? | 54 |
| 7 | What does a person actually see and do, and how long until their first working result? | 39 |
| 8 | What may be claimed about harm, and with what evidence? | 68 |
| 9 | Is the estate worth operating, and what makes a third party choose it? | 107 |
| 10 | How is any of the above proven to somebody who was not there? | 47 |
| 11 | How does the estate behave against the stacks the market already runs? | 132 |
| 12 | What could stop this being built, shipped, licensed or sold in a given market? | 118 |

Each part carries a reading note in `SRS.md` at its opening; `registers/parts.csv` is the source.

## 3. Domain boundaries

The "not here" column is the operative part: it names the domain a row usually drifts into.

### Part 1 — engineering framework and governance of the record

| Domain | Holds | Not here |
| --- | --- | --- |
| `MET` Engineering method and lifecycle | How engineering work is organised and evidenced irrespective of any artifact: phases, entry and exit conditions, method selection. | A register's field grammar → `REG`; the artifact that records a verdict → `EVI`. |
| `TER` Terminology vocabulary and localisation | Controlled language, one meaning per term, the human-facing translation surface. | Whether a vocabulary file is machine-valid → `REG`; Studio's i18n files → `STU`. |
| `REG` Requirement registers and controlled data | The registers themselves: columns, grammars, allowed values, generators, artifact drift. | Who may approve a change → `CHG`; the link from a row to a test → `TRC`. |
| `TRC` Identity traceability and impact | Stable identifiers, bidirectional need→row→evidence links, impact when a row moves. | The evidence package a link points at → `EVI`; identifier *law* (blocks, renumbering) → `REG`. |
| `CHG` Change control baselines and approval | How a register state becomes frozen, what an approval may and may not assert, withdrawal. | The diff mechanics of an edit → `REG`; release packaging → `BLD`. |

### Part 2 — interface and data contract

| Domain | Holds | Not here |
| --- | --- | --- |
| `IFC` Universal interface definition | Machine-readable definition of every externally visible operation and record: descriptors, methods, fields, presence. | The algebra the types are drawn from → `TYP`; moving records between tools → `EXO`; whether v1→v2 is compatible → `API`. Largest domain (59 rows) for a reason: the interface is where ambiguity becomes expensive. |
| `TYP` Type, unit and range system | The shared type algebra: scalars, units, ranges, enum discipline, dimensional correctness. | A specific operation's payload → `IFC`; serialization bytes → `EXO`. |
| `EXO` Exchange and import-export envelopes | Lossless movement of engineering records between tools and organisations: containers, digests, round-trip fidelity. | The schema inside the container → `IFC`/`TYP`; the OAIF contract generation itself → `OAIF`. |
| `API` Interface compatibility and deprecation | Version pairs, compatibility windows, removal policy, the rules a change must satisfy before it is allowed. | The definition being versioned → `IFC`; migration of third-party content → `LEG`. |

### Part 3 — architecture, implementation and delivery

| Domain | Holds | Not here |
| --- | --- | --- |
| `ARC` Architecture and module boundaries | Layer separation, ownership, replaceability, import direction, the guards that keep a module boundary real. | Rules a single file follows → `IMP`; runtime scheduling behaviour → `RTX`. |
| `IMP` Source implementation discipline | Source-tree rules irrespective of target: error handling, naming, dead code, portability of the bytes. | Build outputs and wheels → `BLD`; structural import gates → `ARC`. |
| `SVC` Service model and lifecycle | Descriptor composition, readiness, dependency ordering of services. | The transport carrying them → `BRG`; process isolation → `ARC`. |
| `RTX` Real-time execution | Scheduling, allocation bounds, determinism, latency budgets at run time. | A profile's declared budget → `PRF`; clock identity → `CLK`. |
| `CFG` Configuration and feature resolution | Deterministic resolution of policy, features and wiring; the profile-to-artifact mapping. | What a profile promises about performance → `PRF`; hardware strapping → `HWP`. |
| `DEP` Dependencies and pinning | Resolved inventory, hashes, upgrade control, vendored third-party bytes. | Licence duties those dependencies carry → `OSL`; supply continuity → `SCP`. |
| `BLD` Build, packaging and distribution | Reproducible build, artifact identity, wheel contents, installability. | The CLI's exit codes → `CLI`; publication of an assurance artifact → `EVI`. |
| `CLI` Command surface and exit contract | Verbs, arguments, exit codes, installed-versus-checkout behaviour. | The check a command performs → its own domain. |
| `TST` Test architecture and structural guards | Suite layout, structural gates, coverage obligations, mutation tests that prove a validator can fail. | A specific SIL/HIL harness → `SIM`; the recorded verdict → `EVI`. |

### Part 4 — target runtime, platform and observability

| Domain | Holds | Not here |
| --- | --- | --- |
| `HWP` Hardware, BSP and board reality | Target admission, errata, electrical reality, component substitution. | A bus's protocol behaviour → `BUS`; the OS that hosts the BSP → `VOS`/`SOS`. |
| `PER` Peripherals and I/O services | GPIO, ADC, PWM, SPI, I²C: ownership, limits, contention. | Timing distribution → `CLK`; the driver's place in the layering → `ARC`. |
| `BUS` Vehicle networks and field buses | CAN, LIN, Ethernet, T1S: behaviour, QoS, load, error handling. | Update payloads carried over them → `UPD`; diagnostic services → `DBG`. |
| `CLK` Time synchronisation, wake and power | Clock identity, sync quality, wake sources, power states and their observability. | Determinism of a task once awake → `RTX`; energy as a product claim → `ADO`. |
| `UPD` Update, rollback and activation | Admission, compatibility of a payload, activation, recovery. | The version policy that admitted it → `API`; the signing duty → `SEC`. |
| `DBG` Diagnostics and fault reporting | Diagnostic service contract, fault capture, turnaround to a workshop. | The telemetry stream out of the vehicle → `OBS`; safety-case handling of the fault → `SAF`. |
| `SIM` Simulation, SIL/HIL and providers | Virtual execution, fidelity, correlation to silicon, orchestration of providers. | Which provider is commercially viable → `ADO`; the structural test gate → `TST`. |
| `OBS` Observability and telemetry | Streams, retention, provenance and privacy of what leaves the vehicle. | Personal-data rules for that stream → `PRV`; the backend data product → `DAT`. |

### Part 5 — SDK, binding, bridge and plugin surface

| Domain | Holds | Not here |
| --- | --- | --- |
| `SDK` SDK surface and offline workflow | What a developer installs, builds, and can do with no network at all. | The generated code itself → `BND`; the protocol it speaks to a target → `BRG`. |
| `BND` Language bindings and code generation | Generated bindings, their inputs, and the guarantees a generator must keep. | The schema being generated from → `IFC`; the public promise of stability → `API`. |
| `BRG` Host-to-target bridge | Broker, provider, protocol, VHAL, SDV and peer mappings. | A bus's electrical or protocol behaviour → `BUS`; the plugin that installs a mapping → `PLG`. |
| `PLG` Extension and plugin model | Third-party extension points, their isolation and their failure containment. | Studio's own UI extension surface → `STU`. |

### Part 6 — interoperability and external standards

| Domain | Holds | Not here |
| --- | --- | --- |
| `OAIF` OAIF contract and conformance | Contract generations, their identity, and validation of our content against the published OAIF schema. | Generic lossless exchange → `EXO`; conformance verdict records → `EVI`. |
| `STD` External standards alignment | Named external standards and the exact, limited form in which we may claim alignment. | A supplier's obligations under that standard → `SCP`/`RLG`. |
| `LEG` Legacy coexistence and migration | Existing ECUs, gateways, tools and data entering the estate; the installed base as a requirement. | Our own deprecation policy → `API`; a third-party OS's upgrade path → `VOS`. |

### Part 7 — product surfaces and developer experience

| Domain | Holds | Not here |
| --- | --- | --- |
| `STU` ZARC-Studio | The Studio product: its surfaces, registers, desktop behaviour, first-screen truthfulness. | The SDK it may wrap → `SDK`; time-to-first-build measurement → `DXP`. |
| `WEB` Public information surfaces | Documentation sites, portals, generated publications and whether they state what is actually true. | The register text they render → `REG`; onboarding flow → `DXP`. |
| `DXP` Developer onboarding experience | Time and effort to a first verified build, measured rather than intended. | The tool that failed during onboarding → its own domain. |

### Part 8 — trust: safety, security, privacy and AI governance

| Domain | Holds | Not here |
| --- | --- | --- |
| `SAF` Functional safety | ASIL allocation, freedom from interference, safety analysis, safety-case inputs. | The evidence package around the case → `EVI`; a malicious-interference threat → `SEC`. |
| `SEC` Cybersecurity | TARA, SBOM, CVE handling, secure boot and keys, incident response. | Personal-data duties → `PRV`; a certified kernel's qualification evidence → `SOS`. |
| `PRV` Privacy and data governance | Personal data: minimisation, retention, deletion, lawful basis. | Telemetry mechanics → `OBS`; a security defect in that path → `SEC`. |
| `AIG` AI and model governance | Model identity, training-data provenance, evaluation, drift, and who may act on a model's output. | A generated binding → `BND`; hallucinated *claims in this register* are governed by `EVI`. |

### Part 9 — portfolio: performance, organisation and adoption

| Domain | Holds | Not here |
| --- | --- | --- |
| `PRF` Profiles, performance and conformance | The profile catalogue, resource budgets, measured envelopes, and which codes are declared. | Enforcement at run time → `RTX`; a conformance verdict record → `EVI`. |
| `ORG` Organisation, ownership and licensing | Governance bodies, contribution policy, licensing posture, support obligations. | Third-party licence text duties → `OSL`; the people roster → nothing here (see §5). |
| `ADO` Adoption, suppliers, pilots and value | Pilots, competitor comparison, cost evidence, exit paths, switching cost. | A supplier's contractual duties → `SCP`; published marketing truthfulness → `WEB`. |

### Part 10 — evidence and assurance

| Domain | Holds | Not here |
| --- | --- | --- |
| `EVI` Evidence, assurance and publication | What may be presented as proven, how the claim is packaged, and the refusal to let an absent run read as a pass. | The behaviour that generated the evidence → its own domain. `EVI` regulates sentences about artifacts; it does not own them. |

### Part 11 — vehicle stack ecosystems and integration targets

Rows here come from the ecosystem study, not from our own code, and each states a condition the study
measured rather than a vendor claim.

| Domain | Holds | Not here |
| --- | --- | --- |
| `VOS` Vehicle operating system platform | Selection boundaries and support obligations for the general-purpose OS hosting non-safety applications. | A certified kernel → `SOS`; our own userspace discipline → `IMP`. |
| `VTZ` Virtualization and partitioning | Hypervisor admission, guest isolation, resource partition, timing preserved across consolidation. | The scheduling bounds inside one guest → `RTX`. |
| `SOS` Safety operating system admission | Qualification of certified kernels and safety RTOS, tool-qualification evidence, dependence claims. | Our safety analysis → `SAF`; the OS product's features → `VOS`. |
| `MID` Middleware and transport conformance | Conformance and substitution obligations across the middleware and transport families a stack can choose. | Our bridge implementation → `BRG`; our own bus behaviour → `BUS`. |
| `VAP` Vehicle application framework and lifecycle | Install, permission, update and retirement contract for applications on the vehicle. | Our update mechanism → `UPD`. |
| `DAT` Vehicle data platform and digital twin | Vehicle-to-backend data products, twin fidelity, retention, data rights. | Telemetry from our own runtime → `OBS`; personal data → `PRV`. |
| `HMI` Cockpit and interaction surfaces | Display, cluster, audio, voice, map, assistive interaction, driver-distraction limits. | Studio's desktop UI → `STU`. |
| `ADP` ADAS and AD ecosystem alignment | Dependence on external autonomy stacks, sensor datasets, scenario libraries, validation services. | Our own simulation harness → `SIM`. |

### Part 12 — market, supply and commercial envelope

| Domain | Holds | Not here |
| --- | --- | --- |
| `RLG` Regional type approval and regulatory conformance | Market-specific legal software boundary, management-system evidence, homologation per region. | Alignment to a technical standard → `STD`. |
| `SCP` Supplier qualification and continuity | Qualification, delivery, escrow, end-of-life, substitution duties owed by and to suppliers. | Their licence terms → `OSL`; the dependency bytes → `DEP`. |
| `OSL` Open-source and third-party licence obligations | Copyright, contribution, copyleft, notice and derived-code duties for third-party material. | Our own licensing posture → `ORG`. |
| `COM` Commercial model and entitlement surfaces | Entitlement, pricing, subscription, after-market access arising from how the product is sold. | Adoption economics evidence → `ADO`. |
| `ECW` Ecosystem surveillance and study control | Currency, sourcing, confidence and non-claim rules governing the external information this register relies on. | The study's findings → their subject's domain; `ECW` owns the *discipline* of keeping them current. |

## 4. Recurring confusions

Five pairs account for most mis-assignment. The deciding question for each:

- **`IFC` vs `EXO`** — *Is the thing being defined a contract both parties read, or a file that must
  survive a round trip?* Contract → `IFC`; bytes that must not change → `EXO`.
- **`ARC` vs `IMP`** — *Does the rule constrain a relationship between modules, or the content of one
  module?* Relationship → `ARC`; content → `IMP`.
- **`EVI` vs the subject domain** — *Is the row about the artifact, or about the sentence attached to the
  artifact?* Sentence → `EVI`.
- **Part 3/4 vs Part 11** — *Whose bytes change if this is not met?* Ours → Part 3 or 4. Someone else's
  product or our choice among theirs → Part 11.
- **`PRV` vs `OBS` vs `SEC`** — *Is the harm disclosure of personal data, loss of visibility, or
  unauthorised access?* Each has its own domain and its own owner role, and conflating them is how a
  privacy defect gets filed against an observability row.

## 5. What the taxonomy deliberately does not classify

Three things are outside the domain model, and are recorded as absences rather than forced into a
neighbouring domain:

- **Named people.** No register column holds a person; roles are used, and the study corpus keeps its
  anonymised entity files separately under `studies/sdv/registers/`.
- **Project state.** Whether anything happened is not a taxonomy question; every row is `DRAFT` with
  `Evidence = NOT RUN`, and `Status` never encodes progress.
- **Vendor preference.** Part 11 records conditions measured about products; it does not rank them, and
  no domain exists for "chosen stack" because that decision belongs to the owner.

## 6. Changing a boundary

A domain boundary is normative text with downstream citations, so it moves slowly and visibly:

1. Change `Intent_of_the_domain` in `registers/domains.csv` and, if the meaning shifted, re-read every
   row currently in that domain against the new wording. `check.js` requires the intent to be present and
   at least four words; it cannot judge whether your rows still fit.
2. Move a row only by editing its `Domain` field and re-running the build; the identifier keeps its
   domain code, so **a row that changes domain changes identifier** and the old number is retired rather
   than reused. Prefer adding a sub-clause or splitting the row over relocating it.
3. Adding a domain is a reviewed change to `domains.csv` plus `SRS.md` regeneration, with the new code
   unused in any existing identifier and at least one row assigned to it on the same commit.
4. Splitting a multi-obligation row creates new identifiers from the authored block (`201+`) and retires
   nothing; the flagged counts in `registers/defect-metrics.csv` are expected to fall as this work is
   done.

## 7. Release scope is a projection, not a domain

Domain assignment answers *which engineering area owns this obligation*. The Genesis release class answers a
different question — *does the first supported release take this obligation on* — and the two axes never
substitute for each other:

- A row keeps its domain, identifier, part, gate, scope, owner and applicability whatever its Genesis class
  is. `hardware-dependent` does not move a row out of its domain, and `genesis-mandatory` does not promote
  it out of `Status=DRAFT`.
- The class lives only in generated tables (`registers/genesis-classification.csv` and the matrices derived
  from it), produced by the ordered ladder in `registers/genesis-rules.csv`. It is deliberately absent from
  `registers/master.csv`: a release slice has to be deletable without touching the normative register.
- `tools/check.js` refuses a row carrying two classes or none, and `tests/registers.test.js` pins the seven
  class names independently of the ladder, so widening or narrowing the set in data cannot agree with itself.
- Where a boundary question is genuinely about release scope — whether an AI capability is research or
  product, whether a portfolio duty is a release obligation — the answer is an owner decision recorded in
  `registers/genesis-open-decisions.csv`, not a domain edit made here.
- Splitting a row to move only part of it into Genesis is the same act as any other split: it takes a new
  identifier from the authored block, retires nothing, and is governed by §6.3 and §6.4 above.
