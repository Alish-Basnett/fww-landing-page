'use client';

/*
 * <Hero> — "The Masthead / Instrument". The make-or-break fold.
 *
 * Self-contained <section id="top"> (nav anchors here). An oversized display
 * headline with a signature accent treatment (gradient-clipped "Keep more of it."
 * + drawn underline), the live-freshness badge, dual magnetic CTAs, the true
 * regulatory trust chips, and the live rate calculator framed as an instrument.
 *
 * Ambient depth = a top-lit paper wash + faint Swiss column guides that drift on
 * pointer parallax. All copy / hrefs / disclaimers preserved verbatim. Every
 * motion is transform/opacity only and collapses under prefers-reduced-motion
 * with zero layout shift.
 */

import { useEffect, useState } from 'react';
import { Reveal, Button, Badge, GradientBorder } from './ui';
import { useParallax, useReducedMotion } from '@/lib/motion';
import { HeroBadge } from './HeroBadge';
import { RateCalculator } from './RateCalculator';
import styles from './Hero.module.css';

export function Hero() {
  const reduced = useReducedMotion();
  const ambientRef = useParallax<HTMLDivElement>({ pointer: 8, scroll: 10, disabled: reduced });

  // Draw the masthead precision rule left→right shortly after mount.
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setDrawn(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.masthead} aria-hidden="true">
        <div className={`rule${drawn ? ' is-drawn' : ''}`} />
      </div>

      <div className={styles.ambient} aria-hidden="true" ref={ambientRef}>
        <div className={styles.wash} />
        <div className={styles.guides} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Reveal className={styles.badgeWrap}>
            <HeroBadge />
          </Reveal>

          <Reveal as="h1" index={1} className={`display ${styles.headline}`}>
            Move money worldwide.
            <br />
            <span className={`uline ${styles.accent}`}>Keep more of it.</span>
          </Reveal>

          <Reveal as="p" index={2} className={`lead ${styles.lead}`}>
            Bank-beating rates to <strong>100+ countries</strong> in <strong>40+ currencies</strong>. Zero fees over
            A$1,000 — the amount you send is the amount that arrives.
          </Reveal>

          <Reveal index={3} className={styles.ctas}>
            <Button variant="primary" href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide" magnetic>
              Send money now →
            </Button>
            <Button variant="ghost" href="https://www.forexworldwide.com/contact">
              Talk to an expert
            </Button>
          </Reveal>

          <Reveal index={4} className={styles.chips}>
            <Badge>ASIC regulated · AFSL 401379</Badge>
            <Badge>AUSTRAC registered</Badge>
            <Badge>Australian owned</Badge>
          </Reveal>
        </div>

        {/* No clip-wipe wrapper: inset(0) would clip the calculator's
            --shadow-accent bloom. It enters via GradientBorder's accent draw-on
            + the result odometer rolling up from 0. */}
        <div className={styles.calcWrap}>
          <GradientBorder radius={14} className={styles.calcFrame}>
            <RateCalculator />
          </GradientBorder>
        </div>
      </div>
    </section>
  );
}
