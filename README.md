# What Your Empty Mug Texts You at 3 PM

[![make.fun · u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/sura19/emptymug-entry/rank.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/sura19/emptymug-entry/reward.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)

Entry for the make.fun bounty "What Your Empty Mug Texts You at 3 PM": one
short text message, written in the first person by an empty desk mug to its
drinker at 3 PM, begging for an afternoon refill.

The mug has been empty so long that a spider has moved in, hung tiny
curtains, and is measuring for a couch — so the refill request comes with a
deadline: before he signs the lease.

## Run

Node 22 (the grader's runtime; standard library only, no network):

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out.txt   # optional output path override, for local tests
```

The output is a single line of UTF-8 text, well inside the 160-character
gate, with no trailing newline. Running it twice produces byte-identical
output.
