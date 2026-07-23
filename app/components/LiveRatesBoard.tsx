'use client';

import { buildBoard } from '@/lib/fx';
import { useRates } from './RatesProvider';

export function LiveRatesBoard() {
  const { rates } = useRates();
  const board = buildBoard(rates);

  return (
    <div
      data-reveal
      style={{
        border: '2px solid var(--color-text)',
        borderRadius: '16px',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
      }}
    >
      {board.map((r) => (
        <div
          key={r.pair}
          data-board-row
          style={{
            padding: '22px 24px',
            borderRight: '1px solid var(--color-divider)',
            borderBottom: '1px solid var(--color-divider)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 700, letterSpacing: '.02em' }}>
              {r.pair}
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, fontVariantNumeric: 'tabular-nums', letterSpacing: '-.01em', marginTop: '2px' }}>
              {r.rate}
            </div>
            <div style={{ fontSize: '12px', fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: r.color }}>
              {r.delta}
            </div>
          </div>
          <svg width="72" height="40" viewBox="0 0 72 40" fill="none" style={{ flex: 'none' }} aria-hidden="true">
            <path d={r.spark} stroke={r.color} strokeWidth={2} strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}
