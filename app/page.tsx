import { getRates } from '@/lib/getRates';
import { RatesProvider } from './components/RatesProvider';
import { ScrollFx } from './components/ScrollFx';
import { Ticker } from './components/Ticker';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { GlobalReach } from './components/GlobalReach';
import { Offer } from './components/Offer';
import { Savings } from './components/Savings';
import { RatesBoard } from './components/RatesBoard';
import { Steps } from './components/Steps';
import { Portal } from './components/Portal';
import { Tools } from './components/Tools';
import { Support } from './components/Support';
import { Poster } from './components/Poster';
import { Footer } from './components/Footer';
import { StickyBar } from './components/StickyBar';

export default async function Home() {
  const initial = await getRates();

  return (
    <RatesProvider initial={initial}>
      <ScrollFx />
      <Ticker />
      <Nav />

      <main>
        <Hero />
        <GlobalReach />
        <Offer />
        <Savings />
        <RatesBoard />
        <Steps />
        <Portal />
        <Tools />
        <Support />
        <Poster />
      </main>

      <Footer />
      <StickyBar />
    </RatesProvider>
  );
}
