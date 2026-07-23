/*
 * 04 · How it works — "Transfer money. Simply. Safely. Securely."
 *
 * A three-step onboarding flow rendered as a connected journey: big tabular
 * numerals sitting on a 2px accent progress rail that draws 01→02→03 on
 * scroll-in (the goal-gradient beat), giant outline ghost numerals behind each
 * step for depth, upgraded Lucide icon tiles, and the reassurance items as
 * bezel-glass pill chips beside the primary CTA.
 *
 * All copy, the three step titles + bodies, the reassurance items and the
 * "Register online in minutes" CTA (+ its href) are preserved VERBATIM.
 *
 * Composes the foundation primitives (SectionHeader, Reveal, Button) + global
 * tokens; section-specific layout lives in Steps.module.css. Server component —
 * interactive/motion behaviour is owned by the client primitives it renders.
 */

import { SectionHeader, Reveal, Button } from './ui';
import { UserPlusIcon, BadgeCheckIcon, SendIcon, CheckIcon } from './icons';
import styles from './Steps.module.css';

const STEPS = [
  {
    Icon: UserPlusIcon,
    n: '01',
    title: 'Create an account',
    body: 'A few minutes with our online form. All you need to start is an email address.',
  },
  {
    Icon: BadgeCheckIcon,
    n: '02',
    title: 'Verify your identity',
    body: 'Submit proof of identity and address quickly and easily online — no branch visits.',
  },
  {
    Icon: SendIcon,
    n: '03',
    title: 'Transfer worldwide',
    body: 'Send money 24/7 through the online portal, or phone our dealers on 03 9008 1880.',
  },
] as const;

const REASSURANCE = ['Only an email to start', 'No setup fees', 'ASIC regulated'] as const;

export function Steps() {
  return (
    <section className={styles.section}>
      <div className="container section-pad">
        <SectionHeader
          index="04"
          kicker="How it works"
          title="Transfer money. Simply. Safely. Securely."
        />

        <Reveal className={styles.ruleReveal}>
          <span className="rule" />
        </Reveal>

        <div className={styles.flow}>
          {/* Progress rail — draws through the node centres on scroll-in. */}
          <Reveal className={styles.track} aria-hidden="true">
            <span className={styles.trackFill} />
          </Reveal>

          <ol className={styles.steps}>
            {STEPS.map(({ Icon, n, title, body }, i) => (
              <Reveal as="li" key={n} index={i} className={styles.step}>
                <span className={`display ${styles.ghost}`} aria-hidden="true">
                  {n}
                </span>
                <div className={styles.head}>
                  <span className={`num ${styles.node}`}>{n}</span>
                  <span className={styles.iconTile}>
                    <Icon size={22} />
                  </span>
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.body}>{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className={styles.reassure}>
          <Button
            variant="primary"
            href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide"
            magnetic
          >
            Register online in minutes
          </Button>
          <ul className={styles.pills}>
            {REASSURANCE.map((r) => (
              <li key={r} className={styles.pill}>
                <CheckIcon size={15} className={styles.pillCheck} aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
