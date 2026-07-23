/*
 * 07 · Support — "Real people. Real service."
 *
 * The warm, human band before the closing poster. A split: on the left, the
 * three preserved contact channels rebuilt as large, tactile list rows — each
 * with an accent-100 icon tile that FILLS to accent on hover (teaching
 * "blue = go"), a spring underline-wipe on the label, and a springing ↗ — plus a
 * TRUE "24/7 online portal" live-status pill. On the right, the team/support
 * photo dressed in a milled-bezel instrument frame (GradientBorder accent
 * draw-on) that keeps its .grayscale ImagePlaceholder wrapper.
 *
 * All copy, row labels/values and the tel:/mailto:/contact hrefs are preserved
 * VERBATIM. Composes the foundation primitives (SectionHeader, Reveal, Pill,
 * GradientBorder) + global tokens; section-specific layout lives in
 * Support.module.css. Server component — motion behaviour is owned by the
 * client primitives it renders.
 */

import { SectionHeader, Reveal, Pill, GradientBorder } from './ui';
import { ImagePlaceholder } from './ImagePlaceholder';
import { PhoneIcon, MailIcon, MessageIcon, ArrowUpRightIcon, MapPinIcon } from './icons';
import styles from './Support.module.css';

type Channel = {
  Icon: typeof PhoneIcon;
  label: string;
  sub: string;
  value: string;
  href: string;
  /** Tabular-numeric value (phone) → gets .num. */
  numeric?: boolean;
};

const CHANNELS: Channel[] = [
  { Icon: PhoneIcon, label: 'Phone a dealer', sub: 'Speak to a person in Australia', value: '03 9008 1880', href: 'tel:0390081880', numeric: true },
  { Icon: MailIcon, label: 'Email us', sub: 'We reply fast, in plain English', value: 'admin@forexworldwide.com', href: 'mailto:admin@forexworldwide.com' },
  { Icon: MessageIcon, label: 'Live support chat', sub: 'Chat with our team on the site', value: 'Start online →', href: 'https://www.forexworldwide.com/contact' },
];

export function Support() {
  return (
    <section className={styles.section}>
      <div className={`container section-pad ${styles.grid}`}>
        {/* ── Left: heading, live pill, contact rows ────────────────────── */}
        <div className={styles.copy}>
          <SectionHeader
            index="07"
            kicker="Support"
            title="Real people. Real service."
            titleSize="clamp(30px, 3.2vw, 40px)"
            intro="Prefer a human? Speak to a dealer in Australia by phone, email or live chat — or do it all yourself online. Your call."
          />

          <Reveal className={styles.pillRow} index={1}>
            <Pill dot="live">24/7 online portal</Pill>
            <Pill>
              <MapPinIcon size={13} aria-hidden="true" />
              Melbourne · Australian owned
            </Pill>
          </Reveal>

          <Reveal className={styles.rows} as="ul" index={2}>
            {CHANNELS.map(({ Icon, label, sub, value, href, numeric }) => (
              <li key={label} className={styles.rowItem}>
                <a href={href} className={styles.row}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.sub}>{sub}</span>
                  </span>
                  <span className={styles.value}>
                    <span className={numeric ? 'num' : undefined}>{value}</span>
                    <ArrowUpRightIcon size={16} className={styles.arrow} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>

        {/* ── Right: milled-bezel instrument frame around the team photo ──── */}
        <Reveal className={styles.shotWrap} index={1}>
          <GradientBorder radius={14} className={styles.frame}>
            <div className={styles.shot}>
              <div className={`grayscale ${styles.photo}`}>
                <ImagePlaceholder label="Team / support photo" />
              </div>
              <span className={styles.vignette} aria-hidden="true" />
              <span className={styles.caption}>
                <span className={`status-dot status-dot--live ${styles.captionDot}`} aria-hidden="true" />
                Real dealers, ready when you are
              </span>
            </div>
          </GradientBorder>
        </Reveal>
      </div>
    </section>
  );
}
