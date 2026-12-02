# mini-apps
Small personal web apps, hosted free on GitHub Pages.

Home page: https://ayan-blen.github.io/mini-apps/

| App | Folder | Address |
|---|---|---|
| Arabic Alphabet Studio | `arabic/` | https://ayan-blen.github.io/mini-apps/arabic/ |
| Dukhoon & Bakhoor Studio | `bakhoor/` | https://ayan-blen.github.io/mini-apps/bakhoor/ |
| Business Statistics | `business-statistics/` | https://ayan-blen.github.io/mini-apps/business-statistics/ |

## How it is organised
- Each app lives in its own folder with an `index.html`. The folder name becomes part of its address.
- The home page (`index.html` at the top) lists the apps. To add one, add a line to the `APPS` list in that file.
- `.nojekyll` tells GitHub Pages to serve the files exactly as they are.

## Rules for every app
- Apps run entirely in the browser. No passwords, API keys or personal data in this repository: it is public.
- All apps here share one browser storage area (the `ayan-blen.github.io` site). Each app must save under its own key prefix, for example `aas.` for Arabic Alphabet Studio, `dbs_` for Dukhoon & Bakhoor Studio and `ibs2e-` for Business Statistics, so apps never overwrite each other's data.

## Business Statistics
- Course content adapted from *Introductory Business Statistics 2e* by Alexander Holmes, Barbara Illowsky and Susan Dean, published by OpenStax at Rice University under CC BY 4.0 (https://openstax.org/details/books/introductory-business-statistics-2e). Not made or endorsed by OpenStax or Rice University; the attribution footer in the app must stay.
- `index.html` is the engine; `chapters/ch1.js` to `ch13.js` hold the skills; `explain2.js`, `charts.js`, `why.js`, `cards.js` and `activities.js` hold explanation layout, charts, why prompts, reference cards and applied activities; `stats.js` holds the statistics functions.
- Progress is saved in this browser under `ibs2e-course-v2`. Use Progress, then "Save progress to a file" and "Load progress from a file" to move it between devices or from the Claude-hosted copy.
