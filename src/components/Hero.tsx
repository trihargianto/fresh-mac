"use client";

import { mixBySlug, mixes } from "@/data/apps";
import { CommandBlock } from "./CommandBlock";
import { usePicks } from "./PicksProvider";

export function Hero() {
  const { mix, edited, chooseMix } = usePicks();
  const active = mix ? mixBySlug.get(mix) : null;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        Everything your new Mac needs, in&nbsp;one&nbsp;command.
      </h1>
      <p className="hero-lead">Start from a mix, change anything you like, then paste one line into Terminal.</p>
      <div className="mixes" role="group" aria-label="Mixes">
        {mixes.map((m) => (
          <button key={m.slug} type="button" className="mix" aria-pressed={m.slug === mix} onClick={() => chooseMix(m.slug)}>
            {m.name}
          </button>
        ))}
      </div>
      <p className="hero-mix" aria-live="polite">
        {active ? (
          <>
            {active.blurb}
            {edited && <span className="hero-edited"> Edited by you.</span>}
          </>
        ) : (
          "Your own mix, built app by app. Add or remove anything below and the command keeps up."
        )}
      </p>
      <CommandBlock />
    </section>
  );
}
