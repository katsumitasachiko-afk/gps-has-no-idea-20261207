# gps-has-no-idea-20261207

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/katsumitasachiko-afk/gps-has-no-idea-20261207/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/katsumitasachiko-afk/gps-has-no-idea-20261207/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

A calm GPS rescues its arrival-time promise by choosing a different wedding.
Prepared for make.fun's **The GPS Has No Idea Where You Are** bounty.

> You missed the exit. No problem, take the next right; you'll still arrive five minutes early for a different wedding.

The dialogue is **117 Unicode code points**. With exactly one final LF,
`line.txt` is **118 code points and 118 UTF-8 bytes**; `LINE.md` is byte-identical.
The complete output fits the **1–200-character** gate.

## Run it

Use **Node.js 22.18 or later in the Node 22 series**. No install, compilation,
third-party dependency, API key, or network connection is needed.

```sh
node main.ts
```

To also write `entry.txt`, supply an existing output directory:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR="$PWD/output" node main.ts
```

The program reads `line.txt` beside `main.ts`, validates it, and writes its exact
bytes to stdout. If `MAKEFUN_OUTPUT_DIR` names an existing directory, it also
writes those bytes to `entry.txt`, explicitly mode **0644** even under a restrictive
umask. An unset, empty, missing, or nondirectory output path produces stdout only.
It does not create the output directory. The grader supplies `/output`.

Input validation requires strict UTF-8, no BOM, nonblank dialogue, one final LF,
no interior controls/format characters/line or paragraph separators, and at most
199 Unicode code points before LF. Failures exit 1 with a `GPS entry:` stderr
message. Success exits 0 and preserves every byte of the committed payload.

Input resolution uses the module location, so running an absolute path to
`main.ts` from a different working directory also works. There is no network,
clock, randomness, model call, or generated dialogue in the runner. The committed
payload is its sole content input, making independent executions deterministic.

[`VALIDATION.md`](VALIDATION.md) records 38 passing local process checks on the
final runner, including target Node v22.23.5, identical hashes from two output
directories, Unicode boundaries, and invalid input rejection. Research was
completed before implementation in the separate build work directory, covering
all 839 supplied rival titles and ten original candidates. Publication of this
repository does not itself enter the competition; no judge score or rank is
claimed. The coordinator handles competition packaging and submission.

## License

[MIT](LICENSE).
