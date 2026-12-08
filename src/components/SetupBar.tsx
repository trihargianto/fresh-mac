"use client";

import { useEffect, useState } from "react";
import { appBySlug } from "@/data/apps";
import { commandLines, planFor } from "@/lib/command";
import { AppIcon } from "./AppIcon";
import { CopyButton } from "./CopyButton";
import { useDetail } from "./DetailProvider";
import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";

/** Command blocks currently mounted; they register themselves so a block swapped in later is still watched. */
const blocks = new Set<Element>();
const listeners = new Set<() => void>();

export function useRegisterCommandBlock(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    blocks.add(el);
    listeners.forEach((l) => l());
    return () => {
      blocks.delete(el);
      listeners.forEach((l) => l());
    };
  }, [ref]);
}

/** True while any full command block is on screen, so the bar never doubles the page's own Copy. */
function useCommandBlockInView() {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    const visible = new Set<Element>();
    const watch = () => {
      observer?.disconnect();
      visible.clear();
      if (!blocks.size) {
        setInView(false);
        return;
      }
      observer = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setInView(visible.size > 0);
      });
      blocks.forEach((b) => observer!.observe(b));
    };
    watch();
    listeners.add(watch);
    return () => {
      listeners.delete(watch);
      observer?.disconnect();
    };
  }, []);

  return inView;
}

/** The id of the Your Mac popup, so any button on the page can open it with popoverTarget. */
export const YOUR_MAC_PANEL = "your-mac";

/** What is on Your Mac: every pick with a remove control, and Clear all. Opens above the floating pill. */
function YourMacPanel({ onToggle }: { onToggle: (open: boolean) => void }) {
  const { picks, toggle, clear } = usePicks();
  const { openApp } = useDetail();
  const mine = picks.map((s) => appBySlug.get(s)!).filter(Boolean);

  return (
    <div
      id={YOUR_MAC_PANEL}
      popover="auto"
      className="panel"
      aria-labelledby="your-mac-title"
      onToggle={(e) => onToggle((e as unknown as ToggleEvent).newState === "open")}
    >
      <header className="panel-head">
        <h2 id="your-mac-title" className="panel-title">
          Your Mac
        </h2>
        <span className="panel-count">
          {mine.length} {mine.length === 1 ? "pick" : "picks"}
        </span>
        {mine.length > 0 && (
          <button type="button" className="btn btn-quiet btn-sm panel-clear" onClick={clear}>
            Clear all
          </button>
        )}
      </header>
      {mine.length ? (
        <ul className="panel-list">
          {mine.map((a) => (
            <li key={a.slug} className="panel-item">
              <AppIcon app={a} size={32} />
              <button
                type="button"
                className="panel-name"
                aria-haspopup="dialog"
                onClick={() => {
                  document.getElementById(YOUR_MAC_PANEL)?.hidePopover();
                  openApp(a.slug);
                }}
              >
                {a.name}
              </button>
              <button type="button" className="panel-remove" aria-label={`Remove ${a.name}`} onClick={() => toggle(a.slug)}>
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel-empty">Nothing picked yet. Choose a mix, or add apps from the lists.</p>
      )}
    </div>
  );
}

/**
 * The floating Your Mac pill, bottom centre: the count and a chevron that opens the picks.
 * Its Copy appears only once the page's own command scrolls away, so one Copy shows at a time.
 */
export function SetupBar() {
  const { picks, ready, shareUrl } = usePicks();
  const commandInView = useCommandBlockInView();
  const [panelOpen, setPanelOpen] = useState(false);
  const lines = commandLines(planFor(picks));

  // Old and shared links to /#your-mac open the popup, since the section it pointed at is gone.
  useEffect(() => {
    const openFromHash = () => {
      const panel = document.getElementById(YOUR_MAC_PANEL);
      if (window.location.hash === `#${YOUR_MAC_PANEL}` && panel && !panel.matches(":popover-open")) panel.showPopover();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const showCopy = picks.length > 0 && !commandInView;

  return (
    <>
      <aside className="setup-bar" data-open={ready} data-copy={showCopy} aria-label="Your Mac" inert={!ready}>
        <button
          type="button"
          className="setup-bar-toggle"
          popoverTarget={YOUR_MAC_PANEL}
          aria-expanded={panelOpen}
          aria-controls={YOUR_MAC_PANEL}
        >
          <span className="setup-bar-title">Your Mac</span>
          <span className="setup-bar-count">
            {picks.length} {picks.length === 1 ? "pick" : "picks"}
          </span>
          <span className="setup-bar-chevron" aria-hidden="true">
            <Icon name="chevron" size={16} />
          </span>
        </button>
        <div className="setup-bar-actions" inert={!showCopy}>
          <CopyButton text={shareUrl} icon="link" ariaLabel="Copy share link" className="btn btn-icon btn-quiet setup-bar-share" />
          <CopyButton
            text={() => lines.join("\n")}
            label="Copy command"
            className="btn btn-primary setup-bar-copy"
            disabled={!lines.length}
          />
        </div>
      </aside>
      <YourMacPanel onToggle={setPanelOpen} />
    </>
  );
}
