'use client';

/*
 * Closing CTA poster — "Stop paying the bank's spread."
 *
 * The second dark "night" moment of the page (a branded accent field with a
 * top-lit linear wash + grain, no radial blobs) that bookends the map: oversized
 * headline, a WHITE magnetic primary CTA (highest contrast on the page) and a
 * precise globe graticule/target traced by one comet on the shared 1.6s heart-
 * beat. All copy and hrefs are preserved VERBATIM from the original poster.
 *
 * Composes the foundation motion hooks + global tokens; section-specific polish
 * lives in Poster.module.css. Fully reduced-motion safe (orbit/pulse freeze with
 * zero layout shift) and keyboard/focus accessible.
 */

import { Reveal } from './ui';
import { useMagnetic } from '@/lib/motion';
import styles from './Poster.module.css';

export function Poster() {
  const ctaRef = useMagnetic<HTMLAnchorElement>();

  return (
    <section className={styles.band} aria-labelledby="poster-heading">
      <div className={`grain grain--dark ${styles.grain}`} aria-hidden="true" />

      {/* Globe graticule / target — the map's bookend, decorative. */}
      <div className={styles.globe} aria-hidden="true">
        <svg viewBox="0 0 400 400" className={styles.globeSvg} preserveAspectRatio="xMidYMid meet">
          {/* Latitude / longitude globe grid centred on 300,200. */}
          <g className={styles.grid}>
            <circle cx="300" cy="200" r="150" />
            <ellipse cx="300" cy="200" rx="150" ry="60" />
            <ellipse cx="300" cy="200" rx="150" ry="110" />
            <ellipse cx="300" cy="200" rx="60" ry="150" />
            <ellipse cx="300" cy="200" rx="110" ry="150" />
            <line x1="150" y1="200" x2="450" y2="200" />
            <line x1="300" y1="50" x2="300" y2="350" />
          </g>
          {/* Concentric target rings. */}
          <circle className={styles.ring} cx="300" cy="200" r="60" />
          <circle className={styles.ring} cx="300" cy="200" r="110" />
          {/* Crosshair. */}
          <path className={styles.crosshair} d="M300 20v360M120 200h360" />
          {/* Outward pulse on the 4s clock echo. */}
          <circle className={styles.pulseRing} cx="300" cy="200" r="100" />
          {/* Home core — breathes on the shared 1.6s heartbeat. */}
          <circle className={`${styles.core} heartbeat`} cx="300" cy="200" r="5" />
          {/* One comet orbiting the graticule (60s). */}
          <g className={styles.cometOrbit}>
            <path className={styles.cometTrail} d="M420 200a120 120 0 0 0 -34 -83" />
            <circle className={styles.comet} cx="420" cy="200" r="4.5" />
          </g>
        </svg>
      </div>

      <Reveal className="container section-pad">
        <div className={styles.inner}>
          <h2 id="poster-heading" className={styles.headline}>
            Stop paying the bank&apos;s spread.
          </h2>
          <p className={styles.sub}>
            Register online in minutes — all you need is an email address.
          </p>
          <div className={styles.ctaRow}>
            <a
              ref={ctaRef}
              className={styles.ctaLight}
              href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide"
            >
              Get started →
            </a>
            <a className={styles.ctaOutline} href="https://www.forexworldwide.com/contact">
              Talk to an expert
            </a>
          </div>
          <p className={`micro-label ${styles.trust}`}>
            ASIC regulated · AFSL 401379 · AUSTRAC registered · Australian owned
          </p>
        </div>
      </Reveal>
    </section>
  );
}
