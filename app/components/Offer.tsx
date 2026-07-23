/*
 * 01 · Why us — the feature bento band.
 *
 * Turns the four "what we offer" features into an asymmetric bento grid of
 * milled-bezel tiles: one dominant tall tile ("Best FX rates") anchors the left
 * column, two tiles stack top-right, and a wide tile spans the bottom-right.
 *
 * All copy, titles and bodies are preserved VERBATIM. Composes the foundation
 * primitives (SectionHeader, Reveal, BentoTile) + global tokens; section-specific
 * layout lives in Offer.module.css. Server component — the interactive/motion
 * behaviour is owned by the client primitives it renders.
 */

import { SectionHeader, Reveal, BentoTile } from './ui';
import { TrendingUpIcon, ShieldCheckIcon, HeadsetIcon, MonitorIcon } from './icons';
import styles from './Offer.module.css';

const FEATURES = [
  {
    Icon: TrendingUpIcon,
    title: 'Best FX rates',
    body: 'We believe our rates always beat the banks and our competitors. Put us to the test — get a no-obligation quote any time.',
  },
  {
    Icon: ShieldCheckIcon,
    title: 'Zero hidden fees',
    body: 'No fees on transactions over A$1,000 and nothing buried in the fine print. The amount you request is the amount we transfer.',
  },
  {
    Icon: HeadsetIcon,
    title: 'A dealer who knows you',
    body: 'Every client gets a dedicated account manager who understands how currency moves affect you — and answers the phone.',
  },
  {
    Icon: MonitorIcon,
    title: '24/7 online portal',
    body: 'Get rates, lodge transactions and view your history around the clock — plus a multi-layer admin portal for business and referrers.',
  },
] as const;

// Grid-placement class + relative icon size for each tile (dominant first).
const LAYOUT = [
  { cell: styles.cellA, dominant: true, size: 26 },
  { cell: styles.cellB, dominant: false, size: 22 },
  { cell: styles.cellC, dominant: false, size: 22 },
  { cell: styles.cellD, dominant: false, size: 22 },
] as const;

export function Offer() {
  return (
    <section className={styles.section}>
      <div className="container section-pad">
        <SectionHeader index="01" kicker="Why us" title="A cheaper, better way to send money worldwide" />

        <Reveal className={styles.ruleReveal}>
          <span className="rule" />
        </Reveal>

        <div className={styles.grid}>
          {FEATURES.map(({ Icon, title, body }, i) => {
            const { cell, dominant, size } = LAYOUT[i];
            const tileClass = [styles.tile, dominant ? styles.dominant : undefined].filter(Boolean).join(' ');
            return (
              <Reveal key={title} index={i} className={`${styles.cell} ${cell}`}>
                <BentoTile className={tileClass} icon={<Icon size={size} />} title={title} body={body} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
