'use client';

/*
 * <GlobalReach> — the dark "operations theatre" band: the showpiece world map,
 * its live console stats, and the verbatim illustrative caption.
 *
 * One of the two "network at night" moments that break the paper rhythm. All
 * copy, the four true credential stats (40+ / 100+ / A$0 / 24/7) and the
 * disclaimer are preserved verbatim; the map (<GlobalMap>) carries the live,
 * already-disclaimed rates from RatesProvider.
 */

import { Reveal, SectionHeader, AnimatedNumber, GradientBorder } from './ui';
import { GlobalMap } from './GlobalMap';
import styles from './GlobalReach.module.css';

export function GlobalReach() {
  return (
    <section className={styles.band}>
      {/* Atmosphere: aurora horizon wash + grain (network at night). */}
      <div className={`aurora ${styles.mapAurora}`} aria-hidden="true" />
      <div className={`grain grain--dark ${styles.mapGrain}`} aria-hidden="true" />

      <div className={`container section-pad ${styles.inner}`}>
        <div className={styles.headRow}>
          <SectionHeader
            tone="dark"
            kicker="Global network"
            title="Money moving in every direction."
            intro="Not just out of Australia — send and receive between 100+ countries in 40+ currencies. Wherever your people, suppliers or customers are, your money gets there for less."
            titleSize="clamp(30px, 4vw, 44px)"
            ghost={false}
          />

          <Reveal className={styles.stats} index={1}>
            <div className={styles.stat}>
              <AnimatedNumber value={40} suffix="+" className={styles.statVal} />
              <span className={styles.statLabel}>currencies</span>
            </div>
            <div className={styles.stat}>
              <AnimatedNumber value={100} suffix="+" className={styles.statVal} />
              <span className={styles.statLabel}>countries</span>
            </div>
            <div className={styles.stat}>
              <span className={`num ${styles.statVal} ${styles.statValAccent}`}>A$0</span>
              <span className={styles.statLabel}>fees over A$1,000</span>
            </div>
            <div className={styles.stat}>
              <span className={`num ${styles.statVal}`}>24/7</span>
              <span className={styles.statLabel}>online portal</span>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <GradientBorder radius={14}>
            <div className={styles.mapFrame}>
              <GlobalMap />
            </div>
          </GradientBorder>
        </Reveal>

        <Reveal as="p" className={styles.caption}>
          Illustrative map of live transfer corridors — Forex Worldwide moves money to and from over 100 countries
          worldwide.
        </Reveal>
      </div>
    </section>
  );
}
