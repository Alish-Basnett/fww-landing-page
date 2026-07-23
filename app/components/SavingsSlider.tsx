'use client';

/*
 * SavingsSlider — the interactive core of "02 · The margin your bank hides".
 *
 * Loss aversion, made physical: drag the transfer amount and watch a two-gauge
 * RACE between a typical bank's cost (a neutral bar shaded with the 45° accent
 * hatch = "the margin your bank hides") and Forex Worldwide's cost (the single
 * accent signal). The recovered difference resolves on the brightest thing in
 * view — the "You keep" payoff — which count-ups and flashes the --pos reward
 * once on every change.
 *
 * HONESTY: every figure is derived from lib/fx's savingsBreakdown math (the
 * exact same model the rest of the app uses). The disclaimer is verbatim.
 * Fully keyboard-accessible (native range input), reduced-motion safe with no
 * layout shift (hidden states gate behind html.js; the flash is transform/glow
 * only and is neutralised under prefers-reduced-motion).
 */

import { useEffect, useRef, useState } from 'react';
import {
  BANK_FEE,
  DEFAULT_BANK_MARGIN,
  OUR_MARGIN,
  money,
  savingsBreakdown,
} from '@/lib/fx';
import { AnimatedNumber } from './ui';
import { useInView, useReducedMotion } from '@/lib/motion';
import styles from './SavingsSlider.module.css';

const MIN = 1000;
const MAX = 250000;
const STEP = 1000;

const aud = (n: number) => money(n, 'AUD');

export function SavingsSlider() {
  const [amount, setAmount] = useState(20000);
  const reduced = useReducedMotion();

  // Wipe the gauges in when the instrument scrolls into view.
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ disabled: reduced });
  const armed = reduced || inView;

  // The exact lib/fx model (kept verbatim) drives the bar width…
  const { ourBarWidth } = savingsBreakdown(amount, DEFAULT_BANK_MARGIN);
  // …and the same formulas give the raw figures the odometers roll to.
  const bankCost = (amount * DEFAULT_BANK_MARGIN) / 100 + BANK_FEE;
  const ourCost = (amount * OUR_MARGIN) / 100;
  const keep = bankCost - ourCost;

  const pct = ((amount - MIN) / (MAX - MIN)) * 100;

  // Fire the single --pos reward flash on every value change (never on mount).
  const keepRef = useRef<HTMLSpanElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (reduced) return;
    const el = keepRef.current;
    if (!el) return;
    el.classList.remove(styles.keepFlash);
    // Force reflow so the animation restarts on each change.
    void el.offsetWidth;
    el.classList.add(styles.keepFlash);
  }, [amount, reduced]);

  return (
    <div className={styles.grid}>
      {/* ── Control rail ──────────────────────────────────────────────── */}
      <div className={styles.control}>
        <span className={`kicker ${styles.controlLabel}`}>You transfer</span>
        <span className={styles.amount}>
          <span aria-hidden="true">A$</span>
          <AnimatedNumber
            value={amount}
            format={aud}
            duration={420}
            aria-label={`A$${aud(amount)}`}
          />
        </span>

        <div className={styles.sliderWrap}>
          <input
            className={`num ${styles.slider}`}
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            aria-label="Transfer amount in Australian dollars"
            aria-valuetext={`A$${aud(amount)}`}
            style={{ ['--pct' as string]: pct }}
          />
          <div className={styles.minmax}>
            <span className="num">A$1,000</span>
            <span className="num">A$250,000</span>
          </div>
        </div>
      </div>

      {/* ── Gauges instrument (the cost race) ─────────────────────────── */}
      <div
        ref={viewRef}
        className={`glass glass--instrument ${styles.gauges} ${armed ? styles.armed : ''}`}
      >
        {/* Bank cost — the hidden margin, shaded in. */}
        <div className={styles.gauge}>
          <div className={styles.gaugeHead}>
            <span className={styles.gaugeName}>Typical bank cost</span>
            <AnimatedNumber
              className={styles.gaugeCost}
              value={bankCost}
              format={aud}
              prefix="A$"
              duration={420}
            />
          </div>
          <div className={styles.track}>
            <div className={`${styles.fill} ${styles.fillBank}`} />
          </div>
          <span className={styles.hatchNote}>
            <span className={styles.hatchSwatch} aria-hidden="true" />
            <span className="micro-label">the margin your bank hides</span>
          </span>
        </div>

        {/* Forex Worldwide cost — the single accent signal. */}
        <div className={styles.gauge}>
          <div className={styles.gaugeHead}>
            <span className={`${styles.gaugeName} ${styles.gaugeNameOurs}`}>
              Forex Worldwide cost
            </span>
            <AnimatedNumber
              className={`${styles.gaugeCost} ${styles.gaugeCostOurs}`}
              value={ourCost}
              format={aud}
              prefix="A$"
              duration={420}
            />
          </div>
          <div className={styles.track}>
            <div
              className={`${styles.fill} ${styles.fillOurs}`}
              style={{ width: ourBarWidth }}
            />
          </div>
        </div>

        {/* The payoff — the brightest, warmest thing in view. */}
        <div className={styles.payoff}>
          <span className={styles.payoffLabel}>You keep</span>
          <span ref={keepRef} className={styles.keep}>
            <AnimatedNumber
              value={keep}
              format={aud}
              prefix="+ A$"
              duration={420}
              aria-label={`You keep + A$${aud(keep)}`}
            />
          </span>
        </div>

        <p className={`micro-label ${styles.disclaimer}`}>
          Illustrative only, based on a {DEFAULT_BANK_MARGIN}% typical bank margin + A$25 fee vs our 0.5% margin.
          Get a live quote for your exact rate.
        </p>
      </div>
    </div>
  );
}
