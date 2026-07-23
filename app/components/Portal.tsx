/*
 * 05 · Portal — "One portal for clients, business and referrers".
 *
 * A sophisticated split: an elegant accent-ticked list of the three portal
 * capabilities + the two preserved CTAs on the left, and the on-brand portal
 * placeholder dressed in a milled-bezel glass browser/app-chrome frame on the
 * right. The frame gets the instrument accent draw-on (GradientBorder) and the
 * screenshot keeps its .grayscale wrapper + ImagePlaceholder, drifting to a
 * subtle ink→accent duotone on hover — while staying obviously a placeholder.
 *
 * All copy, titles and hrefs are preserved VERBATIM. Composes the foundation
 * primitives (SectionHeader, Reveal, Button, GradientBorder) + global tokens;
 * section-specific layout lives in Portal.module.css. Server component — the
 * interactive/motion behaviour is owned by the client primitives it renders.
 */

import { SectionHeader, Reveal, Button, GradientBorder } from './ui';
import { ImagePlaceholder } from './ImagePlaceholder';
import { PlayCircleIcon } from './icons';
import styles from './Portal.module.css';

const PORTAL_POINTS = [
  { strong: 'Live FX rates', rest: ' and instant quotes, any time of the day or night.' },
  { strong: 'Lodge transactions', rest: ' in a few clicks and track full history.' },
  { strong: 'Multi-layer admin', rest: ' for businesses and referrers to manage customers online.' },
] as const;

export function Portal() {
  return (
    <section className={styles.section}>
      <div className={`container section-pad ${styles.grid}`}>
        {/* ── Left: copy, list, CTAs ────────────────────────────────────── */}
        <div className={styles.copy}>
          <SectionHeader
            index="05"
            kicker="Portal"
            title="One portal for clients, business and referrers"
            titleSize="clamp(30px, 3.2vw, 40px)"
          />

          <Reveal className={styles.list} as="ul" index={1}>
            {PORTAL_POINTS.map((pt) => (
              <li key={pt.strong} className={styles.point}>
                <span className={styles.tick} aria-hidden="true" />
                <p className={styles.pointText}>
                  <strong className={styles.pointStrong}>{pt.strong}</strong>
                  {pt.rest}
                </p>
              </li>
            ))}
          </Reveal>

          <Reveal className={styles.actions} index={2}>
            <Button variant="secondary" href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide">
              Log in to the portal
            </Button>
            <Button variant="ghost" href="https://www.youtube.com/channel/UCtdC5fgNR8GYYVHM3zBHwuw">
              <PlayCircleIcon size={18} aria-hidden="true" />
              Watch how it works
            </Button>
          </Reveal>
        </div>

        {/* ── Right: glass browser-chrome frame around the placeholder ───── */}
        <Reveal className={styles.shotWrap} index={1}>
          <GradientBorder radius={14} className={styles.frame}>
            <div className={styles.chrome}>
              <div className={styles.chromeBar} aria-hidden="true">
                <span className={styles.dots}>
                  <i /><i /><i />
                </span>
                <span className={styles.address}>
                  <span className={styles.addressDot} />
                  portal.forexworldwide.com
                </span>
              </div>
              <div className={styles.shot}>
                <div className="grayscale">
                  <ImagePlaceholder label="Portal screenshot" height={380} />
                </div>
                <span className={styles.duotone} aria-hidden="true" />
              </div>
            </div>
          </GradientBorder>
        </Reveal>
      </div>
    </section>
  );
}
