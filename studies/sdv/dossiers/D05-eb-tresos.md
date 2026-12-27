# EB tresos — Elektrobit (AUMOVIO SE)

**Layer** L05 (also L03/L11) · **Census records** SW-L05-029, SW-L03-005, SW-L11-019 · **As of** 2026-12-26 · **Confidence** medium (product line and corporate chain: high; version/certification: medium)

## 1. What it actually is

EB tresos is not one deliverable — it is a **product line of separately licensed AUTOSAR Classic
artefacts plus one configuration environment**. The vendor's own catalogue (`elektrobit.com/products/ecu/eb-tresos/`,
page last modified 2026-09-30) enumerates it as:

- **Operating systems** — *EB tresos AutoCore OS* ("a multi-core real-time operating system that implements the
  latest AUTOSAR standard and all its scalability classes"), *EB tresos OsekCore OS* (OSEK-/VDX-compliant, for
  small applications such as bootloaders or non-AUTOSAR projects), *EB tresos Safety OS* (protected multi-core
  safety OS).
- **Basic software** — *EB tresos AutoCore* ("the industry-leading implementation of AUTOSAR-compliant basic
  software"), *EB tresos AutoCore Light* (resource-optimised for I/O, smart sensors/actuators, peripheral ECUs),
  *EB tresos OsekCore*.
- **Safety line** — *EB tresos Safety* and *EB tresos Safety Fail-operational*.
- **Tooling** — *EB tresos Studio*: "complete ECU basic software configuration and integration in one single
  environment" (Eclipse-based; see §3).
- **Virtualisation** — *EB tresos Embedded Hypervisor* ("for bare-metal applications or operating systems with
  Classic AUTOSAR stack").
- **Update/application** — *EB tresos ACO Bootloader* and *EB tresos ACO FOTA Handler* ("over-the-air update for
  Classic AUTOSAR ECU according to OEM-specific requirements").
- **CAN security** — *PlaxidityX CAN IDPS*, an intrusion-detection/prevention system for CAN networks.

What a developer actually installs is the Studio workbench plus a module tree; the BSW itself arrives as source
that the generator instantiates per ECU variant. Elektrobit describes the delivery model in the same terms:
"starting from OSEK-/VDX-compliant basic software up to multi-core and functional safety systems based on Classic
AUTOSAR … For each project, we offer the right solution to fit your needs."

**Corporate owner (resolves the pass 1 gap).** Elektrobit is today a subsidiary of **AUMOVIO SE**. Chain of dated
events: Continental Executive Board decided in **December 2024** to spin off Automotive (review opened August 2024);
Supervisory Board approved **2025-03-12**; HQ fixed at Frankfurt **2025-03-19**; name "AUMOVIO" announced
**2025-04-23** at Auto Shanghai; Continental AGM approved **2025-04-25**; Executive Board appointed **2025-06-05**
(Philipp von Hirschheydt CEO); first Capital Market Day **2025-06-24** (target >€24 bn revenue, 6–8 % adj. EBIT
margin); **listed on the Frankfurt Stock Exchange 2025-09-18, ticker AMV0, Prime Standard**, legal form SE.
Continental shareholders received **one AUMOVIO share per two Continental shares**. FY2025 sales ≈ **€18.5 bn**,
≈ **82,000 employees**, 80 sites in 24 countries; the Schaeffler-family vehicle **IHO Group holds ~46 %**;
market debut valuation ≈ USD 4.1 bn (Reuters, 2025-09-18). Elektrobit appears as a named subsidiary/business on
AUMOVIO's own navigation ("Explore AUMOVIO: AUMOVIO Aftermarket · AUMOVIO Engineering Solutions · Elektrobit").
Elektrobit's own boilerplate still read "wholly-owned, independently-operated subsidiary of **Continental**" in
the February 2023 tresos 9 release — so the phrase in that release is stale and must not be quoted as current.

## 2. Version and release reality

**Pass 1's finding is half right and needs correcting.** SW-L05-029 said "no public numbered release; delivered
per project"; SW-L11-019 said "tresos 3.x generation". Both are wrong in detail:

- **Numbered major generations do exist and are public.** "Elektrobit Announces Highly-Anticipated **EB tresos 9**"
  (PR Newswire, **2023-02-09**, Erlangen) states "immediate availability of EB tresos 9" and that it "fully
  supports **AUTOSAR R20-11**". A companion webinar "Step forward — transitioning from **EB tresos 8 to 9**"
  (2023-02-23) confirms the 8→9 major break and that migration is a named project activity. No public material
  found for an "EB tresos 3.x" line; that string in SW-L11-019 is a pass 1 artefact (**§12 conflict**).
- **What does not exist publicly is a release *train*.** There is no dated version list, no published
  ASR→tresos-module mapping, no release-note archive, and no deprecation/EOL policy. As of the 2026-09-30 page
  revision the vendor still writes "implements the **latest** AUTOSAR standard" without naming a release — the
  public statement is generational (8, 9), not train-level. The tresos 9 release is mapped to R20-11 (2020
  AUTOSAR release), published February 2023: a **~2-year lag** between the AUTOSAR release and the vendor's
  public generation claim, which is itself a usable planning number.

**Consequence for baseline freezing (the question this section answers).** A Classic AUTOSAR project needs a frozen
triple: *ASR release + BSW module scope + tool version*. With tresos the buyer cannot derive that triple from
public information; it is defined in the contract, project by project. Practically:

1. You cannot pre-select an ASR. The ASR you get is whatever the quoted package delivers, so the AUTOSAR release
   becomes a **negotiated term rather than an engineering decision** — a Tier-1 cannot write "R22-11 BSW" into an
   RFQ response and assume it is purchasable.
2. Your baseline is a **deliverable list, not a version label**. Freezing means pinning the delivered module
   scope, the Studio version, the generator output and the revision of each per-module safety manual; the vendor
   does not publish those identifiers, so the OEM's configuration baseline is only reproducible inside EB's own
   project system.
3. **No public maintenance-window signal.** Because there is no public release calendar, a programme cannot plan
   an ASR uplift; uplifts are re-quoted projects (the 8→9 webinar exists precisely because the migration is a
   project event). Vector and ETAS have the same opacity for module-level content, but they publish naming schemes
   tied to ASR (§6 of D06, D07), which tresos does not.
4. Conversely, the absence of a public train **reduces churn risk**: a frozen tresos baseline cannot be silently
   obsoleted by a vendor release the programme did not choose to take.

## 3. Interfaces a developer touches

- **EB tresos Studio** — the Eclipse-based workbench; the whole configuration lives here. The vendor positions
  Studio as "complete ECU basic software configuration and integration in one single environment" and runs a
  public Studio demonstrator. Third-party description: "EB tresos Studio is the tool environment for our EB tresos
  AutoCore and EB tresos OsekCore. **With its importer and generator interfaces**, the tool fits perfectly…"
  (MIPS/Synopsys ARC partner page, undated but consistent with the 2020 Synopsys collaboration).
- **ARXML import/export** — the standard AUTOSAR exchange surface (system, ECU extract, SWC descriptions). This is
  the only portable artefact in the stack.
- **Generated code** — configuration output as C sources plus EB-specific include/derivative files, driven from the
  Studio module tree (the module-config GUI is the de-facto integration API).
- **Standard AUTOSAR CP BSW module APIs** as configured (Os/SchM, PduR/CanIf/CanTp, Dem/Dcm, NvM/MemIf/Fls,
  Eth/SoAd, CryIf/KeyM, WdgM, BswM/EcuM). The API *names* are AUTOSAR-specified; the *module availability matrix*
  and generator behaviour are EB's.
- **Build integration** — command-line generation so the Studio project can sit in a CI build; the vendor page
  does not document the CLI publicly, so treat it as re-check-needed.
- **Proprietary extension surface**: the Studio project/module model, the safety-manual assumptions, ACO bootloader
  / FOTA handler interfaces (OEM-specific by design), Embedded Hypervisor guest configuration, and — on the
  security side — the IDPS module, which changed partner between 2023 and 2026: the tresos 9 release integrates
  "**Argus CAN IDPS** … by Argus Cyber Security", while the current product page lists "**PlaxidityX CAN IDPS**".
  The naming change is documented on both primary pages; the reason is not (**§12**).

## 4. Standards and conformance

| Claim | Status | Evidence |
|---|---|---|
| AUTOSAR Classic Platform (BSW + OS) | **Vendor-conformant claim**, release named only for the current generation (R20-11 for tresos 9) | EB press release 2023-02-09 |
| OSEK / VDX | claimed for the OsekCore OS/BSW lines | EB product page, rev. 2026-09-30 |
| ISO/SAE 21434 (cyber security risk management) | **Vendor claim** tied to tresos 9 features | EB press release 2023-02-09 |
| SAE J1979-2 on-board emissions diagnostics | **Vendor claim**; release notes it becomes mandatory in the US from 2027 | EB press release 2023-02-09 |
| AUTOSAR FOTA requirements | **Vendor claim** (ACO FOTA Handler) | EB product page + 2023 release |
| IEC 61508 | **Vendor claim of conformance** ("our solutions conform to the IEC 61508 standard for non-automotive use"); EB separately writes "ASIL D/**SIL 3**" for Safety OS | EB functional-safety / OS pages |
| AUTOSAR platform conformance test certificate | **None public** — and none can be produced: pass 1 established that AUTOSAR publishes no public Platform Test register, so no later pass can upgrade this | pass 1 finding (no such AUTOSAR register exists) |

**Terminology discipline:** everything in the table above is *conformance claimed by the vendor against a
specification*. Only §5 contains a *third-party* statement. No public EB material distinguishes these two, and
the marketing wording ("meets the ISO 26262 requirements up to … ASIL D") is deliberately ambiguous between
design intent and certified fact.

## 5. Certification and safety posture

**The certificate reference pass 1 could not capture exists, and it is from exida.**

> "Elektrobit (EB) has been granted the highest Automotive Safety Integrity Level (ASIL) certification, **ASIL-D,
> for EB tresos Safety RTE**… **EB tresos Safety RTE is the first AUTOSAR runtime environment to receive an
> endorsement from exida**. exida has now independently confirmed that **all EB tresos Safety products (OS, TimE
> protection, E2E protection, RTE)** operate at the highest integrity level, ASIL-D."
> — exida news release, **2017-03-09**; Rainer Faller, Principal Partner, exida: "After assessing the current set
> of components of the EB tresos Safety product family in close collaboration with EB, we can confirm that the
> safety aspects of **software architecture, design, processes and documentation** comply with the high safety and
> design requirement objectives of ISO 26262 ASIL-D."

Diligence consequences of that wording, all load-bearing:

1. **Scope is the *Safety* sub-line, not the whole stack.** Named: OS, Timing Protection ("TimE protection"),
   E2E protection, RTE. AutoCore BSW modules outside that set, the Hypervisor, the bootloader/FOTA handler and
   the IDPS are **not** covered by the public statement.
2. **The assessed artefact is a 2016-2017-era "current set of components"** — i.e. a tresos 8-generation scope
   against **ISO 26262:2011**, since ISO 26262:2018 was only published at the end of 2018. Nothing public shows a
   re-assessment against the 2018 edition for the tresos 9 generation. That is the single most important gap in
   this dossier.
3. **No certificate number is published** on the exida page (only a news release), and the exida "List of Certified
   Products" (SAEL) was not reachable at the study cut-off — so a buyer must request the certificate/report PDF from EB.
   This is recorded as: *assessor found (exida, 2017-03-09); certificate reference not public.*
4. **What today's vendor page claims without an assessor:** "EB tresos Safety meets the ISO 26262 requirements up
   to the highest automotive safety integrity level (ASIL D)"; Safety OS "designed and developed for safety-related
   projects up to ASIL D/SIL 3"; "EB tresos Safety Fail-operational is **engineered with ASIL D safety-qualified
   components**". These are *claims*; no assessor, edition, certificate or date is attached on the page. Treat the
   current ASIL-D statement as B-grade (vendor-claim) even though a 2017 exida statement backs the same family.
5. **Inherited assumptions.** The safety argument is per-module and carried in **safety manuals** delivered per
   project (pass 1 finding, consistent with how the exida release frames it: "documentation" is part of the
   assessed set). The customer inherits: correct use of the timing/E2E protection mechanisms, the OS partitioning
   assumptions, and — because the RTE assessment is SEooC-style ("a completely certified functional safety
   solution for AUTOSAR ECUs" refers to the component set, not to any ECU) — the ECU-level safety case entirely.
6. **FMEDA:** not public for any tresos component; hardware-metric evidence is by definition silicon-specific, but
   no public availability statement was found — a buyer must ask for it per target.
7. **Quality-claim numbers to discount:** "more than **39,000 automated tests on 20 target architectures every
   night**" and "**100 %** testing coverage of our source code" (EB product page, rev. 2026-09-30) are vendor
   statements with no audit reference; "100 % coverage" of an entire BSW line is an unusual absolute and should be
   probed for *which* coverage metric (statement/decision/MC-DC) and which modules.

## 6. Hardware and OS reach

Pre-integrated packages that are **publicly downloadable as evaluation builds** (EB product page, rev. 2026-09-30):

- **Infineon AURIX TC38XQ**
- **NXP S32K14X**
- **Renesas RH850/F1KM (solution page: F1Kx family)**
- **Synopsys Silver** (virtual ECU)
- **dSPACE VEOS** (virtual ECU simulation)

Stated semiconductor relationships: "Cypress, Infineon, **Microchip**, NXP, Renesas, STMicroelectronics, Texas
Instruments", plus **Synopsys ARC / MIPS** (EB tresos Classic AUTOSAR software for ARC Functional Safety processor
IP, announced **2020-09-01**). **Microchip** is the live 2026 move: "Elektrobit and Microchip Collaborate on
Pre-Integrated AUTOSAR Solutions for Next-Generation Automotive Platforms" (Elektrobit/Microchip release,
**2026-10-15**, i.e. post-SPIN under AUMOVIO).

What the public pages do **not** say: which target ships with EB MCAL versus the silicon vendor's MCAL. That
boundary is where the real porting work sits (§9). The AutoCore Light line is explicitly aimed at the small/part
end of the market. Virtual targets (Silver, VEOS) are notable: EB is one of the few Classic BSW vendors that
publicly ships a **virtual-ECU evaluation package**, which matters for SIL-first programmes.

## 7. Licensing and commercial terms

- **Model:** proprietary commercial licences for BSW modules plus the Studio toolchain, "frequently sold bundled
  with EB safety and security packages" (pass 1 characterisation, consistent with the product-line structure; no
  public price list exists).
- **Evaluation access is the strongest public term:** a **free EB tresos evaluation package** is downloadable for
  five named targets (§6), with no ASR or OEM gating disclosed. This is materially better than Vector's or ETAS's
  public position and is the cheapest way for a Tier-1 to de-risk an evaluation. Note it is an evaluation package
  for pre-integrated targets, not a general licence.
- **Pricing: not published — expected, not a failure.** BSW pricing is NDA-gated across the
  study; no tresos seat/per-unit figure is public. The honest statement is: *the currency of a tresos quote is
  per-project module scope × (variants) × Studio seats, and none of the three axes is published.*
- **Source availability:** EB delivers BSW source into the customer's build (that is how generator-instantiated
  Classic BSW works), but the *right to read, modify and re-distribute* is contract-defined; no public licence text
  was found. Treat "source included" as **unverified**.
- **Redistribution:** not documented publicly; for an ECU Tier-1 this is normally irrelevant (BSW is compiled into
  the ECU), but it blocks any attempt to move configuration work in-house as a service to sister sites without a
  licence extension.

## 8. Adoption evidence

| Claim | Sourcing quality |
|---|---|
| "car makers such as **BMW, Daimler, Fiat Chrysler Automobiles, General Motors, Groupe PSA, Jaguar Land Rover, Renault-Nissan-Mitsubishi, Volkswagen Group, Volvo**" — trusted AUTOSAR partner section | **Vendor marketing list, undated, not per-programme.** Staleness marker: "Fiat Chrysler Automobiles" and "Groupe PSA" no longer exist as such post-2021, so the list is a legacy roster, not a current design-win table. It evidences historical breadth in German/French/US/UK/Swedish programmes, nothing about 2026 content. |
| "software powers **over five billion devices in more than 600 million vehicles**" | Company boilerplate (present verbatim in the 2023-02-09 release "About Elektrobit"), whole-company across all product lines (including non-AUTOSAR, infotainment, AD), **not** a tresos figure. |
| Silicon-partner evidence: Synopsys ARC package **2020-09-01**; Microchip pre-integrated AUTOSAR **2026-10-15**; Renesas RH850/F1Kx solution page | **Strong** — joint announcements with a counterparty, dated, and specific. |
| Third of the "three genuine Classic configurators" alongside DaVinci and ISOLAR-B | Analyst judgement (pass 1 L11), not a vendor fact; directionally supported by the parallel product pages. |
| Japanese-market strength (pass 1 SW-L11-019: "common on Japanese and some European programs") | **Unverified at the study cut-off** — no primary source found for regional share; recorded as a study hypothesis. |

No dated, named vehicle-line or ECU-line production confirmation for tresos exists in public material. Elektrobit
does not disclose per-programme content, and neither do the OEMs.

## 9. Lock-in mechanics

**Specific binding objects, in order of exit cost:**

1. **The Studio project, not the ARXML.** ARXML in/out is standard, so *inputs* are portable; the working
   configuration state — module tree, container choices, generator options, EB-proprietary include files — is not.
   Leaving means re-creating the configuration in DaVinci or ISOLAR and re-verifying, module by module.
2. **Module scope as a contract object.** Because there is no public train (§2), your delivered scope exists only in
   an order. Re-procurement therefore cannot be spec'd by version number, which transfers bargaining power to the
   vendor on every follow-on programme.
3. **The safety evidence chain.** If your ASIL-B/D argument cites EB Safety OS / RTE / timing / E2E manuals,
   migrating means **re-doing the safety case**, not re-running the generator. This is the dominant exit cost and it
   is asymmetric: it is *higher* than the code re-integration cost.
4. **Toolchain coupling:** Studio build integration, plus ACO Bootloader/FOTA handler interfaces written to
   OEM-specific requirements — those become your update-infrastructure assumption.
5. **Vendor-controlled BSP boundary:** the pre-integrated evaluation packages (TC38XQ, S32K14X, RH850/F1KM) are
   convenient to enter and hard to leave, since they encode the MCAL+OS+BSW combination EB validated.
6. **Post-demerger commercial risk (new in 2026):** EB now sits inside a listed company with published financial
   targets (>€24 bn revenue, 6–8 % adj. EBIT margin at Capital Market Day 2025-06-24) and a ~46 % anchor holder.
   For a licence buyer this shows up as pricing discipline and portfolio rationalisation pressure on the Classic
   line, not as technical lock-in — but it belongs in a make/buy decision.

Pass 1's "high" lock-in rating (SW-L05-029) is **confirmed**; the mechanism is safety documentation + configuration
project, exactly as SW-L11-019 anticipated.

## 10. Integration risk and known failure modes

- **Variant-management load is the cost centre.** Classic BSW is where multi-variant pain concentrates; the
  generator/configuration complexity is "the main project cost" (pass 1 finding, and the reason "off-the-shelf
  functionality and **reusability**" is the headline promise of the tresos 9 release).
- **Heavy Eclipse tooling** — pass 1 recorded the Studio workbench as RAM-heavy and slow on large multi-variant
  projects. Plausible and widely reported by practitioners; **not independently verifiable from public documents**
  and should be measured during evaluation (the free package makes this cheap).
- **No public defect/changelog surface.** With no release train and no public issue tracker, a buyer has no
  visibility into open bug classes, errata severity, or how long a fix takes to reach the delivered branch. This is
  the biggest *assurance* difference versus an open-source stack and cannot be mitigated except contractually
  (support SLA + errata feed as a deliverable).
- **Generation-boundary risk.** The 8→9 transition (Feb 2023) plus an accompanying migration webinar shows majors
  arrive with real migration work. A programme frozen on tresos 8 could not silently ride to 9.
- **Partner-swap risk inside the stack.** The CAN-IDPS component changed from Argus (2023 release) to PlaxidityX
  (2026 page). Anything OEM-integrated against that module's API has to be re-checked even though "tresos" is
  unchanged — a concrete example of why "product line" ≠ "stable interface".
- **Rust support is a capability to verify, not to assume.** EB announced Rust support in EB tresos AutoCore
  (**2024-10-31**). Whether it is production-quality in the customer's ASR/module scope, and whether the *safety
  manual* covers the Rust path, is per-project; pass 1 flagged the same.
- **Organisational churn risk:** the Continental→AUMOVIO demerger moved EB's parent, its reporting lines and its
  finance function (AUMOVIO CFO change announced 2026-10-07). Expect contractual/legal-entity paperwork changes for
  new orders — the correct entity name to contract with in 2026 is under AUMOVIO, not Continental.

## 11. Alternatives and the actual trade

The comparative question for this dossier family: **what does a Tier-1 actually pay for, and what does it give
up?** Across the three Western Classic BSW vendors the honest answer is that the price is not the differentiator —
none publishes pricing, so all three are bought on the same NDA basis, and what differs is *what you surrender*.

| | **EB tresos** (this dossier) | **Vector MICROSAR** (D06) | **ETAS RTA-CAR** (D07) |
|---|---|---|---|
| Public version signal | Major generations only (8 → 9, 2023-02-09); ASR mapping published once (R20-11) | Module packages / SIP naming tied to ASR; **D06 tests this** | Release letters per project; **D07 tests the ASR tracking** |
| Free evaluation | **Yes, public, five named targets incl. two virtual ECUs** | MCU-specific evaluation packages | Download centre; **see D07** |
| Third-party safety assessment found | **exida, 2017-03-09, ASIL D, scope = Safety OS/Timing/E2E/RTE; no certificate number; pre-2018-edition** | MICROSAR Safe: **see D06** | RTA-OS: **see D07** |
| Distinct strength | Widest *public* evaluation surface; virtual-ECU packages; Rust in Classic; OEM roster breadth | Largest installed base and MCU breadth; ecosystem of tools | Bosch captive depth; RTA-OS licensed standalone |
| Distinct give-up | Version visibility and upgrade planning; re-do safety case on exit | Deepest tool/format coupling | Bundle coupling with ISOLAR/INCA/ECU-TEST and separate ESCRYPT line |

Verdict on the axis that matters: **tresos wins on evaluation access and gives up release transparency.** If a
Tier-1 needs to *prove to a customer that it can leave*, Vector's and ETAS's tool-format coupling are the harder
exit; if it needs to *predict an ASR uplift*, none of the three is good, and tresos is the worst documented because
it publishes no train at all. The credible substitutes are (a) **Vector MICROSAR** — same opacity, much bigger
install base; (b) **ETAS RTA-CAR** — same opacity, RTA-OS licensable separately which is the one genuinely
de-coupling option; (c) for China-exposed programmes, **HiRain INTEWORK-EAS.CP** (D08) or **iSOFT / Neusoft Reach**,
where the trade flips: weaker public safety evidence in exchange for source access and non-NDA exposure, and —
increasingly — for licence terms that survive export-control risk.

## 12. Open questions

1. **Is there an EB tresos 10, or is tresos 9 still current with internal point releases?** Public material stops
   at tresos 9 (2023). Needed: the EB deliverable list in a real project contract, or an EB roadmap briefing.
2. **Which ASR does today's AutoCore/AutoCore OS actually ship?** The 2026 page says only "the latest AUTOSAR
   standard". Needed: vendor datasheet per quotation.
3. **Has the exida ASIL-D position been re-assessed against ISO 26262:2018, and for which modules?** Needed: the
   certificate/report PDF or an entry in exida's SAEL list (not reachable this pass).
4. **Certificate/report number for anything in the tresos line** — none public; the pass 2 gap repeats here in a
   milder form than pass 1 (assessor and date found, reference not).
5. **Why did the CAN IDPS component change from Argus to PlaxidityX**, and what happens to existing integrations?
   Needed: EB or partner statement.
6. **Does EB ship MCAL for AURIX/RH850/S32, or only pre-integrated vendor MCAL?** Needed: per-target deliverable
   list.
7. **Source-code and modification rights** in a standard tresos licence; **whether safety manuals are licensed
   per programme or per legal entity** (decisive for group-wide reuse).
8. **Whether the AUMOVIO listing changes tresos commercial terms** (minimum commitments, bundling with EB corbos /
   zoneo). Needed: a 2026 tresos quote.

**Conflicts with census records (reported here; no register edit made):**
- **SW-L11-019** states the version is "tresos 3.x generation with tresos Studio workbench". **Wrong** — public
  evidence shows EB tresos **8 → EB tresos 9** (release 2023-02-09); the "3.x" string appears nowhere in EB's own
  material reviewed here.
- **SW-L05-029** states "no public numbered release; delivered per project". **Over-stated**: numbered *major
  generations* are public and one is explicitly mapped to an AUTOSAR release (tresos 9 ↔ R20-11). The defensible
  form of the finding is: *no public numbered release **train**, no public per-release ASR mapping list, no public
  release dates or EOL policy* — which is what §2 documents.
- **SW-L05-029 / SW-L03-005** list "EB tresos Safety ISO 26262 up to ASIL D, certificate IDs not captured".
  **Partly closed**: assessor (exida), scope and date (2017-03-09) are now captured; the certificate reference
  itself is still not public, and the assessment predates ISO 26262:2018.
- **SW-L03-005** "Company claim: software in more than 600 million vehicles / 5 billion devices" — confirmed as
  *company-wide boilerplate* (2023-02-09 release), not a tresos figure; should not be read as product adoption.
- **Ownership**: SW-L05-029's "AUMOVIO group, Continental/UBA split 2024-2025" conflates two events. The AUMOVIO
  spin-off (2024-12 decision → 2025-09-18 listing) is the relevant one; **the ContiTech/UBA question is a separate
  transaction** and should not be carried in an EB record.

## Sources

1. Elektrobit, "Classic AUTOSAR with EB tresos" (product page, `page dateModified` 2026-09-30) — product line,
   ASIL-D claim, IEC 61508 wording, 39,000-tests claim, OEM list, semiconductor list, evaluation packages
   (TC38XQ, S32K14X, RH850/F1KM, Synopsys Silver, dSPACE VEOS), "EB tresos turned 20 in 2023", tresos 8→9 webinar
   link, Argus→PlaxidityX IDPS listing. https://www.elektrobit.com/products/ecu/eb-tresos/
2. Elektrobit press release, "Elektrobit Announces Highly-Anticipated EB tresos 9 Update for Automotive ECU
   Development", **2023-02-09** (via PR Newswire) — R20-11 support, ISO/SAE 21434, SAE J1979-2, FOTA, Argus CAN
   IDPS, Michael Robertson quote, "About Elektrobit" boilerplate.
   https://www.prnewswire.com/news-releases/elektrobit-announces-highly-anticipated-eb-tresos-9-update-for-automotive-ecu-development-301741679.html
3. exida news release, "exida Certifies Elektrobit AUTOSAR ECUs to ISO 26262 Standard for Functional Safety",
   **2017-03-09** — ASIL-D, EB tresos Safety RTE, scope (OS, TimE protection, E2E protection, RTE), Rainer Faller
   quote. https://www.exida.com/Company/News/exida-certifies-elektrobit-autosar-ecus-to-iso-26262-standard-for-functiona
4. Wikipedia, "Aumovio" (last edited 2026-12-11) — spin-off chronology, AGM 2025-04-25, listing 2025-09-18 /
   FWB:AMV0, 2:1 allocation, FY2025 €18.5 bn, ~82,000 employees, IHO ~46 %, executive board.
   https://en.wikipedia.org/wiki/Aumovio
5. AUMOVIO corporate site navigation ("Explore AUMOVIO … Elektrobit") — http://www.aumovio.com/en.html ;
   AUMOVIO CFO change 2026-10-07 — https://www.aumovio.com/en/company/press/press-releases/20261007-jutta-doenges.html
6. Elektrobit / Microchip, "…Pre-Integrated AUTOSAR Solutions…", **2026-10-15** —
   https://www.elektrobit.com/elektrobit-and-microchip-collaborate-on-pre-integrated-autosar-solutions-for-next-generation-automotive-platforms/
7. Synopsys, "Synopsys and Elektrobit Announce Availability of EB tresos Classic AUTOSAR Software for ARC
   Functional Safety Processor IP", **2020-09-01** — https://news.synopsys.com/2020-09-01-Synopsys-and-Elektrobit-Announce-Availability-of-EB-tresos-Classic-AUTOSAR-Software-for-ARC-Functional-Safety-Processor-IP
8. Elektrobit, "EB tresos AutoCore now supports Rust in ECU software development", **2024-10-31**.
9. Elektrobit, "Classic AUTOSAR operating system (OS)" (Safety OS, ASIL D/SIL 3 wording) —
   https://www.elektrobit.com/products/ecu/eb-tresos/operating-systems/ ; "Functional safety and fail-operational" —
   https://www.elektrobit.com/products/ecu/eb-tresos/functional-safety/ ; "EB tresos Safety Fail-operational" —
   https://www.elektrobit.com/products/ecu/eb-tresos/fail-operational-safety/
10. Continental AG, spin-off pages — https://www.continental.com/en/investors/events/spin-off-automotive/ ;
    Solactive corporate notice "Spin Off | CONTINENTAL AG | 18th September 2025" (2025-09-15);
    Reuters, "Continental's Aumovio valued at $4.1 billion in Frankfurt market debut", 2025-09-18.
11. `ir.aumovio.com/spin-off` — fetched 2026-12-26 but rendered as a client-side shell with no extractable text;
    cited only as the existence of the IR page, not as evidence.

## Machine-readable summary
```yaml
id: D05
record: SW-L05-029          # merged: SW-L03-005, SW-L11-019
artifact: EB tresos (Classic AUTOSAR BSW + OS + EB tresos Studio)
owner: Elektrobit (AUMOVIO SE, FWB:AMV0, listed 2025-09-18)
buildable: conditional
evidence_grade: B
cert_refs_found: ["exida (Rainer Faller) - ASIL D for EB tresos Safety RTE, scope OS/TimE/E2E/RTE - 2017-03-09 - no certificate number published; predates ISO 26262:2018"]
licence_model: proprietary per-project module + Studio licences, no public pricing; free evaluation package public for 5 named targets
adoption_grade: in-production
lock_in: high
open_questions:
  - current tresos generation and ASR actually shipped in 2026 (public trail stops at tresos 9 / R20-11)
  - re-assessment of the Safety line against ISO 26262:2018 and its certificate reference
  - whether MCAL is EB-delivered or silicon-vendor-delivered per target
  - source-code and modification rights, and whether safety manuals license per-programme or per-entity
  - why the CAN IDPS component changed from Argus (2023) to PlaxidityX (2026)
  - whether AUMOVIO listing changed tresos commercial terms
```
