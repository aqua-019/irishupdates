# V7 pages

`V7-pages.zip` holds the approved pages of V7 with their sources, for the handoffs -54 and -55 of the site.

- 4,289,645 bytes
- SHA-256 `78f047139895a5d635e5ec2369437930a08780b2f5b327275d65a51de4fde031`

`legality-31/` holds four newer files of the Legality page, for -65: 31 places instead of 21, and the corrected words. They go over the files of the same name in `src/monero/`.

| File | Bytes | SHA-256 |
|---|---|---|
| `40-legal.js` | 9,953 | `fdf8677182828fe9337639c4c321290b19d0052df6ffc92e8953ae21452ea4c0` |
| `41-legal-page.js` | 2,532 | `9fa1a993c362cb4f1ac2560f2dfd482db5a0cbe79acd629e3d58e2b3d7e6ef8d` |
| `globe.json` | 104,002 | `8fc88133cfc66a7242b8c96811b8752e9d2a4b7079ecb5b5044fe00048938e2d` |
| `page.html` | 20,772 | `b544db2627c35c4d2988fbdcaa81ea0c83a47e7d6349254020948732f058bec6` |

`peers/peer-xmrhub.webp` is XMRHUB's site since its relaunch, for -61. It goes over the picture of the same name in `img/`. 29,330 bytes, SHA-256 `151240650540c285773d2af0fada9d48e098319f9e02fe9b6b04d2134f9d1898`.

`V7-sims.zip` holds the 20 other simulators with their sources, approved on 26 Dec 2026, for -68. 34 files that go over the ones of `V7-pages.zip`: 27 new ones in `src/sims/`, and seven that now know them.

- 134,666 bytes
- SHA-256 `caf647dd800f6bba0058e337188deb440ecad467537e6c4ef43a59f201c32223`

This branch has nothing to do with the facts on `main`. It can go once the pages stand in the site's repository.
- `V7-cards.zip`: the pictures of shared links, 1,200 by 630, one for each of 32 pages and 21 simulators, with their titles and lines (`app/scripts/heads.json`) and the script that makes them. For handoff -78.
- `late/`: two pictures of the header when the live numbers are late, on a phone and on a wide screen. Approved on 26 Dec 2026, for -79.
- `home-timeline/`: the river that takes the place of the small timeline on Home. One page that draws itself at every width from 320 px on, and the two pictures that were approved on 27 Dec 2026, on a wide screen and on a phone. The page has 16229 bytes, SHA-256 `780ce7d5b8553f02769c7ac2bc4458a5fb924375a5b6677b3f4898a498f26f63`. For handoff -84.

Three mockups for the small release after V7, approved by Aqua on 28 Dec 2026, for -86 and -87. Each is one page that opens by itself and asks no other server for anything.

- `home-code/`: the card of the code on Home, in the place of the column "Codebase". Two pictures: beside "Community" at 1,440 px, and on a phone.
- `fee-storm/`: the storm behind the ribbon of the mempool. `desktop.jpg` shows it in the real page with the pool at 17, 43, 111 and 390 % of one block, and the moment of a new block; `phone.jpg` at 390 px. `storm.js` is the storm, `ribbon.css` what changes in the ribbon's sheet, and `node build.mjs` puts them into the page. `r2.patch` is what brings the card, the storm and some small repairs into the site's code, tested on its commit 49341e54. `r4.patch` is another change to the same page: a transaction that is looked up opens and is tracked by itself, and has the word TRACKED wherever it is on show. `tracked-pending.jpg` and `tracked-mined.jpg` show it, with made-up data.
- `peers-galaxies/`: Peers as nine galaxies. `scene.js` draws, `data.js` has the words and the address of every planet, `page.html` and `page.js` are the frame, the names and the hands, and `node build.mjs` puts them into the page. Four pictures: all nine, one galaxy, one planet, a phone. `card-peers.jpg` (1,200 by 630), `nx-peers.webp` (1,384 by 300) and `th-peers.webp` (186 by 132) take the place of the site's `cards/peers.jpg`, `nav/nx-peers.webp` and `nav/th-peers.webp`. `r3.patch` is the finished change to the site, against its `main` at `49341e54`, for `git apply`.

| File | Bytes | SHA-256 |
|---|---|---|
| `home-code/home-code.html` | 22,486 | `a966b7e9533f29d40a31287f0eddd017e925cfabe58c515e51e118d00c03cb76` |
| `fee-storm/storm.js` | 21,695 | `001bb5830c2c9b57e85a6643f66485e695ca1c724d27b4ee070cab2db79e0c48` |
| `fee-storm/fee-storm.html` | 29,855 | `4268b95cc98fa2651e7b5863764c6cd4ddb80a60538dca182fd016133c76a85f` |
| `fee-storm/r2.patch` | 104,266 | `e60fc81af12014181ba4c6f3c519e674cb0f38a8c9fa5b32d2fa47eaeffdf4f8` |
| `fee-storm/r4.patch` | 64,708 | `2ed06d0cd2d941591337c4483be5000621cb810688ce821a0ebf2b550e7be76b` |
| `peers-galaxies/data.js` | 8,271 | `8e14b4dee733411a2293de30d9d82f5832bdb13ad8e9e0236ea990e410849b75` |
| `peers-galaxies/scene.js` | 40,030 | `f4aac838f20c0c93248952186f6ffd66c75bf9068628dd1f647f8f928082a3b3` |
| `peers-galaxies/peers-galaxies.html` | 61,944 | `9f37bb5cdd249c2f5b8a22109ab9b9df29214fc47e4fec66cf3a8a9f4c2a6026` |
| `peers-galaxies/r3.patch` | 799,350 | `a48f8d3473e8f1c901202afdfc66d88d33972a24e0fc33309d6780e86804abc7` |
| `peers-galaxies/r3-focus.patch` | 3,058 | `5958f15f3bb9d6f3f581a9b83c92f9afa111ccab5e9c8437ffa2e80e47e19d75` |
