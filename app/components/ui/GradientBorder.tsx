'use client';

/*
 * <GradientBorder> — the instrument-frame border with a one-time accent draw-on.
 *
 * Renders a 2px ink border; an accent border wipes left→right once when the frame
 * scrolls into view (calculator / map frame). Under reduced motion the accent is
 * pre-drawn. Wrap the framed content as children.
 *
 *   <GradientBorder radius={14}>
 *     <Calculator />
 *   </GradientBorder>
 */

import { type CSSProperties, type ReactNode } from 'react';
import { useInView, useReducedMotion } from '@/lib/motion';

export interface GradientBorderProps {
  children: ReactNode;
  /** Corner radius in px. Default 14 (instrument bezel). */
  radius?: number;
  className?: string;
  style?: CSSProperties;
}

export function GradientBorder({ children, radius = 14, className, style }: GradientBorderProps) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, disabled: reduced });

  return (
    <div
      ref={ref}
      className={['gborder', inView ? 'is-drawn' : undefined, className].filter(Boolean).join(' ') || undefined}
      style={{ borderRadius: radius, ...style }}
    >
      {children}
    </div>
  );
}
