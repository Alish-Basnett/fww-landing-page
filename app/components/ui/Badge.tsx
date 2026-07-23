/*
 * <Badge> / <Pill> — trust & status chips. Server component (no hooks).
 *
 * HONESTY: render TRUE claims only (ASIC AFSL 401379, AUSTRAC registered,
 * Australian owned, A$0 fees over A$1,000, 24/7 online portal). Never fabricated
 * counts or "$ moved".
 *
 * <Badge>  → the legacy .tag-outline regulatory chip (tabular, optional dot).
 * <Pill>   → the bezel-glass credential/stat pill with an optional live dot.
 *
 *   <Badge>ASIC regulated · AFSL 401379</Badge>
 *   <Pill dot="live">24/7 online portal</Pill>
 *   <Pill>Australian owned</Pill>
 */

import { type CSSProperties, type ReactNode } from 'react';

type DotKind = false | true | 'live';

function Dot({ kind }: { kind: DotKind }) {
  if (!kind) return null;
  return <span className={`status-dot${kind === 'live' ? ' status-dot--live' : ''}`} aria-hidden="true" />;
}

export interface BadgeProps {
  children: ReactNode;
  /** Add a status dot: true = static, 'live' = pulsing on the shared heartbeat. */
  dot?: DotKind;
  className?: string;
  style?: CSSProperties;
}

/** Regulatory tag — the upgraded legacy .tag-outline. */
export function Badge({ children, dot = false, className, style }: BadgeProps) {
  return (
    <span className={['tag', 'tag-outline', className].filter(Boolean).join(' ')} style={style}>
      <Dot kind={dot} />
      {children}
    </span>
  );
}

/** Bezel-glass credential / stat pill. */
export function Pill({ children, dot = false, className, style }: BadgeProps) {
  return (
    <span className={['pill', className].filter(Boolean).join(' ')} style={style}>
      <Dot kind={dot} />
      {children}
    </span>
  );
}
