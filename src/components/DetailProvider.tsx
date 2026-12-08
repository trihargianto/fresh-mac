"use client";

import { createContext, startTransition, useCallback, useContext, useMemo, useState } from "react";
import { appBySlug } from "@/data/apps";
import { AppDetail, MoreInCategory } from "./AppDetail";
import { Modal } from "./Modal";

type DetailContextValue = {
  /** The app whose detail is open, or null. */
  openSlug: string | null;
  openApp: (slug: string) => void;
  closeApp: () => void;
};

const DetailContext = createContext<DetailContextValue | null>(null);

/**
 * App detail lives in page state, not in the address: opening and closing are React transitions,
 * so the icon's <ViewTransition> morph plays both ways.
 */
export function DetailProvider({ children }: { children: React.ReactNode }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openApp = useCallback((slug: string) => startTransition(() => setOpenSlug(slug)), []);
  const closeApp = useCallback(() => startTransition(() => setOpenSlug(null)), []);
  const value = useMemo(() => ({ openSlug, openApp, closeApp }), [openSlug, openApp, closeApp]);
  const app = openSlug ? appBySlug.get(openSlug) : null;

  return (
    <DetailContext.Provider value={value}>
      {children}
      {app && (
        <Modal label={app.name} onClose={closeApp}>
          <AppDetail app={app} key={app.slug} />
          <MoreInCategory app={app} />
        </Modal>
      )}
    </DetailContext.Provider>
  );
}

export function useDetail(): DetailContextValue {
  const value = useContext(DetailContext);
  if (!value) throw new Error("useDetail must be used inside DetailProvider");
  return value;
}
