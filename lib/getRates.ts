import 'server-only';
import { INDICATIVE_PAYLOAD, INDICATIVE_RATES, type RatesPayload } from './fx';

// Upstream mid-market source. Fetched server-side so the browser never talks to
// a third-party FX host directly, the response is cached/revalidated by Next,
// and we can fall back cleanly to indicative rates when the upstream is
// unreachable (e.g. a sandbox with a network egress allowlist).
const UPSTREAM = 'https://api.frankfurter.app/latest?from=AUD';

/** How long a fetched quote is considered fresh, in seconds. */
export const RATES_REVALIDATE = 60 * 60 * 6; // 6 hours — mid-market moves slowly enough for indicative display

/**
 * Fetch live mid-market rates against AUD, merged over the indicative baseline.
 * Never throws: on any failure it returns the indicative fallback so the page
 * always renders real numbers.
 */
export async function getRates(): Promise<RatesPayload> {
  try {
    const res = await fetch(UPSTREAM, {
      next: { revalidate: RATES_REVALIDATE },
      headers: { accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const data = (await res.json()) as { date?: string; rates?: Record<string, number> };
    if (!data?.rates) throw new Error('malformed upstream payload');
    return {
      rates: { ...INDICATIVE_RATES, ...data.rates, AUD: 1 },
      date: data.date ?? new Date().toISOString().slice(0, 10),
      live: true,
    };
  } catch {
    return INDICATIVE_PAYLOAD;
  }
}
