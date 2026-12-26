# L2 — ZARC implementation census (lane result, persisted by orchestrator)

Source: lane agent `af85550fbf4fdcc91`, 63 tool uses, completed 2026-12-26. The lane ran as an
`Explore` agent, which has no Write tool, so the findings arrived inline and are recorded here
verbatim-compact by the orchestrator. Paths are relative to `C:\workspace\ZARC`.

## Counts (commands run by the lane)

- `find src -type f -name '*.py' | wc -l` → **578**
- `find src/runtime -type f | wc -l` → **382** (native tree, excluded from the wheel)
- `find tests -name 'test_*.py' | wc -l` → **604**
- `grep -rn '^\s*def test_' tests --include='*.py' | wc -l` → **5216**
- `ls .github/workflows/*.yml | wc -l` → **59**
- `find simulation -name '*.py' | wc -l` → **112**
- Tool catalog: **138** `Tool(...)` entries, **115** executable / **23** not, **13** `ALIASES`,
  11 domains — `verification` 44, `governance` 17, `pipeline` 16, `evidence` 12, `dependencies` 11,
  `architecture` 10, `simulation` 7, `publication` 7, `requirements` 6, `quality` 5, `studio` 3.

## A/B — Runtime and toolchain

- `pyproject.toml:15-16` — name `zarc-engineering`, version `4.0.0`.
- `pyproject.toml:33` — `requires-python = ">=3.10"`.
- `pyproject.toml:11` — build backend pin `setuptools==84.2.1`.
- `pyproject.toml:61` — `license = "Apache-2.0 AND MIT"`.
- `pyproject.toml:73` — exactly ONE console script: `zarc = "engineering.cli:main"`.
- `pyproject.toml:115-117` — installs `engineering*`, `website*`; **excludes** `runtime*`; `namespaces = false`.
- No `requirements.txt`, no `uv.lock` (`ls requirements*.txt uv.lock` → exit 2). Dependency pins live
  in 9 files under `.github/dependencies/`.

## C — CLI

Zero `add_parser` in `src/engineering/cli.py`; it is a *dispatcher* (`cli.py:236-272`) with verbs
`--version` / `-V` / `version`, `list`, `exchange`, `doctor`, plus `DOMAIN COMMAND`.
Exit codes: `0` help; **`2`** for unknown domain/command and for repository-file targets run from an
installed wheel (`cli.py:70`, `:257`, `:268`). Guard: `tests/test_tooling_layout.py:77`
`test_command_routes_and_exit_code`.

## D — Configuration / environment

Only **12** env reads in Python (`os.environ` / `os.getenv`): `GITHUB_REPOSITORY`, `GITHUB_SHA`,
`GITHUB_TOKEN`, `OAIF_ROOT`, `PATH`, `STUDIO_ROOT`, `ZEPHYR_BASE`, `ZARC_COMMONAPI_ISOLATED`,
`ZARC_REQUIRE_COMMONAPI`, `ZARC_NATIVE_PEER_REPORT`, `ZARC_PEER_SOURCE_COMMIT`, plus prefix
`ZARC_COMMONAPI_`. C: `getenv("TMPDIR")` at `src/runtime/core/applications/p01-hpc/test_diagnostic_file.c:12`.
Lab image env: `LAB_VENV`, `LAB_REPO`, `LAB_OUT`, `LAB_PUBLISH`, `ZEPHYR_WORKSPACE`,
`ZEPHYR_SDK_INSTALL_DIR`, `RENODE_HOME`, `LAB_PORTAL_PORT` (`docker/entrypoint.sh:26`), `LAB_RUN`.

## E — Write discipline

`src/engineering/output_policy.py:14-32` is the central policy: relative destinations are anchored
on the repo root, not cwd, and the **only refusal** is a tracked file, or a new file in a tracked
directory. `build/` is the sanctioned untracked output area (`:42` `BUILD_DIRNAME = "build"`),
refusal phrase `"must be under build/"` (`:51`). `os.replace` appears **6** times.
`update_master_task_register.py:140` uses an `O_CREAT|O_EXCL` lock file + `NamedTemporaryFile` +
`fsync` + digest recheck + atomic replace.

## F/G — Guards, CI, deployment

- `tests/test_reuse_coverage.py:243` `test_every_tracked_file_is_licensed` — fails CI on any tracked
  path lacking an SPDX/REUSE annotation; non-vacuity `assertGreater(len(tracked), 2000)`.
- `tests/test_repository_naming.py:16-60` — document/source/directory/toolchain name rules.
- `tests/test_tooling_layout.py:323` — `test_no_assert_statement_remains_under_engineering`.
- `tests/test_distribution_packaging.py` — `BuildBackendAgreementTests`, `PythonFloorContractTests`,
  `DeclaredDependencyAgreementTests`.
- `tests/test_workflow_actions.py:13` (SHA-pin allowance), `:162`
  `test_shared_lock_exists_and_carries_only_exact_pins`.
- `tests/test_verify_source_syntax.py:49` — `test_changed_checkout_refused`.
- Runners: 47× `ubuntu-24.04`, 41× `ubuntu-latest`, 1× `ubuntu-24.04-arm`.
  Python: 49 jobs `'3.12'`/`"3.12"`, 2 jobs `'3.10'`.
- Compose: `docker/compose.yaml` project `zarc-lab`, image `zarc-lab:local`, `ports: "8080:8080"`,
  volumes `lab-out:/lab/out` + `../build/local-lab:/lab/published`.
- Dockerfile: `FROM ubuntu:24.04@sha256:b7521181...`, `EXPOSE 8080`, `CMD ["all"]`, ARGs
  `ZEPHYR_VERSION=v4.2.0`, `ZEPHYR_COMMIT=413b789deb...`, `RENODE_VERSION=1.17.1`,
  `RENODE_SHA256=ac94177678...`, `SOURCE_DATE_EPOCH=0`.

## Three most surprising findings

1. **No linter, formatter, or type checker exists anywhere.**
   `grep -rniE '\b(ruff|mypy|pylint|flake8|pyright|black)\b' .github/workflows .github/dependencies pyproject.toml`
   → exit **1** (no matches); `ls setup.cfg tox.ini .ruff.toml mypy.ini` → all "No such file".
   Quality is enforced by 604 hand-written structural unittest files instead. `py.typed` ships
   (`pyproject.toml:127-128`) with no tool configured to consume it.
2. **`http.server` is the production-adjacent server; all in-repo servers bind loopback.**
   `docker/entrypoint.sh:455` `exec python3 -m http.server "$PORTAL_PORT" --bind 0.0.0.0` is the *only*
   `0.0.0.0` bind — every library server pins `127.0.0.1` (`service_web.py:45`,
   `communication_capture.py:83`, `reference_studio.py:309`, `multi_telemetry.py:236`).
   `service_web.py:70` rejects requests whose `Host` header mismatches. Default ports: **0**
   (ephemeral, 8 occurrences), `8765`×2, `8766`, `8767`, `2000` (CARLA), `8080` (portal),
   `8760` (docs, `src/website/project_pages.py:496`). No FastAPI/Flask/Django; no worker daemon,
   timer or cron.
3. **Zephyr's Python toolchain inside the lab image floats, and the repo documents it as a known
   residual rather than pinning it.** `docker/dockerfile:121` installs
   `-r "${ZEPHYR_WORKSPACE}/zephyr/scripts/requirements.txt"` (unhashed); the comment at `:123-139`
   measures it as 55 entries — only **2** version-pinned, 20 floor-only, 33 unversioned — and
   `pip install -r "${RENODE_HOME}/tests/requirements.txt"` (`:98`) pulls an upstream file too.
   Contrast `build-requirements.txt`, which uses `--require-hashes --only-binary=:all: --no-deps`.
   `dockerfile:176-177` asserts `^west==1.5.0$` and `^cmake==3.27.7$` as build-time literals.
