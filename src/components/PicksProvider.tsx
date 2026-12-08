"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { appBySlug, defaultMix, mixBySlug } from "@/data/apps";
import { cleanSlugs, PICKS_COOKIE, picksFromParams, picksQuery, sameSet, type PicksState } from "@/lib/picks";

const STORAGE_KEY = "fresh-mac:v2";

type Notice = { message: string; previous: { picks: string[]; mix: string | null } } | null;

type PicksContextValue = {
  picks: string[];
  /** The mix the picks started from, or null for a hand-built list. */
  mix: string | null;
  /** True when picks differ from the mix they started from. */
  edited: boolean;
  /** False until saved picks from the URL or storage are applied. */
  ready: boolean;
  notice: Notice;
  query: string;
  setQuery: (q: string) => void;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  chooseMix: (slug: string) => void;
  clear: () => void;
  undo: () => void;
  dismissNotice: () => void;
  shareUrl: () => string;
};

const PicksContext = createContext<PicksContextValue | null>(null);
/** Picks the server already read from the address or cookie, shown until the browser loads its own. */
const SeedContext = createContext<PicksState | null>(null);

/** Same order as the server: the page address first, then what this browser saved. */
function readInitial(): PicksState | null {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = picksFromParams(params.get("mix"), params.get("apps"));
  if (fromUrl) return fromUrl;
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (stored) return { picks: cleanSlugs(stored.picks), mix: mixBySlug.has(stored.mix) ? stored.mix : null };
  } catch {
    // ignore broken storage
  }
  return null;
}

export function PicksProvider({ children }: { children: React.ReactNode }) {
  const [picks, setPicks] = useState<string[]>(defaultMix.apps);
  const [mix, setMix] = useState<string | null>(defaultMix.slug);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [query, setQuery] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const initial = readInitial();
    const q = new URLSearchParams(window.location.search).get("q");
    // Reading URL and storage can only happen after hydration.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (initial) {
      setPicks(initial.picks);
      setMix(initial.mix);
    }
    if (q) setQuery(q);
    setLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const query = picksQuery({ picks, mix });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ picks, mix }));
    // Mirrors storage so the server renders these picks on the next visit.
    document.cookie = `${PICKS_COOKIE}=${encodeURIComponent(query)}; path=/; max-age=31536000; samesite=lax`;
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", `/?${query}`);
    }
  }, [picks, mix, loaded]);

  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  const announce = useCallback((message: string, previous: { picks: string[]; mix: string | null }) => {
    clearTimeout(noticeTimer.current);
    setNotice({ message, previous });
    noticeTimer.current = setTimeout(() => setNotice(null), 7000);
  }, []);

  const value = useMemo<PicksContextValue>(() => {
    const mixApps = mix ? mixBySlug.get(mix)?.apps ?? [] : [];
    return {
      picks,
      mix,
      edited: mix !== null && !sameSet(picks, mixApps),
      ready: loaded,
      notice,
      query,
      setQuery,
      has: (slug) => picks.includes(slug),
      toggle: (slug) => {
        if (picks.includes(slug)) {
          announce(`Removed ${appBySlug.get(slug)?.name ?? slug}`, { picks, mix });
          setPicks(picks.filter((s) => s !== slug));
        } else {
          setPicks([...picks, slug]);
        }
      },
      chooseMix: (slug) => {
        const next = mixBySlug.get(slug);
        if (!next || (slug === mix && sameSet(picks, next.apps))) return;
        announce(`Switched to the ${next.name} mix`, { picks, mix });
        setMix(slug);
        setPicks(next.apps);
      },
      clear: () => {
        if (!picks.length) return;
        announce("Cleared your Mac", { picks, mix });
        setPicks([]);
        setMix(null);
      },
      undo: () => {
        if (!notice) return;
        setPicks(notice.previous.picks);
        setMix(notice.previous.mix);
        setNotice(null);
      },
      dismissNotice: () => setNotice(null),
      shareUrl: () => `${window.location.origin}/?${picksQuery({ picks, mix })}`,
    };
  }, [picks, mix, loaded, notice, query, announce]);

  return <PicksContext.Provider value={value}>{children}</PicksContext.Provider>;
}

/** Wraps content the server rendered for known picks, so it matches the first paint. */
export function PicksSeed({ initial, children }: { initial: PicksState; children: React.ReactNode }) {
  return <SeedContext.Provider value={initial}>{children}</SeedContext.Provider>;
}

export function usePicks(): PicksContextValue {
  const ctx = useContext(PicksContext);
  const seed = useContext(SeedContext);
  if (!ctx) throw new Error("usePicks must be used inside PicksProvider");
  if (ctx.ready || !seed) return ctx;
  // Until the browser has read its own picks, show the ones the server rendered.
  const mixApps = seed.mix ? mixBySlug.get(seed.mix)?.apps ?? [] : [];
  return {
    ...ctx,
    // The server already resolved these picks, so seeded content is not waiting on anything.
    ready: true,
    picks: seed.picks,
    mix: seed.mix,
    edited: seed.mix !== null && !sameSet(seed.picks, mixApps),
    has: (slug) => seed.picks.includes(slug),
  };
}
