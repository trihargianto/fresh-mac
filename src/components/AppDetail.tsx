"use client";

import { appsIn, categoryBySlug, lowerName, type App } from "@/data/apps";
import { appCommand } from "@/lib/command";
import { AppIcon } from "./AppIcon";
import { CopyButton } from "./CopyButton";
import { useDetail } from "./DetailProvider";
import { Icon } from "./Icon";
import { MorphIcon } from "./MorphIcon";
import { PickButton } from "./PickButton";

const kindName = { formula: "Command line tool", cask: "App", direct: "Download only" } as const;

/**
 * Everything about one app: icon, name, facts, Add, and its own install command.
 * Shown in the detail modal; its icon is the morph target.
 */
export function AppDetail({ app }: { app: App }) {
  const cmd = appCommand(app);
  const host = new URL(app.url).hostname.replace(/^www\./, "");
  const titleId = `app-title-${app.slug}`;

  return (
    <article className="detail is-modal" aria-labelledby={titleId}>
      <MorphIcon app={app} size={96} target />
      <div className="detail-copy">
        <h1 id={titleId} className="page-title">
          {app.name}
        </h1>
        <p className="page-blurb">{app.blurb}</p>
        <dl className="facts">
          <div>
            <dt>Type</dt>
            <dd>{kindName[app.kind]}</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{app.price}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>{app.openSource ? "Open source" : "Closed source"}</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              <a href={app.url} target="_blank" rel="noreferrer">
                {host}
                <Icon name="external" size={12} />
              </a>
            </dd>
          </div>
        </dl>
        <div className="detail-actions">
          <PickButton slug={app.slug} />
        </div>
        {cmd ? (
          <div className="command is-compact">
            <div className="window">
              <div className="window-bar" aria-hidden="true">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="window-name">Terminal</span>
              </div>
              <div className="window-body">
                <h2 className="command-title">Install only {app.name}</h2>
                <pre className="command-lines" tabIndex={0} aria-label={`Install command for ${app.name}`}>
                  <code className="command-code">
                    <span className="command-prompt" aria-hidden="true">
                      $
                    </span>
                    <span className="command-text">{cmd}</span>
                  </code>
                </pre>
              </div>
            </div>
            <div className="command-actions">
              <CopyButton text={cmd} label="Copy" className="btn btn-quiet" />
            </div>
          </div>
        ) : (
          <div className="direct-note">
            <h2 className="command-title">Not on Homebrew</h2>
            <p className="muted">Download {app.name} from its website or the Mac App Store. The command leaves it out.</p>
            <a className="link-arrow" href={app.url} target="_blank" rel="noreferrer">
              Get {app.name}
              <Icon name="external" size={14} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

/** Other apps in the same category, as small linked icons. */
export function MoreInCategory({ app }: { app: App }) {
  const category = categoryBySlug.get(app.category)!;
  const related = appsIn(app.category).filter((a) => a.slug !== app.slug);
  const { openApp } = useDetail();
  if (!related.length) return null;
  return (
    <nav className="more" aria-label={`More ${lowerName(category)}`}>
      <h2 className="more-title">More {lowerName(category)}</h2>
      <ul className="more-list">
        {related.map((a) => (
          <li key={a.slug}>
            <button type="button" className="more-item" onClick={() => openApp(a.slug)}>
              <AppIcon app={a} size={40} />
              <span>{a.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
