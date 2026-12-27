# Euro NCAP 2026 assessment protocols (Overall v10.0 / Assisted Driving v11) and ISO/PAS 8800:2024 — voluntary instruments that behave like regulation — Euro NCAP / ISO

Records: SW-L12-054 (Euro NCAP 2026 assessment protocols) and SW-L12-027 (ISO/PAS 8800:2024). Owner bodies: Euro NCAP aisbl (consortium of European crash-test authorities, consumer organisations and research institutes, with EU funding) [census L12, entity L12-053 and software SW-L12-054]; ISO (TC 22/SC 32, with SAE and IEEE participation) for the PAS.
as_of: 2026-12-26

**Access caveat that shapes this dossier.** Euro NCAP's protocol index (`euroncap.com/protocols/`) is a client-rendered Next.js application: fetching it returns style and script payload rather than a protocol table. The protocol documents themselves are hosted on `cdn.euroncap.com` as PDFs whose byte streams were not decodable to text here, so **no protocol clause in this dossier was read from the authoritative PDF**; version strings come from published filenames and from Euro NCAP's own HTML pages and press releases, and technical content comes from dated engineering-side secondary sources. On the ISO side: `iso.org` blocks automated fetch (so catalogue id 83303 remains inferred from an iTeh sample URL, as the census record notes), the Standards Council of Canada entry read in the first census pass for the publication date now returns **403 Forbidden** (checked **2026-12-26**), and `sgs.com` returns **403** for the Geely certification announcement, which was instead read in full from the publisher's German-branch mirror `sgs-tuev-saar.com` [local fetch, 2026-12-26]. Consequence: evidence_grade is **B**, not A. Every load-bearing statement below is dated and attributed to the layer it came from.

**Thesis this dossier exists to test.** "Euro NCAP is voluntary, therefore it is marketing." That is wrong in a specific, checkable way: a rating regime with no legal force still fixes a **calendar of non-negotiable dates** and a **public artefact you cannot pre-audit**, and the toolchain reorganises itself around it roughly 18 months before the date bites. ISO/PAS 8800:2024 is the opposite pathology: a document that by ISO's own rules **cannot be certified against**, which assessment houses nevertheless certify against under their own schemes. The two instruments bracket the real question for an SDV programme — *what evidence do I have to produce, and who is allowed to say I produced it?*

---

## 1. What the instrument is, and its basis

**Euro NCAP 2026 protocols.** Not a type approval, not a certification, not a standard. Euro NCAP is a **voluntary public assessment scheme**: the sponsor buys a test, Euro NCAP tests a retail-specification car against written protocols, and publishes a star rating plus four pillar percentages. Its basis is commercial and reputational, backed by consumer-protection mandates of the member authorities, not by legislation [Euro NCAP, protocols index, read 2026-12-26].

The legal floor sits underneath it and is worth keeping separate: **Regulation (EU) 2019/2144 (General Safety Regulation II)** makes the mandatory equipment (including intelligent speed assistance) a condition of EU type approval, with the phased dates recorded in the census. Euro NCAP grades **above** that floor and on its own cadence. ETSC is explicit about the direction of travel — **"voluntary ratings are not a substitute for legislation … The European Commission must now look to these updated standards as a blueprint for the next revision of the General Safety Regulation (GSR)"** [ETSC commentary on the 2026 protocols, 2026-01-12]. That sentence is the mechanism: NCAP results are the pre-competition for the next binding text, which is precisely why programmes treat protocol dates as regulatory dates.

**ISO/PAS 8800:2024, Road vehicles — Safety and artificial intelligence.** A **Publicly Available Specification**, not an International Standard, published **12 December 2024** per the Standards Council of Canada catalogue entry recorded in the first census pass (that catalogue page itself is now unreachable; see §7 and §12). It is guidance: it structures a safety argument for AI used in series-production electrical/electronic systems in road vehicles, extending the practice of ISO 26262 (functional safety) and ISO 21448 (SOTIF) into data quality, model behaviour, ODD coverage and in-service monitoring [census SW-L12-027; ISO abstract via iTeh sample, read 2026-12-26]. **A PAS carries no presumption of conformity with EU law, is not harmonised, and does not become "certifiable" merely because a body audits against it.**

## 2. Version and release reality

Euro NCAP. The 2026 cycle was announced **26 November 2025**: "From 2026, Euro NCAP's assessments will be structured around four Stages of Safety, each scored out of 100 points and expressed as a percentage" [Euro NCAP announcement, 2025-11-26; also captured in census SW-L12-054, covering the 2026-2028 cycle]. The 2026 Safety Rating framework itself was published earlier in the year, on **20 March 2025**, with a protocol list that includes `euro-ncap-protocol-post-crash-v10.pdf` [Euro NCAP, /protocols/2026-protocols/, read 2026-12-26].

Document-level versions read on **2026-12-26** (version strings from published filenames and page headers, **not** from an in-document revision table):

| Instrument | Version | Date on the document | Effective |
|---|---|---|---|
| Overall Assessment Protocol | **v10.0** | 2026 cycle | 2026 test year [census SW-L12-054, filename-sourced] |
| Assisted Driving — Highway and Interurban Assist Systems | **v11** | 2026 cycle | 2026 test year [Euro NCAP CDN filename, read 2026-12-26] |
| Safe Driving — Driver Engagement | **Euro NCAP Version 1.1** | "Protocol Implementation January 2026" | January 2026 [protocol cover page via index/search text, 2026-12-26] |
| Safe Driving — Vehicle Assistance | **Euro NCAP Version 1.1.0** | **July 2026**; "Protocol Implementation January 2026" | January 2026 [protocol cover page, 2026-12-26] |
| Post-Crash | **v10** | 2026 cycle | 2026 test year [/protocols/2026-protocols/ listing, read 2026-12-26] |
| CP 520 — WorldSID Model Qualification | referenced | 2026 protocol set | 2026 test year [Euro NCAP engineer page, cited by AB Dynamics, 2025-06-11] |

**The one number that matters more than the version numbers is the mismatch above:** a protocol carrying a **July 2026** document date is implementing a **January 2026** requirement. The 2026 protocol set is not a frozen specification; it is being revised mid-cycle. Any programme that records "aligned to Euro NCAP 2026" without pinning the file name *and* the revision date has not actually recorded a baseline [analysis, 2026-12-26].

ISO/PAS 8800. Still a PAS at the cut-off; the full International Standard is *expected* to follow but no ISO timeline was obtainable from a reachable source [census SW-L12-027; iso.org blocked, 2026-12-26]. That gap is the whole risk of the document: it is the interim instrument, and interim instruments get rewritten when they become standards.

## 3. The concrete obligation set — what a programme must actually show

These are not clauses of law; they are the test items a car must survive. For engineering planning they function identically, because they are pre-published, scored, and public.

**Safe Driving.** Driver-monitoring assessment expands from drowsiness and distraction to impairment detection inferred from behaviour — **"steering patterns, eye tracking, and reaction times"**; and a **new HMI assessment** evaluates accessibility and usability of essential controls, explicitly because touchscreens "led to drivers taking longer to perform basic tasks when compared to traditional buttons", so functions such as **horn, windscreen wipers and indicators must be operable without unnecessary distraction** [AB Dynamics analysis of the 2026 protocol set, 2025-06-11]. Lane keeping may adapt in real time to measured driver alertness, and that adaptivity is creditable — the protocol therefore pays for a *closed loop between driver state and assistance behaviour*, not for a sensor that merely exists [AB Dynamics, 2025-06-11].

**Crash Avoidance.** Wider frontal-impact, lane-departure and low-speed scenario coverage, evaluated with driver intention and distraction state in the loop, plus **"more rigorous and standardized scoring, with robustness testing under real-world"** conditions across all three protocols [AVL technical note, 2025-10-22]. For SDV programmes the operative change is the *verification venue*: speed-limit information and intervention logic are checked on real roads, not only in the laboratory [census SW-L12-054, "on-road verification of speed limit information accuracy"].

**Crash Protection.** Occupant diversity — older and smaller occupants in the test configuration, new lower-tether child-seat arrangements, expanded rollover protection, and **human body model simulation for diverse morphologies**, which is what pulls CP 520 (WorldSID model qualification) into the compliance path [AB Dynamics, 2025-06-11].

**Post-Crash Safety.** Points for **Rescue Sheets and Emergency Response Guides conforming to ISO 17840**; advanced **eCall transmitting vehicle location, occupant count and impact type** — including occupants who are unbelted; updated extrication procedures covering energy isolation, occupant release and window accessibility; **post-impact operable electric door handles**; and for EVs, **thermal-runaway detection with a minimum 90-minute post-crash safety window** [AB Dynamics, 2025-06-11; census SW-L12-054 field list].

**Assisted Driving (the SDV-relevant gate).** The eligibility rule is the sharp edge, verbatim from the protocol: **"The vehicle being tested shall reach a minimum score of 50% of Driving Collaboration and Driver Monitoring respectively, to be eligible to score any points"** [Euro NCAP Assisted Driving protocol v11, cited in census SW-L12-054, 2026-12-26]. A system that drives superbly but cannot monitor its driver earns **zero**, not a partial score — and driving collaboration is what forces continuous eye/head tracking plus assistance behaviour that changes with driver state [analysis, 2026-12-26].

## 4. Standards and conformance relationships

- **Regulation (EU) 2019/2144** — the binding floor the rating sits on top of; ETSC's 2026-01-12 line makes the intended feedback direction explicit.
- **ISO 17840** (rescue information) — the 2026 post-crash scoring is *defined by reference to* an existing International Standard, which is rare in the NCAP world and worth noting: here a voluntary scheme simply adopts a standard's artefact as its deliverable [AB Dynamics, 2025-06-11].
- **CP 520 / WorldSID model qualification** — Euro NCAP now qualifies *simulation models*, not just physical tests; a programme's virtual safety case needs accredited surrogate biofidelity evidence [Euro NCAP engineer page via AB Dynamics, 2025-06-11].
- **ISO 26262 / ISO 21448 → ISO/PAS 8800** — the PAS extends established functional-safety and SOTIF practice to AI-specific evidence; it **does not replace** either document, and it gives no new legal route anywhere [census SW-L12-027; SMG PAS 8800 note, last updated 2026-11-19].
- **EU AI Act / UN R185** — the census records PAS 8800 as "cited as input practice for AI Act high-risk documentation and for UN R185 safety cases". Treat that as **analyst inference, not a normative reference**: neither R185 nor the AI Act names ISO/PAS 8800 as a means of conformity in any text reachable the study cut-off (§12, conflict 3).
- **ANCAP / other NCAPs** — protocols are region-specific; alignment is not identity, so a global platform cannot assume one test result travels [census SW-L12-054].

## 5. Conformity-assessment mechanism — rating versus certification, PAS versus International Standard

**Euro NCAP: witnessed third-party test of the artefact, no surveillance, no certificate.** There is no audit of your process, no conformity-of-production regime, no issued document a purchaser can look up. The assessment artefact is the **published rating page** for a specific retail specification, dated, with per-pillar percentages. Failure is public and immediate; success is public and equally outside your control. A manufacturer may decline to submit a model, in which case the absence of a rating is itself the market signal [analysis, 2026-12-26; census SW-L12-054: "Not a certification… it gates marketing claims and heavily influences model planning"].

**ISO/PAS 8800: no conformity assessment exists — and yet attestations are being issued.** Per the assessment house that publishes the sharpest plain-language reading of the document: **"No. ISO/PAS 8800 is a Publicly Available Specification that gives safety guidance for AI in road vehicles, so there is no certificate for it."** [SMG, PAS 8800 question set, last updated 2026-11-19]. That is correct as a statement about ISO procedures — ISO operates certification schemes against management-system standards, and a guidance PAS is not one.

It is nevertheless **no longer true that no third-party attestation exists**. On **22 June 2025** SGS-TÜV Saar GmbH (Puchheim/Dortmund) announced that it **"awards Geely Auto the AI safety process certificate in accordance with ISO/PAS 8800:2024"**, describing **"the world's first certification for AI safety processes in the automotive sector"** and stating that Geely Automobile is **"the first automotive manufacturer worldwide to receive certification for AI safety processes in accordance with ISO/PAS 8800"** [SGS-TÜV Saar news, 2025-06-22, full page read 2026-12-26]. The SGS group announcement of **5 August 2025** adds that the award **"followed an extensive independent audit process conducted by SGS-TÜV Saar"**, and the branch page details the audit design: a gap analysis of Geely's existing safety process against PAS 8800, then **"several process audits during and at the end of the project"**, with named **technical lead consultants and lead auditors** drawn from functional safety, SOTIF and AI, ending in the confirmation that Geely's system **"fully meets the requirements of the ISO/PAS 8800 standard"** [SGS-TÜV Saar, 2025-06-22; SGS, 2025-08-05]. Scope, per the same text, was Geely's **safety centre, algorithm development team and data team**, and the process framework covered **"AI safety management, AI system safety development and verification, safety analysis, the data security lifecycle, and operational safety assurance"** [SGS-TÜV Saar, 2025-06-22].

The reconciliation is the useful part, and it is the conformant / certified / compatible distinction in its purest form:

- **Conformant** to a PAS is a claim an auditor can validate clause-by-clause. That is what Geely bought.
- **Certified** in the ISO sense — a certificate traceable to an ISO conformity-assessment framework with accreditation oversight and surveillance cycles — does not exist for PAS 8800, and the issuing body's own wording preserves the distinction: it is a **process certificate**, not a product certificate, and the certificate number was **not published** in either announcement (sgs.com's version of the announcement is inaccessible; the readable mirror gives no reference) [SGS-TÜV Saar, 2025-06-22, checked 2026-12-26].
- **Compatible** is the trap: a PAS 8800 "certificate" makes an attractive claim that transfers to nothing — not to R185's safety case, not to the AI Act, not to ISO 26262 release. Any two bodies auditing the same process can score it differently, because the document they audit against is guidance and their reading of it is the scheme.

## 6. Scope and applicability reach

Euro NCAP: newly launched passenger cars submitted for assessment in the European market; each year every new model sold in Europe is either rated or visibly not rated, and Best in Class results are published annually [census SW-L12-054]. Region-specific protocols; ANCAP aligned but not identical.

ISO/PAS 8800: AI used in **series-production E/E systems in road vehicles**; mopeds excluded; and — the exclusion programmes forget — it offers **no specific guidance for AI-using software development tools**, i.e. the copilot-in-the-loop question is out of scope [census SW-L12-027; SMG PAS 8800 material, last updated 2026-11-19]. Contractually it reaches suppliers whenever an OEM imports it into a purchase agreement; legally it reaches nobody.

## 7. Access to the text and cost

| Artefact | Where | Access reality, checked 2026-12-26 |
|---|---|---|
| Euro NCAP protocol PDFs | `cdn.euroncap.com/cars/assets/…` | Free; filenames carry versions; **bytes not parseable here**, so no clause text verified first-hand |
| Euro NCAP protocol index | `euroncap.com/protocols/` | Free but a JS SPA — headings and links only, no tables |
| Euro NCAP press results | `euroncap.com/press-media/…` | Free, readable via search snippets and index pages |
| ETSC commentary | `etsc.eu` | Free, full text readable |
| ISO/PAS 8800:2024 | `iso.org/standard/83303.html` (id inferred) | Paid; **iso.org blocks automated fetch** |
| PAS 8800 catalogue metadata | `scc-ccn.ca/standardsdb/standards/8187375` | **403 Forbidden today**; read in the first census pass — the 2024-12-12 date now rests on the census record plus secondary corroboration |
| PAS 8800 preview | `cdn.standards.iteh.ai/samples/83303/…` | Free sample cover/abstract — the only public scope text |
| Geely attestation | `sgs.com` news | **403**; readable via `sgs-tuev-saar.com` mirror (full text obtained) |
| Certificate number | nowhere | **No public certificate reference found** for the Geely attestation; SGS-TÜV Saar does operate a public certificate database, but no PAS 8800 entry was locatable the study cut-off |

## 8. Adoption evidence

**Euro NCAP 2026 is running, and the first results are already the industry's scoreboard.** On **18 November 2026** Euro NCAP published a nine-SUV cohort under the 2026 tests, headlining that the **Škoda Peaq scored 94 per cent in Crash Protection — "the highest score achieved by any car tested to 2026 standard"** — with nine models reaching five stars [Euro NCAP press release, 2026-11-18; assessment page `euroncap.com/assessments/skoda/peaq/1241/`, 2026-11-18]. Earlier in the year, **BMW and ZEEKR** were reported among the first models to secure five stars under the new, more stringent 2026 tests [Euro NCAP / ETSC public posts, 2026]. A third-party restatement of the Peaq result gives the other pillars as Safe Driving 65 % and Crash Avoidance 78 % [social repost, undated reading] — **not confirmed against the Euro NCAP page, which is client-rendered**; treat those two figures as unverified and note that if correct they illustrate the gating problem exactly: a five-star car with a 65 % Safe Driving pillar.

Vendor behaviour is the cleaner market-intelligence signal. **AB Dynamics launched a "Special Groups Euro NCAP 2026" optional module for its RC robot-controller software in January 2026, supplying "over 1,200 preconfigured scenarios"** to serve the new test year [AB Dynamics, note dated 2025-06-11 with the January 2026 module launch]. Test-equipment makers retool to an NCAP release date the way component suppliers retool to a GSR date — years ahead, and at their own capital risk [analysis, 2026-12-26]. Consultancy and simulation houses frame the same thing as compliance work [AVL, 2025-10-22].

**ISO/PAS 8800 adoption.** Assessment houses moved first (TÜV Rheinland, TÜV SÜD, UL, SGS, SMG all market PAS 8800 services from 2025) [census SW-L12-027; SMG, 2026-11-19]. **The first OEM-facing attestation now exists: Geely Auto, 22 June 2025** [SGS-TÜV Saar, 2025-06-22], and Geely itself publicises the claim publicly. SGS-TÜV Saar frames its capability by volume — "over 800 certifications worldwide for functional safety" in ISO 26262/SOTIF territory — and states that its experts participated in drafting the PAS [SGS-TÜV Saar, 2025-06-22]. What remains true: **no European OEM has been found claiming PAS 8800 conformity, no certificate register entry is public, and no evidence ties the attestation to any specific production vehicle** — it is explicitly a process award [local check, 2026-12-26].

## 9. What binds a programme

From Euro NCAP, in order of how early they force a decision:
1. **The protocol cycle date** (2026 tests on the 2026-2028 cycle, then re-baseline before 2029) is a hardware lead-time commitment: camera placement and IR illuminators for continuous eye/head tracking are not retrofittable in a late change [census SW-L12-054; AB Dynamics, 2025-06-11].
2. **The 50 % Driving Collaboration / 50 % Driver Monitoring gate** converts driver monitoring from a feature into a scoring prerequisite for the entire Assisted Driving result [AD v11, via census SW-L12-054].
3. **Physical controls for safety-relevant HMI functions** is a cockpit architecture statement, not a software toggle [AB Dynamics, 2025-06-11].
4. **On-road ISA accuracy verification** forces fleet-level map and camera evidence, and a real-road test campaign you cannot do in a lab [census SW-L12-054; AVL, 2025-10-22].
5. **Post-crash telemetry payload** — occupant count (belted or not), impact type, location — plus post-impact door release and ≥90-minute thermal-runaway containment tie the vehicle software stack, the eCall module and the battery management system into one scored deliverable [AB Dynamics, 2025-06-11].
6. **Published simulation qualification (CP 520)** means the virtual safety case is itself assessed.

From ISO/PAS 8800:
7. **Nothing is binding.** Its pull is contractual and reputational: OEM purchase agreements, and the desire to be able to say "AI safety process audited" in a market where the phrase is currently scarce enough to win press [SGS-TÜV Saar, 2025-06-22; analysis, 2026-12-26].
8. But the *evidence set* it demands — training-data governance, model evaluation, degradation handling, ODD coverage, in-service monitoring — **is the same evidence set UN R185 will want in an ADS safety case**, which is why an AI-safety process built for a voluntary PAS quietly pre-pays part of a mandatory file [census SW-L12-027; D45 §3].

## 10. Integration risk and known failure modes

- **Baseline drift.** A July-2026 revision of a January-2026 protocol means regression suites built at SOP can be stale mid-model-year. Pin filename, version and revision date per test campaign.
- **Pillar gating.** Total score does not rescue a weak pillar; a programme optimising Crash Protection can arrive at four stars with best-in-class crash performance.
- **Over-earning intervention.** Euro NCAP scores acceptability of warnings and interventions; systems tuned to intervene aggressively lose driver-state points, so the "safe" tuning is a scored failure mode [AB Dynamics, 2025-06-11].
- **Specification fragmentation.** The rating attaches to the tested retail specification. Regional feature content, seat trims or camera variants can put two markets of the same car on different star counts, and only the test is public — the production delta is not.
- **PAS mis-purchase.** Buying a "PAS 8800 certificate" as if it were an ISO 27001-style attestation produces a claim that satisfies no regulator, is not ISO-traceable, has no surveillance cycle, and cannot be verified by a third party because no register exists [SMG, 2026-11-19; SGS-TÜV Saar, 2025-06-22].
- **No claim transfers.** Neither the rating nor the PAS attestation reduces the R155/R156 audit burden, and neither is a means of conformity under R185/GTR 26 (D45) — they are additive evidence programmes with different owners inside the same company.

## 11. Alternatives and the actual trade

There is no substitute market instrument in Europe: ANCAP is aligned, Bharat NCAP 2.0 is building a separate 100-point regime, and the EU GSR sets only the floor [Euro NCAP/AB Dynamics public material, 2026]. The trade for Euro NCAP is therefore: **buy a public differentiator by submitting to an uncontrolled, un-auditable-in-advance test on a calendar you do not own.** The trade for PAS 8800 is: **buy structure for an AI safety argument at the price of a claim that is permanently provisional**, because the PAS will be superseded by an International Standard whose requirements are not yet written. The disciplined sequence for a programme is to build the R185-grade evidence file first and let PAS 8800 organise it, rather than commissioning a voluntary attestation and discovering later that the mandatory file asks different questions.

## 12. Open questions, what is not yet in force, and census conflicts

Not yet in force or not yet fixed:
- The **2029 protocol cycle** — already a planning constraint for any 2026-aligned programme whose model life crosses it [census SW-L12-054].
- The **ISO/PAS 8800 → International Standard** transition: no ISO date reachable; content and clause numbering of the future IS are unknown, so any PAS-structured evidence file is expected to need re-mapping.
- Whether the **next GSR revision** lifts NCAP 2026 items into law — explicitly requested by ETSC on 2026-01-12, not yet acted on in any text reachable the study cut-off.

Conflicts with census records:
1. **SW-L12-027 is superseded on the central adoption claim.** The census states "No OEM-publicised PAS 8800 conformity claim could be found, so production adoption should be treated as unproven." **On 2025-06-22 SGS-TÜV Saar announced an ISO/PAS 8800:2024 AI safety *process* certificate to Geely Auto, publicly claimed by the OEM and re-published by SGS on 2025-08-05.** The census is wrong as of 2026-12-26; "unproven product adoption" remains correct, since no vehicle-level claim exists.
2. **Census conflates two different propositions.** "No certificate" is true of ISO's own conformity-assessment framework and false as a statement about the market: third-party bodies issue scheme certificates against the PAS text. Keep "no ISO certificate" and "a third-party process attestation exists, with no public certificate number" as separate facts.
3. **"Cited as input practice … for UN R185 safety cases" is unsupported by any primary text read the study cut-off.** R185's evidence requirements (D45 §3) do not name ISO/PAS 8800. Downgrade that census field to analyst inference.
4. **iso.org catalogue id 83303 remains inferred** (iTeh sample URL); as recorded in the first census pass, still unverified.
5. **`scc-ccn.ca/standardsdb/standards/8187375` returned 403 on 2026-12-26**, whereas the census record cites it for the 12 December 2024 publication date. The date is retained (two independent secondary corroborations) but the catalogue corroboration could not be re-checked at the study cut-off.
6. **SW-L12-054's version field is incomplete rather than wrong.** It lists Overall Assessment v10.0 and Assisted Driving v11 from filenames; the reachable evidence adds **Safe Driving Driver Engagement v1.1**, **Safe Driving Vehicle Assistance v1.1.0 (July 2026 document date against a January 2026 implementation)** and **Post-Crash v10**, plus **CP 520 WorldSID Model Qualification** in the same 2026 protocol set. The mid-cycle revision fact should be added.
7. **The census phrase "the largest change since 2009" was not verifiable** in any text read the study cut-off; treat it as press colour, not a fact of record.

Open questions: how many PAS 8800 attestations exist in total and whether any European OEM holds one; whether SGS-TÜV Saar's certificate database will list the Geely entry under a searchable standard reference; whether Euro NCAP will publish Assisted Driving gradings at volume under v11 (first-2026 results reported so far emphasise crash pillars); whether the 90-minute thermal-runaway and ISO 17840 requirements sit in the scored protocol or in guidance attached to it (PDF text unread); whether Euro NCAP's rating brand licence terms change with the four-pillar structure.

## Sources

**Primary / official**
- Euro NCAP, 2026 protocol changes announcement — four Stages of Safety, each out of 100 points, 2025-11-26.
- Euro NCAP, /protocols/ and /protocols/2026-protocols/ index incl. `euro-ncap-protocol-post-crash-v10.pdf`, published 2025-03-20, read 2026-12-26.
- Euro NCAP, Assisted Driving protocol v11 (filename on cdn.euroncap.com; 50 % Driving Collaboration / Driver Monitoring eligibility rule as recorded in census), read 2026-12-26.
- Euro NCAP, press release: Škoda Peaq 2026 crash-protection benchmark, 94 % Crash Protection, nine five-star SUVs, 2026-11-18; assessment page /assessments/skoda/peaq/1241/, 2026-11-18.
- SGS-TÜV Saar GmbH, "SGS-TÜV Saar awards Geely Auto the AI safety process certificate in accordance with ISO/PAS 8800:2024", 2025-06-22 (full page read 2026-12-26 via sgs-tuev-saar.com; sgs.com equivalent returned 403).
- SGS Group, Geely ISO/PAS 8800 announcement, 2025-08-05 (search-index text only; page 403).
- ISO, ISO/PAS 8800:2024 abstract via iTeh sample (iso.org blocked), read 2026-12-26.

**Secondary / engineering**
- AB Dynamics, "Euro NCAP 2026 protocols: What does it mean for ADAS testing and development?", 2025-06-11 (full article body read 2026-12-26; four-pillar summary, driver-monitoring behaviour list, HMI physical-control rationale, ISO 17840, 90-minute thermal requirement, CP 520 reference, January 2026 RC Special Groups module with 1,200+ scenarios).
- AVL, "Euro NCAP 2026: What's Changing and How to Stay Compliant", 2025-10-22.
- ETSC commentary on the new 2026 protocols (distraction, impairment, speeding; "not a substitute for legislation … blueprint for the next revision of the GSR"), 2026-01-12.
- Sustainable Management Group (SMG), ISO/PAS 8800 materials incl. "there is no certificate for it", last updated 2026-11-19.
- TÜV Rheinland / TÜV SÜD / UL PAS 8800 and SUMS service pages, 2025-2026 (market-activity corroboration).

**Census**
- the L12 rows SW-L12-054 (Euro NCAP 2026 protocols) and SW-L12-027 (ISO/PAS 8800:2024), both carried in `registers/corrections.json`, as_of 2026-12-26.
- Companion dossier context: UN R185 / UN GTR 26 adoption at the WP.29 June 2026 session, zero production approvals as of 2026-12-26 (D45).

## Machine-readable summary

```yaml
id: D48
record: SW-L12-054
artifact: Euro NCAP 2026 assessment protocols (Overall v10.0, Assisted Driving v11, Safe Driving v1.1 / v1.1.0, Post-Crash v10) + ISO/PAS 8800:2024
owner: Euro NCAP aisbl (consortium of European authorities and consumer bodies) / ISO TC 22/SC 32
buildable: conditional
evidence_grade: B
cert_refs_found: ["SGS-TUEV Saar GmbH - AI safety process certificate in accordance with ISO/PAS 8800:2024 to Geely Auto, announced 2025-06-22 (SGS group 2025-08-05); no certificate number public, checked 2026-12-26", "Euro NCAP - published star rating as the only public artefact: Skoda Peaq 5 stars, 94% Crash Protection, 2026-11-18; no certificates exist for NCAP ratings", "ISO/PAS 8800 - none: a PAS is not ISO-certifiable (SMG, 2026-11-19); no public register of PAS 8800 attestation holders found 2026-12-26"]
licence_model: Euro NCAP protocols free as PDFs, ratings brand commercially licensed to OEMs for marketing; ISO/PAS 8800 paid ISO document; both instruments voluntary
adoption_grade: in-production
lock_in: high
open_questions:
  - "Protocol PDFs unreadable at the study cut-off: clause text and the exact location of the 90-minute thermal and ISO 17840 requirements are unverified"
  - "Safe Driving Vehicle Assistance v1.1.0 dated July 2026 against a January 2026 implementation - mid-cycle revision invalidates unpinned programme baselines"
  - "The census claim that no OEM publicises PAS 8800 conformity is contradicted by the Geely/SGS-TUEV Saar attestation of 2025-06-22"
  - "How many ISO/PAS 8800 process attestations exist worldwide, and does any European OEM hold one?"
  - "Will the International Standard replacing PAS 8800 re-map clause numbering, breaking evidence files built against the PAS?"
  - "Census claim that PAS 8800 is 'cited as input practice for UN R185 safety cases' has no primary-text support"
  - "scc-ccn.ca catalogue entry (id 8187375) now 403 - the 2024-12-12 publication date can no longer be re-checked at source"
  - "Do the first 2026 Assisted Driving v11 gradings confirm the 50% gate is eliminating otherwise five-star cars?"
```
