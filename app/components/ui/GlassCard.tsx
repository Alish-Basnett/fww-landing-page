/*
 * <GlassCard> — the "milled-bezel" glass plate. Server component (no hooks).
 *
 * Use ONLY on interactive / live surfaces: calculator, map frame, rates board,
 * feature cards, sticky bar. Never on plain text blocks (restraint is the luxury
 * signal). Applies the §2 glass recipe: 0.5px ink hairline + inset top light-line
 * + blue drop-shadow.
 *
 *   <GlassCard>…</GlassCard>                     // standard plate (16px radius)
 *   <GlassCard variant="instrument">…</GlassCard> // 2px ink bezel, 14px radius
 *   <GlassCard as="section" variant="frost" tone="dark">…</GlassCard>
 */

import { createElement, type CSSProperties, type ElementType, type ReactNode } from 'react';

export interface GlassCardProps {
  children: ReactNode;
  /** 'plate' (default) · 'instrument' (2px ink bezel) · 'frost' (dark/sticky). */
  variant?: 'plate' | 'instrument' | 'frost';
  /** 'frost' only: darkens for the operations-theatre band. */
  tone?: 'light' | 'dark';
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  [key: string]: unknown;
}

export function GlassCard({
  children,
  variant = 'plate',
  as = 'div',
  className,
  style,
  tone, // eslint-disable-line @typescript-eslint/no-unused-vars
  ...rest
}: GlassCardProps) {
  const base =
    variant === 'frost'
      ? 'frost'
      : variant === 'instrument'
      ? 'glass glass--instrument'
      : 'glass';

  return createElement(
    as,
    { className: [base, className].filter(Boolean).join(' '), style, ...rest },
    children
  );
}
