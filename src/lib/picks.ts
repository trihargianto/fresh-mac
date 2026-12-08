import { appBySlug, mixBySlug } from "@/data/apps";

/** Picks and the mix they started from; mix is null for a hand-built list. */
export type PicksState = { picks: string[]; mix: string | null };

/** Cookie the browser keeps in step with its saved picks, so the server can render them on the first paint. */
export const PICKS_COOKIE = "fresh-mac";

export function cleanSlugs(slugs: unknown): string[] {
  if (!Array.isArray(slugs)) return [];
  return [...new Set(slugs.map(String))].filter((s) => appBySlug.has(s));
}

export function sameSet(a: string[], b: string[]) {
  return a.length === b.length && a.every((s) => b.includes(s));
}

/**
 * Picks from a `mix` / `apps` pair, as found in the page address or the cookie.
 * Returns null when neither is present.
 */
export function picksFromParams(mixParam: string | null | undefined, appsParam: string | null | undefined): PicksState | null {
  if (appsParam == null && mixParam == null) return null;
  const mix = mixParam && mixBySlug.has(mixParam) ? mixParam : null;
  const picks = appsParam != null ? cleanSlugs(appsParam.split(",").filter(Boolean)) : mix ? mixBySlug.get(mix)!.apps : [];
  return { picks, mix };
}

/** The query string that describes a state: the mix, plus the apps only when they differ from it. */
export function picksQuery({ picks, mix }: PicksState): string {
  const parts = [];
  if (mix) parts.push(`mix=${mix}`);
  if (!mix || !sameSet(picks, mixBySlug.get(mix)?.apps ?? [])) parts.push(`apps=${picks.join(",")}`);
  return parts.join("&");
}

export function picksFromCookie(value: string | undefined): PicksState | null {
  if (!value) return null;
  const params = new URLSearchParams(value);
  return picksFromParams(params.get("mix"), params.get("apps"));
}
