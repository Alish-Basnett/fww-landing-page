'use client';

/*
 * <Nav> — sticky glass navigation.
 *
 * Paper-solid at the top of the hero; once the user scrolls past the masthead it
 * condenses (tighter padding, smaller logo), tints/lifts a soft shadow and wipes
 * in a 2px accent bottom rule. The primary CTA is magnetic (via <Button>). Below
 * 900px the link row collapses into an accessible disclosure menu: a labelled
 * toggle opens a focus-trapped panel (Escape closes, focus returns to the
 * toggle, body scroll locks). Exact links / logo / CTAs and hrefs preserved.
 *
 * Self-managed scroll state — ScrollFx no longer drives the chrome. All motion
 * is transform/opacity and collapses cleanly under prefers-reduced-motion.
 */

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import logo from '@/public/logo.png';
import { Button } from './ui';
import styles from './Nav.module.css';

const NAV_LINKS = [
  { label: 'Personal', href: 'https://www.forexworldwide.com/personal' },
  { label: 'Business', href: 'https://www.forexworldwide.com/business' },
  { label: 'Payment Processing', href: 'https://www.forexworldwide.com/payment-processing' },
  { label: 'FAQs', href: 'https://www.forexworldwide.com/faq' },
  { label: 'Contact', href: 'https://www.forexworldwide.com/contact' },
];

const LOGIN_HREF = 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide';
const SIGNUP_HREF = 'https://app.fwwportal.com/en/auth/sign-up/forexworldwide';
const PANEL_ID = 'fww-nav-panel';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  /* Condense past the hero masthead. */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let queued = false;
    const measure = () => {
      queued = false;
      setScrolled(window.scrollY > 24);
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

  /* Close the panel when the viewport grows past the mobile breakpoint. */
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 901px)');
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  /* Open panel: lock body scroll, focus-trap, Escape to close, restore focus. */
  useEffect(() => {
    if (!open) return;
    if (typeof document === 'undefined') return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const panel = panelRef.current;
    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => el.offsetParent !== null)
        : [];

    // Move focus into the panel.
    const first = focusables()[0];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && active === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      toggleRef.current?.focus();
    };
  }, [open, close]);

  return (
    <header ref={headerRef} className={`${styles.header}${scrolled ? ` ${styles.scrolled}` : ''}`}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} aria-label="Forex Worldwide — home" onClick={close}>
          <Image
            src={logo}
            alt="Forex Worldwide — We move your money for less"
            height={44}
            priority
            className={styles.logoImg}
          />
        </a>

        {/* Desktop link row */}
        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className={styles.actions}>
          <Button variant="ghost" href={LOGIN_HREF} className={styles.cta}>
            Log in
          </Button>
          <Button variant="primary" href={SIGNUP_HREF} magnetic className={styles.cta}>
            Get started
          </Button>
        </div>

        {/* Mobile disclosure toggle */}
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={PANEL_ID}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id={PANEL_ID}
        ref={panelRef}
        className={`${styles.panel}${open ? ` ${styles.open}` : ''}`}
      >
        <div className={styles.panelInner}>
          <nav aria-label="Primary (mobile)">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className={styles.panelLink} onClick={close}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className={styles.panelActions}>
            <Button variant="secondary" href={LOGIN_HREF} block onClick={close}>
              Log in
            </Button>
            <Button variant="primary" href={SIGNUP_HREF} block onClick={close}>
              Get started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
