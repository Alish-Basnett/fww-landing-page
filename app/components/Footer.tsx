/*
 * Footer — the editorial-black sign-off on --ink-black.
 *
 * Refined dark footer with hairline column rules and a tabular contact block.
 * ALL columns, links, the full regulatory customer notice and the copyright line
 * are preserved VERBATIM. Server component (no client JS needed); polish lives in
 * Footer.module.css. The address phone number carries `.num` for tabular numerics.
 */

import styles from './Footer.module.css';

const COLUMNS = [
  {
    heading: 'Services',
    links: [
      { label: 'Personal transfers', href: 'https://www.forexworldwide.com/personal' },
      { label: 'Business FX', href: 'https://www.forexworldwide.com/business' },
      { label: 'Payment processing', href: 'https://www.forexworldwide.com/payment-processing' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'FAQs', href: 'https://www.forexworldwide.com/faq' },
      { label: 'Contact us', href: 'https://www.forexworldwide.com/contact' },
      { label: 'Client login', href: 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide' },
    ],
  },
  {
    heading: 'Follow',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/18726026/' },
      { label: 'YouTube', href: 'https://www.youtube.com/channel/UCtdC5fgNR8GYYVHM3zBHwuw' },
      { label: 'Facebook', href: 'https://www.facebook.com/forexworldwideau' },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={`${styles.col} ${styles.brandCol}`}>
            <div className={styles.brand}>
              FOREX <span className={styles.brandAccent}>WORLDWIDE</span>
            </div>
            <div className={styles.tagline}>We move your money for less</div>
            <address className={styles.address} style={{ fontStyle: 'normal' }}>
              Level 10, 100 Collins Street
              <br />
              Melbourne Victoria 3000
              <br />
              <a href="mailto:admin@forexworldwide.com" className={`foot-accent ${styles.contact}`}>
                admin@forexworldwide.com
              </a>
              <br />
              <a href="tel:0390081880" className={`foot-accent num ${styles.contact}`}>
                03 9008 1880
              </a>
            </address>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading} className={styles.col}>
              <div className={styles.heading}>{col.heading}</div>
              <nav className={styles.links} aria-label={col.heading}>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} className={`foot-link ${styles.contact}`}>
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <p className={styles.legal}>
          Customer Notice: Any advice on this website is general advice only and does not take into account your
          objectives, financial situation or needs. You should obtain and read our Financial Services Guide and Product
          Disclosure Statement before making any decision regarding Forex Worldwide&apos;s products or services. Forex
          Sport Pty Ltd ACN 147 363 175 (trading as &quot;Forex Worldwide&quot;) is regulated in Australia by ASIC (AFS
          Licence No. 401 379) and registered with AUSTRAC.
        </p>
        <p className={styles.copy}>© 2026 Forex Sport Pty Ltd t/as Forex Worldwide</p>
      </div>
    </footer>
  );
}
