import { NextResponse } from 'next/server';
import { getRates, RATES_REVALIDATE } from '@/lib/getRates';

// Server-side proxy for live mid-market rates. The client calculator and rates
// board poll this so no third-party FX host is called from the browser.
export const revalidate = RATES_REVALIDATE;

export async function GET() {
  const payload = await getRates();
  return NextResponse.json(payload, {
    headers: {
      // Cache at the edge; allow brief stale serving while revalidating.
      'Cache-Control': `public, s-maxage=${RATES_REVALIDATE}, stale-while-revalidate=86400`,
    },
  });
}
