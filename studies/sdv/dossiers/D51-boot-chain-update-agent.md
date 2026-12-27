# Automotive boot chain and update practice: TF-A / OP-TEE / U-Boot forks and the A/B update agent — Linaro TF-A, OP-TEE, DENX U-Boot (practice dossier)

**Layer** L06 · **Census record** SW-L06-010 · **As of** 2026-12-26 · **Confidence** high (upstream release data verified directly; NXP fork family verified directly; vendor-internal key custody not public)

## 1. What it actually is

There is no product here. This dossier covers the **open-source substrate of a production secure boot chain and A/B update agent** — the assembly an OEM/Tier-1 actually ships on an Arm-based cockpit or domain-controller SoC:

- **Silicon ROM** (masked BootROM, immutable, vendor-internal) — verifies the first mutable stage against fuses/OTP.
- **TF-A (Trusted Firmware-A)** — BL2 (first mutable bootloader, EL3) and BL31 (runtime firmware); optionally BL32 = a secure OS.
- **OP-TEE OS** — the usual BL32 choice on Linux-style stacks; supplies TEE core + trusted applications.
- **U-Boot** — the distro bootloader / "second stage" that knows the board (device tree, DRAM init, slot selection logic).
- **Kernel + rootfs A/B sets** — the image pair the update agent swaps.
- **Update agent** — userspace/system-side component that downloads, verifies and applies a payload: `update_engine` (A/B on Android), RAUC or SWUpdate (Linux-side A/B), or on AUTOSAR Classic ECUs the *Fbl* (flash bootloader) plus UDS `0x34/0x36/0x37` request plumbing. Uptane (the standard) is a repository/deployment security *model* — director repo, target repo, signed metadata — with no official implementation attached.
- **Key/signer layer** — OEM root keys, SoC-vendor SRK hashes fused at fab, HSM-held device keys. None of this is public; everything above it is.

The census record frames it exactly right and this dossier confirms it: the open-source boot chain **is genuinely used in production** (NXP ships a whole fork family, see §8), but **nothing about it is certified or portable** across SoC generations, so it is a cost centre, not a differentiator.

## 2. Version and release reality

Verified directly from the upstream tag pages on 2026-12-26:

| Component | Latest release (dated) | Cadence evidence |
|---|---|---|
| TF-A | **v2.16.0, tagged 2026-11-26** (GPG-verified, signer "ManishVB-Arm", key `50C03D9E40B41731`) | Four LTS lines *all refreshed the same month*: lts-v2.8.53 (2026-11-20), lts-v2.10.41, lts-v2.12.19, lts-v2.14.15 — signed by "Release CI <ci@trustedfirmware.org>". 53 point releases on the 2.8 line is the maintenance-debt number to quote. |
| OP-TEE OS | **4.11.0, tagged 2026-10-16** (signer Jerome Forissier; 4.7.0 tag GPG key `F4629C9E658959A1`, GitHub-verified) | 4.7.0 2025-07-11 → 4.8.0 2025-10-24 → 4.9.0 2026-01-16 → 4.10.0 2026-04-17 → 4.11.0 2026-10-16 ≈ quarterly-stable cadence |
| U-Boot | **v2026.10, tagged 2026-10-05**; v2027.01-rc5 2026-12-21 (in flight) | Fixed 6-month train (even-year Feb/Aug naming retired; March/October releases). Repo has **no GitHub "Releases" at all** — tags only; any "release channel" claim about U-Boot is a tags-page claim. |
| RAUC | **v1.15.2, released 2026-03-27**; v1.15.1 2026-01-05 (fixes **CVE-2026-34155**, integer overflow in bundle signature parsing) | ~yearly feature + point fixes; releases GPG-signed by maintainer Jan Lübbe (key `81C07DCEDA5CCBBB`) — **that signing key is expired**, a real hygiene finding: an open-source update agent can be verified-on-GitHub and still have stale release-key ceremony. |
| SOVD | spec frozen at **1.0.0, 2022-06-30** (wave-1 CONSOLIDATION; no release since on the public channel) | A vehicle-side API surface, not an update agent; nothing in it mandates A/B, payload signing or campaign metadata. |
| Uptane | core standard + "Best Practices" v1.1.0 live on uptane.org; the Python reference implementation repo is now literally named **`uptane/obsolete-reference-implementation`** | uptane.org states in terms that "Uptane is a standard, and does not have an official distribution or implementation". Adoption = model, not artifact. |

**Fork reality vs upstream:** NXP's `nxp-auto-linux/u-boot` default branch is `release/s32n7_bsp6.0-2026.04` (checked 2026-12-26) — i.e. NXP rebases onto upstream ~2 releases back, per-SoC-BSP. Census said BSP forks track "2024/2025 releases"; for the current S32N7 line that is stale (2026-12-26 verification) — the lag is nearer one BSP cycle, not two years. Older S32 parts still ride older branches.

## 3. Interfaces a developer touches

Named files and board stages, per the production exemplar (NXP S32G/S32N7 family, all repos public under the `nxp-auto-linux` GitHub org, activity verified 2026-12-26 — org page shows 26 repos, updated September–December 2026):

- **Boot stage 0 — BootROM + HSM:** on S32 parts the hardware lifecycle is **FRD → CFG → OVLY → INCV → NXP → OEM-WO → OEM → field-return** (NXP S32G reference manual; the census record's "OTP/fuse policy is the lock" refers to exactly these OEM lifecycle words). Signature check against fused SRK hash; HSE (Hardware Security Engine) firmware is a **vendor binary blob** loaded into the security island.
- **Stage 1 — `nxp-auto-linux/arm-trusted-firmware`** (fork, updated 2026-12-18): BL2 for the platform (`plat/nxp/` tree — S32G2, S32N7 variants), BL31 runtime; FIP image packing (`fiptool`) with the BootROM-required header; the fork carries NXP's secure boot BIP (boot image) tooling — image is signed by the OEM's **CSRB/SRK chain key held in the OEM HSM/PKI**, never by an upstream identity.
- **Stage 2 — `nxp-auto-linux/optee_os`** ("Automotive S32 Optee_os", updated 2026-09-18) + `optee_test`: BL32; TA client API (`libteec`), PKCS#11 TA via **`nxp-auto-linux/pkcs11-hse`** (BSD-3, updated 2026-09-18 — same day as the Continental→AUMOVIO spin-off, a nice coincidence anchor). Key operations route to the HSE, not to CA-side crypto.
- **Stage 3 — `nxp-auto-linux/u-boot`**: board files `board/nxp/lb32g04/`, device trees `arch/arm/dts/s32g*.dts`, distro-boot + `distro_bootcmd` slot selection; A/B slot choice here (or in `bootloader` suffix env: NXP/Android stacks use `bootloader_a/_b` partition suffixes; on systemd/RAUC you read EFI `BootCurrent` — RAUC docs describe slot detection that way). U-Boot is GPL-2.0 — **distributing a modified U-Boot with a car part is where the GPL source-offer obligation actually lands on the Tier-1**.
- **Integration/pin layer — `auto_yocto_bsp` manifests + `meta-alb`** (Adaptive AUTOSAR Linux Yocto layer) and `meta-aa-integration`: these files pin *every* component's SRCREV; the manifest **is** the per-programme BOM.
- **Update agent (Android cockpit):** AOSP `system/update_engine` (Apache-2.0) — payload spec, `cow`/snapshot merge for A/B, post-boot rollback by bootloader; per census record AAOS uses update_engine while ADAS islands use Classic Fbl/UCB → **two update mechanisms in one ECU**.
- **Update agent (generic Linux):** RAUC v1.15 — `system.conf` slot/bootloader abstraction (U-Boot, Barebox, EFI GRUB), **CMS bundle signing checked against a kernel/keyring `allowed-signer-cns` list** (v1.15 feature), `slot-status`/boot Attempts + BootSlots suffixes.
- **Update agent (Classic ECUs):** Vector MICROSAR **FblSm / FblUcb** flash bootloader + UDS `RequestDownload 0x34 / TransferData 0x36 / RequestTransferExit 0x37` — proprietary; the same family D52 covers from the HSM side.
- **Who signs, in production:** upstream tags are signed by *maintainer GPG keys* (names above) — that is the wrong layer for car security. The car's chain of trust is: fused SRK → OEM-signed boot images → OEM CA-signed update bundles → (Uptane-style director+target metadata if the backend follows it). Every one of those keys is programme-secret; **no OEM publishes its boot-chain signing manifest** (see §12).

## 4. Standards and conformance

- **Uptane**: ISO/IEC 24089 (software update engineering) is the road-vehicle standard the model informs; the Uptane spec itself is a public standard document set on uptane.org (v1.2 core, 2021). Conformance is *implementer self-claim*; there is no Uptane certification body, and the reference implementation is explicitly obsolete (§2).
- **SOVD**: Eclipse COVESA spec 1.0.0 (2022-06-30) defines read/operation access to vehicle functions; it does **not** define update-agent semantics (no payload format, no rollback protocol). An SOVD "update service" binding is a per-programme contract. Eclipse OpenSOVD implementations are tracked in D14.
- **UEFI/PI**: EDK II (Apache-2.0) is the conformance-tested alternative boot stack (TianoCore CTS exists); U-Boot has no formal conformance regime beyond its own CI.
- **AUTOSAR**: Classic R2x defines *Fbl* patterns and the UDS transfer services (via OEM diagnostic specs on top of ISO 14229); no conformance certificate for bootloaders per se.
- **"R2020 LTS"** marketing on TF-A: TF-A has no formal LTS *standard*; what exists is the maintenance-branch practice in §2 (verifiable, dated, and real).

## 5. Certification and safety posture

- **No public ISO 26262 / ASIL certificate exists for TF-A, OP-TEE or U-Boot upstream.** The census record states "TF-A/OP-TEE are not safety-qualified as delivered"; checked 2026-12-26 against exida/TÜV-style cert registers and vendor pages — nothing surfaced. `cert_refs_found: none public`.
- What *is* sold as qualified: commercial boot/HSM components — Vector MICROSAR HSM firmware carries an ISO/SAE 21434 org certificate (PR 2025-06-05; details in D52), EB tresos safety manuals claim ASIL-D *capability* of Classic modules, and chip vendors ship HSE/Secure-Island firmware with internal cert docs (NDA-grade). The **qualification you buy sits next to the open-source chain, not inside it** — this is the census's own punchline.
- Cyber-side: UN R155 CSMS audits the *process around* these components (key lifecycle, update integrity, rollback) rather than the code — the open-source chain forces OEMs to evidence their own fork governance (§9, D52 §2).

## 6. Hardware and OS reach

- **TF-A**: Armv8-A+ secure boot / EL3 stacks — production relevance: NXP S32G/S32K3/S32N7, TI J7/K3, Renesas R-Car (Renesas ships its own downstream ATF), Allwinner/RK in non-safety parts. Not on x86 cockpit PCs (UEFI there).
- **OP-TEE**: arm64/arm32 TEE; NXP S32 fork exists (above); STi/RK/Freescale-i.MX upstream platforms.
- **U-Boot**: hundreds of boards upstream; in cars it is NXP S32, legacy TI Jacinto (Linux SDK predates Yocto layers), many Chinese cockpit/ADAS SoCs (census: "Chinese cockpit SoCs use U-Boot directly" — public board repos support this, e.g. vendor BSPs on Gitee).
- **Non-U-Boot bootloaders in cars**: Qualcomm Ride/SA8155/SA8775P use an LK/UEFI-derived ABL stack with QSEE (not OP-TEE) per census record — public confirmation is not possible (docs behind NDA); NVIDIA Orin/Thor uses cboot/UEFI with TF-A+OP-TEE fused into a verified TOS image on Jetson (Jetson forum evidence, census). x86-based ECUs: plain UEFI/EDK II.
- OS span: Yocto/Linux (ALB), Android (AAOS cockpit), Xen on S32 (public `nxp-auto-linux/xen` repo — mixed-criticality cockpit pattern), plus Classic ECUs (no U-Boot — AUTOSAR Fbl instead).

## 7. Licensing and commercial terms

- TF-A **BSD-3-Clause**; OP-TEE **BSD-3-Clause** (both confirmed on the repo pages fetched 2026-12-26); U-Boot **GPL-2.0-only**; EDK II **BSD-2** variant; update_engine **Apache-2.0**; RAUC **LGPL-2.1**.
- **GPL-2 U-Boot is the only copyleft obligation that survives into shipping ECU firmware.** In practice the OEM ships on behalf of the Tier-1; the source-offer is normally met by pointing buyers at the public fork (NXP's org is exactly this pattern). GitHub shows NXP's u-boot/ATF/optee forks under licence label **"Other"** (NXP adds proprietary blobs — `s32csip`/HSE image files — which is the legal marker that "same code, but you can't just swap forks").
- HSE firmware + BootROM code: proprietary, redistributable only inside NXP licence terms; the **`pkcs11-hse` user library is BSD-3** — the API surface is free, the security engine inside is not.
- Commercial wrappers: Vector/EB/ESCRYPT sell the certified boot+HSM stack against the same silicon (see D52) — no FOSS licence issue there, it's a procurement decision.

## 8. Adoption evidence

| Claim | Evidence (dated) | Grade |
|---|---|---|
| NXP ships TF-A + OP-TEE + U-Boot forks for production S32 parts | `github.com/nxp-auto-linux` org listing fetched 2026-12-26: `u-boot` (default branch `release/s32n7_bsp6.0-2026.04`), `arm-trusted-firmware` (pushed 2026-12-18), `optee_os`/`optee_test`/`pkcs11-hse` (pushed 2026-09-18), `auto_yocto_bsp` + `meta-alb`, `xen`, `m7-sample` ("booting with M7 as boot target") | A |
| A/B update via update_engine in production automotive Android | AOSP docs (source.android.com/docs/core/ota/ab); census record SW-L06-010 — ubiquitous on cockpit SoCs shipping AAOS | A (mechanism) / B (per-programme) |
| RAUC as automotive-grade A/B updater | RAUC releases page fetched 2026-12-26 (v1.15.2, 2026-03-27); U-Boot/EFI/GRUB bootloaders + `allowed-signer-cns` signing policy | B — widely used in industrial/embedded; **no named production car programme found from public material** |
| NVIDIA Orin composes TF-A+OP-TEE into verified TOS image | Jetson Linux forum thread (cited by census); DRIVE OS composition not public | B / for DRIVE: C |
| Qualcomm Ride uses LK/UEFI-derived ABL + QSEE (not OP-TEE) | census record; public docs insufficient | C — flagged unverifiable |
| Uptane in production backends | Uptane.org/uptane Alliance membership; `obsolete-reference-implementation` repo name (fetched via search 2026-12-26) | B — the *model* ships, not the reference code |
| SOVD-style agents on boot chain | none public (spec dead at 1.0.0, §2) | C |

## 9. Lock-in mechanics

Confirming the census's formula with the evidence above — **the lock is not U-Boot; it is (a) the vendor BSP fork family and (b) the fuse/lifecycle policy**:

1. **Fork gravity:** a port to a new SoC generation (Orin→Thor; SA8155→SA8775P; S32G→S32N7) recreates BSP, device trees and boot stages (census; NXP's branch naming `s32n7_bsp6.0-2026.04` is literally per-SKU-BSP versioning — every board gets its own branch, not a shared product).
2. **One-way fuse operations:** SRK hashes and lifecycle words (FRD→OEM→field-return) cannot be un-fused; a wrong key ceremony bricks silicon, and field-return lifecycle is the recovery door — this is where boot-chain competence shows up as cost.
3. **Binary security firmware:** HSE blobs are not swappable; the fork family around them is co-dependent (optee/pkcs11/u-boot pushed as a matched set in NXP's org — you take the set, not the parts).
4. **Key-custody infrastructure:** OEM CA, signing HSM, bundle-key rotation policy: per-programme, invisible, and the actual switching cost at resourcing time.
5. **Yocto manifest pinning** (`auto_yocto_bsp` SRCREVs): every update re-pins the whole set; nothing is independently upgradable.

Lock-in rated **high** on the production artifact even though every upstream is free — consistent with census narrative "BSP forks + OTP/fuse policy, not U-Boot itself".

## 10. Integration risk and known failure modes

- **Bootloader is outside the A/B safety net:** the U-Boot/FBL partition is normally *not* dual-slotted (Android requires a separately-updatable `bootloader` slot; NXP UCB pattern differs again) → a bad bootloader update is the classic field-return cause (census + CONSOLIDATION).
- **Update-agent vulnerabilities are live:** CVE-2026-34155 (RAUC, bundle signature integer overflow) fixed 2026-01-05 → any fleet on older RAUC has a signature-parsing hole *in the thing that gates installs*.
- **Signing hygiene drifts:** RAUC's release key was expired on its maintainer key — assume fleet PKIs fare worse; anti-rollback counters in HSM fuse/backup NV are the mitigation nobody audits until a rollback attack.
- **Two update mechanisms per ECU** (Android-side update_engine + Classic Fbl/UCB, census): campaign semantics, power policy and failure recovery must agree across them — public material shows nobody has standardized the delta format or campaign protocol (CONSOLIDATION).
- **Rollback counter / A/B interaction:** slots and counters are separate state; a restore-good-slot-without-bumping-counter defeats Uptane freshness guarantees.
- **Fork divergence risk:** NXP's optee_os last touched 2026-09-18 while upstream shipped 4.11.0 on 2026-10-16 — a ~one-cycle lag is normal; multi-year lag on end-of-life SoCs is the CVE exposure pattern (census: "older fork on EOL silicon").
- **YAML/DT drift:** device tree is where BSP porting cost lands (census) — every SoC spin re-validates DRAM timings and boot pin-muxing; there is no test suite for "this tree boots this board", so OEM HIL benches carry the regression load.

## 11. Alternatives and the actual trade

- **UEFI / EDK II on the cockpit SoC** (Qualcomm pattern, x86 patterns): conformance-tested, signed-bootflow standard, bigger boot time, heavier toolchain. Trade: standards cover (good for R155 evidence) vs per-board BSP obscurity.
- **Vendor proprietary first-stage + minimal distro U-Boot** vs **full U-Boot + distro bootscript**: the former shrinks audit surface but ties boot to vendor tools (NXP's own stack is exactly this hybrid: proprietary CSIP/IVT + U-Boot).
- **Buy the certified boot/HSM stack** (Vector MICROSAR, EB tresos, ESCRYPT — D52) instead of qualifying your forks yourself: the census's own conclusion for D51 is that this is *why* the certificate ends up bought from them; engineering-decision = who owns fork governance.
- **No Classic-side bootloader at all** on Linux-only ECU (RAUC/SWUpdate only): fine for R155; loses UDS flash compliance for workshop tools.
- **Uptane-model backend + in-house agent**: what most Tier-1 OTA stacks actually are; just don't cite the obsolete reference implementation as a starting point (it says so itself).

## 12. Open questions and census conflicts

Conflicts with SW-L06-010 (report only; lane file not edited):
1. "BSP forks vendoring U-Boot 2024/2025 releases" — for the NXP flagship S32N7 line the verified default branch base is **2026.04** (2026-12-26); the "2024/2025" characterisation understates freshness on current-generation parts (still likely true on older SKUs).
2. `repo` field lists only `nxp-auto-linux/u-boot`; the org demonstrably publishes a **whole boot-chain fork family** (TF-A, OP-TEE, optee_test, pkcs11-hse, xen, Yocto layers) — record under-represents the artifact.
3. "NVIDIA: Orin combines TF-A+OP-TEE into single verified TOS image" — Jetson forum evidence; DRIVE OS composition still not public. Keep as B, not A.
4. "Qualcomm Ride: LK/UEFI-derived + QSEE, not OP-TEE" — unverifiable from public material (NDA docs); grade C until a dated public Qualcomm/QuintIQ artifact exists.
5. "U-Boot 6-month cadence" — confirmed by tags (v2026.10 2026-10-05; v2027.01-rc5 2026-12-21); no conflict. TF-A "LTS 2.x, OP-TEE 4.x" — confirmed and dated (§2).

Open questions:
- **No OEM publishes a full boot-chain component manifest or key hierarchy** — searched for VW/BMW/Stellantis/Toyota artifacts; not found in public material. A R155 audit document set would contain it; not obtainable.
- Whether any programme ships an actual Uptane-conformant backend with both director+target repos (only "Uptane-inspired" claims found).
- SOVD update binding: dead until COVESA ships a post-1.0.0 revision.
- ISO 24089 (Uptane's standardization home) full text is paywalled; conformance language unverifiable beyond abstracts.

## Sources

- github.com/ARM-software/arm-trusted-firmware/tags — fetched 2026-12-26 (v2.16.0 2026-11-26; lts-v2.8.53 2026-11-20; lts-v2.10.41; lts-v2.12.19; lts-v2.14.15; signer names/GPG key ids)
- github.com/OP-TEE/optee_os/tags — fetched 2026-12-26 (4.11.0 2026-10-16 → 4.7.0 2025-07-11; Jerome Forissier GPG signature)
- github.com/u-boot/u-boot/tags — fetched 2026-12-26 (v2026.10 2026-10-05; v2027.01-rc5 2026-12-21; no Releases section)
- github.com/nxp-auto-linux (org listing) — fetched 2026-12-26 (26 repos; u-boot branch `release/s32n7_bsp6.0-2026.04`; arm-trusted-firmware pushed 2026-12-18; optee_os/optee_test/pkcs11-hse pushed 2026-09-18; licence label "Other"; auto_yocto_bsp, meta-alb, meta-aa-integration, xen, m7-sample)
- github.com/rauc/rauc/releases — fetched 2026-12-26 (v1.15.2 2026-03-27; v1.15.1 2026-01-05 CVE-2026-34155; v1.15 2025-11-07; Jan Lübbe signatures, expired key)
- uptane.org "Best Practices" v1.1.0 + Uptane spec pages — fetched 2026-12-26 ("Uptane is a standard, and does not have an official distribution or implementation"; reference implementation note)
- github.com/uptane/obsolete-reference-implementation — found via search 2026-12-26 (renamed repo)
- source.android.com/docs/core/ota/ab — cited in census SW-L06-010; used for update_engine A/B mechanism
- Census record SW-L06-010 as recorded in L06, extracted 2026-12-26 — NVIDIA forum, Qualcomm QSEE, AAOS-vs-Fbl split, lock-in formula, device-tree cost claims
- Wave-1 CONSOLIDATION facts reused: SOVD 1.0.0 (2022-06-30) dead; delta/campaign standard absent; NXP S32 lifecycle states (NXP RM, public copy)

## Machine-readable summary
```yaml
id: D51
record: SW-L06-010
artifact: open-source boot-chain assembly (TF-A BL2/BL31 + OP-TEE BL32 + U-Boot) vendored as vendor BSP forks, with A/B update agent (update_engine / RAUC / AUTOSAR Fbl+UCB) under an OEM key hierarchy
owner: Linaro/ARM TF-A maintainers; Pengutronix RAUC; DENX U-Boot community; NXP (production fork family); per-programme OEM for signing infrastructure
buildable: yes
evidence_grade: A
cert_refs_found: [none public for TF-A/OP-TEE/U-Boot; Vector MICROSAR HSM ISO/SAE 21434 cert 2025-06-05 belongs to D52; RAUC CVE-2026-34155 fix 2026-01-05]
licence_model: BSD-3 (TF-A, OP-TEE) + GPL-2.0 (U-Boot) + Apache-2.0 (update_engine, EDK II) + LGPL-2.1 (RAUC), forked with proprietary blobs under vendor licence
adoption_grade: in-production
lock_in: high
open_questions: [no OEM publishes boot-chain manifest or key hierarchy; Uptane-conformant backends unverified; SOVD update binding nonexistent; Qualcomm ABL/QSEE composition not public]
```
