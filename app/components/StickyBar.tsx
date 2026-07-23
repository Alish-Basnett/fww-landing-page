'use client';

import { stickyRate } from '@/lib/fx';
import { useRates } from './RatesProvider';

export function StickyBar() {
  const { rates } = useRates();

  return (
    <a
      id="fww-sticky"
      href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: '20px',
        transform: 'translate(-50%,140%)',
        zIndex: 80,
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        background: '#141312',
        color: '#fff',
        border: '2px solid var(--color-accent)',
        borderRadius: '16px',
        padding: '12px 14px 12px 20px',
        boxShadow: 'var(--shadow-lg)',
        textDecoration: 'none',
        transition: 'transform .35s cubic-bezier(.2,.8,.2,1)',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '13px' }}>
        <span style={{ width: '7px', height: '7px', background: 'var(--color-accent)', animation: 'fww-blink 1.6s infinite' }} />
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{stickyRate(rates)}</span>
      </span>
      <span style={{ width: '1px', height: '22px', background: 'rgba(243,242,242,.25)' }} />
      <span className="btn btn-primary" style={{ pointerEvents: 'none' }}>
        Send money now →
      </span>
    </a>
  );
}
