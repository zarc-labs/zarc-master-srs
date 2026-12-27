# IBM Engineering Requirements Management DOORS (Next and Classic) — IBM

**Layer** L11 · **Census records** SW-L11-045 (DOORS Classic), SW-L11-017 (DOORS Next / DNG + legacy) · merged context: L11-008 (IBM), SW-L11-044 (ReqIF) · **As of** 2026-12-26 · **Confidence** high (§2, §6, §7, §9 — IBM primary); medium (§8 — no public register); see §12 for the two census corrections this dossier carries.

## 1. What it actually is

**Two products, one brand, roughly a quarter-century apart.** Everything useful about DOORS in 2026 comes from refusing to treat them as one item, which is exactly what the market (and wave 1's SW-L11-017 title, "DOORS Next (plus legacy Rational DOORS Classic 9.x)") keeps doing.

**DOORS Classic** — IBM Engineering Requirements Management DOORS, 9.7.x line, PID **5724-X82** [S1]. This is a **Windows thick client over a standalone project database**. The unit of work is the *module* (a spreadsheet-like requirements document), grouped into a *folder* structure; cross-project tracing is done with **link modules** and **baselines** at module level. Its automation layer is **DXL**, a proprietary scripting language embedded in the tool that drives custom attributes, layout, views, checks and batch reports. IBM's own migration documentation is the cleanest external description of what that means structurally: the things it enumerates as migratable are "project structure; attributes and types; **Attribute DXL and Layout DXL content as calculated values**; views; **tables as XHTML renderings**; internal links; outbound OSLC links; external links to web URLs; OLE objects; pictures; text styling" [S5]. Read that list as an inventory of the asset: a DOORS Classic installation is a requirements database **plus a body of executable presentation and validation logic** plus a set of authored views. There is no web tier, no REST surface comparable to the ELM applications, and no plugin architecture that a programme can build on beyond DXL.

**DOORS Next** — IBM Engineering Requirements Management DOORS Next (historically "Rational DOORS Next Generation", RDNG; still abbreviated **DNG** inside IBM's own support material [S7]). This is a **web application on the Jazz platform**: it does not stand alone. It installs alongside Jazz Team Server, which hosts authorisation and the shared repository, and it is one application inside the **IBM Engineering Lifecycle Management (ELM)** suite — alongside Engineering Workflow Management, Engineering Test Management, Rhapsody Model Manager, Jazz Reporting Service, Engineering Insights and Publishing [S4]. Its data model is **OSLC linked data** (artefacts addressed by URI and linked across servers) rather than in-database link sets. IBM's 7.2 download page describes the operational shape precisely: a relational database (**Oracle or IBM Db2**), **WebSphere Liberty** hosting Jazz Team Server and the other applications, a mandated **reverse proxy** (IBM HTTP Server 9.0.5 included), and **IBM Common Licensing Server** "when you use Engineering Lifecycle Management applications with token or App Points licenses" [S4].

**What neither one is.** Not a compiler-adjacent tool, not target-bound, not an AUTOSAR artefact — DOORS has no notion of an ARXML, a signal, or a memory partition (the interface to the ECU chain is a file handoff; see §4 and D44 §3–§4). Its function on a vehicle programme is **as the substrate the evidence lives on**: the system requirement baseline of record, the place an ASPICE SYS.2 / SWE.1 review walks, and the artefact an OEM sometimes names as a contractual deliverable (§9). The commercial consequence is that DOORS is bought by programme offices and chief-system-engineers, not by ECU developers — which is why its installed base is sticky in a way that developer-tool installed bases are not.

**Naming, for the record** (this confusion is load-bearing when reading RFQs and CVs):

| Marketing name (2026) | Former name | Short form in use |
|---|---|---|
| IBM Engineering Requirements Management DOORS (9.7.x) | Rational DOORS 9.x | "Classic", "DOORS 9" |
| IBM Engineering Requirements Management DOORS Next (7.x) | Rational DOORS Next Generation (RDNG), "DOORS NG" | "DNG", "RM" |
| IBM Engineering Lifecycle Management (ELM) | Rational Team Concert / Quality Management / DOORS NG bundle ("CLM") | "the suite" |

Wave 1's phrase for the Classic lock-in — **"accidental rather than designed"** [SW-L11-045] — is tested in §9 and holds, with the specific mechanism identified.

## 2. Version and release reality

Wave 1 flagged one date as needing re-verification against IBM primary material. It now has it, and the verified picture is different from the one the competitor-blog citation implied.

### 2.1 The lifecycle table, from IBM's own pages

| Product | Version | PID | Announced / GA | Transition to extended/sustained or **End of Support** | Source letter | Support policy |
|---|---|---|---|---|---|---|
| Rational DOORS (Classic) | **9.6.x** | 5724-X82 | End of Marketing **2014-06-02** | **End of Support 2025-09-30** | 923-0634 | Support and Subscription (S&S) [S3] |
| Engineering Requirements Management DOORS (Classic) | **9.7.x** | 5724-X82 | GA **2019-06-14** | **None published** | 219-343 | "Standard (S): minimum 3 years support with extension of 2 years", overridden by an explicit indefinite-sustain statement [S1] |
| DOORS Next | **7.0.2** | 5724-W87 | GA **2020-12-11** | **End of Support 2025-09-30** | AD24-0598 | Advanced Support / S&S / **Extended Support (no Critical Defect Support)** [S3] |
| DOORS Next | **7.0.3** | — | GA **2023-10-31** | Extended/Sustained or EOS **2026-09-30**; extended availability completes **2028-09-30** | 223-0680 → AS25-1468 | See §2.3 policy change [S6] |
| DOORS Next | **7.1.0** | — | GA **2024-10-31** | Transition **2027-11-30**; extended completion **2031-11-30** | AD24-0746 → AD26-1243 | **Support Cycle-3 (3+1+3)** [S2] |
| DOORS Next | **7.2.0** | — | GA **2025-12-18** | none published | AD25-1794 | Support Cycle-3 (3+1+3) [S2] |
| ELM / DOORS Next | **7.3** | — | **GA 2026-11-12** | — | announcement, published 2026-11-12 | current release [S8] |

Three things in that table matter to a buyer and none of them appear in vendor comparison content.

**(a) The September-2025 cliff was real but it was a *version* cliff, not a *product* cliff.** Two rows land on 2025-09-30: DOORS Classic **9.6.x** and DOORS Next **7.0.2**. A 2026 programme still on 9.6.x is twelve years past end of marketing; a 2026 programme still on DNG 7.0.2 is five years past GA. But the **current Classic line, 9.7.x, has no published end of support at all** [S1][S3]. IBM's own words, on the 9.7.x support page last updated 2026-02-16:

> "IBM Engineering Requirements Management DOORS 9.7.x **still has a significant user base** and in the interest of protecting these customers use of DOORS, IBM will continue to support for Engineering Requirements Management DOORS 9.7.x and its supported components **beyond the typical three year period**. **IBM will give customers at least 12 months of notice prior to the end of support date.**" [S1]

That is the vendor, in writing, declining to set a forcing function on the legacy estate — and simultaneously the best public statement that the legacy estate is large enough to be worth protecting. Both halves of that sentence are useful to a diligence read: IBM's commercial interest is in sustaining Classic, not in migrating it.

**(b) The "unsupported after September 2025" case is worse than "no support".** IBM's own row for DNG 7.0.2 qualifies the Extended Support tier as **"no Critical Defect Support"** [S3]. On the legacy side, a 9.6.x customer's realistic 2026 options were: move to 9.7.x (in-place, same PID, low risk), or stay and be uncovered. Neither option pressures a migration off DOORS; both keep the requirement data in DOORS.

**(c) The next near-term date is 2026-09-30 — already passed for 7.0.3** — with 7.1.0's transition at 2027-11-30 and extended coverage to 2031-11-30 [S2][S6]. Note the shape: the *Next* line now carries IBM's standard modern lifecycle arithmetic, the *Classic* line carries a bespoke commitment.

### 2.2 Cadence, measured against the automotive cycle it is sold into

DNG 7.0.2 (2020-12) → 7.0.3 (2023-10) → 7.1.0 (2024-10) → 7.2.0 (2025-12) → 7.3.0 (2026-11) [S2][S3][S6][S8]. That is **34 months of nothing, then roughly one release per year**. The 7.2 line had reached **iFix005** by the time 7.3 shipped [S4]. Interpretation for a programme:

- A vehicle programme's requirements baseline is typically frozen for a *model generation* (4–7 years). ELM's own support window per release is 3 years + 1 + 3 under Support Cycle-3 [S2], which means a programme can span **two ELM majors inside one vehicle life** and must therefore plan an ALM upgrade as a mid-programme event — an upgrade nobody budgets for and which touches the audit trail (§10).
- IBM's release *content* is being written for this cycle. ELM 7.3's headline items are rich-text attributes and HTML editing in DOORS Next, **Microsoft Entra ID authentication and OAuth 2.0**, **Java 21 support, FIPS 140-3 cryptographic support**, and **IBM Engineering AI Hub with managed Model Context Protocol (MCP) access to ELM and IBM Rhapsody engineering data** [S8]. Read plainly: the platform's auth, crypto and AI-substrate layers were, until November 2026, a generation behind, and the roadmap invests in *Next*, not Classic.
- On the Classic side there is no cadence to measure. 9.7.x GA'd 2019-06-14 and has been *sustained* since; the most recent level wave 1 could evidence (9.7.2.12) came from reseller listings, not from IBM's own page [SW-L11-045], and the 9.7.x support page fetched 2026-12-26 does not enumerate a fixpack ladder (§12 item 10).

### 2.3 Deprecations in flight: the terms move, not just the code

One dated fact that belongs in a diligence file: IBM moved the DOORS Next 7.0.X line **off its "Enhanced" (5+3) support policy and onto "Standard" (3+2) as of July 2020**, referenced by announcements 220-294 / ZP20-0365, and the 7.0.3 row consequently carries a 2026 transition rather than a 2028 one [S6]. Buyers holding long vehicle programmes should note the mechanism: a lifecycle *commitment* was shortened for an already-shipped version by a corporate policy change, not by a product decision. That is a contract term, and it is the kind of term that surfaces in the middle of a programme.

### 2.4 Adjacent roadmap signal

The 7.2 download inventory also lists **IBM Rhapsody Systems Engineering**, "a cloud-native and web-based tool for teams to collaborate in designing systems using **SysML v2**", and notes "A Rhapsody workstation client is required to load models into Rhapsody Model Manager" [S4]. IBM's forward investment in MBSE sits next to DOORS rather than inside it — relevant to §9 and §11, because the "requirements to architecture" continuity that automotive buyers are being sold in the DOORS estate is being built in a different product.

## 3. Interfaces a developer touches

Split by product, because they share nothing at the interface level.

**DOORS Classic (9.7.x):**

- **DXL** — the proprietary scripting layer. Two distinct kinds, named separately by IBM: **Attribute DXL** (computes attribute values) and **Layout DXL** (drives the view) [S5]. Everything from a customer-specific colour rule to a completeness check to a generated report exists as DXL, and it is the single largest non-portable asset in the estate.
- **The module / object model** — modules, folders, baselines, link modules, object text with in-cell formatting, OLE objects and embedded pictures [S5]. This is what "a DOORS module" means when it appears as a deliverable.
- **File interchange** — ReqIF and the older DOORS native/text exchange formats. Wave 1's SW-L11-044 records ReqIF 1.0/1.1/1.2 export "from version 9.4 onward"; IBM's own docs topic "Exchanging requirements with other databases" for 9.7.2 is the place to confirm the exact matrix (that URL reaches IBM's docs SPA and renders as a shell in this environment — see the SHARED-2 access note; carried as census-supplied, §12 item 5).
- **No comparable API architecture.** SW-L11-045's "No web or API architecture comparable to the ELM suite" is consistent with the evidence available: IBM's migration path *out* of Classic is a batch export run from a client against a server, requiring "IBM Engineering Requirements Management DOORS client 9.6.1.3 or later" [S5] — that is, the exit interface is a version-gated client, not a service.

**DOORS Next / ELM (7.2–7.3):**

- **Web UI plus OSLC artefact addressing** — requirements are URI-addressed resources in a project area; cross-server tracing runs through the **Link Index Provider (LDX)**. IBM's own tuning reference describes the runtime topology: "The DOORS Next server can send requests to the Jazz Team Server for licensing, to the Link Index Provider for cross-server links, and to any other Engineering…" [S9] — an operational fact that only matters if you are sizing a deployment, which is precisely the diligence point (§6).
- **REST / OSLC integration.** Wave 1's SW-L11-017 names the "Automation Skills (OSLC REST) API"; that specific API-brand label was not re-verified against an IBM page in this session (§12). What *is* verifiable from IBM primary: the suite is built on OSLC links (migration explicitly migrates "**outbound OSLC links**" [S5]) and **Publishing** "generates documents from IBM Engineering Lifecycle Management applications **and selected applications from other vendors that use XML and REST interfaces**" [S4] — i.e. the extension surface is XML/REST over the Jazz data model.
- **Jazz Team Server** as the shared spine: authentication, licence consumption, and the repository all sit there; applications install into WebSphere Liberty instances alongside it, and Publishing/Document Builder installs into a **separate package group with its own Liberty runtime** [S4].
- **Auth and crypto in 7.3**: Microsoft Entra ID and OAuth 2.0; Java 21; FIPS 140-3 cryptographic support [S8]. Before 7.3, enterprise SSO on this estate generally meant the Jazz Authorization Server / LDAP path (the 7.2 download inventory ships a **"Jazz Authorization Server"** package at 527 MB [S4]) — which is why Entra ID support is worth dating.
- **MCP**: ELM 7.3 exposes engineering data to agents through IBM Engineering AI Hub "managed Model Context Protocol (MCP) access to ELM and IBM Rhapsody engineering data" [S8]. This is the first AI-substrate interface on either side of the DOORS estate, and it exists only on the Next side.
- **Adjacent clients that arrive with the same installer** — Eclipse 4.31 and Microsoft Visual Studio 2022 clients for EWM, plus a "Source Code Control Interface" integration [S4]. Relevant to ALM-adjacent traceability, not to requirements authoring.

**Proprietary versus standard surface.** The only genuinely standard-facing surface in this family is OSLC (an open community specification) plus ReqIF at the file boundary. DXL is proprietary, the Jazz repository model is proprietary, the module/project-area semantics are proprietary, and — as of 2026-11-12 — the MCP endpoint is an IBM-managed service. Everything a programme automates on top of DOORS is therefore on the proprietary side of that line except the links themselves.

## 4. Standards and conformance

| Claim | Status | Evidence and date |
|---|---|---|
| OSLC linked-data requirements management | IBM implements it; migration preserves "outbound OSLC links" and external web links [S5] | IBM primary, doc for 9.7.1 |
| ReqIF 1.0/1.1/1.2 support, Classic 9.4+ | **conformant-by-claim**; conformance is not tested by a public register | wave 1 SW-L11-045/044; IBM docs URL not renderable in this environment (§12) |
| ISO 26262 Part 6 / Part 8 work products, ASPICE evidence "supported" | **tool support, not a certificate** — see §5 | wave 1 SW-L11-017 `standards`; no IBM safety artefact found |
| AUTOSAR | **none.** DOORS is not ARXML-aware and makes no AUTOSAR conformance claim | absence-of-evidence finding; see D44 for where ARXML actually lives |
| FIPS 140-3 cryptographic support, ELM 7.3 | vendor **claim of support**, in a product announcement; no certificate reference given | IBM announcement, 2026-11-12 [S8] |
| SysML v2 | **adjacent product only** (IBM Rhapsody Systems Engineering), not DOORS Next | [S4] |

**Separate the three words, because they are conflated constantly in this layer.** *Conformant* — ReqIF: DOORS reads and writes the OMG format; nobody has published a test report saying so, and OMG publishes no public conformance register for ReqIF tooling that this dossier could reach. *Compatible* — OSLC: DOORS Next is compatible with other OSLC servers to the extent links resolve; IBM's own migration doc shows the practical limit, since only **outbound** OSLC links migrate [S5] (inbound links from other tools are not in the migrated set). *Certified* — nothing. IBM publishes no certificate reference for DOORS Classic or DOORS Next under any scheme (ASPICE is an assessment of the *user's* process, not a product certification; ISO 26262 tool qualification is a customer-side activity, §5).

**The requirement-to-code standard gap.** On a real programme the traceability chain is *system requirement (DOORS) → software requirement → SWC/ARXML → code → test*. Nothing in DOORS bridges the second step to the AUTOSAR artefacts; the bridge is a ReqIF or CSV handoff and, in the AUTOSAR world, tooling in PREEvision/DAVCI/tresos-adjacent chains (cross-ref D44 §3–§4, D06, D07). Wave 1's SW-L11-044 says this directly: the chain in practice "is ReqIF snapshots plus generated matrices plus a lot of manual attestation". DOORS's standards story is therefore strong exactly where it does not differentiate (it invented the category) and silent where the programme's evidence actually breaks.

## 5. Certification and safety posture

**No certificate reference exists publicly for either product.** `cert_refs_found: [none public]`. Searches across IBM product and support pages on 2026-12-26 returned no safety manual, no ISO 26262 tool-qualification kit, no TCL classification statement, and no assessor report for DOORS Classic 9.7.x or DOORS Next 7.x. This is a **negative finding, reported as such**, and it is the correct answer for a requirements-management tool rather than evidence of negligence — but it is the answer a Tier-1 needs in writing before it can cite the tool in a safety case.

**What that means operationally.** Under ISO 26262-8 the confidence-in-use argument for a software tool is built by the *integrator* from the tool's intended use, its verification/qualification state, and the environment in which it runs. For an ALM database, the inherited assumptions are the ones wave 1 recorded: "it stores the evidence. Customers frequently must qualify the installation (backup, integrity, access control) for their own audit case" [SW-L11-017]. That framing is right and should be read as the whole of the safety story here — **the tool supports the safety activity; it is not itself a safety element, and it is not sold with a qualification kit** on any public page found.

**Where the two products diverge on integrity-relevant capability, dated:**

| Property | DOORS Classic 9.7.x | DOORS Next / ELM 7.3 |
|---|---|---|
| Centralised, access-controlled web repository | no (file/server-based modules) | yes — Jazz Team Server, role-based CAL capabilities [S7] |
| Enterprise identity federation | no published Entra ID/OAuth support | **Microsoft Entra ID authentication and OAuth 2.0**, GA 2026-11-12 [S8] |
| Cryptographic module posture | no published FIPS claim | **FIPS 140-3 cryptographic support** claimed [S8] |
| Change history / baseline | module-level baselines; **"Only the current version of modules is migrated"** and "Historical data is not migrated" [S5] | full versioned history in the Jazz repository |
| Auditability of the record after migration | degraded — the legacy server must remain reachable because migration "creates links in DOORS Next that link back to the corresponding records in DOORS" [S5] | n/a |

The FIPS and Entra items are **security** features, not functional-safety features, and should not be quoted as either in a customer questionnaire. But they are the evidence that the *integrity controls an assessor probes* (authentication, transport, cryptographic module validation) have a published story on the Next side and none on the Classic side. A programme running its ASIL-B+ requirement baseline on a 2019-GA Windows thick client whose support terms are "we'll tell you 12 months ahead" [S1] is carrying that argument into every audit, every year, indefinitely.

**ASPICE.** Requirements management is where ASPICE CL1/CL2/CL3 evidence is *stored*, not where it is *generated*. No tool makes a capability-level claim. DOORS appears in ASPICE assessments as an evidence repository whose completeness, consistency and configuration control are examined directly — which is why the access-control and backup qualification above is the real deliverable, and why the migration constraints in §9 are the real risk. If a programme migrates mid-assessment-cycle, the traceability matrices that an assessor asks for are generated assets whose provenance is split across two systems, one of which is read-only and one of which has no history [S5]. That, not licence cost, is the thing that makes ALM migrations get abandoned (§10).

## 6. Hardware and OS reach

**DOORS Classic: client-side Windows; no target, no guest, no BSP.** The product is a desktop requirements editor talking to a DOORS server. It is not target-bound — wave 1's SW-L11-045 says "Not target bound" and that is the entire hardware story. The engineering-relevant consequence is the mirror image of an OS dossier: DOORS's platform dependency is on the *programme's* desktop estate, and the only version gate IBM states publicly in this flow is that migration requires **DOORS client 9.6.1.3 or later** [S5]. There is no Linux or macOS client offered in the 9.7.x material fetched, and the ELM licence/support document's platform metadata for the suite is "Platform Independent" [S7] — which applies to the server-side applications, not to the Classic client.

**DOORS Next / ELM: server estate, not silicon.** From IBM's own 7.2 download inventory [S4]:

- **Database — Oracle or IBM Db2** (verbatim: "IBM Engineering Lifecycle Management applications require a relational database, either Oracle or IBM Db2"). Each client licence "includes a limited license to run one instance of IBM Db2 Standard Edition"; "For large deployments using Db2, you might need to purchase licenses for IBM Db2 Advanced Edition".
- **Application server — WebSphere Liberty**, embedded or separately installed; each client licence "includes a limited license to run one instance of WebSphere Liberty".
- **Reverse proxy — required**: "Ensure that you use a reverse proxy server with Engineering Lifecycle Management applications. IBM HTTP Server 9.0.5 is included".
- **Licence server — IBM Common Licensing Server** for token or App Points licences; built into JTS for other licence types.
- **Install platforms** — web installer for **Windows x86-64** and **Linux x64**, plus **Linux for System z**, **Linux on Power**; native installers for **IBM i (LICPGM, 5057.82 MB)** and **z/OS (SMP/E, 6249.38 MB)**.
- **Containers — "ELM on Hybrid Cloud"**: "containers of the Engineering Lifecycle Management applications coupled with an operator", deployable on **Red Hat OpenShift Container Platform (on-premises)**, **Red Hat OpenShift on IBM Cloud**, **IBM Cloud Kubernetes Services**, and "Other OpenShift or Kubernetes services in private clouds, or on-premise" — and critically: "a deployment option **included as part of your existing IBM Engineering Lifecycle Management on-premises entitlements (licenses)**", with an **Air Gap Utility** for offline installation [S4].
- **Java** — 7.3 adds **Java 21 support** [S8]; the EWM SDK on the 7.2 page is stated "compatible with JAVA 17 and later versions" [S4].

That last item is the most commercially interesting line in this section: **the containerised path costs no additional licence entitlement under IBM's own text** and the air-gap utility exists, which together mean an OEM or Tier-1 can move ELM into its own Kubernetes/OpenShift estate (or an offline enclave for a classified/ITAR-style programme) without renegotiating the licence. Any assessment of ELM that treats it as "2015 on-prem Java/web app" is out of date as of 2026-11-12.

**Scale, from the vendor's own operational text.** IBM publishes a tuning reference "for high user loads and large configurations" for DOORS Next 7.2.0 and describes cross-server request traffic to JTS and LDX [S9]; the 7.2 page also ships a **Distributed Cache Microservice** [S4]. This is a heavyweight enterprise deployment profile — the reason partner-hosted ELM SaaS exists as a business (wave 1 names Requisis, SodiusWillert [SW-L11-017]) and the reason migration to a lighter web ALM is partly an ops-cost argument rather than a licence argument (§11).

**BSP / hardware vendor coupling: none.** DOORS creates no dependency on a silicon or BSP vendor, and no silicon vendor's roadmap constrains it. In an SDV-stack risk register, this layer is the only one where the hardware coupling is zero — which is exactly why the lock-in here has to be created by data, automation and process instead (§9).

## 7. Licensing and commercial terms

**The metric is role-based client access licences (CALs), and IBM publishes the roles.** IBM Support document ibm17266577, **modified 2026-03-21**, scoped to ELM versions "7.0.2;7.0.3;7.1.0;7.2.0", opens with: "ELM licenses are role-based, meaning each license is designed for a specific type of user and level of interaction with the system" and states "Licenses define the maximum capabilities a user can access" [S7].

For DOORS Next specifically, the relevant tiers in that document [S7]:

| CAL | What it permits | Consequence for an automotive programme |
|---|---|---|
| **Analyst** (DNG) | "Full read and write access to: Requirements Management, Change Management, Reports, Planning"; read access to SCM, Test Management, Build System, Design Management | The tier every requirements engineer needs. The RM write population of the programme is the licence bill. |
| **Contributor** (DNG) | "Full read and write access to Change Management and Reports; **Read access to all other domains**" | The tier for the broad audience — and it is *read-only* on requirements, which is the point most comparison content gets wrong. |
| **Quality Professional** (ETM) | Full write on Test Management; "**Limited** Requirements Management capabilities: Create requirements and requirement collections from ETM" | Test teams can create requirements from ETM but not own RM. |

And the load-bearing detail for cost modelling, quoted verbatim from the same document's "Important limitation": **"The following require a DNG Analyst license: Creating custom requirement types; Editing requirement project or artifact templates; Editing most graphical requirements artifacts (e.g., screen flows, UI sketches, use case diagrams)"** [S7]. So the template/type authoring that an OEM's methodology group does — the work that makes the tool usable at scale across programmes — is gated to the top tier. IBM's own best practice is also published: "a user should normally have only one license assigned", "Assign one license per user, based on their primary role", "Choose the lowest license level that meets the user's functional needs", and — the phrase that shows where the money is — multiple licences "can lead to unexpected **token consumption**, make license usage harder to track, and cause **confusion during audits or reviews**" [S7].

**Two consumption models coexist** (both IBM-published, no vendor comparison content needed):

1. **Named/role CALs** — the role table above, with the licence server built into Jazz Team Server.
2. **Concurrency tokens and CLC-style "App Points"** — "IBM Common Licensing Server is needed when you use Engineering Lifecycle Management applications with **token or App Points licenses**" [S4]. "App Points" is IBM's CLC sub-capacity currency. This corroborates wave 1's `license` field for SW-L11-017 ("ELM application-add-on licence model (CLC, monthly or annual), increasingly sold as SaaS through partners") on the *mechanism*; the *subscription term* wording (monthly/annual) was not re-verified against an IBM page and should be treated as census-supplied (§12).

**Bundled infrastructure entitlements are part of the deal, not an afterthought**: each client licence carries a limited right to run one Db2 Standard Edition instance and one WebSphere Liberty instance, with Db2 Advanced potentially required at scale [S4]. A buyer comparing "Codebeamer on PostgreSQL" against "ELM" should price the DBA stack, not just the CALs.

**DOORS Classic** is licensed under the **International Program License Agreement** (IBM's own field on the 9.7.x page) with PID **5724-X82** [S1]. Perpetual-vs-subscription split, entitlement transfer rules and the "legacy entitlements" characterisation in SW-L11-045 are **not published**; wave 1's phrasing "often still on legacy entitlements bought decades ago" is an inference that is plausible and cheap to test only via a customer's own contract. Recorded as such.

**Pricing: not published.** No unit price for any ELM CAL, for a DOORS Next subscription, or for a DOORS Classic licence was found on IBM public pages or reseller pages reviewed on 2026-12-26. This is the expected answer for this layer and not a research failure: ALM pricing at automotive scale is quoted per programme/partner, and the deal is usually an enterprise ELM agreement (or an ILAN/PAS renewal) rather than a SKU. **Evaluation access, however, is public** — the 7.2 download page ships installers with "trial license keys to unlock the capabilities provided by the applications" and a "Start trial" path [S4], so the technical evaluation gate is deployment effort, not procurement.

**Source availability: none.** No source for either product is offered. There is no redistribution question because nothing is redistributed into a vehicle.

## 8. Adoption evidence

**There is no public register of who runs DOORS in automotive, and that is the finding.** Wave 1's line — "Still the largest installed base of requirements data in automotive and aerospace, largely frozen rather than growing" [SW-L11-017] — is directionally supported but **unproven as a market-share statement**: no analyst number, no vendor disclosure and no OEM statement quantifies DOORS penetration of automotive requirement baselines in the material reachable on 2026-12-26. Grade for that specific claim: **C (inference)**, grade for *existence* of a large legacy estate: **A/B (primary)**.

**What is actually evidenced, strongest first:**

1. **The vendor, for its own commercial reason, states the estate is large.** "DOORS 9.7.x still has a significant user base and in the interest of protecting these customers use of DOORS, IBM will continue to support… beyond the typical three year period" [S1] (page last updated 2026-02-16). This is the single best public statement in the file, and it is dated 2026.
2. **The artefact itself appears as a contractual deliverable in a live defence-vehicle procurement.** A US Army Next-Generation Combat Vehicle / Optionally-Manned Fighting Vehicle solicitation requires delivery of "the IBM Rational DOORS module (.rif) and respective DXL" — i.e. the prime must hand over the DOORS module *and its scripts* as data. (Retrieved 2026-12-26 from the solicitation text; **not automotive**, but the mechanism — a customer defining the deliverable *as* a DOORS artefact — is the same one that keeps OEM baselines in DOORS.) Grade: A for the mechanism, and note the platform is tracked, not a road vehicle.
3. **Systems-engineering literature treats a DOORS module as the de facto requirements baseline.** A CIMdata MBSE position paper describes the system concept document as "often a DOORS module" (retrieved 2026-12-26). Grade: B, secondary, industry-analysis house rather than vendor.
4. **A migration-services ecosystem exists and is self-selecting.** SodiusWillert and Pro-Active Software publish ELM/DOORS-next migration practices (wave 1, [SW-L11-045] `ecosystem`); the existence of firms whose revenue depends on moving customers off DOORS corroborates both the size of the estate and the difficulty of the exit. **This is not evidence of DOORS weakness** — it is the same evidence read from the other side.
5. **Skills market.** Training-catalogue listings on 2026-12-26 show an **"S2000-001 IBM Engineering Requirements Management – DOORS Next v7.x Specialty"** badge and multiple "Essentials for IBM Engineering Requirements Management DOORS Next" course entries, plus résumé sample text pairing "Doors Next Generation, ClearQuest, ReqPro" with legacy-ALM skill sets. Grade: C, **single-source:** no IBM page confirming exam population or candidate volumes was reachable. Treat as a proxy for a maintained skills ecosystem, nothing more.
6. **Competitor content volume.** Jama and others publish entire articles on "why migration efforts from IBM Rational DOORS to DOORS NG are failing" [wave 1 source, tagged *single-source:* by wave 1 on the failure-rate claim]. Retain the competitor label — it is a marketing argument, not a measured failure rate.

**Automotive-named programmes: none found.** No OEM or Tier-1 is publicly identified by IBM in any fetched page as a DOORS customer. `adoption_grade: in-production` reflects the *product line* state (9.7.x actively supported with no EOS; 7.3 GA since 2026-11-12), not a disclosed vehicle programme. Anyone reading this table should carry that distinction into the master document: **in this layer, adoption is evidenced by the vendor's support policy, not by programme names** — and that asymmetry is itself the strongest available indicator that the estate is legacy and stable rather than growing.

## 9. Lock-in mechanics

Wave 1 rated DOORS Classic's lock-in **"Accidental rather than designed: two decades of DXL scripts and organisational habit, plus an OEM preference for the tool everyone already knows how to audit"** [SW-L11-045], and rated the DOORS Next/legacy record as "the strongest lock-in in the whole ALM layer" [SW-L11-017]. Both statements survive testing, and IBM's own migration documentation supplies the mechanism.

**"Accidental" is the right word, in the strict sense: no deliberate forcing function was found.**

- **No published end of support on the current Classic line**, and an explicit vendor commitment to 12 months' notice before one exists [S1]. A designed lock-in would pair a frozen product with a deadline; IBM declined both.
- **No sealed container on the exit path.** ReqIF export has existed since 9.4 (wave 1, [SW-L11-044][SW-L11-045]); the data *leaves*.
- **No licence trap.** Role CALs and tokens are per-seat-ish and terminate with the agreement [S7]; there is no per-unit or royalty model to unwind, and no source-code or redistribution entanglement.
- **No target coupling.** Nothing in a vehicle depends on DOORS (§6). An OEM could delete the entire estate and the ECU software would be unaffected — which is precisely why the estate cannot be deleted: it is the *record*, and the record is what the contract and the audit demand.

**What does pin the customer, item by item, each with the IBM sentence that shows it [S5]:**

| Pinning asset | IBM's own migration behaviour | Cost on exit |
|---|---|---|
| **Attribute DXL / Layout DXL** | migrated "**as calculated values**" | the logic becomes a frozen result. Custom requirement types, checks and views must be **re-implemented** in the target tool's extension language, and the *behavioural* asset is not carried at all. |
| **Module version history / baselines** | "**Only the current version of modules is migrated**"; "**Historical data is not migrated**" | the baseline lineage — the thing an ASPICE or 26262 assessor walks — does not move. It stays in the old system or becomes a PDF. |
| **Link sets** | only "**outbound OSLC links**" and "internal links" are in the migrated set; the rest is not listed | inbound links from other tools, and the cross-tool traceability graph built over years, must be re-established. |
| **Authored presentation** | "views", "tables **as XHTML renderings**", "OLE objects; pictures; text styling" | visual fidelity, not editable structure. Deliverable templates get rebuilt. |
| **The legacy server itself** | "the migration creates links in DOORS Next that link back to the corresponding records in DOORS" | **you cannot decommission DOORS Classic after migrating.** The new system's evidence points at the old one. Two estates run, not one. |
| **Write-freeze during the move** | "After you export a migration package, the corresponding data is **locked in DOORS** to prevent further editing" | the migration is not live; a programme must freeze requirement authoring, or run parallel maintenance with reconciliation. |
| **Directionality** | "**One-way**" | no rollback. A failed migration is not a revert; it is a re-migration or an abandonment. |

**And the strongest one is not in the tool at all: the artefact is named in contracts.** The defence-vehicle solicitation quoted in §8 requires delivery of "the IBM Rational DOORS module (.rif) **and respective DXL**". Where a customer's deliverable definition is expressed as *a DOORS module plus its scripts*, leaving DOORS means renegotiating the deliverable — that is a customer-side and programme-side commitment, not an IBM policy. Wave 1's "organisational habit / the tool everyone already knows how to audit" is the same mechanism described from the process side. **Conclusion: lock-in is high, and it is created by accumulated automation assets, retained history, contractual naming of the artefact, and audit familiarity — the definition of accidental.** Architectural lock-in (sealed format, per-unit royalty, target coupling) is absent.

**Migration cost — what a credible source actually supports.** None found. Searches across IBM, analyst, integrator and press material on 2026-12-26 produced **no published per-module, per-requirement or programme-level cost figure** for a DOORS Classic → DOORS Next (or → third-party ALM) migration. Every quantitative claim encountered was vendor marketing (Jama, SodiusWillert-class content) or an unverifiable anecdote; wave 1 already tagged its failure-rate line `single-source:` and that tag should be preserved. **What can be stated with IBM primary support is the cost *structure*, which is more useful than a number anyway**: a migration re-implements the automation layer (DXL), reconstitutes or abandons baseline history, requires the legacy server to remain in production for link-back, requires a freeze window, and is one-way [S5]. A planning heuristic that follows directly: **effort scales with the number of distinct DXL scripts and authored views, not with requirement count** — requirement text is the cheap part, and vendors quoting on requirement volume are quoting the wrong thing.

**Next-side lock-in, for completeness — it is suite lock-in, not format lock-in.** DOORS Next is expensive to leave because it is the requirements node of a Jazz/OSLC graph shared with EWM, ETM, RMM, JRS, Engineering Insights and Publishing, all on one JTS spine, one database and one identity/licence service [S4]. ELM 7.3's **Engineering AI Hub with managed MCP access to ELM and Rhapsody data** [S8] deepens that in a new way: any AI-assisted traceability workflow built on managed MCP is an asset in IBM's substrate. And 9.6.x/7.0.2's shared 2025-09-30 EOS [S3] is the forcing function that moves customers *within* the suite (Classic → Next) rather than out of it — a migration whose commercial beneficiary is IBM.

## 10. Integration risk and known failure modes

1. **Migration programmes abandon; the tooling makes abandonment rational.** The seven-row table in §9 is the failure-mode list: one-way, current-version-only, source-locked, history-losing, back-link-dependent. Wave 1's characterisation — "migrations on live vehicle programs routinely slip and get abandoned", "the risk is programme risk, not licence risk" [SW-L11-017] — is consistent with IBM's own mechanics, though the *frequency* remains competitor-sourced and `single-source:` tagged.
2. **The two-estate tax.** Because migration "creates links… that link back to the corresponding records in DOORS" [S5], programmes end up operating Classic and Next concurrently for the life of the migrated baselines. Budget line: an unsupported-by-default 2019 Windows client estate kept alive as an evidence archive, with the 12-month-notice support commitment [S1] as its only lifecycle guarantee.
3. **Version drift inside a live programme.** Roughly annual ELM majors since 2024 (7.1 Oct-2024, 7.2 Dec-2025, 7.3 Nov-2026) against 4–7 year vehicle baselines (§2.2) means an ALM upgrade lands mid-programme, on an estate that also needs Oracle-or-Db2, WebSphere Liberty, a mandated reverse proxy, LDX and Common Licensing Server [S4]. Upgrades are systems-integration projects with audit consequences.
4. **Lifecycle terms can be shortened under an existing install base** — the July 2020 Enhanced→Standard policy move on the shipped 7.0.X line [S6]; and 7.0.2's Extended Support tier explicitly carries **"no Critical Defect Support"** [S3]. Do not assume "Extended Support" means "defects get fixed".
5. **Imminent dates as of 2026-12-26:** DNG **7.0.3** passed its transition point **2026-09-30** (extended availability completes 2028-09-30) [S6]; **9.6.x** and **7.0.2** are already out of support since 2025-09-30 [S3]. Any 2026 supplier audit should ask which version the requirement baseline actually lives on — the answer discriminates a managed estate from a frozen one.
6. **Silent loss at the interchange boundary.** Wave 1's ReqIF record: "silent attribute loss and identifier churn during round trips are chronic project problems", and "Poor for the things that actually carry safety meaning: test results, evidence links, review records, tool state and workflow history" [SW-L11-044]. IBM's own migration set confirms the shape of the problem for the DOORS→Next hop specifically (§9 table).
7. **Capability-tier mis-provisioning.** Only Contributor-tier users get *read-only* requirements access while authoring needs Analyst [S7]; a programme that provisions cheap Contributor CALs across a large engineering population and then discovers the template/type-authoring gate will show up as an audit finding (evidence ownership unclear) before it shows up as a licence true-up. IBM's own doc names "confusion during audits or reviews" as a licensing failure mode [S7].
8. **Operational weight is the hidden failure mode for smaller Tier-2s.** Oracle/Db2, Liberty, IBM HTTP Server, Common Licensing Server, JTS and LDX for a requirements database is an enterprise IT project; the partner-hosted SaaS channel exists because self-hosting fails at that scale (wave 1, [SW-L11-017] `distribution`).
9. **New-in-7.3 attack/dependency surface:** Entra ID federation, OAuth 2.0 and managed MCP access to engineering data [S8] are all additions to the identity and data-egress perimeter of the estate that holds the requirement baseline. Worth a security review line item; FIPS 140-3 support is claimed but no certificate reference is published (§4).
10. **No safety-qualification artefact to inherit** (§5) — so any 26262 or IEC 62304 case that cites the ALM installation must generate its own qualification evidence, and must regenerate it after every migration or upgrade.

## 11. Alternatives and the actual trade

**The honest axis is not "which ALM is better" — it is "which of these four bills can your programme actually pay".** Every credible substitute in this layer can ingest a ReqIF export of requirement text. None of them can ingest DXL, module baselines, or the contractual status of "the DOORS module" (§9). So the trade is: *do we keep paying the accidental lock-in, or do we pay once to rebuild the automation and audit layer and then accept a two-estate period?*

1. **IBM's own answer: stay and move up — DOORS Classic → DOORS Next inside ELM.** Migration tooling is vendor-supplied, licence continuity is preserved, and ELM 7.3 adds the substrate features (Entra ID, Java 21, FIPS 140-3, MCP) that a 2026 buyer actually wants [S8]. Wins on continuity of audit practice; loses on operational weight (Oracle/Db2 + Liberty + JTS + LDX [S4]), on the ~annual release churn against multi-year baselines (§2.2), and on the fact that the *reason* to leave — that IBM is not modernising Classic — is unchanged. This is also the option whose commercial beneficiary is IBM either way, which should be stated plainly when the recommendation arrives from an IBM-acculturated organisation.
2. **Siemens Polarion (wave 1 L11-009 / L07-012; cross-ref D-layer dossier if assigned).** Single-codebase ALM with live links and strong automotive ASPICE/26262 marketing; the default "escape DOORS" bid at OEM scale. Trade: same heavyweight-suite problem in a different shape, plus a second vendor relationship; and the DXL/history problem is identical because it is a property of the source estate, not the target.
3. **PTC Codebeamer (D42, SW-L11-018).** Web ALM with an explicit automotive/ASPICE/26262 positioning and ReqIF import from DOORS (wave 1 cites PTC's own "exporting from DOORS into ReqIF" documentation [SW-L11-044]). Trade as of 2026-12-26: the parent company is mid-acquisition by Schneider Electric — the shareholder vote passed on 2026-12-17 and closing is targeted Q3 2027 (D42 §2) — so a Codebeamer decision is now also a roadmap-continuity decision.
4. **Perforce Helix ALM (D43, SW-L11-040).** Wins where requirements must live next to strict version control and change control on an embedded codebase; the *bundle* mechanism is the commercial argument. Trade: no DOORS-scale legacy estate and a much smaller automotive requirements-authoring footprint (§8-style evidence is thinner than IBM's; see D43).
5. **Visure, Jama, itemis trio (wave 1 lanes).** Real bids at Tier-1/Tier-2 scale; the same portability wall applies, and their published DOORS-migration content is marketing whose failure narrative wave 1 already tagged `single-source:`.

**Where DOORS wins on merit, not accident:** the depth of view/baseline/link primitives for *document-shaped* system requirements is still the reference point, the skills market exists (item 5, §8), and OEM auditors' familiarity cuts assessment effort (§9). Where it loses decisively: **nothing in the roadmap is for Classic** (no EOS, but no features either — 9.7.x is sustained since 2019-06-14 [S1]), and the modern requirements conversation (SysML v2, AI/MCP-assisted traceability, cloud-native deploy) is happening in adjacent IBM products [S4][S8] or at competitors. The realistic 2026 recommendation for an automotive programme is a **freeze-and-sustain posture on Classic with a documented exit trigger** ("IBM publishes the 12-month notice" per [S1], or a new programme baseline starts clean), rather than a mid-programme migration — which is the decision the lock-in was designed to prevent, except that nobody designed it.

## 12. Open questions / census conflicts

**Conflicts with wave-1 records (reported here, lane files not edited):**

1. **Backing store — SW-L11-017 `apis`: "Informix or Derby backing store in DOORS Next" is wrong.** IBM's 7.2 download page: "IBM Engineering Lifecycle Management applications require a relational database, **either Oracle or IBM Db2**" [S4]. Informix is not named anywhere in the fetched material; Derby appears in IBM's JTS overview only as an open-source relational database suited to evaluation-scale installs, not production. **Recommend:** "Oracle or IBM Db2 (Derby for evaluation-scale installs only)". This matters because the DB choice is a cost and ops line item the record currently misstates.
2. **The September-2025 date — verified and upgraded, but the attribution changes.** Wave 1 sourced "DOORS Classic 9.6.x support ended September 2025" to a competitor blog and asked for re-verification [SW-L11-017 `notes`]. IBM's own End of Support Announcement Letters table (page `dateModified` 2026-11-24) confirms: **Rational DOORS | 9.6.x | 5724-X82 | EOM 6/2/2014 | EOS 9/30/2025 | 923-0634 | S&S**, and adds **DOORS Next 7.0.2 | 5724-W87 | GA 12/11/2020 | EOS 9/30/2025 | AD24-0598** [S3]. Evidence grade for this line moves **C → A**. No further re-verification needed; do not cite the Jama blog for it.
3. **"Migration pressure is now hard" (SW-L11-017 `adoption`) overstates.** The cliff applies to 9.6.x and DNG 7.0.2; the current Classic line 9.7.x has **no published EOS** and IBM commits to ≥12 months' notice [S1]. Wave 1's own SW-L11-045 note already corrected this; SW-L11-017's adoption field should be softened to match, and the phrase "**9.7.x on extended support**" in that record's `version` field is imprecise — 9.7.x is under a **"Standard (S)"** policy per [S1], not a published Extended Support term.
4. **"ODBC and file exports" (SW-L11-045 `apis`) — unsupported by the pages fetched.** IBM's 9.7.1 material names DXL, ReqIF-style exchanges, views and baselines; no documented ODBC interface to the DOORS database was found. Either source it or drop it; if it refers to a bespoke or third-party reader, it should be labelled as such.
5. **"Automation Skills (OSLC REST) API" (SW-L11-017 `apis`)** — plausible and consistent with the Jazz architecture, but the specific API brand label was not verified against an IBM page in this session. IBM primary does confirm OSLC links [S5] and XML/REST-based cross-vendor document generation [S4]. Retain with a verification note, not as a quoted IBM term.
6. **ReqIF version matrix (SW-L11-045: "ReqIF 1.0, 1.1 and 1.2 export from version 9.4 onward")** — carried from wave 1; the confirming IBM docs topic (9.7.2, `administering-exchanging-requirements-other-databases`) renders as a JS shell in this environment (a known SHARED-2 access limit), so the 9.4 start version and the three-reqif-version range remain **census-supplied, not re-verified here**.
7. **CLC subscription term (SW-L11-017 `license`: "CLC, monthly or annual")** — the *mechanism* is corroborated ("token or App Points licenses" [S4]; role-based CALs [S7]) but the monthly/annual term is not published on the pages fetched. Recommend stating "CLC/App Points and concurrency-token mechanisms published; subscription terms and pricing NDA-gated".
8. **"9.7.2.12" fixpack level (SW-L11-045 `version`)** — reseller-referenced per wave 1's own note; the IBM 9.7.x page (updated 2026-02-16) does not enumerate it [S1]. Keep the "referenced by resellers" hedge in any master-document rendering.
9. **"largest installed base … in automotive and aerospace" (SW-L11-017 `adoption`)** — no quantitative public support found (§8). Recommend rewriting as a qualitative claim tied to IBM's "significant user base" statement [S1] plus the migration-ecosystem proxy, and grading it **C** rather than presenting it as a market-share fact.

**Open questions, and what it would take to close them:**

10. **Does any 2026 automotive OEM contract still name a DOORS module (and its DXL) as a deliverable?** The defence-vehicle solicitation evidence (§8 item 2) is the mechanism, proven on a non-automotive programme. Closing this needs an OEM/Tier-1 statement of work or AGSB under NDA. **Highest-value follow-up in the whole lane**: if yes, the lock-in is contractual and no tool comparison changes it; if no, the exit case strengthens materially.
11. **What does a migration cost?** No credible published figure exists (§9). Closing requires integrator pricing or a customer post-mortem; a single named programme with person-months would upgrade this from structure to estimate.
12. **Does IBM publish a tool-qualification / safety artefact for DOORS Next on request?** Negative on public pages (§5). Ask IBM for a safety manual or TCL rationale for ELM 7.3; the answer (present or not) belongs in every supplier questionnaire response.
13. **How long can 9.7.x realistically be sustained** given the client-side Windows dependency and Oracle/Db2-free architecture? Unanswerable from public material; track IBM's 12-month notice commitment as the observable.
14. **Adoption split Classic vs Next at automotive OEMs** — no public number. Would need an analyst dataset or OEM disclosure.
15. **Does ELM 7.3's managed MCP access change the data-egress posture of the requirement baseline**, and has any automotive customer enabled it? Announcement-level only [S8]; no security documentation reviewed.
16. **Out-of-scope QC note for the consolidator:** line 1 of the L01 lane extract fails `json.loads` (parser error around column 1004), so one wave-1 record in L01 is not machine-readable. Outside my four files; reported rather than edited.

## Sources

**IBM primary**

- [S1] IBM Support — "IBM Engineering Requirements Management DOORS 9.7.x" product lifecycle page (PID 5724-X82; licence type IPLA; GA 2019-06-14 letter 219-343; "Standard (S)" policy; verbatim "significant user base" / "at least 12 months of notice" statement). Page last updated **2026-02-16**. https://www.ibm.com/support/pages/ibm-engineering-requirements-management-doors97x — fetched 2026-12-26.
- [S2] IBM Support — DOORS Next **7.1.0** and **7.2.0** lifecycle pages (7.1.0 GA 2024-10-31 AD24-0746, transition 2027-11-30 AD26-1243, completion 2031-11-30, Support Cycle-3; 7.2.0 GA 2025-12-18 AD25-1794, Support Cycle-3, no EOS). https://www.ibm.com/support/pages/ibm-engineering-requirements-management-doors-next710 · https://www.ibm.com/support/pages/ibm-engineering-requirements-management-doors-next720 — fetched 2026-12-26.
- [S3] IBM — "End of Support Announcement Letters" table (Rational DOORS 9.6.x EOM 6/2/2014, EOS 9/30/2025, letter 923-0634; Engineering Requirements Management DOORS Next 7.0.2 GA 12/11/2020, EOS 9/30/2025, AD24-0598, "Extended Support (no Critical Defect Support)"). Page `dateModified` **2026-11-24**. https://www.ibm.com/software/passportadvantage/endofsupportannouncementletters — fetched 2026-12-26.
- [S4] Jazz.net — "IBM Engineering Requirements Management DOORS Next 7.2" downloads page (Oracle/Db2 requirement, Db2 SE and WebSphere Liberty entitlements bundled per client licence, IBM HTTP Server 9.0.5 reverse proxy mandate, Common Licensing Server for token or App Points, installer platforms incl. IBM i and z/OS native installers, Hybrid Cloud/OpenShift option included in existing on-prem entitlements, Air Gap Utility, trial licence keys, Publishing's XML/REST cross-vendor scope, Rhapsody Systems Engineering / SysML v2, ELM 7.2 iFix005). https://jazz.net/downloads/requirements-management-doors-next/releases/7.2 — fetched 2026-12-26.
- [S5] IBM Documentation — DOORS 9.7.1, "Migrating data to DOORS Next" (one-way; client 9.6.1.3+ prerequisite; historical data not migrated with back-links created; only current module versions; Attribute DXL and Layout DXL as calculated values; tables as XHTML renderings; outbound OSLC links; source data locked after export). https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors/9.7.1?topic=administering-migrating-data-doors-next — fetched 2026-12-26.
- [S6] IBM Support — DOORS Next **7.0.3** lifecycle page (GA 2023-10-31 letter 223-0680; transition to Extended/Sustained Support or EOS 2026-09-30 per AS25-1468; extended availability completes 2028-09-30; note that as of July 2020 the 7.0.X line moved from Enhanced (5+3) to Standard (3+2) per 220-294 / ZP20-0365). https://www.ibm.com/support/pages/ibm-engineering-requirements-management-doors-next703 — fetched 2026-12-26.
- [S7] IBM Support document **ibm17266577**, "IBM Engineering Lifecycle Management (ELM) — License Types, Capabilities, and Best Practices" (role-based CALs; Analyst / Contributor / Developer / Stakeholder / Quality Professional capability tables; the DNG Analyst gate on custom requirement types, templates and graphical artefacts; single-licence best practice; "unexpected token consumption" and audit-confusion language; scoped to 7.0.2;7.0.3;7.1.0;7.2.0, product SSF34G). **Modified date 2026-03-21.** https://www.ibm.com/support/pages/ibm-engineering-lifecycle-management-elm-license-types-capabilities-and-best-practices — fetched 2026-12-26.
- [S8] IBM — announcement "Advancing engineering productivity with connected lifecycle management" (ELM 7.3 "generally available from 12 November 2026"; rich-text attributes / HTML editing in DOORS Next; Microsoft Entra ID authentication and OAuth 2.0; Java 21 and FIPS 140-3 cryptographic support; IBM Engineering AI Hub with managed MCP access to ELM and IBM Rhapsody engineering data). Published **2026-11-12**. https://www.ibm.com/new/announcements/advancing-engineering-productivity-with-connected-lifecycle-management — fetched 2026-12-26.
- [S9] IBM Documentation — DOORS Next 7.2.0, "Tuning parameters for high user loads and large configurations" (DOORS Next server requests to Jazz Team Server for licensing, to the Link Index Provider for cross-server links). https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/doors-next/7.2.0?topic=reference-tuning-parameters-high-user-loads-large-configurations — retrieved via search snippet 2026-12-26 (**snippet-level; full page not fetched**).

**Other primary / secondary**

- [S10] SEC EDGAR, PTC Inc. Form 8-K filed 2026-12-17, accession 0000950142-26-003318, Item 5.07 (Schneider Electric merger approval). Cited here only because it is the mechanism that makes a Codebeamer comparison a vendor-continuity question (§11). https://www.sec.gov/Archives/edgar/data/857005/000095014226003318/eh260868911_8k.htm — fetched 2026-12-26; full treatment in D42.
- [S11] US Army NGCV / Optionally-Manned Fighting Vehicle solicitation text — requires delivery of "the IBM Rational DOORS module (.rif) and respective DXL" (§8 item 2, §9). Retrieved via public procurement listing 2026-12-26. **Non-automotive programme; used as mechanism evidence only.**
- [S12] CIMdata MBSE position paper — the system concept document is "often a DOORS module" (§8 item 3). Secondary, retrieved 2026-12-26.
- [S13] Training/exam catalogue listings referencing "S2000-001 IBM Engineering Requirements Management – DOORS Next v7.x Specialty" and DOORS Next essentials courses (§8 item 5, `single-source:`, grade C). Retrieved 2026-12-26.
- [S14] Wave 1 census: SW-L11-017, SW-L11-045, SW-L11-044, L11-008 — as recorded in L11 (SW-L11-044 carried in `registers/corrections.json`), `as_of` 2026-12-26. Used for the claims this dossier tests rather than re-derives.
- [S15] Wave 1 sources carried forward, retained with their competitor labels: Jama blog posts on Rational DOORS and on failing DOORS→DOORS-NG migrations (`single-source:` on the failure-rate claim); doorsnext.com reseller page for the 9.7.2.12 reference; SodiusWillert / Pro-Active Software migration practice pages; IBM 9.7.2 docs topic for ReqIF exchange (URL not renderable in this environment).

## Machine-readable summary
```yaml
id: D41
record: SW-L11-045          # merged: SW-L11-017, SW-L11-044, L11-008
artifact: IBM Engineering Requirements Management DOORS (Classic 9.7.x and DOORS Next 7.x / ELM)
owner: International Business Machines Corp. (IBM)
buildable: conditional      # installers + trial keys on Jazz.net, but registration and an ELM entitlement are required; no source
evidence_grade: A           # IBM primary for lifecycle, licensing, deployment and migration mechanics; adoption claims remain C
cert_refs_found: [none public]   # no ISO 26262 tool-qualification kit or assessor reference for Classic or DOORS Next; FIPS 140-3 "support" is an ELM 7.3 announcement claim (2026-11-12), not a certificate
licence_model: "Proprietary. ELM role-based Client Access Licences (Analyst = full RM write; Contributor = RM read) with concurrency-token or CLC 'App Points' options via IBM Common Licensing Server; each client licence bundles one Db2 SE + one WebSphere Liberty instance; DOORS Classic 9.7.x under IPLA, PID 5724-X82; pricing not published (NDA)"
adoption_grade: in-production   # 9.7.x supported with no published EOS; ELM/DOORS Next 7.3 GA 2026-11-12; no named automotive programme disclosed publicly
lock_in: high               # accidental: DXL automation assets, un-migrated baseline history, mandatory legacy-server retention, contractually-named artefact — not licence or format sealing
open_questions:
  - Does any 2026 OEM/Tier-1 contract name a DOORS module + DXL as a deliverable (the real forcing function)?
  - No credible published migration cost figure; only cost structure is evidenced
  - Does IBM publish a tool-qualification/safety kit for DOORS Next 7.3 on request? Negative publicly
  - SW-L11-017 backing store "Informix or Derby" is wrong -> Oracle or IBM Db2 (Derby = eval-scale only)
  - 9.7.2.12 fixpack level is reseller-sourced; IBM page does not enumerate it
  - Classic-vs-Next adoption split at automotive OEMs has no public number
```
