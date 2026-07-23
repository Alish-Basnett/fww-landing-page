'use client';

/*
 * <Reveal> — the page-wide entrance primitive (clip-wipe up).
 *
 * Wrap any block that should reveal on scroll-in. Uses one IntersectionObserver
 * per instance, fires once, then unobserves. Staggers via `index` (multiplied by
 * 70ms). Under reduced motion (or no JS) content is shown instantly with no
 * layout shift — the hidden state gates behind `html.js` in globals.css and the
 * data attribute is only added client-side.
 *
 *   <Reveal>            → wipes up on view
 *   <Reveal index={2}>  → +140ms stagger (grid children)
 *   <Reveal as="li">    → render a different element
 */

import { createElement, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useInView, useReducedMotion } from '@/lib/motion';

export interface RevealProps {
  children: ReactNode;
  /** Element/tag to render. Default 'div'. */
  as?: ElementType;
  /** Stagger index — adds index × 70ms of delay. */
  index?: number;
  /** Extra delay (ms) on top of the stagger. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  /** Extra props forwarded to the element (id, aria-*, etc.). */
  [key: string]: unknown;
}

const STAGGER_MS = 70;

export function Reveal({ children, as = 'div', index = 0, delay = 0, className, style, ...rest }: RevealProps) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>({ once: true, disabled: reduced });

  const totalDelay = reduced ? 0 : index * STAGGER_MS + delay;

  return createElement(
    as,
    {
      ref,
      'data-fx-reveal': '',
      className: [inView ? 'is-visible' : undefined, className].filter(Boolean).join(' ') || undefined,
      style: totalDelay ? { ...style, transitionDelay: `${totalDelay}ms` } : style,
      ...rest,
    },
    children
  );
}
