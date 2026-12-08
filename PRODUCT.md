# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Everyone setting up a new Mac, including non-technical people. Many have never opened Terminal or heard of Homebrew, so the product has to explain those steps in plain words. Developers are welcome too, but the product must not assume command line knowledge.

## Product Purpose
Fresh Mac helps someone decide what to install on a new Mac and then install it all at once. They pick apps and tools, and the site writes the Homebrew command (or Brewfile) that installs them. Success means a visitor leaves with a working command they understand, pastes it into Terminal, and ends up with the setup they picked.

## Positioning
- One command covers both Mac apps (Homebrew casks) and command line tools (Homebrew formulae).
- The setup can be exported as a Brewfile and reinstalled on any Mac with `brew bundle`.
- Presets (for example Developer, Designer, Student, Minimal) give a ready-made starting set to adjust.
- No account: picks live in the URL and the browser, so a setup can be shared as a link.

## Operating Context
A visitor usually arrives with a brand-new or freshly reset Mac, browses or searches the catalog, copies the command, opens Terminal and pastes it. They may install Homebrew first using the official installer line. Apps that are not on Homebrew (Mac App Store only, for example) are handled as download links outside the command.

## Capabilities and Constraints
- Next.js 16 App Router site. App data lives in `src/data/apps.ts`; command and Brewfile generation in `src/lib/command.ts`.
- Catalog of about 80 apps in 12 categories, each app marked as cask, formula or direct download. Homebrew tokens are checked against formulae.brew.sh.
- App detail as a modal over the current page (state only, no route), and per-category pages (`/c/[slug]`), statically generated.
- Layout uses flexbox, not CSS grid (team rule).
- Planned: app submissions through a form. Deploy target: Vercel.
- Real app icons ship for every app that has one; the few without get a drawn Terminal prompt. Mixes (presets) ship. Monetization is not planned.

## Brand Commitments
- The name is **Fresh Mac** and is decided.
- The site must not look like whatshouldiinstall.com, the reference product it was inspired by. Its card grid and "Best X for Mac →" section links are explicit anti-references. A floating bottom setup bar was later requested by the owner and is kept, drawn in this site's own world (see DESIGN.md). It now also opens the Your Mac popup, which replaced the standalone Your Mac section.
- Not affiliated with Apple or Homebrew; must not imply it is.

## Evidence on Hand
- Real app catalog data with descriptions, prices and open source flags (`src/data/apps.ts`).
- No testimonials, user counts, press or install statistics exist. Do not invent any.

## Product Principles
1. Plain words first: explain Terminal and Homebrew so a non-technical person can finish.
2. The command is the product: always visible, always correct, always copyable.
3. Nothing happens without the visitor running it; the site never changes their Mac.
4. No accounts, no friction: share and save through links and files.
5. Honest catalog: only real install methods, clearly marked when an app is not on Homebrew.
