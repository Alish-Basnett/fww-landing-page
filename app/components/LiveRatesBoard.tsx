'use client';

/*
 * "03 · Rates, in the open" — the live dealing-desk board.
 *
 * A refined markets board: tabular figures, crisper gradient sparklines with a
 * soft area fill, a blinking "as of HH:MM" clock and a truthful live re-tween —
 * the rate cells roll whenever RatesProvider hands down a fresh figure (they are
 * never randomly flashed). One-signal discipline: rises use --up (accent), falls
 * use --down (neutral). No red/green on this trust page.
 *
 * HONESTY: pairs + rates come from buildBoard(useRates()) / lib/fx only. The
 * per-pair movements are deterministic ILLUSTRATIVE deltas (labelled as such);
 * the verbatim indicative disclaimer lives in <RatesBoard>.
 */

import { useEffect, useId, useState } from 'react';
import { buildBoard, formatRate, BOARD_PAIRS } from '@/lib/fx';
import { useRates } from './RatesProvider';
import { AnimatedNumber } from './ui';
import styles from './LiveRatesBoard.module.css';

/** Local view clock for the "as of HH:MM" freshness stamp. */
function useClock(): string {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('en-AU', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function LiveRatesBoard() {
  const { rates, liveLabel } = useRates();
  const board = buildBoard(rates);
  const uid = useId();
  const clock = useClock();

  return (
    <div className={styles.board}>
      {/* Freshness strip: blinking live dot + local "as of" time. */}
      <div className={styles.head}>
        <span className={styles.headLive}>
          <span className="status-dot status-dot--live" aria-hidden="true" />
          {liveLabel}
        </span>
        <span className={styles.headAsOf}>
          as of{' '}
          <span className="num" aria-label={`as of ${clock}`}>
            {clock}
          </span>
        </span>
      </div>

      {/* Column header (desktop only — mobile rows are self-labelling). */}
      <div className={styles.colhead} aria-hidden="true">
        <span className={styles.hpair}>Pair</span>
        <span className={styles.hrate}>Rate</span>
        <span className={styles.hchange}>Change (illustrative)</span>
        <span className={styles.hspark}>Trend</span>
      </div>

      <ul className={styles.rows}>
        {board.map((r, i) => {
          const value = rates[BOARD_PAIRS[i]] ?? 1;
          const dir = r.up ? styles.up : styles.down;
          const strokeId = `${uid}-s-${i}`;
          const areaId = `${uid}-a-${i}`;
          const cvar = r.up ? 'var(--color-accent)' : 'var(--color-neutral-600)';
          const deltaWords = r.delta.replace(/[▲▼]/g, '').replace('+', '').trim();

          return (
            <li
              key={r.pair}
              className={styles.row}
              tabIndex={0}
              aria-label={`${r.pair}: ${formatRate(value)}, illustrative movement ${
                r.up ? 'up' : 'down'
              } ${deltaWords}`}
            >
              <span className={styles.pair}>{r.pair}</span>

              <span className={styles.rate}>
                <AnimatedNumber value={value} format={formatRate} aria-label={formatRate(value)} />
              </span>

              <span className={`${styles.change} ${dir}`}>
                <span className="num">{r.delta}</span>
                <span className={styles.changeTag}>illus.</span>
              </span>

              <svg
                className={`${styles.spark} ${styles.sparkSvg}`}
                viewBox="0 0 72 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  {/* Gradient stroke — fades in from the left of the trend line. */}
                  <linearGradient id={strokeId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor={cvar} stopOpacity="0.25" />
                    <stop offset="1" stopColor={cvar} stopOpacity="1" />
                  </linearGradient>
                  {/* Soft area fill — colour wash under the line. */}
                  <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={cvar} stopOpacity="0.18" />
                    <stop offset="1" stopColor={cvar} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`${r.spark} L72 40 L0 40 Z`} fill={`url(#${areaId})`} stroke="none" />
                <path className={styles.sparkPath} d={r.spark} stroke={`url(#${strokeId})`} />
              </svg>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
