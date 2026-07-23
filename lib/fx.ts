// FX rate model, quote math and sparkline generation.
//
// Ported from the Claude Design prototype (Forex Worldwide Landing.dc.html) so
// the numbers, deltas and sparklines match the approved design exactly. All FX
// figures here are INDICATIVE, inter-bank, mid-market values for display only —
// the live figures come from the /api/rates route, which falls back to these.

export type Rates = Record<string, number>;

export interface RatesPayload {
  rates: Rates;
  /** ISO date of the upstream quote, or a human label for the fallback. */
  date: string;
  /** True when the figures came from the live upstream, false for fallback. */
  live: boolean;
}

/** Indicative mid-market rates against AUD (1 AUD = n foreign). */
export const INDICATIVE_RATES: Rates = {
  AUD: 1, USD: 0.66, EUR: 0.61, GBP: 0.52, NZD: 1.08, JPY: 97.4,
  SGD: 0.885, HKD: 5.15, CAD: 0.9, CHF: 0.585, CNY: 4.72, INR: 55.2,
  PHP: 37.1, THB: 23.8, ZAR: 11.9, FJD: 1.47, AED: 2.42,
};

export const INDICATIVE_PAYLOAD: RatesPayload = {
  rates: INDICATIVE_RATES,
  date: 'indicative',
  live: false,
};

/** The base currency every rate in this app is quoted against. */
export const BASE_CURRENCY = 'AUD';

/** Pairs shown in the scrolling ticker. */
export const TICKER_PAIRS = ['USD', 'EUR', 'GBP', 'NZD', 'JPY', 'SGD', 'INR', 'PHP', 'CNY', 'ZAR'];

/** Pairs shown on the "Rates, in the open" board. */
export const BOARD_PAIRS = ['USD', 'EUR', 'GBP', 'NZD', 'JPY', 'SGD'];

/** Assumed typical-bank margin (%). Matches the prototype's default prop. */
export const DEFAULT_BANK_MARGIN = 2.6;

/** Our margin (%) and the fixed bank fee assumed by the comparison copy. */
export const OUR_MARGIN = 0.5;
export const BANK_FEE = 25;
/** Zero-fee threshold — transfers over this carry no Forex Worldwide fee. */
export const FEE_FREE_OVER = 1000;

const UP_COLOR = '#4fae6b';
const DOWN_COLOR = '#d4553b';

export function money(n: number, code: string): string {
  const d = code === 'JPY' ? 0 : 2;
  return new Intl.NumberFormat('en-AU', {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  }).format(n);
}

/** Format a rate: 2dp for large numbers (e.g. JPY), 4dp otherwise. */
export function formatRate(rate: number): string {
  return rate >= 20 ? rate.toFixed(2) : rate.toFixed(4);
}

/**
 * Deterministic sparkline path over a 72×40 viewBox — same seeded LCG the
 * prototype used, so every pair draws an identical, stable trend line.
 */
export function spark(code: string): string {
  let seed = code.charCodeAt(0) * 31 + code.charCodeAt(1) * 7;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const n = 9;
  const pts: number[] = [];
  for (let i = 0; i < n; i++) pts.push(6 + rnd() * 28);
  return pts
    .map((y, i) => (i ? 'L' : 'M') + (i * (72 / (n - 1))).toFixed(1) + ' ' + y.toFixed(1))
    .join(' ');
}

export interface PairQuote {
  pair: string;
  rate: string;
  delta: string;
  color: string;
  up: boolean;
  spark: string;
}

/**
 * Build the display row for one currency vs AUD. The delta is a deterministic
 * illustrative movement (labelled as such in the UI), matching the prototype.
 */
export function pairQuote(code: string, rates: Rates): PairQuote {
  const r = rates[code] ?? 1;
  const pct = ((code.charCodeAt(0) * 7 + code.charCodeAt(1) * 13) % 90) / 100 - 0.44;
  const up = pct >= 0;
  return {
    pair: `${BASE_CURRENCY}/${code}`,
    rate: formatRate(r),
    delta: (up ? '▲ +' : '▼ ') + Math.abs(pct).toFixed(2) + '%',
    color: up ? UP_COLOR : DOWN_COLOR,
    up,
    spark: spark(code),
  };
}

export function buildTicker(rates: Rates): PairQuote[] {
  return TICKER_PAIRS.map((c) => pairQuote(c, rates));
}

export function buildBoard(rates: Rates): PairQuote[] {
  return BOARD_PAIRS.map((c) => pairQuote(c, rates));
}

export interface Quote {
  /** Amount received, formatted, e.g. "6,600.00 USD". */
  result: string;
  /** "1 AUD = 0.6600 USD". */
  rateLine: string;
  /** What a typical bank would deliver, formatted. */
  bankReceive: string;
  /** Extra the customer keeps vs the bank, formatted with a leading "+". */
  savings: string;
}

/** Compute the hero calculator quote for a given amount and currency pair. */
export function quote(
  amount: number,
  from: string,
  to: string,
  rates: Rates,
  bankMargin: number = DEFAULT_BANK_MARGIN
): Quote {
  const rate = (rates[to] ?? 1) / (rates[from] ?? 1);
  const rateLine = `1 ${from} = ${formatRate(rate)} ${to}`;
  if (!(amount > 0)) {
    return { result: '—', rateLine, bankReceive: '—', savings: '—' };
  }
  const ourReceive = amount * rate * (1 - OUR_MARGIN / 100);
  const bankReceive = (amount - BANK_FEE) * rate * (1 - bankMargin / 100);
  const save = Math.max(0, ourReceive - bankReceive);
  return {
    result: `${money(amount * rate, to)} ${to}`,
    rateLine,
    bankReceive: `${money(bankReceive, to)} ${to}`,
    savings: `+${money(save, to)} ${to}`,
  };
}

export interface SavingsBreakdown {
  bankCost: string;
  ourCost: string;
  keep: string;
  /** Width of the "our cost" bar as a CSS percentage string. */
  ourBarWidth: string;
}

/** Compute the savings-visualiser figures for a transfer amount. */
export function savingsBreakdown(
  amount: number,
  bankMargin: number = DEFAULT_BANK_MARGIN
): SavingsBreakdown {
  const bankCost = (amount * bankMargin) / 100 + BANK_FEE;
  const ourCost = (amount * OUR_MARGIN) / 100;
  return {
    bankCost: `A$${money(bankCost, 'AUD')}`,
    ourCost: `A$${money(ourCost, 'AUD')}`,
    keep: `+ A$${money(bankCost - ourCost, 'AUD')}`,
    ourBarWidth: `${Math.max(3, (ourCost / bankCost) * 100).toFixed(1)}%`,
  };
}

export function parseAmount(value: string): number {
  return parseFloat(String(value).replace(/,/g, '')) || 0;
}

/** The sticky bar's live rate line, e.g. "1 AUD = 0.6600 USD". */
export function stickyRate(rates: Rates): string {
  return `1 AUD = ${(rates.USD ?? 0.66).toFixed(4)} USD`;
}

/** Currency options for the calculator selects (sorted, from the rate table). */
export function currencyOptions(rates: Rates): string[] {
  return Object.keys(rates).sort();
}
