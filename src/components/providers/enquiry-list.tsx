"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type EnquiryItem = { id: string; name: string; category: string };

type Ctx = {
  items: EnquiryItem[];
  has: (id: string) => boolean;
  toggle: (item: EnquiryItem) => boolean;
  remove: (id: string) => void;
  clear: () => void;
};

const EnquiryListContext = createContext<Ctx | null>(null);
const KEY = "florevia:enquiry-list";

/** A lightweight "shortlist" of products the visitor wants quoted, persisted in localStorage. */
export function EnquiryListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage after mount
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const has = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  const toggle = useCallback(
    (item: EnquiryItem) => {
      const exists = items.some((i) => i.id === item.id);
      setItems((prev) => (exists ? prev.filter((i) => i.id !== item.id) : [...prev, item]));
      return !exists;
    },
    [items],
  );

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, has, toggle, remove, clear }), [items, has, toggle, remove, clear]);
  return <EnquiryListContext.Provider value={value}>{children}</EnquiryListContext.Provider>;
}

export function useEnquiryList() {
  const ctx = useContext(EnquiryListContext);
  if (!ctx) throw new Error("useEnquiryList must be used inside EnquiryListProvider");
  return ctx;
}
