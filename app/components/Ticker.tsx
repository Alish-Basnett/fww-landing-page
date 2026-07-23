'use client';

import { buildTicker } from '@/lib/fx';
import { useRates } from './RatesProvider';

export function Ticker() {
  const { rates } = useRates();
  const items = buildTicker(rates);
  const loop = [...items, ...items]; // duplicate for a seamless -50% marquee

  return (
    <div
      aria-hidden="true"
      style={{
        background: '#141312',
        color: '#f3f2f2',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        fontSize: '12.5px',
        letterSpacing: '.03em',
        borderBottom: '2px solid var(--color-accent)',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          animation: 'fww-ticker 46s linear infinite',
          padding: '9px 0',
        }}
      >
        {loop.map((t, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              gap: '9px',
              alignItems: 'baseline',
              padding: '0 24px',
              borderRight: '1px solid rgba(243,242,242,.16)',
            }}
          >
            <span style={{ fontWeight: 700 }}>{t.pair}</span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>{t.rate}</span>
            <span style={{ fontVariantNumeric: 'tabular-nums', color: t.color, fontWeight: 600 }}>
              {t.delta}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
