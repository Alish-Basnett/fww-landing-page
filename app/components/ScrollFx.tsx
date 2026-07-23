'use client';

/*
 * <ScrollFx> — GLOBAL page chrome only.
 *
 *   1. Scroll-progress bar (GPU transform: scaleX).
 *   2. Fixed page-wide paper grain overlay (multiply; vanishes over dark bands,
 *      which layer their own screen grain).
 *
 * It does NOT own the sticky bar or per-section reveals — those live in the
 * StickyBar component and the <Reveal> primitive respectively.
 *
 * BACKWARD-COMPAT SAFETY NET: a single generic IntersectionObserver still
 * reveals any legacy `[data-reveal]` element and runs any legacy `[data-count]`
 * counter, so sections not yet migrated to <Reveal>/<AnimatedNumber> (and the
 * server-rendered page.tsx) keep animating. Once every section uses the
 * primitives this block is a harmless no-op. Everything is disabled and shown
 * instantly under prefers-reduced-motion.
 */

import { useEffect, useRef } from 'react';
import { useReducedMotion, useScrollProgress } from '@/lib/motion';

export function ScrollFx() {
  const reduced = useReducedMotion();
  const progress = useScrollProgress();
  const barRef = useRef<HTMLDivElement>(null);

  // Drive the progress bar via transform (kept out of React's render path for the
  // value itself — scaleX set directly for a crisp frame).
  useEffect(() => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
  }, [progress]);

  // ── Legacy [data-reveal] / [data-count] safety net ──────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const runCount = (el: HTMLElement) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (reduced || !Number.isFinite(target)) {
        el.textContent = (Number.isFinite(target) ? target : el.textContent) + suffix;
        return;
      }
      const t0 = performance.now();
      const dur = 1100;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      counters.forEach(runCount);
      return;
    }

    let n = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.hasAttribute('data-reveal') && !el.classList.contains('is-visible')) {
            el.style.transitionDelay = ((n++ % 5) * 0.07).toFixed(2) + 's';
            el.classList.add('is-visible');
          }
          if (el.hasAttribute('data-count')) runCount(el);
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
    counters.forEach((el) => io.observe(el));

    // Safety: force everything visible if no scroll ever fires (short pages).
    const safety = window.setTimeout(() => {
      reveals.forEach((el) => el.classList.add('is-visible'));
      counters.forEach(runCount);
    }, 1400);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, [reduced]);

  return (
    <>
      <div ref={barRef} className="fx-progress" aria-hidden="true" />
      <div className="fx-grain" aria-hidden="true" />
    </>
  );
}
