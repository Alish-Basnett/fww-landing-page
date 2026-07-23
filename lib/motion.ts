'use client';

/*
 * Forex Worldwide — shared client motion system.
 *
 * SSR-safe (every hook guards `typeof window`), GPU-friendly (transform/opacity
 * only), and reduced-motion aware. One shared rAF loop powers all count-ups so
 * the page never spins up N competing frame loops. Every observer / listener is
 * cleaned up on unmount.
 *
 * Primitives in app/components/ui/ are built on these; sections can also import
 * the hooks directly for bespoke effects.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

/* ─────────────────────────────────────────────────────────────────────────
 * Shared rAF scheduler — one loop for the whole page.
 * ──────────────────────────────────────────────────────────────────────── */
type Tick = (now: number) => void;
const tickers = new Set<Tick>();
let rafId = 0;

function pump(now: number) {
  tickers.forEach((t) => t(now));
  rafId = tickers.size ? requestAnimationFrame(pump) : 0;
}

/** Register a per-frame callback on the single shared loop. Returns an unsubscribe. */
export function onFrame(cb: Tick): () => void {
  if (typeof window === 'undefined') return () => {};
  tickers.add(cb);
  if (!rafId) rafId = requestAnimationFrame(pump);
  return () => {
    tickers.delete(cb);
    if (!tickers.size && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
}

/* ─────────────────────────────────────────────────────────────────────────
 * useReducedMotion — reactive to the media query.
 * ──────────────────────────────────────────────────────────────────────── */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    // Safari <14 uses addListener.
    if (mq.addEventListener) mq.addEventListener('change', update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update);
      else mq.removeListener(update);
    };
  }, []);

  return reduced;
}

/* ─────────────────────────────────────────────────────────────────────────
 * useInView — IntersectionObserver, fires once by default.
 * ──────────────────────────────────────────────────────────────────────── */
export interface InViewOptions {
  /** Keep observing after first intersection. Default false (fire once). */
  once?: boolean;
  /** IO rootMargin. Default '0px 0px -12% 0px' (trigger a little early). */
  rootMargin?: string;
  /** IO threshold. Default 0.15. */
  threshold?: number | number[];
  /** Skip observing and report visible immediately (e.g. reduced motion). */
  disabled?: boolean;
}

/**
 * Attach `ref` to any element; `inView` flips true when it enters the viewport.
 * With `once` (default) it stays true and the observer disconnects after firing.
 */
export function useInView<T extends Element = HTMLElement>(
  options: InViewOptions = {}
): { ref: RefObject<T>; inView: boolean } {
  const { once = true, rootMargin = '0px 0px -12% 0px', threshold = 0.15, disabled = false } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (disabled) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window) || !el) {
      setInView(true); // no IO support → show content
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) io.disconnect();
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, disabled, JSON.stringify(threshold)]); // eslint-disable-line react-hooks/exhaustive-deps

  return { ref, inView };
}

/* ─────────────────────────────────────────────────────────────────────────
 * useCountUp — the signature odometer. Real math only (pass computed values).
 * ──────────────────────────────────────────────────────────────────────── */
export interface CountUpOptions {
  /** ms. Default 900 (rule/overture) for first paint; use 420 for updates. */
  duration?: number;
  /** Value to animate up from on first run. Default 0. */
  from?: number;
  /** Start only once the element scrolls into view. Default true. */
  startOnView?: boolean;
  /** Easing applied to progress 0..1. Default expo-out. */
  ease?: (t: number) => number;
}

const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Callback ref: attach to the node whose visibility gates a startOnView count. */
export type CallbackRef = (node: HTMLElement | null) => void;

/**
 * Smoothly animates a numeric `value`. Returns the live numeric `display` plus a
 * callback `ref` to attach (only needed when startOnView — it gates the first
 * run on the element scrolling into view). Re-animates whenever `value` changes,
 * tweening from the previous value (so calculator / slider updates roll). Under
 * reduced motion it snaps instantly. Format the returned number yourself (e.g.
 * with lib/fx `money()`).
 */
export function useCountUp(
  value: number,
  options: CountUpOptions = {}
): { display: number; ref: CallbackRef } {
  const { duration = 900, from = 0, startOnView = true, ease = expoOut } = options;
  const reduced = useReducedMotion();

  const [display, setDisplay] = useState(startOnView ? from : value);
  const [inView, setInView] = useState(!startOnView);
  const prev = useRef(startOnView ? from : value);
  const nodeRef = useRef<HTMLElement | null>(null);
  const ioRef = useRef<IntersectionObserver | null>(null);

  // Self-contained view gate as a callback ref (no composing needed).
  const ref = useCallback<CallbackRef>((node) => {
    ioRef.current?.disconnect();
    nodeRef.current = node;
    if (!node || !startOnView) { setInView(true); return; }
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) { setInView(true); io.disconnect(); }
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.2 }
    );
    io.observe(node);
    ioRef.current = io;
  }, [startOnView]);

  useEffect(() => () => ioRef.current?.disconnect(), []);

  useEffect(() => {
    if (startOnView && !inView) return;
    if (reduced) {
      prev.current = value;
      setDisplay(value);
      return;
    }
    const start = prev.current;
    let t0 = 0;
    const stop = onFrame((now) => {
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / duration);
      setDisplay(start + (value - start) * ease(p));
      if (p >= 1) { prev.current = value; stop(); }
    });
    return stop;
  }, [value, inView, startOnView, reduced, duration, ease]);

  return { display, ref };
}

/* ─────────────────────────────────────────────────────────────────────────
 * useMagnetic — CTA pull toward the cursor (max 6px), spring settle.
 * ──────────────────────────────────────────────────────────────────────── */
export interface MagneticOptions {
  /** Max px the element travels toward the pointer. Default 6. */
  strength?: number;
  /** Disable (e.g. small screens). Default false. */
  disabled?: boolean;
}

/** Attach the returned ref to a CTA. No-op under reduced motion / touch. */
export function useMagnetic<T extends HTMLElement = HTMLElement>(
  options: MagneticOptions = {}
): RefObject<T> {
  const { strength = 6, disabled = false } = options;
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || disabled) return;
    if (typeof window === 'undefined') return;
    // Skip on coarse pointers (touch) — no cursor to be magnetic to.
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      el.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      tx = Math.max(-1, Math.min(1, dx)) * strength;
      ty = Math.max(-1, Math.min(1, dy)) * strength;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0; ty = 0;
      el.style.transition = 'transform 180ms cubic-bezier(0.34,1.56,0.64,1)';
      el.style.transform = 'translate(0,0)';
      window.setTimeout(() => { if (el) el.style.transition = ''; }, 200);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = '';
    };
  }, [strength, disabled, reduced]);

  return ref;
}

/* ─────────────────────────────────────────────────────────────────────────
 * useParallax — scroll- and/or pointer-linked. Writes CSS custom props so the
 * consumer decides how to map them (single rAF, reads one scroll value/frame).
 * ──────────────────────────────────────────────────────────────────────── */
export interface ParallaxOptions {
  /** Max px of scroll-driven travel across the element's viewport pass. Default 20. */
  scroll?: number;
  /** Max px of pointer-driven travel (px toward cursor). Default 0 (off). */
  pointer?: number;
  /** Disable. Default false. */
  disabled?: boolean;
}

/**
 * Attach the returned ref to a container. It sets `--px` and `--py` (px) on that
 * element each frame while it is on screen; children read them, e.g.
 *   transform: translate3d(calc(var(--px,0) * 1), calc(var(--py,0) * 1), 0)
 * Only runs while the element intersects the viewport (IO-gated) — offscreen
 * strata cost nothing.
 */
export function useParallax<T extends HTMLElement = HTMLElement>(
  options: ParallaxOptions = {}
): RefObject<T> {
  const { scroll = 20, pointer = 0, disabled = false } = options;
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || disabled || typeof window === 'undefined') return;

    let visible = true;
    let px = 0, py = 0, sy = 0;
    let raf = 0;

    const write = () => {
      raf = 0;
      el.style.setProperty('--px', px.toFixed(2) + 'px');
      el.style.setProperty('--py', (py + sy).toFixed(2) + 'px');
    };
    const schedule = () => { if (!raf && visible) raf = requestAnimationFrame(write); };

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -1 (below) .. 1 (above); 0 when centered.
      const progress = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      sy = Math.max(-1, Math.min(1, progress)) * -scroll;
      schedule();
    };
    const onMove = (e: PointerEvent) => {
      if (!pointer) return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * pointer;
      py = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * pointer;
      schedule();
    };

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => { visible = es[0]?.isIntersecting ?? true; }, { rootMargin: '20% 0px' })
      : null;
    io?.observe(el);

    window.addEventListener('scroll', onScroll, { passive: true });
    if (pointer) el.addEventListener('pointermove', onMove);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (pointer) el.removeEventListener('pointermove', onMove);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    };
  }, [scroll, pointer, disabled, reduced]);

  return ref;
}

/* ─────────────────────────────────────────────────────────────────────────
 * useScrollProgress — 0..1 document scroll, on the shared loop. For the bar.
 * ──────────────────────────────────────────────────────────────────────── */
export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let queued = false;
    const measure = () => {
      queued = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(measure); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return p;
}

/* ─────────────────────────────────────────────────────────────────────────
 * prefersReducedMotion — imperative one-shot for non-React contexts (canvas).
 * ──────────────────────────────────────────────────────────────────────── */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
