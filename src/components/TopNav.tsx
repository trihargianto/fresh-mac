"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apps } from "@/data/apps";
import { Icon } from "./Icon";
import { usePicks } from "./PicksProvider";
import { YOUR_MAC_PANEL } from "./SetupBar";

export function TopNav() {
  const { picks, query, setQuery, ready } = usePicks();
  const pathname = usePathname();
  const router = useRouter();

  function onSearch(value: string) {
    setQuery(value);
    if (pathname !== "/" && value.trim()) router.push(`/?q=${encodeURIComponent(value.trim())}`);
    else if (pathname === "/") window.scrollTo({ top: 0 });
  }

  return (
    <header className="topnav">
      <div className="topnav-pill">
        <Link href="/" className="wordmark" onClick={() => setQuery("")}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
            <path d="M10 2.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Zm0 0c-2 2.2-3 4.7-3 7.5s1 5.3 3 7.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          Fresh Mac
        </Link>
        <label className="topnav-search">
          <Icon name="search" size={15} />
          <input
            type="search"
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={`Search ${apps.length} apps`}
            aria-label="Search apps and tools"
          />
        </label>
        <nav className="topnav-links" aria-label="Main">
          <Link href="/#how">How it works</Link>
          <a href="https://brew.sh" target="_blank" rel="noreferrer">
            Homebrew
          </a>
        </nav>
        <button type="button" className="topnav-count" popoverTarget={YOUR_MAC_PANEL} aria-label={`Your Mac, ${picks.length} picks`}>
          Your Mac
          <span>{ready ? picks.length : "–"}</span>
        </button>
      </div>
    </header>
  );
}
