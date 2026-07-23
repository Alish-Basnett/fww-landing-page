/*
 * <Marquee> — the FX ticker strip. Server component, CSS-only motion.
 *
 * Renders the children twice inside a track that translates 0 → -50% so the loop
 * is seamless; the second copy is aria-hidden. Edge fade via mask, pauses on
 * hover / focus-within, 60s default, frozen under reduced motion (all in
 * globals.css). Provide already-repeated content OR a single set — either loops.
 *
 *   <Marquee ariaLabel="Live indicative FX rates" durationSec={60}>
 *     {pairs.map(p => <TickerItem key={p.pair} {...p} />)}
 *   </Marquee>
 */

import { type CSSProperties, type ReactNode } from 'react';

export interface MarqueeProps {
  children: ReactNode;
  /** Loop duration in seconds. Default 60 (calm). */
  durationSec?: number;
  /** Accessible label for the scrolling region. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export function Marquee({ children, durationSec = 60, ariaLabel, className, style }: MarqueeProps) {
  return (
    <div
      className={['marquee', className].filter(Boolean).join(' ')}
      style={style}
      role="marquee"
      aria-label={ariaLabel}
    >
      <div className="marquee__track" style={{ animationDuration: `${durationSec}s` }}>
        <div style={{ display: 'inline-flex', flex: 'none' }}>{children}</div>
        <div style={{ display: 'inline-flex', flex: 'none' }} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
