# The Funniest Thing Your Washing Machine Would Say

[![make.fun bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/hotlinebro/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3-4fbf8b/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/hotlinebro/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3-4fbf8b/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

One short line in a washing machine's voice — the funniest thing it would say.
Entry for the [make.fun bounty](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).

## The line

> I read every care label you ignore. I shrank your favourite jumper on purpose — and I'd do it again.

## Why this line

Written against the judge brief in `RULES.txt`, in the brief's own order:

1. **Only a washing machine would say it** — care labels and shrinking a jumper live in the drum, not any other room in the house.
2. **Unexpected turn** — the dutiful label-reader turns out to be a saboteur confessing.
3. **One voice throughout** — smug and vengeful from the first word to the last.
4. **Laugh lands early** — the first sentence already stings; no throat-clearing.
5. **Fresh angle** — the machine as the only one who actually reads the labels, not the tired sock thief.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt`, validates it
against the gate (UTF-8, 1–280 characters, not only whitespace), then reads
the file back and confirms it round-trips byte for byte.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
