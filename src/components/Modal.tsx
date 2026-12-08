"use client";

import { useEffect, useRef, ViewTransition } from "react";
import { Icon } from "./Icon";

/** Elements behind the sheet that go inert while it is open. */
const BEHIND = ["#main", ".topnav", ".footer", ".setup-bar"];

/**
 * The app detail sheet. Escape, the backdrop and the close button all close it. Its entrance and exit
 * run as view transition classes, so they play in the same transition as the icon morph.
 */
export function Modal({ children, label, onClose }: { children: React.ReactNode; label: string; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const behind = BEHIND.flatMap((s) => [...document.querySelectorAll<HTMLElement>(s)]);
    behind.forEach((el) => (el.inert = true));
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbar}px`;
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      behind.forEach((el) => (el.inert = false));
      root.style.overflow = "";
      root.style.paddingRight = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal">
      <ViewTransition enter="modal-fade" exit="modal-fade" default="none">
        <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      </ViewTransition>
      <ViewTransition enter="modal-sheet" exit="modal-sheet" default="none">
        <div className="modal-sheet" role="dialog" aria-modal="true" aria-label={label}>
          <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={16} />
          </button>
          {children}
        </div>
      </ViewTransition>
    </div>
  );
}
