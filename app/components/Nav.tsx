import Image from 'next/image';
import logo from '@/public/logo.png';

const NAV_LINKS = [
  { label: 'Personal', href: 'https://www.forexworldwide.com/personal' },
  { label: 'Business', href: 'https://www.forexworldwide.com/business' },
  { label: 'Payment Processing', href: 'https://www.forexworldwide.com/payment-processing' },
  { label: 'FAQs', href: 'https://www.forexworldwide.com/faq' },
  { label: 'Contact', href: 'https://www.forexworldwide.com/contact' },
];

export function Nav() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 60,
        background: 'color-mix(in oklab, var(--color-bg) 88%, transparent)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '2px solid var(--color-divider)',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '13px 48px', display: 'flex', alignItems: 'center', gap: '32px' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center' }}>
          <Image
            src={logo}
            alt="Forex Worldwide — We move your money for less"
            height={44}
            priority
            style={{ height: 44, width: 'auto', mixBlendMode: 'multiply' }}
          />
        </a>
        <nav style={{ display: 'flex', gap: '26px', marginLeft: 'auto' }}>
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a className="btn btn-ghost" href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide" style={{ whiteSpace: 'nowrap' }}>
            Log in
          </a>
          <a className="btn btn-primary" href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide" style={{ whiteSpace: 'nowrap' }}>
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
