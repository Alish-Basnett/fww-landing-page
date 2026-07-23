'use client';

import { useRates } from './RatesProvider';

export function HeroBadge() {
  const { updated } = useRates();
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '9px',
        border: '1.5px solid var(--color-divider)',
        borderRadius: '999px',
        padding: '7px 16px',
        marginBottom: '26px',
        fontSize: '12px',
        fontWeight: 600,
        letterSpacing: '.04em',
      }}
    >
      <span style={{ position: 'relative', width: '8px', height: '8px' }}>
        <span style={{ position: 'absolute', inset: 0, background: 'var(--color-accent)' }} />
        <span style={{ position: 'absolute', inset: 0, background: 'var(--color-accent)', animation: 'fww-ring 1.8s ease-out infinite' }} />
      </span>
      Live mid-market rates · updated {updated}
    </div>
  );
}
