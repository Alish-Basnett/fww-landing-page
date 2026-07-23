'use client';

/*
 * <Ticker> — the FX tape. A thin dark strip of live indicative rates that
 * scrolls seamlessly via the shared <Marquee> primitive. Figures are tabular
 * (.num); movement is one-signal (up = accent, down = neutral — no red/green).
 * All values come from useRates()/buildTicker — never fabricated. Frozen and
 * fully legible under prefers-reduced-motion (handled in globals.css).
 */

import { buildTicker } from '@/lib/fx';
import { useRates } from './RatesProvider';
import { Marquee } from './ui';
import styles from './Ticker.module.css';

export function Ticker() {
  const { rates } = useRates();
  const items = buildTicker(rates);

  return (
    <div className={styles.ticker}>
      <span className={styles.flag} aria-hidden="true">
        <span className={`${styles.flagDot} heartbeat`} />
        Live
      </span>
      <Marquee ariaLabel="Live indicative FX rates against the Australian dollar" className={styles.marquee}>
        {items.map((t) => (
          <span key={t.pair} className={styles.item}>
            <span className={styles.pair}>{t.pair}</span>
            <span className={`num ${styles.rate}`}>{t.rate}</span>
            <span className={`num ${styles.delta} ${t.up ? styles.up : styles.down}`}>{t.delta}</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
