"use client";

import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";

export function PickButton({ slug }: { slug: string }) {
  const { has, toggle } = usePicks();
  const picked = has(slug);
  return (
    <button type="button" className={`btn btn-lg${picked ? "" : " btn-primary"}`} aria-pressed={picked} onClick={() => toggle(slug)}>
      <Icon name={picked ? "check" : "plus"} />
      {picked ? "On your Mac" : "Add to your Mac"}
    </button>
  );
}
