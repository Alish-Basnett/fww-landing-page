'use client';

/*
 * <AnimatedNumber> — the signature odometer. Rolls a real, computed value up on
 * first view and re-rolls whenever it changes (calculator "They receive",
 * savings "You keep", board deltas, stat counters).
 *
 * HONESTY: pass values derived from RatesProvider / lib/fx only. This component
 * animates a number you already computed — it never invents figures.
 *
 * Renders a <span class="num …"> with tabular slashed-zero numerics and a
 * reserved (tabular) width so the roll never nudges layout. Format via `format`;
 * default is a locale integer. Under reduced motion it shows the final value.
 *
 *   <AnimatedNumber value={6600} />
 *   <AnimatedNumber value={amount} format={(n) => money(n, 'USD')} suffix=" USD" />
 *   <AnimatedNumber value={40} suffix="+" duration={900} />
 */

import { type CSSProperties } from 'react';
import { useCountUp } from '@/lib/motion';

export interface AnimatedNumberProps {
  /** The real value to display / roll to. */
  value: number;
  /** Formats the (possibly fractional) tweened number. Default: rounded locale int. */
  format?: (n: number) => string;
  /** Appended after the formatted number (e.g. "+", " USD"). */
  suffix?: string;
  /** Prepended before the formatted number (e.g. "A$", "+"). */
  prefix?: string;
  /** Tween duration (ms). Default 900 first paint; pass 420 for live updates. */
  duration?: number;
  /** Value to roll up from on first run. Default 0. */
  from?: number;
  /** Gate the first roll on scroll-in. Default true. */
  startOnView?: boolean;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

const defaultFormat = (n: number) => Math.round(n).toLocaleString('en-AU');

export function AnimatedNumber({
  value,
  format = defaultFormat,
  suffix = '',
  prefix = '',
  duration,
  from,
  startOnView,
  className,
  style,
  'aria-label': ariaLabel,
}: AnimatedNumberProps) {
  const { display, ref } = useCountUp(value, { duration, from, startOnView });
  const text = `${prefix}${format(display)}${suffix}`;
  const finalText = `${prefix}${format(value)}${suffix}`;

  return (
    <span
      ref={ref}
      className={['num', className].filter(Boolean).join(' ')}
      style={{ whiteSpace: 'nowrap', ...style }}
      // Screen readers get the true final value, not every intermediate tick.
      aria-label={ariaLabel ?? finalText}
    >
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
