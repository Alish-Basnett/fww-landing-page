/*
 * 06 · Free tools — "More than a transfer platform".
 *
 * Three refined outbound tool cards built on <BentoTile>: an accent-100 icon
 * tile that fills to accent on hover (teaches "blue = go"), a kicker, title,
 * body and a springing top-right ↗ — each lifting with the --shadow-accent bloom
 * and an accent border-draw on hover.
 *
 * All kickers, titles, bodies and hrefs are preserved VERBATIM. Composes the
 * foundation primitives (SectionHeader, Reveal, BentoTile) + global tokens;
 * section-specific polish lives in Tools.module.css. Server component.
 */

import { SectionHeader, Reveal, BentoTile } from './ui';
import { ActivityIcon, ClockIcon, TrendingUpIcon } from './icons';
import styles from './Tools.module.css';

const TOOLS = [
  {
    Icon: ActivityIcon,
    kicker: 'Live',
    title: 'Live FX rates',
    body: 'Real-time, inter-bank, mid-market rates to keep you on top of the market.',
    href: 'https://portal.forexworldwide.com/currency-tools',
  },
  {
    Icon: ClockIcon,
    kicker: 'Calendar',
    title: 'Economic news',
    body: 'Upcoming events and holidays that may move the currencies you care about.',
    href: 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide',
  },
  {
    Icon: TrendingUpIcon,
    kicker: 'Charts',
    title: 'Historical FX charts',
    body: 'Easy charting tools for your FX research and analysis, in the portal.',
    href: 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide',
  },
] as const;

export function Tools() {
  return (
    <section className={styles.section}>
      <div className="container section-pad">
        <SectionHeader
          index="06"
          kicker="Free tools"
          title="More than a transfer platform"
          intro="Register for free and get the research tools our dealers use, immediately."
        />

        <div className={styles.grid}>
          {TOOLS.map(({ Icon, kicker, title, body, href }, i) => (
            <Reveal key={title} index={i} className={styles.cell}>
              <BentoTile
                className={styles.tile}
                href={href}
                icon={<Icon size={22} />}
                kicker={kicker}
                title={title}
                body={body}
                arrow
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
