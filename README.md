# makefun-household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Matrix089/makefun-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Matrix089/makefun-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger — a household budget site for a fictional three-person household in Shanghai: a November 2026 dashboard with income, spending, savings rate and budget-vs-actual bars, a full transaction ledger with working filters and an add form, editable monthly budgets, three savings goals you can contribute to, and spending insights comparing October with November. Static files with no build step, nothing loaded over the network, and it works on a desktop and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. To hand the site in the way the bounty grades it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data

Every figure is the household's own record for October and November 2026, held in `app/data.js`: 57 transactions in November and 25 in October, two salaries, six recurring bills and three savings goals. Anything you add in the browser is stored only in that browser (localStorage) and counted on every page.

---

<sub>Entered on [make.fun](https://make.fun/?ref=see70vxv&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
