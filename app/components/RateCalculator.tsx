'use client';

import { useState } from 'react';
import {
  currencyOptions,
  DEFAULT_BANK_MARGIN,
  parseAmount,
  quote,
  BANK_FEE,
  FEE_FREE_OVER,
  OUR_MARGIN,
} from '@/lib/fx';
import { useRates } from './RatesProvider';
import { SwapIcon } from './icons';

const label: React.CSSProperties = {
  display: 'block',
  fontSize: '12px',
  fontWeight: 600,
  letterSpacing: '.08em',
  textTransform: 'uppercase',
  color: 'var(--color-neutral-600)',
  marginBottom: '6px',
};

export function RateCalculator() {
  const { rates, liveLabel } = useRates();
  const [amount, setAmount] = useState('10,000');
  const [from, setFrom] = useState('AUD');
  const [to, setTo] = useState('USD');

  const options = currencyOptions(rates);
  const { result, rateLine, bankReceive, savings } = quote(
    parseAmount(amount),
    from,
    to,
    rates,
    DEFAULT_BANK_MARGIN
  );

  return (
    <div
      id="fww-card"
      aria-label="Instant transfer quote"
      style={{
        background: '#fff',
        border: '2px solid var(--color-text)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        animation: 'fww-slideup .6s ease both',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '15px 24px',
          borderBottom: '2px solid var(--color-divider)',
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            background: 'var(--color-accent)',
            animation: 'fww-blink 1.6s infinite',
          }}
        />
        <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>
          Instant quote
        </span>
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--color-neutral-600)' }}>
          {liveLabel}
        </span>
      </div>

      <div style={{ padding: '22px 24px' }}>
        <label style={label} htmlFor="fww-send-amount">
          You send
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 108px', gap: '10px' }}>
          <input
            id="fww-send-amount"
            className="input"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ''))}
            style={{ fontSize: '24px', fontWeight: 700, fontVariantNumeric: 'tabular-nums', padding: '10px 14px' }}
          />
          <select
            className="input"
            aria-label="Currency you send"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{ fontWeight: 700, padding: '10px' }}
          >
            {options.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '15px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-divider)' }} />
          <button
            type="button"
            className="swap-btn"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            title="Swap currencies"
            aria-label="Swap send and receive currencies"
            style={{
              background: '#fff',
              border: '2px solid var(--color-text)',
              borderRadius: '10px',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--color-text)',
            }}
          >
            <SwapIcon />
          </button>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-divider)' }} />
        </div>

        <label style={label} htmlFor="fww-receive">
          They receive
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 108px', gap: '10px', alignItems: 'center' }}>
          <div
            id="fww-receive"
            style={{
              fontSize: '30px',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: '-.01em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {result}
          </div>
          <select
            className="input"
            aria-label="Currency they receive"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{ fontWeight: 700, padding: '10px' }}
          >
            {options.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: '10px', fontSize: '13px', color: 'var(--color-neutral-600)', fontVariantNumeric: 'tabular-nums' }}>
          {rateLine} · mid-market
        </div>

        <div
          style={{
            marginTop: '16px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            border: '1.5px solid var(--color-divider)',
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          <div style={{ padding: '12px 16px', borderRight: '1.5px solid var(--color-divider)' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--color-neutral-500)' }}>
              Typical bank
            </div>
            <div
              style={{
                fontSize: '16px',
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                textDecoration: 'line-through',
                textDecorationColor: 'var(--color-accent)',
                color: 'var(--color-neutral-600)',
              }}
            >
              {bankReceive}
            </div>
          </div>
          <div style={{ padding: '12px 16px', background: 'var(--color-accent-100)' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>
              With us, you keep
            </div>
            <div style={{ fontSize: '16px', fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: 'var(--color-accent-700)' }}>
              {savings}
            </div>
          </div>
        </div>

        <a
          className="btn btn-primary btn-block"
          href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide"
          style={{ marginTop: '16px', padding: '14px 18px', fontSize: '15px' }}
        >
          Lock in a real quote
        </a>
        <p style={{ margin: '11px 0 0', fontSize: '11px', lineHeight: 1.5, color: 'var(--color-neutral-500)' }}>
          *vs a typical bank margin of {DEFAULT_BANK_MARGIN}% + A${BANK_FEE} fee, against our {OUR_MARGIN}% margin
          and A$0 fee over A${FEE_FREE_OVER.toLocaleString('en-AU')}. Indicative, inter-bank, mid-market.
        </p>
      </div>
    </div>
  );
}
