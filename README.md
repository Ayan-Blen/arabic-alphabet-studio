# mini-apps
Small personal web apps, hosted free on GitHub Pages.

Home page: https://ayan-blen.github.io/mini-apps/

| App | Folder | Address |
|---|---|---|
| Arabic Alphabet Studio | `arabic/` | https://ayan-blen.github.io/mini-apps/arabic/ |
| Dukhoon & Bakhoor Studio | `bakhoor/` | https://ayan-blen.github.io/mini-apps/bakhoor/ |

## How it is organised
- Each app lives in its own folder with an `index.html`. The folder name becomes part of its address.
- The home page (`index.html` at the top) lists the apps. To add one, add a line to the `APPS` list in that file.
- `.nojekyll` tells GitHub Pages to serve the files exactly as they are.

## Rules for every app
- Apps run entirely in the browser. No passwords, API keys or personal data in this repository: it is public.
- All apps here share one browser storage area (the `ayan-blen.github.io` site). Each app must save under its own key prefix, for example `aas.` for Arabic Alphabet Studio and `dbs_` for Dukhoon & Bakhoor Studio, so apps never overwrite each other's data.
