# Contributing to Fresh Mac

Thanks for helping. The most useful contribution is a good app that's missing from the catalog, so that's what this guide covers first.

## Suggest an app

Not up for a PR? [Open an app request](https://github.com/trihargianto/fresh-mac/issues/new?template=app-request.yml) with the name, website and Homebrew token. That's enough.

## Add an app yourself

### 1. Check the Homebrew token

Search [formulae.brew.sh](https://formulae.brew.sh) and copy the exact token. A wrong token breaks the whole command for everyone who picks that app, so this step matters most.

- Mac app with a window → cask (`brew install --cask <token>`)
- Command line tool → formula (`brew install <token>`)
- Not on Homebrew at all → `direct`, and it shows up as a download link instead

### 2. Add one line to `src/data/apps.ts`

Put it in the right category block:

```ts
{ slug: "maccy", name: "Maccy", category: "utilities", kind: "cask", token: "maccy", url: "https://maccy.app", blurb: "Lightweight clipboard manager.", price: "Free", openSource: true },
```

| Field | Notes |
| --- | --- |
| `slug` | Lowercase, dashes, unique. Also the icon file name. |
| `category` | One of the slugs in `categories` at the top of the file. |
| `kind` | `cask`, `formula` or `direct`. |
| `token` | The Homebrew token. Leave it out for `direct`. |
| `blurb` | One short sentence, written for someone who has never heard of the app. |
| `price` | `Free`, `Paid`, `Free + paid` or `Subscription`. |
| `openSource` | Only if the source is actually public. |
| `tags` | Optional extra search words, like `["clipboard"]`. |

### 3. Add an icon (optional)

Drop a 256px WebP at `public/icons/<slug>.webp`, plus a `<slug>.webp.json` that names where it came from. Use the app's official icon or [Simple Icons](https://simpleicons.org). Apps without an icon get a drawn Terminal prompt, which is fine.

### 4. Check it

```bash
pnpm install
pnpm lint
pnpm build
pnpm dev
```

Open the app in the catalog, add it, and make sure the command looks right.

## What we won't merge

- Apps that only install through a script piped from an unknown site.
- Tokens copied from memory without checking formulae.brew.sh.
- Made-up stats, reviews or rankings. The catalog stays honest.

## Code changes

Bug fixes and UI improvements are welcome. For anything bigger than a small fix, open an issue first so we can agree on the approach. Layout uses flexbox, not CSS grid. `DESIGN.md` and `PRODUCT.md` describe the look and the product rules.
