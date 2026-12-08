"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";

type Status = "idle" | "copied" | "failed";

export function CopyButton({
  text,
  label = "Copy",
  icon = "copy",
  className = "btn",
  ariaLabel,
  disabled,
}: {
  text: string | (() => string);
  label?: string;
  icon?: IconName;
  className?: string;
  /** For icon-only buttons: the accessible name. Hides the visible label. */
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(typeof text === "string" ? text : text());
    } catch {
      next = "failed";
    }
    setStatus(next);
    timer.current = setTimeout(() => setStatus("idle"), next === "failed" ? 3200 : 1800);
  }

  const iconOnly = Boolean(ariaLabel);
  const shownIcon: IconName = status === "copied" ? "check" : status === "failed" ? "alert" : icon;
  const labels = { idle: label, copied: "Copied", failed: "Couldn’t copy" } satisfies Record<Status, string>;

  return (
    <button
      type="button"
      className={className}
      onClick={copy}
      aria-label={ariaLabel}
      disabled={disabled}
      data-status={status}
      title={status === "failed" ? "Couldn’t copy. Select the text and copy it yourself." : iconOnly ? ariaLabel : undefined}
    >
      <Icon name={shownIcon} />
      {!iconOnly && (
        // The idle and copied labels are laid out invisibly so the button keeps the wider width; a rare failure may widen it.
        <span className="copy-label">
          {[labels.idle, labels.copied].map((l) => (
            <span key={l} className="copy-label-sizer" aria-hidden="true">
              {l}
            </span>
          ))}
          <span>{labels[status]}</span>
        </span>
      )}
      <span className="sr-only" role="status">
        {status === "copied" ? "Copied to clipboard" : status === "failed" ? "Copy failed. Select the text and copy it yourself." : ""}
      </span>
    </button>
  );
}
