---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/c/[slug]/page.tsx"]
---

# Surface brief: home page (/)

Mode: Operate. Visitor: anyone with a new Mac, many new to Terminal. Job: start from a mix (preset), adjust, copy one Homebrew command. Must keep: live command, app detail as a state-only modal over the page (no route; icon morphs in and back), Your Mac as a popup from the floating pill, Brewfile, Homebrew installer option, tag search reachable from every route, URL + browser saved picks, share link, undo toast, clear all, direct-download links, category routes, #how and #your-mac anchors. Must not resemble whatshouldiinstall.com (3-column card grid, floating dark bottom bar with icons, "Best X for Mac →" section links).

Chosen world: Calm Daylight, after diabrowser.com, pinned by the user ("total redesign using https://www.diabrowser.com/ as reference. The diabrowser site is so clean and simple. Make it like that"). User answers: all calm, no color band; drop posters, use real app icons. Replaces the Streaming Rows world.

## Direction contract

THESIS: Setting up a Mac should feel like a quiet morning: one calm page, a short serif sentence, a Terminal window holding your command, and a black pill that copies it. It refuses the streaming wall, the poster grid and the app-store card grid.

OWN-WORLD: Warm daylight ground #FBFAF6, ink at 85% black, secondary ink #6E6C66, hairlines #E7E4DC, white #FFFFFF windows with a soft offset shadow. Light-weight serif (Source Serif 4 at weight 300, display optical size, tight -0.04em) for every heading; Geist for UI; Geist Mono only inside the command window. Black pill buttons (50px, full radius) for the primary action; quiet text buttons for the rest. Real app icons, bare marks seated on a paper or ink tile. No accent colour; picked state is ink.

STORY: The visitor reads what the page does, sees a mix already chosen and its exact command in a Terminal window, swaps the mix or adds and removes apps from calm lists, then copies the command, saves a Brewfile or shares a link, and reads the three plain steps on pasting it.

FIRST VIEWPORT: Floating white pill nav centred at top (wordmark, search, How it works, Homebrew, Your Mac count). Centred serif headline, one-line lead, mix segmented control, then a white macOS-style Terminal window: icon row and counts of the picked apps, installer switch, command lines; below it the black pill "Copy command" with Brewfile and Share link as quiet buttons. A floating white Your Mac pill sits bottom centre; its chevron opens the picks popup (user request, replacing the standalone Your Mac section). The catalog starts below the fold.

FORM: Dia-style calm product page translated to a working tool; seed: none (pinned) "total redesign using https://www.diabrowser.com/ as reference. The diabrowser site is so clean and simple. Make it like that"

SIGNATURE: Changing the mix or adding an app redraws the command in the window with a soft blur-to-sharp settle (220ms, exponential ease-out); adding an app turns its round add control solid ink. Opening an app (user request) morphs its icon from the row into the detail modal with a View Transition (400ms, slight blur mid-flight), leaving an empty slot behind; closing morphs it back into the row while the sheet exits in 160ms. Fades only under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
