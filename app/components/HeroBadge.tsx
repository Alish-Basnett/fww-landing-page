'use client';

/*
 * <HeroBadge> — the live-freshness credential pill in the hero. Renders a
 * bezel-glass <Pill> with a pulsing status dot on the shared heartbeat. The
 * "updated" label is real freshness from RatesProvider (live date or "just now").
 */

import { useRates } from './RatesProvider';
import { Pill } from './ui';

export function HeroBadge() {
  const { updated } = useRates();
  return <Pill dot="live">Live mid-market rates · updated {updated}</Pill>;
}
