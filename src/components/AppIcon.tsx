import Image from "next/image";
import type { App } from "@/data/apps";
import { iconFor, iconTile } from "@/data/icons";

/**
 * An app's real icon at a fixed size. Bare marks sit on a paper or ink tile so they match
 * full app icons; the few command line tools with no icon get a drawn prompt on ink.
 */
export function AppIcon({ app, size = 44, eager = false }: { app: App; size?: number; eager?: boolean }) {
  const src = iconFor(app.slug);
  const tile = src ? iconTile(app.slug) : "ink";
  return (
    <span className="appicon" data-tile={tile ?? undefined} style={{ "--icon-size": `${size}px` } as React.CSSProperties} aria-hidden="true">
      {src ? (
        // Already a sized 256px WebP, so it skips the image optimizer.
        <Image src={src} alt="" width={256} height={256} unoptimized loading={eager ? "eager" : "lazy"} />
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" focusable="false">
          <path d="M6 8l4 4-4 4M12.5 16.5H18" />
        </svg>
      )}
    </span>
  );
}
