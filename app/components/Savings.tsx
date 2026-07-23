/*
 * 02 · Savings visualiser — "The margin your bank hides".
 *
 * The emotional core of the page: loss aversion made visible. A half-tone
 * "receipt" band (--paper-2) that hands the customer a premium range control and
 * a two-gauge cost race, resolving on the accent/-pos "You keep" payoff.
 *
 * All copy, the heading, the intro and the illustrative disclaimer are preserved
 * VERBATIM. Composes the foundation primitives (SectionHeader, Reveal) + global
 * tokens; the interactive instrument lives in the SavingsSlider client component
 * and its section-specific styling in SavingsSlider.module.css.
 */

import { SectionHeader, Reveal } from './ui';
import { SavingsSlider } from './SavingsSlider';
import styles from './SavingsSlider.module.css';

export function Savings() {
  return (
    <section className={styles.section}>
      <div className="container section-pad">
        {/* Top 2px ink rule — draws left→right once on scroll-in. */}
        <Reveal className={styles.ruleReveal}>
          <span className="rule" />
        </Reveal>

        <SectionHeader
          index="02"
          kicker="Savings"
          title="The margin your bank hides"
          intro="Banks rarely charge you openly — the real cost is buried in the exchange rate. Drag the amount and watch what a typical bank quietly keeps on every transfer."
        />

        <Reveal>
          <SavingsSlider />
        </Reveal>
      </div>
    </section>
  );
}
