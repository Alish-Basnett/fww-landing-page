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

const headingStyle: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '.12em',
  textTransform: 'uppercase',
  color: '#8f8d8b',
  marginBottom: '14px',
};

export function Footer() {
  return (
    <footer style={{ background: '#141312', color: '#c9c7c5' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '56px 48px 40px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
            gap: '48px',
            paddingBottom: '40px',
            borderBottom: '1px solid rgba(243,242,242,.15)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800, color: '#fff', letterSpacing: '-.01em' }}>
              FOREX <span style={{ color: 'var(--color-accent-400)' }}>WORLDWIDE</span>
            </div>
            <div style={{ fontSize: '13px', marginTop: '6px', color: '#8f8d8b' }}>We move your money for less</div>
            <div style={{ fontSize: '13.5px', lineHeight: 1.7, marginTop: '20px' }}>
              Level 10, 100 Collins Street
              <br />
              Melbourne Victoria 3000
              <br />
              <a href="mailto:admin@forexworldwide.com" className="foot-accent">
                admin@forexworldwide.com
              </a>
              <br />
              <a href="tel:0390081880" className="foot-accent">
                03 9008 1880
              </a>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <div style={headingStyle}>{col.heading}</div>
              <div style={{ display: 'grid', gap: '10px', fontSize: '14px' }}>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} className="foot-link">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: '11px', lineHeight: 1.7, color: '#8f8d8b', margin: '28px 0 0' }}>
          Customer Notice: Any advice on this website is general advice only and does not take into account your
          objectives, financial situation or needs. You should obtain and read our Financial Services Guide and Product
          Disclosure Statement before making any decision regarding Forex Worldwide&apos;s products or services. Forex
          Sport Pty Ltd ACN 147 363 175 (trading as &quot;Forex Worldwide&quot;) is regulated in Australia by ASIC (AFS
          Licence No. 401 379) and registered with AUSTRAC.
        </p>
        <p style={{ fontSize: '12px', color: '#8f8d8b', margin: '18px 0 0' }}>
          © 2026 Forex Sport Pty Ltd t/as Forex Worldwide
        </p>
      </div>
    </footer>
  );
}
