<div align="center">

# Fresh Mac

**Everything your new Mac needs, in one command.**

Pick the apps and tools you want. Fresh Mac writes the Homebrew command that installs them all.

**[Try it at fresh-mac.vercel.app →](https://fresh-mac.vercel.app/)**

[![CI](https://github.com/trihargianto/fresh-mac/actions/workflows/ci.yml/badge.svg)](https://github.com/trihargianto/fresh-mac/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-black?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-black?logo=typescript)

<img src="docs/screenshots/home.png" alt="Fresh Mac home page: a mix picker and a Terminal window with a ready-to-copy brew install command" width="900">

</div>

## Why

Setting up a new Mac usually means opening twenty download pages, dragging apps into Applications, and forgetting half of them until you need them.

Homebrew fixes that, but only if you already know the token for every app and how casks differ from formulae. Most people don't, and they shouldn't have to.

**Fresh Mac turns "what should I install?" into one line you can paste into Terminal.**

## What it does

- **Start from a mix.** Essentials, Developer, Designer, Student, AI or Minimal. Each one is a ready-made set you can change.
- **Browse 85 apps in 12 categories.** Browsers, terminals, code editors, command line tools, AI, productivity, utilities, communication, media, design, developer tools and security.
- **One command for everything.** Mac apps install as Homebrew casks, command line tools as formulae. Fresh Mac splits them for you.
- **Export a Brewfile.** Download your setup and reinstall it on any Mac with `brew bundle`.
- **Share your setup as a link.** Picks live in the page address and your browser. No account, no sign up.
- **Honest about what Homebrew can't do.** The few apps that aren't on Homebrew are listed as download links, outside the command.
- **Plain words for first-timers.** An optional toggle adds the official Homebrew installer line for a brand-new Mac.

## How it works

Here's what you get for the Developer mix:

```bash
brew install git gh node pnpm ripgrep fzf starship
brew install --cask google-chrome ghostty visual-studio-code raycast rectangle orbstack tableplus
```

And the Brewfile version of the same setup:

```ruby
# Brewfile from Fresh Mac. Run in this folder: brew bundle
brew "git"
brew "gh"
cask "ghostty"
cask "visual-studio-code"
# ...
```

**Fresh Mac never touches your Mac.** It only writes text. Nothing installs until you paste the command into Terminal yourself.

## Run it locally

You need Node.js 22 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/trihargianto/fresh-mac.git
cd fresh-mac
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000). The live site is at [fresh-mac.vercel.app](https://fresh-mac.vercel.app/).

| Script | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build, with category pages generated at build time |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Project structure

```
src/
├── app/
│   ├── page.tsx           # Home: hero, mixes, command and full catalog
│   └── c/[slug]/page.tsx  # One page per category
├── components/            # UI: command block, setup bar, app detail modal, ...
├── data/
│   ├── apps.ts            # The catalog, categories and mixes
│   └── icons.ts           # Where each app icon came from
└── lib/
    ├── command.ts         # brew command and Brewfile generation
    └── picks.ts           # Reading and writing picks from the URL and cookie
public/icons/              # App icons (WebP), each with a source note
```

## Add an app

The whole catalog is one file: [`src/data/apps.ts`](src/data/apps.ts). One app is one line:

```ts
{ slug: "raycast", name: "Raycast", category: "productivity", kind: "cask", token: "raycast", url: "https://www.raycast.com", blurb: "Spotlight replacement with extensions, snippets and a clipboard history.", price: "Free + paid" },
```

- `kind` is `cask` for Mac apps, `formula` for command line tools, or `direct` for apps that aren't on Homebrew.
- `token` must match the real Homebrew name. Check it on [formulae.brew.sh](https://formulae.brew.sh) before opening a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full checklist, including icons.

## Tech

- [Next.js 16](https://nextjs.org) App Router with React 19 and TypeScript
- Plain CSS with flexbox layout, no UI framework
- [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) and [Geist](https://vercel.com/font) via `next/font`
- No backend and no database: picks are stored in the URL, a cookie and `localStorage`

## Credits

App icons come from each project's own assets or from [Simple Icons](https://simpleicons.org) (CC0). Every icon in `public/icons/` has a `.json` file next to it naming its source. Brand marks belong to their owners.

## Disclaimer

Fresh Mac is an independent project. It is not affiliated with, endorsed by or sponsored by Apple or Homebrew. "Mac" is a trademark of Apple Inc.

## License

[MIT](LICENSE) © Tri Hargianto
