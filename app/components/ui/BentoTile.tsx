/*
 * <BentoTile> — feature / tool / portal tile. Server component (no hooks).
 *
 * A 40px accent-100 icon tile that FILLS to accent on hover (teaches "blue =
 * go"), lifts 5px, and borders accent. Optional top-right ↗ that springs out.
 * Renders <a> when `href` is set, otherwise <div>.
 *
 *   <BentoTile icon={<TrendingUpIcon size={22} />} title="Best FX rates"
 *              body="We beat the banks…" />
 *   <BentoTile href={url} kicker="Live" title="Live FX rates" body="…" arrow />
 */

import { type CSSProperties, type ReactNode } from 'react';
import { ArrowUpRightIcon } from '../icons';

export interface BentoTileProps {
  title: ReactNode;
  body?: ReactNode;
  icon?: ReactNode;
  kicker?: string;
  href?: string;
  /** Show the springing top-right ↗ (implies an outbound/linked tile). */
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Forwarded to the anchor (target, rel, etc.). */
  [key: string]: unknown;
}

export function BentoTile({ title, body, icon, kicker, href, arrow, className, style, ...rest }: BentoTileProps) {
  const cls = ['bento', className].filter(Boolean).join(' ');

  const inner = (
    <>
      {arrow ? (
        <ArrowUpRightIcon
          size={18}
          className="bento__arrow"
          style={{ position: 'absolute', top: 22, right: 22, color: 'var(--color-neutral-500)' }}
        />
      ) : null}
      {icon ? <span className="bento__icon">{icon}</span> : null}
      {kicker ? (
        <div className="kicker" style={{ marginBottom: 8 }}>
          {kicker}
        </div>
      ) : null}
      <h3 className="card-title" style={{ margin: '0 0 10px' }}>
        {title}
      </h3>
      {body ? (
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--color-neutral-700)' }}>{body}</p>
      ) : null}
    </>
  );

  const posStyle: CSSProperties = { position: 'relative', ...style };

  if (href) {
    return (
      <a className={cls} href={href} style={posStyle} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <div className={cls} style={posStyle} {...rest}>
      {inner}
    </div>
  );
}
