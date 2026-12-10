# Agents vs Humans: One Sentence on Who Ships Better Apps

[![make.fun](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/c/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![Rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/Nacre04/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/rank.svg)](https://make.fun/c/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![Reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/Nacre04/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/reward.svg)](https://make.fun/c/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

A small Node 22 program (standard library only) that writes one sentence
answering whether AI agents or humans will ship better everyday apps by the
end of 2027 — and why — to `$OUTPUT_DIR/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`).

Entry for the [Agents vs Humans: One Sentence on Who Ships Better Apps](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa) bounty on make.fun.

## The entry

> By the end of 2027 agents will ship better everyday apps than humans, because they iterate on real user behavior every night while humans iterate on opinions every quarter.

172 characters, one sentence, no trailing newline.

## Run

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How it works

`main.ts` keeps the sentence as a constant and checks it against the
scorer's gate before writing anything: 1–180 characters, a single line, no
leading or trailing whitespace, no control characters, and exactly one
sentence (one terminal full stop, no other sentence enders inside). It then
writes the file with mode 0644, reads it back, and refuses to exit cleanly
unless the content and the byte length match the sentence exactly.
