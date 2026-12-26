# irishupdates

The facts behind the Updates page of [xmr.irish](https://xmr.irish): where Monero's next upgrade stands, with a source for every fact.

Everything is in one file, [`data/updates.json`](data/updates.json). A daily check rewrites it. The site reads it every hour, checks it against the same rules, and keeps the last good version if anything is wrong.

## What is in the file

| Key | What it holds |
| --- | --- |
| `checkedAt` | The time of the newest check the file reflects, UTC |
| `fork` | Whether a fork date is set, and what is known about the fork |
| `head`, `brief`, `stages` | The top of the page: headline, four captions, five stages |
| `story` | Dated steps, oldest first |
| `decisions` | What is chosen (`done`), leaning (`lean`) and `open` |
| `poll`, `activation` | The 9 December poll and its answers on timing |
| `targets`, `meetings` | Dates ahead. `approx` marks a date someone voiced, placed roughly |
| `changes` | Eleven parts of the upgrade, each with its facts and links |
| `strength`, `compare`, `curves` | The numbers on the old and new curves |
| `prs`, `milestone`, `releases`, `repos` | The code: pull requests, releases and what happened where. `prs` holds pull requests only; an issue goes into `changes` or a repository's `state` |
| `messages`, `channels` | Paraphrased developer messages, each with a link to the log |
| `people` | Who is doing what, by public handle |
| `outside` | Statements by agencies, labs, researchers and browsers |
| `ready`, `funding` | Who is ready for the fork, and what is being funded |
| `sources` | Where the facts come from |
| `phases` | The hard forks in order, what each brings, and which one is next |
| `curveText` | The sentences of the section on the curves, and the names of the three curves |
| `drawings` | The words in two small drawings whose state changes: `addresses` and `audits` |
| `protocols` | FCMP++, Seraphis, Jamtis, Carrot and Cuprate: where each stands now, its figures, and for the address schemes the parts of an address and the levels of wallet access |
| `versions` | The current version of the programs that the site names, with the day of its release |
| `sizes` | How much room the chain takes, whole and pruned, in GB |

The last six came later. A file may do without them, but once one is there it stays.

## Rules

- Every fact has a link to where it was said or published. The few without one say what is missing.
- Text is paraphrased, short and plain. No quotes from the channels.
- No fork date or height unless a primary source states it. Dates people voiced are marked as their own estimates.
- Our own counts and readings say so.
- Handles only, as people sign in public.
- Text is plain: Latin letters, no addresses to pay to, and no names of websites but the hosts listed in `scripts/check-core.mjs`.
- While no fork date is set, the label of `fork`, the next fork in `phases` and the `when` of FCMP++, Seraphis, Jamtis and Carrot all begin with "no date set".
- A list may get shorter, but not by more than half at once. This is not asked of messages, meetings, targets, funding and events, which go by themselves.
- Links go only to the hosts listed in `scripts/check-core.mjs`, and at GitHub only to the accounts listed there. A new host or account is added by hand. Until then a fact whose only source is elsewhere stays out, and the run says so.
- A link leads to a page to read, never to a file to save. At hosts where anybody can leave something only some pages count: at `mrelay.p2pool.observer` a message and none of its files, at `repo.getmonero.org` the projects of `monero-project`. At `arxiv.org` and `hexagonmath.org` it is the paper itself, at `libera.monerologs.net` a channel or one of its days. A file that somebody posted in a channel is linked by the message that brought it.
- No link has a question mark with something behind it, but for the link to a comment on a gist.

## Check it

Needs Node 20 or later, nothing to install.

```
node scripts/check.mjs                                   # check the file
node scripts/check.mjs --newer-than 2026-12-25T14:20:00Z # and require a newer check
node scripts/check.mjs --format                          # one record a line, then check
```
