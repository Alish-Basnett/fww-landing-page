'use client';

import { useState } from 'react';
import { DEFAULT_BANK_MARGIN, savingsBreakdown } from '@/lib/fx';

export function SavingsSlider() {
  const [amount, setAmount] = useState(20000);
  const { bankCost, ourCost, keep, ourBarWidth } = savingsBreakdown(amount, DEFAULT_BANK_MARGIN);
  const formatted = new Intl.NumberFormat('en-AU').format(amount);

  return (
    <div
      data-reveal
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px,380px) 1fr',
        gap: '56px',
        alignItems: 'start',
      }}
    >
      <div>
        <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--color-neutral-600)', marginBottom: '8px' }}>
          You transfer
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '44px', fontWeight: 800, letterSpacing: '-.02em', fontVariantNumeric: 'tabular-nums', marginBottom: '14px' }}>
          A${formatted}
        </div>
        <input
          type="range"
          min={1000}
          max={250000}
          step={1000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label="Transfer amount in Australian dollars"
          style={{ width: '100%', cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-neutral-500)', marginTop: '6px' }}>
          <span>A$1,000</span>
          <span>A$250,000</span>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '22px' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
            <span style={{ fontWeight: 600 }}>Typical bank cost</span>
            <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--color-neutral-700)' }}>{bankCost}</span>
          </div>
          <div style={{ height: '22px', background: 'var(--color-neutral-200)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '100%', background: 'var(--color-neutral-500)', transition: 'width .4s ease' }} />
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-accent-700)' }}>Forex Worldwide cost</span>
            <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--color-accent-700)' }}>{ourCost}</span>
          </div>
          <div style={{ height: '22px', background: 'var(--color-accent-100)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: ourBarWidth, background: 'var(--color-accent)', transition: 'width .4s ease' }} />
          </div>
        </div>
        <div style={{ borderTop: '2px solid var(--color-text)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700 }}>You keep</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '34px', fontWeight: 800, color: 'var(--color-accent-600)', fontVariantNumeric: 'tabular-nums' }}>
            {keep}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-neutral-500)' }}>
          Illustrative only, based on a {DEFAULT_BANK_MARGIN}% typical bank margin + A$25 fee vs our 0.5% margin.
          Get a live quote for your exact rate.
        </p>
      </div>
    </div>
  );
}
