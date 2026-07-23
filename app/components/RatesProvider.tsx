'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { RatesPayload } from '@/lib/fx';

interface RatesContextValue extends RatesPayload {
  /** Human label for the calculator, e.g. "Live · 2026-07-23" or "Indicative rates". */
  liveLabel: string;
  /** Short freshness label for the hero badge, e.g. the ISO date or "just now". */
  updated: string;
}

const RatesContext = createContext<RatesContextValue | null>(null);

function decorate(p: RatesPayload): RatesContextValue {
  return {
    ...p,
    liveLabel: p.live ? `Live · ${p.date}` : 'Indicative rates',
    updated: p.live ? p.date : 'just now',
  };
}

/** How often the client refreshes rates from the server proxy. */
const POLL_MS = 1000 * 60 * 30; // 30 minutes

export function RatesProvider({
  initial,
  children,
}: {
  initial: RatesPayload;
  children: React.ReactNode;
}) {
  const [payload, setPayload] = useState<RatesPayload>(initial);
  const seeded = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/rates', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as RatesPayload;
        if (!cancelled && data?.rates) setPayload(data);
      } catch {
        /* keep the last good payload */
      }
    };
    // Skip the immediate refetch on first mount when the server already gave us
    // live data; otherwise fetch once to upgrade indicative → live.
    if (!seeded.current) {
      seeded.current = true;
      if (!initial.live) void load();
    }
    const id = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [initial.live]);

  return <RatesContext.Provider value={decorate(payload)}>{children}</RatesContext.Provider>;
}

export function useRates(): RatesContextValue {
  const ctx = useContext(RatesContext);
  if (!ctx) throw new Error('useRates must be used within <RatesProvider>');
  return ctx;
}
