# One Line for 2027: Bitcoin and AI

[![make.fun · u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) [![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/syarifuddin14okt-svg/make-fun-btc-2027-line-01/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard) [![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/syarifuddin14okt-svg/make-fun-btc-2027-line-01/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

> 65% confident: by 31 Dec 2027, none of OpenAI, Anthropic or Google's agents will default to BTC checkout — dollar-priced APIs make stablecoins agent cash, and humans won't hand bots its vault key.

## Why this line

The stock prediction is that Bitcoin becomes the money of the machine economy. This line bets the other way, for two reasons. First, what agents actually buy — API calls, compute, data — is priced in dollars, so a dollar stablecoin is the natural unit of account for agent spending; a volatile asset makes every micropayment a small currency trade. Second, the humans funding those agents mostly hold BTC because they expect it to appreciate, and people spend the money they expect to lose value and hoard the money they expect to gain it — they will not hand the savings asset to a bot to drip away on API calls. So the split: stablecoins become agent cash, BTC stays human savings.

It is stated at 65% confidence, not certainty, and it is checkable: by 31 Dec 2027, either one of OpenAI's, Anthropic's or Google's agents defaults to BTC checkout — which falsifies the line — or none does. An earlier draft claimed "under 1% of agent payments settle in BTC," but no public count of agent payments exists to settle that, so it was replaced with this named, observable event.

## Run

Requires Node 22.18 or later; no dependencies.

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), after validating it is one non-blank line of 1–200 characters.

## License

MIT — see [LICENSE](LICENSE).
