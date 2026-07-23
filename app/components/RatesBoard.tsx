/*
 * "03 · Rates, in the open" — self-contained section.
 *
 * Composes the foundation primitives (SectionHeader, Reveal, GlassCard) around
 * the live dealing-desk board. All copy — the heading, intro and the indicative
 * disclaimer — is preserved VERBATIM from the original page. Section-specific
 * layout lives in LiveRatesBoard.module.css; every colour / spacing / radius /
 * motion value comes from the global tokens.
 *
 * Server component — the interactive/motion behaviour is owned by the client
 * children it renders (SectionHeader, LiveRatesBoard, AnimatedNumber).
 */

import { SectionHeader, Reveal, GlassCard } from './ui';
import { LiveRatesBoard } from './LiveRatesBoard';
import styles from './LiveRatesBoard.module.css';

export function RatesBoard() {
  return (
    <section className={styles.section}>
      <div className="container section-pad">
        <SectionHeader
          index="03"
          kicker="Live rates"
          title="Rates, in the open"
          intro="Live indicative mid-market rates against the Australian dollar. No spread games — see the market we price from."
        />

        <Reveal>
          <GlassCard variant="instrument">
            <LiveRatesBoard />
          </GlassCard>
        </Reveal>

        <Reveal>
          <p className={`micro-label ${styles.disclaimer}`}>
            Indicative, inter-bank, mid-market rates for information only. Your transaction rate is confirmed at deal
            time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
