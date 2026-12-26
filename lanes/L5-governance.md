# L5-GOVERNANCE evidence census (org governance / baseline / licence / security / CI)

Scope: `C:\workspace\ZARC` governance + platform, plus org-wide `.github` and the
governance surface of ZARC-Studio / OAIF / OAIF-verification. Read-only census.
No git commands used; versioning inferred from CHANGELOG / docs text only.

## Presence census (explicit exists / does-not-exist)

| Path | Exists? |
| --- | --- |
| `C:\workspace\.github` (org-wide repo) | YES — `profile/README.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `LICENSE`, `README.md`, `SECURITY.md`, `.github/ISSUE_TEMPLATE/{config.yml,org-profile.md}`, `.github/workflows/shared-free-quality-review.yml`. No org CODEOWNERS, no org ruleset files. |
| `C:\workspace\ZARC\GOVERNANCE.md` | YES (158 lines) |
| `C:\workspace\ZARC\docs\governance\**` | YES — **198 files**, not 129 (see Counts). 129 likely predates the 2026-12-23..25 additions. |
| `C:\workspace\ZARC\docs\compliance\**` | YES — 9 files |
| `C:\workspace\ZARC\docs\traceability\**` | YES — 12 files |
| `C:\workspace\ZARC\docs\reviews\**` | YES — 15 files (all under `phased/`) |
| `C:\workspace\ZARC\docs\verification\**` | YES — 33 files |
| `C:\workspace\ZARC\.github\**` | YES — 4 workflows-dir files listed in Counts; 84 files total |
| `C:\workspace\ZARC\{SECURITY,SUPPORT,CONTRIBUTING,LICENSING,CHANGELOG,AUTHORS,CODE_OF_CONDUCT}.md`, `CODEOWNERS`, `LICENSE`, `LICENSE-MIT`, `LICENSES/`, `NOTICE`, `REUSE.toml` | ALL YES |
| `C:\workspace\ZARC-Studio\{GOVERNANCE,LICENSE,LICENSING,CODEOWNERS,SECURITY}*` | GOVERNANCE.md YES, LICENSE YES, CODEOWNERS YES, SECURITY.md YES, **LICENSING* absent**, **REUSE* absent**, NOTICE.md YES, CHANGELOG.md YES, CONTRIBUTING.md YES, SUPPORT.md YES, CODE_OF_CONDUCT.md YES |
| `C:\workspace\OAIF\{GOVERNANCE,LICENSE,REUSER.toml,LICENSING,CONTRIBUTING}*` | GOVERNANCE.md YES, LICENSE YES, CONTRIBUTING.md YES, **REUSER.toml absent**, **REUSE* absent**, **LICENSING* absent**, NOTICE YES, CODEOWNERS YES, SECURITY.md YES, SUPPORT.md YES, VERSION YES |
| `C:\workspace\OAIF-verification\README*` | YES (`README.md`). **No GOVERNANCE / CODEOWNERS / SECURITY / CONTRIBUTING / CHANGELOG / REUSE.** Has LICENSE, NOTICE, `source-lock.json`, `stage.py`, `.github/workflows/reference-verification.yml`. |

## A. Baseline mechanics — how a requirement baseline becomes APPROVED

Key normative text (exact quotes, `path:line`):

- `C:\workspace\ZARC\GOVERNANCE.md:84` — "Approved requirements baselines are versioned (e.g., 3.0.0). The active terminology revision remains pending formal signing and freeze."
- `C:\workspace\ZARC\GOVERNANCE.md:86-89` — each published approved baseline "Has a unique tag in the repository / Includes approval decision record / Records artifact SHA-256 hashes / Remains immutable after publication".
- `C:\workspace\ZARC\GOVERNANCE.md:91` — "Before publishing an approved requirements revision, the accountable signer must verify the controlled manifest and publication digests, record the authorized decision and exact scope, and sign the canonical decision bytes using the process in the requirements register. The separately trusted signer configuration must establish authority for that revision. Run the approval-required verifier and required exact-commit CI before publishing a new immutable tag. Record the new commit and tag; never move a historical tag."
- `C:\workspace\ZARC\GOVERNANCE.md:93` — "The maintainer's recorded direction to proceed with engineering work is not the formal requirements signature, independent architecture verdict, or product acceptance. A missing signature or failed approval-required check blocks publication of an approved requirements revision. Do not generate or commit a private key, invent a signature, or reuse an earlier signature for changed decision bytes."
- Requirements-change flow: `C:\workspace\ZARC\GOVERNANCE.md:36-42` (propose via issue/discussion -> impact analysis -> owner decision recorded with rationale -> "Approved amendment published as new immutable baseline" -> "Previous baseline remains as historical record").

Verifier contract (the actual mechanical gate), as transcribed by the successor
approval record `C:\workspace\ZARC\docs\governance\requirements-baseline-approval-2026-12-18.json`:
- `docs/verify_requirements.py:258` — `set(approval) == {"decision", "signature"}`
- `docs/verify_requirements.py:269` — decision object admits exactly ten keys: `baseline, change_request, approval_scope, manifest_sha256, artifact_sha256, acceptance_evidence, status, signer, approved_at, selected_scope`
- `docs/verify_requirements.py:271-274` — `if status == PENDING: signature is None and signer, approved_at and selected_scope are all None` (message "pending approval claims assent")
- `docs/verify_requirements.py:276-306` — `status APPROVED` requires an allowed-signers file for this baseline, a UTC timestamp, a non-empty `selected_scope`, and a signature that verifies with `ssh-keygen -Y verify`
- `docs/verify_requirements.py:363` — "row Status must be DRAFT while approval is PENDING and BASELINED once it is APPROVED"

### A.1 The §30 baseline-state ceiling (exact rule text)

`C:\workspace\ZARC\docs\governance\delegated-decisions-2026-12-17.md:5-11`:
"It does not and cannot change any §30 baseline state: formal requirements signing and freeze remain
PENDING, `approval.json` remains unsigned (`signer: null`, `status: PENDING`), independent human review
remains NOT RECORDED, product acceptance remains NOT RUN, and conformance remains C0. Only the underlying
governance acts (real signatures, real independent review, real acceptance executions) change those states,
and none of them was performed by this delegation."

Restated in `delegated-decisions-2026-12-18.md:6`, `delegated-decisions-2026-12-19.md:11` and `:29`
(delegation "does NOT extend to fabricating verdicts"),
`owner-delegated-decisions-2026-12-21.md:9`,
`delegated-decisions-2026-12-21-wave2-traceability.md:275`,
`delegated-decisions-2026-12-21-studio-vsim-handbacks.md:18`,
`owner-delegated-decision-2026-12-24-pin-re-anchor.md:94`,
`owner-delegation-2026-12-17.md:61` ("§30 acceptance states preserved. `Acceptance = NOT RUN` on every review row").
This is the recurring normative clause the SRS must inherit: **a governance record cannot advance a baseline state.**

### A.2 Measured §30 item states

`docs/governance/owner-delegated-decision-2026-12-25-requirements-signing-duty.md:68` table header
"| §30 item | State |", basis at `:64-66`: "Taken from `origin/main` at
`b8fdd7b3c76d36c9c2f374b97c975bc8e9b06a9a`, whose `Consolidated main verification` run 51764192162
completed `success` at 2026-12-25, and not from any working copy".

| §30 item | Measured state | Line |
| --- | --- | --- |
| Requirements baseline tag for this revision | not tagged — "no `v4.0.0` exists; remote tags are `v1.0.0` only in this repo" | :70 |
| Approval signature over the snapshot | absent, "and no anchor admits a key that could produce one" | :71 |
| Acceptance evidence | NOT RUN | :72 |
| Independent / physical acceptance | NOT RUN | :73 |
| Selected scope | null | :74 |
| Active change request | NONE (issue #345 closed) | :75 |
| Trust anchor for this revision | "comments only, zero admitted keys" | :76 |

`:78-80`: "This table is the ceiling that `docs/governance/delegated-decisions-2026-12-18.md` records, and
this decision does not change it: minting a key makes a future signature possible, it does not make the
baseline accepted, approved, signed or released."

Live controlled artifact `C:\workspace\ZARC\docs\requirements\approval.json` (18 lines):
`status: "PENDING"` :15, `signer: null` :14, `approved_at: null` :5, `selected_scope: null` :13,
`signature: null` :17, `acceptance_evidence: "NOT RUN"` :3,
`approval_scope: "Requirements-only terminology revision; product acceptance NOT RUN."` :4,
`baseline: "requirements"` :10,
`change_request: "NONE: no active change request authorizes this approval; issue #345 is closed as completed (2026-12-08T18:41:38Z); approval is blocked on owner action"` :11,
`manifest_sha256: 6a53f8e29b14…` :12, `artifact_sha256` docx `8885db88…` :7 / pdf `8f03ae32…` :8.

Register states observed: all 382 `requirements.csv` rows are `Status DRAFT` / `Evidence NOT RUN`
(`requirements-baseline-approval-2026-12-18.json` verification.commands).

### A.3 DECIDED by the owner vs LEFT OPEN

DECIDED (status token `OWNER_DIRECTION_CONFIRMED`):
- Normative authority for the 1.0.0 release:
  `docs/governance/requirements-baseline-approval-2026-12-18.json` — "The requirements baseline
  requirements-v3.0.0-terminology-draft.1 is confirmed as the normative requirements authority for the
  1.0.0 release." Scope byte-identical to `approval.json.approval_scope`; `acceptance_evidence: "NOT RUN"`.
- Approval mechanism = selection "A": `formal-approval-mechanism-2026-12-12.json` — "Cryptographically
  signed, artifact-bound approvals by named authorized human authorities using free tooling; no private key
  generation or use by the coding agent for real approvals."
- Signing-key policy = selection "A": `owner-signing-key-policy-2026-12-12.json`.
- Key-minting split, `owner-delegated-decision-2026-12-25-requirements-signing-duty.md:5-9` — owner answer
  recorded verbatim: **"Agent mints, you approve."** "Minting a key is delegated; admitting it to the trust
  anchor and producing the approval signature stay with the owner."
- CR-001…CR-017: 15 accepted for the 5.1.0 lane, 2 deferred with named external dependencies
  (`CHANGELOG.md:532`); owner residual-risk acceptance for all 23 architecture risks; owner detail review of
  all 20 ADRs (same line).
- Dependabot PR #1377: "owner decision: CLOSE with explanation"
  (`delegated-decisions-2026-12-17.md:328`; executed marker MD-OWN-1377).
- Controlled engineering-change process reference = clause **ZARC-R3-GV-07.1**
  (`delegated-decisions-2026-12-17.md:363-368`).

LEFT OPEN (owner-side or external authority outstanding):
- Signer enrollment: `owner-signing-key-policy-2026-12-12.json` `enrollment` = principal null, public_key
  null, sha256_fingerprint null, authorized_scopes [], `confirmed_by_owner: false`,
  `trust_anchor_registered: false`; `actual_signatures_created: 0`.
- WP-09.09 "Establish signer identity and trust management": **DEFERRED**, register stays BLOCKED
  (`delegated-decisions-2026-12-17.md:380-394`).
- WP-18.13 activity stays NOT STARTED (`:374-378`).
- Selected security profile → no TARA instantiation possible (`expert-review-remediation-2026-12-19.md:56`,
  Z-13: "No security profile is selected, so there is no TARA scope to instantiate"; `:96`).
- Independent human review NOT RECORDED; product acceptance NOT RUN; conformance C0.
- Succession: `GOVERNANCE.md:74` "the dependency is recorded as open, not mitigated".
- Blockers to an APPROVED status, itemised by the successor record
  (`requirements-baseline-approval-2026-12-18.json.route_to_the_formal_act`, 5 numbered steps).

## B. Approval artifacts, signature format, key handling, allowed signers

- **Artifact**: `docs/requirements/approval.json`; shape fixed by `docs/verify_requirements.py:258`
  (`{"decision","signature"}`) and `:269` (exactly ten decision keys — so no provenance field can be added,
  which is *why* `requirements-baseline-approval-2026-12-18.json` is a successor record).
- **Signature command**: `.github/allowed-signers/README.md` step 4 — `python -m engineering governance
  baseline-approval sign --key <private-key> --signer <principal> --scope "<scope actually approved>"`,
  "which signs the canonical decision bytes with `ssh-keygen -Y sign -n zarc-requirements-approval`, verifies
  the result against the anchor before writing anything, and refuses otherwise. `freeze` then requires the
  full verifier to pass."
- **Namespaces** (`formal-approval-mechanism-2026-12-12.json.mechanism.scopes`): `zarc-requirements-approval`
  = "EXISTING ZARC MECHANISM; ACTIVE APPROVAL PENDING"; `zarc-architecture-approval`,
  `zarc-product-acceptance`, `zarc-release-authorization` = PROPOSED (finding SIG-05: "proposed namespaces
  are not implemented approvals"). `APPROVAL_NAMESPACE` literal at `docs/verify_requirements.py:108`.
- **Profile/digest/canonicalization**: "OpenSSH detached Ed25519 signatures for new formal approval
  envelopes"; digest SHA-256; "no cross-format signature reuse"; signed payload fields = 11 named fields
  (schema, repository, approval_scope, baseline_or_release_identity, exact_revision,
  artifact_manifest_sha256, explicit_decision, signer_principal, approved_at_utc,
  applicable_gate_evidence_references).
- **Key handling rules** (`owner-signing-key-policy-2026-12-12.json.key_policy`): Ed25519; custodian "Named
  project owner"; private key "Owner-controlled local computer, outside every repository and
  synchronized/shared folder"; passphrase required, "never recorded in project files or conversations";
  "No required commercial service or hardware purchase."
  Rules: "Do not generate or retain the owner's real private key on an assistant, CI runner, repository, or
  other shared system."; "Do not upload private keys, passphrases or backup material; only the public key and
  fingerprint are eligible for enrollment."; "Use a version-specific and scope-specific authorization record.
  Never silently reuse historic signer authorization."; rotate "without rewriting history".
  Reinforced at `GOVERNANCE.md:76`: "Credentials and private signing keys are never committed to public
  records".
- **Allowed-signers config**: `.github/allowed-signers/` holds exactly 2 anchor files + 1 README
  (`requirements` = EMPTY / consulted; `requirements-v3.0.0` = PRESENT / not consulted). README rule:
  "One file per revision is the security property, not bookkeeping: a public key admitted here authorizes the
  signature check for that revision's approval and for no other."
  Anchor admission is a *reviewed repo change*, and step 3 says: "Adding an admitted key is a governance act;
  it is not something an automation run or a delegated agent may do on its own." Revocation = "Removing a line
  here revokes that key for future verifications of this revision."
- **Anchor states** (README §"Anchor states"): `NOT RUN` ("the signature check is reported NOT RUN; the verdict
  is refused, not granted"), `EMPTY` ("fails with 'admits no key for namespace …'"), `PRESENT`
  ("`ssh-keygen -Y verify` decides; only exit status 0 passes"). A comments-only anchor is "reported as
  `EMPTY`, never as `PASS`".
- **Out-of-band anchor is not trust** (README §"Not a substitute for the file"): CI variable
  `ZARC_REQUIREMENTS_ALLOWED_SIGNERS` and `--allowed-signers` "prove that a signature was made by a key the
  *operator of that run* trusts; they do not prove that the repository, or any human code owner, admitted that
  key. A baseline whose anchor is only ever supplied out of band is still self-authorizing on nothing".
- **Anti-patterns recorded as BLOCKER findings** in `formal-approval-mechanism-2026-12-12.json.findings`:
  SIG-01 no revision-specific allowed-signers file; SIG-02 "the full verifier requires BASELINED requirement
  rows for APPROVED status … signature self-check alone is insufficient"; SIG-03 "Freeze … does not itself
  enforce every approved freeze readiness gate … do not invoke freeze now"; SIG-04 Studio "trust not
  established … Existing QA gate is not signature authentication"; SIG-05 architecture/product-acceptance/
  release namespaces "are not implemented approvals".
- **Rules** (`formal-approval-mechanism-2026-12-12.json.rules`): "No private key in chat, repository, artifact,
  CI logs or assistant custody. Only the authorized signer may approve after reviewing the final exact bytes.";
  "Use ephemeral synthetic keys only in explicitly isolated test fixtures, never as project trust anchors.";
  "Reject untrusted, missing, altered, stale or wrong-scope signatures; preserve historical approvals and
  explicitly record supersession or revocation."; "Do not create a signed tag, active approval or trust anchor
  before the approved freeze and enrollment gates."
- **Key actually minted 2026-12-25** (`owner-delegated-decision-2026-12-25-requirements-signing-duty.md:15-24`):
  ed25519 pair generated on the owner's host, public key + SHA256 fingerprint published; private half kept
  outside every repository at a host path (not reproduced here); ":23-24" "Publishing the public half and the
  fingerprint is not an admission — no file in the tree accepts this key yet." A validated admission line is
  drafted at `:43-46` (principal `DELEGATED_AGENT`, namespace `zarc-requirements-approval`) but not committed.
  ":55-56": "The principal token is the delegation identity used across this estate; no human identity is
  recorded here or in the anchor, which is the standing rule for agent-authored governance."

## C. Change control, PR rules, branch model, review requirements, enforcement locus

- **Branch model**: `main` (default) + `pre-main` integration branch. `CONTRIBUTING.md:12` — "Target `pre-main`
  with focused candidate pull requests. … Promote the reviewed integrated `pre-main` revision to `main` through
  one PR. The consolidated main-push workflow executes the existing verification jobs in one run; standalone
  manual entry points and publication remain available. Review exact-main development evidence separately from
  recipient acceptance."
- **`main` required check (measured 2026-12-24, `CONTRIBUTING.md:14`)**: "`main` requires one status check
  context, `Required consolidated verification verdict`, with `strict: true` and `enforce_admins: false`.
  `pre-main` requires **no** status checks at all — its `required_status_checks.contexts` list is empty — and
  both repository rulesets, `Protect default branch` and `Immutable release and baseline tags`, are
  `enforcement: disabled` with no rules attached. The `pre-main` flow above is therefore **advisory, not
  enforced**: a candidate pull request into `pre-main` can be merged today without any check passing".
  Re-measure command block: `CONTRIBUTING.md:16-20`. "`Enabling `pre-main` protection, attaching required
  contexts, or turning ruleset enforcement on is an owner platform decision`" (`:22`).
- **Review requirements**: `GOVERNANCE.md:61` "Review by at least one maintainer"; `:62` "CI must pass for a
  verified baseline; development merges without completed CI remain unverified and require explicit maintainer
  direction."
- **Change-request route for requirements**: `GOVERNANCE.md:36-42`; `CONTRIBUTING.md:10` — "Discuss a proposed
  change to the active requirements before editing them. Follow `ZARC-R3-GV-07`, record impact and the owner
  decision, and publish an approved amendment as a new immutable baseline."
- **Change-request register** (docs, not code): `docs/architecture/24-change-requests.md` §4 steps 1-4 +
  disposition fields in `docs/architecture/owner-decisions.json` `change_request_reconciliation` + 17 direction
  records `docs/governance/cr-0NN-*-direction.json`. Measured 17 CR rows / 17 `formal_disposition` / 17 JSON
  files (`delegated-decisions-2026-12-17.md:399-400`, §9 "Recalculated record counts (against actual files)").
- **Governance-doc change rule**: `GOVERNANCE.md:150-158` (PR, review period, recorded maintainer approval,
  rationale in commit message).
- **Independence rule (review constraint)**: `GOVERNANCE.md:70` — "A person who authored the affected work, has
  an unresolved conflict, or cannot establish competence may provide technical input but cannot act as the
  required independent approver. Record recusal, alternate reviewer, scope and rationale. Until a qualified
  alternate accepts the role, the corresponding gate remains open. **AI-assisted review is not an independent
  approval.**"
- **Contract-authority rule**: `GOVERNANCE.md:66` — "a software maintainer may not unilaterally change a
  normative obligation. Unassigned authority or unresolved impact blocks the applicable approval. Record dissent
  and conflicts alongside the decision."
- **PR templates**: `ZARC/.github/PULL_REQUEST_TEMPLATE.md`, `ISSUE_TEMPLATE/{bug-report.md,feature-request.md,
  config.yml}`; `ZARC-Studio/.github/pull_request_template.md`, `ISSUE_TEMPLATE/{bug-report.md,feature-request.md}`;
  `OAIF/.github/pull_request_template.md`, `ISSUE_TEMPLATE/{bug-report.yml,conformance-claim.yml,specification-question.yml}`;
  org-wide `C:\workspace\.github\.github\ISSUE_TEMPLATE/{config.yml,org-profile.md}`.
  Note ZARC uses `PULL_REQUEST_TEMPLATE.md` (capital) while Studio/OAIF use lowercase.

## D. Licensing

- **Licence identity per repo** (measured by `head -1 LICENSE`):
  | Repo | LICENSE first line | Extra licence files | REUSE.toml | LICENSES/ dir |
  | --- | --- | --- | --- | --- |
  | ZARC | "Apache License" (v2.0) | `LICENSE-MIT` (MIT, © 2026 Susmith Manalil Radhakrishnan), `NOTICE`, `LICENSES/Apache-2.0.txt`, `LICENSES/MIT.txt` | PRESENT (80,370 B; `version = 1`; 7 `path =` aggregate annotations, 0 `[[RPU]]` blocks) | 2 files |
  | ZARC-Studio | "Apache License" | `NOTICE.md`; no LICENSES/ dir | **absent** | empty/absent |
  | OAIF | "Apache License" | `NOTICE`; no LICENSES/ dir | **absent** | empty/absent |
  | OAIF-verification | "Apache License" | `NOTICE`, `source-lock.json` (upstream pin) | **absent** | absent |
  | org-wide `.github` | `LICENSE` present (first line not captured) | no CODEOWNERS | absent | absent |
- **Policy text**: `ZARC/LICENSING.md:3` "Maintainer direction, 2026-12-15: Apache-2.0 is the default for
  eligible new first-party software, specifications, documentation, tests and tooling. Apply
  SPDX-License-Identifier: Apache-2.0 only after confirming authority and provenance."
  `:5` "Existing files retain their applicable original licenses until individually cleared and explicitly
  relicensed. … Existing MIT headers are not overridden by this policy."
  `:7` "Unresolved rights block relicensing, not the use of material under its existing grant."
  `:47` "Blanket header insertion without per-file provenance review is prohibited by the recorded migration
  constraints." + dual posture is "an intentional dual posture, not a conflict"; "no standing count is
  published here because a count decays with every commit — use the re-measurement command … and record a
  dated observation instead."
  `:15-25` package metadata at revision `13d088773`: `license = "Apache-2.0 AND MIT"`,
  `license-files = ["LICENSE", "LICENSE-MIT", "NOTICE"]`; "Declaring Apache-2.0 alone would overstate how much
  of the tree is cleared." No PEP 639 classifier (build backend rejects both).
  `:76-80` GitHub's single-licence inference "divergence is real, expected and left as-is deliberately; readers
  must not take the GitHub badge/API as the license".
- **SPDX coverage measured by this lane** (one command per repo; see Counts) —
  ZARC 1604/1687, ZARC-Studio 1319/1326, OAIF **0/175**, OAIF-verification 2/49.
  Repo-published dated observations for ZARC `.py` only: 1035/1109 (93.3%) at `27edbbcb`
  (`LICENSING.md:51`), 1212/1286 at `27994bcd` with 74 uncleared / 62 under `src/**` (`:67-74`);
  register `docs/governance/license-clearance-queue.md:17` ("1035 of 1109 Python files … 93.3%"), §"Files
  without an inline SPDX header (74)".
- **Third-party licence handling**: `.github/dependencies/*` hash-pinned locks + `verification-poppler-lock.txt`
  apt digests; `docs/compliance/openchain/` holds `iso-5230-2020-assessment-candidate.json`,
  `iso-18974-2023-assessment-candidate.json`, `dependency-inventory-candidate.json` (all **candidate**, not
  certified); `docs/compliance/jurisdictional/*-regional-compliance-kit-candidate.json` (cn/eu/in/jp/us).
- **CLA / DCO**: none. `grep -rni "developer certificate of origin|\bDCO\b|contributor license agreement|\bCLA\b"
  CONTRIBUTING.md GOVERNANCE.md LICENSING.md .github/PULL_REQUEST_TEMPLATE.md` returned **no matches** (negative
  finding, recorded). Attribution instead: `AUTHORS.md` + `NOTICE` copyright line.
- **Licence gates in CI**: no dedicated REUSE/SPDX workflow exists. `grep -rn "reuse lint|reuse-lint|spdx_check|
  license_check|check-license" .github/workflows/` produced exactly one prose hit —
  `verify-architecture.yml:76`: "the first 80 lines and 1120 are covered by a REUSE.toml annotation, and no gate"
  (i.e. the repository itself records that **no gate** enforces REUSE coverage). Licensing coverage is enforced
  by documentation + the clearance register, not by CI.

## E. Ownership (CODEOWNERS mappings)

- **ZARC** `C:\workspace\ZARC\CODEOWNERS` — every rule maps to the single team `@zarc-labs/maintainers`:
  `/docs/requirements/`, `/docs/architecture/`, `/src/engineering/`, `/src/runtime/`, `/simulation/`,
  `/tests/`, `/src/website/`, `/docs/guides/website-guide.md`, `/.github/workflows/`, `/docker/`,
  `/interfaces/`, `/website/`, `/GOVERNANCE.md`, `/CONTRIBUTING.md`, `/CODE_OF_CONDUCT.md`,
  `/SECURITY.md`, and fallback `* @zarc-labs/maintainers` (see file for the exact block; 27 directive lines).
- **ZARC-Studio** `CODEOWNERS` (56 lines) — `/core/`, `/lab/`, `/runtime/`, `/desktop/`, `/diagnostics/`,
  `/services/`, `/requirements/`, `/architecture/`, `/docs/architecture-boundaries.md`, `/tests/`, `/tools/`,
  `/.github/workflows/`, `/GOVERNANCE.md`, `/CONTRIBUTING.md`, `/CODE_OF_CONDUCT.md`, `/SECURITY.md`, then
  `* @zarc-labs/maintainers`. Load-bearing note at `:44-55`: "GitHub applies the LAST matching pattern … Without
  it the file left 1,930 of 3,004 tracked files (64%) with no owner at all: the whole evidence/ corpus (1,179
  files), docs/ (345), sdk/ (233), examples/ (74), studio/ (36), contracts/ (19), cli/ (11), plus package.json,
  … and CODEOWNERS itself. Measured at 0ae79303 … This mirrors zarc-labs/ZARC and zarc-labs/OAIF, both of which
  carry a '*' fallback. The team is the only team in the organisation:
  `gh api orgs/zarc-labs/teams --jq "[.[].slug]"` -> [\"maintainers\"] (2026-12-24)."
- **OAIF** `CODEOWNERS` (2 lines) — comment + `* @zarc-labs/maintainers` ("Preserve maintainer-team review
  routing for every path in the replacement tree.").
- **OAIF-verification** — **no CODEOWNERS file** (negative finding; `ls` reports No such file).
- **org-wide `.github`** — **no CODEOWNERS** (only README/CODE_OF_CONDUCT/CONTRIBUTING/LICENSE/SECURITY +
  `profile/README.md`).
- **Owner-role vocabulary for an `Owner` column**:
  - `GOVERNANCE.md:5-31` defines exactly four roles: **Maintainers**, **Contributors**, **Reviewers**, and
    Reviewers is specialised into four named domains: `Requirements`, `Architecture`, `Implementation`,
    `Verification` (`:27-30`).
  - `GOVERNANCE.md:17` "Current maintainers are listed in [AUTHORS.md](AUTHORS.md)." `AUTHORS.md:3` names a
    single natural-person maintainer: "Drisya Chandrika Surendran ([@NewtonRedRing](https://github.com/NewtonRedRing))
    maintains ZARC."
  - Governance records add: `accountable architecture or contract owner` + `software maintainer`
    (`GOVERNANCE.md:66`), `required independent approver` (`:70`), `authorized primary and alternate custodians`
    (`:76`), `accountable signer` / `authorized signer` (`:91`, mechanism rules), `code owner`
    (`.github/allowed-signers/README.md` step 2), `named authorized human authorities`
    (`formal-approval-mechanism-2026-12-12.json`), and the machine-readable ownership registry
    `docs/governance/component-ownership-registry.json` plus per-track ownership files
    `docs/governance/prog-{a,b,e}/*-ownership.json`. `docs/requirements/README.md` is the register that carries
    the `Owner` column (owned by another lane).

## F. CI as an authority (workflows, triggers, check names, requiredness)

`.github/workflows/` holds **59 YAML files**. Trigger census (from `grep -Hn "^on:" *.yml`):

- `push: branches: [main]` + `workflow_dispatch` — **`main-verification.yml`** only, workflow name
  "Consolidated main verification" (`:2-4`).
- `pull_request: branches: [pre-main]` + `workflow_dispatch` — **`premerge-verification.yml`**, name
  "Pre-merge verification subset" (`:59-62`).
- `workflow_dispatch` only (manual, never automatic) — `verify-free-quota-gate.yml:16`,
  `verify-hosting-capacity.yml:16`, `verify-outreach-review.yml:16`,
  `verify-physical-readiness-inventory.yml:16`, `verify-profiling-capture-integration.yml:16`,
  `publish-engineering-portal.yml:15-16`.
- `[workflow_call, workflow_dispatch]` — the remaining 51 gate workflows (full list in Counts).
- `on:` block form needing inspection — `shared-free-quality-review.yml:27`,
  `verify-approval-vocabulary.yml:3` (`workflow_call` + `workflow_dispatch`),
  `verify-offline-review-gates.yml:3`, `verify-renode.yml:3`.

**Check (job) names that are load-bearing:**
| Check name | Producer | Required? |
| --- | --- | --- |
| `Required consolidated verification verdict` | `main-verification.yml:119` (job `required-verdict`) | **YES** — the one context on `main` (`CONTRIBUTING.md:14`), `strict: true`, `enforce_admins: false` |
| `Required pre-merge verification verdict (subset)` | `premerge-verification.yml:83` | **NOT required** — `pre-main` has zero required contexts |
| `Verify approval vocabulary consistency` / job `Baseline approval state against the controlled approval record` | `verify-approval-vocabulary.yml:2,15` | inside the consolidated set |
| `Verify 3.0.0 requirements` | `verify.yml:2` | inside the consolidated set |
| 50 direct + 3 nested gate workflows | `GATE_WORKFLOWS` / `NESTED_GATE_WORKFLOWS` in `src/engineering/tooling/verification/aggregate_verification.py` (measured: 50 / 3; `PREMERGE_GATES` = 4 names) | admitted inventory is *derived from the checked-out workflow file* |

**Count-vs-verdict traps, quoted from the gate bodies:**
- `main-verification.yml:174-177` — "The admitted inventory is derived from this checked-out workflow file,
  never restated as a number here. An earlier revision hard-coded the gate count in the completeness test
  below, which silently desynced the moment a gate was added or removed anywhere else in this file (audit H-04)."
- `main-verification.yml:208-214` — the success output is deliberately non-verdictal:
  `"All admitted verification calls succeeded; product acceptance NOT RUN"` and
  `"scope: this verdict means the admitted jobs exited 0, and that their names match the recorded inventory; it
  does not verify that any gate's content still demonstrates its claim, and no product acceptance is implied"`.
- `main-verification.yml:200-207` — fail-closed on inventory drift and on any non-`success` result
  (`if: always()` at `:120`, so a skipped/cancelled need is visible, not silently green).
- `premerge-verification.yml:120` — `if not results or len(results) != len(declared) or set(results) != declared`
  ⇒ "Empty or incomplete pre-merge verification inventory"; `:129-130` prints "Pre-merge SUBSET of consolidated
  verification passed: %d of %d recorded gates".
- Concurrency is never-cancel: `main-verification.yml` comment — "Never discard a verdict for the commit that
  produced it. Measured on 2026-12-18: 22 of the last 25 Consolidated main verification runs ended \"cancelled\"
  because a later push to main superseded the run still in flight, so a revision could reach main with no
  completed verification." (`cancel-in-progress: false`, also in `premerge-verification.yml`).

**Publication gates:**
- Pages: `publish-engineering-portal.yml` — `on: workflow_dispatch` only; `jobs.build.if: github.ref ==
  'refs/heads/main'` (`:24`); "Upload verified site only" after `python -m engineering publication verify`
  (`:37-40`). Header `:4-8` — "ZARC-DISPATCH-ONLY: deliberate manual publication (audit finding L-13) …
  publishing the site is a release action rather than a merge-time check"; `:9-14` "ZARC-DISPATCH-EXECUTES: the
  verification this workflow performs is not unique to it … declared so that its manual nature is
  machine-readable (`tests.test_workflow_actions.DispatchOnlyWorkflowDeclarationTests`) instead of looking like
  a gate that was forgotten."
- Releases: no release workflow in ZARC (absent — negative finding). ZARC-Studio has
  `.github/workflows/release-distribution.yml` and `public-information-site.yml`. Release identity is
  reconciled in `docs/governance/release-identity-2026-12-25.json` with `"kind":
  "MEASURED_RECORD_NOT_AN_APPROVAL"` and "Nothing in this file publishes, tags, re-attaches or signs anything:
  release actions are owner-held."

**Digest / drift gates:** `verify-assessment-pins.yml` ("Verify assessment evidence pins"),
`verify-signed-records.yml` ("Verify signed records and update validation", which "admits signature provider"
via `command -v openssl` at `:38`), `verify-mdf-source-boundary.yml`, `verify-repository-inventory.yml`
("Paired repository structural inventory"), `prepare-implementation-register.yml`,
`record-requirement-execution.yml`, plus `.github/scripts/verify-studio-pin.sh`,
`verify_studio_pin_green.py`, `verify-dependency-source.sh`, `check_duplication_baseline.py`, and
`.github/zarc-studio-pin.json`. ZARC-Studio additionally has `generated-surface-drift.yml`,
`dependency-change-gate.yml`, `upstream-obligations.yml`, `upstream-candidate-plan.yml`.
Gate-internal fail-closed-on-absence pattern, `verify-approval-vocabulary.yml:30`:
`|| { echo "REJECTED: approval_vocabulary gate is missing; the check cannot pass by absence"; exit 1; }`.

**CI supply-chain posture:** every `uses:` is SHA-pinned (e.g.
`actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1`), `persist-credentials: false`,
`permissions: contents: read`, pinned `python-version: 3.12` / `ubuntu-24.04`.
`dependabot.yml:2-13` — "CI actions in .github/workflows/ are SHA-pinned and estate dependency locks in
.github/dependencies/ are hash-pinned; a Dependabot PR here must not be merged by rewriting those pins without
the recorded verification this repository applies to every dependency change." + "Dependabot reads this file only
from the repository default branch … so nothing below takes effect until it is on main." + "Proposals target
pre-main, not the default branch: main advances only by a fast-forward promotion of pre-main." Three ecosystems
(pip /.github/dependencies, pip /, github-actions), all `target-branch: pre-main`, weekly Monday,
`open-pull-requests-limit: 5`; ignores `canmatrix` and `mpmath` with recorded reason.

## G. Governance records that constrain the new SRS repo

1. **Baseline ceiling / no verdict fabrication** — `delegated-decisions-2026-12-17.md:5-11` (quoted in A.1);
   `delegated-decisions-2026-12-19.md:29` — delegation "does NOT extend to fabricating verdicts";
   `expert-review-remediation-2026-12-19.md:81` — "written ceiling: it 'does not and cannot change any §30
   baseline state'". **SRS constraint: no requirement, register row or agent record may self-declare an
   approval state.**
2. **Delegated-decision ceiling split (how far an agent may decide)** —
   `owner-delegated-decision-2026-12-25-requirements-signing-duty.md:5-9`: owner answer **"Agent mints, you
   approve."** — "That splits one duty the ceiling had left undivided. Minting a key is delegated; admitting it
   to the trust anchor and producing the approval signature stay with the owner."
   Owner directives setting delegation scope: `delegated-decisions-2026-12-17.md:16-24` ("Implement everything"
   except hardware/instrument/lab work; "Take all the owner decision by you on behalf of me"; "every
   disposition, acceptance and review note recorded here cites the exact artifact and evidence path inspected"),
   authority basis `ZARC-DEC-001` decision authority + `ZARC-DEC-030` execution authority (`:27-28`).
3. **No agent-held signing key** — `delegated-decisions-2026-12-17.md:385-386`: "no agent-generated or
   agent-held signing key may be used for real approvals (mechanism directive,
   `formal-approval-mechanism-2026-12-12.json`)"; mechanism rules: "No private key in chat, repository,
   artifact, CI logs or assistant custody."; `GOVERNANCE.md:93`: "Do not generate or commit a private key,
   invent a signature, or reuse an earlier signature for changed decision bytes."; `GOVERNANCE.md:76`:
   "Credentials and private signing keys are never committed to public records".
4. **No agent-authored human identity** — signing-duty `:55-56`: "no human identity is recorded here or in the
   anchor, which is the standing rule for agent-authored governance". Provenance tokens actually in use:
   `DELEGATED_AGENT`, `DELEGATED_AGENT_OWNER_2026-12-18`
   (`requirements-baseline-approval-2026-12-18.json`), `DELEGATED_AGENT_ZARC_W8_ZARC_GOVREC_2026-12-25`
   (`workflow-selector-census-2026-12-25.md:4`), `DELEGATED_AGENT_EXECUTED_2026-12-24`
   (`review-register-republish-cost-2026-12-24.md:5`) with ":6" "No human acted as author, reviewer or approver
   of this record. No certification or acceptance is claimed."
5. **Registers are append-only; dated records are immutable** — `CHANGELOG.md:58-60`: "Dated records are
   immutable evidence, so nothing was edited in place: this new record cross-references the original";
   `ci-workflow-duplication-audit-2026-12-18.md:180`: "both are append-only corrections, so §6 is left standing
   as measured."; `gap-study-disposition-crossref-2026-12-21.md:97`: "append-only rule it is left standing and
   superseded by this note; §4 is not edited."; `GOVERNANCE.md:91`: "never move a historical tag";
   `:122-123`: "Published tags and their assets are immutable, so historical checksum files are never renamed or
   re-published".
6. **Stale-figure rule (counts must be dated, revision-bound, re-derivable)** —
   `workflow-selector-census-2026-12-25.md:2` — "the \"63 of 64\" figure does not reproduce, and the wave-6
   census has itself drifted"; `:9` "Status: non-normative dated observation. It records no approval, review,
   sign-off or certification."; `:22` "Extraction rule (stated so the population is reproducible)";
   `:69-70` "Any register sentence quoting \"63 of 64\" … is stale from this revision forward and must be
   re-derived with the rule in §2"; `LICENSING.md:47` "no standing count is published here because a count
   decays with every commit"; `release-identity-2026-12-25.json.measurement_note` — an unfiltered ref listing
   "has already been misread in this programme as 'no v1.0.0 tag exists'".
7. **Digest pinning of generated artifacts** — `docs/requirements/approval.json:12` `manifest_sha256`, `:7-8`
   `artifact_sha256` for `software-requirements.docx` / `.pdf`. Flipping register rows to BASELINED
   "invalidates the DOCX and PDF artifact digests bound in the decision object; both artifacts must be
   republished and re-hashed" (`requirements-baseline-approval-2026-12-18.json.route_to_the_formal_act` step 3).
   `approval_scope` must stay "Byte-identical to the existing … string in docs/requirements/approval.json and to
   the SCOPE literal in docs/verify_requirements.py; not widened by this record" (same file,
   `approval_scope_source`). Review-register rows are **blob-pinned**: re-publish it **last**
   (`oaif-200-cutover-rollback-plan-2026-12-19.md:120`).
8. **Evidence-status vocabulary is machine-enforced** —
   `src/engineering/tooling/governance/approval_vocabulary.py`: `:42`
   `FORMAL_APPROVAL_STATES = ("PENDING", "APPROVED")` ("verify_requirements.py accepts exactly these two and
   raises 'unknown approval status' for anything else"); `:47`
   `OWNER_DIRECTION_STATES = ("OWNER_DIRECTION_CONFIRMED", "OWNER_DIRECTION_WITHDRAWN")`; `:50`
   `ACT_STATES = ("RECORDED", "NOT RECORDED", "NOT RUN", "PASS", "FAIL")`; `:52-55` `DECISION_CLASS_VOCABULARY`;
   `:58` `FORMAL_ACTS = ("formal_requirements_signature", "independent_review", "formal_freeze")`;
   `:65-68` `signed()` true only when the record both claims and carries a signature; `:146-147` error string
   "signature: approval.json records APPROVED without carrying its signature".
   Module header `:4-9` states why: the 2026-12-08 direction used the token `APPROVED` while `approval.json` read
   `PENDING` / `signer = null` / `signature = null` and "every one of the 380 register rows still read
   `Status = DRAFT` / `Evidence = NOT RUN`. Both records used the token `APPROVED`; only one of them could mean a
   signed baseline." (`:9` says 380; the 2026-12-18 successor record says 382 — the register grew; both figures
   are revision-bound.)
   Plus anchor states `NOT RUN` / `EMPTY` / `PRESENT` (`.github/allowed-signers/README.md`) and row/claim tokens
   `NOT_STARTED`, `NOT RUN`, `NOT RECORDED`, `NOT_APPROVED`, `NOT_AUTHORIZED`, `BLOCKED_PENDING_APPROVAL`,
   `DEFERRED`, `MIGRATED_CANDIDATE`, `HISTORICAL_IMMUTABLE`, `CANDIDATE_REPOINT`, `PRESERVE_AUTHORIZED_PATH`,
   `VERIFIED` (`CHANGELOG.md:43`, `docs/governance/oaif-2.0.0-stale-reference-inventory-2026-12-19.json`).
9. **Review-register requirement** — revision-bound every-file register
   `docs/governance/audit-snapshots/2026-12-18-exact-revision-review-register.json` (2,975 rows, `"findings": []`
   when green — `delegated-decisions-2026-12-21-wave2-traceability.md:13`), written by
   `python -m engineering governance review-register --write --staged`
   (`owner-delegated-decision-2026-12-24-assessment-rekey.md:90`), checked by `review-register --check`
   (`oaif-2.0.0-candidate-consumption-2026-12-19.md:311`). Declared scope token
   `NON_NORMATIVE_REVIEW_INPUT_NOT_ACCEPTANCE` (`expert-review-remediation-2026-12-19.md:105`), and it "is cited
   as review evidence" only with its honest fields quoted (`approval: PENDING`, `semantic_review_complete: false`).
   Churn cost is measured and accepted: 12 of the last 40 `main` commits were register re-publications
   (`review-register-republish-cost-2026-12-24.md:14-30`), with stable finding keys (`Z4::Z4-016`) because
   "numeric ids move when the register is consolidated; the stable key is the durable one" (`:7-8`).
10. **Naming conventions binding a new repo** — `docs/standards/naming-conventions.md:5` "Apply these rules to all
    tracked paths and content."; `:9` docs/dirs lowercase kebab-case; `:18` "Workflows and branches | action and
    subject"; `:28` target layout lists `docs/{overview,requirements,architecture,design,interfaces,safety,
    cybersecurity,verification,validation,traceability,deployment,maintenance,standards,diagrams,guides}` and
    "Do not create empty placeholders or duplicate implementations."; `:34` SDLC names include
    `software-requirements.md`, `requirements-traceability.csv`, `glossary.md` — "These are project conventions,
    not Automotive SPICE mandates."; `:38` "Existing requirement families use `ZARC-<FAMILY>` … Do not create an
    unprefixed catalog that reuses `INT`, `ADR`, `SYS`, `SAF` or `SEC` … New catalogs may use STK, SWR, SIM, COM,
    PERF, AI, UI, OPS, TC or DEF with a distinct catalog prefix. … A changed requirements baseline requires
    coordinated publication, traceability and approval metadata. A textual improvement alone does not require
    renumbering a stable identifier."; `:48` the exception-register loader "refuses an entry without a reason or an
    owner, a duplicate path or an unknown requirement. Owners denote responsible maintenance workstreams, not an
    approval or a claimed independent review."
11. **Terminology compliance is gated** — `terminology-check.yml:2` "Check repository terminology"
    (`[workflow_call, workflow_dispatch]`, `ubuntu-24.04`, 15-min timeout) against
    `docs/standards/terminology.md` and register
    `docs/governance/terminology-compliance-register-2026-12-16.md`; `GOVERNANCE.md:13` lists "Enforcing code
    quality and terminology standards" as a maintainer responsibility; `CONTRIBUTING.md:5` makes it a contributor
    duty.
12. **Independence & AI-assistance limits** — `GOVERNANCE.md:70` "AI-assisted review is not an independent
    approval."; `docs/verification/ai-development-provenance.md` records the provenance obligation;
    `delegated-decisions-2026-12-21-studio-vsim-handbacks.md:18` "agent-authored record is not an independent
    human review."

## H. Version / identity policy across the estate (inferred from CHANGELOG + docs text only; no git)

| Object | Declared value | Where measured | Notes |
| --- | --- | --- | --- |
| ZARC package `zarc-engineering` | **4.0.0** | `pyproject.toml:15-16` (`name`, `version`) | `SECURITY.md:11`: "the declared product version … `4.0.0` is a declaration in the packaging metadata only: no tag, GitHub Release or distribution artifact is asserted for it. The only published release remains `v1.0.0`" |
| ZARC published release | **v1.0.0**, 8 assets, published 2026-12-18T23:51:49Z | `docs/governance/release-identity-2026-12-25.json.published_release` (release_id 488611360) | "identity_statement": "The published Release names v1.0.0 while the pyproject authority declares 4.0.0 … Which of the two numbers is the release identity is an owner decision, recorded as an open deviation; this lane does not retag." |
| ZARC git tags (from docs) | `v1.0.0` only; 43 `archive/2026-12-*` refs + `rescue/wfdecl-56b07541` | `release-identity-2026-12-25.json.tag_namespace` (`unfiltered_ref_count: 45`) | signing-duty `:70` "no `v4.0.0` exists; remote tags are `v1.0.0` only in this repo" |
| Requirements baseline identity | `docs/architecture/baseline.json:4-6` `requirements_baseline.version = "3.0.0-draft.1"`, `tag: null`, `:8 approval_decision: "PENDING"` | `docs/architecture/baseline.json` | `:23-24` `previous_tag: "requirements-v5.0.0"` at commit `ceec6f61…` |
| Active revision naming | `requirements-v3.0.0-terminology-draft.1` | `GOVERNANCE.md:84`; `requirements-baseline-approval-2026-12-18.json.subject`; `.github/allowed-signers/README.md` | after the "version-identity unification", the *file/anchor* name is the unversioned `requirements` (README:5-9); the revision string "is not, and never was, a filename here" |
| Historical baseline names | `requirements-v1.0.0`, `requirements-v1.1.0`, `requirements-v3.0.0`, `architecture-v1.0.0` | `GOVERNANCE.md:117-122`; `release-1.0.0-baseline-2026-12-18.md:84-85` | "The pre-1.0.0 tag namespace was retired on 2026-12-18, so this name is an identifier and not a resolvable ref" (`SECURITY.md:13`) |
| Requirements register size | 382 requirements / 46 clauses | `SECURITY.md:12` | `approval_vocabulary.py:8` says 380 rows (earlier revision) — dated figures differ |
| Portal (published copy) | requirements `requirements-v5.0.0-terminology-draft.1`, architecture `5.0.0-draft.1` @ `f1ce9711`, "292 commits behind the default branch" | `SUPPORT.md:14-21` | `SUPPORT.md:22-24`: "portal revision labels are dated by construction: when the portal and the checkout disagree, follow the checkout and treat the portal as the older publication" |
| CR disposition lane version | "15 accepted for the **5.1.0** lane, 2 deferred" | `CHANGELOG.md:532` | a third version series appears in disposition text only |
| ZARC-Studio | `package.json:4` `"version": "4.0.0"` | `ZARC-Studio/CHANGELOG.md:5-10` — "`4.0.0` (2026-12-23) is the product release of the frozen engineering baseline … It supersedes the `3.0.0` and `3.0.1` declarations recorded on 2026-12-22: all three name the same baseline … and **none of them was ever tagged or published** as a GitHub Release" | `:14-20` dated correction: "The paragraph above previously read 'There is no earlier published release'. Measured on the remote, that sentence was false. One GitHub Release is published: `v1.0.0`, published_at 2026-12-18T19:50:15Z, release id 488400521" |
| OAIF | `OAIF/VERSION` = **4.0.0**; `pyproject.toml:124` `version = { attr = "oaif.__version__" }` | direct read | CHANGELOG "records releases and the content waiting to become one"; draft identities `0.1.0-draft`, `0.3.0-draft`, `0.3.0-rc.1`, `0.3.0-candidate` "were never product releases" |
| OAIF candidate pin | `docs/governance/oaif-2-0-0-candidate-pin.json`; 2.0.0 measured at `932cdee7…` with "normative_admission NOT_APPROVED, consumer_cutover NOT_AUTHORIZED" | `CHANGELOG.md:18-27` | ZARC's own OAIF gate state quoted verbatim |
| **Version-belongs-to policy** | "a product release does not re-version a requirements revision or a specification baseline" | `docs/governance/release-1.0.0-baseline-2026-12-18.md:53` (NORMATIVE namespace "Untouched") | `:9-14` owner directive of 2026-12-18: `1.0.0` is "the single product version across the three repositories and their internal documents", pre-1.0.0 tag namespace deleted, "using GitHub Actions as the build and verification authority rather than local builds" |
| Version-is-not-an-approval rule | "A version number is not an approval, and this section is the reason the estate records `NOT RUN`, `NOT RECORDED` and `NOT REVIEWED` rather than substituting a number for a judgement." | `release-1.0.0-baseline-2026-12-18.md:124-126` | Also `:6-7` "Status: Record of an executed engineering directive. Not an approval, not a certification, and not a publication act." |
| Tag policy | annotated tags, never moved; release assets immutable; `SHA256SUMS.txt` forward convention, historical `SHA256SUMS` preserved | `GOVERNANCE.md:91,113-123` | ruleset `Immutable release and baseline tags` exists but is `enforcement: disabled` (`CONTRIBUTING.md:14`) |
| Release checklist | `release-1.0.0-baseline-2026-12-18.md:172-176` "The owner authorises cutting `1.0.0` per repository. Tags are annotated … `1.0.0` changelog entry and repeating section 5." | same | `docs/verification/release-plan.md` holds release criteria |

### Org-layer platform facts (`C:\workspace\.github`, repo `zarc-labs/.github`)

- `README.md:5` — the repo "holds the organization profile, community documents, organization-wide issue
  templates, and one optional read-only advisory workflow that repositories may call by pinned commit."
- `README.md:15-19` — "**Community documents are org-level fallbacks, not the governing copies**": GitHub serves
  `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE` from here "only where a project repository
  does not carry its own. All three product repositories carry their own copy of each, so the copies published
  here are dormant defaults … measured 2026-12-21 by blob SHA, all four versions of every file differ."
  (Consequence for the new SRS repo: **inheriting the org copies inherits dormant defaults, not authority**.)
- `SECURITY.md:3` — "There is no organization-wide triage team, SLA, or staffed monitoring", evidenced by
  org member count 1, `teams/maintainers` membership 1, **no org CODEOWNERS (HTTP 404)**, `rulesets` = `[]`,
  and `branches/main/protection` `required_status_checks.contexts` empty.
- `SECURITY.md:5` — the retraction pattern the estate uses: "**The clause that used to close this paragraph is
  withdrawn rather than reworded.** It read: 'the owner currently reviews reports on a best-effort basis.'
  Nothing can falsify a best-effort claim … **no artifact in this repository or on the platform attests that any
  security or conduct report was ever read, and no acknowledgement target is published for reports filed here.**"
- `CONTRIBUTING.md:7` — org repo branch protection: `required_approving_review_count` **1** with
  `required_status_checks.contexts` **empty**, `strict: false`, `enforce_admins: false` ⇒ "a pull request here
  needs one human approval from a person the platform does not nominate, and zero machine checks stand between
  it and `main`." Also "The organization has a closed `maintainers` team, currently with a single member".
  Same withdrawn-not-reworded retraction of "review routing is being formalized as the team grows"; the
  successor sentence requires a reader to run `grep -n "being formalized" profile/README.md` and prints the line
  number *with* the command "which is why a line number is printed with the command that produces it and not
  instead of it".
- `profile/README.md` — project roster + published sites: ZARC portal `zarc-labs.github.io/ZARC/`, Studio
  `zarc-labs.github.io/ZARC-Studio/`, OAIF status surface; OAIF links an "Experimental review candidate (MIT,
  pinned revision)" blob at `9040bd3f…` — the retired 0.1.0-candidate tree (cf. `CHANGELOG.md:18-25`).
- Single org workflow: `.github/workflows/shared-free-quality-review.yml` — mirrored byte-wise as the same
  filename in ZARC, ZARC-Studio and OAIF; in ZARC it is `on: workflow_dispatch` (`:27` block) and is **not** in
  the consolidated gate inventory (see F "not reused" list).

### ZARC PR/issue surface (what a contributor must state)

- `.github/PULL_REQUEST_TEMPLATE.md:3` requires "Related issue(s), affected requirements and clauses,
  configuration, changed design/source/test/publication paths, **exact candidate revision** and rationale".
- `:7-11` verification checkboxes: "include exact run IDs and outcomes"; "Requirements trace, reciprocal
  interfaces, terminology/naming, document and website consistency checked"; "Record raw observations, coverage,
  failed/skipped cases, unsupported configurations and remaining limitations"; "Independent review required at
  the applicable gate; reviewer identity and conflict declaration recorded separately"; "**Approval or
  acceptance status is unchanged unless an authorized decision and its evidence are recorded.**"
- `:22` "List exit criteria satisfied, evidence and remaining blockers. **A development merge is not product
  acceptance.**"
- `.github/ISSUE_TEMPLATE/config.yml:1-5` — `blank_issues_enabled: true` + a contact link that routes security
  to private vulnerability reporting; `bug-report.md` / `feature-request.md` are the issue forms.
- `SECURITY.md:3-5` — private vulnerability reporting "enabled for this repository (verified 2026-12-17)";
  "Dependabot security updates and secret scanning with push protection are enabled"; response windows
  `:19-20` (ack ≤7 days, initial assessment ≤14 days); `:15` "there is no backport or patch-release lane";
  `:23` windows "are reporting expectations for this engineering repository at its declared product version
  `zarc-engineering` 4.0.0, not a service-level commitment for an operated product".

## I. Candidate normative requirements (governance / baseline / licensing-security / verification)

Each bullet is phrased as a candidate obligation and cites the measurement that motivates it.

**Baseline & approval (BASE)**
1. The SRS register SHALL admit exactly two formal approval states, `PENDING` and `APPROVED`, and no third token. — `approval_vocabulary.py:42`; the 2026-12-08 `APPROVED`-vs-`PENDING` collision at `:4-9`.
2. A record with `status = PENDING` SHALL carry `signer = null`, `approved_at = null`, `selected_scope = null` and `signature = null`; asserting assent while pending is a verification failure. — `docs/verify_requirements.py:271-274` ("pending approval claims assent").
3. `status = APPROVED` SHALL be refused unless a revision-scoped allowed-signers anchor exists, the timestamp is UTC, `selected_scope` is non-empty, and `ssh-keygen -Y verify` exits 0 over the canonical decision bytes in namespace `zarc-requirements-approval`. — `docs/verify_requirements.py:276-306`; `owner-delegated-decision-2026-12-25…:58-60`.
4. Every baseline row's Status SHALL be `DRAFT` while approval is `PENDING` and `BASELINED` once `APPROVED`, and the flip SHALL be a single atomic act with the artifacts re-hashed. — `docs/verify_requirements.py:363`; `requirements-baseline-approval-2026-12-18.json.route_to_the_formal_act` step 3.
5. The SRS SHALL carry one `approval.json`-equivalent whose shape is machine-fixed to `{decision, signature}` with exactly ten decision keys, including `manifest_sha256`, per-artifact `artifact_sha256`, `approval_scope` and `change_request`. — `docs/requirements/approval.json:1-18`; `verify_requirements.py:258,269`.
6. No governance record, delegation, changelog entry or CI verdict SHALL change a baseline state; only a real signature, real independent review and real acceptance execution may. — `delegated-decisions-2026-12-17.md:5-11` + its six restatements.
7. Approval scope strings SHALL be byte-identical to the controlled register and verifier literal; widening them requires a new decision act. — `requirements-baseline-approval-2026-12-18.json.approval_scope_source`.
8. Owner *direction* SHALL be recorded in a distinct decision class (`OWNER_DIRECTION` / `OWNER_DIRECTION_CONFIRMED|WITHDRAWN`) that can never satisfy a formal-approval field. — `approval_vocabulary.py:47,52-55`; `requirements-baseline-approval-2026-12-18.json.decision_class`.
9. Requirements, architecture, product acceptance and release SHALL be separate signed records with separate namespaces; only the requirements namespace exists today. — `formal-approval-mechanism-2026-12-12.json.rules[0]`, `mechanism.scopes`, finding SIG-05.
10. A published baseline SHALL be immutable: unique tag, approval record, SHA-256 of artifacts, no tag moves, no asset renames. — `GOVERNANCE.md:86-89,91,117-123`.
11. Product acceptance, independent review and freeze SHALL default to `NOT RUN` / `NOT RECORDED` and SHALL be surfaced in the SRS front matter, not only in the register. — `docs/requirements/approval.json:3,13-15`; `release-identity-2026-12-25.json` `NOT_RUN` fields; `release-1.0.0-baseline-2026-12-18.md:124-126`.

**Governance & change control (GOV)**
12. Changing an active requirement SHALL require a recorded change request with impact analysis, owner decision and rationale, published as a *new* immutable baseline; the SRS SHALL refuse to edit a baseline in place. — `GOVERNANCE.md:36-42`; `CONTRIBUTING.md:10` (`ZARC-R3-GV-07`); clause `ZARC-R3-GV-07.1` "one immutable controlling baseline; record the disposition of every later amendment" (`delegated-decisions-2026-12-17.md:365-367`).
13. The register SHALL state its active change request; `NONE` is a legal and expected value and SHALL be printed, not omitted. — `docs/requirements/approval.json:11`.
14. A person or agent that authored the work SHALL NOT be its independent approver, and an AI-assisted review SHALL NOT count as independent approval; recusal, alternate, scope and rationale SHALL be recorded. — `GOVERNANCE.md:70`.
15. No software maintainer or automation SHALL unilaterally change a normative obligation; unassigned authority or unresolved impact SHALL block the applicable approval, with dissent recorded. — `GOVERNANCE.md:66`.
16. Agent-authored records SHALL carry a machine-readable provenance token and SHALL NOT assert a human author, reviewer, approver or signer. — `owner-delegated-decision-2026-12-25…:55-56`; `review-register-republish-cost-2026-12-24.md:5-6`; `workflow-selector-census-2026-12-25.md:4,8`.
17. Adding or removing an admitted signer SHALL be a reviewed repository change (not an automation or delegated-agent act) with the human and authority named in the change text. — `.github/allowed-signers/README.md` "How a key gets admitted" steps 2-3, and the closing revocation sentence.
18. Out-of-band signer material supplied by CI (`ZARC_REQUIREMENTS_ALLOWED_SIGNERS`, `--allowed-signers`) SHALL NOT be treated as repository trust; the in-tree anchor remains the readiness item. — `.github/allowed-signers/README.md` "Not a substitute for the file".
19. Registers and dated observations SHALL be append-only and supersession-recorded, never edited to look current. — `CHANGELOG.md:58-60`; `ci-workflow-duplication-audit-2026-12-18.md:180`; `gap-study-disposition-crossref-2026-12-21.md:97`.
20. Every quantitative claim SHALL be dated, revision-bound and paired with the command that reproduces it; a figure without its extraction rule SHALL be treated as stale. — `LICENSING.md:47,53-68`; `workflow-selector-census-2026-12-25.md:2,22,69-70`; `release-identity-2026-12-25.json.measurement_note`.
21. The org SHALL state its own custody ceiling: single-maintainer dependency recorded **open, not mitigated**, and no succession readiness claim until an independent custodian exercises a restoration. — `GOVERNANCE.md:74-78`.

**Licensing (LIC)**
22. The SRS SHALL publish a dual-posture licence identity that states what is *cleared*, not what is
    *intended*: root `Apache-2.0`, preserved `LICENSE-MIT`, aggregate `REUSE.toml` MIT fallback, and a
    distribution metadata expression of the form `Apache-2.0 AND MIT` with `license-files`; blanket header
    insertion without per-file provenance review is prohibited. — `LICENSING.md:3-5,15-25,47`;
    `NOTICE:5-14`; measured OAIF = **0/175** SPDX headers vs ZARC 1604/1687, so a new repo cannot assume an
    estate-wide header posture. Also: a published "REUSE-compliant" claim needs a dated measurement, because no
    CI gate checks REUSE (`verify-architecture.yml:76` records "no gate").
23. Third-party and upstream material SHALL be identified by pinned digests, and the pin register SHALL state
    what it does not cover. — `.github/dependencies/` 9 pip/manifest files with `--hash=sha256` (except the
    self-declared `ci-python-tools-requirements.txt:12` no-hash file), `.github/zarc-studio-pin.json`,
    `OAIF-verification/source-lock.json` ("pins the exact OAIF source revision and tree, every transferred file
    by Git blob and SHA-256"), `NOTICE` preserved MIT text; Openchain/ISO-18974 + ISO-5230 files are
    `-candidate` assessments only (`docs/compliance/openchain/`).

**Security posture (SEC)**
24. Where no staffed triage exists the SRS SHALL record the *falsifiable absence* instead of a best-effort
    promise: reporting route, private-reporting enablement, scanning/dependabot enablement, response windows,
    "no backport lane because acceptance is NOT RUN", and the explicit statement that no artifact attests a
    report was read. — `ZARC/SECURITY.md:3-5,15,19-23`; `.github/SECURITY.md:3-5` (withdrawal of "best-effort");
    `.github/ISSUE_TEMPLATE/config.yml:3-5` routing.

**Verification / CI authority (VER)**
25. Verification evidence SHALL be machine-derived and non-substitutable at four levels, each with a measured
    motivation: (a) the required check name and its admitted inventory are computed from the workflow file, never
    hard-coded (`main-verification.yml:174-177`, audit H-04); (b) a green consolidated verdict SHALL print its
    own scope limit — "this verdict means the admitted jobs exited 0 … it does not verify that any gate's content
    still demonstrates its claim, and no product acceptance is implied" (`main-verification.yml:212-214`) — and
    SHALL report `product acceptance NOT RUN` on success (`:208`); (c) absence, skip, queue, drift or a cancelled
    run SHALL fail closed rather than read as a pass (`main-verification.yml:120` `if: always()`,
    `cancel-in-progress: false` and its "22 of the last 25 runs ended cancelled" comment;
    `verify-approval-vocabulary.yml:30` "the check cannot pass by absence"; `CONTRIBUTING.md:12` "never interpret
    queued, skipped, missing or failed checks as passes"; an `EMPTY` anchor "never [reported] as `PASS`");
    (d) the SRS SHALL record which gates are enforced by the platform versus documented only — today exactly one
    context is required (`Required consolidated verification verdict`, `strict: true`, `enforce_admins: false`),
    `pre-main` has zero required contexts, and both rulesets are `enforcement: disabled`
    (`CONTRIBUTING.md:14,22`), so branch discipline is advisory and must be stated as a requirement rather than
    assumed as a control.

## Counts

```
$ find docs/governance -type f | wc -l                      # C:\workspace\ZARC
198
$ find docs/compliance -type f | wc -l ; find docs/traceability -type f | wc -l ; find docs/reviews -type f | wc -l ; find docs/verification -type f | wc -l
9
12
15
33
$ ls .github/workflows/*.yml | wc -l
59
$ grep -Hn "^on:" .github/workflows/*.yml | wc -l
59
$ grep -c "uses: ./\.github/workflows/" .github/workflows/main-verification.yml
47
$ grep -c "needs" /dev/null  # (inventory taken from the module instead, below)
0
$ PYTHONPATH=src python -c "from engineering.tooling.verification import aggregate_verification as a; print('GATE_WORKFLOWS',len(a.GATE_WORKFLOWS)); print('NESTED',len(a.NESTED_GATE_WORKFLOWS)); print('PREMERGE',len(a.PREMERGE_GATES))"
GATE_WORKFLOWS 50
NESTED 3
PREMERGE 4
$ find . -path ./.git -prune -o -path ./build -prune -o -path ./node_modules -prune -o -path ./dist -prune -o -type f \( -name '*.py' -o -name '*.c' -o -name '*.h' -o -name '*.cpp' -o -name '*.js' -o -name '*.mjs' -o -name '*.ts' -o -name '*.tsx' -o -name '*.rs' -o -name '*.html' -o -name '*.css' \) -print | wc -l
1687                                            # ZARC total source files
$ grep -rl "SPDX-License-Identifier" --include='*.py' … (same extension set) | grep -v '^./.git' | wc -l
1604                                            # ZARC files with an SPDX header
$ # ZARC-Studio
1326 src / 1319 spdx
$ # OAIF
175 src / 0 spdx
$ # OAIF-verification
49 src / 2 spdx
$ grep -c "^\[\[RPU\]\]" REUSE.toml ; grep -c "^path = \|^paths = " REUSE.toml
0
7
$ grep -rni "developer certificate of origin|\bDCO\b|contributor license agreement|\bCLA\b" CONTRIBUTING.md GOVERNANCE.md LICENSING.md .github/PULL_REQUEST_TEMPLATE.md
(no matches)                                     # negative finding: no CLA/DCO in ZARC
$ grep -rn "reuse lint|reuse-lint|spdx_check|license_check|check-license" .github/workflows/
(no matches other than verify-architecture.yml:76 prose "…and no gate")
$ ls OAIF-verification/CODEOWNERS
ls: cannot access 'OAIF-verification/CODEOWNERS': No such file or directory
$ ls ZARC-Studio/LICENSING* ZARC-Studio/REUSE* OAIF/LICENSING* OAIF/REUSE* OAIF/REUSER* OAIF-verification/{GOVERNANCE,CODEOWNERS,SECURITY,CONTRIBUTING,CHANGELOG}*
ls: cannot access … (each absent; reported individually above)
$ grep -n "^version" pyproject.toml ; grep -n '^version' ../OAIF/pyproject.toml ; cat ../OAIF/VERSION ; grep -n '"version"' ../ZARC-Studio/package.json
16:version = "4.0.0"
124:version = { attr = "oaif.__version__" }
4.0.0
4:  "version": "4.0.0",
```

### Counts addendum — exact commands re-run and verified (supersedes the two placeholder lines above)

```
$ cd /c/workspace/ZARC && echo "A: $(ls .github/workflows/*.yml | wc -l)"
A: 59
$ echo "B: $(grep -Hn '^on:' .github/workflows/*.yml | wc -l)"
B: 59
$ echo "C: $(grep -c 'uses: ./.github/workflows/' .github/workflows/main-verification.yml)"
C: 47            # 47 reusable-workflow calls + 1 required-verdict job = 48 jobs in main-verification.yml
$ grep -rn "reuse lint\|reuse-lint\|spdx_check\|license_check\|check-license" .github/workflows/ | wc -l
0                # no REUSE/SPDX/licence CI gate exists in ZARC
$ grep -rniE "developer certificate of origin|\bDCO\b|contributor license agreement|\bCLA\b" \
    CONTRIBUTING.md GOVERNANCE.md LICENSING.md .github/PULL_REQUEST_TEMPLATE.md | wc -l
0                # no CLA / DO requirement found (negative finding)
$ grep -c "^\[\[RPU\]\]" REUSE.toml
0
$ grep -c "^path = \|^paths = " REUSE.toml
7                # REUSE.toml is 80,370 bytes of annotations under 7 `path =` aggregate blocks
$ grep -n "^version" pyproject.toml
16:version = "4.0.0"
```

Workflows **not** called by `main-verification.yml` (manual / non-admitted, measured by set difference):
`main-verification.yml` (the runner itself), `premerge-verification.yml`,
`publish-engineering-portal.yml`, `shared-free-quality-review.yml`, `verify-approval-vocabulary.yml`,
`verify-free-quota-gate.yml`, `verify-hosting-capacity.yml`, `verify-outreach-review.yml`,
`verify-physical-readiness-inventory.yml`, `verify-profiling-capture-integration.yml`,
`verify-synchronized-simulation.yml`, `verify-vehicle-demonstrator.yml` — 12 files.
Note two of these (`verify-approval-vocabulary.yml`, `verify-synchronized-simulation.yml`,
`verify-vehicle-demonstrator.yml`, `verify-profiling-capture-integration.yml`) are reachable only through a
*nested* gate (`NESTED_GATE_WORKFLOWS` = 3, e.g. via `verify-offline-review-gates.yml` / `verify-renode.yml`), so
the raw "not in main-verification.yml" reading understates admitted coverage; the module count (50 direct + 3
nested) is the authority, not the grep.

## Lane gaps / what this census could not settle

1. Whether `main`'s single required context is still exactly `Required consolidated verification verdict` today:
   the value is documented as "measured 2026-12-24" (`CONTRIBUTING.md:14`) and re-measurable only with `gh api`
   (network) — not run here.
2. `docs/governance` file count reported to the orchestrator as 129 vs measured **198**; the delta is unattributed
   (likely later additions) — no git history was consulted per lane rules.
3. REUSE-tool compliance was not asserted; only header counts and `REUSE.toml` structure were measured. `reuse`
   is not invoked by any ZARC workflow (0 hits).
4. OAIF's 0/175 SPDX-header result uses the same extension set as the other repos; OAIF keeps `LICENSE`+`NOTICE`
   and per-file headers may live in file types outside that set. Treat as "no inline SPDX in the measured source
   extensions", not "OAIF is unlicensed".
5. Key material: only public keys, fingerprints and the historical `zarc-release-delegate-3.0.0` public line were
   observed. The 2026-12-25 private key path is named in the record but its contents were not read, and no private
   material is reproduced here.

### Correction to the addendum note above (appended 2026-12-26, same lane; the note stands unedited per the append-only rule)

Re-measured with `PYTHONPATH=src python -c "from engineering.tooling.verification import
aggregate_verification as a; print('NESTED:', a.NESTED_GATE_WORKFLOWS)"`:

```
NESTED: {'Verify approval vocabulary consistency': 'verify-approval-vocabulary.yml',
         'Verify isolated Renode SIL Kit clock bridge': 'verify-synchronized-simulation.yml',
         'Verify integrated virtual vehicle demonstrator': 'verify-vehicle-demonstrator.yml'}
```

So exactly three of the twelve "not in `main-verification.yml`" workflows are admitted **as nested gates**
(`verify-approval-vocabulary.yml`, `verify-synchronized-simulation.yml`, `verify-vehicle-demonstrator.yml`).
The other seven are **outside the certified inventory entirely** — confirmed by membership test, all absent from
`GATE_WORKFLOWS`: `publish-engineering-portal.yml`, `shared-free-quality-review.yml`,
`verify-profiling-capture-integration.yml`, `verify-free-quota-gate.yml`, `verify-hosting-capacity.yml`,
`verify-outreach-review.yml`, `verify-physical-readiness-inventory.yml`. Four of those are
`on: workflow_dispatch`-only (`verify-free-quota-gate`, `verify-hosting-capacity`, `verify-outreach-review`,
`verify-physical-readiness-inventory`) and `publish-engineering-portal` is the Pages act; `premerge-verification.yml`
and `main-verification.yml` are runners, not gates. **SRS consequence:** 50 direct + 3 nested = the certified set;
7 governance-relevant gates (publication, quota, hosting capacity, outreach review, physical readiness, profiling
capture, shared quality review) run **only** when a human dispatches them and contribute nothing to the one
required check — a claim of "continuous verification" must scope itself accordingly.
