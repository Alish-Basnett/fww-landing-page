import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-archivo',
  display: 'swap',
});

// Display cut — the same Archivo family carried on its variable width axis, so
// oversized headlines can render in an expanded display width (--font-display).
const archivoDisplay = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
});

const SITE_URL = 'https://www.forexworldwide.com';
const TITLE = 'Forex Worldwide — Move money worldwide. Keep more of it.';
const DESCRIPTION =
  'Bank-beating exchange rates to 100+ countries in 40+ currencies. Zero fees over A$1,000, ' +
  'a live rate calculator, and a dedicated dealer. ASIC regulated (AFSL 401379), Australian owned.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Forex Worldwide',
  },
  description: DESCRIPTION,
  applicationName: 'Forex Worldwide',
  keywords: [
    'international money transfer',
    'foreign exchange',
    'currency exchange Australia',
    'best FX rates',
    'send money overseas',
    'business FX',
    'AUD exchange rate',
    'ASIC regulated money transfer',
  ],
  authors: [{ name: 'Forex Worldwide' }],
  creator: 'Forex Worldwide',
  publisher: 'Forex Sport Pty Ltd',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Forex Worldwide',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'finance',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141312',
};

// Structured data — helps search engines understand the business and its ratings
// eligibility. Figures are factual (regulation, contact, address) from the site.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Forex Worldwide',
  legalName: 'Forex Sport Pty Ltd',
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  telephone: '+61-3-9008-1880',
  email: 'admin@forexworldwide.com',
  slogan: 'We move your money for less',
  areaServed: 'Worldwide',
  currenciesAccepted: 'AUD, USD, EUR, GBP, NZD, JPY, SGD, HKD, CAD, CHF, CNY, INR, PHP, THB, ZAR, FJD, AED',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Level 10, 100 Collins Street',
    addressLocality: 'Melbourne',
    addressRegion: 'VIC',
    postalCode: '3000',
    addressCountry: 'AU',
  },
  sameAs: [
    'https://www.linkedin.com/company/18726026/',
    'https://www.youtube.com/channel/UCtdC5fgNR8GYYVHM3zBHwuw',
    'https://www.facebook.com/forexworldwideau',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${archivo.variable} ${archivoDisplay.variable}`}>
      <head>
        {/* Flip on the JS class before paint so scroll-reveal never flashes,
            while keeping all content visible when JavaScript is disabled. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
