"use client";

import { useRef, useState } from "react";
import { brewfile, commandLines, HOMEBREW_INSTALL, planFor, summary, type Plan } from "@/lib/command";
import { AppIcon } from "./AppIcon";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";
import { useRegisterCommandBlock, YOUR_MAC_PANEL } from "./SetupBar";

/** One displayed command: a plain-words label (never copied) and the line split for styling. */
type DisplayLine = { label: string; prefix: string; items: string[] };

function displayLines(plan: Plan, withBrew: boolean): DisplayLine[] {
  const out: DisplayLine[] = [];
  if (withBrew) out.push({ label: "Homebrew itself", prefix: "", items: [] });
  const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  if (plan.formulae.length)
    out.push({ label: count(plan.formulae.length, "command line tool", "command line tools"), prefix: "brew install", items: plan.formulae.map((a) => a.token!) });
  if (plan.casks.length)
    out.push({ label: count(plan.casks.length, "app", "apps"), prefix: "brew install --cask", items: plan.casks.map((a) => a.token!) });
  return out;
}

/** The installer URL may only wrap after a slash, so `install.sh)"` never ends up alone on a line. */
function InstallerText() {
  const parts = HOMEBREW_INSTALL.split("/");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <>
              /<wbr />
            </>
          )}
        </span>
      ))}
    </>
  );
}

export function CommandBlock({ compact = false }: { compact?: boolean }) {
  const { picks, mix, ready, shareUrl } = usePicks();
  const [withBrew, setWithBrew] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useRegisterCommandBlock(root);
  const plan = planFor(picks);
  const lines = commandLines(plan, withBrew);
  const shown = displayLines(plan, withBrew);
  const hasBrewApps = plan.formulae.length + plan.casks.length > 0;

  function downloadBrewfile() {
    const blob = new Blob([brewfile(plan)], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Brewfile";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const icons = plan.picked.slice(0, 7);
  const more = plan.picked.length - icons.length;
  // Re-keys the lines only when the mix or the installer switch changes, so the settle plays on those
  // occasional swaps and never on each add or remove, which people do many times in a row.
  const linesKey = `${mix ?? "own"}:${withBrew}`;

  return (
    <div ref={root} className={`command${compact ? " is-compact" : ""}`} aria-busy={!ready}>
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
          <div className="command-head">
            <div className="command-heading">
              <h2 className="command-title">Paste this into Terminal</h2>
              <span className="command-summary" aria-live="polite">
                {ready ? summary(plan) : "Loading your picks"}
              </span>
            </div>
            {!compact && icons.length > 0 && (
              <button type="button" className="command-icons" popoverTarget={YOUR_MAC_PANEL} aria-label={`See your ${plan.picked.length} picks`}>
                {icons.map((a) => (
                  <AppIcon key={a.slug} app={a} size={28} eager />
                ))}
                {more > 0 && <span className="command-more">+{more}</span>}
              </button>
            )}
          </div>
          <pre key={linesKey} className={`command-lines${ready ? "" : " is-loading"}`} tabIndex={0} aria-label="Install command">
            {shown.length ? (
              shown.map((l) => (
                <span key={l.label} className="command-line">
                  {/* A label for people, not for the shell: zsh errors on a pasted # line, so it is never copied.
                      With one line the summary above already says it. */}
                  {shown.length > 1 && (
                    <span className="command-label" aria-hidden="true">
                      {l.label}
                    </span>
                  )}
                  <code className="command-code">
                    <span className="command-prompt" aria-hidden="true">
                      $
                    </span>
                    <span className="command-text">
                      {l.prefix ? (
                        <>
                          <span className="command-verb">{l.prefix}</span>
                          {/* A package name never breaks at its hyphens; lines wrap only between names. */}
                          {l.items.map((item) => (
                            <span key={item}>
                              {" "}
                              <span className="command-item">{item}</span>
                            </span>
                          ))}
                        </>
                      ) : (
                        <span className="command-verb">
                          <InstallerText />
                        </span>
                      )}
                    </span>
                  </code>
                </span>
              ))
            ) : (
              <span className="command-empty">Nothing on your Mac yet. Choose a mix or add apps below.</span>
            )}
          </pre>
          <label className="switch">
            <input type="checkbox" role="switch" checked={withBrew} onChange={(e) => setWithBrew(e.target.checked)} />
            <span className="switch-track" aria-hidden="true" />
            <span>
              Include the Homebrew installer <span className="switch-hint">first time on this Mac</span>
            </span>
          </label>
          {plan.direct.length > 0 && (
            <p className="command-direct">
              <span>Not on Homebrew, download yourself:</span>
              {plan.direct.map((a) => (
                <a key={a.slug} href={a.url} target="_blank" rel="noreferrer">
                  {a.name}
                  <Icon name="external" size={12} />
                </a>
              ))}
            </p>
          )}
        </div>
      </div>
      <div className="command-actions">
        <CopyButton
          text={() => lines.join("\n")}
          label="Copy command"
          className="btn btn-primary btn-lg command-copy"
          disabled={!lines.length}
        />
        <button type="button" className="btn btn-quiet btn-lg" onClick={downloadBrewfile} disabled={!hasBrewApps}>
          <Icon name="download" />
          Brewfile
        </button>
        <CopyButton text={shareUrl} icon="link" label="Share link" className="btn btn-quiet btn-lg" disabled={!picks.length} />
      </div>
    </div>
  );
}
