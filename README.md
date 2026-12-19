# iban-checksum-validator

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ascsy/iban-checksum-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ascsy/iban-checksum-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Fast bulk IBAN checksum validation in Node: one pass over the input bytes with a value table (space, digit, letter, other), streaming the mod-97 remainder of the rearranged IBAN — the tail characters accumulate as they arrive and the first four characters merge in at the end of the line — and writing answers straight into a preallocated buffer. Lines whose answer is already settled skip to the next newline with a native search. Reads `/input/<id>.in`, writes one `<CC> VALID` / `<CC> INVALID` line per input line to `/output/<id>.out`.

## Run it

```sh
node main.ts
```

Verified against the kit's three public examples (including the ~95,000-line practice test) and about 12,000 generated lines — valid IBANs in several layouts, one-error mutations, and junk with punctuation, non-ASCII letters, empty and spaces-only lines — against a reference implementation of the brief's rule.

---

<sub>Entered on [make.fun](https://make.fun/?ref=q38dbx4f&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
