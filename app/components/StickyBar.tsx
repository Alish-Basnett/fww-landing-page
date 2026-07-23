'use client';

/*
 * Sticky rate/CTA bar — a frosted-glass pill that elegantly reveals after the
 * hero and follows the reader down, so the live offer is always one tap away.
 *
 * Self-manages its visibility (springs up once scrolled past ~760px, hides back
 * in the hero) via a passive rAF-throttled scroll listener — it no longer relies
 * on ScrollFx. Shows the true live rate (stickyRate from lib/fx, fed by
 * useRates) as tabular `.num` and the verbatim "Send money now →" CTA linking to
 * the portal as before. Reduced-motion safe: it appears instantly with no spring
 * and no layout shift. Polish lives in StickyBar.module.css.
 */

import { useEffect, useState } from 'react';
import { stickyRate } from '@/lib/fx';
import { useRates } from './RatesProvider';
import styles from './StickyBar.module.css';

const SHOW_AFTER = 760; // px scrolled past the hero

export function StickyBar() {
  const { rates } = useRates();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let queued = false;
    const measure = () => {
      queued = false;
      setShow(window.scrollY > SHOW_AFTER);
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(measure);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      id="fww-sticky"
      href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide"
      className={`frost ${styles.bar} ${show ? styles.show : ''}`}
      aria-hidden={!show}
      tabIndex={show ? undefined : -1}
      aria-label={`Live rate ${stickyRate(rates)}. Send money now`}
    >
      <span className={styles.rate}>
        <span className={styles.dot} aria-hidden="true" />
        <span className={`num ${styles.rateNum}`}>{stickyRate(rates)}</span>
      </span>
      <span className={styles.divider} aria-hidden="true" />
      <span className={styles.cta}>Send money now →</span>
    </a>
  );
}
