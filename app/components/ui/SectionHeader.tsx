'use client';

/*
 * <SectionHeader> — the magazine folio header used at every section head.
 *
 * Renders: a boxed folio numeral (01–07) + accent-tick kicker, the H2 below, an
 * optional lead intro, and a giant ghost folio numeral bleeding off the gutter as
 * depth. Entrance is a <Reveal> clip-wipe. Set tone="dark" inside the operations-
 * theatre bands (map / poster) to lift label colours for contrast.
 *
 *   <SectionHeader index="01" kicker="Why us" title="A cheaper, better way…" />
 *   <SectionHeader index="02" kicker="Savings" title="The margin your bank hides"
 *                  intro="Banks rarely charge you openly…" />
 *   <SectionHeader tone="dark" kicker="Global network" title="Money moving…" />
 */

import { type ReactNode } from 'react';
import { Reveal } from './Reveal';

export interface SectionHeaderProps {
  /** Folio number, e.g. "01". Also fills the giant ghost numeral. */
  index?: string;
  /** Small uppercase kicker with the accent tick. */
  kicker?: string;
  title: ReactNode;
  /** Optional lead paragraph under the title. */
  intro?: ReactNode;
  tone?: 'light' | 'dark';
  /** Show the giant background ghost folio (needs `index`). Default true. */
  ghost?: boolean;
  /** H2 font-size override (defaults to the clamp scale). */
  titleSize?: string;
  className?: string;
}

export function SectionHeader({
  index,
  kicker,
  title,
  intro,
  tone = 'light',
  ghost = true,
  titleSize = 'clamp(34px, 4vw, 52px)',
  className,
}: SectionHeaderProps) {
  const dark = tone === 'dark';
  const ink = dark ? '#f3f2f2' : 'var(--color-text)';
  const boxBorder = dark ? 'rgba(243,242,242,.5)' : 'var(--color-divider)';

  return (
    <Reveal
      className={className}
      style={{ position: 'relative', marginBottom: 'var(--space-10)' }}
    >
      {ghost && index ? (
        <span
          aria-hidden="true"
          className="display"
          style={{
            position: 'absolute',
            top: '-0.42em',
            right: 0,
            fontSize: 'clamp(88px, 12vw, 148px)',
            lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: `1px ${dark ? 'rgba(74,168,230,.3)' : 'color-mix(in srgb, var(--color-accent) 30%, transparent)'}`,
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
          }}
        >
          {index}
        </span>
      ) : null}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          {index ? (
            <span
              className="num"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '30px',
                height: '30px',
                padding: '0 6px',
                border: `1px solid ${boxBorder}`,
                borderRadius: '6px',
                fontSize: '15px',
                color: ink,
              }}
            >
              {index}
            </span>
          ) : null}
          {kicker ? <span className={dark ? 'kicker kicker--dark' : 'kicker'}>{kicker}</span> : null}
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: titleSize,
            fontWeight: 800,
            letterSpacing: '-0.025em',
            lineHeight: 1.05,
            color: ink,
            margin: 0,
            maxWidth: '20ch',
          }}
        >
          {title}
        </h2>

        {intro ? (
          <p
            className="lead"
            style={{ marginTop: '18px', color: dark ? '#c3c9cf' : 'var(--color-neutral-700)' }}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
