# Dossier template

A dossier is a deep technical-and-commercial read of **one** artifact (an OS, a middleware,
a toolchain, an SDK, a vehicle OS, a chip's software stack, a platform). Where the register
gives one row, a dossier gives the answer to "could we actually build on this, and what
would it cost and bind us to".

File: `dossiers/D<nn>-<slug>.md`. One artifact per dossier; every dossier is self-contained and cites its own sources.

```markdown
# <Artifact name> — <owner org>

**Layer** L0n · **Census record** SW-L0n-nnn · **As of** 2026-12-26 · **Confidence** high/med/low

## 1. What it actually is
Kernel type / architecture / component boundaries. Not the marketing description — the
thing a developer would install.

## 2. Version and release reality
Current version and date, release cadence over the last 3 years, LTS or branch policy,
deprecations in flight, and how fast it moves versus the automotive cycle it is sold into.

## 3. Interfaces a developer touches
Named APIs, headers, IDLs, configuration formats, code generators. Include the concrete
call/service naming so an engineer recognises it. Note what is proprietary extension
versus standard-conformant surface.

## 4. Standards and conformance
Which specifications it claims to implement, which release, who tested or certified that
claim, and the certificate reference where it is public. Separate *conformant*,
*certified*, and *compatible* — they are routinely conflated.

## 5. Certification and safety posture
ASIL/SIL claims with assessor and date, what is in the safety case versus what is a
safety manual assumption, FMEDA availability, and the assumptions a customer inherits.

## 6. Hardware and OS reach
Supported architectures, BSPs, reference boards, hypervisor guests, and what must be
re-ported to move to a new SoC generation.

## 7. Licensing and commercial terms
Licence model, per-unit vs seat vs subscription, evaluation access, source availability,
redistribution rights, and whether pricing is published or NDA-gated.

## 8. Adoption evidence
Named programs and vehicles, with the sourcing quality of each claim. Distinguish design
win, announced, in production, and discontinued.

## 9. Lock-in mechanics
The specific things that would make leaving expensive: config formats, codegen, certified
artifacts, toolchain coupling, NDA-only BSPs, and the migration cost estimate if one
exists from a credible source.

## 10. Integration risk and known failure modes
What practitioners report going wrong, open bug classes, community health, contributor
concentration, and bus factor for the open-source case.

## 11. Alternatives and the actual trade
Two or three credible substitutes, and the honest axis on which this one wins or loses.

## 12. Open questions
What could not be determined from public material, and what it would take to find out.

## Sources
Enumerated, dated, primary first.
```

Rules: no invented version numbers, dates, ASIL claims or customer names; every load-bearing
statement carries a source; where a fact is only in trade press, say so; where the vendor
claims something unverifiable, write it as a claim. Prefer documentation, specification PDFs,
release notes and repositories over news coverage.
