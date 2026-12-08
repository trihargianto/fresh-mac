"use client";

import Link from "next/link";
import { useDeferredValue } from "react";
import { apps, appsIn, categories, categoryBySlug, lowerName, type App } from "@/data/apps";
import { AppList } from "./AppRow";
import { Hero } from "./Hero";
import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";

function matches(app: App, q: string) {
  const category = categoryBySlug.get(app.category)?.name ?? "";
  const hay = [app.name, app.blurb, app.token ?? "", category, ...(app.tags ?? [])].join(" ").toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

export function HomeCatalog() {
  const { query, setQuery, edited } = usePicks();
  const q = useDeferredValue(query.trim().toLowerCase());

  if (q) {
    const results = apps.filter((a) => matches(a, q));
    return (
      <section className="section results" aria-labelledby="results-title">
        <header className="section-head">
          <h1 id="results-title" className="section-title">
            Results for “{query.trim()}”
          </h1>
          <p className="section-note">
            {results.length} {results.length === 1 ? "app" : "apps"}
          </p>
          <button type="button" className="btn btn-quiet btn-sm section-action" onClick={() => setQuery("")}>
            Clear search
          </button>
        </header>
        {results.length ? (
          <AppList apps={results} />
        ) : (
          <div className="empty">
            <p>Nothing matches “{query.trim()}”.</p>
            <p className="muted">Try a plainer word, like “notes”, “video”, “passwords” or “browser”.</p>
          </div>
        )}
      </section>
    );
  }

  return (
    <>
      <Hero />
      {edited && <span className="sr-only">Your Mac differs from the mix it started from.</span>}
      <div className="catalog" id="browse">
        <h2 className="catalog-title">Browse every app</h2>
        {categories.map((c) => (
          <section key={c.slug} className="category" id={c.slug} aria-labelledby={`${c.slug}-title`}>
            <header className="category-head">
              <h3 id={`${c.slug}-title`} className="category-title">
                {c.name}
              </h3>
              <p className="category-blurb">{c.blurb}</p>
              <Link href={`/c/${c.slug}`} className="link-arrow">
                All {lowerName(c)}
                <Icon name="arrow" size={14} />
              </Link>
            </header>
            <AppList apps={appsIn(c.slug)} />
          </section>
        ))}
      </div>
    </>
  );
}
