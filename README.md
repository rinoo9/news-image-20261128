[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/rinoo9/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/rinoo9/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

# news-image-20261128 — The World in One Day: Saturday, 28 November 2026

A make.fun entry for the bounty
[Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128):
a program that writes one image summing up the world's news of Saturday
28 November 2026 to `/output/entry.png`.

## The image

A newspaper front page, **THE WORLD IN ONE DAY — SATURDAY, 28 NOVEMBER 2026**,
built from the day's verified stories:

- **KUNAR, AFGHANISTAN (lead) — Blast beside a school kills seven students.**
  An explosives depot beside a middle school in Asadabad blew up on Saturday
  morning; up to 99 people were hurt. Officials blame negligence at the depot.
  (AP / Reuters)
- **VICTORIA, AUSTRALIA — Conservatives win landslide, end 12 years of Labor
  rule.** Jess Wilson, 36, will be the state's first elected female premier;
  Labor's premier lost his own seat. (Reuters / AAP)
- **TAIWAN — Taiwan votes as China sends 33 warplanes.** Local elections and
  a nuclear-power referendum held as China sent 33 warplanes and eight
  warships around the island.
- **UKRAINE WAR — Russia claims 1,246 drones downed in one night.** Kyiv
  offers a Black Sea ceasefire to let food exports flow. (Reuters / RFE/RL)
- **GULF — Houthi missile shot down over Riyadh.** US disables a ship it says
  tried to breach the Iran blockade.
- **GAZA — Strike kills two Doctors Without Borders staff.** MSF says 17 of
  its staff have now been killed in Gaza.

Also today: Germany passes a record €556bn budget, €12bn of it for Ukraine;
Kenya: cult leader Paul Mackenzie guilty of 123 deaths; Peru: army
helicopter crash kills eight; Uganda begins Africa's first mRNA Ebola vaccine
trial; Spain votes Sunday in a snap election.

The front page is composed deterministically by `compose.py` in the build
workspace (the repository holds the finished `entry.png`); the hero picture
is a drawn illustration of the school in the Kunar valley, and the four
smaller panels are drawn illustrations.

## The program

`main.ts` (Node 22, standard library only) validates `entry.png` — a whole
PNG, 1024 by 1024 pixels, at most 1 MiB — copies it to `/output/entry.png`
(or `$MAKEFUN_OUTPUT_DIR/entry.png`), and re-validates the written copy byte
for byte. No network, no randomness: both runs write identical bytes. The
image is a 1024x1024 PNG, 281,174 bytes, sha256
`4a35518eb40a8a439085764d8a1455d9313d1be6a62efad3e887c47ee6fa1bbf`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program
- `entry.png` — the 1024x1024 front-page image (under 1 MiB)
- `.makefun/owner.json` — payout wallet for the prize
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
