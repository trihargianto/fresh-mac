"use client";

import type { App } from "@/data/apps";
import { useDetail } from "./DetailProvider";
import { MorphIcon } from "./MorphIcon";
import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";

const kindLabel = { cask: "App", formula: "Command line tool", direct: "Download only" } as const;

/** One app in a list: icon, name, one line, and a round add control on the right. */
export function AppRow({ app }: { app: App }) {
  const { has, toggle } = usePicks();
  const { openApp } = useDetail();
  const picked = has(app.slug);
  const meta = [kindLabel[app.kind], app.price, app.openSource ? "Open source" : null].filter(Boolean).join(" · ");

  return (
    <li className={`app${picked ? " is-picked" : ""}`}>
      <button type="button" className="app-icon-link" tabIndex={-1} aria-hidden="true" onClick={() => openApp(app.slug)}>
        <MorphIcon app={app} size={44} />
      </button>
      <div className="app-text">
        <button type="button" className="app-name" aria-haspopup="dialog" onClick={() => openApp(app.slug)}>
          {app.name}
        </button>
        <p className="app-blurb">{app.blurb}</p>
        <p className="app-meta">{meta}</p>
      </div>
      <button
        type="button"
        className="add"
        aria-pressed={picked}
        aria-label={picked ? `Remove ${app.name} from your Mac` : `Add ${app.name} to your Mac`}
        onClick={() => toggle(app.slug)}
      >
        <Icon name={picked ? "check" : "plus"} size={16} />
      </button>
    </li>
  );
}

/** A list of app rows, two across on wide screens. */
export function AppList({ apps }: { apps: App[] }) {
  return (
    <ul className="apps">
      {apps.map((a) => (
        <AppRow key={a.slug} app={a} />
      ))}
    </ul>
  );
}
