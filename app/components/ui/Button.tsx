'use client';

/*
 * <Button> — the conversion surface. Wraps the legacy .btn / .btn-primary /
 * .btn-ghost / .btn-secondary classes (all still valid to use directly) and adds
 * optional magnetic pull for primary CTAs.
 *
 * Renders <a> when `href` is set, otherwise <button>. Primary variant carries the
 * --shadow-accent bloom + underline-wipe from globals.css.
 *
 *   <Button variant="primary" href={url} magnetic>Send money now →</Button>
 *   <Button variant="ghost" href="/contact">Talk to an expert</Button>
 *   <Button variant="secondary" onClick={fn}>Swap</Button>
 *
 * The poster's white CTA: keep using inline style / the .poster-btn-light class —
 * Button is for the standard three variants.
 */

import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useMagnetic } from '@/lib/motion';

type Variant = 'primary' | 'ghost' | 'secondary';

interface CommonProps {
  variant?: Variant;
  /** Enable cursor magnetism (max 6px). Intended for primary CTAs. */
  magnetic?: boolean;
  /** Full-width, left-aligned (legacy .btn-block). */
  block?: boolean;
  children: ReactNode;
  className?: string;
}

type AsAnchor = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;
type AsButton = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type ButtonProps = AsAnchor | AsButton;

export function Button(props: ButtonProps) {
  const { variant = 'primary', magnetic = false, block = false, children, className, ...rest } = props;
  const ref = useMagnetic<HTMLAnchorElement & HTMLButtonElement>({ disabled: !magnetic });

  const cls = ['btn', `btn-${variant}`, block ? 'btn-block' : undefined, className].filter(Boolean).join(' ');

  if ('href' in props && props.href !== undefined) {
    return (
      <a ref={ref} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref} className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
