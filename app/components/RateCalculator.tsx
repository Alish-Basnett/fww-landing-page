'use client';

/*
 * <RateCalculator> — the hero "instant quote" instrument.
 *
 * A milled-bezel glass plate (framed by Hero's <GradientBorder> ink bezel).
 * Tabular numerics throughout; the result and the "you keep" savings odometer on
 * every input change via <AnimatedNumber>; a spring 180° swap; and the bank-vs-us
 * comparison made vivid for loss aversion (struck-through bank figure vs the
 * highlighted, accent-flashed amount you keep).
 *
 * HONESTY: every figure is derived from useRates() + lib/fx math only. All copy
 * and the footnote disclaimer are preserved verbatim.
 */

import { useEffect, useState } from 'react';
import {
  currencyOptions,
  DEFAULT_BANK_MARGIN,
  parseAmount,
  quote,
  money,
  BANK_FEE,
  FEE_FREE_OVER,
  OUR_MARGIN,
} from '@/lib/fx';
import { useRates } from './RatesProvider';
import { SwapIcon } from './icons';
import { AnimatedNumber, Button } from './ui';
import styles from './RateCalculator.module.css';

export function RateCalculator() {
  const { rates, liveLabel } = useRates();
  const [amount, setAmount] = useState('10,000');
  const [from, setFrom] = useState('AUD');
  const [to, setTo] = useState('USD');
  const [swaps, setSwaps] = useState(0);

  const options = currencyOptions(rates);

  // Strings (formatting parity with the rest of the app) from lib/fx.
  const { rateLine, bankReceive } = quote(parseAmount(amount), from, to, rates, DEFAULT_BANK_MARGIN);

  // Numeric figures for the odometers — same math, same exported constants.
  const amt = parseAmount(amount);
  const hasAmount = amt > 0;
  const rate = (rates[to] ?? 1) / (rates[from] ?? 1);
  const receiveNum = hasAmount ? amt * rate : 0;
  const ourReceive = hasAmount ? amt * rate * (1 - OUR_MARGIN / 100) : 0;
  const bankReceiveNum = hasAmount ? (amt - BANK_FEE) * rate * (1 - DEFAULT_BANK_MARGIN / 100) : 0;
  const saveNum = Math.max(0, ourReceive - bankReceiveNum);

  // Remount the accent-fill wipe on every change to the amount you keep.
  const [flashKey, setFlashKey] = useState(0);
  useEffect(() => {
    setFlashKey((k) => k + 1);
  }, [saveNum]);

  return (
    <div id="fww-card" className={styles.calc} aria-label="Instant transfer quote">
      <div className={styles.head}>
        <span className={styles.shimmer} aria-hidden="true">
          <span className={styles.shimmerLine} />
        </span>
        <span className="status-dot" aria-hidden="true" />
        <span className={styles.headLabel}>Instant quote</span>
        <span className={styles.headLive}>{liveLabel}</span>
      </div>

      <div className={styles.body}>
        <label className={styles.label} htmlFor="fww-send-amount">
          You send
        </label>
        <div className={styles.row}>
          <input
            id="fww-send-amount"
            className={`input num ${styles.amount}`}
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ''))}
          />
          <select
            className={`input ${styles.select}`}
            aria-label="Currency you send"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            {options.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.swapRow}>
          <div className={styles.swapLine} />
          <button
            type="button"
            className={styles.swap}
            onClick={() => {
              setFrom(to);
              setTo(from);
              setSwaps((s) => s + 1);
            }}
            title="Swap currencies"
            aria-label="Swap send and receive currencies"
            style={{ transform: `rotate(${swaps * 180}deg)` }}
          >
            <SwapIcon />
          </button>
          <div className={styles.swapLine} />
        </div>

        <span className={styles.label}>They receive</span>
        <div className={styles.row}>
          <div className={styles.receive} aria-live="polite">
            {hasAmount ? (
              <AnimatedNumber
                value={receiveNum}
                duration={420}
                format={(n) => money(n, to)}
                suffix={` ${to}`}
              />
            ) : (
              <span className="num">—</span>
            )}
          </div>
          <select
            className={`input ${styles.select}`}
            aria-label="Currency they receive"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            {options.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.rateLine}>{rateLine} · mid-market</div>

        <div className={styles.compare}>
          <div className={`${styles.cell} ${styles.bankCell}`}>
            <div className={`${styles.cellLabel} ${styles.bankLabel}`}>Typical bank</div>
            <div className={`num ${styles.bankFig}`}>{bankReceive}</div>
          </div>
          <div className={`${styles.cell} ${styles.keepCell}`}>
            {hasAmount && <span key={flashKey} className={styles.keepFlash} aria-hidden="true" />}
            <div className={`${styles.cellLabel} ${styles.keepLabel}`}>With us, you keep</div>
            <div className={styles.keepFig}>
              {hasAmount ? (
                <AnimatedNumber
                  value={saveNum}
                  duration={420}
                  prefix="+"
                  format={(n) => money(n, to)}
                  suffix={` ${to}`}
                />
              ) : (
                <span className="num">—</span>
              )}
            </div>
          </div>
        </div>

        <Button
          variant="primary"
          href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide"
          block
          className={styles.cta}
        >
          Lock in a real quote
        </Button>
        <p className={styles.foot}>
          *vs a typical bank margin of {DEFAULT_BANK_MARGIN}% + A${BANK_FEE} fee, against our {OUR_MARGIN}% margin
          and A$0 fee over A${FEE_FREE_OVER.toLocaleString('en-AU')}. Indicative, inter-bank, mid-market.
        </p>
      </div>
    </div>
  );
}
