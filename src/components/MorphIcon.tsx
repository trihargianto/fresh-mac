"use client";

import { ViewTransition } from "react";
import type { App } from "@/data/apps";
import { AppIcon } from "./AppIcon";
import { useDetail } from "./DetailProvider";

/**
 * An app icon that flies into the detail modal and back. A view-transition name must be unique on
 * screen, so while any detail is open, list icons drop their name, and the open app's own icon leaves
 * an empty slot behind: it has lifted into the modal.
 */
export function MorphIcon({ app, size, target = false }: { app: App; size: number; target?: boolean }) {
  const { openSlug } = useDetail();
  const name = `app-icon-${app.slug}`;

  if (target) {
    return (
      <ViewTransition name={name} share="morph" default="none">
        <AppIcon app={app} size={size} eager />
      </ViewTransition>
    );
  }
  if (openSlug === app.slug) {
    return <span className="appicon is-lifted" style={{ "--icon-size": `${size}px` } as React.CSSProperties} aria-hidden="true" />;
  }
  if (openSlug) return <AppIcon app={app} size={size} />;
  return (
    <ViewTransition name={name} share="morph" default="none">
      <AppIcon app={app} size={size} />
    </ViewTransition>
  );
}
