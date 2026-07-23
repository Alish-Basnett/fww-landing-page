import { getRates } from '@/lib/getRates';
import { RatesProvider } from './components/RatesProvider';
import { ScrollFx } from './components/ScrollFx';
import { Ticker } from './components/Ticker';
import { Nav } from './components/Nav';
import { HeroBadge } from './components/HeroBadge';
import { RateCalculator } from './components/RateCalculator';
import { GlobalMap } from './components/GlobalMap';
import { SavingsSlider } from './components/SavingsSlider';
import { LiveRatesBoard } from './components/LiveRatesBoard';
import { ImagePlaceholder } from './components/ImagePlaceholder';
import { StickyBar } from './components/StickyBar';
import { Footer } from './components/Footer';
import {
  TrendingUpIcon,
  ShieldCheckIcon,
  HeadsetIcon,
  MonitorIcon,
  UserPlusIcon,
  BadgeCheckIcon,
  SendIcon,
  CheckIcon,
} from './components/icons';

const container: React.CSSProperties = { maxWidth: 1240, margin: '0 auto', padding: '72px 48px' };
const sectionBorder: React.CSSProperties = { borderBottom: '2px solid var(--color-divider)' };
const kicker: React.CSSProperties = { fontSize: '12px', fontWeight: 700, letterSpacing: '.14em', color: 'var(--color-accent-600)' };
const h2: React.CSSProperties = { fontFamily: 'var(--font-heading)', fontSize: '40px', fontWeight: 800, letterSpacing: '-.02em', margin: 0 };
const bodyText: React.CSSProperties = { fontSize: '14.5px', lineHeight: 1.6, color: 'var(--color-neutral-700)', margin: 0 };

const FEATURES = [
  { Icon: TrendingUpIcon, title: 'Best FX rates', body: 'We believe our rates always beat the banks and our competitors. Put us to the test — get a no-obligation quote any time.' },
  { Icon: ShieldCheckIcon, title: 'Zero hidden fees', body: 'No fees on transactions over A$1,000 and nothing buried in the fine print. The amount you request is the amount we transfer.' },
  { Icon: HeadsetIcon, title: 'A dealer who knows you', body: 'Every client gets a dedicated account manager who understands how currency moves affect you — and answers the phone.' },
  { Icon: MonitorIcon, title: '24/7 online portal', body: 'Get rates, lodge transactions and view your history around the clock — plus a multi-layer admin portal for business and referrers.' },
];

const STEPS = [
  { Icon: UserPlusIcon, n: '01', title: 'Create an account', body: 'A few minutes with our online form. All you need to start is an email address.' },
  { Icon: BadgeCheckIcon, n: '02', title: 'Verify your identity', body: 'Submit proof of identity and address quickly and easily online — no branch visits.' },
  { Icon: SendIcon, n: '03', title: 'Transfer worldwide', body: 'Send money 24/7 through the online portal, or phone our dealers on 03 9008 1880.' },
];

const PORTAL_POINTS = [
  { strong: 'Live FX rates', rest: ' and instant quotes, any time of the day or night.' },
  { strong: 'Lodge transactions', rest: ' in a few clicks and track full history.' },
  { strong: 'Multi-layer admin', rest: ' for businesses and referrers to manage customers online.' },
];

const TOOLS = [
  { kicker: 'Live', title: 'Live FX rates', body: 'Real-time, inter-bank, mid-market rates to keep you on top of the market.', href: 'https://portal.forexworldwide.com/currency-tools' },
  { kicker: 'Calendar', title: 'Economic news', body: 'Upcoming events and holidays that may move the currencies you care about.', href: 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide' },
  { kicker: 'Charts', title: 'Historical FX charts', body: 'Easy charting tools for your FX research and analysis, in the portal.', href: 'https://app.fwwportal.com/en/auth/sign-in/forexworldwide' },
];

const REASSURANCE = ['Only an email to start', 'No setup fees', 'ASIC regulated'];

export default async function Home() {
  const initial = await getRates();

  return (
    <RatesProvider initial={initial}>
      <ScrollFx />
      <Ticker />
      <Nav />

      <main>
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section id="top" style={{ ...sectionBorder, position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              maxWidth: 1240,
              margin: '0 auto',
              padding: '64px 48px 72px',
              display: 'grid',
              gridTemplateColumns: 'minmax(440px,1.08fr) minmax(400px,.92fr)',
              gap: '56px',
              alignItems: 'start',
            }}
          >
            <div>
              <HeroBadge />
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(52px,5.6vw,80px)', lineHeight: 0.98, letterSpacing: '-.025em', fontWeight: 800, margin: '0 0 22px' }}>
                Move money worldwide.
                <br />
                <span className="uline" style={{ color: 'var(--color-accent-600)' }}>
                  Keep more of it.
                </span>
              </h1>
              <p style={{ fontSize: '19px', lineHeight: 1.55, maxWidth: '50ch', margin: '0 0 30px', color: 'var(--color-neutral-700)' }}>
                Bank-beating rates to <strong style={{ color: 'var(--color-text)' }}>100+ countries</strong> in{' '}
                <strong style={{ color: 'var(--color-text)' }}>40+ currencies</strong>. Zero fees over A$1,000 — the
                amount you send is the amount that arrives.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '30px' }}>
                <a className="btn btn-primary" href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide" style={{ padding: '15px 30px', fontSize: '16px', whiteSpace: 'nowrap' }}>
                  Send money now →
                </a>
                <a className="btn btn-ghost" href="https://www.forexworldwide.com/contact" style={{ padding: '15px 30px', fontSize: '16px', whiteSpace: 'nowrap' }}>
                  Talk to an expert
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span className="tag tag-outline" style={{ whiteSpace: 'nowrap' }}>ASIC regulated · AFSL 401379</span>
                <span className="tag tag-outline" style={{ whiteSpace: 'nowrap' }}>AUSTRAC registered</span>
                <span className="tag tag-outline" style={{ whiteSpace: 'nowrap' }}>Australian owned</span>
              </div>
            </div>
            <RateCalculator />
          </div>
        </section>

        {/* ── Global reach ─────────────────────────────────────────────── */}
        <section style={{ ...sectionBorder, background: '#141312', color: '#f3f2f2', overflow: 'hidden' }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '60px 48px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: '48px', alignItems: 'end', marginBottom: '26px' }}>
              <div data-reveal>
                <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.14em', color: 'var(--color-accent-400)', marginBottom: '14px' }}>
                  GLOBAL NETWORK
                </div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.06, margin: '0 0 16px' }}>
                  Money moving in every direction.
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#a8a6a4', margin: 0, maxWidth: '48ch' }}>
                  Not just out of Australia — send and receive between 100+ countries in 40+ currencies. Wherever your
                  people, suppliers or customers are, your money gets there for less.
                </p>
              </div>
              <div data-reveal style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid rgba(243,242,242,.2)' }}>
                <div style={{ padding: '20px 20px 20px 0', borderRight: '1px solid rgba(243,242,242,.2)', borderBottom: '1px solid rgba(243,242,242,.2)' }}>
                  <div data-count="40" data-suffix="+" style={{ fontFamily: 'var(--font-heading)', fontSize: '40px', fontWeight: 800, letterSpacing: '-.02em', color: '#fff' }}>40+</div>
                  <div style={{ fontSize: '13px', color: '#a8a6a4', marginTop: '2px' }}>currencies</div>
                </div>
                <div style={{ padding: '20px', borderBottom: '1px solid rgba(243,242,242,.2)' }}>
                  <div data-count="100" data-suffix="+" style={{ fontFamily: 'var(--font-heading)', fontSize: '40px', fontWeight: 800, letterSpacing: '-.02em', color: '#fff' }}>100+</div>
                  <div style={{ fontSize: '13px', color: '#a8a6a4', marginTop: '2px' }}>countries</div>
                </div>
                <div style={{ padding: '20px 20px 0 0', borderRight: '1px solid rgba(243,242,242,.2)' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '40px', fontWeight: 800, letterSpacing: '-.02em', color: 'var(--color-accent-400)' }}>A$0</div>
                  <div style={{ fontSize: '13px', color: '#a8a6a4', marginTop: '2px' }}>fees over A$1,000</div>
                </div>
                <div style={{ padding: '20px 0 0 20px' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '40px', fontWeight: 800, letterSpacing: '-.02em', color: '#fff' }}>24/7</div>
                  <div style={{ fontSize: '13px', color: '#a8a6a4', marginTop: '2px' }}>online portal</div>
                </div>
              </div>
            </div>
            <GlobalMap />
            <p data-reveal style={{ fontSize: '11.5px', color: '#8f8d8b', margin: '16px 0 0' }}>
              Illustrative map of live transfer corridors — Forex Worldwide moves money to and from over 100 countries
              worldwide.
            </p>
          </div>
        </section>

        {/* ── 01 · What we offer ───────────────────────────────────────── */}
        <section style={sectionBorder}>
          <div style={container}>
            <div data-reveal style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '44px' }}>
              <span style={kicker}>01</span>
              <h2 style={h2}>A cheaper, better way to send money worldwide</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', borderTop: '2px solid var(--color-text)' }}>
              {FEATURES.map(({ Icon, title, body }, i) => (
                <div
                  key={title}
                  data-reveal
                  style={{
                    padding: i === 0 ? '28px 28px 28px 0' : '28px',
                    borderRight: i === FEATURES.length - 1 ? undefined : '1px solid var(--color-divider)',
                  }}
                >
                  <Icon size={30} stroke="var(--color-accent)" style={{ marginBottom: 16 }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '19px', fontWeight: 700, margin: '0 0 10px' }}>{title}</h3>
                  <p style={bodyText}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 02 · Savings visualiser ──────────────────────────────────── */}
        <section style={{ ...sectionBorder, background: '#fff' }}>
          <div style={container}>
            <div data-reveal style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '12px' }}>
              <span style={kicker}>02</span>
              <h2 style={h2}>The margin your bank hides</h2>
            </div>
            <p data-reveal style={{ fontSize: '16px', color: 'var(--color-neutral-700)', maxWidth: '64ch', margin: '0 0 40px' }}>
              Banks rarely charge you openly — the real cost is buried in the exchange rate. Drag the amount and watch
              what a typical bank quietly keeps on every transfer.
            </p>
            <SavingsSlider />
          </div>
        </section>

        {/* ── 03 · Live rates board ────────────────────────────────────── */}
        <section style={sectionBorder}>
          <div style={container}>
            <div data-reveal style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '8px' }}>
              <span style={kicker}>03</span>
              <h2 style={h2}>Rates, in the open</h2>
            </div>
            <p data-reveal style={{ fontSize: '16px', color: 'var(--color-neutral-700)', margin: '0 0 36px', maxWidth: '58ch' }}>
              Live indicative mid-market rates against the Australian dollar. No spread games — see the market we price
              from.
            </p>
            <LiveRatesBoard />
            <p data-reveal style={{ fontSize: '11.5px', color: 'var(--color-neutral-500)', margin: '14px 0 0' }}>
              Indicative, inter-bank, mid-market rates for information only. Your transaction rate is confirmed at deal
              time.
            </p>
          </div>
        </section>

        {/* ── 04 · How it works ────────────────────────────────────────── */}
        <section style={{ ...sectionBorder, background: '#fff' }}>
          <div style={container}>
            <div data-reveal style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '44px' }}>
              <span style={kicker}>04</span>
              <h2 style={h2}>Transfer money. Simply. Safely. Securely.</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderTop: '2px solid var(--color-text)' }}>
              {STEPS.map(({ Icon, n, title, body }, i) => (
                <div
                  key={n}
                  data-reveal
                  style={{
                    padding: i === 0 ? '32px 32px 32px 0' : '32px',
                    borderRight: i === STEPS.length - 1 ? undefined : '1px solid var(--color-divider)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
                    <Icon size={34} strokeWidth={1.7} stroke="var(--color-accent)" />
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '56px', fontWeight: 800, color: 'var(--color-accent-300)', lineHeight: 1 }}>{n}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, margin: '18px 0 10px' }}>{title}</h3>
                  <p style={bodyText}>{body}</p>
                </div>
              ))}
            </div>
            <div data-reveal style={{ marginTop: '32px', paddingTop: '28px', borderTop: '1px solid var(--color-divider)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
              <a className="btn btn-primary" href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide" style={{ padding: '14px 28px', fontSize: '15px' }}>
                Register online in minutes
              </a>
              <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', fontSize: '13.5px', color: 'var(--color-neutral-600)' }}>
                {REASSURANCE.map((r) => (
                  <span key={r} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckIcon size={17} stroke="var(--color-accent)" />
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 05 · Portal ──────────────────────────────────────────────── */}
        <section style={sectionBorder}>
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '72px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
            <div data-reveal>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '24px' }}>
                <span style={kicker}>05</span>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 800, letterSpacing: '-.02em', margin: 0, lineHeight: 1.1 }}>
                  One portal for clients, business and referrers
                </h2>
              </div>
              <div style={{ display: 'grid', borderTop: '1px solid var(--color-divider)' }}>
                {PORTAL_POINTS.map((pt) => (
                  <div key={pt.strong} style={{ padding: '16px 0', borderBottom: '1px solid var(--color-divider)', display: 'flex', gap: '14px' }}>
                    <span style={{ color: 'var(--color-accent-600)', fontWeight: 800 }}>—</span>
                    <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.55, color: 'var(--color-neutral-700)' }}>
                      <strong style={{ color: 'var(--color-text)' }}>{pt.strong}</strong>
                      {pt.rest}
                    </p>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
                <a className="btn btn-secondary portal-cta-secondary" href="https://app.fwwportal.com/en/auth/sign-in/forexworldwide">
                  Log in to the portal
                </a>
                <a className="btn btn-ghost" href="https://www.youtube.com/channel/UCtdC5fgNR8GYYVHM3zBHwuw">
                  Watch how it works
                </a>
              </div>
            </div>
            <div data-reveal className="grayscale" style={{ border: '2px solid var(--color-text)', borderRadius: '18px', overflow: 'hidden' }}>
              <ImagePlaceholder label="Portal screenshot" height={380} />
            </div>
          </div>
        </section>

        {/* ── 06 · Free tools ──────────────────────────────────────────── */}
        <section style={{ ...sectionBorder, background: '#fff' }}>
          <div style={container}>
            <div data-reveal style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '8px' }}>
              <span style={kicker}>06</span>
              <h2 style={h2}>More than a transfer platform</h2>
            </div>
            <p data-reveal style={{ fontSize: '16px', color: 'var(--color-neutral-700)', margin: '0 0 40px', maxWidth: '60ch' }}>
              Register for free and get the research tools our dealers use, immediately.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' }}>
              {TOOLS.map((t) => (
                <a key={t.title} data-reveal className="card tool-card" href={t.href} style={{ display: 'block', padding: '28px', color: 'inherit' }}>
                  <div className="card-kicker" style={{ color: 'var(--color-accent-600)' }}>{t.kicker}</div>
                  <h3 className="card-title" style={{ margin: '8px 0 10px' }}>{t.title}</h3>
                  <p className="card-body" style={{ margin: 0 }}>{t.body}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── 07 · Support ─────────────────────────────────────────────── */}
        <section style={sectionBorder}>
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '72px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
            <div data-reveal>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '24px' }}>
                <span style={kicker}>07</span>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 800, letterSpacing: '-.02em', margin: 0 }}>Real people. Real service.</h2>
              </div>
              <p style={{ fontSize: '16px', lineHeight: 1.6, color: 'var(--color-neutral-700)', margin: '0 0 28px', maxWidth: '52ch' }}>
                Prefer a human? Speak to a dealer in Australia by phone, email or live chat — or do it all yourself
                online. Your call.
              </p>
              <div style={{ borderTop: '2px solid var(--color-text)' }}>
                <a href="tel:0390081880" className="contact-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: '1px solid var(--color-divider)' }}>
                  <span style={{ fontWeight: 600, fontSize: '15px', whiteSpace: 'nowrap' }}>Phone a dealer</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>03 9008 1880</span>
                </a>
                <a href="mailto:admin@forexworldwide.com" className="contact-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: '1px solid var(--color-divider)' }}>
                  <span style={{ fontWeight: 600, fontSize: '15px', whiteSpace: 'nowrap' }}>Email us</span>
                  <span style={{ fontWeight: 700, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>admin@forexworldwide.com</span>
                </a>
                <a href="https://www.forexworldwide.com/contact" className="contact-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: '1px solid var(--color-divider)' }}>
                  <span style={{ fontWeight: 600, fontSize: '15px', whiteSpace: 'nowrap' }}>Live support chat</span>
                  <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>Start online →</span>
                </a>
              </div>
            </div>
            <div data-reveal className="grayscale" style={{ border: '2px solid var(--color-text)', borderRadius: '18px', overflow: 'hidden', alignSelf: 'stretch', minHeight: 320 }}>
              <ImagePlaceholder label="Team / support photo" />
            </div>
          </div>
        </section>

        {/* ── CTA poster ───────────────────────────────────────────────── */}
        <section style={{ background: 'var(--color-accent-600)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '92px 48px', position: 'relative', zIndex: 1 }}>
            <h2 data-reveal style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(42px,4.8vw,68px)', fontWeight: 800, letterSpacing: '-.025em', lineHeight: 1.02, margin: '0 0 20px', maxWidth: '16ch' }}>
              Stop paying the bank&apos;s spread.
            </h2>
            <p data-reveal style={{ fontSize: '18px', margin: '0 0 36px', color: 'rgba(255,255,255,.88)', maxWidth: '50ch' }}>
              Register online in minutes — all you need is an email address.
            </p>
            <div data-reveal style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a className="btn poster-btn-light" href="https://app.fwwportal.com/en/auth/sign-up/forexworldwide" style={{ background: '#fff', color: 'var(--color-accent-700)', padding: '15px 30px', fontSize: '16px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                Get started →
              </a>
              <a className="btn poster-btn-outline" href="https://www.forexworldwide.com/contact" style={{ border: '2px solid rgba(255,255,255,.7)', color: '#fff', padding: '13px 28px', fontSize: '16px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                Talk to an expert
              </a>
            </div>
          </div>
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '38%', opacity: 0.16, pointerEvents: 'none' }} aria-hidden="true">
            <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }} stroke="#fff" fill="none" strokeWidth={1.5}>
              <circle cx="300" cy="200" r="60" />
              <circle cx="300" cy="200" r="120" />
              <circle cx="300" cy="200" r="180" />
              <path d="M300 20v360M120 200h360" />
            </svg>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBar />
    </RatesProvider>
  );
}
