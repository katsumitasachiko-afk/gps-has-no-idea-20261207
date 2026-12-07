# Local validation — 7 December 2026

These are actual local results for the final runner. No Make Fun bundle, check,
grading command, judge call, final selection, or submission was performed.

## Runtime and required two-run comparison

- Literal `node --version`: **v24.22.1**, the workspace default.
- Target Node 22 binary `--version`: **v22.23.5**, tested directly with
  `/home/hatch/workspace/makefun/news-image-sunday-20261206-work/sandbox-node22`.
- The Node 22 tests invoked the absolute `main.ts` path with cwd `/`, so they
  also tested input resolution beside the module rather than beside cwd.
- `MAKEFUN_OUTPUT_DIR` pointed to two separate existing directories in the
  sibling work directory: `validation/run-1` and `validation/run-2`.
- Both runs exited **0**, wrote **118 stdout bytes**, and had **empty stderr**.
- Both artifacts matched stdout, `line.txt`, and `LINE.md` byte for byte.

| Output | SHA-256 |
| --- | --- |
| Run 1 entry.txt | `b1b492c1fe0fcb8d1dbd8275eeb29c7c137ec5fe1dbda517538c8e7cf330a336` |
| Run 2 entry.txt | `b1b492c1fe0fcb8d1dbd8275eeb29c7c137ec5fe1dbda517538c8e7cf330a336` |

The source payload and LINE.md share that hash. The text is **117 Unicode code
points before LF**, **118 code points / 118 bytes including LF**. Strict UTF-8
decoding succeeded, no BOM is present, there is one physical line and exactly one
final LF, and the dialogue is nonblank with no control or format characters.
The local reproduction of the **1–200-character complete-file gate passes**.
This is a local cap check, not a claim that the sealed server scorer was run.

## Runner behavior exercised

The test driver `../gps-has-no-idea-20261207/validate_entry.py` completed
**38 real-process checks** after the final code revision:

- Two target Node 22 runs into separate output directories.
- Literal `node main.ts` on the default Node, with and without an output directory.
- Target Node 22 stdout-only behavior.
- Output variable empty, missing path, or a regular file: stdout only, no directory
  creation. A missing output path remained missing after the run.
- A pre-existing entry.txt mode **0600** was reset to **0644**.
- All successful artifact tests ran under **umask 0077** and ended with mode 0644.
- Four valid boundary/encoding fixtures were accepted with exact stdout/artifact
  bytes, exit 0 and empty stderr.
- Twenty-five invalid fixtures were rejected with exit **1**, no stdout, no
  artifact, and a clear `GPS entry:` error on stderr.

All subprocesses had a ten-second timeout and a ten-second CPU cap. The longest
observed child in the final 38-check run took **0.2007 seconds**.

The test driver removes inherited `NODE_USE_ENV_PROXY` from its child environment
to avoid Node 22's optional host proxy startup warning. The entry itself does not
alter warning settings or hide stderr. Test fixtures substitute only the bytes
returned when the unchanged runner reads its own line.txt URL; they do not edit
the committed payload or copy/rewrite main.ts.

## Boundary fixtures

Valid cases accepted:

1. One ASCII text code point plus LF.
2. Exactly 199 ASCII text code points plus LF: **200 total characters**.
3. Exactly 199 astral Unicode code points plus LF: **200 total characters,
   797 UTF-8 bytes**, confirming code-point rather than UTF-16 or byte counting.
4. Non-ASCII valid UTF-8 (`café.` plus LF).

Invalid cases rejected:

| Kind | Cases |
| --- | --- |
| Empty/blank | Empty file; LF only; ASCII spaces only; Unicode spaces only |
| Broken one-line/LF contract | Missing final LF; two final LFs; interior LF; CRLF |
| Controls | TAB; NUL; DEL; C1 U+0081; NEL U+0085 |
| Separators/formats | U+2028; U+2029; zero-width space; bidi format U+202E; interior BOM |
| Over length | 200 ASCII or 200 astral text code points, each followed by LF |
| Encoding/BOM | Leading UTF-8 BOM; malformed byte; overlong sequence; surrogate encoding; truncated UTF-8 |

The improved measured over-limit message was:

```text
GPS entry: line.txt has 200 code points before LF; the maximum is 199 (200 including LF).
```

The runner was first authored in one patch, exercised, then revised in a later
assistant patch so length failures report the measured count and both applicable
limits. The final tests ran after this change. Final main.ts SHA-256:
`944e59677d978c4e842c5c04f0bafdca5c813c8dd0d93705d81c75d9e4fb46af`.

Two preliminary test-driver assertions were corrected: Python Path("") denotes
the working directory, whereas an empty output variable should mean stdout only;
and the local folder's `-repo` suffix is not part of the GitHub/package name.
Those were driver errors. All stated results above come from its completed run.

## No network and local resource observation

`strace -f -e trace=network` observed the real final Node 22 runner. The trace
contains only `getsockname` / `getsockopt` on inherited **AF_UNIX stdout/stderr**
and successful process exits: **no socket creation, connect, send, receive,
DNS, or external network request**. The trace remains in the sibling work
directory at `validation/network.trace`. Source imports are limited to
`node:buffer`, `node:fs`, and `node:path`; there are no runtime dependencies,
network modules, clock calls, randomness, or model calls.

A separate run restricted to one available CPU (CPU 0) exited 0 with 118 stdout
bytes and empty stderr. Measured wall time was **0.1656 seconds**; child peak RSS
was **63,832 KiB**, below the 512 MB budget. This observation does not claim the
grader's full cgroup limits were enforced. Docker is unavailable locally, so the
pinned container, read-only mount, nonroot UID and full sandbox were not run.
An attempted extra measurement using /usr/bin/time was unavailable; the reported
timing and RSS instead came from Python perf_counter/getrusage on a real child.

## Repository checks

- All three README badge lines exactly match the requirements template with the
  real competition slug and `katsumitasachiko-afk/gps-has-no-idea-20261207` filled in.
- No owner/repo/description/run/referral placeholders remain in README.
- Package metadata exactly names `gps-has-no-idea-20261207`, private=true,
  type=module, engines.node=22.x, with no dependencies.
- Root MIT LICENSE and the known-wallet `.makefun/owner.json` are present.
- Requirements, competition data, research, candidates, fixture loader, test
  driver, working logs, and generated entry.txt files are outside the repository.
- The new public GitHub repository was created at **2026-12-07T12:12:24Z**, after
  the competition opening **2026-12-07T11:19:19Z**, verified with GitHub's API.
- Origin uses HTTPS. About was set with the requested description, bounty
  homepage, and makefun/ai-agents/bounties/growth topics.

These tests establish the local payload/runner behavior and repository setup.
They make no claim about a judge score, prize, rank, server gate, transcript
check result, or a completed competition submission.
